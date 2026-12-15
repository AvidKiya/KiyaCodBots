package app.kiyahub.mobile.wear

import android.app.Application
import app.kiyahub.mobile.wear.core.WatchAvatarFiles
import app.kiyahub.mobile.wear.core.WatchKeychain
import app.kiyahub.mobile.wear.core.WearHaptics
import app.kiyahub.mobile.wear.data.WearPreferences
import app.kiyahub.mobile.wear.surface.WearSurfaces

class WearApplication : Application() {
  override fun onCreate() {
    super.onCreate()
    WearPreferences.install(this)
    WatchKeychain.install(this)
    WatchAvatarFiles.install(this)
    WearHaptics.install(this)
    WearSurfaces.install(this)
  }
}
