/*! For license information please see 2ftl9.306.3df6f5be.chunk.js.LICENSE.txt */
export const id = 306;
export const ids = [306];
export const modules = {
    42378: (tt, jt, bt) => {
        bt.r(jt), bt.d(jt, {
          ActionCodeOperation: () => pt,
          ActionCodeURL: () => wj,
          AuthCredential: () => hj,
          AuthErrorCodes: () => rt,
          EmailAuthCredential: () => Fj,
          EmailAuthProvider: () => tb,
          FacebookAuthProvider: () => qb,
          FactorId: () => Qt,
          GithubAuthProvider: () => Wb,
          GoogleAuthProvider: () => Kb,
          OAuthCredential: () => Lj,
          OAuthProvider: () => db,
          OperationType: () => Vt,
          PhoneAuthCredential: () => fj,
          PhoneAuthProvider: () => qq,
          PhoneMultiFactorGenerator: () => dK,
          ProviderId: () => Ct,
          RecaptchaVerifier: () => fd,
          SAMLAuthProvider: () => ab,
          SignInMethod: () => Jt,
          TotpMultiFactorGenerator: () => qK,
          TotpSecret: () => WK,
          TwitterAuthProvider: () => Qb,
          applyActionCode: () => sb,
          beforeAuthStateChanged: () => Kd,
          browserLocalPersistence: () => ld,
          browserPopupRedirectResolver: () => tK,
          browserSessionPersistence: () => Yd,
          checkActionCode: () => mb,
          confirmPasswordReset: () => cb,
          connectAuthEmulator: () => Uj,
          createUserWithEmailAndPassword: () => Ub,
          debugErrorMap: () => Tt,
          deleteUser: () => Jd,
          fetchSignInMethodsForEmail: () => Pb,
          getAdditionalUserInfo: () => jd,
          getAuth: () => IK,
          getIdToken: () => Ft,
          getIdTokenResult: () => yt,
          getMultiFactorResolver: () => Id,
          getRedirectResult: () => vq,
          inMemoryPersistence: () => aj,
          indexedDBLocalPersistence: () => Zd,
          initializeAuth: () => ej,
          initializeRecaptchaConfig: () => dd,
          isSignInWithEmailLink: () => hb,
          linkWithCredential: () => Bb,
          linkWithPhoneNumber: () => tq,
          linkWithPopup: () => Iq,
          linkWithRedirect: () => Nq,
          multiFactor: () => od,
          onAuthStateChanged: () => Wd,
          onIdTokenChanged: () => qd,
          parseActionCodeURL: () => Aj,
          prodErrorMap: () => nt,
          reauthenticateWithCredential: () => Yb,
          reauthenticateWithPhoneNumber: () => jq,
          reauthenticateWithPopup: () => pq,
          reauthenticateWithRedirect: () => Yq,
          reload: () => jj,
          sendEmailVerification: () => ub,
          sendPasswordResetEmail: () => Hb,
          sendSignInLinkToEmail: () => xb,
          setPersistence: () => bd,
          signInAnonymously: () => pb,
          signInWithCredential: () => lb,
          signInWithCustomToken: () => Nb,
          signInWithEmailAndPassword: () => Gb,
          signInWithEmailLink: () => Zb,
          signInWithPhoneNumber: () => Ad,
          signInWithPopup: () => Vq,
          signInWithRedirect: () => Bq,
          signOut: () => Cd,
          unlink: () => ob,
          updateCurrentUser: () => Qd,
          updateEmail: () => Eb,
          updatePassword: () => Fb,
          updatePhoneNumber: () => dq,
          updateProfile: () => Xb,
          useDeviceLanguage: () => Dd,
          verifyBeforeUpdateEmail: () => gb,
          verifyPasswordResetCode: () => eb
        });
        var dt = bt(42360),
          qt = bt(42344);

        function Kt(tt, jt) {
          var bt = {};
          for (var dt in tt) Object.prototype.hasOwnProperty.call(tt, dt) && jt.indexOf(dt) < 0 && (bt[dt] = tt[dt]);
          if (null != tt && "function" === typeof Object.getOwnPropertySymbols) {
            var qt = 0;
            for (dt = Object.getOwnPropertySymbols(tt); qt < dt.length; qt++) jt.indexOf(dt[qt]) < 0 && Object.prototype.propertyIsEnumerable.call(tt, dt[qt]) && (bt[dt[qt]] = tt[dt[qt]])
          }
          return bt
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var Wt = bt(42368),
          Dt = bt(42353);
        const Qt = {
            PHONE: "phone",
            TOTP: "totp"
          },
          Ct = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          Jt = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          Vt = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          pt = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function It() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const Tt = function() {
            return {
              "admin-restricted-operation": "This operation is restricted to administrators only.",
              "argument-error": "",
              "app-not-authorized": "This app, identified by the domain where it's hosted, is not authorized to use Firebase Authentication with the provided API key. Review your key configuration in the Google API console.",
              "app-not-installed": "The requested mobile application corresponding to the identifier (Android package name or iOS bundle ID) provided is not installed on this device.",
              "captcha-check-failed": "The reCAPTCHA response token provided is either invalid, expired, already used or the domain associated with it does not match the list of whitelisted domains.",
              "code-expired": "The SMS code has expired. Please re-send the verification code to try again.",
              "cordova-not-ready": "Cordova framework is not ready.",
              "cors-unsupported": "This browser is not supported.",
              "credential-already-in-use": "This credential is already associated with a different user account.",
              "custom-token-mismatch": "The custom token corresponds to a different audience.",
              "requires-recent-login": "This operation is sensitive and requires recent authentication. Log in again before retrying this request.",
              "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK.",
              "dynamic-link-not-activated": "Please activate Dynamic Links in the Firebase Console and agree to the terms and conditions.",
              "email-change-needs-verification": "Multi-factor users must always have a verified email.",
              "email-already-in-use": "The email address is already in use by another account.",
              "emulator-config-failed": 'Auth instance has already been used to make a network call. Auth can no longer be configured to use the emulator. Try calling "connectAuthEmulator()" sooner.',
              "expired-action-code": "The action code has expired.",
              "cancelled-popup-request": "This operation has been cancelled due to another conflicting popup being opened.",
              "internal-error": "An internal AuthError has occurred.",
              "invalid-app-credential": "The phone verification request contains an invalid application verifier. The reCAPTCHA token response is either invalid or expired.",
              "invalid-app-id": "The mobile app identifier is not registed for the current project.",
              "invalid-user-token": "This user's credential isn't valid for this project. This can happen if the user's token has been tampered with, or if the user isn't for the project associated with this API key.",
              "invalid-auth-event": "An internal AuthError has occurred.",
              "invalid-verification-code": "The SMS verification code used to create the phone auth credential is invalid. Please resend the verification code sms and be sure to use the verification code provided by the user.",
              "invalid-continue-uri": "The continue URL provided in the request is invalid.",
              "invalid-cordova-configuration": "The following Cordova plugins must be installed to enable OAuth sign-in: cordova-plugin-buildinfo, cordova-universal-links-plugin, cordova-plugin-browsertab, cordova-plugin-inappbrowser and cordova-plugin-customurlscheme.",
              "invalid-custom-token": "The custom token format is incorrect. Please check the documentation.",
              "invalid-dynamic-link-domain": "The provided dynamic link domain is not configured or authorized for the current project.",
              "invalid-email": "The email address is badly formatted.",
              "invalid-emulator-scheme": "Emulator URL must start with a valid scheme (http:// or https://).",
              "invalid-api-key": "Your API key is invalid, please check you have copied it correctly.",
              "invalid-cert-hash": "The SHA-1 certificate hash provided is invalid.",
              "invalid-credential": "The supplied auth credential is malformed or has expired.",
              "invalid-message-payload": "The email template corresponding to this action contains invalid characters in its message. Please fix by going to the Auth email templates section in the Firebase Console.",
              "invalid-multi-factor-session": "The request does not contain a valid proof of first factor successful sign-in.",
              "invalid-oauth-provider": "EmailAuthProvider is not supported for this operation. This operation only supports OAuth providers.",
              "invalid-oauth-client-id": "The OAuth client ID provided is either invalid or does not match the specified API key.",
              "unauthorized-domain": "This domain is not authorized for OAuth operations for your Firebase project. Edit the list of authorized domains from the Firebase console.",
              "invalid-action-code": "The action code is invalid. This can happen if the code is malformed, expired, or has already been used.",
              "wrong-password": "The password is invalid or the user does not have a password.",
              "invalid-persistence-type": "The specified persistence type is invalid. It can only be local, session or none.",
              "invalid-phone-number": "The format of the phone number provided is incorrect. Please enter the phone number in a format that can be parsed into E.164 format. E.164 phone numbers are written in the format [+][country code][subscriber number including area code].",
              "invalid-provider-id": "The specified provider ID is invalid.",
              "invalid-recipient-email": "The email corresponding to this action failed to send as the provided recipient email address is invalid.",
              "invalid-sender": "The email template corresponding to this action contains an invalid sender email or name. Please fix by going to the Auth email templates section in the Firebase Console.",
              "invalid-verification-id": "The verification ID used to create the phone auth credential is invalid.",
              "invalid-tenant-id": "The Auth instance's tenant ID is invalid.",
              "login-blocked": "Login blocked by user-provided method: {$originalMessage}",
              "missing-android-pkg-name": "An Android Package Name must be provided if the Android App is required to be installed.",
              "auth-domain-config-required": "Be sure to include authDomain when calling firebase.initializeApp(), by following the instructions in the Firebase console.",
              "missing-app-credential": "The phone verification request is missing an application verifier assertion. A reCAPTCHA response token needs to be provided.",
              "missing-verification-code": "The phone auth credential was created with an empty SMS verification code.",
              "missing-continue-uri": "A continue URL must be provided in the request.",
              "missing-iframe-start": "An internal AuthError has occurred.",
              "missing-ios-bundle-id": "An iOS Bundle ID must be provided if an App Store ID is provided.",
              "missing-or-invalid-nonce": "The request does not contain a valid nonce. This can occur if the SHA-256 hash of the provided raw nonce does not match the hashed nonce in the ID token payload.",
              "missing-password": "A non-empty password must be provided",
              "missing-multi-factor-info": "No second factor identifier is provided.",
              "missing-multi-factor-session": "The request is missing proof of first factor successful sign-in.",
              "missing-phone-number": "To send verification codes, provide a phone number for the recipient.",
              "missing-verification-id": "The phone auth credential was created with an empty verification ID.",
              "app-deleted": "This instance of FirebaseApp has been deleted.",
              "multi-factor-info-not-found": "The user does not have a second factor matching the identifier provided.",
              "multi-factor-auth-required": "Proof of ownership of a second factor is required to complete sign-in.",
              "account-exists-with-different-credential": "An account already exists with the same email address but different sign-in credentials. Sign in using a provider associated with this email address.",
              "network-request-failed": "A network AuthError (such as timeout, interrupted connection or unreachable host) has occurred.",
              "no-auth-event": "An internal AuthError has occurred.",
              "no-such-provider": "User was not linked to an account with the given provider.",
              "null-user": "A null user object was provided as the argument for an operation which requires a non-null user object.",
              "operation-not-allowed": "The given sign-in provider is disabled for this Firebase project. Enable it in the Firebase console, under the sign-in method tab of the Auth section.",
              "operation-not-supported-in-this-environment": 'This operation is not supported in the environment this application is running on. "location.protocol" must be http, https or chrome-extension and web storage must be enabled.',
              "popup-blocked": "Unable to establish a connection with the popup. It may have been blocked by the browser.",
              "popup-closed-by-user": "The popup has been closed by the user before finalizing the operation.",
              "provider-already-linked": "User can only be linked to one identity for the given provider.",
              "quota-exceeded": "The project's quota for this operation has been exceeded.",
              "redirect-cancelled-by-user": "The redirect operation has been cancelled by the user before finalizing.",
              "redirect-operation-pending": "A redirect sign-in operation is already pending.",
              "rejected-credential": "The request contains malformed or mismatching credentials.",
              "second-factor-already-in-use": "The second factor is already enrolled on this account.",
              "maximum-second-factor-count-exceeded": "The maximum allowed number of second factors on a user has been exceeded.",
              "tenant-id-mismatch": "The provided tenant ID does not match the Auth instance's tenant ID",
              timeout: "The operation has timed out.",
              "user-token-expired": "The user's credential is no longer valid. The user must sign in again.",
              "too-many-requests": "We have blocked all requests from this device due to unusual activity. Try again later.",
              "unauthorized-continue-uri": "The domain of the continue URL is not whitelisted.  Please whitelist the domain in the Firebase console.",
              "unsupported-first-factor": "Enrolling a second factor or signing in with a multi-factor account requires sign-in with a supported first factor.",
              "unsupported-persistence-type": "The current environment does not support the specified persistence type.",
              "unsupported-tenant-operation": "This operation is not supported in a multi-tenant context.",
              "unverified-email": "The operation requires a verified email.",
              "user-cancelled": "The user did not grant your application the permissions it requested.",
              "user-not-found": "There is no user record corresponding to this identifier. The user may have been deleted.",
              "user-disabled": "The user account has been disabled by an administrator.",
              "user-mismatch": "The supplied credentials do not correspond to the previously signed in user.",
              "user-signed-out": "",
              "weak-password": "The password must be 6 characters long or more.",
              "web-storage-unsupported": "This browser is not supported or 3rd party cookies and data may be disabled.",
              "already-initialized": "initializeAuth() has already been called with different options. To avoid this error, call initializeAuth() with the same options as when it was originally called, or call getAuth() to return the already initialized instance.",
              "missing-recaptcha-token": "The reCAPTCHA token is missing when sending request to the backend.",
              "invalid-recaptcha-token": "The reCAPTCHA token is invalid when sending request to the backend.",
              "invalid-recaptcha-action": "The reCAPTCHA action is invalid when sending request to the backend.",
              "recaptcha-not-enabled": "reCAPTCHA Enterprise integration is not enabled for this project.",
              "missing-client-type": "The reCAPTCHA client type is missing when sending request to the backend.",
              "missing-recaptcha-version": "The reCAPTCHA version is missing when sending request to the backend.",
              "invalid-req-type": "Invalid request parameters.",
              "invalid-recaptcha-version": "The reCAPTCHA version is invalid when sending request to the backend."
            }
          },
          nt = It,
          ot = new dt.e("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          rt = {
            ADMIN_ONLY_OPERATION: "auth/admin-restricted-operation",
            ARGUMENT_ERROR: "auth/argument-error",
            APP_NOT_AUTHORIZED: "auth/app-not-authorized",
            APP_NOT_INSTALLED: "auth/app-not-installed",
            CAPTCHA_CHECK_FAILED: "auth/captcha-check-failed",
            CODE_EXPIRED: "auth/code-expired",
            CORDOVA_NOT_READY: "auth/cordova-not-ready",
            CORS_UNSUPPORTED: "auth/cors-unsupported",
            CREDENTIAL_ALREADY_IN_USE: "auth/credential-already-in-use",
            CREDENTIAL_MISMATCH: "auth/custom-token-mismatch",
            CREDENTIAL_TOO_OLD_LOGIN_AGAIN: "auth/requires-recent-login",
            DEPENDENT_SDK_INIT_BEFORE_AUTH: "auth/dependent-sdk-initialized-before-auth",
            DYNAMIC_LINK_NOT_ACTIVATED: "auth/dynamic-link-not-activated",
            EMAIL_CHANGE_NEEDS_VERIFICATION: "auth/email-change-needs-verification",
            EMAIL_EXISTS: "auth/email-already-in-use",
            EMULATOR_CONFIG_FAILED: "auth/emulator-config-failed",
            EXPIRED_OOB_CODE: "auth/expired-action-code",
            EXPIRED_POPUP_REQUEST: "auth/cancelled-popup-request",
            INTERNAL_ERROR: "auth/internal-error",
            INVALID_API_KEY: "auth/invalid-api-key",
            INVALID_APP_CREDENTIAL: "auth/invalid-app-credential",
            INVALID_APP_ID: "auth/invalid-app-id",
            INVALID_AUTH: "auth/invalid-user-token",
            INVALID_AUTH_EVENT: "auth/invalid-auth-event",
            INVALID_CERT_HASH: "auth/invalid-cert-hash",
            INVALID_CODE: "auth/invalid-verification-code",
            INVALID_CONTINUE_URI: "auth/invalid-continue-uri",
            INVALID_CORDOVA_CONFIGURATION: "auth/invalid-cordova-configuration",
            INVALID_CUSTOM_TOKEN: "auth/invalid-custom-token",
            INVALID_DYNAMIC_LINK_DOMAIN: "auth/invalid-dynamic-link-domain",
            INVALID_EMAIL: "auth/invalid-email",
            INVALID_EMULATOR_SCHEME: "auth/invalid-emulator-scheme",
            INVALID_IDP_RESPONSE: "auth/invalid-credential",
            INVALID_MESSAGE_PAYLOAD: "auth/invalid-message-payload",
            INVALID_MFA_SESSION: "auth/invalid-multi-factor-session",
            INVALID_OAUTH_CLIENT_ID: "auth/invalid-oauth-client-id",
            INVALID_OAUTH_PROVIDER: "auth/invalid-oauth-provider",
            INVALID_OOB_CODE: "auth/invalid-action-code",
            INVALID_ORIGIN: "auth/unauthorized-domain",
            INVALID_PASSWORD: "auth/wrong-password",
            INVALID_PERSISTENCE: "auth/invalid-persistence-type",
            INVALID_PHONE_NUMBER: "auth/invalid-phone-number",
            INVALID_PROVIDER_ID: "auth/invalid-provider-id",
            INVALID_RECIPIENT_EMAIL: "auth/invalid-recipient-email",
            INVALID_SENDER: "auth/invalid-sender",
            INVALID_SESSION_INFO: "auth/invalid-verification-id",
            INVALID_TENANT_ID: "auth/invalid-tenant-id",
            MFA_INFO_NOT_FOUND: "auth/multi-factor-info-not-found",
            MFA_REQUIRED: "auth/multi-factor-auth-required",
            MISSING_ANDROID_PACKAGE_NAME: "auth/missing-android-pkg-name",
            MISSING_APP_CREDENTIAL: "auth/missing-app-credential",
            MISSING_AUTH_DOMAIN: "auth/auth-domain-config-required",
            MISSING_CODE: "auth/missing-verification-code",
            MISSING_CONTINUE_URI: "auth/missing-continue-uri",
            MISSING_IFRAME_START: "auth/missing-iframe-start",
            MISSING_IOS_BUNDLE_ID: "auth/missing-ios-bundle-id",
            MISSING_OR_INVALID_NONCE: "auth/missing-or-invalid-nonce",
            MISSING_MFA_INFO: "auth/missing-multi-factor-info",
            MISSING_MFA_SESSION: "auth/missing-multi-factor-session",
            MISSING_PHONE_NUMBER: "auth/missing-phone-number",
            MISSING_SESSION_INFO: "auth/missing-verification-id",
            MODULE_DESTROYED: "auth/app-deleted",
            NEED_CONFIRMATION: "auth/account-exists-with-different-credential",
            NETWORK_REQUEST_FAILED: "auth/network-request-failed",
            NULL_USER: "auth/null-user",
            NO_AUTH_EVENT: "auth/no-auth-event",
            NO_SUCH_PROVIDER: "auth/no-such-provider",
            OPERATION_NOT_ALLOWED: "auth/operation-not-allowed",
            OPERATION_NOT_SUPPORTED: "auth/operation-not-supported-in-this-environment",
            POPUP_BLOCKED: "auth/popup-blocked",
            POPUP_CLOSED_BY_USER: "auth/popup-closed-by-user",
            PROVIDER_ALREADY_LINKED: "auth/provider-already-linked",
            QUOTA_EXCEEDED: "auth/quota-exceeded",
            REDIRECT_CANCELLED_BY_USER: "auth/redirect-cancelled-by-user",
            REDIRECT_OPERATION_PENDING: "auth/redirect-operation-pending",
            REJECTED_CREDENTIAL: "auth/rejected-credential",
            SECOND_FACTOR_ALREADY_ENROLLED: "auth/second-factor-already-in-use",
            SECOND_FACTOR_LIMIT_EXCEEDED: "auth/maximum-second-factor-count-exceeded",
            TENANT_ID_MISMATCH: "auth/tenant-id-mismatch",
            TIMEOUT: "auth/timeout",
            TOKEN_EXPIRED: "auth/user-token-expired",
            TOO_MANY_ATTEMPTS_TRY_LATER: "auth/too-many-requests",
            UNAUTHORIZED_DOMAIN: "auth/unauthorized-continue-uri",
            UNSUPPORTED_FIRST_FACTOR: "auth/unsupported-first-factor",
            UNSUPPORTED_PERSISTENCE: "auth/unsupported-persistence-type",
            UNSUPPORTED_TENANT_OPERATION: "auth/unsupported-tenant-operation",
            UNVERIFIED_EMAIL: "auth/unverified-email",
            USER_CANCELLED: "auth/user-cancelled",
            USER_DELETED: "auth/user-not-found",
            USER_DISABLED: "auth/user-disabled",
            USER_MISMATCH: "auth/user-mismatch",
            USER_SIGNED_OUT: "auth/user-signed-out",
            WEAK_PASSWORD: "auth/weak-password",
            WEB_STORAGE_UNSUPPORTED: "auth/web-storage-unsupported",
            ALREADY_INITIALIZED: "auth/already-initialized",
            RECAPTCHA_NOT_ENABLED: "auth/recaptcha-not-enabled",
            MISSING_RECAPTCHA_TOKEN: "auth/missing-recaptcha-token",
            INVALID_RECAPTCHA_TOKEN: "auth/invalid-recaptcha-token",
            INVALID_RECAPTCHA_ACTION: "auth/invalid-recaptcha-action",
            MISSING_CLIENT_TYPE: "auth/missing-client-type",
            MISSING_RECAPTCHA_VERSION: "auth/missing-recaptcha-version",
            INVALID_RECAPTCHA_VERSION: "auth/invalid-recaptcha-version",
            INVALID_REQ_TYPE: "auth/invalid-req-type"
          },
          it = new Wt.e("@firebase/auth");

        function Rt(tt) {
          if (it.logLevel <= Wt.d.ERROR) {
            for (var jt = arguments.length, bt = new Array(jt > 1 ? jt - 1 : 0), dt = 1; dt < jt; dt++) bt[dt - 1] = arguments[dt];
            it.error(`Auth (${qt.h}): ${tt}`, ...bt)
          }
        }

        function zt(tt) {
          for (var jt = arguments.length, bt = new Array(jt > 1 ? jt - 1 : 0), dt = 1; dt < jt; dt++) bt[dt - 1] = arguments[dt];
          throw Nt(tt, ...bt)
        }

        function lt(tt) {
          for (var jt = arguments.length, bt = new Array(jt > 1 ? jt - 1 : 0), dt = 1; dt < jt; dt++) bt[dt - 1] = arguments[dt];
          return Nt(tt, ...bt)
        }

        function Bt(tt, jt, bt) {
          const qt = Object.assign(Object.assign({}, nt()), {
            [jt]: bt
          });
          return new dt.e("auth", "Firebase", qt).create(jt, {
            appName: tt.name
          })
        }

        function Yt(tt, jt, bt) {
          if (!(jt instanceof bt)) throw bt.name !== jt.constructor.name && zt(tt, "argument-error"), Bt(tt, "argument-error", `Type of ${jt.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function Nt(tt) {
          for (var jt = arguments.length, bt = new Array(jt > 1 ? jt - 1 : 0), dt = 1; dt < jt; dt++) bt[dt - 1] = arguments[dt];
          if ("string" !== typeof tt) {
            const jt = bt[0],
              dt = [...bt.slice(1)];
            return dt[0] && (dt[0].appName = tt.name), tt._errorFactory.create(jt, ...dt)
          }
          return ot.create(tt, ...bt)
        }

        function vt(tt, jt) {
          if (!tt) {
            for (var bt = arguments.length, dt = new Array(bt > 2 ? bt - 2 : 0), qt = 2; qt < bt; qt++) dt[qt - 2] = arguments[qt];
            throw Nt(jt, ...dt)
          }
        }

        function Ot(tt) {
          const jt = "INTERNAL ASSERTION FAILED: " + tt;
          throw Rt(jt), new Error(jt)
        }

        function St(tt, jt) {
          tt || Ot(jt)
        }

        function Mt() {
          var tt;
          return "undefined" !== typeof self && (null === (tt = self.location) || void 0 === tt ? void 0 : tt.href) || ""
        }

        function Ht() {
          return "http:" === ct() || "https:" === ct()
        }

        function ct() {
          var tt;
          return "undefined" !== typeof self && (null === (tt = self.location) || void 0 === tt ? void 0 : tt.protocol) || null
        }
        class st {
          constructor(tt, jt) {
            this.shortDelay = tt, this.longDelay = jt, St(jt > tt, "Short delay should be less than long delay!"), this.isMobile = (0, dt.bb)() || (0, dt.cb)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (Ht() || (0, dt.Q)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function mt(tt, jt) {
          St(tt.emulator, "Emulator should always be set here");
          const {
            url: bt
          } = tt.emulator;
          return jt ? `${bt}${jt.startsWith("/")?jt.slice(1):jt}` : bt
        }
        class et {
          static initialize(tt, jt, bt) {
            this.fetchImpl = tt, jt && (this.headersImpl = jt), bt && (this.responseImpl = bt)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void Ot("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void Ot("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void Ot("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const Ut = {
            CREDENTIAL_MISMATCH: "custom-token-mismatch",
            MISSING_CUSTOM_TOKEN: "internal-error",
            INVALID_IDENTIFIER: "invalid-email",
            MISSING_CONTINUE_URI: "internal-error",
            INVALID_PASSWORD: "wrong-password",
            MISSING_PASSWORD: "missing-password",
            EMAIL_EXISTS: "email-already-in-use",
            PASSWORD_LOGIN_DISABLED: "operation-not-allowed",
            INVALID_IDP_RESPONSE: "invalid-credential",
            INVALID_PENDING_TOKEN: "invalid-credential",
            FEDERATED_USER_ID_ALREADY_LINKED: "credential-already-in-use",
            MISSING_REQ_TYPE: "internal-error",
            EMAIL_NOT_FOUND: "user-not-found",
            RESET_PASSWORD_EXCEED_LIMIT: "too-many-requests",
            EXPIRED_OOB_CODE: "expired-action-code",
            INVALID_OOB_CODE: "invalid-action-code",
            MISSING_OOB_CODE: "internal-error",
            CREDENTIAL_TOO_OLD_LOGIN_AGAIN: "requires-recent-login",
            INVALID_ID_TOKEN: "invalid-user-token",
            TOKEN_EXPIRED: "user-token-expired",
            USER_NOT_FOUND: "user-token-expired",
            TOO_MANY_ATTEMPTS_TRY_LATER: "too-many-requests",
            INVALID_CODE: "invalid-verification-code",
            INVALID_SESSION_INFO: "invalid-verification-id",
            INVALID_TEMPORARY_PROOF: "invalid-credential",
            MISSING_SESSION_INFO: "missing-verification-id",
            SESSION_EXPIRED: "code-expired",
            MISSING_ANDROID_PACKAGE_NAME: "missing-android-pkg-name",
            UNAUTHORIZED_DOMAIN: "unauthorized-continue-uri",
            INVALID_OAUTH_CLIENT_ID: "invalid-oauth-client-id",
            ADMIN_ONLY_OPERATION: "admin-restricted-operation",
            INVALID_MFA_PENDING_CREDENTIAL: "invalid-multi-factor-session",
            MFA_ENROLLMENT_NOT_FOUND: "multi-factor-info-not-found",
            MISSING_MFA_ENROLLMENT_ID: "missing-multi-factor-info",
            MISSING_MFA_PENDING_CREDENTIAL: "missing-multi-factor-session",
            SECOND_FACTOR_EXISTS: "second-factor-already-in-use",
            SECOND_FACTOR_LIMIT_EXCEEDED: "maximum-second-factor-count-exceeded",
            BLOCKING_FUNCTION_ERROR_RESPONSE: "internal-error",
            RECAPTCHA_NOT_ENABLED: "recaptcha-not-enabled",
            MISSING_RECAPTCHA_TOKEN: "missing-recaptcha-token",
            INVALID_RECAPTCHA_TOKEN: "invalid-recaptcha-token",
            INVALID_RECAPTCHA_ACTION: "invalid-recaptcha-action",
            MISSING_CLIENT_TYPE: "missing-client-type",
            MISSING_RECAPTCHA_VERSION: "missing-recaptcha-version",
            INVALID_RECAPTCHA_VERSION: "invalid-recaptcha-version",
            INVALID_REQ_TYPE: "invalid-req-type"
          },
          Gt = new st(3e4, 6e4);

        function xt(tt, jt) {
          return tt.tenantId && !jt.tenantId ? Object.assign(Object.assign({}, jt), {
            tenantId: tt.tenantId
          }) : jt
        }
        async function ht(tt, jt, bt, qt) {
          return Zt(tt, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let Kt = {},
              Wt = {};
            qt && ("GET" === jt ? Wt = qt : Kt = {
              body: JSON.stringify(qt)
            });
            const Dt = (0, dt.gb)(Object.assign({
                key: tt.config.apiKey
              }, Wt)).slice(1),
              Qt = await tt._getAdditionalHeaders();
            return Qt["Content-Type"] = "application/json", tt.languageCode && (Qt["X-Firebase-Locale"] = tt.languageCode), et.fetch()(ut(tt, tt.config.apiHost, bt, Dt), Object.assign({
              method: jt,
              headers: Qt,
              referrerPolicy: "no-referrer"
            }, Kt))
          }))
        }
        async function Zt(tt, jt, bt) {
          tt._canInitEmulator = !1;
          const qt = Object.assign(Object.assign({}, Ut), jt);
          try {
            const jt = new gt(tt),
              dt = await Promise.race([bt(), jt.promise]);
            jt.clearNetworkTimeout();
            const Kt = await dt.json();
            if ("needConfirmation" in Kt) throw Xt(tt, "account-exists-with-different-credential", Kt);
            if (dt.ok && !("errorMessage" in Kt)) return Kt;
            {
              const jt = dt.ok ? Kt.errorMessage : Kt.error.message,
                [bt, Wt] = jt.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === bt) throw Xt(tt, "credential-already-in-use", Kt);
              if ("EMAIL_EXISTS" === bt) throw Xt(tt, "email-already-in-use", Kt);
              if ("USER_DISABLED" === bt) throw Xt(tt, "user-disabled", Kt);
              const Dt = qt[bt] || bt.toLowerCase().replace(/[_\s]+/g, "-");
              if (Wt) throw Bt(tt, Dt, Wt);
              zt(tt, Dt)
            }
          } catch (Kt) {
            if (Kt instanceof dt.i) throw Kt;
            zt(tt, "network-request-failed", {
              message: String(Kt)
            })
          }
        }
        async function Pt(tt, jt, bt, dt) {
          let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const Kt = await ht(tt, jt, bt, dt, qt);
          return "mfaPendingCredential" in Kt && zt(tt, "multi-factor-auth-required", {
            _serverResponse: Kt
          }), Kt
        }

        function ut(tt, jt, bt, dt) {
          const qt = `${jt}${bt}?${dt}`;
          return tt.config.emulator ? mt(tt.config, qt) : `${tt.config.apiScheme}://${qt}`
        }
        class gt {
          constructor(tt) {
            this.auth = tt, this.timer = null, this.promise = new Promise(((tt, jt) => {
              this.timer = setTimeout((() => jt(lt(this.auth, "network-request-failed"))), Gt.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function Xt(tt, jt, bt) {
          const dt = {
            appName: tt.name
          };
          bt.email && (dt.email = bt.email), bt.phoneNumber && (dt.phoneNumber = bt.phoneNumber);
          const qt = lt(tt, jt, dt);
          return qt.customData._tokenResponse = bt, qt
        }

        function Et(tt) {
          if (tt) try {
            const jt = new Date(Number(tt));
            if (!isNaN(jt.getTime())) return jt.toUTCString()
          } catch (jt) {}
        }

        function Ft(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, dt.M)(tt).getIdToken(jt)
        }
        async function yt(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const bt = (0, dt.M)(tt),
            qt = await bt.getIdToken(jt),
            Kt = kt(qt);
          vt(Kt && Kt.exp && Kt.auth_time && Kt.iat, bt.auth, "internal-error");
          const Wt = "object" === typeof Kt.firebase ? Kt.firebase : void 0,
            Dt = null === Wt || void 0 === Wt ? void 0 : Wt.sign_in_provider;
          return {
            claims: Kt,
            token: qt,
            authTime: Et(Lt(Kt.auth_time)),
            issuedAtTime: Et(Lt(Kt.iat)),
            expirationTime: Et(Lt(Kt.exp)),
            signInProvider: Dt || null,
            signInSecondFactor: (null === Wt || void 0 === Wt ? void 0 : Wt.sign_in_second_factor) || null
          }
        }

        function Lt(tt) {
          return 1e3 * Number(tt)
        }

        function kt(tt) {
          const [jt, bt, qt] = tt.split(".");
          if (void 0 === jt || void 0 === bt || void 0 === qt) return Rt("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const tt = (0, dt.m)(bt);
            return tt ? JSON.parse(tt) : (Rt("Failed to decode base64 JWT payload"), null)
          } catch (Kt) {
            return Rt("Caught error parsing JWT payload as JSON", null === Kt || void 0 === Kt ? void 0 : Kt.toString()), null
          }
        }
        async function ft(tt, jt) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return jt;
          try {
            return await jt
          } catch (bt) {
            throw bt instanceof dt.i && function(tt) {
              let {
                code: jt
              } = tt;
              return "auth/user-disabled" === jt || "auth/user-token-expired" === jt
            }(bt) && tt.auth.currentUser === tt && await tt.auth.signOut(), bt
          }
        }
        class wt {
          constructor(tt) {
            this.user = tt, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(tt) {
            var jt;
            if (tt) {
              const tt = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), tt
            } {
              this.errorBackoff = 3e4;
              const tt = (null !== (jt = this.user.stsTokenManager.expirationTime) && void 0 !== jt ? jt : 0) - Date.now() - 3e5;
              return Math.max(0, tt)
            }
          }
          schedule() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const jt = this.getInterval(tt);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), jt)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (tt) {
              return void("auth/network-request-failed" === (null === tt || void 0 === tt ? void 0 : tt.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class At {
          constructor(tt, jt) {
            this.createdAt = tt, this.lastLoginAt = jt, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = Et(this.lastLoginAt), this.creationTime = Et(this.createdAt)
          }
          _copy(tt) {
            this.createdAt = tt.createdAt, this.lastLoginAt = tt.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function tj(tt) {
          var jt;
          const bt = tt.auth,
            dt = await tt.getIdToken(),
            qt = await ft(tt, async function(tt, jt) {
              return ht(tt, "POST", "/v1/accounts:lookup", jt)
            }(bt, {
              idToken: dt
            }));
          vt(null === qt || void 0 === qt ? void 0 : qt.users.length, bt, "internal-error");
          const Wt = qt.users[0];
          tt._notifyReloadListener(Wt);
          const Dt = (null === (jt = Wt.providerUserInfo) || void 0 === jt ? void 0 : jt.length) ? Wt.providerUserInfo.map((tt => {
            var {
              providerId: jt
            } = tt, bt = Kt(tt, ["providerId"]);
            return {
              providerId: jt,
              uid: bt.rawId || "",
              displayName: bt.displayName || null,
              email: bt.email || null,
              phoneNumber: bt.phoneNumber || null,
              photoURL: bt.photoUrl || null
            }
          })) : [];
          const Qt = (Ct = tt.providerData, Jt = Dt, [...Ct.filter((tt => !Jt.some((jt => jt.providerId === tt.providerId)))), ...Jt]);
          var Ct, Jt;
          const Vt = tt.isAnonymous,
            pt = !(tt.email && Wt.passwordHash) && !(null === Qt || void 0 === Qt ? void 0 : Qt.length),
            It = !!Vt && pt,
            Tt = {
              uid: Wt.localId,
              displayName: Wt.displayName || null,
              photoURL: Wt.photoUrl || null,
              email: Wt.email || null,
              emailVerified: Wt.emailVerified || !1,
              phoneNumber: Wt.phoneNumber || null,
              tenantId: Wt.tenantId || null,
              providerData: Qt,
              metadata: new At(Wt.createdAt, Wt.lastLoginAt),
              isAnonymous: It
            };
          Object.assign(tt, Tt)
        }
        async function jj(tt) {
          const jt = (0, dt.M)(tt);
          await tj(jt), await jt.auth._persistUserIfCurrent(jt), jt.auth._notifyListenersIfCurrent(jt)
        }
        class bj {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(tt) {
            vt(tt.idToken, "internal-error"), vt("undefined" !== typeof tt.idToken, "internal-error"), vt("undefined" !== typeof tt.refreshToken, "internal-error");
            const jt = "expiresIn" in tt && "undefined" !== typeof tt.expiresIn ? Number(tt.expiresIn) : function(tt) {
              const jt = kt(tt);
              return vt(jt, "internal-error"), vt("undefined" !== typeof jt.exp, "internal-error"), vt("undefined" !== typeof jt.iat, "internal-error"), Number(jt.exp) - Number(jt.iat)
            }(tt.idToken);
            this.updateTokensAndExpiration(tt.idToken, tt.refreshToken, jt)
          }
          async getToken(tt) {
            let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return vt(!this.accessToken || this.refreshToken, tt, "user-token-expired"), jt || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(tt, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(tt, jt) {
            const {
              accessToken: bt,
              refreshToken: qt,
              expiresIn: Kt
            } = await async function(tt, jt) {
              const bt = await Zt(tt, {}, (async () => {
                const bt = (0, dt.gb)({
                    grant_type: "refresh_token",
                    refresh_token: jt
                  }).slice(1),
                  {
                    tokenApiHost: qt,
                    apiKey: Kt
                  } = tt.config,
                  Wt = ut(tt, qt, "/v1/token", `key=${Kt}`),
                  Dt = await tt._getAdditionalHeaders();
                return Dt["Content-Type"] = "application/x-www-form-urlencoded", et.fetch()(Wt, {
                  method: "POST",
                  headers: Dt,
                  body: bt
                })
              }));
              return {
                accessToken: bt.access_token,
                expiresIn: bt.expires_in,
                refreshToken: bt.refresh_token
              }
            }(tt, jt);
            this.updateTokensAndExpiration(bt, qt, Number(Kt))
          }
          updateTokensAndExpiration(tt, jt, bt) {
            this.refreshToken = jt || null, this.accessToken = tt || null, this.expirationTime = Date.now() + 1e3 * bt
          }
          static fromJSON(tt, jt) {
            const {
              refreshToken: bt,
              accessToken: dt,
              expirationTime: qt
            } = jt, Kt = new bj;
            return bt && (vt("string" === typeof bt, "internal-error", {
              appName: tt
            }), Kt.refreshToken = bt), dt && (vt("string" === typeof dt, "internal-error", {
              appName: tt
            }), Kt.accessToken = dt), qt && (vt("number" === typeof qt, "internal-error", {
              appName: tt
            }), Kt.expirationTime = qt), Kt
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(tt) {
            this.accessToken = tt.accessToken, this.refreshToken = tt.refreshToken, this.expirationTime = tt.expirationTime
          }
          _clone() {
            return Object.assign(new bj, this.toJSON())
          }
          _performRefresh() {
            return Ot("not implemented")
          }
        }

        function dj(tt, jt) {
          vt("string" === typeof tt || "undefined" === typeof tt, "internal-error", {
            appName: jt
          })
        }
        class qj {
          constructor(tt) {
            var {
              uid: jt,
              auth: bt,
              stsTokenManager: dt
            } = tt, qt = Kt(tt, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new wt(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = jt, this.auth = bt, this.stsTokenManager = dt, this.accessToken = dt.accessToken, this.displayName = qt.displayName || null, this.email = qt.email || null, this.emailVerified = qt.emailVerified || !1, this.phoneNumber = qt.phoneNumber || null, this.photoURL = qt.photoURL || null, this.isAnonymous = qt.isAnonymous || !1, this.tenantId = qt.tenantId || null, this.providerData = qt.providerData ? [...qt.providerData] : [], this.metadata = new At(qt.createdAt || void 0, qt.lastLoginAt || void 0)
          }
          async getIdToken(tt) {
            const jt = await ft(this, this.stsTokenManager.getToken(this.auth, tt));
            return vt(jt, this.auth, "internal-error"), this.accessToken !== jt && (this.accessToken = jt, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), jt
          }
          getIdTokenResult(tt) {
            return yt(this, tt)
          }
          reload() {
            return jj(this)
          }
          _assign(tt) {
            this !== tt && (vt(this.uid === tt.uid, this.auth, "internal-error"), this.displayName = tt.displayName, this.photoURL = tt.photoURL, this.email = tt.email, this.emailVerified = tt.emailVerified, this.phoneNumber = tt.phoneNumber, this.isAnonymous = tt.isAnonymous, this.tenantId = tt.tenantId, this.providerData = tt.providerData.map((tt => Object.assign({}, tt))), this.metadata._copy(tt.metadata), this.stsTokenManager._assign(tt.stsTokenManager))
          }
          _clone(tt) {
            const jt = new qj(Object.assign(Object.assign({}, this), {
              auth: tt,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return jt.metadata._copy(this.metadata), jt
          }
          _onReload(tt) {
            vt(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = tt, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(tt) {
            this.reloadListener ? this.reloadListener(tt) : this.reloadUserInfo = tt
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(tt) {
            let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              bt = !1;
            tt.idToken && tt.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(tt), bt = !0), jt && await tj(this), await this.auth._persistUserIfCurrent(this), bt && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const tt = await this.getIdToken();
            return await ft(this, async function(tt, jt) {
              return ht(tt, "POST", "/v1/accounts:delete", jt)
            }(this.auth, {
              idToken: tt
            })), this.stsTokenManager.clearRefreshToken(), this.auth.signOut()
          }
          toJSON() {
            return Object.assign(Object.assign({
              uid: this.uid,
              email: this.email || void 0,
              emailVerified: this.emailVerified,
              displayName: this.displayName || void 0,
              isAnonymous: this.isAnonymous,
              photoURL: this.photoURL || void 0,
              phoneNumber: this.phoneNumber || void 0,
              tenantId: this.tenantId || void 0,
              providerData: this.providerData.map((tt => Object.assign({}, tt))),
              stsTokenManager: this.stsTokenManager.toJSON(),
              _redirectEventId: this._redirectEventId
            }, this.metadata.toJSON()), {
              apiKey: this.auth.config.apiKey,
              appName: this.auth.name
            })
          }
          get refreshToken() {
            return this.stsTokenManager.refreshToken || ""
          }
          static _fromJSON(tt, jt) {
            var bt, dt, qt, Kt, Wt, Dt, Qt, Ct;
            const Jt = null !== (bt = jt.displayName) && void 0 !== bt ? bt : void 0,
              Vt = null !== (dt = jt.email) && void 0 !== dt ? dt : void 0,
              pt = null !== (qt = jt.phoneNumber) && void 0 !== qt ? qt : void 0,
              It = null !== (Kt = jt.photoURL) && void 0 !== Kt ? Kt : void 0,
              Tt = null !== (Wt = jt.tenantId) && void 0 !== Wt ? Wt : void 0,
              nt = null !== (Dt = jt._redirectEventId) && void 0 !== Dt ? Dt : void 0,
              ot = null !== (Qt = jt.createdAt) && void 0 !== Qt ? Qt : void 0,
              rt = null !== (Ct = jt.lastLoginAt) && void 0 !== Ct ? Ct : void 0,
              {
                uid: it,
                emailVerified: Rt,
                isAnonymous: zt,
                providerData: lt,
                stsTokenManager: Bt
              } = jt;
            vt(it && Bt, tt, "internal-error");
            const Yt = bj.fromJSON(this.name, Bt);
            vt("string" === typeof it, tt, "internal-error"), dj(Jt, tt.name), dj(Vt, tt.name), vt("boolean" === typeof Rt, tt, "internal-error"), vt("boolean" === typeof zt, tt, "internal-error"), dj(pt, tt.name), dj(It, tt.name), dj(Tt, tt.name), dj(nt, tt.name), dj(ot, tt.name), dj(rt, tt.name);
            const Nt = new qj({
              uid: it,
              auth: tt,
              email: Vt,
              emailVerified: Rt,
              displayName: Jt,
              isAnonymous: zt,
              photoURL: It,
              phoneNumber: pt,
              tenantId: Tt,
              stsTokenManager: Yt,
              createdAt: ot,
              lastLoginAt: rt
            });
            return lt && Array.isArray(lt) && (Nt.providerData = lt.map((tt => Object.assign({}, tt)))), nt && (Nt._redirectEventId = nt), Nt
          }
          static async _fromIdTokenResponse(tt, jt) {
            let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const dt = new bj;
            dt.updateFromServerResponse(jt);
            const qt = new qj({
              uid: jt.localId,
              auth: tt,
              stsTokenManager: dt,
              isAnonymous: bt
            });
            return await tj(qt), qt
          }
        }
        const Kj = new Map;

        function Wj(tt) {
          St(tt instanceof Function, "Expected a class definition");
          let jt = Kj.get(tt);
          return jt ? (St(jt instanceof tt, "Instance stored in cache mismatched with class"), jt) : (jt = new tt, Kj.set(tt, jt), jt)
        }
        class Dj {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(tt, jt) {
            this.storage[tt] = jt
          }
          async _get(tt) {
            const jt = this.storage[tt];
            return void 0 === jt ? null : jt
          }
          async _remove(tt) {
            delete this.storage[tt]
          }
          _addListener(tt, jt) {}
          _removeListener(tt, jt) {}
        }
        Dj.type = "NONE";
        const aj = Dj;

        function Qj(tt, jt, bt) {
          return `firebase:${tt}:${jt}:${bt}`
        }
        class Cj {
          constructor(tt, jt, bt) {
            this.persistence = tt, this.auth = jt, this.userKey = bt;
            const {
              config: dt,
              name: qt
            } = this.auth;
            this.fullUserKey = Qj(this.userKey, dt.apiKey, qt), this.fullPersistenceKey = Qj("persistence", dt.apiKey, qt), this.boundEventHandler = jt._onStorageEvent.bind(jt), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(tt) {
            return this.persistence._set(this.fullUserKey, tt.toJSON())
          }
          async getCurrentUser() {
            const tt = await this.persistence._get(this.fullUserKey);
            return tt ? qj._fromJSON(this.auth, tt) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(tt) {
            if (this.persistence === tt) return;
            const jt = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = tt, jt ? this.setCurrentUser(jt) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(tt, jt) {
            let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!jt.length) return new Cj(Wj(aj), tt, bt);
            const dt = (await Promise.all(jt.map((async tt => {
              if (await tt._isAvailable()) return tt
            })))).filter((tt => tt));
            let qt = dt[0] || Wj(aj);
            const Kt = Qj(bt, tt.config.apiKey, tt.name);
            let Wt = null;
            for (const Ct of jt) try {
              const jt = await Ct._get(Kt);
              if (jt) {
                const bt = qj._fromJSON(tt, jt);
                Ct !== qt && (Wt = bt), qt = Ct;
                break
              }
            } catch (Qt) {}
            const Dt = dt.filter((tt => tt._shouldAllowMigration));
            return qt._shouldAllowMigration && Dt.length ? (qt = Dt[0], Wt && await qt._set(Kt, Wt.toJSON()), await Promise.all(jt.map((async tt => {
              if (tt !== qt) try {
                await tt._remove(Kt)
              } catch (Qt) {}
            }))), new Cj(qt, tt, bt)) : new Cj(qt, tt, bt)
          }
        }

        function Jj(tt) {
          const jt = tt.toLowerCase();
          if (jt.includes("opera/") || jt.includes("opr/") || jt.includes("opios/")) return "Opera";
          if (Tj(jt)) return "IEMobile";
          if (jt.includes("msie") || jt.includes("trident/")) return "IE";
          if (jt.includes("edge/")) return "Edge";
          if (Vj(jt)) return "Firefox";
          if (jt.includes("silk/")) return "Silk";
          if (oj(jt)) return "Blackberry";
          if (rj(jt)) return "Webos";
          if (pj(jt)) return "Safari";
          if ((jt.includes("chrome/") || Ij(jt)) && !jt.includes("edge/")) return "Chrome";
          if (nj(jt)) return "Android";
          {
            const jt = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              bt = tt.match(jt);
            if (2 === (null === bt || void 0 === bt ? void 0 : bt.length)) return bt[1]
          }
          return "Other"
        }

        function Vj() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dt.O)();
          return /firefox\//i.test(tt)
        }

        function pj() {
          const tt = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dt.O)()).toLowerCase();
          return tt.includes("safari/") && !tt.includes("chrome/") && !tt.includes("crios/") && !tt.includes("android")
        }

        function Ij() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dt.O)();
          return /crios\//i.test(tt)
        }

        function Tj() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dt.O)();
          return /iemobile/i.test(tt)
        }

        function nj() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dt.O)();
          return /android/i.test(tt)
        }

        function oj() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dt.O)();
          return /blackberry/i.test(tt)
        }

        function rj() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dt.O)();
          return /webos/i.test(tt)
        }

        function ij() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dt.O)();
          return /iphone|ipad|ipod/i.test(tt) || /macintosh/i.test(tt) && /mobile/i.test(tt)
        }

        function Rj() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dt.O)();
          return ij(tt) || nj(tt) || rj(tt) || oj(tt) || /windows phone/i.test(tt) || Tj(tt)
        }

        function zj(tt) {
          let jt, bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (tt) {
            case "Browser":
              jt = Jj((0, dt.O)());
              break;
            case "Worker":
              jt = `${Jj((0,dt.O)())}-${tt}`;
              break;
            default:
              jt = tt
          }
          const Kt = bt.length ? bt.join(",") : "FirebaseCore-web";
          return `${jt}/JsCore/${qt.h}/${Kt}`
        }
        async function lj(tt, jt) {
          return ht(tt, "GET", "/v2/recaptchaConfig", xt(tt, jt))
        }

        function Bj(tt) {
          return void 0 !== tt && void 0 !== tt.getResponse
        }

        function Yj(tt) {
          return void 0 !== tt && void 0 !== tt.enterprise
        }
        class Nj {
          constructor(tt) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === tt.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = tt.recaptchaKey.split("/")[3], this.emailPasswordEnabled = tt.recaptchaEnforcementState.some((tt => "EMAIL_PASSWORD_PROVIDER" === tt.provider && "OFF" !== tt.enforcementState))
          }
        }

        function vj(tt) {
          return new Promise(((jt, bt) => {
            const dt = document.createElement("script");
            dt.setAttribute("src", tt), dt.onload = jt, dt.onerror = tt => {
                const jt = lt("internal-error");
                jt.customData = tt, bt(jt)
              }, dt.type = "text/javascript", dt.charset = "UTF-8",
              function() {
                var tt, jt;
                return null !== (jt = null === (tt = document.getElementsByTagName("head")) || void 0 === tt ? void 0 : tt[0]) && void 0 !== jt ? jt : document
              }().appendChild(dt)
          }))
        }

        function Oj(tt) {
          return `__${tt}${Math.floor(1e6*Math.random())}`
        }
        class Sj {
          constructor(tt) {
            this.type = "recaptcha-enterprise", this.auth = sj(tt)
          }
          async verify() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function bt(jt, bt, dt) {
              const qt = window.grecaptcha;
              Yj(qt) ? qt.enterprise.ready((() => {
                qt.enterprise.execute(jt, {
                  action: tt
                }).then((tt => {
                  bt(tt)
                })).catch((() => {
                  bt("NO_RECAPTCHA")
                }))
              })) : dt(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((tt, dt) => {
              (async function(tt) {
                if (!jt) {
                  if (null == tt.tenantId && null != tt._agentRecaptchaConfig) return tt._agentRecaptchaConfig.siteKey;
                  if (null != tt.tenantId && void 0 !== tt._tenantRecaptchaConfigs[tt.tenantId]) return tt._tenantRecaptchaConfigs[tt.tenantId].siteKey
                }
                return new Promise((async (jt, bt) => {
                  lj(tt, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((dt => {
                    if (void 0 !== dt.recaptchaKey) {
                      const bt = new Nj(dt);
                      return null == tt.tenantId ? tt._agentRecaptchaConfig = bt : tt._tenantRecaptchaConfigs[tt.tenantId] = bt, jt(bt.siteKey)
                    }
                    bt(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((tt => {
                    bt(tt)
                  }))
                }))
              })(this.auth).then((qt => {
                if (!jt && Yj(window.grecaptcha)) bt(qt, tt, dt);
                else {
                  if ("undefined" === typeof window) return void dt(new Error("RecaptchaVerifier is only supported in browser"));
                  vj("https://www.google.com/recaptcha/enterprise.js?render=" + qt).then((() => {
                    bt(qt, tt, dt)
                  })).catch((tt => {
                    dt(tt)
                  }))
                }
              })).catch((tt => {
                dt(tt)
              }))
            }))
          }
        }
        async function Mj(tt, jt, bt) {
          let dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const qt = new Sj(tt);
          let Kt;
          try {
            Kt = await qt.verify(bt)
          } catch (Dt) {
            Kt = await qt.verify(bt, !0)
          }
          const Wt = Object.assign({}, jt);
          return dt ? Object.assign(Wt, {
            captchaResp: Kt
          }) : Object.assign(Wt, {
            captchaResponse: Kt
          }), Object.assign(Wt, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(Wt, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), Wt
        }
        class Hj {
          constructor(tt) {
            this.auth = tt, this.queue = []
          }
          pushCallback(tt, jt) {
            const bt = jt => new Promise(((bt, dt) => {
              try {
                bt(tt(jt))
              } catch (qt) {
                dt(qt)
              }
            }));
            bt.onAbort = jt, this.queue.push(bt);
            const dt = this.queue.length - 1;
            return () => {
              this.queue[dt] = () => Promise.resolve()
            }
          }
          async runMiddleware(tt) {
            if (this.auth.currentUser === tt) return;
            const jt = [];
            try {
              for (const bt of this.queue) await bt(tt), bt.onAbort && jt.push(bt.onAbort)
            } catch (bt) {
              jt.reverse();
              for (const tt of jt) try {
                tt()
              } catch (dt) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === bt || void 0 === bt ? void 0 : bt.message
              })
            }
          }
        }
        class cj {
          constructor(tt, jt, bt, dt) {
            this.app = tt, this.heartbeatServiceProvider = jt, this.appCheckServiceProvider = bt, this.config = dt, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new mj(this), this.idTokenSubscription = new mj(this), this.beforeStateQueue = new Hj(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = ot, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = tt.name, this.clientVersion = dt.sdkClientVersion
          }
          _initializeWithPersistence(tt, jt) {
            return jt && (this._popupRedirectResolver = Wj(jt)), this._initializationPromise = this.queue((async () => {
              var bt, dt;
              if (!this._deleted && (this.persistenceManager = await Cj.create(this, tt), !this._deleted)) {
                if (null === (bt = this._popupRedirectResolver) || void 0 === bt ? void 0 : bt._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (qt) {}
                await this.initializeCurrentUser(jt), this.lastNotifiedUid = (null === (dt = this.currentUser) || void 0 === dt ? void 0 : dt.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const tt = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || tt ? this.currentUser && tt && this.currentUser.uid === tt.uid ? (this._currentUser._assign(tt), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(tt, !0) : void 0
          }
          async initializeCurrentUser(tt) {
            var jt;
            const bt = await this.assertedPersistence.getCurrentUser();
            let dt = bt,
              qt = !1;
            if (tt && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const bt = null === (jt = this.redirectUser) || void 0 === jt ? void 0 : jt._redirectEventId,
                Kt = null === dt || void 0 === dt ? void 0 : dt._redirectEventId,
                Wt = await this.tryRedirectSignIn(tt);
              bt && bt !== Kt || !(null === Wt || void 0 === Wt ? void 0 : Wt.user) || (dt = Wt.user, qt = !0)
            }
            if (!dt) return this.directlySetCurrentUser(null);
            if (!dt._redirectEventId) {
              if (qt) try {
                await this.beforeStateQueue.runMiddleware(dt)
              } catch (Kt) {
                dt = bt, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(Kt)))
              }
              return dt ? this.reloadAndSetCurrentUserOrClear(dt) : this.directlySetCurrentUser(null)
            }
            return vt(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === dt._redirectEventId ? this.directlySetCurrentUser(dt) : this.reloadAndSetCurrentUserOrClear(dt)
          }
          async tryRedirectSignIn(tt) {
            let jt = null;
            try {
              jt = await this._popupRedirectResolver._completeRedirectFn(this, tt, !0)
            } catch (bt) {
              await this._setRedirectUser(null)
            }
            return jt
          }
          async reloadAndSetCurrentUserOrClear(tt) {
            try {
              await tj(tt)
            } catch (jt) {
              if ("auth/network-request-failed" !== (null === jt || void 0 === jt ? void 0 : jt.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(tt)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const tt = navigator;
              return tt.languages && tt.languages[0] || tt.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(tt) {
            const jt = tt ? (0, dt.M)(tt) : null;
            return jt && vt(jt.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(jt && jt._clone(this))
          }
          async _updateCurrentUser(tt) {
            let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return tt && vt(this.tenantId === tt.tenantId, this, "tenant-id-mismatch"), jt || await this.beforeStateQueue.runMiddleware(tt), this.queue((async () => {
              await this.directlySetCurrentUser(tt), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(tt) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(Wj(tt))
            }))
          }
          async initializeRecaptchaConfig() {
            const tt = await lj(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              jt = new Nj(tt);
            if (null == this.tenantId ? this._agentRecaptchaConfig = jt : this._tenantRecaptchaConfigs[this.tenantId] = jt, jt.emailPasswordEnabled) {
              new Sj(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(tt) {
            this._errorFactory = new dt.e("auth", "Firebase", tt())
          }
          onAuthStateChanged(tt, jt, bt) {
            return this.registerStateListener(this.authStateSubscription, tt, jt, bt)
          }
          beforeAuthStateChanged(tt, jt) {
            return this.beforeStateQueue.pushCallback(tt, jt)
          }
          onIdTokenChanged(tt, jt, bt) {
            return this.registerStateListener(this.idTokenSubscription, tt, jt, bt)
          }
          toJSON() {
            var tt;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (tt = this._currentUser) || void 0 === tt ? void 0 : tt.toJSON()
            }
          }
          async _setRedirectUser(tt, jt) {
            const bt = await this.getOrInitRedirectPersistenceManager(jt);
            return null === tt ? bt.removeCurrentUser() : bt.setCurrentUser(tt)
          }
          async getOrInitRedirectPersistenceManager(tt) {
            if (!this.redirectPersistenceManager) {
              const jt = tt && Wj(tt) || this._popupRedirectResolver;
              vt(jt, this, "argument-error"), this.redirectPersistenceManager = await Cj.create(this, [Wj(jt._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(tt) {
            var jt, bt;
            return this._isInitialized && await this.queue((async () => {})), (null === (jt = this._currentUser) || void 0 === jt ? void 0 : jt._redirectEventId) === tt ? this._currentUser : (null === (bt = this.redirectUser) || void 0 === bt ? void 0 : bt._redirectEventId) === tt ? this.redirectUser : null
          }
          async _persistUserIfCurrent(tt) {
            if (tt === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(tt)))
          }
          _notifyListenersIfCurrent(tt) {
            tt === this.currentUser && this.notifyAuthListeners()
          }
          _key() {
            return `${this.config.authDomain}:${this.config.apiKey}:${this.name}`
          }
          _startProactiveRefresh() {
            this.isProactiveRefreshEnabled = !0, this.currentUser && this._currentUser._startProactiveRefresh()
          }
          _stopProactiveRefresh() {
            this.isProactiveRefreshEnabled = !1, this.currentUser && this._currentUser._stopProactiveRefresh()
          }
          get _currentUser() {
            return this.currentUser
          }
          notifyAuthListeners() {
            var tt, jt;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const bt = null !== (jt = null === (tt = this.currentUser) || void 0 === tt ? void 0 : tt.uid) && void 0 !== jt ? jt : null;
            this.lastNotifiedUid !== bt && (this.lastNotifiedUid = bt, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(tt, jt, bt, dt) {
            if (this._deleted) return () => {};
            const qt = "function" === typeof jt ? jt : jt.next.bind(jt),
              Kt = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return vt(Kt, this, "internal-error"), Kt.then((() => qt(this.currentUser))), "function" === typeof jt ? tt.addObserver(jt, bt, dt) : tt.addObserver(jt)
          }
          async directlySetCurrentUser(tt) {
            this.currentUser && this.currentUser !== tt && this._currentUser._stopProactiveRefresh(), tt && this.isProactiveRefreshEnabled && tt._startProactiveRefresh(), this.currentUser = tt, tt ? await this.assertedPersistence.setCurrentUser(tt) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(tt) {
            return this.operations = this.operations.then(tt, tt), this.operations
          }
          get assertedPersistence() {
            return vt(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(tt) {
            tt && !this.frameworks.includes(tt) && (this.frameworks.push(tt), this.frameworks.sort(), this.clientVersion = zj(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var tt;
            const jt = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (jt["X-Firebase-gmpid"] = this.app.options.appId);
            const bt = await (null === (tt = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === tt ? void 0 : tt.getHeartbeatsHeader());
            bt && (jt["X-Firebase-Client"] = bt);
            const dt = await this._getAppCheckToken();
            return dt && (jt["X-Firebase-AppCheck"] = dt), jt
          }
          async _getAppCheckToken() {
            var tt;
            const jt = await (null === (tt = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === tt ? void 0 : tt.getToken());
            return (null === jt || void 0 === jt ? void 0 : jt.error) && function(tt) {
              if (it.logLevel <= Wt.d.WARN) {
                for (var jt = arguments.length, bt = new Array(jt > 1 ? jt - 1 : 0), dt = 1; dt < jt; dt++) bt[dt - 1] = arguments[dt];
                it.warn(`Auth (${qt.h}): ${tt}`, ...bt)
              }
            }(`Error while retrieving App Check token: ${jt.error}`), null === jt || void 0 === jt ? void 0 : jt.token
          }
        }

        function sj(tt) {
          return (0, dt.M)(tt)
        }
        class mj {
          constructor(tt) {
            this.auth = tt, this.observer = null, this.addObserver = (0, dt.s)((tt => this.observer = tt))
          }
          get next() {
            return vt(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function ej(tt, jt) {
          const bt = (0, qt.w)(tt, "auth");
          if (bt.isInitialized()) {
            const tt = bt.getImmediate(),
              qt = bt.getOptions();
            if ((0, dt.w)(qt, null !== jt && void 0 !== jt ? jt : {})) return tt;
            zt(tt, "already-initialized")
          }
          return bt.initialize({
            options: jt
          })
        }

        function Uj(tt, jt, bt) {
          const dt = sj(tt);
          vt(dt._canInitEmulator, dt, "emulator-config-failed"), vt(/^https?:\/\//.test(jt), dt, "invalid-emulator-scheme");
          const qt = !!(null === bt || void 0 === bt ? void 0 : bt.disableWarnings),
            Kt = Gj(jt),
            {
              host: Wt,
              port: Dt
            } = function(tt) {
              const jt = Gj(tt),
                bt = /(\/\/)?([^?#/]+)/.exec(tt.substr(jt.length));
              if (!bt) return {
                host: "",
                port: null
              };
              const dt = bt[2].split("@").pop() || "",
                qt = /^(\[[^\]]+\])(:|$)/.exec(dt);
              if (qt) {
                const tt = qt[1];
                return {
                  host: tt,
                  port: xj(dt.substr(tt.length + 1))
                }
              } {
                const [tt, jt] = dt.split(":");
                return {
                  host: tt,
                  port: xj(jt)
                }
              }
            }(jt),
            Qt = null === Dt ? "" : `:${Dt}`;
          dt.config.emulator = {
            url: `${Kt}//${Wt}${Qt}/`
          }, dt.settings.appVerificationDisabledForTesting = !0, dt.emulatorConfig = Object.freeze({
            host: Wt,
            port: Dt,
            protocol: Kt.replace(":", ""),
            options: Object.freeze({
              disableWarnings: qt
            })
          }), qt || function() {
            function tt() {
              const tt = document.createElement("p"),
                jt = tt.style;
              tt.innerText = "Running in emulator mode. Do not use with production credentials.", jt.position = "fixed", jt.width = "100%", jt.backgroundColor = "#ffffff", jt.border = ".1em solid #000000", jt.color = "#b50000", jt.bottom = "0px", jt.left = "0px", jt.margin = "0px", jt.zIndex = "10000", jt.textAlign = "center", tt.classList.add("firebase-emulator-warning"), document.body.appendChild(tt)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", tt) : tt())
          }()
        }

        function Gj(tt) {
          const jt = tt.indexOf(":");
          return jt < 0 ? "" : tt.substr(0, jt + 1)
        }

        function xj(tt) {
          if (!tt) return null;
          const jt = Number(tt);
          return isNaN(jt) ? null : jt
        }
        class hj {
          constructor(tt, jt) {
            this.providerId = tt, this.signInMethod = jt
          }
          toJSON() {
            return Ot("not implemented")
          }
          _getIdTokenResponse(tt) {
            return Ot("not implemented")
          }
          _linkToIdToken(tt, jt) {
            return Ot("not implemented")
          }
          _getReauthenticationResolver(tt) {
            return Ot("not implemented")
          }
        }
        async function Zj(tt, jt) {
          return ht(tt, "POST", "/v1/accounts:resetPassword", xt(tt, jt))
        }
        async function Pj(tt, jt) {
          return ht(tt, "POST", "/v1/accounts:update", jt)
        }
        async function uj(tt, jt) {
          return Pt(tt, "POST", "/v1/accounts:signInWithPassword", xt(tt, jt))
        }
        async function gj(tt, jt) {
          return ht(tt, "POST", "/v1/accounts:sendOobCode", xt(tt, jt))
        }
        async function Xj(tt, jt) {
          return gj(tt, jt)
        }
        async function Ej(tt, jt) {
          return gj(tt, jt)
        }
        class Fj extends hj {
          constructor(tt, jt, bt) {
            let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", bt), this._email = tt, this._password = jt, this._tenantId = dt
          }
          static _fromEmailAndPassword(tt, jt) {
            return new Fj(tt, jt, "password")
          }
          static _fromEmailAndCode(tt, jt) {
            return new Fj(tt, jt, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(tt) {
            const jt = "string" === typeof tt ? JSON.parse(tt) : tt;
            if ((null === jt || void 0 === jt ? void 0 : jt.email) && (null === jt || void 0 === jt ? void 0 : jt.password)) {
              if ("password" === jt.signInMethod) return this._fromEmailAndPassword(jt.email, jt.password);
              if ("emailLink" === jt.signInMethod) return this._fromEmailAndCode(jt.email, jt.password, jt.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(tt) {
            var jt;
            switch (this.signInMethod) {
              case "password":
                const bt = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (jt = tt._getRecaptchaConfig()) || void 0 === jt ? void 0 : jt.emailPasswordEnabled) {
                  const jt = await Mj(tt, bt, "signInWithPassword");
                  return uj(tt, jt)
                }
                return uj(tt, bt).catch((async jt => {
                  if ("auth/missing-recaptcha-token" === jt.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const jt = await Mj(tt, bt, "signInWithPassword");
                    return uj(tt, jt)
                  }
                  return Promise.reject(jt)
                }));
              case "emailLink":
                return async function(tt, jt) {
                  return Pt(tt, "POST", "/v1/accounts:signInWithEmailLink", xt(tt, jt))
                }(tt, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                zt(tt, "internal-error")
            }
          }
          async _linkToIdToken(tt, jt) {
            switch (this.signInMethod) {
              case "password":
                return Pj(tt, {
                  idToken: jt,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(tt, jt) {
                  return Pt(tt, "POST", "/v1/accounts:signInWithEmailLink", xt(tt, jt))
                }(tt, {
                  idToken: jt,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                zt(tt, "internal-error")
            }
          }
          _getReauthenticationResolver(tt) {
            return this._getIdTokenResponse(tt)
          }
        }
        async function yj(tt, jt) {
          return Pt(tt, "POST", "/v1/accounts:signInWithIdp", xt(tt, jt))
        }
        class Lj extends hj {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(tt) {
            const jt = new Lj(tt.providerId, tt.signInMethod);
            return tt.idToken || tt.accessToken ? (tt.idToken && (jt.idToken = tt.idToken), tt.accessToken && (jt.accessToken = tt.accessToken), tt.nonce && !tt.pendingToken && (jt.nonce = tt.nonce), tt.pendingToken && (jt.pendingToken = tt.pendingToken)) : tt.oauthToken && tt.oauthTokenSecret ? (jt.accessToken = tt.oauthToken, jt.secret = tt.oauthTokenSecret) : zt("argument-error"), jt
          }
          toJSON() {
            return {
              idToken: this.idToken,
              accessToken: this.accessToken,
              secret: this.secret,
              nonce: this.nonce,
              pendingToken: this.pendingToken,
              providerId: this.providerId,
              signInMethod: this.signInMethod
            }
          }
          static fromJSON(tt) {
            const jt = "string" === typeof tt ? JSON.parse(tt) : tt,
              {
                providerId: bt,
                signInMethod: dt
              } = jt,
              qt = Kt(jt, ["providerId", "signInMethod"]);
            if (!bt || !dt) return null;
            const Wt = new Lj(bt, dt);
            return Wt.idToken = qt.idToken || void 0, Wt.accessToken = qt.accessToken || void 0, Wt.secret = qt.secret, Wt.nonce = qt.nonce, Wt.pendingToken = qt.pendingToken || null, Wt
          }
          _getIdTokenResponse(tt) {
            return yj(tt, this.buildRequest())
          }
          _linkToIdToken(tt, jt) {
            const bt = this.buildRequest();
            return bt.idToken = jt, yj(tt, bt)
          }
          _getReauthenticationResolver(tt) {
            const jt = this.buildRequest();
            return jt.autoCreate = !1, yj(tt, jt)
          }
          buildRequest() {
            const tt = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) tt.pendingToken = this.pendingToken;
            else {
              const jt = {};
              this.idToken && (jt.id_token = this.idToken), this.accessToken && (jt.access_token = this.accessToken), this.secret && (jt.oauth_token_secret = this.secret), jt.providerId = this.providerId, this.nonce && !this.pendingToken && (jt.nonce = this.nonce), tt.postBody = (0, dt.gb)(jt)
            }
            return tt
          }
        }
        const kj = {
          USER_NOT_FOUND: "user-not-found"
        };
        class fj extends hj {
          constructor(tt) {
            super("phone", "phone"), this.params = tt
          }
          static _fromVerification(tt, jt) {
            return new fj({
              verificationId: tt,
              verificationCode: jt
            })
          }
          static _fromTokenResponse(tt, jt) {
            return new fj({
              phoneNumber: tt,
              temporaryProof: jt
            })
          }
          _getIdTokenResponse(tt) {
            return async function(tt, jt) {
              return Pt(tt, "POST", "/v1/accounts:signInWithPhoneNumber", xt(tt, jt))
            }(tt, this._makeVerificationRequest())
          }
          _linkToIdToken(tt, jt) {
            return async function(tt, jt) {
              const bt = await Pt(tt, "POST", "/v1/accounts:signInWithPhoneNumber", xt(tt, jt));
              if (bt.temporaryProof) throw Xt(tt, "account-exists-with-different-credential", bt);
              return bt
            }(tt, Object.assign({
              idToken: jt
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(tt) {
            return async function(tt, jt) {
              return Pt(tt, "POST", "/v1/accounts:signInWithPhoneNumber", xt(tt, Object.assign(Object.assign({}, jt), {
                operation: "REAUTH"
              })), kj)
            }(tt, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: tt,
              phoneNumber: jt,
              verificationId: bt,
              verificationCode: dt
            } = this.params;
            return tt && jt ? {
              temporaryProof: tt,
              phoneNumber: jt
            } : {
              sessionInfo: bt,
              code: dt
            }
          }
          toJSON() {
            const tt = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (tt.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (tt.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (tt.verificationCode = this.params.verificationCode), this.params.verificationId && (tt.verificationId = this.params.verificationId), tt
          }
          static fromJSON(tt) {
            "string" === typeof tt && (tt = JSON.parse(tt));
            const {
              verificationId: jt,
              verificationCode: bt,
              phoneNumber: dt,
              temporaryProof: qt
            } = tt;
            return bt || jt || dt || qt ? new fj({
              verificationId: jt,
              verificationCode: bt,
              phoneNumber: dt,
              temporaryProof: qt
            }) : null
          }
        }
        class wj {
          constructor(tt) {
            var jt, bt, qt, Kt, Wt, Dt;
            const Qt = (0, dt.eb)((0, dt.A)(tt)),
              Ct = null !== (jt = Qt.apiKey) && void 0 !== jt ? jt : null,
              Jt = null !== (bt = Qt.oobCode) && void 0 !== bt ? bt : null,
              Vt = function(tt) {
                switch (tt) {
                  case "recoverEmail":
                    return "RECOVER_EMAIL";
                  case "resetPassword":
                    return "PASSWORD_RESET";
                  case "signIn":
                    return "EMAIL_SIGNIN";
                  case "verifyEmail":
                    return "VERIFY_EMAIL";
                  case "verifyAndChangeEmail":
                    return "VERIFY_AND_CHANGE_EMAIL";
                  case "revertSecondFactorAddition":
                    return "REVERT_SECOND_FACTOR_ADDITION";
                  default:
                    return null
                }
              }(null !== (qt = Qt.mode) && void 0 !== qt ? qt : null);
            vt(Ct && Jt && Vt, "argument-error"), this.apiKey = Ct, this.operation = Vt, this.code = Jt, this.continueUrl = null !== (Kt = Qt.continueUrl) && void 0 !== Kt ? Kt : null, this.languageCode = null !== (Wt = Qt.languageCode) && void 0 !== Wt ? Wt : null, this.tenantId = null !== (Dt = Qt.tenantId) && void 0 !== Dt ? Dt : null
          }
          static parseLink(tt) {
            const jt = function(tt) {
              const jt = (0, dt.eb)((0, dt.A)(tt)).link,
                bt = jt ? (0, dt.eb)((0, dt.A)(jt)).deep_link_id : null,
                qt = (0, dt.eb)((0, dt.A)(tt)).deep_link_id;
              return (qt ? (0, dt.eb)((0, dt.A)(qt)).link : null) || qt || bt || jt || tt
            }(tt);
            try {
              return new wj(jt)
            } catch (bt) {
              return null
            }
          }
        }

        function Aj(tt) {
          return wj.parseLink(tt)
        }
        class tb {
          constructor() {
            this.providerId = tb.PROVIDER_ID
          }
          static credential(tt, jt) {
            return Fj._fromEmailAndPassword(tt, jt)
          }
          static credentialWithLink(tt, jt) {
            const bt = wj.parseLink(jt);
            return vt(bt, "argument-error"), Fj._fromEmailAndCode(tt, bt.code, bt.tenantId)
          }
        }
        tb.PROVIDER_ID = "password", tb.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", tb.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class jb {
          constructor(tt) {
            this.providerId = tt, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(tt) {
            this.defaultLanguageCode = tt
          }
          setCustomParameters(tt) {
            return this.customParameters = tt, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class bb extends jb {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(tt) {
            return this.scopes.includes(tt) || this.scopes.push(tt), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class db extends bb {
          static credentialFromJSON(tt) {
            const jt = "string" === typeof tt ? JSON.parse(tt) : tt;
            return vt("providerId" in jt && "signInMethod" in jt, "argument-error"), Lj._fromParams(jt)
          }
          credential(tt) {
            return this._credential(Object.assign(Object.assign({}, tt), {
              nonce: tt.rawNonce
            }))
          }
          _credential(tt) {
            return vt(tt.idToken || tt.accessToken, "argument-error"), Lj._fromParams(Object.assign(Object.assign({}, tt), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(tt) {
            return db.oauthCredentialFromTaggedObject(tt)
          }
          static credentialFromError(tt) {
            return db.oauthCredentialFromTaggedObject(tt.customData || {})
          }
          static oauthCredentialFromTaggedObject(tt) {
            let {
              _tokenResponse: jt
            } = tt;
            if (!jt) return null;
            const {
              oauthIdToken: bt,
              oauthAccessToken: dt,
              oauthTokenSecret: qt,
              pendingToken: Kt,
              nonce: Wt,
              providerId: Dt
            } = jt;
            if (!dt && !qt && !bt && !Kt) return null;
            if (!Dt) return null;
            try {
              return new db(Dt)._credential({
                idToken: bt,
                accessToken: dt,
                nonce: Wt,
                pendingToken: Kt
              })
            } catch (Qt) {
              return null
            }
          }
        }
        class qb extends bb {
          constructor() {
            super("facebook.com")
          }
          static credential(tt) {
            return Lj._fromParams({
              providerId: qb.PROVIDER_ID,
              signInMethod: qb.FACEBOOK_SIGN_IN_METHOD,
              accessToken: tt
            })
          }
          static credentialFromResult(tt) {
            return qb.credentialFromTaggedObject(tt)
          }
          static credentialFromError(tt) {
            return qb.credentialFromTaggedObject(tt.customData || {})
          }
          static credentialFromTaggedObject(tt) {
            let {
              _tokenResponse: jt
            } = tt;
            if (!jt || !("oauthAccessToken" in jt)) return null;
            if (!jt.oauthAccessToken) return null;
            try {
              return qb.credential(jt.oauthAccessToken)
            } catch (bt) {
              return null
            }
          }
        }
        qb.FACEBOOK_SIGN_IN_METHOD = "facebook.com", qb.PROVIDER_ID = "facebook.com";
        class Kb extends bb {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(tt, jt) {
            return Lj._fromParams({
              providerId: Kb.PROVIDER_ID,
              signInMethod: Kb.GOOGLE_SIGN_IN_METHOD,
              idToken: tt,
              accessToken: jt
            })
          }
          static credentialFromResult(tt) {
            return Kb.credentialFromTaggedObject(tt)
          }
          static credentialFromError(tt) {
            return Kb.credentialFromTaggedObject(tt.customData || {})
          }
          static credentialFromTaggedObject(tt) {
            let {
              _tokenResponse: jt
            } = tt;
            if (!jt) return null;
            const {
              oauthIdToken: bt,
              oauthAccessToken: dt
            } = jt;
            if (!bt && !dt) return null;
            try {
              return Kb.credential(bt, dt)
            } catch (qt) {
              return null
            }
          }
        }
        Kb.GOOGLE_SIGN_IN_METHOD = "google.com", Kb.PROVIDER_ID = "google.com";
        class Wb extends bb {
          constructor() {
            super("github.com")
          }
          static credential(tt) {
            return Lj._fromParams({
              providerId: Wb.PROVIDER_ID,
              signInMethod: Wb.GITHUB_SIGN_IN_METHOD,
              accessToken: tt
            })
          }
          static credentialFromResult(tt) {
            return Wb.credentialFromTaggedObject(tt)
          }
          static credentialFromError(tt) {
            return Wb.credentialFromTaggedObject(tt.customData || {})
          }
          static credentialFromTaggedObject(tt) {
            let {
              _tokenResponse: jt
            } = tt;
            if (!jt || !("oauthAccessToken" in jt)) return null;
            if (!jt.oauthAccessToken) return null;
            try {
              return Wb.credential(jt.oauthAccessToken)
            } catch (bt) {
              return null
            }
          }
        }
        Wb.GITHUB_SIGN_IN_METHOD = "github.com", Wb.PROVIDER_ID = "github.com";
        class Db extends hj {
          constructor(tt, jt) {
            super(tt, tt), this.pendingToken = jt
          }
          _getIdTokenResponse(tt) {
            return yj(tt, this.buildRequest())
          }
          _linkToIdToken(tt, jt) {
            const bt = this.buildRequest();
            return bt.idToken = jt, yj(tt, bt)
          }
          _getReauthenticationResolver(tt) {
            const jt = this.buildRequest();
            return jt.autoCreate = !1, yj(tt, jt)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(tt) {
            const jt = "string" === typeof tt ? JSON.parse(tt) : tt,
              {
                providerId: bt,
                signInMethod: dt,
                pendingToken: qt
              } = jt;
            return bt && dt && qt && bt === dt ? new Db(bt, qt) : null
          }
          static _create(tt, jt) {
            return new Db(tt, jt)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class ab extends jb {
          constructor(tt) {
            vt(tt.startsWith("saml."), "argument-error"), super(tt)
          }
          static credentialFromResult(tt) {
            return ab.samlCredentialFromTaggedObject(tt)
          }
          static credentialFromError(tt) {
            return ab.samlCredentialFromTaggedObject(tt.customData || {})
          }
          static credentialFromJSON(tt) {
            const jt = Db.fromJSON(tt);
            return vt(jt, "argument-error"), jt
          }
          static samlCredentialFromTaggedObject(tt) {
            let {
              _tokenResponse: jt
            } = tt;
            if (!jt) return null;
            const {
              pendingToken: bt,
              providerId: dt
            } = jt;
            if (!bt || !dt) return null;
            try {
              return Db._create(dt, bt)
            } catch (qt) {
              return null
            }
          }
        }
        class Qb extends bb {
          constructor() {
            super("twitter.com")
          }
          static credential(tt, jt) {
            return Lj._fromParams({
              providerId: Qb.PROVIDER_ID,
              signInMethod: Qb.TWITTER_SIGN_IN_METHOD,
              oauthToken: tt,
              oauthTokenSecret: jt
            })
          }
          static credentialFromResult(tt) {
            return Qb.credentialFromTaggedObject(tt)
          }
          static credentialFromError(tt) {
            return Qb.credentialFromTaggedObject(tt.customData || {})
          }
          static credentialFromTaggedObject(tt) {
            let {
              _tokenResponse: jt
            } = tt;
            if (!jt) return null;
            const {
              oauthAccessToken: bt,
              oauthTokenSecret: dt
            } = jt;
            if (!bt || !dt) return null;
            try {
              return Qb.credential(bt, dt)
            } catch (qt) {
              return null
            }
          }
        }
        async function Cb(tt, jt) {
          return Pt(tt, "POST", "/v1/accounts:signUp", xt(tt, jt))
        }
        Qb.TWITTER_SIGN_IN_METHOD = "twitter.com", Qb.PROVIDER_ID = "twitter.com";
        class Jb {
          constructor(tt) {
            this.user = tt.user, this.providerId = tt.providerId, this._tokenResponse = tt._tokenResponse, this.operationType = tt.operationType
          }
          static async _fromIdTokenResponse(tt, jt, bt) {
            let dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const qt = await qj._fromIdTokenResponse(tt, bt, dt),
              Kt = Vb(bt);
            return new Jb({
              user: qt,
              providerId: Kt,
              _tokenResponse: bt,
              operationType: jt
            })
          }
          static async _forOperation(tt, jt, bt) {
            await tt._updateTokensIfNecessary(bt, !0);
            const dt = Vb(bt);
            return new Jb({
              user: tt,
              providerId: dt,
              _tokenResponse: bt,
              operationType: jt
            })
          }
        }

        function Vb(tt) {
          return tt.providerId ? tt.providerId : "phoneNumber" in tt ? "phone" : null
        }
        async function pb(tt) {
          var jt;
          const bt = sj(tt);
          if (await bt._initializationPromise, null === (jt = bt.currentUser) || void 0 === jt ? void 0 : jt.isAnonymous) return new Jb({
            user: bt.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const dt = await Cb(bt, {
              returnSecureToken: !0
            }),
            qt = await Jb._fromIdTokenResponse(bt, "signIn", dt, !0);
          return await bt._updateCurrentUser(qt.user), qt
        }
        class Ib extends dt.i {
          constructor(tt, jt, bt, dt) {
            var qt;
            super(jt.code, jt.message), this.operationType = bt, this.user = dt, Object.setPrototypeOf(this, Ib.prototype), this.customData = {
              appName: tt.name,
              tenantId: null !== (qt = tt.tenantId) && void 0 !== qt ? qt : void 0,
              _serverResponse: jt.customData._serverResponse,
              operationType: bt
            }
          }
          static _fromErrorAndOperation(tt, jt, bt, dt) {
            return new Ib(tt, jt, bt, dt)
          }
        }

        function Tb(tt, jt, bt, dt) {
          return ("reauthenticate" === jt ? bt._getReauthenticationResolver(tt) : bt._getIdTokenResponse(tt)).catch((bt => {
            if ("auth/multi-factor-auth-required" === bt.code) throw Ib._fromErrorAndOperation(tt, bt, jt, dt);
            throw bt
          }))
        }

        function nb(tt) {
          return new Set(tt.map((tt => {
            let {
              providerId: jt
            } = tt;
            return jt
          })).filter((tt => !!tt)))
        }
        async function ob(tt, jt) {
          const bt = (0, dt.M)(tt);
          await ib(!0, bt, jt);
          const {
            providerUserInfo: qt
          } = await async function(tt, jt) {
            return ht(tt, "POST", "/v1/accounts:update", jt)
          }(bt.auth, {
            idToken: await bt.getIdToken(),
            deleteProvider: [jt]
          }), Kt = nb(qt || []);
          return bt.providerData = bt.providerData.filter((tt => Kt.has(tt.providerId))), Kt.has("phone") || (bt.phoneNumber = null), await bt.auth._persistUserIfCurrent(bt), bt
        }
        async function rb(tt, jt) {
          let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const dt = await ft(tt, jt._linkToIdToken(tt.auth, await tt.getIdToken()), bt);
          return Jb._forOperation(tt, "link", dt)
        }
        async function ib(tt, jt, bt) {
          await tj(jt);
          const dt = !1 === tt ? "provider-already-linked" : "no-such-provider";
          vt(nb(jt.providerData).has(bt) === tt, jt.auth, dt)
        }
        async function Rb(tt, jt) {
          let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: dt
          } = tt, qt = "reauthenticate";
          try {
            const Kt = await ft(tt, Tb(dt, qt, jt, tt), bt);
            vt(Kt.idToken, dt, "internal-error");
            const Wt = kt(Kt.idToken);
            vt(Wt, dt, "internal-error");
            const {
              sub: Dt
            } = Wt;
            return vt(tt.uid === Dt, dt, "user-mismatch"), Jb._forOperation(tt, qt, Kt)
          } catch (Kt) {
            throw "auth/user-not-found" === (null === Kt || void 0 === Kt ? void 0 : Kt.code) && zt(dt, "user-mismatch"), Kt
          }
        }
        async function zb(tt, jt) {
          let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const dt = "signIn",
            qt = await Tb(tt, dt, jt),
            Kt = await Jb._fromIdTokenResponse(tt, dt, qt);
          return bt || await tt._updateCurrentUser(Kt.user), Kt
        }
        async function lb(tt, jt) {
          return zb(sj(tt), jt)
        }
        async function Bb(tt, jt) {
          const bt = (0, dt.M)(tt);
          return await ib(!1, bt, jt.providerId), rb(bt, jt)
        }
        async function Yb(tt, jt) {
          return Rb((0, dt.M)(tt), jt)
        }
        async function Nb(tt, jt) {
          const bt = sj(tt),
            dt = await async function(tt, jt) {
              return Pt(tt, "POST", "/v1/accounts:signInWithCustomToken", xt(tt, jt))
            }(bt, {
              token: jt,
              returnSecureToken: !0
            }), qt = await Jb._fromIdTokenResponse(bt, "signIn", dt);
          return await bt._updateCurrentUser(qt.user), qt
        }
        class vb {
          constructor(tt, jt) {
            this.factorId = tt, this.uid = jt.mfaEnrollmentId, this.enrollmentTime = new Date(jt.enrolledAt).toUTCString(), this.displayName = jt.displayName
          }
          static _fromServerResponse(tt, jt) {
            return "phoneInfo" in jt ? Ob._fromServerResponse(tt, jt) : "totpInfo" in jt ? Sb._fromServerResponse(tt, jt) : zt(tt, "internal-error")
          }
        }
        class Ob extends vb {
          constructor(tt) {
            super("phone", tt), this.phoneNumber = tt.phoneInfo
          }
          static _fromServerResponse(tt, jt) {
            return new Ob(jt)
          }
        }
        class Sb extends vb {
          constructor(tt) {
            super("totp", tt)
          }
          static _fromServerResponse(tt, jt) {
            return new Sb(jt)
          }
        }

        function Mb(tt, jt, bt) {
          var dt;
          vt((null === (dt = bt.url) || void 0 === dt ? void 0 : dt.length) > 0, tt, "invalid-continue-uri"), vt("undefined" === typeof bt.dynamicLinkDomain || bt.dynamicLinkDomain.length > 0, tt, "invalid-dynamic-link-domain"), jt.continueUrl = bt.url, jt.dynamicLinkDomain = bt.dynamicLinkDomain, jt.canHandleCodeInApp = bt.handleCodeInApp, bt.iOS && (vt(bt.iOS.bundleId.length > 0, tt, "missing-ios-bundle-id"), jt.iOSBundleId = bt.iOS.bundleId), bt.android && (vt(bt.android.packageName.length > 0, tt, "missing-android-pkg-name"), jt.androidInstallApp = bt.android.installApp, jt.androidMinimumVersionCode = bt.android.minimumVersion, jt.androidPackageName = bt.android.packageName)
        }
        async function Hb(tt, jt, bt) {
          var dt;
          const qt = sj(tt),
            Kt = {
              requestType: "PASSWORD_RESET",
              email: jt,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (dt = qt._getRecaptchaConfig()) || void 0 === dt ? void 0 : dt.emailPasswordEnabled) {
            const tt = await Mj(qt, Kt, "getOobCode", !0);
            bt && Mb(qt, tt, bt), await Xj(qt, tt)
          } else bt && Mb(qt, Kt, bt), await Xj(qt, Kt).catch((async tt => {
            if ("auth/missing-recaptcha-token" !== tt.code) return Promise.reject(tt);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const tt = await Mj(qt, Kt, "getOobCode", !0);
              bt && Mb(qt, tt, bt), await Xj(qt, tt)
            }
          }))
        }
        async function cb(tt, jt, bt) {
          await Zj((0, dt.M)(tt), {
            oobCode: jt,
            newPassword: bt
          })
        }
        async function sb(tt, jt) {
          await async function(tt, jt) {
            return ht(tt, "POST", "/v1/accounts:update", xt(tt, jt))
          }((0, dt.M)(tt), {
            oobCode: jt
          })
        }
        async function mb(tt, jt) {
          const bt = (0, dt.M)(tt),
            qt = await Zj(bt, {
              oobCode: jt
            }),
            Kt = qt.requestType;
          switch (vt(Kt, bt, "internal-error"), Kt) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              vt(qt.newEmail, bt, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              vt(qt.mfaInfo, bt, "internal-error");
            default:
              vt(qt.email, bt, "internal-error")
          }
          let Wt = null;
          return qt.mfaInfo && (Wt = vb._fromServerResponse(sj(bt), qt.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === qt.requestType ? qt.newEmail : qt.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === qt.requestType ? qt.email : qt.newEmail) || null,
              multiFactorInfo: Wt
            },
            operation: Kt
          }
        }
        async function eb(tt, jt) {
          const {
            data: bt
          } = await mb((0, dt.M)(tt), jt);
          return bt.email
        }
        async function Ub(tt, jt, bt) {
          var dt;
          const qt = sj(tt),
            Kt = {
              returnSecureToken: !0,
              email: jt,
              password: bt,
              clientType: "CLIENT_TYPE_WEB"
            };
          let Wt;
          if (null === (dt = qt._getRecaptchaConfig()) || void 0 === dt ? void 0 : dt.emailPasswordEnabled) {
            const tt = await Mj(qt, Kt, "signUpPassword");
            Wt = Cb(qt, tt)
          } else Wt = Cb(qt, Kt).catch((async tt => {
            if ("auth/missing-recaptcha-token" === tt.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const tt = await Mj(qt, Kt, "signUpPassword");
              return Cb(qt, tt)
            }
            return Promise.reject(tt)
          }));
          const Dt = await Wt.catch((tt => Promise.reject(tt))),
            Qt = await Jb._fromIdTokenResponse(qt, "signIn", Dt);
          return await qt._updateCurrentUser(Qt.user), Qt
        }

        function Gb(tt, jt, bt) {
          return lb((0, dt.M)(tt), tb.credential(jt, bt))
        }
        async function xb(tt, jt, bt) {
          var dt;
          const qt = sj(tt),
            Kt = {
              requestType: "EMAIL_SIGNIN",
              email: jt,
              clientType: "CLIENT_TYPE_WEB"
            };

          function Wt(tt, jt) {
            vt(jt.handleCodeInApp, qt, "argument-error"), jt && Mb(qt, tt, jt)
          }
          if (null === (dt = qt._getRecaptchaConfig()) || void 0 === dt ? void 0 : dt.emailPasswordEnabled) {
            const tt = await Mj(qt, Kt, "getOobCode", !0);
            Wt(tt, bt), await Ej(qt, tt)
          } else Wt(Kt, bt), await Ej(qt, Kt).catch((async tt => {
            if ("auth/missing-recaptcha-token" !== tt.code) return Promise.reject(tt);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const tt = await Mj(qt, Kt, "getOobCode", !0);
              Wt(tt, bt), await Ej(qt, tt)
            }
          }))
        }

        function hb(tt, jt) {
          const bt = wj.parseLink(jt);
          return "EMAIL_SIGNIN" === (null === bt || void 0 === bt ? void 0 : bt.operation)
        }
        async function Zb(tt, jt, bt) {
          const qt = (0, dt.M)(tt),
            Kt = tb.credentialWithLink(jt, bt || Mt());
          return vt(Kt._tenantId === (qt.tenantId || null), qt, "tenant-id-mismatch"), lb(qt, Kt)
        }
        async function Pb(tt, jt) {
          const bt = {
              identifier: jt,
              continueUri: Ht() ? Mt() : "http://localhost"
            },
            {
              signinMethods: qt
            } = await async function(tt, jt) {
              return ht(tt, "POST", "/v1/accounts:createAuthUri", xt(tt, jt))
            }((0, dt.M)(tt), bt);
          return qt || []
        }
        async function ub(tt, jt) {
          const bt = (0, dt.M)(tt),
            qt = {
              requestType: "VERIFY_EMAIL",
              idToken: await tt.getIdToken()
            };
          jt && Mb(bt.auth, qt, jt);
          const {
            email: Kt
          } = await async function(tt, jt) {
            return gj(tt, jt)
          }(bt.auth, qt);
          Kt !== tt.email && await tt.reload()
        }
        async function gb(tt, jt, bt) {
          const qt = (0, dt.M)(tt),
            Kt = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await tt.getIdToken(),
              newEmail: jt
            };
          bt && Mb(qt.auth, Kt, bt);
          const {
            email: Wt
          } = await async function(tt, jt) {
            return gj(tt, jt)
          }(qt.auth, Kt);
          Wt !== tt.email && await tt.reload()
        }
        async function Xb(tt, jt) {
          let {
            displayName: bt,
            photoURL: qt
          } = jt;
          if (void 0 === bt && void 0 === qt) return;
          const Kt = (0, dt.M)(tt),
            Wt = {
              idToken: await Kt.getIdToken(),
              displayName: bt,
              photoUrl: qt,
              returnSecureToken: !0
            },
            Dt = await ft(Kt, async function(tt, jt) {
              return ht(tt, "POST", "/v1/accounts:update", jt)
            }(Kt.auth, Wt));
          Kt.displayName = Dt.displayName || null, Kt.photoURL = Dt.photoUrl || null;
          const Qt = Kt.providerData.find((tt => {
            let {
              providerId: jt
            } = tt;
            return "password" === jt
          }));
          Qt && (Qt.displayName = Kt.displayName, Qt.photoURL = Kt.photoURL), await Kt._updateTokensIfNecessary(Dt)
        }

        function Eb(tt, jt) {
          return yb((0, dt.M)(tt), jt, null)
        }

        function Fb(tt, jt) {
          return yb((0, dt.M)(tt), null, jt)
        }
        async function yb(tt, jt, bt) {
          const {
            auth: dt
          } = tt, qt = {
            idToken: await tt.getIdToken(),
            returnSecureToken: !0
          };
          jt && (qt.email = jt), bt && (qt.password = bt);
          const Kt = await ft(tt, Pj(dt, qt));
          await tt._updateTokensIfNecessary(Kt, !0)
        }
        class Lb {
          constructor(tt, jt) {
            let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = tt, this.providerId = jt, this.profile = bt
          }
        }
        class kb extends Lb {
          constructor(tt, jt, bt, dt) {
            super(tt, jt, bt), this.username = dt
          }
        }
        class fb extends Lb {
          constructor(tt, jt) {
            super(tt, "facebook.com", jt)
          }
        }
        class wb extends kb {
          constructor(tt, jt) {
            super(tt, "github.com", jt, "string" === typeof(null === jt || void 0 === jt ? void 0 : jt.login) ? null === jt || void 0 === jt ? void 0 : jt.login : null)
          }
        }
        class Ab extends Lb {
          constructor(tt, jt) {
            super(tt, "google.com", jt)
          }
        }
        class td extends kb {
          constructor(tt, jt, bt) {
            super(tt, "twitter.com", jt, bt)
          }
        }

        function jd(tt) {
          const {
            user: jt,
            _tokenResponse: bt
          } = tt;
          return jt.isAnonymous && !bt ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(tt) {
            var jt, bt;
            if (!tt) return null;
            const {
              providerId: dt
            } = tt, qt = tt.rawUserInfo ? JSON.parse(tt.rawUserInfo) : {}, Kt = tt.isNewUser || "identitytoolkit#SignupNewUserResponse" === tt.kind;
            if (!dt && (null === tt || void 0 === tt ? void 0 : tt.idToken)) {
              const dt = null === (bt = null === (jt = kt(tt.idToken)) || void 0 === jt ? void 0 : jt.firebase) || void 0 === bt ? void 0 : bt.sign_in_provider;
              if (dt) return new Lb(Kt, "anonymous" !== dt && "custom" !== dt ? dt : null)
            }
            if (!dt) return null;
            switch (dt) {
              case "facebook.com":
                return new fb(Kt, qt);
              case "github.com":
                return new wb(Kt, qt);
              case "google.com":
                return new Ab(Kt, qt);
              case "twitter.com":
                return new td(Kt, qt, tt.screenName || null);
              case "custom":
              case "anonymous":
                return new Lb(Kt, null);
              default:
                return new Lb(Kt, dt, qt)
            }
          }(bt)
        }

        function bd(tt, jt) {
          return (0, dt.M)(tt).setPersistence(jt)
        }

        function dd(tt) {
          return sj(tt).initializeRecaptchaConfig()
        }

        function qd(tt, jt, bt, qt) {
          return (0, dt.M)(tt).onIdTokenChanged(jt, bt, qt)
        }

        function Kd(tt, jt, bt) {
          return (0, dt.M)(tt).beforeAuthStateChanged(jt, bt)
        }

        function Wd(tt, jt, bt, qt) {
          return (0, dt.M)(tt).onAuthStateChanged(jt, bt, qt)
        }

        function Dd(tt) {
          (0, dt.M)(tt).useDeviceLanguage()
        }

        function Qd(tt, jt) {
          return (0, dt.M)(tt).updateCurrentUser(jt)
        }

        function Cd(tt) {
          return (0, dt.M)(tt).signOut()
        }
        async function Jd(tt) {
          return (0, dt.M)(tt).delete()
        }
        class Vd {
          constructor(tt, jt, bt) {
            this.type = tt, this.credential = jt, this.auth = bt
          }
          static _fromIdtoken(tt, jt) {
            return new Vd("enroll", tt, jt)
          }
          static _fromMfaPendingCredential(tt) {
            return new Vd("signin", tt)
          }
          toJSON() {
            const tt = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [tt]: this.credential
              }
            }
          }
          static fromJSON(tt) {
            var jt, bt;
            if (null === tt || void 0 === tt ? void 0 : tt.multiFactorSession) {
              if (null === (jt = tt.multiFactorSession) || void 0 === jt ? void 0 : jt.pendingCredential) return Vd._fromMfaPendingCredential(tt.multiFactorSession.pendingCredential);
              if (null === (bt = tt.multiFactorSession) || void 0 === bt ? void 0 : bt.idToken) return Vd._fromIdtoken(tt.multiFactorSession.idToken)
            }
            return null
          }
        }
        class pd {
          constructor(tt, jt, bt) {
            this.session = tt, this.hints = jt, this.signInResolver = bt
          }
          static _fromError(tt, jt) {
            const bt = sj(tt),
              dt = jt.customData._serverResponse,
              qt = (dt.mfaInfo || []).map((tt => vb._fromServerResponse(bt, tt)));
            vt(dt.mfaPendingCredential, bt, "internal-error");
            const Kt = Vd._fromMfaPendingCredential(dt.mfaPendingCredential);
            return new pd(Kt, qt, (async tt => {
              const qt = await tt._process(bt, Kt);
              delete dt.mfaInfo, delete dt.mfaPendingCredential;
              const Wt = Object.assign(Object.assign({}, dt), {
                idToken: qt.idToken,
                refreshToken: qt.refreshToken
              });
              switch (jt.operationType) {
                case "signIn":
                  const tt = await Jb._fromIdTokenResponse(bt, jt.operationType, Wt);
                  return await bt._updateCurrentUser(tt.user), tt;
                case "reauthenticate":
                  return vt(jt.user, bt, "internal-error"), Jb._forOperation(jt.user, jt.operationType, Wt);
                default:
                  zt(bt, "internal-error")
              }
            }))
          }
          async resolveSignIn(tt) {
            const jt = tt;
            return this.signInResolver(jt)
          }
        }

        function Id(tt, jt) {
          var bt;
          const qt = (0, dt.M)(tt),
            Kt = jt;
          return vt(jt.customData.operationType, qt, "argument-error"), vt(null === (bt = Kt.customData._serverResponse) || void 0 === bt ? void 0 : bt.mfaPendingCredential, qt, "argument-error"), pd._fromError(qt, Kt)
        }
        class Td {
          constructor(tt) {
            this.user = tt, this.enrolledFactors = [], tt._onReload((jt => {
              jt.mfaInfo && (this.enrolledFactors = jt.mfaInfo.map((jt => vb._fromServerResponse(tt.auth, jt))))
            }))
          }
          static _fromUser(tt) {
            return new Td(tt)
          }
          async getSession() {
            return Vd._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(tt, jt) {
            const bt = tt,
              dt = await this.getSession(),
              qt = await ft(this.user, bt._process(this.user.auth, dt, jt));
            return await this.user._updateTokensIfNecessary(qt), this.user.reload()
          }
          async unenroll(tt) {
            const jt = "string" === typeof tt ? tt : tt.uid,
              bt = await this.user.getIdToken();
            try {
              const tt = await ft(this.user, (dt = this.user.auth, qt = {
                idToken: bt,
                mfaEnrollmentId: jt
              }, ht(dt, "POST", "/v2/accounts/mfaEnrollment:withdraw", xt(dt, qt))));
              this.enrolledFactors = this.enrolledFactors.filter((tt => {
                let {
                  uid: bt
                } = tt;
                return bt !== jt
              })), await this.user._updateTokensIfNecessary(tt), await this.user.reload()
            } catch (Kt) {
              throw Kt
            }
            var dt, qt
          }
        }
        const nd = new WeakMap;

        function od(tt) {
          const jt = (0, dt.M)(tt);
          return nd.has(jt) || nd.set(jt, Td._fromUser(jt)), nd.get(jt)
        }
        const rd = "__sak";
        class Rd {
          constructor(tt, jt) {
            this.storageRetriever = tt, this.type = jt
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(rd, "1"), this.storage.removeItem(rd), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (tt) {
              return Promise.resolve(!1)
            }
          }
          _set(tt, jt) {
            return this.storage.setItem(tt, JSON.stringify(jt)), Promise.resolve()
          }
          _get(tt) {
            const jt = this.storage.getItem(tt);
            return Promise.resolve(jt ? JSON.parse(jt) : null)
          }
          _remove(tt) {
            return this.storage.removeItem(tt), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class zd extends Rd {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (tt, jt) => this.onStorageEvent(tt, jt), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const tt = (0, dt.O)();
              return pj(tt) || ij(tt)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (tt) {
                return !1
              }
            }(), this.fallbackToPolling = Rj(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(tt) {
            for (const jt of Object.keys(this.listeners)) {
              const bt = this.storage.getItem(jt),
                dt = this.localCache[jt];
              bt !== dt && tt(jt, dt, bt)
            }
          }
          onStorageEvent(tt) {
            let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!tt.key) return void this.forAllChangedKeys(((tt, jt, bt) => {
              this.notifyListeners(tt, bt)
            }));
            const bt = tt.key;
            if (jt ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const dt = this.storage.getItem(bt);
              if (tt.newValue !== dt) null !== tt.newValue ? this.storage.setItem(bt, tt.newValue) : this.storage.removeItem(bt);
              else if (this.localCache[bt] === tt.newValue && !jt) return
            }
            const qt = () => {
                const tt = this.storage.getItem(bt);
                (jt || this.localCache[bt] !== tt) && this.notifyListeners(bt, tt)
              },
              Kt = this.storage.getItem(bt);
            (0, dt.W)() && 10 === document.documentMode && Kt !== tt.newValue && tt.newValue !== tt.oldValue ? setTimeout(qt, 10) : qt()
          }
          notifyListeners(tt, jt) {
            this.localCache[tt] = jt;
            const bt = this.listeners[tt];
            if (bt)
              for (const dt of Array.from(bt)) dt(jt ? JSON.parse(jt) : jt)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((tt, jt, bt) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: tt,
                  oldValue: jt,
                  newValue: bt
                }), !0)
              }))
            }), 1e3)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          attachListener() {
            window.addEventListener("storage", this.boundEventHandler)
          }
          detachListener() {
            window.removeEventListener("storage", this.boundEventHandler)
          }
          _addListener(tt, jt) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[tt] || (this.listeners[tt] = new Set, this.localCache[tt] = this.storage.getItem(tt)), this.listeners[tt].add(jt)
          }
          _removeListener(tt, jt) {
            this.listeners[tt] && (this.listeners[tt].delete(jt), 0 === this.listeners[tt].size && delete this.listeners[tt]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(tt, jt) {
            await super._set(tt, jt), this.localCache[tt] = JSON.stringify(jt)
          }
          async _get(tt) {
            const jt = await super._get(tt);
            return this.localCache[tt] = JSON.stringify(jt), jt
          }
          async _remove(tt) {
            await super._remove(tt), delete this.localCache[tt]
          }
        }
        zd.type = "LOCAL";
        const ld = zd;
        class Bd extends Rd {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(tt, jt) {}
          _removeListener(tt, jt) {}
        }
        Bd.type = "SESSION";
        const Yd = Bd;
        class Nd {
          constructor(tt) {
            this.eventTarget = tt, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(tt) {
            const jt = this.receivers.find((jt => jt.isListeningto(tt)));
            if (jt) return jt;
            const bt = new Nd(tt);
            return this.receivers.push(bt), bt
          }
          isListeningto(tt) {
            return this.eventTarget === tt
          }
          async handleEvent(tt) {
            const jt = tt,
              {
                eventId: bt,
                eventType: dt,
                data: qt
              } = jt.data,
              Kt = this.handlersMap[dt];
            if (!(null === Kt || void 0 === Kt ? void 0 : Kt.size)) return;
            jt.ports[0].postMessage({
              status: "ack",
              eventId: bt,
              eventType: dt
            });
            const Wt = Array.from(Kt).map((async tt => tt(jt.origin, qt))),
              Dt = await
            function(tt) {
              return Promise.all(tt.map((async tt => {
                try {
                  return {
                    fulfilled: !0,
                    value: await tt
                  }
                } catch (jt) {
                  return {
                    fulfilled: !1,
                    reason: jt
                  }
                }
              })))
            }(Wt);
            jt.ports[0].postMessage({
              status: "done",
              eventId: bt,
              eventType: dt,
              response: Dt
            })
          }
          _subscribe(tt, jt) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[tt] || (this.handlersMap[tt] = new Set), this.handlersMap[tt].add(jt)
          }
          _unsubscribe(tt, jt) {
            this.handlersMap[tt] && jt && this.handlersMap[tt].delete(jt), jt && 0 !== this.handlersMap[tt].size || delete this.handlersMap[tt], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function vd() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            bt = "";
          for (let dt = 0; dt < jt; dt++) bt += Math.floor(10 * Math.random());
          return tt + bt
        }
        Nd.receivers = [];
        class Od {
          constructor(tt) {
            this.target = tt, this.handlers = new Set
          }
          removeMessageHandler(tt) {
            tt.messageChannel && (tt.messageChannel.port1.removeEventListener("message", tt.YB), tt.messageChannel.port1.close()), this.handlers.delete(tt)
          }
          async _send(tt, jt) {
            let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const dt = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!dt) throw new Error("connection_unavailable");
            let qt, Kt;
            return new Promise(((Wt, Dt) => {
              const Qt = vd("", 20);
              dt.port1.start();
              const Ct = setTimeout((() => {
                Dt(new Error("unsupported_event"))
              }), bt);
              Kt = {
                messageChannel: dt,
                YB(tt) {
                  const jt = tt;
                  if (jt.data.eventId === Qt) switch (jt.data.status) {
                    case "ack":
                      clearTimeout(Ct), qt = setTimeout((() => {
                        Dt(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(qt), Wt(jt.data.response);
                      break;
                    default:
                      clearTimeout(Ct), clearTimeout(qt), Dt(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(Kt), dt.port1.addEventListener("message", Kt.YB), this.target.postMessage({
                eventType: tt,
                eventId: Qt,
                data: jt
              }, [dt.port2])
            })).finally((() => {
              Kt && this.removeMessageHandler(Kt)
            }))
          }
        }

        function Sd() {
          return window
        }

        function Md() {
          return "undefined" !== typeof Sd().WorkerGlobalScope && "function" === typeof Sd().importScripts
        }
        const Hd = "firebaseLocalStorageDb",
          cd = "firebaseLocalStorage",
          sd = "fbase_key";
        class md {
          constructor(tt) {
            this.request = tt
          }
          toPromise() {
            return new Promise(((tt, jt) => {
              this.request.addEventListener("success", (() => {
                tt(this.request.result)
              })), this.request.addEventListener("error", (() => {
                jt(this.request.error)
              }))
            }))
          }
        }

        function ed(tt, jt) {
          return tt.transaction([cd], jt ? "readwrite" : "readonly").objectStore(cd)
        }

        function Ud() {
          const tt = indexedDB.open(Hd, 1);
          return new Promise(((jt, bt) => {
            tt.addEventListener("error", (() => {
              bt(tt.error)
            })), tt.addEventListener("upgradeneeded", (() => {
              const jt = tt.result;
              try {
                jt.createObjectStore(cd, {
                  keyPath: sd
                })
              } catch (dt) {
                bt(dt)
              }
            })), tt.addEventListener("success", (async () => {
              const bt = tt.result;
              bt.objectStoreNames.contains(cd) ? jt(bt) : (bt.close(), await
                function() {
                  const tt = indexedDB.deleteDatabase(Hd);
                  return new md(tt).toPromise()
                }(), jt(await Ud()))
            }))
          }))
        }
        async function Gd(tt, jt, bt) {
          const dt = ed(tt, !0).put({
            [sd]: jt,
            value: bt
          });
          return new md(dt).toPromise()
        }

        function xd(tt, jt) {
          const bt = ed(tt, !0).delete(jt);
          return new md(bt).toPromise()
        }
        class hd {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await Ud()), this.db
          }
          async _withRetries(tt) {
            let jt = 0;
            for (;;) try {
              const jt = await this._openDb();
              return await tt(jt)
            } catch (bt) {
              if (jt++ > 3) throw bt;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return Md() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = Nd._getInstance(Md() ? self : null), this.receiver._subscribe("keyChanged", (async (tt, jt) => ({
              keyProcessed: (await this._poll()).includes(jt.key)
            }))), this.receiver._subscribe("ping", (async (tt, jt) => ["keyChanged"]))
          }
          async initializeSender() {
            var tt, jt;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (tt) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new Od(this.activeServiceWorker);
            const bt = await this.sender._send("ping", {}, 800);
            bt && (null === (tt = bt[0]) || void 0 === tt ? void 0 : tt.fulfilled) && (null === (jt = bt[0]) || void 0 === jt ? void 0 : jt.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(tt) {
            if (this.sender && this.activeServiceWorker && function() {
                var tt;
                return (null === (tt = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === tt ? void 0 : tt.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: tt
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (jt) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const tt = await Ud();
              return await Gd(tt, rd, "1"), await xd(tt, rd), !0
            } catch (tt) {}
            return !1
          }
          async _withPendingWrite(tt) {
            this.pendingWrites++;
            try {
              await tt()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(tt, jt) {
            return this._withPendingWrite((async () => (await this._withRetries((bt => Gd(bt, tt, jt))), this.localCache[tt] = jt, this.notifyServiceWorker(tt))))
          }
          async _get(tt) {
            const jt = await this._withRetries((jt => async function(tt, jt) {
              const bt = ed(tt, !1).get(jt),
                dt = await new md(bt).toPromise();
              return void 0 === dt ? null : dt.value
            }(jt, tt)));
            return this.localCache[tt] = jt, jt
          }
          async _remove(tt) {
            return this._withPendingWrite((async () => (await this._withRetries((jt => xd(jt, tt))), delete this.localCache[tt], this.notifyServiceWorker(tt))))
          }
          async _poll() {
            const tt = await this._withRetries((tt => {
              const jt = ed(tt, !1).getAll();
              return new md(jt).toPromise()
            }));
            if (!tt) return [];
            if (0 !== this.pendingWrites) return [];
            const jt = [],
              bt = new Set;
            for (const {
                fbase_key: dt,
                value: qt
              }
              of tt) bt.add(dt), JSON.stringify(this.localCache[dt]) !== JSON.stringify(qt) && (this.notifyListeners(dt, qt), jt.push(dt));
            for (const dt of Object.keys(this.localCache)) this.localCache[dt] && !bt.has(dt) && (this.notifyListeners(dt, null), jt.push(dt));
            return jt
          }
          notifyListeners(tt, jt) {
            this.localCache[tt] = jt;
            const bt = this.listeners[tt];
            if (bt)
              for (const dt of Array.from(bt)) dt(jt)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(tt, jt) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[tt] || (this.listeners[tt] = new Set, this._get(tt)), this.listeners[tt].add(jt)
          }
          _removeListener(tt, jt) {
            this.listeners[tt] && (this.listeners[tt].delete(jt), 0 === this.listeners[tt].size && delete this.listeners[tt]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        hd.type = "LOCAL";
        const Zd = hd;
        const Pd = 1e12;
        class ud {
          constructor(tt) {
            this.auth = tt, this.counter = Pd, this._widgets = new Map
          }
          render(tt, jt) {
            const bt = this.counter;
            return this._widgets.set(bt, new gd(tt, this.auth.name, jt || {})), this.counter++, bt
          }
          reset(tt) {
            var jt;
            const bt = tt || Pd;
            null === (jt = this._widgets.get(bt)) || void 0 === jt || jt.delete(), this._widgets.delete(bt)
          }
          getResponse(tt) {
            var jt;
            const bt = tt || Pd;
            return (null === (jt = this._widgets.get(bt)) || void 0 === jt ? void 0 : jt.getResponse()) || ""
          }
          async execute(tt) {
            var jt;
            const bt = tt || Pd;
            return null === (jt = this._widgets.get(bt)) || void 0 === jt || jt.execute(), ""
          }
        }
        class gd {
          constructor(tt, jt, bt) {
            this.params = bt, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const dt = "string" === typeof tt ? document.getElementById(tt) : tt;
            vt(dt, "argument-error", {
              appName: jt
            }), this.container = dt, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(tt) {
                const jt = [],
                  bt = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let dt = 0; dt < tt; dt++) jt.push(bt.charAt(Math.floor(Math.random() * bt.length)));
                return jt.join("")
              }(50);
              const {
                callback: tt,
                "expired-callback": jt
              } = this.params;
              if (tt) try {
                tt(this.responseToken)
              } catch (bt) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, jt) try {
                  jt()
                } catch (bt) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const Xd = Oj("rcb"),
          Ed = new st(3e4, 6e4);
        class Fd {
          constructor() {
            var tt;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (tt = Sd().grecaptcha) || void 0 === tt ? void 0 : tt.render)
          }
          load(tt) {
            let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return vt(function(tt) {
              return tt.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(tt)
            }(jt), tt, "argument-error"), this.shouldResolveImmediately(jt) && Bj(Sd().grecaptcha) ? Promise.resolve(Sd().grecaptcha) : new Promise(((bt, qt) => {
              const Kt = Sd().setTimeout((() => {
                qt(lt(tt, "network-request-failed"))
              }), Ed.get());
              Sd()[Xd] = () => {
                Sd().clearTimeout(Kt), delete Sd()[Xd];
                const dt = Sd().grecaptcha;
                if (!dt || !Bj(dt)) return void qt(lt(tt, "internal-error"));
                const Wt = dt.render;
                dt.render = (tt, jt) => {
                  const bt = Wt(tt, jt);
                  return this.counter++, bt
                }, this.hostLanguage = jt, bt(dt)
              };
              vj(`https://www.google.com/recaptcha/api.js??${(0,dt.gb)({onload:Xd,render:"explicit",hl:jt})}`).catch((() => {
                clearTimeout(Kt), qt(lt(tt, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(tt) {
            var jt;
            return !!(null === (jt = Sd().grecaptcha) || void 0 === jt ? void 0 : jt.render) && (tt === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class yd {
          async load(tt) {
            return new ud(tt)
          }
          clearedOneInstance() {}
        }
        const Ld = "recaptcha",
          kd = {
            theme: "light",
            type: "image"
          };
        class fd {
          constructor(tt) {
            let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, kd),
              bt = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = jt, this.type = Ld, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = sj(bt), this.isInvisible = "invisible" === this.parameters.size, vt("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const dt = "string" === typeof tt ? document.getElementById(tt) : tt;
            vt(dt, this.auth, "argument-error"), this.container = dt, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new yd : new Fd, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const tt = await this.render(),
              jt = this.getAssertedRecaptcha(),
              bt = jt.getResponse(tt);
            return bt || new Promise((bt => {
              const dt = tt => {
                tt && (this.tokenChangeListeners.delete(dt), bt(tt))
              };
              this.tokenChangeListeners.add(dt), this.isInvisible && jt.execute(tt)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (tt) {
              return Promise.reject(tt)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((tt => {
              throw this.renderPromise = null, tt
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((tt => {
              this.container.removeChild(tt)
            }))
          }
          validateStartingState() {
            vt(!this.parameters.sitekey, this.auth, "argument-error"), vt(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), vt("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(tt) {
            return jt => {
              if (this.tokenChangeListeners.forEach((tt => tt(jt))), "function" === typeof tt) tt(jt);
              else if ("string" === typeof tt) {
                const bt = Sd()[tt];
                "function" === typeof bt && bt(jt)
              }
            }
          }
          assertNotDestroyed() {
            vt(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let tt = this.container;
              if (!this.isInvisible) {
                const jt = document.createElement("div");
                tt.appendChild(jt), tt = jt
              }
              this.widgetId = this.getAssertedRecaptcha().render(tt, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            vt(Ht() && !Md(), this.auth, "internal-error"), await
            function() {
              let tt = null;
              return new Promise((jt => {
                "complete" !== document.readyState ? (tt = () => jt(), window.addEventListener("load", tt)) : jt()
              })).catch((jt => {
                throw tt && window.removeEventListener("load", tt), jt
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const tt = await async function(tt) {
              return (await ht(tt, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            vt(tt, this.auth, "internal-error"), this.parameters.sitekey = tt
          }
          getAssertedRecaptcha() {
            return vt(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class wd {
          constructor(tt, jt) {
            this.verificationId = tt, this.onConfirmation = jt
          }
          confirm(tt) {
            const jt = fj._fromVerification(this.verificationId, tt);
            return this.onConfirmation(jt)
          }
        }
        async function Ad(tt, jt, bt) {
          const qt = sj(tt),
            Kt = await bq(qt, jt, (0, dt.M)(bt));
          return new wd(Kt, (tt => lb(qt, tt)))
        }
        async function tq(tt, jt, bt) {
          const qt = (0, dt.M)(tt);
          await ib(!1, qt, "phone");
          const Kt = await bq(qt.auth, jt, (0, dt.M)(bt));
          return new wd(Kt, (tt => Bb(qt, tt)))
        }
        async function jq(tt, jt, bt) {
          const qt = (0, dt.M)(tt),
            Kt = await bq(qt.auth, jt, (0, dt.M)(bt));
          return new wd(Kt, (tt => Yb(qt, tt)))
        }
        async function bq(tt, jt, bt) {
          var dt;
          const qt = await bt.verify();
          try {
            let Kt;
            if (vt("string" === typeof qt, tt, "argument-error"), vt(bt.type === Ld, tt, "argument-error"), Kt = "string" === typeof jt ? {
                phoneNumber: jt
              } : jt, "session" in Kt) {
              const jt = Kt.session;
              if ("phoneNumber" in Kt) {
                vt("enroll" === jt.type, tt, "internal-error");
                const bt = await
                function(tt, jt) {
                  return ht(tt, "POST", "/v2/accounts/mfaEnrollment:start", xt(tt, jt))
                }(tt, {
                  idToken: jt.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: Kt.phoneNumber,
                    recaptchaToken: qt
                  }
                });
                return bt.phoneSessionInfo.sessionInfo
              } {
                vt("signin" === jt.type, tt, "internal-error");
                const bt = (null === (dt = Kt.multiFactorHint) || void 0 === dt ? void 0 : dt.uid) || Kt.multiFactorUid;
                vt(bt, tt, "missing-multi-factor-info");
                const Wt = await
                function(tt, jt) {
                  return ht(tt, "POST", "/v2/accounts/mfaSignIn:start", xt(tt, jt))
                }(tt, {
                  mfaPendingCredential: jt.credential,
                  mfaEnrollmentId: bt,
                  phoneSignInInfo: {
                    recaptchaToken: qt
                  }
                });
                return Wt.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: jt
              } = await async function(tt, jt) {
                return ht(tt, "POST", "/v1/accounts:sendVerificationCode", xt(tt, jt))
              }(tt, {
                phoneNumber: Kt.phoneNumber,
                recaptchaToken: qt
              });
              return jt
            }
          } finally {
            bt._reset()
          }
        }
        async function dq(tt, jt) {
          await rb((0, dt.M)(tt), jt)
        }
        class qq {
          constructor(tt) {
            this.providerId = qq.PROVIDER_ID, this.auth = sj(tt)
          }
          verifyPhoneNumber(tt, jt) {
            return bq(this.auth, tt, (0, dt.M)(jt))
          }
          static credential(tt, jt) {
            return fj._fromVerification(tt, jt)
          }
          static credentialFromResult(tt) {
            const jt = tt;
            return qq.credentialFromTaggedObject(jt)
          }
          static credentialFromError(tt) {
            return qq.credentialFromTaggedObject(tt.customData || {})
          }
          static credentialFromTaggedObject(tt) {
            let {
              _tokenResponse: jt
            } = tt;
            if (!jt) return null;
            const {
              phoneNumber: bt,
              temporaryProof: dt
            } = jt;
            return bt && dt ? fj._fromTokenResponse(bt, dt) : null
          }
        }

        function Kq(tt, jt) {
          return jt ? Wj(jt) : (vt(tt._popupRedirectResolver, tt, "argument-error"), tt._popupRedirectResolver)
        }
        qq.PROVIDER_ID = "phone", qq.PHONE_SIGN_IN_METHOD = "phone";
        class Wq extends hj {
          constructor(tt) {
            super("custom", "custom"), this.params = tt
          }
          _getIdTokenResponse(tt) {
            return yj(tt, this._buildIdpRequest())
          }
          _linkToIdToken(tt, jt) {
            return yj(tt, this._buildIdpRequest(jt))
          }
          _getReauthenticationResolver(tt) {
            return yj(tt, this._buildIdpRequest())
          }
          _buildIdpRequest(tt) {
            const jt = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return tt && (jt.idToken = tt), jt
          }
        }

        function Dq(tt) {
          return zb(tt.auth, new Wq(tt), tt.bypassAuthState)
        }

        function aq(tt) {
          const {
            auth: jt,
            user: bt
          } = tt;
          return vt(bt, jt, "internal-error"), Rb(bt, new Wq(tt), tt.bypassAuthState)
        }
        async function Qq(tt) {
          const {
            auth: jt,
            user: bt
          } = tt;
          return vt(bt, jt, "internal-error"), rb(bt, new Wq(tt), tt.bypassAuthState)
        }
        class Cq {
          constructor(tt, jt, bt, dt) {
            let qt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = tt, this.resolver = bt, this.user = dt, this.bypassAuthState = qt, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(jt) ? jt : [jt]
          }
          execute() {
            return new Promise((async (tt, jt) => {
              this.pendingPromise = {
                resolve: tt,
                reject: jt
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (bt) {
                this.reject(bt)
              }
            }))
          }
          async onAuthEvent(tt) {
            const {
              urlResponse: jt,
              sessionId: bt,
              postBody: dt,
              tenantId: qt,
              error: Kt,
              type: Wt
            } = tt;
            if (Kt) return void this.reject(Kt);
            const Dt = {
              auth: this.auth,
              requestUri: jt,
              sessionId: bt,
              tenantId: qt || void 0,
              postBody: dt || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(Wt)(Dt))
            } catch (Qt) {
              this.reject(Qt)
            }
          }
          onError(tt) {
            this.reject(tt)
          }
          getIdpTask(tt) {
            switch (tt) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return Dq;
              case "linkViaPopup":
              case "linkViaRedirect":
                return Qq;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return aq;
              default:
                zt(this.auth, "internal-error")
            }
          }
          resolve(tt) {
            St(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(tt), this.unregisterAndCleanUp()
          }
          reject(tt) {
            St(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(tt), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const Jq = new st(2e3, 1e4);
        async function Vq(tt, jt, bt) {
          const dt = sj(tt);
          Yt(tt, jt, jb);
          const qt = Kq(dt, bt);
          return new Tq(dt, "signInViaPopup", jt, qt).executeNotNull()
        }
        async function pq(tt, jt, bt) {
          const qt = (0, dt.M)(tt);
          Yt(qt.auth, jt, jb);
          const Kt = Kq(qt.auth, bt);
          return new Tq(qt.auth, "reauthViaPopup", jt, Kt, qt).executeNotNull()
        }
        async function Iq(tt, jt, bt) {
          const qt = (0, dt.M)(tt);
          Yt(qt.auth, jt, jb);
          const Kt = Kq(qt.auth, bt);
          return new Tq(qt.auth, "linkViaPopup", jt, Kt, qt).executeNotNull()
        }
        class Tq extends Cq {
          constructor(tt, jt, bt, dt, qt) {
            super(tt, jt, dt, qt), this.provider = bt, this.authWindow = null, this.pollId = null, Tq.currentPopupAction && Tq.currentPopupAction.cancel(), Tq.currentPopupAction = this
          }
          async executeNotNull() {
            const tt = await this.execute();
            return vt(tt, this.auth, "internal-error"), tt
          }
          async onExecution() {
            St(1 === this.filter.length, "Popup operations only handle one event");
            const tt = vd();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], tt), this.authWindow.associatedEvent = tt, this.resolver._originValidation(this.auth).catch((tt => {
              this.reject(tt)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (tt => {
              tt || this.reject(lt(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var tt;
            return (null === (tt = this.authWindow) || void 0 === tt ? void 0 : tt.associatedEvent) || null
          }
          cancel() {
            this.reject(lt(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, Tq.currentPopupAction = null
          }
          pollUserCancellation() {
            const tt = () => {
              var jt, bt;
              (null === (bt = null === (jt = this.authWindow) || void 0 === jt ? void 0 : jt.window) || void 0 === bt ? void 0 : bt.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(lt(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(tt, Jq.get())
            };
            tt()
          }
        }
        Tq.currentPopupAction = null;
        const nq = "pendingRedirect",
          oq = new Map;
        class rq extends Cq {
          constructor(tt, jt) {
            super(tt, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], jt, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let tt = oq.get(this.auth._key());
            if (!tt) {
              try {
                const jt = await async function(tt, jt) {
                  const bt = lq(jt),
                    dt = zq(tt);
                  if (!await dt._isAvailable()) return !1;
                  const qt = "true" === await dt._get(bt);
                  return await dt._remove(bt), qt
                }(this.resolver, this.auth) ? await super.execute() : null;
                tt = () => Promise.resolve(jt)
              } catch (jt) {
                tt = () => Promise.reject(jt)
              }
              oq.set(this.auth._key(), tt)
            }
            return this.bypassAuthState || oq.set(this.auth._key(), (() => Promise.resolve(null))), tt()
          }
          async onAuthEvent(tt) {
            if ("signInViaRedirect" === tt.type) return super.onAuthEvent(tt);
            if ("unknown" !== tt.type) {
              if (tt.eventId) {
                const jt = await this.auth._redirectUserForId(tt.eventId);
                if (jt) return this.user = jt, super.onAuthEvent(tt);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function iq(tt, jt) {
          return zq(tt)._set(lq(jt), "true")
        }

        function Rq(tt, jt) {
          oq.set(tt._key(), jt)
        }

        function zq(tt) {
          return Wj(tt._redirectPersistence)
        }

        function lq(tt) {
          return Qj(nq, tt.config.apiKey, tt.name)
        }

        function Bq(tt, jt, bt) {
          return async function(tt, jt, bt) {
            const dt = sj(tt);
            Yt(tt, jt, jb), await dt._initializationPromise;
            const qt = Kq(dt, bt);
            return await iq(qt, dt), qt._openRedirect(dt, jt, "signInViaRedirect")
          }(tt, jt, bt)
        }

        function Yq(tt, jt, bt) {
          return async function(tt, jt, bt) {
            const qt = (0, dt.M)(tt);
            Yt(qt.auth, jt, jb), await qt.auth._initializationPromise;
            const Kt = Kq(qt.auth, bt);
            await iq(Kt, qt.auth);
            const Wt = await Sq(qt);
            return Kt._openRedirect(qt.auth, jt, "reauthViaRedirect", Wt)
          }(tt, jt, bt)
        }

        function Nq(tt, jt, bt) {
          return async function(tt, jt, bt) {
            const qt = (0, dt.M)(tt);
            Yt(qt.auth, jt, jb), await qt.auth._initializationPromise;
            const Kt = Kq(qt.auth, bt);
            await ib(!1, qt, jt.providerId), await iq(Kt, qt.auth);
            const Wt = await Sq(qt);
            return Kt._openRedirect(qt.auth, jt, "linkViaRedirect", Wt)
          }(tt, jt, bt)
        }
        async function vq(tt, jt) {
          return await sj(tt)._initializationPromise, Oq(tt, jt, !1)
        }
        async function Oq(tt, jt) {
          let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const dt = sj(tt),
            qt = Kq(dt, jt),
            Kt = new rq(dt, qt, bt),
            Wt = await Kt.execute();
          return Wt && !bt && (delete Wt.user._redirectEventId, await dt._persistUserIfCurrent(Wt.user), await dt._setRedirectUser(null, jt)), Wt
        }
        async function Sq(tt) {
          const jt = vd(`${tt.uid}:::`);
          return tt._redirectEventId = jt, await tt.auth._setRedirectUser(tt), await tt.auth._persistUserIfCurrent(tt), jt
        }
        class Mq {
          constructor(tt) {
            this.auth = tt, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(tt) {
            this.consumers.add(tt), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, tt) && (this.sendToConsumer(this.queuedRedirectEvent, tt), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(tt) {
            this.consumers.delete(tt)
          }
          onEvent(tt) {
            if (this.hasEventBeenHandled(tt)) return !1;
            let jt = !1;
            return this.consumers.forEach((bt => {
              this.isEventForConsumer(tt, bt) && (jt = !0, this.sendToConsumer(tt, bt), this.saveEventToCache(tt))
            })), this.hasHandledPotentialRedirect || ! function(tt) {
              switch (tt.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return cq(tt);
                default:
                  return !1
              }
            }(tt) || (this.hasHandledPotentialRedirect = !0, jt || (this.queuedRedirectEvent = tt, jt = !0)), jt
          }
          sendToConsumer(tt, jt) {
            var bt;
            if (tt.error && !cq(tt)) {
              const dt = (null === (bt = tt.error.code) || void 0 === bt ? void 0 : bt.split("auth/")[1]) || "internal-error";
              jt.onError(lt(this.auth, dt))
            } else jt.onAuthEvent(tt)
          }
          isEventForConsumer(tt, jt) {
            const bt = null === jt.eventId || !!tt.eventId && tt.eventId === jt.eventId;
            return jt.filter.includes(tt.type) && bt
          }
          hasEventBeenHandled(tt) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(Hq(tt))
          }
          saveEventToCache(tt) {
            this.cachedEventUids.add(Hq(tt)), this.lastProcessedEventTime = Date.now()
          }
        }

        function Hq(tt) {
          return [tt.type, tt.eventId, tt.sessionId, tt.tenantId].filter((tt => tt)).join("-")
        }

        function cq(tt) {
          let {
            type: jt,
            error: bt
          } = tt;
          return "unknown" === jt && "auth/no-auth-event" === (null === bt || void 0 === bt ? void 0 : bt.code)
        }
        const sq = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          mq = /^https?/;
        async function eq(tt) {
          if (tt.config.emulator) return;
          const {
            authorizedDomains: jt
          } = await async function(tt) {
            return ht(tt, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(tt);
          for (const dt of jt) try {
            if (Uq(dt)) return
          } catch (bt) {}
          zt(tt, "unauthorized-domain")
        }

        function Uq(tt) {
          const jt = Mt(),
            {
              protocol: bt,
              hostname: dt
            } = new URL(jt);
          if (tt.startsWith("chrome-extension://")) {
            const qt = new URL(tt);
            return "" === qt.hostname && "" === dt ? "chrome-extension:" === bt && tt.replace("chrome-extension://", "") === jt.replace("chrome-extension://", "") : "chrome-extension:" === bt && qt.hostname === dt
          }
          if (!mq.test(bt)) return !1;
          if (sq.test(tt)) return dt === tt;
          const qt = tt.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + qt + "|" + qt + ")$", "i").test(dt)
        }
        const Gq = new st(3e4, 6e4);

        function xq() {
          const tt = Sd().___jsl;
          if (null === tt || void 0 === tt ? void 0 : tt.H)
            for (const jt of Object.keys(tt.H))
              if (tt.H[jt].r = tt.H[jt].r || [], tt.H[jt].L = tt.H[jt].L || [], tt.H[jt].r = [...tt.H[jt].L], tt.CP)
                for (let bt = 0; bt < tt.CP.length; bt++) tt.CP[bt] = null
        }
        let hq = null;

        function Zq(tt) {
          return hq = hq || function(tt) {
            return new Promise(((jt, bt) => {
              var dt, qt, Kt;

              function Wt() {
                xq(), gapi.load("gapi.iframes", {
                  callback: () => {
                    jt(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    xq(), bt(lt(tt, "network-request-failed"))
                  },
                  timeout: Gq.get()
                })
              }
              if (null === (qt = null === (dt = Sd().gapi) || void 0 === dt ? void 0 : dt.iframes) || void 0 === qt ? void 0 : qt.Iframe) jt(gapi.iframes.getContext());
              else {
                if (!(null === (Kt = Sd().gapi) || void 0 === Kt ? void 0 : Kt.load)) {
                  const jt = Oj("iframefcb");
                  return Sd()[jt] = () => {
                    gapi.load ? Wt() : bt(lt(tt, "network-request-failed"))
                  }, vj(`https://apis.google.com/js/api.js?onload=${jt}`).catch((tt => bt(tt)))
                }
                Wt()
              }
            })).catch((tt => {
              throw hq = null, tt
            }))
          }(tt), hq
        }
        const Pq = new st(5e3, 15e3),
          uq = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          gq = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function Xq(tt) {
          const jt = tt.config;
          vt(jt.authDomain, tt, "auth-domain-config-required");
          const bt = jt.emulator ? mt(jt, "emulator/auth/iframe") : `https://${tt.config.authDomain}/__/auth/iframe`,
            Kt = {
              apiKey: jt.apiKey,
              appName: tt.name,
              v: qt.h
            },
            Wt = gq.get(tt.config.apiHost);
          Wt && (Kt.eid = Wt);
          const Dt = tt._getFrameworks();
          return Dt.length && (Kt.fw = Dt.join(",")), `${bt}?${(0,dt.gb)(Kt).slice(1)}`
        }
        const Eq = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class Fq {
          constructor(tt) {
            this.window = tt, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (tt) {}
          }
        }

        function yq(tt, jt, bt) {
          let qt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            Kt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const Wt = Math.max((window.screen.availHeight - Kt) / 2, 0).toString(),
            Dt = Math.max((window.screen.availWidth - qt) / 2, 0).toString();
          let Qt = "";
          const Ct = Object.assign(Object.assign({}, Eq), {
              width: qt.toString(),
              height: Kt.toString(),
              top: Wt,
              left: Dt
            }),
            Jt = (0, dt.O)().toLowerCase();
          bt && (Qt = Ij(Jt) ? "_blank" : bt), Vj(Jt) && (jt = jt || "http://localhost", Ct.scrollbars = "yes");
          const Vt = Object.entries(Ct).reduce(((tt, jt) => {
            let [bt, dt] = jt;
            return `${tt}${bt}=${dt},`
          }), "");
          if (function() {
              var tt;
              return ij(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dt.O)()) && !!(null === (tt = window.navigator) || void 0 === tt ? void 0 : tt.standalone)
            }(Jt) && "_self" !== Qt) return function(tt, jt) {
            const bt = document.createElement("a");
            bt.href = tt, bt.target = jt;
            const dt = document.createEvent("MouseEvent");
            dt.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), bt.dispatchEvent(dt)
          }(jt || "", Qt), new Fq(null);
          const pt = window.open(jt || "", Qt, Vt);
          vt(pt, tt, "popup-blocked");
          try {
            pt.focus()
          } catch (It) {}
          return new Fq(pt)
        }
        const Lq = "__/auth/handler",
          kq = "emulator/auth/handler",
          fq = encodeURIComponent("fac");
        async function wq(tt, jt, bt, Kt, Wt, Dt) {
            vt(tt.config.authDomain, tt, "auth-domain-config-required"), vt(tt.config.apiKey, tt, "invalid-api-key");
            const Qt = {
              apiKey: tt.config.apiKey,
              appName: tt.name,
              authType: bt,
              redirectUrl: Kt,
              v: qt.h,
              eventId: Wt
            };
            if (jt instanceof jb) {
              jt.setDefaultLanguage(tt.languageCode), Qt.providerId = jt.providerId || "", (0, dt.S)(jt.getCustomParameters()) || (Qt.customParameters = JSON.stringify(jt.getCustomParameters()));
              for (const [tt, jt] of Object.entries(Dt || {})) Qt[tt] = jt
            }
            if (jt instanceof bb) {
              const tt = jt.getScopes().filter((tt => "" !== tt));
              tt.length > 0 && (Qt.scopes = tt.join(","))
            }
            tt.tenantId && (Qt.tid = tt.tenantId);
            const Ct = Qt;
            for (const dt of Object.keys(Ct)) void 0 === Ct[dt] && delete Ct[dt];
            const Jt = await tt._getAppCheckToken(),
              Vt = Jt ? `#${fq}=${encodeURIComponent(Jt)}` : "";
            return `${function(tt){let{config:jt}=tt;if(!jt.emulator)return`
            https: //${jt.authDomain}/${Lq}`;return mt(jt,kq)}(tt)}?${(0,dt.gb)(Ct).slice(1)}${Vt}`}const Aq="webStorageSupport";const tK=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Yd,this._completeRedirectFn=Oq,this._overrideRedirectResult=Rq}async _openPopup(tt,jt,bt,dt){var qt;St(null===(qt=this.eventManagers[tt._key()])||void 0===qt?void 0:qt.manager,"_initialize() not called before _openPopup()");return yq(tt,await wq(tt,jt,bt,Mt(),dt),vd())}async _openRedirect(tt,jt,bt,dt){await this._originValidation(tt);return function(tt){Sd().location.href=tt}(await wq(tt,jt,bt,Mt(),dt)),new Promise((()=>{}))}_initialize(tt){const jt=tt._key();if(this.eventManagers[jt]){const{manager:tt,promise:bt}=this.eventManagers[jt];return tt?Promise.resolve(tt):(St(bt,"If manager is not set, promise should be"),bt)}const bt=this.initAndGetManager(tt);return this.eventManagers[jt]={promise:bt},bt.catch((()=>{delete this.eventManagers[jt]})),bt}async initAndGetManager(tt){const jt=await async function(tt){const jt=await Zq(tt),bt=Sd().gapi;return vt(bt,tt,"internal-error"),jt.open({where:document.body,url:Xq(tt),messageHandlersFilter:bt.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:uq,dontclear:!0},(jt=>new Promise((async(bt,dt)=>{await jt.restyle({setHideOnLeave:!1});const qt=lt(tt,"network-request-failed"),Kt=Sd().setTimeout((()=>{dt(qt)}),Pq.get());function Wt(){Sd().clearTimeout(Kt),bt(jt)}jt.ping(Wt).then(Wt,(()=>{dt(qt)}))}))))}(tt),bt=new Mq(tt);return jt.register("authEvent",(jt=>{vt(null===jt||void 0===jt?void 0:jt.authEvent,tt,"invalid-auth-event");return{status:bt.onEvent(jt.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[tt._key()]={manager:bt},this.iframes[tt._key()]=jt,bt}_isIframeWebStorageSupported(tt,jt){this.iframes[tt._key()].send(Aq,{type:Aq},(bt=>{var dt;const qt=null===(dt=null===bt||void 0===bt?void 0:bt[0])||void 0===dt?void 0:dt[Aq];void 0!==qt&&jt(!!qt),zt(tt,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(tt){const jt=tt._key();return this.originValidationPromises[jt]||(this.originValidationPromises[jt]=eq(tt)),this.originValidationPromises[jt]}get _shouldInitProactively(){return Rj()||pj()||ij()}};class jK{constructor(tt){this.factorId=tt}_process(tt,jt,bt){switch(jt.type){case"enroll":return this._finalizeEnroll(tt,jt.credential,bt);case"signin":return this._finalizeSignIn(tt,jt.credential);default:return Ot("unexpected MultiFactorSessionType")}}}class bK extends jK{constructor(tt){super("phone"),this.credential=tt}static _fromCredential(tt){return new bK(tt)}_finalizeEnroll(tt,jt,bt){return function(tt,jt){return ht(tt,"POST","/v2/accounts/mfaEnrollment:finalize",xt(tt,jt))}(tt,{idToken:jt,displayName:bt,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(tt,jt){return function(tt,jt){return ht(tt,"POST","/v2/accounts/mfaSignIn:finalize",xt(tt,jt))}(tt,{mfaPendingCredential:jt,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class dK{constructor(){}static assertion(tt){return bK._fromCredential(tt)}}dK.FACTOR_ID="phone";class qK{static assertionForEnrollment(tt,jt){return KK._fromSecret(tt,jt)}static assertionForSignIn(tt,jt){return KK._fromEnrollmentId(tt,jt)}static async generateSecret(tt){const jt=tt;vt("undefined"!==typeof jt.auth,"internal-error");const bt=await(dt=jt.auth,qt={idToken:jt.credential,totpEnrollmentInfo:{}},ht(dt,"POST","/v2/accounts/mfaEnrollment:start",xt(dt,qt)));var dt,qt;return WK._fromStartTotpMfaEnrollmentResponse(bt,jt.auth)}}qK.FACTOR_ID="totp";class KK extends jK{constructor(tt,jt,bt){super("totp"),this.otp=tt,this.enrollmentId=jt,this.secret=bt}static _fromSecret(tt,jt){return new KK(jt,void 0,tt)}static _fromEnrollmentId(tt,jt){return new KK(jt,tt)}async _finalizeEnroll(tt,jt,bt){return vt("undefined"!==typeof this.secret,tt,"argument-error"),function(tt,jt){return ht(tt,"POST","/v2/accounts/mfaEnrollment:finalize",xt(tt,jt))}(tt,{idToken:jt,displayName:bt,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(tt,jt){vt(void 0!==this.enrollmentId&&void 0!==this.otp,tt,"argument-error");const bt={verificationCode:this.otp};return function(tt,jt){return ht(tt,"POST","/v2/accounts/mfaSignIn:finalize",xt(tt,jt))}(tt,{mfaPendingCredential:jt,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:bt})}}class WK{constructor(tt,jt,bt,dt,qt,Kt,Wt){this.sessionInfo=Kt,this.auth=Wt,this.secretKey=tt,this.hashingAlgorithm=jt,this.codeLength=bt,this.codeIntervalSeconds=dt,this.enrollmentCompletionDeadline=qt}static _fromStartTotpMfaEnrollmentResponse(tt,jt){return new WK(tt.totpSessionInfo.sharedSecretKey,tt.totpSessionInfo.hashingAlgorithm,tt.totpSessionInfo.verificationCodeLength,tt.totpSessionInfo.periodSec,new Date(tt.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),tt.totpSessionInfo.sessionInfo,jt)}_makeTotpVerificationInfo(tt){return{sessionInfo:this.sessionInfo,verificationCode:tt}}generateQrCodeUrl(tt,jt){var bt;let dt=!1;return(DK(tt)||DK(jt))&&(dt=!0),dt&&(DK(tt)&&(tt=(null===(bt=this.auth.currentUser)||void 0===bt?void 0:bt.email)||"unknownuser"),DK(jt)&&(jt=this.auth.name)),`otpauth://totp/${jt}:${tt}?secret=${this.secretKey}&issuer=${jt}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function DK(tt){return"undefined"===typeof tt||0===(null===tt||void 0===tt?void 0:tt.length)}var aK="@firebase/auth",QK="0.23.2";class CK{constructor(tt){this.auth=tt,this.internalListeners=new Map}getUid(){var tt;return this.assertAuthConfigured(),(null===(tt=this.auth.currentUser)||void 0===tt?void 0:tt.uid)||null}async getToken(tt){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(tt)}}addAuthTokenListener(tt){if(this.assertAuthConfigured(),this.internalListeners.has(tt))return;const jt=this.auth.onIdTokenChanged((jt=>{tt((null===jt||void 0===jt?void 0:jt.stsTokenManager.accessToken)||null)}));this.internalListeners.set(tt,jt),this.updateProactiveRefresh()}removeAuthTokenListener(tt){this.assertAuthConfigured();const jt=this.internalListeners.get(tt);jt&&(this.internalListeners.delete(tt),jt(),this.updateProactiveRefresh())}assertAuthConfigured(){vt(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const JK=(0,dt.K)("authIdTokenMaxAge")||300;let VK=null;const pK=tt=>async jt=>{const bt=jt&&await jt.getIdTokenResult(),dt=bt&&((new Date).getTime()-Date.parse(bt.issuedAtTime))/1e3;if(dt&&dt>JK)return;const qt=null===bt||void 0===bt?void 0:bt.token;VK!==qt&&(VK=qt,await fetch(tt,{method:qt?"POST":"DELETE",headers:qt?{Authorization:`Bearer ${qt}`}:{}}))};function IK(){let tt=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,qt.H)();const jt=(0,qt.w)(tt,"auth");if(jt.isInitialized())return jt.getImmediate();const bt=ej(tt,{popupRedirectResolver:tK,persistence:[Zd,ld,Yd]}),Kt=(0,dt.K)("authTokenSyncURL");if(Kt){const tt=pK(Kt);Kd(bt,tt,(()=>tt(bt.currentUser))),qd(bt,(jt=>tt(jt)))}const Wt=(0,dt.G)("auth");return Wt&&Uj(bt,`http://${Wt}`),bt}var TK;TK="Browser",(0,qt.y)(new Dt.f("auth",((tt,jt)=>{let{options:bt}=jt;const dt=tt.getProvider("app").getImmediate(),qt=tt.getProvider("heartbeat"),Kt=tt.getProvider("app-check-internal"),{apiKey:Wt,authDomain:Dt}=dt.options;vt(Wt&&!Wt.includes(":"),"invalid-api-key",{appName:dt.name});const Qt={apiKey:Wt,authDomain:Dt,clientPlatform:TK,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:zj(TK)},Ct=new cj(dt,qt,Kt,Qt);return function(tt,jt){const bt=(null===jt||void 0===jt?void 0:jt.persistence)||[],dt=(Array.isArray(bt)?bt:[bt]).map(Wj);(null===jt||void 0===jt?void 0:jt.errorMap)&&tt._updateErrorMap(jt.errorMap),tt._initializeWithPersistence(dt,null===jt||void 0===jt?void 0:jt.popupRedirectResolver)}(Ct,bt),Ct}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((tt,jt,bt)=>{tt.getProvider("auth-internal").initialize()}))),(0,qt.y)(new Dt.f("auth-internal",(tt=>(tt=>new CK(tt))(sj(tt.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,qt.Q)(aK,QK,function(tt){switch(tt){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(TK)),(0,qt.Q)(aK,QK,"esm2017")}};Object.freeze(modules);for(const tt in modules)Object.freeze(modules[tt]);