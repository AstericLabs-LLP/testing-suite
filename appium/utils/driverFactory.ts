import { remote } from 'webdriverio'
import dotenv from 'dotenv'
import path from 'path'

dotenv.config({ path: path.resolve(__dirname, '../../.env') })

const APPIUM_HOST = process.env.APPIUM_HOST ?? 'localhost'
const APPIUM_PORT = parseInt(process.env.APPIUM_PORT ?? '4723', 10)

// ─── Android capabilities ──────────────────────────────────────────────────────

export const androidCapabilities = {
  platformName: 'Android',
  'appium:automationName': 'UiAutomator2',
  'appium:deviceName': process.env.ANDROID_DEVICE_NAME ?? 'emulator-5554',
  'appium:app': process.env.ANDROID_APP_PATH ?? './app/android/app-debug.apk',
  'appium:newCommandTimeout': 60,
  'appium:noReset': false,
  'appium:fullReset': false,
}

// ─── iOS capabilities ─────────────────────────────────────────────────────────

export const iosCapabilities = {
  platformName: 'iOS',
  'appium:automationName': 'XCUITest',
  'appium:deviceName': process.env.IOS_DEVICE_NAME ?? 'iPhone 15 Simulator',
  'appium:bundleId': process.env.IOS_BUNDLE_ID ?? 'com.yourcompany.app',
  'appium:app': process.env.IOS_APP_PATH ?? './app/ios/App.app',
  'appium:newCommandTimeout': 60,
  'appium:noReset': false,
}

// ─── Driver factory ───────────────────────────────────────────────────────────

export type Platform = 'android' | 'ios'

export async function buildAppiumDriver(platform: Platform): Promise<WebdriverIO.Browser> {
  const capabilities = platform === 'android' ? androidCapabilities : iosCapabilities

  return remote({
    hostname: APPIUM_HOST,
    port: APPIUM_PORT,
    path: '/wd/hub',
    logLevel: 'warn',
    capabilities,
    waitforTimeout: 30_000,
    connectionRetryTimeout: 120_000,
    connectionRetryCount: 3,
  })
}

export async function quitAppiumDriver(driver: WebdriverIO.Browser): Promise<void> {
  try {
    await driver.deleteSession()
  } catch {
    // ignore
  }
}
