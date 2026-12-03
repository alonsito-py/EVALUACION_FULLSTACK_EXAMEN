@echo off
setlocal
set MAVEN_VERSION=3.9.11
set MAVEN_HOME=%USERPROFILE%\.m2\wrapper\apache-maven-%MAVEN_VERSION%

if exist "%MAVEN_HOME%\bin\mvn.cmd" goto run_maven
where mvn >nul 2>nul
if %ERRORLEVEL%==0 goto run_system_maven

echo Maven no esta instalado. Descargando Apache Maven %MAVEN_VERSION%...
set WRAPPER_DIR=%USERPROFILE%\.m2\wrapper
set MAVEN_ZIP=%WRAPPER_DIR%\apache-maven-%MAVEN_VERSION%-bin.zip
if not exist "%WRAPPER_DIR%" mkdir "%WRAPPER_DIR%"
powershell -NoProfile -ExecutionPolicy Bypass -Command "$ProgressPreference='SilentlyContinue'; Invoke-WebRequest -Uri 'https://archive.apache.org/dist/maven/maven-3/%MAVEN_VERSION%/binaries/apache-maven-%MAVEN_VERSION%-bin.zip' -OutFile '%MAVEN_ZIP%'; Expand-Archive -Path '%MAVEN_ZIP%' -DestinationPath '%WRAPPER_DIR%' -Force"
if not exist "%MAVEN_HOME%\bin\mvn.cmd" (
  echo No se pudo descargar Maven. Instala Maven 3.9+ y vuelve a ejecutar.
  exit /b 1
)

:run_maven
call "%MAVEN_HOME%\bin\mvn.cmd" %*
exit /b %ERRORLEVEL%

:run_system_maven
mvn %*
exit /b %ERRORLEVEL%
