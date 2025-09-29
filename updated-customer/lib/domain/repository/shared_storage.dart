import 'dart:convert';
import 'dart:io';
import 'package:path_provider/path_provider.dart';

/// Shared storage class to handle memory and file storage across the entire app
class SharedStorage {
  // Single shared memory storage for the entire app
  static final Map<String, dynamic> _memoryStorage = {};
  
  // Track error logging to avoid spam
  static bool _hasLoggedPathError = false;
  
  // Safe wrapper for getApplicationDocumentsDirectory
  static Future<Directory?> _getSafeDirectory() async {
    try {
      return await getApplicationDocumentsDirectory();
    } catch (e) {
      if (e.toString().contains('MissingPluginException') || 
          e.toString().contains('getApplicationDocumentsDirectory')) {
        // Only log the error once to avoid spam
        if (!_hasLoggedPathError) {
          print('📱 Platform Info: File storage not available, using memory storage');
          _hasLoggedPathError = true;
        }
        return null;
      }
      rethrow;
    }
  }
  
  // Safe read with memory fallback
  static Future<Map<String, dynamic>> safeReadJson(String filename) async {
    try {
      final directory = await _getSafeDirectory();
      if (directory != null) {
        final filePath = '${directory.path}/$filename';
        final file = File(filePath);
        
        if (await file.exists()) {
          String content = await file.readAsString();
          final data = jsonDecode(content);
          return data;
        }
      }
    } catch (e) {
      // Silent fallback - no need to log every time
    }
    
    // Fallback to memory storage (only log once per session)
    if (!_hasLoggedPathError) {
      print('💾 Using memory storage for app data');
    }
    return _memoryStorage[filename] ?? {};
  }
  
  // Safe write with memory fallback
  static Future<void> safeWriteJson(Map<String, dynamic> data, String filename) async {
    bool fileSaved = false;
    
    try {
      final directory = await _getSafeDirectory();
      if (directory != null) {
        final filePath = '${directory.path}/$filename';
        final file = File(filePath);
        
        if (!(await file.exists())) {
          await file.create(recursive: true);
        }
        
        await file.writeAsString(jsonEncode(data));
        fileSaved = true;
        // print('✅ Saved $filename to file storage'); // Optional: remove to reduce logs
      }
    } catch (e) {
      // Silent handling - errors are expected on web
    }
    
    if (!fileSaved) {
      // Always save to memory storage as backup
      _memoryStorage[filename] = data;
      print('💾 Saved to memory: ${data.keys.join(', ')}');
    }
  }
  
  // Clear memory storage (useful for logout, etc.)
  static void clearMemoryStorage() {
    _memoryStorage.clear();
    print('🗑️ Memory storage cleared');
  }
  
  // Get current memory storage keys (for debugging)
  static List<String> getStorageKeys() {
    return _memoryStorage.keys.toList();
  }
} 