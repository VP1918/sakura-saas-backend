import 'dart:io';
import 'package:dio/dio.dart';

String get baseUrl {
  // Using the live Ngrok tunnel
  return 'https://procrastinative-transrationally-rupert.ngrok-free.dev';
}

class ApiService {
  
  final Dio _dio;

  ApiService() : _dio = Dio(BaseOptions(
    baseUrl: baseUrl,
    connectTimeout: const Duration(seconds: 30),
    receiveTimeout: const Duration(seconds: 30),
  ));

  /// Fetch server status from the backend
  Future<Map<String, dynamic>> getServerStatus() async {
    try {
      final response = await _dio.get('/');
      return {
        'status': 'connected',
        'message': response.data.toString(),
        'timestamp': DateTime.now().toIso8601String(),
      };
    } on DioException catch (e) {
      return {
        'status': 'error',
        'message': 'Failed to connect: ${e.message}',
        'timestamp': DateTime.now().toIso8601String(),
      };
    } catch (e) {
      return {
        'status': 'error',
        'message': 'Unknown error: $e',
        'timestamp': DateTime.now().toIso8601String(),
      };
    }
  }

  // Create a new automation rule
  Future<Map<String, dynamic>> createRule(String trigger, String reply) async {
    try {
      final response = await _dio.post('/rules', data: {
        'triggerKeyword': trigger,
        'replyText': reply,
      });
      return {
        'status': 'success',
        'data': response.data,
      };
    } on DioException catch (e) {
      return {
        'status': 'error',
        'message': e.message ?? 'Failed to create rule',
      };
    }
  }

  // Fetch all automation rules
  Future<List<dynamic>> getRules() async {
    try {
      final response = await _dio.get('/rules');
      if (response.statusCode == 200) {
        return response.data as List<dynamic>;
      }
      return [];
    } on DioException catch (_) {
      return [];
    }
  }

  // Fetch chat logs
  Future<List<dynamic>> getLogs() async {
    try {
      final response = await _dio.get('/rules/logs');
      if (response.statusCode == 200) {
        return response.data as List<dynamic>;
      }
      return [];
    } on DioException catch (_) {
      return [];
    }
  }


  // Send a test message to the AI bot
  Future<String> testBot(String message) async {
    try {
      final response = await _dio.post('/rules/test-ai', data: {
        'message': message,
      });
      if (response.statusCode == 201 || response.statusCode == 200) {
        return response.data['reply']?.toString() ?? 'No reply';
      }
      return 'Error: ${response.statusCode}';
    } on DioException catch (e) {
      return 'Error: ${e.message}';
    } catch (e) {
      return 'Unknown error: $e';
    }
  }
  // Get Bot Config
  Future<Map<String, dynamic>> getBotConfig() async {
    try {
      final response = await _dio.get('/config');
      return response.data;
    } catch (e) {
      return {'systemPrompt': 'Error loading config'};
    }
  }

  // Update Bot Config
  Future<bool> updateBotConfig(String systemPrompt) async {
    try {
      await _dio.patch('/config', data: {'systemPrompt': systemPrompt});
      return true;
    } catch (e) {
      return false;
    }
  }
}
