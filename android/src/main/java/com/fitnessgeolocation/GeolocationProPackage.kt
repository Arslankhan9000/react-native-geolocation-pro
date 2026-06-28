package com.fitnessgeolocation

import com.facebook.react.TurboReactPackage
import com.facebook.react.bridge.NativeModule
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.module.model.ReactModuleInfo
import com.facebook.react.module.model.ReactModuleInfoProvider
import com.facebook.react.uimanager.ViewManager

/**
 * Package entry for autolinking.
 *
 * - Classic bridge: provides `GeolocationProModule`
 * - New Architecture: the JS side prefers TurboModule (codegen). Native side can
 *   evolve to a codegen-backed module without breaking autolinking.
 */
class GeolocationProPackage : TurboReactPackage() {

  override fun getModule(name: String, reactContext: ReactApplicationContext): NativeModule? {
    return if (name == GeolocationProModule.NAME) GeolocationProModule(reactContext) else null
  }

  override fun getReactModuleInfoProvider(): ReactModuleInfoProvider {
    return ReactModuleInfoProvider {
      mapOf(
        GeolocationProModule.NAME to ReactModuleInfo(
          GeolocationProModule.NAME,
          GeolocationProModule.NAME,
          false, // canOverrideExistingModule
          false, // needsEagerInit
          true, // hasConstants
          false, // isCxxModule
          true, // isTurboModule (exposed as Turbo-capable via this package)
        ),
      )
    }
  }

  override fun createViewManagers(reactContext: ReactApplicationContext): List<ViewManager<*, *>> {
    return emptyList()
  }
}
