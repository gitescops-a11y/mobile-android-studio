const defaultFiles = {
  'MyProject': {
    type: 'folder',
    children: {
      'app': {
        type: 'folder',
        children: {
          'src': {
            type: 'folder',
            children: {
              'main': {
                type: 'folder',
                children: {
                  'java': {
                    type: 'folder',
                    children: {
                      'com': {
                        type: 'folder',
                        children: {
                          'example': {
                            type: 'folder',
                            children: {
                              'myapp': {
                                type: 'folder',
                                children: {
                                  'MainActivity.java': {
                                    type: 'file',
                                    language: 'java',
                                    content: `package com.example.myapp;

import android.os.Bundle;
import androidx.appcompat.app.AppCompatActivity;

public class MainActivity extends AppCompatActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);
        
        // Initialize your app here
        initializeApp();
    }
    
    private void initializeApp() {
        // App initialization logic
        System.out.println("App initialized successfully!");
    }
    
    @Override
    protected void onResume() {
        super.onResume();
        // Handle app resume
    }
    
    @Override
    protected void onPause() {
        super.onPause();
        // Handle app pause
    }
}`
                                  },
                                  'AppUtils.java': {
                                    type: 'file',
                                    language: 'java',
                                    content: `package com.example.myapp;

public class AppUtils {
    
    public static String formatDate(long timestamp) {
        java.text.SimpleDateFormat sdf = 
            new java.text.SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
        return sdf.format(new java.util.Date(timestamp));
    }
    
    public static boolean isValidEmail(String email) {
        return email != null && 
               email.matches("[a-zA-Z0-9._-]+@[a-z]+\\\\.+[a-z]+");
    }
    
    public static int dpToPx(android.content.Context context, int dp) {
        float density = context.getResources()
            .getDisplayMetrics().density;
        return Math.round(dp * density);
    }
}`
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  },
                  'res': {
                    type: 'folder',
                    children: {
                      'layout': {
                        type: 'folder',
                        children: {
                          'activity_main.xml': {
                            type: 'file',
                            language: 'xml',
                            content: `<?xml version="1.0" encoding="utf-8"?>
<androidx.constraintlayout.widget.ConstraintLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    android:layout_width="match_parent"
    android:layout_height="match_parent">

    <TextView
        android:id="@+id/textView"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="Hello World!"
        android:textSize="24sp"
        app:layout_constraintBottom_toBottomOf="parent"
        app:layout_constraintLeft_toLeftOf="parent"
        app:layout_constraintRight_toRightOf="parent"
        app:layout_constraintTop_toTopOf="parent" />

    <Button
        android:id="@+id/button"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:text="Click Me"
        app:layout_constraintTop_toBottomOf="@id/textView"
        app:layout_constraintLeft_toLeftOf="parent"
        app:layout_constraintRight_toRightOf="parent"
        android:layout_marginTop="16dp" />

</androidx.constraintlayout.widget.ConstraintLayout>`
                          }
                        }
                      },
                      'values': {
                        type: 'folder',
                        children: {
                          'strings.xml': {
                            type: 'file',
                            language: 'xml',
                            content: `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <string name="app_name">MyApp</string>
    <string name="hello_world">Hello World!</string>
    <string name="button_text">Click Me</string>
</resources>`
                          },
                          'colors.xml': {
                            type: 'file',
                            language: 'xml',
                            content: `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="colorPrimary">#6200EE</color>
    <color name="colorPrimaryDark">#3700B3</color>
    <color name="colorAccent">#03DAC5</color>
    <color name="white">#FFFFFF</color>
    <color name="black">#000000</color>
</resources>`
                          }
                        }
                      }
                    }
                  },
                  'AndroidManifest.xml': {
                    type: 'file',
                    language: 'xml',
                    content: `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.example.myapp">

    <uses-permission android:name="android.permission.INTERNET" />

    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="@string/app_name"
        android:theme="@style/Theme.AppCompat.Light">
        
        <activity
            android:name=".MainActivity"
            android:exported="true">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>

</manifest>`
                  }
                }
              }
            }
          },
          'build.gradle': {
            type: 'file',
            language: 'javascript',
            content: `plugins {
    id 'com.android.application'
}

android {
    compileSdkVersion 34
    
    defaultConfig {
        applicationId "com.example.myapp"
        minSdkVersion 21
        targetSdkVersion 34
        versionCode 1
        versionName "1.0"
    }
    
    buildTypes {
        release {
            minifyEnabled false
            proguardFiles getDefaultProguardFile('proguard-android-optimize.txt'),
                'proguard-rules.pro'
        }
    }
    
    compileOptions {
        sourceCompatibility JavaVersion.VERSION_1_8
        targetCompatibility JavaVersion.VERSION_1_8
    }
}

dependencies {
    implementation 'androidx.appcompat:appcompat:1.6.1'
    implementation 'com.google.android.material:material:1.11.0'
    implementation 'androidx.constraintlayout:constraintlayout:2.1.4'
    testImplementation 'junit:junit:4.13.2'
}`
          }
        }
      },
      'build.gradle': {
        type: 'file',
        language: 'javascript',
        content: `// Top-level build file
buildscript {
    repositories {
        google()
        mavenCentral()
    }
    dependencies {
        classpath 'com.android.tools.build:gradle:8.2.0'
    }
}

allprojects {
    repositories {
        google()
        mavenCentral()
    }
}

task clean(type: Delete) {
    delete rootProject.buildDir
}`
      },
      'settings.gradle': {
        type: 'file',
        language: 'javascript',
        content: `pluginManagement {
    repositories {
        google()
        mavenCentral()
        gradlePluginPortal()
    }
}

dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
    }
}

rootProject.name = "MyApp"
include ':app'`
      },
      'README.md': {
        type: 'file',
        language: 'markdown',
        content: `# MyApp

An Android application built with Mobile Android Studio.

## Features
- Material Design UI
- Clean architecture
- Ready for development

## Getting Started
1. Open in Mobile Android Studio
2. Edit your code
3. Build and run!
`
      }
    }
  }
};

export function flattenFileTree(tree, path = '') {
  const files = [];
  for (const [name, node] of Object.entries(tree)) {
    const fullPath = path ? `${path}/${name}` : name;
    if (node.type === 'folder') {
      files.push({ name, path: fullPath, type: 'folder', children: node.children });
      files.push(...flattenFileTree(node.children, fullPath));
    } else {
      files.push({ name, path: fullPath, type: 'file', language: node.language, content: node.content });
    }
  }
  return files;
}

export function getFileByPath(tree, filePath) {
  const parts = filePath.split('/');
  let current = tree;
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    if (!current[part]) return null;
    if (i === parts.length - 1) {
      return current[part];
    }
    if (current[part].type === 'folder') {
      current = current[part].children;
    } else {
      return null;
    }
  }
  return null;
}

export function setFileContent(tree, filePath, content) {
  const parts = filePath.split('/');
  let current = tree;
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    if (i === parts.length - 1) {
      if (current[part] && current[part].type === 'file') {
        current[part].content = content;
        return true;
      }
      return false;
    }
    if (current[part] && current[part].type === 'folder') {
      current = current[part].children;
    } else {
      return false;
    }
  }
  return false;
}

export function addFile(tree, parentPath, fileName, fileType, language = 'javascript') {
  const parts = parentPath.split('/');
  let current = tree;
  for (const part of parts) {
    if (current[part] && current[part].type === 'folder') {
      current = current[part].children;
    } else {
      return false;
    }
  }
  if (fileType === 'folder') {
    current[fileName] = { type: 'folder', children: {} };
  } else {
    current[fileName] = { type: 'file', language, content: '' };
  }
  return true;
}

export function deleteItem(tree, filePath) {
  const parts = filePath.split('/');
  let current = tree;
  for (let i = 0; i < parts.length - 1; i++) {
    const part = parts[i];
    if (current[part] && current[part].type === 'folder') {
      current = current[part].children;
    } else {
      return false;
    }
  }
  const lastPart = parts[parts.length - 1];
  if (current[lastPart]) {
    delete current[lastPart];
    return true;
  }
  return false;
}

export function getLanguageFromFileName(fileName) {
  const ext = fileName.split('.').pop().toLowerCase();
  const langMap = {
    'java': 'java',
    'kt': 'java',
    'py': 'python',
    'js': 'javascript',
    'jsx': 'javascript',
    'ts': 'javascript',
    'tsx': 'javascript',
    'html': 'html',
    'css': 'css',
    'xml': 'xml',
    'json': 'json',
    'md': 'markdown',
    'gradle': 'javascript',
    'c': 'cpp',
    'cpp': 'cpp',
    'h': 'cpp',
    'hpp': 'cpp',
  };
  return langMap[ext] || 'javascript';
}

export { defaultFiles };
