/*! For license information please see 75ii39.306.23375c84.chunk.js.LICENSE.txt */
export const id = 306;
export const ids = [306];
export const modules = {
    42511: (JJ, ZJ, cJ) => {
        cJ.r(ZJ), cJ.d(ZJ, {
          ActionCodeOperation: () => SJ,
          ActionCodeURL: () => UZ,
          AuthCredential: () => uZ,
          AuthErrorCodes: () => pJ,
          EmailAuthCredential: () => BZ,
          EmailAuthProvider: () => oZ,
          FacebookAuthProvider: () => ec,
          FactorId: () => xJ,
          GithubAuthProvider: () => nc,
          GoogleAuthProvider: () => sc,
          OAuthCredential: () => mZ,
          OAuthProvider: () => cc,
          OperationType: () => hJ,
          PhoneAuthCredential: () => XZ,
          PhoneAuthProvider: () => cs,
          PhoneMultiFactorGenerator: () => cn,
          ProviderId: () => FJ,
          RecaptchaVerifier: () => me,
          SAMLAuthProvider: () => Pc,
          SignInMethod: () => iJ,
          TotpMultiFactorGenerator: () => en,
          TotpSecret: () => nn,
          TwitterAuthProvider: () => xc,
          applyActionCode: () => Vc,
          beforeAuthStateChanged: () => se,
          browserLocalPersistence: () => je,
          browserPopupRedirectResolver: () => os,
          browserSessionPersistence: () => we,
          checkActionCode: () => Gc,
          confirmPasswordReset: () => Qc,
          connectAuthEmulator: () => dZ,
          createUserWithEmailAndPassword: () => dc,
          debugErrorMap: () => CJ,
          deleteUser: () => Fe,
          fetchSignInMethodsForEmail: () => Kc,
          getAdditionalUserInfo: () => Je,
          getAuth: () => Cn,
          getIdToken: () => BJ,
          getIdTokenResult: () => rJ,
          getMultiFactorResolver: () => Se,
          getRedirectResult: () => Es,
          inMemoryPersistence: () => PZ,
          indexedDBLocalPersistence: () => Ye,
          initializeAuth: () => kZ,
          initializeRecaptchaConfig: () => ce,
          isSignInWithEmailLink: () => uc,
          linkWithCredential: () => Lc,
          linkWithPhoneNumber: () => Ue,
          linkWithPopup: () => Ss,
          linkWithRedirect: () => bs,
          multiFactor: () => te,
          onAuthStateChanged: () => ne,
          onIdTokenChanged: () => ee,
          parseActionCodeURL: () => TZ,
          prodErrorMap: () => tJ,
          reauthenticateWithCredential: () => Ac,
          reauthenticateWithPhoneNumber: () => Te,
          reauthenticateWithPopup: () => hs,
          reauthenticateWithRedirect: () => As,
          reload: () => JZ,
          sendEmailVerification: () => lc,
          sendPasswordResetEmail: () => zc,
          sendSignInLinkToEmail: () => Yc,
          setPersistence: () => Ze,
          signInAnonymously: () => Sc,
          signInWithCredential: () => wc,
          signInWithCustomToken: () => bc,
          signInWithEmailAndPassword: () => Mc,
          signInWithEmailLink: () => Oc,
          signInWithPhoneNumber: () => Xe,
          signInWithPopup: () => is,
          signInWithRedirect: () => Ls,
          signOut: () => xe,
          unlink: () => gc,
          updateCurrentUser: () => Pe,
          updateEmail: () => Dc,
          updatePassword: () => Bc,
          updatePhoneNumber: () => Zs,
          updateProfile: () => yc,
          useDeviceLanguage: () => We,
          verifyBeforeUpdateEmail: () => Nc,
          verifyPasswordResetCode: () => kc
        });
        var eJ = cJ(42493),
          sJ = cJ(42483);

        function nJ(JJ, ZJ) {
          var cJ = {};
          for (var eJ in JJ) Object.prototype.hasOwnProperty.call(JJ, eJ) && ZJ.indexOf(eJ) < 0 && (cJ[eJ] = JJ[eJ]);
          if (null != JJ && "function" === typeof Object.getOwnPropertySymbols) {
            var sJ = 0;
            for (eJ = Object.getOwnPropertySymbols(JJ); sJ < eJ.length; sJ++) ZJ.indexOf(eJ[sJ]) < 0 && Object.prototype.propertyIsEnumerable.call(JJ, eJ[sJ]) && (cJ[eJ[sJ]] = JJ[eJ[sJ]])
          }
          return cJ
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var WJ = cJ(42502),
          PJ = cJ(42486);
        const xJ = {
            PHONE: "phone",
            TOTP: "totp"
          },
          FJ = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          iJ = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          hJ = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          SJ = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function RJ() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const CJ = function() {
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
          tJ = RJ,
          gJ = new eJ.h("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          pJ = {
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
          qJ = new WJ.d("@firebase/auth");

        function jJ(JJ) {
          if (qJ.logLevel <= WJ.b.ERROR) {
            for (var ZJ = arguments.length, cJ = new Array(ZJ > 1 ? ZJ - 1 : 0), eJ = 1; eJ < ZJ; eJ++) cJ[eJ - 1] = arguments[eJ];
            qJ.error(`Auth (${sJ.h}): ${JJ}`, ...cJ)
          }
        }

        function IJ(JJ) {
          for (var ZJ = arguments.length, cJ = new Array(ZJ > 1 ? ZJ - 1 : 0), eJ = 1; eJ < ZJ; eJ++) cJ[eJ - 1] = arguments[eJ];
          throw bJ(JJ, ...cJ)
        }

        function wJ(JJ) {
          for (var ZJ = arguments.length, cJ = new Array(ZJ > 1 ? ZJ - 1 : 0), eJ = 1; eJ < ZJ; eJ++) cJ[eJ - 1] = arguments[eJ];
          return bJ(JJ, ...cJ)
        }

        function LJ(JJ, ZJ, cJ) {
          const sJ = Object.assign(Object.assign({}, tJ()), {
            [ZJ]: cJ
          });
          return new eJ.h("auth", "Firebase", sJ).create(ZJ, {
            appName: JJ.name
          })
        }

        function AJ(JJ, ZJ, cJ) {
          if (!(ZJ instanceof cJ)) throw cJ.name !== ZJ.constructor.name && IJ(JJ, "argument-error"), LJ(JJ, "argument-error", `Type of ${ZJ.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function bJ(JJ) {
          for (var ZJ = arguments.length, cJ = new Array(ZJ > 1 ? ZJ - 1 : 0), eJ = 1; eJ < ZJ; eJ++) cJ[eJ - 1] = arguments[eJ];
          if ("string" !== typeof JJ) {
            const ZJ = cJ[0],
              eJ = [...cJ.slice(1)];
            return eJ[0] && (eJ[0].appName = JJ.name), JJ._errorFactory.create(ZJ, ...eJ)
          }
          return gJ.create(JJ, ...cJ)
        }

        function EJ(JJ, ZJ) {
          if (!JJ) {
            for (var cJ = arguments.length, eJ = new Array(cJ > 2 ? cJ - 2 : 0), sJ = 2; sJ < cJ; sJ++) eJ[sJ - 2] = arguments[sJ];
            throw bJ(ZJ, ...eJ)
          }
        }

        function HJ(JJ) {
          const ZJ = "INTERNAL ASSERTION FAILED: " + JJ;
          throw jJ(ZJ), new Error(ZJ)
        }

        function aJ(JJ, ZJ) {
          JJ || HJ(ZJ)
        }

        function vJ() {
          var JJ;
          return "undefined" !== typeof self && (null === (JJ = self.location) || void 0 === JJ ? void 0 : JJ.href) || ""
        }

        function zJ() {
          return "http:" === QJ() || "https:" === QJ()
        }

        function QJ() {
          var JJ;
          return "undefined" !== typeof self && (null === (JJ = self.location) || void 0 === JJ ? void 0 : JJ.protocol) || null
        }
        class VJ {
          constructor(JJ, ZJ) {
            this.shortDelay = JJ, this.longDelay = ZJ, aJ(ZJ > JJ, "Short delay should be less than long delay!"), this.isMobile = (0, eJ.bb)() || (0, eJ.cb)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (zJ() || (0, eJ.Q)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function GJ(JJ, ZJ) {
          aJ(JJ.emulator, "Emulator should always be set here");
          const {
            url: cJ
          } = JJ.emulator;
          return ZJ ? `${cJ}${ZJ.startsWith("/")?ZJ.slice(1):ZJ}` : cJ
        }
        class kJ {
          static initialize(JJ, ZJ, cJ) {
            this.fetchImpl = JJ, ZJ && (this.headersImpl = ZJ), cJ && (this.responseImpl = cJ)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void HJ("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void HJ("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void HJ("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const dJ = {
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
          MJ = new VJ(3e4, 6e4);

        function YJ(JJ, ZJ) {
          return JJ.tenantId && !ZJ.tenantId ? Object.assign(Object.assign({}, ZJ), {
            tenantId: JJ.tenantId
          }) : ZJ
        }
        async function uJ(JJ, ZJ, cJ, sJ) {
          return OJ(JJ, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let nJ = {},
              WJ = {};
            sJ && ("GET" === ZJ ? WJ = sJ : nJ = {
              body: JSON.stringify(sJ)
            });
            const PJ = (0, eJ.jb)(Object.assign({
                key: JJ.config.apiKey
              }, WJ)).slice(1),
              xJ = await JJ._getAdditionalHeaders();
            return xJ["Content-Type"] = "application/json", JJ.languageCode && (xJ["X-Firebase-Locale"] = JJ.languageCode), kJ.fetch()(lJ(JJ, JJ.config.apiHost, cJ, PJ), Object.assign({
              method: ZJ,
              headers: xJ,
              referrerPolicy: "no-referrer"
            }, nJ))
          }))
        }
        async function OJ(JJ, ZJ, cJ) {
          JJ._canInitEmulator = !1;
          const sJ = Object.assign(Object.assign({}, dJ), ZJ);
          try {
            const ZJ = new NJ(JJ),
              eJ = await Promise.race([cJ(), ZJ.promise]);
            ZJ.clearNetworkTimeout();
            const nJ = await eJ.json();
            if ("needConfirmation" in nJ) throw yJ(JJ, "account-exists-with-different-credential", nJ);
            if (eJ.ok && !("errorMessage" in nJ)) return nJ;
            {
              const ZJ = eJ.ok ? nJ.errorMessage : nJ.error.message,
                [cJ, WJ] = ZJ.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === cJ) throw yJ(JJ, "credential-already-in-use", nJ);
              if ("EMAIL_EXISTS" === cJ) throw yJ(JJ, "email-already-in-use", nJ);
              if ("USER_DISABLED" === cJ) throw yJ(JJ, "user-disabled", nJ);
              const PJ = sJ[cJ] || cJ.toLowerCase().replace(/[_\s]+/g, "-");
              if (WJ) throw LJ(JJ, PJ, WJ);
              IJ(JJ, PJ)
            }
          } catch (nJ) {
            if (nJ instanceof eJ.i) throw nJ;
            IJ(JJ, "network-request-failed", {
              message: String(nJ)
            })
          }
        }
        async function KJ(JJ, ZJ, cJ, eJ) {
          let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const nJ = await uJ(JJ, ZJ, cJ, eJ, sJ);
          return "mfaPendingCredential" in nJ && IJ(JJ, "multi-factor-auth-required", {
            _serverResponse: nJ
          }), nJ
        }

        function lJ(JJ, ZJ, cJ, eJ) {
          const sJ = `${ZJ}${cJ}?${eJ}`;
          return JJ.config.emulator ? GJ(JJ.config, sJ) : `${JJ.config.apiScheme}://${sJ}`
        }
        class NJ {
          constructor(JJ) {
            this.auth = JJ, this.timer = null, this.promise = new Promise(((JJ, ZJ) => {
              this.timer = setTimeout((() => ZJ(wJ(this.auth, "network-request-failed"))), MJ.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function yJ(JJ, ZJ, cJ) {
          const eJ = {
            appName: JJ.name
          };
          cJ.email && (eJ.email = cJ.email), cJ.phoneNumber && (eJ.phoneNumber = cJ.phoneNumber);
          const sJ = wJ(JJ, ZJ, eJ);
          return sJ.customData._tokenResponse = cJ, sJ
        }

        function DJ(JJ) {
          if (JJ) try {
            const ZJ = new Date(Number(JJ));
            if (!isNaN(ZJ.getTime())) return ZJ.toUTCString()
          } catch (ZJ) {}
        }

        function BJ(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, eJ.K)(JJ).getIdToken(ZJ)
        }
        async function rJ(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const cJ = (0, eJ.K)(JJ),
            sJ = await cJ.getIdToken(ZJ),
            nJ = fJ(sJ);
          EJ(nJ && nJ.exp && nJ.auth_time && nJ.iat, cJ.auth, "internal-error");
          const WJ = "object" === typeof nJ.firebase ? nJ.firebase : void 0,
            PJ = null === WJ || void 0 === WJ ? void 0 : WJ.sign_in_provider;
          return {
            claims: nJ,
            token: sJ,
            authTime: DJ(mJ(nJ.auth_time)),
            issuedAtTime: DJ(mJ(nJ.iat)),
            expirationTime: DJ(mJ(nJ.exp)),
            signInProvider: PJ || null,
            signInSecondFactor: (null === WJ || void 0 === WJ ? void 0 : WJ.sign_in_second_factor) || null
          }
        }

        function mJ(JJ) {
          return 1e3 * Number(JJ)
        }

        function fJ(JJ) {
          const [ZJ, cJ, sJ] = JJ.split(".");
          if (void 0 === ZJ || void 0 === cJ || void 0 === sJ) return jJ("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const JJ = (0, eJ.p)(cJ);
            return JJ ? JSON.parse(JJ) : (jJ("Failed to decode base64 JWT payload"), null)
          } catch (nJ) {
            return jJ("Caught error parsing JWT payload as JSON", null === nJ || void 0 === nJ ? void 0 : nJ.toString()), null
          }
        }
        async function XJ(JJ, ZJ) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return ZJ;
          try {
            return await ZJ
          } catch (cJ) {
            throw cJ instanceof eJ.i && function(JJ) {
              let {
                code: ZJ
              } = JJ;
              return "auth/user-disabled" === ZJ || "auth/user-token-expired" === ZJ
            }(cJ) && JJ.auth.currentUser === JJ && await JJ.auth.signOut(), cJ
          }
        }
        class UJ {
          constructor(JJ) {
            this.user = JJ, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(JJ) {
            var ZJ;
            if (JJ) {
              const JJ = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), JJ
            } {
              this.errorBackoff = 3e4;
              const JJ = (null !== (ZJ = this.user.stsTokenManager.expirationTime) && void 0 !== ZJ ? ZJ : 0) - Date.now() - 3e5;
              return Math.max(0, JJ)
            }
          }
          schedule() {
            let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const ZJ = this.getInterval(JJ);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), ZJ)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (JJ) {
              return void("auth/network-request-failed" === (null === JJ || void 0 === JJ ? void 0 : JJ.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class TJ {
          constructor(JJ, ZJ) {
            this.createdAt = JJ, this.lastLoginAt = ZJ, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = DJ(this.lastLoginAt), this.creationTime = DJ(this.createdAt)
          }
          _copy(JJ) {
            this.createdAt = JJ.createdAt, this.lastLoginAt = JJ.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function oJ(JJ) {
          var ZJ;
          const cJ = JJ.auth,
            eJ = await JJ.getIdToken(),
            sJ = await XJ(JJ, async function(JJ, ZJ) {
              return uJ(JJ, "POST", "/v1/accounts:lookup", ZJ)
            }(cJ, {
              idToken: eJ
            }));
          EJ(null === sJ || void 0 === sJ ? void 0 : sJ.users.length, cJ, "internal-error");
          const WJ = sJ.users[0];
          JJ._notifyReloadListener(WJ);
          const PJ = (null === (ZJ = WJ.providerUserInfo) || void 0 === ZJ ? void 0 : ZJ.length) ? WJ.providerUserInfo.map((JJ => {
            var {
              providerId: ZJ
            } = JJ, cJ = nJ(JJ, ["providerId"]);
            return {
              providerId: ZJ,
              uid: cJ.rawId || "",
              displayName: cJ.displayName || null,
              email: cJ.email || null,
              phoneNumber: cJ.phoneNumber || null,
              photoURL: cJ.photoUrl || null
            }
          })) : [];
          const xJ = (FJ = JJ.providerData, iJ = PJ, [...FJ.filter((JJ => !iJ.some((ZJ => ZJ.providerId === JJ.providerId)))), ...iJ]);
          var FJ, iJ;
          const hJ = JJ.isAnonymous,
            SJ = !(JJ.email && WJ.passwordHash) && !(null === xJ || void 0 === xJ ? void 0 : xJ.length),
            RJ = !!hJ && SJ,
            CJ = {
              uid: WJ.localId,
              displayName: WJ.displayName || null,
              photoURL: WJ.photoUrl || null,
              email: WJ.email || null,
              emailVerified: WJ.emailVerified || !1,
              phoneNumber: WJ.phoneNumber || null,
              tenantId: WJ.tenantId || null,
              providerData: xJ,
              metadata: new TJ(WJ.createdAt, WJ.lastLoginAt),
              isAnonymous: RJ
            };
          Object.assign(JJ, CJ)
        }
        async function JZ(JJ) {
          const ZJ = (0, eJ.K)(JJ);
          await oJ(ZJ), await ZJ.auth._persistUserIfCurrent(ZJ), ZJ.auth._notifyListenersIfCurrent(ZJ)
        }
        class ZZ {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(JJ) {
            EJ(JJ.idToken, "internal-error"), EJ("undefined" !== typeof JJ.idToken, "internal-error"), EJ("undefined" !== typeof JJ.refreshToken, "internal-error");
            const ZJ = "expiresIn" in JJ && "undefined" !== typeof JJ.expiresIn ? Number(JJ.expiresIn) : function(JJ) {
              const ZJ = fJ(JJ);
              return EJ(ZJ, "internal-error"), EJ("undefined" !== typeof ZJ.exp, "internal-error"), EJ("undefined" !== typeof ZJ.iat, "internal-error"), Number(ZJ.exp) - Number(ZJ.iat)
            }(JJ.idToken);
            this.updateTokensAndExpiration(JJ.idToken, JJ.refreshToken, ZJ)
          }
          async getToken(JJ) {
            let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return EJ(!this.accessToken || this.refreshToken, JJ, "user-token-expired"), ZJ || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(JJ, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(JJ, ZJ) {
            const {
              accessToken: cJ,
              refreshToken: sJ,
              expiresIn: nJ
            } = await async function(JJ, ZJ) {
              const cJ = await OJ(JJ, {}, (async () => {
                const cJ = (0, eJ.jb)({
                    grant_type: "refresh_token",
                    refresh_token: ZJ
                  }).slice(1),
                  {
                    tokenApiHost: sJ,
                    apiKey: nJ
                  } = JJ.config,
                  WJ = lJ(JJ, sJ, "/v1/token", `key=${nJ}`),
                  PJ = await JJ._getAdditionalHeaders();
                return PJ["Content-Type"] = "application/x-www-form-urlencoded", kJ.fetch()(WJ, {
                  method: "POST",
                  headers: PJ,
                  body: cJ
                })
              }));
              return {
                accessToken: cJ.access_token,
                expiresIn: cJ.expires_in,
                refreshToken: cJ.refresh_token
              }
            }(JJ, ZJ);
            this.updateTokensAndExpiration(cJ, sJ, Number(nJ))
          }
          updateTokensAndExpiration(JJ, ZJ, cJ) {
            this.refreshToken = ZJ || null, this.accessToken = JJ || null, this.expirationTime = Date.now() + 1e3 * cJ
          }
          static fromJSON(JJ, ZJ) {
            const {
              refreshToken: cJ,
              accessToken: eJ,
              expirationTime: sJ
            } = ZJ, nJ = new ZZ;
            return cJ && (EJ("string" === typeof cJ, "internal-error", {
              appName: JJ
            }), nJ.refreshToken = cJ), eJ && (EJ("string" === typeof eJ, "internal-error", {
              appName: JJ
            }), nJ.accessToken = eJ), sJ && (EJ("number" === typeof sJ, "internal-error", {
              appName: JJ
            }), nJ.expirationTime = sJ), nJ
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(JJ) {
            this.accessToken = JJ.accessToken, this.refreshToken = JJ.refreshToken, this.expirationTime = JJ.expirationTime
          }
          _clone() {
            return Object.assign(new ZZ, this.toJSON())
          }
          _performRefresh() {
            return HJ("not implemented")
          }
        }

        function cZ(JJ, ZJ) {
          EJ("string" === typeof JJ || "undefined" === typeof JJ, "internal-error", {
            appName: ZJ
          })
        }
        class eZ {
          constructor(JJ) {
            var {
              uid: ZJ,
              auth: cJ,
              stsTokenManager: eJ
            } = JJ, sJ = nJ(JJ, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new UJ(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = ZJ, this.auth = cJ, this.stsTokenManager = eJ, this.accessToken = eJ.accessToken, this.displayName = sJ.displayName || null, this.email = sJ.email || null, this.emailVerified = sJ.emailVerified || !1, this.phoneNumber = sJ.phoneNumber || null, this.photoURL = sJ.photoURL || null, this.isAnonymous = sJ.isAnonymous || !1, this.tenantId = sJ.tenantId || null, this.providerData = sJ.providerData ? [...sJ.providerData] : [], this.metadata = new TJ(sJ.createdAt || void 0, sJ.lastLoginAt || void 0)
          }
          async getIdToken(JJ) {
            const ZJ = await XJ(this, this.stsTokenManager.getToken(this.auth, JJ));
            return EJ(ZJ, this.auth, "internal-error"), this.accessToken !== ZJ && (this.accessToken = ZJ, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), ZJ
          }
          getIdTokenResult(JJ) {
            return rJ(this, JJ)
          }
          reload() {
            return JZ(this)
          }
          _assign(JJ) {
            this !== JJ && (EJ(this.uid === JJ.uid, this.auth, "internal-error"), this.displayName = JJ.displayName, this.photoURL = JJ.photoURL, this.email = JJ.email, this.emailVerified = JJ.emailVerified, this.phoneNumber = JJ.phoneNumber, this.isAnonymous = JJ.isAnonymous, this.tenantId = JJ.tenantId, this.providerData = JJ.providerData.map((JJ => Object.assign({}, JJ))), this.metadata._copy(JJ.metadata), this.stsTokenManager._assign(JJ.stsTokenManager))
          }
          _clone(JJ) {
            const ZJ = new eZ(Object.assign(Object.assign({}, this), {
              auth: JJ,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return ZJ.metadata._copy(this.metadata), ZJ
          }
          _onReload(JJ) {
            EJ(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = JJ, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(JJ) {
            this.reloadListener ? this.reloadListener(JJ) : this.reloadUserInfo = JJ
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(JJ) {
            let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              cJ = !1;
            JJ.idToken && JJ.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(JJ), cJ = !0), ZJ && await oJ(this), await this.auth._persistUserIfCurrent(this), cJ && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const JJ = await this.getIdToken();
            return await XJ(this, async function(JJ, ZJ) {
              return uJ(JJ, "POST", "/v1/accounts:delete", ZJ)
            }(this.auth, {
              idToken: JJ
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
              providerData: this.providerData.map((JJ => Object.assign({}, JJ))),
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
          static _fromJSON(JJ, ZJ) {
            var cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ;
            const iJ = null !== (cJ = ZJ.displayName) && void 0 !== cJ ? cJ : void 0,
              hJ = null !== (eJ = ZJ.email) && void 0 !== eJ ? eJ : void 0,
              SJ = null !== (sJ = ZJ.phoneNumber) && void 0 !== sJ ? sJ : void 0,
              RJ = null !== (nJ = ZJ.photoURL) && void 0 !== nJ ? nJ : void 0,
              CJ = null !== (WJ = ZJ.tenantId) && void 0 !== WJ ? WJ : void 0,
              tJ = null !== (PJ = ZJ._redirectEventId) && void 0 !== PJ ? PJ : void 0,
              gJ = null !== (xJ = ZJ.createdAt) && void 0 !== xJ ? xJ : void 0,
              pJ = null !== (FJ = ZJ.lastLoginAt) && void 0 !== FJ ? FJ : void 0,
              {
                uid: qJ,
                emailVerified: jJ,
                isAnonymous: IJ,
                providerData: wJ,
                stsTokenManager: LJ
              } = ZJ;
            EJ(qJ && LJ, JJ, "internal-error");
            const AJ = ZZ.fromJSON(this.name, LJ);
            EJ("string" === typeof qJ, JJ, "internal-error"), cZ(iJ, JJ.name), cZ(hJ, JJ.name), EJ("boolean" === typeof jJ, JJ, "internal-error"), EJ("boolean" === typeof IJ, JJ, "internal-error"), cZ(SJ, JJ.name), cZ(RJ, JJ.name), cZ(CJ, JJ.name), cZ(tJ, JJ.name), cZ(gJ, JJ.name), cZ(pJ, JJ.name);
            const bJ = new eZ({
              uid: qJ,
              auth: JJ,
              email: hJ,
              emailVerified: jJ,
              displayName: iJ,
              isAnonymous: IJ,
              photoURL: RJ,
              phoneNumber: SJ,
              tenantId: CJ,
              stsTokenManager: AJ,
              createdAt: gJ,
              lastLoginAt: pJ
            });
            return wJ && Array.isArray(wJ) && (bJ.providerData = wJ.map((JJ => Object.assign({}, JJ)))), tJ && (bJ._redirectEventId = tJ), bJ
          }
          static async _fromIdTokenResponse(JJ, ZJ) {
            let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const eJ = new ZZ;
            eJ.updateFromServerResponse(ZJ);
            const sJ = new eZ({
              uid: ZJ.localId,
              auth: JJ,
              stsTokenManager: eJ,
              isAnonymous: cJ
            });
            return await oJ(sJ), sJ
          }
        }
        const sZ = new Map;

        function nZ(JJ) {
          aJ(JJ instanceof Function, "Expected a class definition");
          let ZJ = sZ.get(JJ);
          return ZJ ? (aJ(ZJ instanceof JJ, "Instance stored in cache mismatched with class"), ZJ) : (ZJ = new JJ, sZ.set(JJ, ZJ), ZJ)
        }
        class WZ {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(JJ, ZJ) {
            this.storage[JJ] = ZJ
          }
          async _get(JJ) {
            const ZJ = this.storage[JJ];
            return void 0 === ZJ ? null : ZJ
          }
          async _remove(JJ) {
            delete this.storage[JJ]
          }
          _addListener(JJ, ZJ) {}
          _removeListener(JJ, ZJ) {}
        }
        WZ.type = "NONE";
        const PZ = WZ;

        function xZ(JJ, ZJ, cJ) {
          return `firebase:${JJ}:${ZJ}:${cJ}`
        }
        class FZ {
          constructor(JJ, ZJ, cJ) {
            this.persistence = JJ, this.auth = ZJ, this.userKey = cJ;
            const {
              config: eJ,
              name: sJ
            } = this.auth;
            this.fullUserKey = xZ(this.userKey, eJ.apiKey, sJ), this.fullPersistenceKey = xZ("persistence", eJ.apiKey, sJ), this.boundEventHandler = ZJ._onStorageEvent.bind(ZJ), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(JJ) {
            return this.persistence._set(this.fullUserKey, JJ.toJSON())
          }
          async getCurrentUser() {
            const JJ = await this.persistence._get(this.fullUserKey);
            return JJ ? eZ._fromJSON(this.auth, JJ) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(JJ) {
            if (this.persistence === JJ) return;
            const ZJ = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = JJ, ZJ ? this.setCurrentUser(ZJ) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(JJ, ZJ) {
            let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!ZJ.length) return new FZ(nZ(PZ), JJ, cJ);
            const eJ = (await Promise.all(ZJ.map((async JJ => {
              if (await JJ._isAvailable()) return JJ
            })))).filter((JJ => JJ));
            let sJ = eJ[0] || nZ(PZ);
            const nJ = xZ(cJ, JJ.config.apiKey, JJ.name);
            let WJ = null;
            for (const FJ of ZJ) try {
              const ZJ = await FJ._get(nJ);
              if (ZJ) {
                const cJ = eZ._fromJSON(JJ, ZJ);
                FJ !== sJ && (WJ = cJ), sJ = FJ;
                break
              }
            } catch (xJ) {}
            const PJ = eJ.filter((JJ => JJ._shouldAllowMigration));
            return sJ._shouldAllowMigration && PJ.length ? (sJ = PJ[0], WJ && await sJ._set(nJ, WJ.toJSON()), await Promise.all(ZJ.map((async JJ => {
              if (JJ !== sJ) try {
                await JJ._remove(nJ)
              } catch (xJ) {}
            }))), new FZ(sJ, JJ, cJ)) : new FZ(sJ, JJ, cJ)
          }
        }

        function iZ(JJ) {
          const ZJ = JJ.toLowerCase();
          if (ZJ.includes("opera/") || ZJ.includes("opr/") || ZJ.includes("opios/")) return "Opera";
          if (CZ(ZJ)) return "IEMobile";
          if (ZJ.includes("msie") || ZJ.includes("trident/")) return "IE";
          if (ZJ.includes("edge/")) return "Edge";
          if (hZ(ZJ)) return "Firefox";
          if (ZJ.includes("silk/")) return "Silk";
          if (gZ(ZJ)) return "Blackberry";
          if (pZ(ZJ)) return "Webos";
          if (SZ(ZJ)) return "Safari";
          if ((ZJ.includes("chrome/") || RZ(ZJ)) && !ZJ.includes("edge/")) return "Chrome";
          if (tZ(ZJ)) return "Android";
          {
            const ZJ = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              cJ = JJ.match(ZJ);
            if (2 === (null === cJ || void 0 === cJ ? void 0 : cJ.length)) return cJ[1]
          }
          return "Other"
        }

        function hZ() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, eJ.M)();
          return /firefox\//i.test(JJ)
        }

        function SZ() {
          const JJ = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, eJ.M)()).toLowerCase();
          return JJ.includes("safari/") && !JJ.includes("chrome/") && !JJ.includes("crios/") && !JJ.includes("android")
        }

        function RZ() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, eJ.M)();
          return /crios\//i.test(JJ)
        }

        function CZ() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, eJ.M)();
          return /iemobile/i.test(JJ)
        }

        function tZ() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, eJ.M)();
          return /android/i.test(JJ)
        }

        function gZ() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, eJ.M)();
          return /blackberry/i.test(JJ)
        }

        function pZ() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, eJ.M)();
          return /webos/i.test(JJ)
        }

        function qZ() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, eJ.M)();
          return /iphone|ipad|ipod/i.test(JJ) || /macintosh/i.test(JJ) && /mobile/i.test(JJ)
        }

        function jZ() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, eJ.M)();
          return qZ(JJ) || tZ(JJ) || pZ(JJ) || gZ(JJ) || /windows phone/i.test(JJ) || CZ(JJ)
        }

        function IZ(JJ) {
          let ZJ, cJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (JJ) {
            case "Browser":
              ZJ = iZ((0, eJ.M)());
              break;
            case "Worker":
              ZJ = `${iZ((0,eJ.M)())}-${JJ}`;
              break;
            default:
              ZJ = JJ
          }
          const nJ = cJ.length ? cJ.join(",") : "FirebaseCore-web";
          return `${ZJ}/JsCore/${sJ.h}/${nJ}`
        }
        async function wZ(JJ, ZJ) {
          return uJ(JJ, "GET", "/v2/recaptchaConfig", YJ(JJ, ZJ))
        }

        function LZ(JJ) {
          return void 0 !== JJ && void 0 !== JJ.getResponse
        }

        function AZ(JJ) {
          return void 0 !== JJ && void 0 !== JJ.enterprise
        }
        class bZ {
          constructor(JJ) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === JJ.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = JJ.recaptchaKey.split("/")[3], this.emailPasswordEnabled = JJ.recaptchaEnforcementState.some((JJ => "EMAIL_PASSWORD_PROVIDER" === JJ.provider && "OFF" !== JJ.enforcementState))
          }
        }

        function EZ(JJ) {
          return new Promise(((ZJ, cJ) => {
            const eJ = document.createElement("script");
            eJ.setAttribute("src", JJ), eJ.onload = ZJ, eJ.onerror = JJ => {
                const ZJ = wJ("internal-error");
                ZJ.customData = JJ, cJ(ZJ)
              }, eJ.type = "text/javascript", eJ.charset = "UTF-8",
              function() {
                var JJ, ZJ;
                return null !== (ZJ = null === (JJ = document.getElementsByTagName("head")) || void 0 === JJ ? void 0 : JJ[0]) && void 0 !== ZJ ? ZJ : document
              }().appendChild(eJ)
          }))
        }

        function HZ(JJ) {
          return `__${JJ}${Math.floor(1e6*Math.random())}`
        }
        class aZ {
          constructor(JJ) {
            this.type = "recaptcha-enterprise", this.auth = VZ(JJ)
          }
          async verify() {
            let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function cJ(ZJ, cJ, eJ) {
              const sJ = window.grecaptcha;
              AZ(sJ) ? sJ.enterprise.ready((() => {
                sJ.enterprise.execute(ZJ, {
                  action: JJ
                }).then((JJ => {
                  cJ(JJ)
                })).catch((() => {
                  cJ("NO_RECAPTCHA")
                }))
              })) : eJ(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((JJ, eJ) => {
              (async function(JJ) {
                if (!ZJ) {
                  if (null == JJ.tenantId && null != JJ._agentRecaptchaConfig) return JJ._agentRecaptchaConfig.siteKey;
                  if (null != JJ.tenantId && void 0 !== JJ._tenantRecaptchaConfigs[JJ.tenantId]) return JJ._tenantRecaptchaConfigs[JJ.tenantId].siteKey
                }
                return new Promise((async (ZJ, cJ) => {
                  wZ(JJ, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((eJ => {
                    if (void 0 !== eJ.recaptchaKey) {
                      const cJ = new bZ(eJ);
                      return null == JJ.tenantId ? JJ._agentRecaptchaConfig = cJ : JJ._tenantRecaptchaConfigs[JJ.tenantId] = cJ, ZJ(cJ.siteKey)
                    }
                    cJ(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((JJ => {
                    cJ(JJ)
                  }))
                }))
              })(this.auth).then((sJ => {
                if (!ZJ && AZ(window.grecaptcha)) cJ(sJ, JJ, eJ);
                else {
                  if ("undefined" === typeof window) return void eJ(new Error("RecaptchaVerifier is only supported in browser"));
                  EZ("https://www.google.com/recaptcha/enterprise.js?render=" + sJ).then((() => {
                    cJ(sJ, JJ, eJ)
                  })).catch((JJ => {
                    eJ(JJ)
                  }))
                }
              })).catch((JJ => {
                eJ(JJ)
              }))
            }))
          }
        }
        async function vZ(JJ, ZJ, cJ) {
          let eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const sJ = new aZ(JJ);
          let nJ;
          try {
            nJ = await sJ.verify(cJ)
          } catch (PJ) {
            nJ = await sJ.verify(cJ, !0)
          }
          const WJ = Object.assign({}, ZJ);
          return eJ ? Object.assign(WJ, {
            captchaResp: nJ
          }) : Object.assign(WJ, {
            captchaResponse: nJ
          }), Object.assign(WJ, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(WJ, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), WJ
        }
        class zZ {
          constructor(JJ) {
            this.auth = JJ, this.queue = []
          }
          pushCallback(JJ, ZJ) {
            const cJ = ZJ => new Promise(((cJ, eJ) => {
              try {
                cJ(JJ(ZJ))
              } catch (sJ) {
                eJ(sJ)
              }
            }));
            cJ.onAbort = ZJ, this.queue.push(cJ);
            const eJ = this.queue.length - 1;
            return () => {
              this.queue[eJ] = () => Promise.resolve()
            }
          }
          async runMiddleware(JJ) {
            if (this.auth.currentUser === JJ) return;
            const ZJ = [];
            try {
              for (const cJ of this.queue) await cJ(JJ), cJ.onAbort && ZJ.push(cJ.onAbort)
            } catch (cJ) {
              ZJ.reverse();
              for (const JJ of ZJ) try {
                JJ()
              } catch (eJ) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === cJ || void 0 === cJ ? void 0 : cJ.message
              })
            }
          }
        }
        class QZ {
          constructor(JJ, ZJ, cJ, eJ) {
            this.app = JJ, this.heartbeatServiceProvider = ZJ, this.appCheckServiceProvider = cJ, this.config = eJ, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new GZ(this), this.idTokenSubscription = new GZ(this), this.beforeStateQueue = new zZ(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = gJ, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = JJ.name, this.clientVersion = eJ.sdkClientVersion
          }
          _initializeWithPersistence(JJ, ZJ) {
            return ZJ && (this._popupRedirectResolver = nZ(ZJ)), this._initializationPromise = this.queue((async () => {
              var cJ, eJ;
              if (!this._deleted && (this.persistenceManager = await FZ.create(this, JJ), !this._deleted)) {
                if (null === (cJ = this._popupRedirectResolver) || void 0 === cJ ? void 0 : cJ._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (sJ) {}
                await this.initializeCurrentUser(ZJ), this.lastNotifiedUid = (null === (eJ = this.currentUser) || void 0 === eJ ? void 0 : eJ.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const JJ = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || JJ ? this.currentUser && JJ && this.currentUser.uid === JJ.uid ? (this._currentUser._assign(JJ), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(JJ, !0) : void 0
          }
          async initializeCurrentUser(JJ) {
            var ZJ;
            const cJ = await this.assertedPersistence.getCurrentUser();
            let eJ = cJ,
              sJ = !1;
            if (JJ && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const cJ = null === (ZJ = this.redirectUser) || void 0 === ZJ ? void 0 : ZJ._redirectEventId,
                nJ = null === eJ || void 0 === eJ ? void 0 : eJ._redirectEventId,
                WJ = await this.tryRedirectSignIn(JJ);
              cJ && cJ !== nJ || !(null === WJ || void 0 === WJ ? void 0 : WJ.user) || (eJ = WJ.user, sJ = !0)
            }
            if (!eJ) return this.directlySetCurrentUser(null);
            if (!eJ._redirectEventId) {
              if (sJ) try {
                await this.beforeStateQueue.runMiddleware(eJ)
              } catch (nJ) {
                eJ = cJ, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(nJ)))
              }
              return eJ ? this.reloadAndSetCurrentUserOrClear(eJ) : this.directlySetCurrentUser(null)
            }
            return EJ(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === eJ._redirectEventId ? this.directlySetCurrentUser(eJ) : this.reloadAndSetCurrentUserOrClear(eJ)
          }
          async tryRedirectSignIn(JJ) {
            let ZJ = null;
            try {
              ZJ = await this._popupRedirectResolver._completeRedirectFn(this, JJ, !0)
            } catch (cJ) {
              await this._setRedirectUser(null)
            }
            return ZJ
          }
          async reloadAndSetCurrentUserOrClear(JJ) {
            try {
              await oJ(JJ)
            } catch (ZJ) {
              if ("auth/network-request-failed" !== (null === ZJ || void 0 === ZJ ? void 0 : ZJ.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(JJ)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const JJ = navigator;
              return JJ.languages && JJ.languages[0] || JJ.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(JJ) {
            const ZJ = JJ ? (0, eJ.K)(JJ) : null;
            return ZJ && EJ(ZJ.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(ZJ && ZJ._clone(this))
          }
          async _updateCurrentUser(JJ) {
            let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return JJ && EJ(this.tenantId === JJ.tenantId, this, "tenant-id-mismatch"), ZJ || await this.beforeStateQueue.runMiddleware(JJ), this.queue((async () => {
              await this.directlySetCurrentUser(JJ), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(JJ) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(nZ(JJ))
            }))
          }
          async initializeRecaptchaConfig() {
            const JJ = await wZ(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              ZJ = new bZ(JJ);
            if (null == this.tenantId ? this._agentRecaptchaConfig = ZJ : this._tenantRecaptchaConfigs[this.tenantId] = ZJ, ZJ.emailPasswordEnabled) {
              new aZ(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(JJ) {
            this._errorFactory = new eJ.h("auth", "Firebase", JJ())
          }
          onAuthStateChanged(JJ, ZJ, cJ) {
            return this.registerStateListener(this.authStateSubscription, JJ, ZJ, cJ)
          }
          beforeAuthStateChanged(JJ, ZJ) {
            return this.beforeStateQueue.pushCallback(JJ, ZJ)
          }
          onIdTokenChanged(JJ, ZJ, cJ) {
            return this.registerStateListener(this.idTokenSubscription, JJ, ZJ, cJ)
          }
          toJSON() {
            var JJ;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (JJ = this._currentUser) || void 0 === JJ ? void 0 : JJ.toJSON()
            }
          }
          async _setRedirectUser(JJ, ZJ) {
            const cJ = await this.getOrInitRedirectPersistenceManager(ZJ);
            return null === JJ ? cJ.removeCurrentUser() : cJ.setCurrentUser(JJ)
          }
          async getOrInitRedirectPersistenceManager(JJ) {
            if (!this.redirectPersistenceManager) {
              const ZJ = JJ && nZ(JJ) || this._popupRedirectResolver;
              EJ(ZJ, this, "argument-error"), this.redirectPersistenceManager = await FZ.create(this, [nZ(ZJ._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(JJ) {
            var ZJ, cJ;
            return this._isInitialized && await this.queue((async () => {})), (null === (ZJ = this._currentUser) || void 0 === ZJ ? void 0 : ZJ._redirectEventId) === JJ ? this._currentUser : (null === (cJ = this.redirectUser) || void 0 === cJ ? void 0 : cJ._redirectEventId) === JJ ? this.redirectUser : null
          }
          async _persistUserIfCurrent(JJ) {
            if (JJ === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(JJ)))
          }
          _notifyListenersIfCurrent(JJ) {
            JJ === this.currentUser && this.notifyAuthListeners()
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
            var JJ, ZJ;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const cJ = null !== (ZJ = null === (JJ = this.currentUser) || void 0 === JJ ? void 0 : JJ.uid) && void 0 !== ZJ ? ZJ : null;
            this.lastNotifiedUid !== cJ && (this.lastNotifiedUid = cJ, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(JJ, ZJ, cJ, eJ) {
            if (this._deleted) return () => {};
            const sJ = "function" === typeof ZJ ? ZJ : ZJ.next.bind(ZJ),
              nJ = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return EJ(nJ, this, "internal-error"), nJ.then((() => sJ(this.currentUser))), "function" === typeof ZJ ? JJ.addObserver(ZJ, cJ, eJ) : JJ.addObserver(ZJ)
          }
          async directlySetCurrentUser(JJ) {
            this.currentUser && this.currentUser !== JJ && this._currentUser._stopProactiveRefresh(), JJ && this.isProactiveRefreshEnabled && JJ._startProactiveRefresh(), this.currentUser = JJ, JJ ? await this.assertedPersistence.setCurrentUser(JJ) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(JJ) {
            return this.operations = this.operations.then(JJ, JJ), this.operations
          }
          get assertedPersistence() {
            return EJ(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(JJ) {
            JJ && !this.frameworks.includes(JJ) && (this.frameworks.push(JJ), this.frameworks.sort(), this.clientVersion = IZ(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var JJ;
            const ZJ = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (ZJ["X-Firebase-gmpid"] = this.app.options.appId);
            const cJ = await (null === (JJ = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === JJ ? void 0 : JJ.getHeartbeatsHeader());
            cJ && (ZJ["X-Firebase-Client"] = cJ);
            const eJ = await this._getAppCheckToken();
            return eJ && (ZJ["X-Firebase-AppCheck"] = eJ), ZJ
          }
          async _getAppCheckToken() {
            var JJ;
            const ZJ = await (null === (JJ = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === JJ ? void 0 : JJ.getToken());
            return (null === ZJ || void 0 === ZJ ? void 0 : ZJ.error) && function(JJ) {
              if (qJ.logLevel <= WJ.b.WARN) {
                for (var ZJ = arguments.length, cJ = new Array(ZJ > 1 ? ZJ - 1 : 0), eJ = 1; eJ < ZJ; eJ++) cJ[eJ - 1] = arguments[eJ];
                qJ.warn(`Auth (${sJ.h}): ${JJ}`, ...cJ)
              }
            }(`Error while retrieving App Check token: ${ZJ.error}`), null === ZJ || void 0 === ZJ ? void 0 : ZJ.token
          }
        }

        function VZ(JJ) {
          return (0, eJ.K)(JJ)
        }
        class GZ {
          constructor(JJ) {
            this.auth = JJ, this.observer = null, this.addObserver = (0, eJ.w)((JJ => this.observer = JJ))
          }
          get next() {
            return EJ(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function kZ(JJ, ZJ) {
          const cJ = (0, sJ.z)(JJ, "auth");
          if (cJ.isInitialized()) {
            const JJ = cJ.getImmediate(),
              sJ = cJ.getOptions();
            if ((0, eJ.z)(sJ, null !== ZJ && void 0 !== ZJ ? ZJ : {})) return JJ;
            IJ(JJ, "already-initialized")
          }
          return cJ.initialize({
            options: ZJ
          })
        }

        function dZ(JJ, ZJ, cJ) {
          const eJ = VZ(JJ);
          EJ(eJ._canInitEmulator, eJ, "emulator-config-failed"), EJ(/^https?:\/\//.test(ZJ), eJ, "invalid-emulator-scheme");
          const sJ = !!(null === cJ || void 0 === cJ ? void 0 : cJ.disableWarnings),
            nJ = MZ(ZJ),
            {
              host: WJ,
              port: PJ
            } = function(JJ) {
              const ZJ = MZ(JJ),
                cJ = /(\/\/)?([^?#/]+)/.exec(JJ.substr(ZJ.length));
              if (!cJ) return {
                host: "",
                port: null
              };
              const eJ = cJ[2].split("@").pop() || "",
                sJ = /^(\[[^\]]+\])(:|$)/.exec(eJ);
              if (sJ) {
                const JJ = sJ[1];
                return {
                  host: JJ,
                  port: YZ(eJ.substr(JJ.length + 1))
                }
              } {
                const [JJ, ZJ] = eJ.split(":");
                return {
                  host: JJ,
                  port: YZ(ZJ)
                }
              }
            }(ZJ),
            xJ = null === PJ ? "" : `:${PJ}`;
          eJ.config.emulator = {
            url: `${nJ}//${WJ}${xJ}/`
          }, eJ.settings.appVerificationDisabledForTesting = !0, eJ.emulatorConfig = Object.freeze({
            host: WJ,
            port: PJ,
            protocol: nJ.replace(":", ""),
            options: Object.freeze({
              disableWarnings: sJ
            })
          }), sJ || function() {
            function JJ() {
              const JJ = document.createElement("p"),
                ZJ = JJ.style;
              JJ.innerText = "Running in emulator mode. Do not use with production credentials.", ZJ.position = "fixed", ZJ.width = "100%", ZJ.backgroundColor = "#ffffff", ZJ.border = ".1em solid #000000", ZJ.color = "#b50000", ZJ.bottom = "0px", ZJ.left = "0px", ZJ.margin = "0px", ZJ.zIndex = "10000", ZJ.textAlign = "center", JJ.classList.add("firebase-emulator-warning"), document.body.appendChild(JJ)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", JJ) : JJ())
          }()
        }

        function MZ(JJ) {
          const ZJ = JJ.indexOf(":");
          return ZJ < 0 ? "" : JJ.substr(0, ZJ + 1)
        }

        function YZ(JJ) {
          if (!JJ) return null;
          const ZJ = Number(JJ);
          return isNaN(ZJ) ? null : ZJ
        }
        class uZ {
          constructor(JJ, ZJ) {
            this.providerId = JJ, this.signInMethod = ZJ
          }
          toJSON() {
            return HJ("not implemented")
          }
          _getIdTokenResponse(JJ) {
            return HJ("not implemented")
          }
          _linkToIdToken(JJ, ZJ) {
            return HJ("not implemented")
          }
          _getReauthenticationResolver(JJ) {
            return HJ("not implemented")
          }
        }
        async function OZ(JJ, ZJ) {
          return uJ(JJ, "POST", "/v1/accounts:resetPassword", YJ(JJ, ZJ))
        }
        async function KZ(JJ, ZJ) {
          return uJ(JJ, "POST", "/v1/accounts:update", ZJ)
        }
        async function lZ(JJ, ZJ) {
          return KJ(JJ, "POST", "/v1/accounts:signInWithPassword", YJ(JJ, ZJ))
        }
        async function NZ(JJ, ZJ) {
          return uJ(JJ, "POST", "/v1/accounts:sendOobCode", YJ(JJ, ZJ))
        }
        async function yZ(JJ, ZJ) {
          return NZ(JJ, ZJ)
        }
        async function DZ(JJ, ZJ) {
          return NZ(JJ, ZJ)
        }
        class BZ extends uZ {
          constructor(JJ, ZJ, cJ) {
            let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", cJ), this._email = JJ, this._password = ZJ, this._tenantId = eJ
          }
          static _fromEmailAndPassword(JJ, ZJ) {
            return new BZ(JJ, ZJ, "password")
          }
          static _fromEmailAndCode(JJ, ZJ) {
            return new BZ(JJ, ZJ, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(JJ) {
            const ZJ = "string" === typeof JJ ? JSON.parse(JJ) : JJ;
            if ((null === ZJ || void 0 === ZJ ? void 0 : ZJ.email) && (null === ZJ || void 0 === ZJ ? void 0 : ZJ.password)) {
              if ("password" === ZJ.signInMethod) return this._fromEmailAndPassword(ZJ.email, ZJ.password);
              if ("emailLink" === ZJ.signInMethod) return this._fromEmailAndCode(ZJ.email, ZJ.password, ZJ.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(JJ) {
            var ZJ;
            switch (this.signInMethod) {
              case "password":
                const cJ = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (ZJ = JJ._getRecaptchaConfig()) || void 0 === ZJ ? void 0 : ZJ.emailPasswordEnabled) {
                  const ZJ = await vZ(JJ, cJ, "signInWithPassword");
                  return lZ(JJ, ZJ)
                }
                return lZ(JJ, cJ).catch((async ZJ => {
                  if ("auth/missing-recaptcha-token" === ZJ.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const ZJ = await vZ(JJ, cJ, "signInWithPassword");
                    return lZ(JJ, ZJ)
                  }
                  return Promise.reject(ZJ)
                }));
              case "emailLink":
                return async function(JJ, ZJ) {
                  return KJ(JJ, "POST", "/v1/accounts:signInWithEmailLink", YJ(JJ, ZJ))
                }(JJ, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                IJ(JJ, "internal-error")
            }
          }
          async _linkToIdToken(JJ, ZJ) {
            switch (this.signInMethod) {
              case "password":
                return KZ(JJ, {
                  idToken: ZJ,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(JJ, ZJ) {
                  return KJ(JJ, "POST", "/v1/accounts:signInWithEmailLink", YJ(JJ, ZJ))
                }(JJ, {
                  idToken: ZJ,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                IJ(JJ, "internal-error")
            }
          }
          _getReauthenticationResolver(JJ) {
            return this._getIdTokenResponse(JJ)
          }
        }
        async function rZ(JJ, ZJ) {
          return KJ(JJ, "POST", "/v1/accounts:signInWithIdp", YJ(JJ, ZJ))
        }
        class mZ extends uZ {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(JJ) {
            const ZJ = new mZ(JJ.providerId, JJ.signInMethod);
            return JJ.idToken || JJ.accessToken ? (JJ.idToken && (ZJ.idToken = JJ.idToken), JJ.accessToken && (ZJ.accessToken = JJ.accessToken), JJ.nonce && !JJ.pendingToken && (ZJ.nonce = JJ.nonce), JJ.pendingToken && (ZJ.pendingToken = JJ.pendingToken)) : JJ.oauthToken && JJ.oauthTokenSecret ? (ZJ.accessToken = JJ.oauthToken, ZJ.secret = JJ.oauthTokenSecret) : IJ("argument-error"), ZJ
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
          static fromJSON(JJ) {
            const ZJ = "string" === typeof JJ ? JSON.parse(JJ) : JJ,
              {
                providerId: cJ,
                signInMethod: eJ
              } = ZJ,
              sJ = nJ(ZJ, ["providerId", "signInMethod"]);
            if (!cJ || !eJ) return null;
            const WJ = new mZ(cJ, eJ);
            return WJ.idToken = sJ.idToken || void 0, WJ.accessToken = sJ.accessToken || void 0, WJ.secret = sJ.secret, WJ.nonce = sJ.nonce, WJ.pendingToken = sJ.pendingToken || null, WJ
          }
          _getIdTokenResponse(JJ) {
            return rZ(JJ, this.buildRequest())
          }
          _linkToIdToken(JJ, ZJ) {
            const cJ = this.buildRequest();
            return cJ.idToken = ZJ, rZ(JJ, cJ)
          }
          _getReauthenticationResolver(JJ) {
            const ZJ = this.buildRequest();
            return ZJ.autoCreate = !1, rZ(JJ, ZJ)
          }
          buildRequest() {
            const JJ = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) JJ.pendingToken = this.pendingToken;
            else {
              const ZJ = {};
              this.idToken && (ZJ.id_token = this.idToken), this.accessToken && (ZJ.access_token = this.accessToken), this.secret && (ZJ.oauth_token_secret = this.secret), ZJ.providerId = this.providerId, this.nonce && !this.pendingToken && (ZJ.nonce = this.nonce), JJ.postBody = (0, eJ.jb)(ZJ)
            }
            return JJ
          }
        }
        const fZ = {
          USER_NOT_FOUND: "user-not-found"
        };
        class XZ extends uZ {
          constructor(JJ) {
            super("phone", "phone"), this.params = JJ
          }
          static _fromVerification(JJ, ZJ) {
            return new XZ({
              verificationId: JJ,
              verificationCode: ZJ
            })
          }
          static _fromTokenResponse(JJ, ZJ) {
            return new XZ({
              phoneNumber: JJ,
              temporaryProof: ZJ
            })
          }
          _getIdTokenResponse(JJ) {
            return async function(JJ, ZJ) {
              return KJ(JJ, "POST", "/v1/accounts:signInWithPhoneNumber", YJ(JJ, ZJ))
            }(JJ, this._makeVerificationRequest())
          }
          _linkToIdToken(JJ, ZJ) {
            return async function(JJ, ZJ) {
              const cJ = await KJ(JJ, "POST", "/v1/accounts:signInWithPhoneNumber", YJ(JJ, ZJ));
              if (cJ.temporaryProof) throw yJ(JJ, "account-exists-with-different-credential", cJ);
              return cJ
            }(JJ, Object.assign({
              idToken: ZJ
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(JJ) {
            return async function(JJ, ZJ) {
              return KJ(JJ, "POST", "/v1/accounts:signInWithPhoneNumber", YJ(JJ, Object.assign(Object.assign({}, ZJ), {
                operation: "REAUTH"
              })), fZ)
            }(JJ, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: JJ,
              phoneNumber: ZJ,
              verificationId: cJ,
              verificationCode: eJ
            } = this.params;
            return JJ && ZJ ? {
              temporaryProof: JJ,
              phoneNumber: ZJ
            } : {
              sessionInfo: cJ,
              code: eJ
            }
          }
          toJSON() {
            const JJ = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (JJ.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (JJ.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (JJ.verificationCode = this.params.verificationCode), this.params.verificationId && (JJ.verificationId = this.params.verificationId), JJ
          }
          static fromJSON(JJ) {
            "string" === typeof JJ && (JJ = JSON.parse(JJ));
            const {
              verificationId: ZJ,
              verificationCode: cJ,
              phoneNumber: eJ,
              temporaryProof: sJ
            } = JJ;
            return cJ || ZJ || eJ || sJ ? new XZ({
              verificationId: ZJ,
              verificationCode: cJ,
              phoneNumber: eJ,
              temporaryProof: sJ
            }) : null
          }
        }
        class UZ {
          constructor(JJ) {
            var ZJ, cJ, sJ, nJ, WJ, PJ;
            const xJ = (0, eJ.fb)((0, eJ.C)(JJ)),
              FJ = null !== (ZJ = xJ.apiKey) && void 0 !== ZJ ? ZJ : null,
              iJ = null !== (cJ = xJ.oobCode) && void 0 !== cJ ? cJ : null,
              hJ = function(JJ) {
                switch (JJ) {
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
              }(null !== (sJ = xJ.mode) && void 0 !== sJ ? sJ : null);
            EJ(FJ && iJ && hJ, "argument-error"), this.apiKey = FJ, this.operation = hJ, this.code = iJ, this.continueUrl = null !== (nJ = xJ.continueUrl) && void 0 !== nJ ? nJ : null, this.languageCode = null !== (WJ = xJ.languageCode) && void 0 !== WJ ? WJ : null, this.tenantId = null !== (PJ = xJ.tenantId) && void 0 !== PJ ? PJ : null
          }
          static parseLink(JJ) {
            const ZJ = function(JJ) {
              const ZJ = (0, eJ.fb)((0, eJ.C)(JJ)).link,
                cJ = ZJ ? (0, eJ.fb)((0, eJ.C)(ZJ)).deep_link_id : null,
                sJ = (0, eJ.fb)((0, eJ.C)(JJ)).deep_link_id;
              return (sJ ? (0, eJ.fb)((0, eJ.C)(sJ)).link : null) || sJ || cJ || ZJ || JJ
            }(JJ);
            try {
              return new UZ(ZJ)
            } catch (cJ) {
              return null
            }
          }
        }

        function TZ(JJ) {
          return UZ.parseLink(JJ)
        }
        class oZ {
          constructor() {
            this.providerId = oZ.PROVIDER_ID
          }
          static credential(JJ, ZJ) {
            return BZ._fromEmailAndPassword(JJ, ZJ)
          }
          static credentialWithLink(JJ, ZJ) {
            const cJ = UZ.parseLink(ZJ);
            return EJ(cJ, "argument-error"), BZ._fromEmailAndCode(JJ, cJ.code, cJ.tenantId)
          }
        }
        oZ.PROVIDER_ID = "password", oZ.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", oZ.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class Jc {
          constructor(JJ) {
            this.providerId = JJ, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(JJ) {
            this.defaultLanguageCode = JJ
          }
          setCustomParameters(JJ) {
            return this.customParameters = JJ, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class Zc extends Jc {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(JJ) {
            return this.scopes.includes(JJ) || this.scopes.push(JJ), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class cc extends Zc {
          static credentialFromJSON(JJ) {
            const ZJ = "string" === typeof JJ ? JSON.parse(JJ) : JJ;
            return EJ("providerId" in ZJ && "signInMethod" in ZJ, "argument-error"), mZ._fromParams(ZJ)
          }
          credential(JJ) {
            return this._credential(Object.assign(Object.assign({}, JJ), {
              nonce: JJ.rawNonce
            }))
          }
          _credential(JJ) {
            return EJ(JJ.idToken || JJ.accessToken, "argument-error"), mZ._fromParams(Object.assign(Object.assign({}, JJ), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(JJ) {
            return cc.oauthCredentialFromTaggedObject(JJ)
          }
          static credentialFromError(JJ) {
            return cc.oauthCredentialFromTaggedObject(JJ.customData || {})
          }
          static oauthCredentialFromTaggedObject(JJ) {
            let {
              _tokenResponse: ZJ
            } = JJ;
            if (!ZJ) return null;
            const {
              oauthIdToken: cJ,
              oauthAccessToken: eJ,
              oauthTokenSecret: sJ,
              pendingToken: nJ,
              nonce: WJ,
              providerId: PJ
            } = ZJ;
            if (!eJ && !sJ && !cJ && !nJ) return null;
            if (!PJ) return null;
            try {
              return new cc(PJ)._credential({
                idToken: cJ,
                accessToken: eJ,
                nonce: WJ,
                pendingToken: nJ
              })
            } catch (xJ) {
              return null
            }
          }
        }
        class ec extends Zc {
          constructor() {
            super("facebook.com")
          }
          static credential(JJ) {
            return mZ._fromParams({
              providerId: ec.PROVIDER_ID,
              signInMethod: ec.FACEBOOK_SIGN_IN_METHOD,
              accessToken: JJ
            })
          }
          static credentialFromResult(JJ) {
            return ec.credentialFromTaggedObject(JJ)
          }
          static credentialFromError(JJ) {
            return ec.credentialFromTaggedObject(JJ.customData || {})
          }
          static credentialFromTaggedObject(JJ) {
            let {
              _tokenResponse: ZJ
            } = JJ;
            if (!ZJ || !("oauthAccessToken" in ZJ)) return null;
            if (!ZJ.oauthAccessToken) return null;
            try {
              return ec.credential(ZJ.oauthAccessToken)
            } catch (cJ) {
              return null
            }
          }
        }
        ec.FACEBOOK_SIGN_IN_METHOD = "facebook.com", ec.PROVIDER_ID = "facebook.com";
        class sc extends Zc {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(JJ, ZJ) {
            return mZ._fromParams({
              providerId: sc.PROVIDER_ID,
              signInMethod: sc.GOOGLE_SIGN_IN_METHOD,
              idToken: JJ,
              accessToken: ZJ
            })
          }
          static credentialFromResult(JJ) {
            return sc.credentialFromTaggedObject(JJ)
          }
          static credentialFromError(JJ) {
            return sc.credentialFromTaggedObject(JJ.customData || {})
          }
          static credentialFromTaggedObject(JJ) {
            let {
              _tokenResponse: ZJ
            } = JJ;
            if (!ZJ) return null;
            const {
              oauthIdToken: cJ,
              oauthAccessToken: eJ
            } = ZJ;
            if (!cJ && !eJ) return null;
            try {
              return sc.credential(cJ, eJ)
            } catch (sJ) {
              return null
            }
          }
        }
        sc.GOOGLE_SIGN_IN_METHOD = "google.com", sc.PROVIDER_ID = "google.com";
        class nc extends Zc {
          constructor() {
            super("github.com")
          }
          static credential(JJ) {
            return mZ._fromParams({
              providerId: nc.PROVIDER_ID,
              signInMethod: nc.GITHUB_SIGN_IN_METHOD,
              accessToken: JJ
            })
          }
          static credentialFromResult(JJ) {
            return nc.credentialFromTaggedObject(JJ)
          }
          static credentialFromError(JJ) {
            return nc.credentialFromTaggedObject(JJ.customData || {})
          }
          static credentialFromTaggedObject(JJ) {
            let {
              _tokenResponse: ZJ
            } = JJ;
            if (!ZJ || !("oauthAccessToken" in ZJ)) return null;
            if (!ZJ.oauthAccessToken) return null;
            try {
              return nc.credential(ZJ.oauthAccessToken)
            } catch (cJ) {
              return null
            }
          }
        }
        nc.GITHUB_SIGN_IN_METHOD = "github.com", nc.PROVIDER_ID = "github.com";
        class Wc extends uZ {
          constructor(JJ, ZJ) {
            super(JJ, JJ), this.pendingToken = ZJ
          }
          _getIdTokenResponse(JJ) {
            return rZ(JJ, this.buildRequest())
          }
          _linkToIdToken(JJ, ZJ) {
            const cJ = this.buildRequest();
            return cJ.idToken = ZJ, rZ(JJ, cJ)
          }
          _getReauthenticationResolver(JJ) {
            const ZJ = this.buildRequest();
            return ZJ.autoCreate = !1, rZ(JJ, ZJ)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(JJ) {
            const ZJ = "string" === typeof JJ ? JSON.parse(JJ) : JJ,
              {
                providerId: cJ,
                signInMethod: eJ,
                pendingToken: sJ
              } = ZJ;
            return cJ && eJ && sJ && cJ === eJ ? new Wc(cJ, sJ) : null
          }
          static _create(JJ, ZJ) {
            return new Wc(JJ, ZJ)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class Pc extends Jc {
          constructor(JJ) {
            EJ(JJ.startsWith("saml."), "argument-error"), super(JJ)
          }
          static credentialFromResult(JJ) {
            return Pc.samlCredentialFromTaggedObject(JJ)
          }
          static credentialFromError(JJ) {
            return Pc.samlCredentialFromTaggedObject(JJ.customData || {})
          }
          static credentialFromJSON(JJ) {
            const ZJ = Wc.fromJSON(JJ);
            return EJ(ZJ, "argument-error"), ZJ
          }
          static samlCredentialFromTaggedObject(JJ) {
            let {
              _tokenResponse: ZJ
            } = JJ;
            if (!ZJ) return null;
            const {
              pendingToken: cJ,
              providerId: eJ
            } = ZJ;
            if (!cJ || !eJ) return null;
            try {
              return Wc._create(eJ, cJ)
            } catch (sJ) {
              return null
            }
          }
        }
        class xc extends Zc {
          constructor() {
            super("twitter.com")
          }
          static credential(JJ, ZJ) {
            return mZ._fromParams({
              providerId: xc.PROVIDER_ID,
              signInMethod: xc.TWITTER_SIGN_IN_METHOD,
              oauthToken: JJ,
              oauthTokenSecret: ZJ
            })
          }
          static credentialFromResult(JJ) {
            return xc.credentialFromTaggedObject(JJ)
          }
          static credentialFromError(JJ) {
            return xc.credentialFromTaggedObject(JJ.customData || {})
          }
          static credentialFromTaggedObject(JJ) {
            let {
              _tokenResponse: ZJ
            } = JJ;
            if (!ZJ) return null;
            const {
              oauthAccessToken: cJ,
              oauthTokenSecret: eJ
            } = ZJ;
            if (!cJ || !eJ) return null;
            try {
              return xc.credential(cJ, eJ)
            } catch (sJ) {
              return null
            }
          }
        }
        async function Fc(JJ, ZJ) {
          return KJ(JJ, "POST", "/v1/accounts:signUp", YJ(JJ, ZJ))
        }
        xc.TWITTER_SIGN_IN_METHOD = "twitter.com", xc.PROVIDER_ID = "twitter.com";
        class ic {
          constructor(JJ) {
            this.user = JJ.user, this.providerId = JJ.providerId, this._tokenResponse = JJ._tokenResponse, this.operationType = JJ.operationType
          }
          static async _fromIdTokenResponse(JJ, ZJ, cJ) {
            let eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const sJ = await eZ._fromIdTokenResponse(JJ, cJ, eJ),
              nJ = hc(cJ);
            return new ic({
              user: sJ,
              providerId: nJ,
              _tokenResponse: cJ,
              operationType: ZJ
            })
          }
          static async _forOperation(JJ, ZJ, cJ) {
            await JJ._updateTokensIfNecessary(cJ, !0);
            const eJ = hc(cJ);
            return new ic({
              user: JJ,
              providerId: eJ,
              _tokenResponse: cJ,
              operationType: ZJ
            })
          }
        }

        function hc(JJ) {
          return JJ.providerId ? JJ.providerId : "phoneNumber" in JJ ? "phone" : null
        }
        async function Sc(JJ) {
          var ZJ;
          const cJ = VZ(JJ);
          if (await cJ._initializationPromise, null === (ZJ = cJ.currentUser) || void 0 === ZJ ? void 0 : ZJ.isAnonymous) return new ic({
            user: cJ.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const eJ = await Fc(cJ, {
              returnSecureToken: !0
            }),
            sJ = await ic._fromIdTokenResponse(cJ, "signIn", eJ, !0);
          return await cJ._updateCurrentUser(sJ.user), sJ
        }
        class Rc extends eJ.i {
          constructor(JJ, ZJ, cJ, eJ) {
            var sJ;
            super(ZJ.code, ZJ.message), this.operationType = cJ, this.user = eJ, Object.setPrototypeOf(this, Rc.prototype), this.customData = {
              appName: JJ.name,
              tenantId: null !== (sJ = JJ.tenantId) && void 0 !== sJ ? sJ : void 0,
              _serverResponse: ZJ.customData._serverResponse,
              operationType: cJ
            }
          }
          static _fromErrorAndOperation(JJ, ZJ, cJ, eJ) {
            return new Rc(JJ, ZJ, cJ, eJ)
          }
        }

        function Cc(JJ, ZJ, cJ, eJ) {
          return ("reauthenticate" === ZJ ? cJ._getReauthenticationResolver(JJ) : cJ._getIdTokenResponse(JJ)).catch((cJ => {
            if ("auth/multi-factor-auth-required" === cJ.code) throw Rc._fromErrorAndOperation(JJ, cJ, ZJ, eJ);
            throw cJ
          }))
        }

        function tc(JJ) {
          return new Set(JJ.map((JJ => {
            let {
              providerId: ZJ
            } = JJ;
            return ZJ
          })).filter((JJ => !!JJ)))
        }
        async function gc(JJ, ZJ) {
          const cJ = (0, eJ.K)(JJ);
          await qc(!0, cJ, ZJ);
          const {
            providerUserInfo: sJ
          } = await async function(JJ, ZJ) {
            return uJ(JJ, "POST", "/v1/accounts:update", ZJ)
          }(cJ.auth, {
            idToken: await cJ.getIdToken(),
            deleteProvider: [ZJ]
          }), nJ = tc(sJ || []);
          return cJ.providerData = cJ.providerData.filter((JJ => nJ.has(JJ.providerId))), nJ.has("phone") || (cJ.phoneNumber = null), await cJ.auth._persistUserIfCurrent(cJ), cJ
        }
        async function pc(JJ, ZJ) {
          let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const eJ = await XJ(JJ, ZJ._linkToIdToken(JJ.auth, await JJ.getIdToken()), cJ);
          return ic._forOperation(JJ, "link", eJ)
        }
        async function qc(JJ, ZJ, cJ) {
          await oJ(ZJ);
          const eJ = !1 === JJ ? "provider-already-linked" : "no-such-provider";
          EJ(tc(ZJ.providerData).has(cJ) === JJ, ZJ.auth, eJ)
        }
        async function jc(JJ, ZJ) {
          let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: eJ
          } = JJ, sJ = "reauthenticate";
          try {
            const nJ = await XJ(JJ, Cc(eJ, sJ, ZJ, JJ), cJ);
            EJ(nJ.idToken, eJ, "internal-error");
            const WJ = fJ(nJ.idToken);
            EJ(WJ, eJ, "internal-error");
            const {
              sub: PJ
            } = WJ;
            return EJ(JJ.uid === PJ, eJ, "user-mismatch"), ic._forOperation(JJ, sJ, nJ)
          } catch (nJ) {
            throw "auth/user-not-found" === (null === nJ || void 0 === nJ ? void 0 : nJ.code) && IJ(eJ, "user-mismatch"), nJ
          }
        }
        async function Ic(JJ, ZJ) {
          let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const eJ = "signIn",
            sJ = await Cc(JJ, eJ, ZJ),
            nJ = await ic._fromIdTokenResponse(JJ, eJ, sJ);
          return cJ || await JJ._updateCurrentUser(nJ.user), nJ
        }
        async function wc(JJ, ZJ) {
          return Ic(VZ(JJ), ZJ)
        }
        async function Lc(JJ, ZJ) {
          const cJ = (0, eJ.K)(JJ);
          return await qc(!1, cJ, ZJ.providerId), pc(cJ, ZJ)
        }
        async function Ac(JJ, ZJ) {
          return jc((0, eJ.K)(JJ), ZJ)
        }
        async function bc(JJ, ZJ) {
          const cJ = VZ(JJ),
            eJ = await async function(JJ, ZJ) {
              return KJ(JJ, "POST", "/v1/accounts:signInWithCustomToken", YJ(JJ, ZJ))
            }(cJ, {
              token: ZJ,
              returnSecureToken: !0
            }), sJ = await ic._fromIdTokenResponse(cJ, "signIn", eJ);
          return await cJ._updateCurrentUser(sJ.user), sJ
        }
        class Ec {
          constructor(JJ, ZJ) {
            this.factorId = JJ, this.uid = ZJ.mfaEnrollmentId, this.enrollmentTime = new Date(ZJ.enrolledAt).toUTCString(), this.displayName = ZJ.displayName
          }
          static _fromServerResponse(JJ, ZJ) {
            return "phoneInfo" in ZJ ? Hc._fromServerResponse(JJ, ZJ) : "totpInfo" in ZJ ? ac._fromServerResponse(JJ, ZJ) : IJ(JJ, "internal-error")
          }
        }
        class Hc extends Ec {
          constructor(JJ) {
            super("phone", JJ), this.phoneNumber = JJ.phoneInfo
          }
          static _fromServerResponse(JJ, ZJ) {
            return new Hc(ZJ)
          }
        }
        class ac extends Ec {
          constructor(JJ) {
            super("totp", JJ)
          }
          static _fromServerResponse(JJ, ZJ) {
            return new ac(ZJ)
          }
        }

        function vc(JJ, ZJ, cJ) {
          var eJ;
          EJ((null === (eJ = cJ.url) || void 0 === eJ ? void 0 : eJ.length) > 0, JJ, "invalid-continue-uri"), EJ("undefined" === typeof cJ.dynamicLinkDomain || cJ.dynamicLinkDomain.length > 0, JJ, "invalid-dynamic-link-domain"), ZJ.continueUrl = cJ.url, ZJ.dynamicLinkDomain = cJ.dynamicLinkDomain, ZJ.canHandleCodeInApp = cJ.handleCodeInApp, cJ.iOS && (EJ(cJ.iOS.bundleId.length > 0, JJ, "missing-ios-bundle-id"), ZJ.iOSBundleId = cJ.iOS.bundleId), cJ.android && (EJ(cJ.android.packageName.length > 0, JJ, "missing-android-pkg-name"), ZJ.androidInstallApp = cJ.android.installApp, ZJ.androidMinimumVersionCode = cJ.android.minimumVersion, ZJ.androidPackageName = cJ.android.packageName)
        }
        async function zc(JJ, ZJ, cJ) {
          var eJ;
          const sJ = VZ(JJ),
            nJ = {
              requestType: "PASSWORD_RESET",
              email: ZJ,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (eJ = sJ._getRecaptchaConfig()) || void 0 === eJ ? void 0 : eJ.emailPasswordEnabled) {
            const JJ = await vZ(sJ, nJ, "getOobCode", !0);
            cJ && vc(sJ, JJ, cJ), await yZ(sJ, JJ)
          } else cJ && vc(sJ, nJ, cJ), await yZ(sJ, nJ).catch((async JJ => {
            if ("auth/missing-recaptcha-token" !== JJ.code) return Promise.reject(JJ);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const JJ = await vZ(sJ, nJ, "getOobCode", !0);
              cJ && vc(sJ, JJ, cJ), await yZ(sJ, JJ)
            }
          }))
        }
        async function Qc(JJ, ZJ, cJ) {
          await OZ((0, eJ.K)(JJ), {
            oobCode: ZJ,
            newPassword: cJ
          })
        }
        async function Vc(JJ, ZJ) {
          await async function(JJ, ZJ) {
            return uJ(JJ, "POST", "/v1/accounts:update", YJ(JJ, ZJ))
          }((0, eJ.K)(JJ), {
            oobCode: ZJ
          })
        }
        async function Gc(JJ, ZJ) {
          const cJ = (0, eJ.K)(JJ),
            sJ = await OZ(cJ, {
              oobCode: ZJ
            }),
            nJ = sJ.requestType;
          switch (EJ(nJ, cJ, "internal-error"), nJ) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              EJ(sJ.newEmail, cJ, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              EJ(sJ.mfaInfo, cJ, "internal-error");
            default:
              EJ(sJ.email, cJ, "internal-error")
          }
          let WJ = null;
          return sJ.mfaInfo && (WJ = Ec._fromServerResponse(VZ(cJ), sJ.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === sJ.requestType ? sJ.newEmail : sJ.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === sJ.requestType ? sJ.email : sJ.newEmail) || null,
              multiFactorInfo: WJ
            },
            operation: nJ
          }
        }
        async function kc(JJ, ZJ) {
          const {
            data: cJ
          } = await Gc((0, eJ.K)(JJ), ZJ);
          return cJ.email
        }
        async function dc(JJ, ZJ, cJ) {
          var eJ;
          const sJ = VZ(JJ),
            nJ = {
              returnSecureToken: !0,
              email: ZJ,
              password: cJ,
              clientType: "CLIENT_TYPE_WEB"
            };
          let WJ;
          if (null === (eJ = sJ._getRecaptchaConfig()) || void 0 === eJ ? void 0 : eJ.emailPasswordEnabled) {
            const JJ = await vZ(sJ, nJ, "signUpPassword");
            WJ = Fc(sJ, JJ)
          } else WJ = Fc(sJ, nJ).catch((async JJ => {
            if ("auth/missing-recaptcha-token" === JJ.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const JJ = await vZ(sJ, nJ, "signUpPassword");
              return Fc(sJ, JJ)
            }
            return Promise.reject(JJ)
          }));
          const PJ = await WJ.catch((JJ => Promise.reject(JJ))),
            xJ = await ic._fromIdTokenResponse(sJ, "signIn", PJ);
          return await sJ._updateCurrentUser(xJ.user), xJ
        }

        function Mc(JJ, ZJ, cJ) {
          return wc((0, eJ.K)(JJ), oZ.credential(ZJ, cJ))
        }
        async function Yc(JJ, ZJ, cJ) {
          var eJ;
          const sJ = VZ(JJ),
            nJ = {
              requestType: "EMAIL_SIGNIN",
              email: ZJ,
              clientType: "CLIENT_TYPE_WEB"
            };

          function WJ(JJ, ZJ) {
            EJ(ZJ.handleCodeInApp, sJ, "argument-error"), ZJ && vc(sJ, JJ, ZJ)
          }
          if (null === (eJ = sJ._getRecaptchaConfig()) || void 0 === eJ ? void 0 : eJ.emailPasswordEnabled) {
            const JJ = await vZ(sJ, nJ, "getOobCode", !0);
            WJ(JJ, cJ), await DZ(sJ, JJ)
          } else WJ(nJ, cJ), await DZ(sJ, nJ).catch((async JJ => {
            if ("auth/missing-recaptcha-token" !== JJ.code) return Promise.reject(JJ);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const JJ = await vZ(sJ, nJ, "getOobCode", !0);
              WJ(JJ, cJ), await DZ(sJ, JJ)
            }
          }))
        }

        function uc(JJ, ZJ) {
          const cJ = UZ.parseLink(ZJ);
          return "EMAIL_SIGNIN" === (null === cJ || void 0 === cJ ? void 0 : cJ.operation)
        }
        async function Oc(JJ, ZJ, cJ) {
          const sJ = (0, eJ.K)(JJ),
            nJ = oZ.credentialWithLink(ZJ, cJ || vJ());
          return EJ(nJ._tenantId === (sJ.tenantId || null), sJ, "tenant-id-mismatch"), wc(sJ, nJ)
        }
        async function Kc(JJ, ZJ) {
          const cJ = {
              identifier: ZJ,
              continueUri: zJ() ? vJ() : "http://localhost"
            },
            {
              signinMethods: sJ
            } = await async function(JJ, ZJ) {
              return uJ(JJ, "POST", "/v1/accounts:createAuthUri", YJ(JJ, ZJ))
            }((0, eJ.K)(JJ), cJ);
          return sJ || []
        }
        async function lc(JJ, ZJ) {
          const cJ = (0, eJ.K)(JJ),
            sJ = {
              requestType: "VERIFY_EMAIL",
              idToken: await JJ.getIdToken()
            };
          ZJ && vc(cJ.auth, sJ, ZJ);
          const {
            email: nJ
          } = await async function(JJ, ZJ) {
            return NZ(JJ, ZJ)
          }(cJ.auth, sJ);
          nJ !== JJ.email && await JJ.reload()
        }
        async function Nc(JJ, ZJ, cJ) {
          const sJ = (0, eJ.K)(JJ),
            nJ = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await JJ.getIdToken(),
              newEmail: ZJ
            };
          cJ && vc(sJ.auth, nJ, cJ);
          const {
            email: WJ
          } = await async function(JJ, ZJ) {
            return NZ(JJ, ZJ)
          }(sJ.auth, nJ);
          WJ !== JJ.email && await JJ.reload()
        }
        async function yc(JJ, ZJ) {
          let {
            displayName: cJ,
            photoURL: sJ
          } = ZJ;
          if (void 0 === cJ && void 0 === sJ) return;
          const nJ = (0, eJ.K)(JJ),
            WJ = {
              idToken: await nJ.getIdToken(),
              displayName: cJ,
              photoUrl: sJ,
              returnSecureToken: !0
            },
            PJ = await XJ(nJ, async function(JJ, ZJ) {
              return uJ(JJ, "POST", "/v1/accounts:update", ZJ)
            }(nJ.auth, WJ));
          nJ.displayName = PJ.displayName || null, nJ.photoURL = PJ.photoUrl || null;
          const xJ = nJ.providerData.find((JJ => {
            let {
              providerId: ZJ
            } = JJ;
            return "password" === ZJ
          }));
          xJ && (xJ.displayName = nJ.displayName, xJ.photoURL = nJ.photoURL), await nJ._updateTokensIfNecessary(PJ)
        }

        function Dc(JJ, ZJ) {
          return rc((0, eJ.K)(JJ), ZJ, null)
        }

        function Bc(JJ, ZJ) {
          return rc((0, eJ.K)(JJ), null, ZJ)
        }
        async function rc(JJ, ZJ, cJ) {
          const {
            auth: eJ
          } = JJ, sJ = {
            idToken: await JJ.getIdToken(),
            returnSecureToken: !0
          };
          ZJ && (sJ.email = ZJ), cJ && (sJ.password = cJ);
          const nJ = await XJ(JJ, KZ(eJ, sJ));
          await JJ._updateTokensIfNecessary(nJ, !0)
        }
        class mc {
          constructor(JJ, ZJ) {
            let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = JJ, this.providerId = ZJ, this.profile = cJ
          }
        }
        class fc extends mc {
          constructor(JJ, ZJ, cJ, eJ) {
            super(JJ, ZJ, cJ), this.username = eJ
          }
        }
        class Xc extends mc {
          constructor(JJ, ZJ) {
            super(JJ, "facebook.com", ZJ)
          }
        }
        class Uc extends fc {
          constructor(JJ, ZJ) {
            super(JJ, "github.com", ZJ, "string" === typeof(null === ZJ || void 0 === ZJ ? void 0 : ZJ.login) ? null === ZJ || void 0 === ZJ ? void 0 : ZJ.login : null)
          }
        }
        class Tc extends mc {
          constructor(JJ, ZJ) {
            super(JJ, "google.com", ZJ)
          }
        }
        class oc extends fc {
          constructor(JJ, ZJ, cJ) {
            super(JJ, "twitter.com", ZJ, cJ)
          }
        }

        function Je(JJ) {
          const {
            user: ZJ,
            _tokenResponse: cJ
          } = JJ;
          return ZJ.isAnonymous && !cJ ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(JJ) {
            var ZJ, cJ;
            if (!JJ) return null;
            const {
              providerId: eJ
            } = JJ, sJ = JJ.rawUserInfo ? JSON.parse(JJ.rawUserInfo) : {}, nJ = JJ.isNewUser || "identitytoolkit#SignupNewUserResponse" === JJ.kind;
            if (!eJ && (null === JJ || void 0 === JJ ? void 0 : JJ.idToken)) {
              const eJ = null === (cJ = null === (ZJ = fJ(JJ.idToken)) || void 0 === ZJ ? void 0 : ZJ.firebase) || void 0 === cJ ? void 0 : cJ.sign_in_provider;
              if (eJ) return new mc(nJ, "anonymous" !== eJ && "custom" !== eJ ? eJ : null)
            }
            if (!eJ) return null;
            switch (eJ) {
              case "facebook.com":
                return new Xc(nJ, sJ);
              case "github.com":
                return new Uc(nJ, sJ);
              case "google.com":
                return new Tc(nJ, sJ);
              case "twitter.com":
                return new oc(nJ, sJ, JJ.screenName || null);
              case "custom":
              case "anonymous":
                return new mc(nJ, null);
              default:
                return new mc(nJ, eJ, sJ)
            }
          }(cJ)
        }

        function Ze(JJ, ZJ) {
          return (0, eJ.K)(JJ).setPersistence(ZJ)
        }

        function ce(JJ) {
          return VZ(JJ).initializeRecaptchaConfig()
        }

        function ee(JJ, ZJ, cJ, sJ) {
          return (0, eJ.K)(JJ).onIdTokenChanged(ZJ, cJ, sJ)
        }

        function se(JJ, ZJ, cJ) {
          return (0, eJ.K)(JJ).beforeAuthStateChanged(ZJ, cJ)
        }

        function ne(JJ, ZJ, cJ, sJ) {
          return (0, eJ.K)(JJ).onAuthStateChanged(ZJ, cJ, sJ)
        }

        function We(JJ) {
          (0, eJ.K)(JJ).useDeviceLanguage()
        }

        function Pe(JJ, ZJ) {
          return (0, eJ.K)(JJ).updateCurrentUser(ZJ)
        }

        function xe(JJ) {
          return (0, eJ.K)(JJ).signOut()
        }
        async function Fe(JJ) {
          return (0, eJ.K)(JJ).delete()
        }
        class ie {
          constructor(JJ, ZJ, cJ) {
            this.type = JJ, this.credential = ZJ, this.auth = cJ
          }
          static _fromIdtoken(JJ, ZJ) {
            return new ie("enroll", JJ, ZJ)
          }
          static _fromMfaPendingCredential(JJ) {
            return new ie("signin", JJ)
          }
          toJSON() {
            const JJ = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [JJ]: this.credential
              }
            }
          }
          static fromJSON(JJ) {
            var ZJ, cJ;
            if (null === JJ || void 0 === JJ ? void 0 : JJ.multiFactorSession) {
              if (null === (ZJ = JJ.multiFactorSession) || void 0 === ZJ ? void 0 : ZJ.pendingCredential) return ie._fromMfaPendingCredential(JJ.multiFactorSession.pendingCredential);
              if (null === (cJ = JJ.multiFactorSession) || void 0 === cJ ? void 0 : cJ.idToken) return ie._fromIdtoken(JJ.multiFactorSession.idToken)
            }
            return null
          }
        }
        class he {
          constructor(JJ, ZJ, cJ) {
            this.session = JJ, this.hints = ZJ, this.signInResolver = cJ
          }
          static _fromError(JJ, ZJ) {
            const cJ = VZ(JJ),
              eJ = ZJ.customData._serverResponse,
              sJ = (eJ.mfaInfo || []).map((JJ => Ec._fromServerResponse(cJ, JJ)));
            EJ(eJ.mfaPendingCredential, cJ, "internal-error");
            const nJ = ie._fromMfaPendingCredential(eJ.mfaPendingCredential);
            return new he(nJ, sJ, (async JJ => {
              const sJ = await JJ._process(cJ, nJ);
              delete eJ.mfaInfo, delete eJ.mfaPendingCredential;
              const WJ = Object.assign(Object.assign({}, eJ), {
                idToken: sJ.idToken,
                refreshToken: sJ.refreshToken
              });
              switch (ZJ.operationType) {
                case "signIn":
                  const JJ = await ic._fromIdTokenResponse(cJ, ZJ.operationType, WJ);
                  return await cJ._updateCurrentUser(JJ.user), JJ;
                case "reauthenticate":
                  return EJ(ZJ.user, cJ, "internal-error"), ic._forOperation(ZJ.user, ZJ.operationType, WJ);
                default:
                  IJ(cJ, "internal-error")
              }
            }))
          }
          async resolveSignIn(JJ) {
            const ZJ = JJ;
            return this.signInResolver(ZJ)
          }
        }

        function Se(JJ, ZJ) {
          var cJ;
          const sJ = (0, eJ.K)(JJ),
            nJ = ZJ;
          return EJ(ZJ.customData.operationType, sJ, "argument-error"), EJ(null === (cJ = nJ.customData._serverResponse) || void 0 === cJ ? void 0 : cJ.mfaPendingCredential, sJ, "argument-error"), he._fromError(sJ, nJ)
        }
        class Re {
          constructor(JJ) {
            this.user = JJ, this.enrolledFactors = [], JJ._onReload((ZJ => {
              ZJ.mfaInfo && (this.enrolledFactors = ZJ.mfaInfo.map((ZJ => Ec._fromServerResponse(JJ.auth, ZJ))))
            }))
          }
          static _fromUser(JJ) {
            return new Re(JJ)
          }
          async getSession() {
            return ie._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(JJ, ZJ) {
            const cJ = JJ,
              eJ = await this.getSession(),
              sJ = await XJ(this.user, cJ._process(this.user.auth, eJ, ZJ));
            return await this.user._updateTokensIfNecessary(sJ), this.user.reload()
          }
          async unenroll(JJ) {
            const ZJ = "string" === typeof JJ ? JJ : JJ.uid,
              cJ = await this.user.getIdToken();
            try {
              const JJ = await XJ(this.user, (eJ = this.user.auth, sJ = {
                idToken: cJ,
                mfaEnrollmentId: ZJ
              }, uJ(eJ, "POST", "/v2/accounts/mfaEnrollment:withdraw", YJ(eJ, sJ))));
              this.enrolledFactors = this.enrolledFactors.filter((JJ => {
                let {
                  uid: cJ
                } = JJ;
                return cJ !== ZJ
              })), await this.user._updateTokensIfNecessary(JJ), await this.user.reload()
            } catch (nJ) {
              throw nJ
            }
            var eJ, sJ
          }
        }
        const Ce = new WeakMap;

        function te(JJ) {
          const ZJ = (0, eJ.K)(JJ);
          return Ce.has(ZJ) || Ce.set(ZJ, Re._fromUser(ZJ)), Ce.get(ZJ)
        }
        const ge = "__sak";
        class pe {
          constructor(JJ, ZJ) {
            this.storageRetriever = JJ, this.type = ZJ
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(ge, "1"), this.storage.removeItem(ge), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (JJ) {
              return Promise.resolve(!1)
            }
          }
          _set(JJ, ZJ) {
            return this.storage.setItem(JJ, JSON.stringify(ZJ)), Promise.resolve()
          }
          _get(JJ) {
            const ZJ = this.storage.getItem(JJ);
            return Promise.resolve(ZJ ? JSON.parse(ZJ) : null)
          }
          _remove(JJ) {
            return this.storage.removeItem(JJ), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class qe extends pe {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (JJ, ZJ) => this.onStorageEvent(JJ, ZJ), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const JJ = (0, eJ.M)();
              return SZ(JJ) || qZ(JJ)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (JJ) {
                return !1
              }
            }(), this.fallbackToPolling = jZ(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(JJ) {
            for (const ZJ of Object.keys(this.listeners)) {
              const cJ = this.storage.getItem(ZJ),
                eJ = this.localCache[ZJ];
              cJ !== eJ && JJ(ZJ, eJ, cJ)
            }
          }
          onStorageEvent(JJ) {
            let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!JJ.key) return void this.forAllChangedKeys(((JJ, ZJ, cJ) => {
              this.notifyListeners(JJ, cJ)
            }));
            const cJ = JJ.key;
            if (ZJ ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const eJ = this.storage.getItem(cJ);
              if (JJ.newValue !== eJ) null !== JJ.newValue ? this.storage.setItem(cJ, JJ.newValue) : this.storage.removeItem(cJ);
              else if (this.localCache[cJ] === JJ.newValue && !ZJ) return
            }
            const sJ = () => {
                const JJ = this.storage.getItem(cJ);
                (ZJ || this.localCache[cJ] !== JJ) && this.notifyListeners(cJ, JJ)
              },
              nJ = this.storage.getItem(cJ);
            (0, eJ.Y)() && 10 === document.documentMode && nJ !== JJ.newValue && JJ.newValue !== JJ.oldValue ? setTimeout(sJ, 10) : sJ()
          }
          notifyListeners(JJ, ZJ) {
            this.localCache[JJ] = ZJ;
            const cJ = this.listeners[JJ];
            if (cJ)
              for (const eJ of Array.from(cJ)) eJ(ZJ ? JSON.parse(ZJ) : ZJ)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((JJ, ZJ, cJ) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: JJ,
                  oldValue: ZJ,
                  newValue: cJ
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
          _addListener(JJ, ZJ) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[JJ] || (this.listeners[JJ] = new Set, this.localCache[JJ] = this.storage.getItem(JJ)), this.listeners[JJ].add(ZJ)
          }
          _removeListener(JJ, ZJ) {
            this.listeners[JJ] && (this.listeners[JJ].delete(ZJ), 0 === this.listeners[JJ].size && delete this.listeners[JJ]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(JJ, ZJ) {
            await super._set(JJ, ZJ), this.localCache[JJ] = JSON.stringify(ZJ)
          }
          async _get(JJ) {
            const ZJ = await super._get(JJ);
            return this.localCache[JJ] = JSON.stringify(ZJ), ZJ
          }
          async _remove(JJ) {
            await super._remove(JJ), delete this.localCache[JJ]
          }
        }
        qe.type = "LOCAL";
        const je = qe;
        class Ie extends pe {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(JJ, ZJ) {}
          _removeListener(JJ, ZJ) {}
        }
        Ie.type = "SESSION";
        const we = Ie;
        class Le {
          constructor(JJ) {
            this.eventTarget = JJ, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(JJ) {
            const ZJ = this.receivers.find((ZJ => ZJ.isListeningto(JJ)));
            if (ZJ) return ZJ;
            const cJ = new Le(JJ);
            return this.receivers.push(cJ), cJ
          }
          isListeningto(JJ) {
            return this.eventTarget === JJ
          }
          async handleEvent(JJ) {
            const ZJ = JJ,
              {
                eventId: cJ,
                eventType: eJ,
                data: sJ
              } = ZJ.data,
              nJ = this.handlersMap[eJ];
            if (!(null === nJ || void 0 === nJ ? void 0 : nJ.size)) return;
            ZJ.ports[0].postMessage({
              status: "ack",
              eventId: cJ,
              eventType: eJ
            });
            const WJ = Array.from(nJ).map((async JJ => JJ(ZJ.origin, sJ))),
              PJ = await
            function(JJ) {
              return Promise.all(JJ.map((async JJ => {
                try {
                  return {
                    fulfilled: !0,
                    value: await JJ
                  }
                } catch (ZJ) {
                  return {
                    fulfilled: !1,
                    reason: ZJ
                  }
                }
              })))
            }(WJ);
            ZJ.ports[0].postMessage({
              status: "done",
              eventId: cJ,
              eventType: eJ,
              response: PJ
            })
          }
          _subscribe(JJ, ZJ) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[JJ] || (this.handlersMap[JJ] = new Set), this.handlersMap[JJ].add(ZJ)
          }
          _unsubscribe(JJ, ZJ) {
            this.handlersMap[JJ] && ZJ && this.handlersMap[JJ].delete(ZJ), ZJ && 0 !== this.handlersMap[JJ].size || delete this.handlersMap[JJ], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function Ae() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            cJ = "";
          for (let eJ = 0; eJ < ZJ; eJ++) cJ += Math.floor(10 * Math.random());
          return JJ + cJ
        }
        Le.receivers = [];
        class be {
          constructor(JJ) {
            this.target = JJ, this.handlers = new Set
          }
          removeMessageHandler(JJ) {
            JJ.messageChannel && (JJ.messageChannel.port1.removeEventListener("message", JJ.mI), JJ.messageChannel.port1.close()), this.handlers.delete(JJ)
          }
          async _send(JJ, ZJ) {
            let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const eJ = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!eJ) throw new Error("connection_unavailable");
            let sJ, nJ;
            return new Promise(((WJ, PJ) => {
              const xJ = Ae("", 20);
              eJ.port1.start();
              const FJ = setTimeout((() => {
                PJ(new Error("unsupported_event"))
              }), cJ);
              nJ = {
                messageChannel: eJ,
                mI(JJ) {
                  const ZJ = JJ;
                  if (ZJ.data.eventId === xJ) switch (ZJ.data.status) {
                    case "ack":
                      clearTimeout(FJ), sJ = setTimeout((() => {
                        PJ(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(sJ), WJ(ZJ.data.response);
                      break;
                    default:
                      clearTimeout(FJ), clearTimeout(sJ), PJ(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(nJ), eJ.port1.addEventListener("message", nJ.mI), this.target.postMessage({
                eventType: JJ,
                eventId: xJ,
                data: ZJ
              }, [eJ.port2])
            })).finally((() => {
              nJ && this.removeMessageHandler(nJ)
            }))
          }
        }

        function Ee() {
          return window
        }

        function He() {
          return "undefined" !== typeof Ee().WorkerGlobalScope && "function" === typeof Ee().importScripts
        }
        const ae = "firebaseLocalStorageDb",
          ve = "firebaseLocalStorage",
          ze = "fbase_key";
        class Qe {
          constructor(JJ) {
            this.request = JJ
          }
          toPromise() {
            return new Promise(((JJ, ZJ) => {
              this.request.addEventListener("success", (() => {
                JJ(this.request.result)
              })), this.request.addEventListener("error", (() => {
                ZJ(this.request.error)
              }))
            }))
          }
        }

        function Ve(JJ, ZJ) {
          return JJ.transaction([ve], ZJ ? "readwrite" : "readonly").objectStore(ve)
        }

        function Ge() {
          const JJ = indexedDB.open(ae, 1);
          return new Promise(((ZJ, cJ) => {
            JJ.addEventListener("error", (() => {
              cJ(JJ.error)
            })), JJ.addEventListener("upgradeneeded", (() => {
              const ZJ = JJ.result;
              try {
                ZJ.createObjectStore(ve, {
                  keyPath: ze
                })
              } catch (eJ) {
                cJ(eJ)
              }
            })), JJ.addEventListener("success", (async () => {
              const cJ = JJ.result;
              cJ.objectStoreNames.contains(ve) ? ZJ(cJ) : (cJ.close(), await
                function() {
                  const JJ = indexedDB.deleteDatabase(ae);
                  return new Qe(JJ).toPromise()
                }(), ZJ(await Ge()))
            }))
          }))
        }
        async function ke(JJ, ZJ, cJ) {
          const eJ = Ve(JJ, !0).put({
            [ze]: ZJ,
            value: cJ
          });
          return new Qe(eJ).toPromise()
        }

        function de(JJ, ZJ) {
          const cJ = Ve(JJ, !0).delete(ZJ);
          return new Qe(cJ).toPromise()
        }
        class Me {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await Ge()), this.db
          }
          async _withRetries(JJ) {
            let ZJ = 0;
            for (;;) try {
              const ZJ = await this._openDb();
              return await JJ(ZJ)
            } catch (cJ) {
              if (ZJ++ > 3) throw cJ;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return He() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = Le._getInstance(He() ? self : null), this.receiver._subscribe("keyChanged", (async (JJ, ZJ) => ({
              keyProcessed: (await this._poll()).includes(ZJ.key)
            }))), this.receiver._subscribe("ping", (async (JJ, ZJ) => ["keyChanged"]))
          }
          async initializeSender() {
            var JJ, ZJ;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (JJ) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new be(this.activeServiceWorker);
            const cJ = await this.sender._send("ping", {}, 800);
            cJ && (null === (JJ = cJ[0]) || void 0 === JJ ? void 0 : JJ.fulfilled) && (null === (ZJ = cJ[0]) || void 0 === ZJ ? void 0 : ZJ.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(JJ) {
            if (this.sender && this.activeServiceWorker && function() {
                var JJ;
                return (null === (JJ = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === JJ ? void 0 : JJ.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: JJ
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (ZJ) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const JJ = await Ge();
              return await ke(JJ, ge, "1"), await de(JJ, ge), !0
            } catch (JJ) {}
            return !1
          }
          async _withPendingWrite(JJ) {
            this.pendingWrites++;
            try {
              await JJ()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(JJ, ZJ) {
            return this._withPendingWrite((async () => (await this._withRetries((cJ => ke(cJ, JJ, ZJ))), this.localCache[JJ] = ZJ, this.notifyServiceWorker(JJ))))
          }
          async _get(JJ) {
            const ZJ = await this._withRetries((ZJ => async function(JJ, ZJ) {
              const cJ = Ve(JJ, !1).get(ZJ),
                eJ = await new Qe(cJ).toPromise();
              return void 0 === eJ ? null : eJ.value
            }(ZJ, JJ)));
            return this.localCache[JJ] = ZJ, ZJ
          }
          async _remove(JJ) {
            return this._withPendingWrite((async () => (await this._withRetries((ZJ => de(ZJ, JJ))), delete this.localCache[JJ], this.notifyServiceWorker(JJ))))
          }
          async _poll() {
            const JJ = await this._withRetries((JJ => {
              const ZJ = Ve(JJ, !1).getAll();
              return new Qe(ZJ).toPromise()
            }));
            if (!JJ) return [];
            if (0 !== this.pendingWrites) return [];
            const ZJ = [],
              cJ = new Set;
            for (const {
                fbase_key: eJ,
                value: sJ
              }
              of JJ) cJ.add(eJ), JSON.stringify(this.localCache[eJ]) !== JSON.stringify(sJ) && (this.notifyListeners(eJ, sJ), ZJ.push(eJ));
            for (const eJ of Object.keys(this.localCache)) this.localCache[eJ] && !cJ.has(eJ) && (this.notifyListeners(eJ, null), ZJ.push(eJ));
            return ZJ
          }
          notifyListeners(JJ, ZJ) {
            this.localCache[JJ] = ZJ;
            const cJ = this.listeners[JJ];
            if (cJ)
              for (const eJ of Array.from(cJ)) eJ(ZJ)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(JJ, ZJ) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[JJ] || (this.listeners[JJ] = new Set, this._get(JJ)), this.listeners[JJ].add(ZJ)
          }
          _removeListener(JJ, ZJ) {
            this.listeners[JJ] && (this.listeners[JJ].delete(ZJ), 0 === this.listeners[JJ].size && delete this.listeners[JJ]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        Me.type = "LOCAL";
        const Ye = Me;
        const ue = 1e12;
        class Oe {
          constructor(JJ) {
            this.auth = JJ, this.counter = ue, this._widgets = new Map
          }
          render(JJ, ZJ) {
            const cJ = this.counter;
            return this._widgets.set(cJ, new Ke(JJ, this.auth.name, ZJ || {})), this.counter++, cJ
          }
          reset(JJ) {
            var ZJ;
            const cJ = JJ || ue;
            null === (ZJ = this._widgets.get(cJ)) || void 0 === ZJ || ZJ.delete(), this._widgets.delete(cJ)
          }
          getResponse(JJ) {
            var ZJ;
            const cJ = JJ || ue;
            return (null === (ZJ = this._widgets.get(cJ)) || void 0 === ZJ ? void 0 : ZJ.getResponse()) || ""
          }
          async execute(JJ) {
            var ZJ;
            const cJ = JJ || ue;
            return null === (ZJ = this._widgets.get(cJ)) || void 0 === ZJ || ZJ.execute(), ""
          }
        }
        class Ke {
          constructor(JJ, ZJ, cJ) {
            this.params = cJ, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const eJ = "string" === typeof JJ ? document.getElementById(JJ) : JJ;
            EJ(eJ, "argument-error", {
              appName: ZJ
            }), this.container = eJ, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(JJ) {
                const ZJ = [],
                  cJ = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let eJ = 0; eJ < JJ; eJ++) ZJ.push(cJ.charAt(Math.floor(Math.random() * cJ.length)));
                return ZJ.join("")
              }(50);
              const {
                callback: JJ,
                "expired-callback": ZJ
              } = this.params;
              if (JJ) try {
                JJ(this.responseToken)
              } catch (cJ) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, ZJ) try {
                  ZJ()
                } catch (cJ) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const le = HZ("rcb"),
          Ne = new VJ(3e4, 6e4);
        class ye {
          constructor() {
            var JJ;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (JJ = Ee().grecaptcha) || void 0 === JJ ? void 0 : JJ.render)
          }
          load(JJ) {
            let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return EJ(function(JJ) {
              return JJ.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(JJ)
            }(ZJ), JJ, "argument-error"), this.shouldResolveImmediately(ZJ) && LZ(Ee().grecaptcha) ? Promise.resolve(Ee().grecaptcha) : new Promise(((cJ, sJ) => {
              const nJ = Ee().setTimeout((() => {
                sJ(wJ(JJ, "network-request-failed"))
              }), Ne.get());
              Ee()[le] = () => {
                Ee().clearTimeout(nJ), delete Ee()[le];
                const eJ = Ee().grecaptcha;
                if (!eJ || !LZ(eJ)) return void sJ(wJ(JJ, "internal-error"));
                const WJ = eJ.render;
                eJ.render = (JJ, ZJ) => {
                  const cJ = WJ(JJ, ZJ);
                  return this.counter++, cJ
                }, this.hostLanguage = ZJ, cJ(eJ)
              };
              EZ(`https://www.google.com/recaptcha/api.js??${(0,eJ.jb)({onload:le,render:"explicit",hl:ZJ})}`).catch((() => {
                clearTimeout(nJ), sJ(wJ(JJ, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(JJ) {
            var ZJ;
            return !!(null === (ZJ = Ee().grecaptcha) || void 0 === ZJ ? void 0 : ZJ.render) && (JJ === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class De {
          async load(JJ) {
            return new Oe(JJ)
          }
          clearedOneInstance() {}
        }
        const Be = "recaptcha",
          re = {
            theme: "light",
            type: "image"
          };
        class me {
          constructor(JJ) {
            let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, re),
              cJ = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = ZJ, this.type = Be, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = VZ(cJ), this.isInvisible = "invisible" === this.parameters.size, EJ("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const eJ = "string" === typeof JJ ? document.getElementById(JJ) : JJ;
            EJ(eJ, this.auth, "argument-error"), this.container = eJ, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new De : new ye, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const JJ = await this.render(),
              ZJ = this.getAssertedRecaptcha(),
              cJ = ZJ.getResponse(JJ);
            return cJ || new Promise((cJ => {
              const eJ = JJ => {
                JJ && (this.tokenChangeListeners.delete(eJ), cJ(JJ))
              };
              this.tokenChangeListeners.add(eJ), this.isInvisible && ZJ.execute(JJ)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (JJ) {
              return Promise.reject(JJ)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((JJ => {
              throw this.renderPromise = null, JJ
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((JJ => {
              this.container.removeChild(JJ)
            }))
          }
          validateStartingState() {
            EJ(!this.parameters.sitekey, this.auth, "argument-error"), EJ(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), EJ("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(JJ) {
            return ZJ => {
              if (this.tokenChangeListeners.forEach((JJ => JJ(ZJ))), "function" === typeof JJ) JJ(ZJ);
              else if ("string" === typeof JJ) {
                const cJ = Ee()[JJ];
                "function" === typeof cJ && cJ(ZJ)
              }
            }
          }
          assertNotDestroyed() {
            EJ(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let JJ = this.container;
              if (!this.isInvisible) {
                const ZJ = document.createElement("div");
                JJ.appendChild(ZJ), JJ = ZJ
              }
              this.widgetId = this.getAssertedRecaptcha().render(JJ, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            EJ(zJ() && !He(), this.auth, "internal-error"), await
            function() {
              let JJ = null;
              return new Promise((ZJ => {
                "complete" !== document.readyState ? (JJ = () => ZJ(), window.addEventListener("load", JJ)) : ZJ()
              })).catch((ZJ => {
                throw JJ && window.removeEventListener("load", JJ), ZJ
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const JJ = await async function(JJ) {
              return (await uJ(JJ, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            EJ(JJ, this.auth, "internal-error"), this.parameters.sitekey = JJ
          }
          getAssertedRecaptcha() {
            return EJ(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class fe {
          constructor(JJ, ZJ) {
            this.verificationId = JJ, this.onConfirmation = ZJ
          }
          confirm(JJ) {
            const ZJ = XZ._fromVerification(this.verificationId, JJ);
            return this.onConfirmation(ZJ)
          }
        }
        async function Xe(JJ, ZJ, cJ) {
          const sJ = VZ(JJ),
            nJ = await oe(sJ, ZJ, (0, eJ.K)(cJ));
          return new fe(nJ, (JJ => wc(sJ, JJ)))
        }
        async function Ue(JJ, ZJ, cJ) {
          const sJ = (0, eJ.K)(JJ);
          await qc(!1, sJ, "phone");
          const nJ = await oe(sJ.auth, ZJ, (0, eJ.K)(cJ));
          return new fe(nJ, (JJ => Lc(sJ, JJ)))
        }
        async function Te(JJ, ZJ, cJ) {
          const sJ = (0, eJ.K)(JJ),
            nJ = await oe(sJ.auth, ZJ, (0, eJ.K)(cJ));
          return new fe(nJ, (JJ => Ac(sJ, JJ)))
        }
        async function oe(JJ, ZJ, cJ) {
          var eJ;
          const sJ = await cJ.verify();
          try {
            let nJ;
            if (EJ("string" === typeof sJ, JJ, "argument-error"), EJ(cJ.type === Be, JJ, "argument-error"), nJ = "string" === typeof ZJ ? {
                phoneNumber: ZJ
              } : ZJ, "session" in nJ) {
              const ZJ = nJ.session;
              if ("phoneNumber" in nJ) {
                EJ("enroll" === ZJ.type, JJ, "internal-error");
                const cJ = await
                function(JJ, ZJ) {
                  return uJ(JJ, "POST", "/v2/accounts/mfaEnrollment:start", YJ(JJ, ZJ))
                }(JJ, {
                  idToken: ZJ.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: nJ.phoneNumber,
                    recaptchaToken: sJ
                  }
                });
                return cJ.phoneSessionInfo.sessionInfo
              } {
                EJ("signin" === ZJ.type, JJ, "internal-error");
                const cJ = (null === (eJ = nJ.multiFactorHint) || void 0 === eJ ? void 0 : eJ.uid) || nJ.multiFactorUid;
                EJ(cJ, JJ, "missing-multi-factor-info");
                const WJ = await
                function(JJ, ZJ) {
                  return uJ(JJ, "POST", "/v2/accounts/mfaSignIn:start", YJ(JJ, ZJ))
                }(JJ, {
                  mfaPendingCredential: ZJ.credential,
                  mfaEnrollmentId: cJ,
                  phoneSignInInfo: {
                    recaptchaToken: sJ
                  }
                });
                return WJ.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: ZJ
              } = await async function(JJ, ZJ) {
                return uJ(JJ, "POST", "/v1/accounts:sendVerificationCode", YJ(JJ, ZJ))
              }(JJ, {
                phoneNumber: nJ.phoneNumber,
                recaptchaToken: sJ
              });
              return ZJ
            }
          } finally {
            cJ._reset()
          }
        }
        async function Zs(JJ, ZJ) {
          await pc((0, eJ.K)(JJ), ZJ)
        }
        class cs {
          constructor(JJ) {
            this.providerId = cs.PROVIDER_ID, this.auth = VZ(JJ)
          }
          verifyPhoneNumber(JJ, ZJ) {
            return oe(this.auth, JJ, (0, eJ.K)(ZJ))
          }
          static credential(JJ, ZJ) {
            return XZ._fromVerification(JJ, ZJ)
          }
          static credentialFromResult(JJ) {
            const ZJ = JJ;
            return cs.credentialFromTaggedObject(ZJ)
          }
          static credentialFromError(JJ) {
            return cs.credentialFromTaggedObject(JJ.customData || {})
          }
          static credentialFromTaggedObject(JJ) {
            let {
              _tokenResponse: ZJ
            } = JJ;
            if (!ZJ) return null;
            const {
              phoneNumber: cJ,
              temporaryProof: eJ
            } = ZJ;
            return cJ && eJ ? XZ._fromTokenResponse(cJ, eJ) : null
          }
        }

        function es(JJ, ZJ) {
          return ZJ ? nZ(ZJ) : (EJ(JJ._popupRedirectResolver, JJ, "argument-error"), JJ._popupRedirectResolver)
        }
        cs.PROVIDER_ID = "phone", cs.PHONE_SIGN_IN_METHOD = "phone";
        class ss extends uZ {
          constructor(JJ) {
            super("custom", "custom"), this.params = JJ
          }
          _getIdTokenResponse(JJ) {
            return rZ(JJ, this._buildIdpRequest())
          }
          _linkToIdToken(JJ, ZJ) {
            return rZ(JJ, this._buildIdpRequest(ZJ))
          }
          _getReauthenticationResolver(JJ) {
            return rZ(JJ, this._buildIdpRequest())
          }
          _buildIdpRequest(JJ) {
            const ZJ = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return JJ && (ZJ.idToken = JJ), ZJ
          }
        }

        function ns(JJ) {
          return Ic(JJ.auth, new ss(JJ), JJ.bypassAuthState)
        }

        function Ws(JJ) {
          const {
            auth: ZJ,
            user: cJ
          } = JJ;
          return EJ(cJ, ZJ, "internal-error"), jc(cJ, new ss(JJ), JJ.bypassAuthState)
        }
        async function Ps(JJ) {
          const {
            auth: ZJ,
            user: cJ
          } = JJ;
          return EJ(cJ, ZJ, "internal-error"), pc(cJ, new ss(JJ), JJ.bypassAuthState)
        }
        class xs {
          constructor(JJ, ZJ, cJ, eJ) {
            let sJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = JJ, this.resolver = cJ, this.user = eJ, this.bypassAuthState = sJ, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(ZJ) ? ZJ : [ZJ]
          }
          execute() {
            return new Promise((async (JJ, ZJ) => {
              this.pendingPromise = {
                resolve: JJ,
                reject: ZJ
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (cJ) {
                this.reject(cJ)
              }
            }))
          }
          async onAuthEvent(JJ) {
            const {
              urlResponse: ZJ,
              sessionId: cJ,
              postBody: eJ,
              tenantId: sJ,
              error: nJ,
              type: WJ
            } = JJ;
            if (nJ) return void this.reject(nJ);
            const PJ = {
              auth: this.auth,
              requestUri: ZJ,
              sessionId: cJ,
              tenantId: sJ || void 0,
              postBody: eJ || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(WJ)(PJ))
            } catch (xJ) {
              this.reject(xJ)
            }
          }
          onError(JJ) {
            this.reject(JJ)
          }
          getIdpTask(JJ) {
            switch (JJ) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return ns;
              case "linkViaPopup":
              case "linkViaRedirect":
                return Ps;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return Ws;
              default:
                IJ(this.auth, "internal-error")
            }
          }
          resolve(JJ) {
            aJ(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(JJ), this.unregisterAndCleanUp()
          }
          reject(JJ) {
            aJ(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(JJ), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const Fs = new VJ(2e3, 1e4);
        async function is(JJ, ZJ, cJ) {
          const eJ = VZ(JJ);
          AJ(JJ, ZJ, Jc);
          const sJ = es(eJ, cJ);
          return new Rs(eJ, "signInViaPopup", ZJ, sJ).executeNotNull()
        }
        async function hs(JJ, ZJ, cJ) {
          const sJ = (0, eJ.K)(JJ);
          AJ(sJ.auth, ZJ, Jc);
          const nJ = es(sJ.auth, cJ);
          return new Rs(sJ.auth, "reauthViaPopup", ZJ, nJ, sJ).executeNotNull()
        }
        async function Ss(JJ, ZJ, cJ) {
          const sJ = (0, eJ.K)(JJ);
          AJ(sJ.auth, ZJ, Jc);
          const nJ = es(sJ.auth, cJ);
          return new Rs(sJ.auth, "linkViaPopup", ZJ, nJ, sJ).executeNotNull()
        }
        class Rs extends xs {
          constructor(JJ, ZJ, cJ, eJ, sJ) {
            super(JJ, ZJ, eJ, sJ), this.provider = cJ, this.authWindow = null, this.pollId = null, Rs.currentPopupAction && Rs.currentPopupAction.cancel(), Rs.currentPopupAction = this
          }
          async executeNotNull() {
            const JJ = await this.execute();
            return EJ(JJ, this.auth, "internal-error"), JJ
          }
          async onExecution() {
            aJ(1 === this.filter.length, "Popup operations only handle one event");
            const JJ = Ae();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], JJ), this.authWindow.associatedEvent = JJ, this.resolver._originValidation(this.auth).catch((JJ => {
              this.reject(JJ)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (JJ => {
              JJ || this.reject(wJ(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var JJ;
            return (null === (JJ = this.authWindow) || void 0 === JJ ? void 0 : JJ.associatedEvent) || null
          }
          cancel() {
            this.reject(wJ(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, Rs.currentPopupAction = null
          }
          pollUserCancellation() {
            const JJ = () => {
              var ZJ, cJ;
              (null === (cJ = null === (ZJ = this.authWindow) || void 0 === ZJ ? void 0 : ZJ.window) || void 0 === cJ ? void 0 : cJ.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(wJ(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(JJ, Fs.get())
            };
            JJ()
          }
        }
        Rs.currentPopupAction = null;
        const Cs = "pendingRedirect",
          ts = new Map;
        class gs extends xs {
          constructor(JJ, ZJ) {
            super(JJ, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], ZJ, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let JJ = ts.get(this.auth._key());
            if (!JJ) {
              try {
                const ZJ = await async function(JJ, ZJ) {
                  const cJ = ws(ZJ),
                    eJ = Is(JJ);
                  if (!await eJ._isAvailable()) return !1;
                  const sJ = "true" === await eJ._get(cJ);
                  return await eJ._remove(cJ), sJ
                }(this.resolver, this.auth) ? await super.execute() : null;
                JJ = () => Promise.resolve(ZJ)
              } catch (ZJ) {
                JJ = () => Promise.reject(ZJ)
              }
              ts.set(this.auth._key(), JJ)
            }
            return this.bypassAuthState || ts.set(this.auth._key(), (() => Promise.resolve(null))), JJ()
          }
          async onAuthEvent(JJ) {
            if ("signInViaRedirect" === JJ.type) return super.onAuthEvent(JJ);
            if ("unknown" !== JJ.type) {
              if (JJ.eventId) {
                const ZJ = await this.auth._redirectUserForId(JJ.eventId);
                if (ZJ) return this.user = ZJ, super.onAuthEvent(JJ);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function ps(JJ, ZJ) {
          return Is(JJ)._set(ws(ZJ), "true")
        }

        function qs(JJ, ZJ) {
          ts.set(JJ._key(), ZJ)
        }

        function Is(JJ) {
          return nZ(JJ._redirectPersistence)
        }

        function ws(JJ) {
          return xZ(Cs, JJ.config.apiKey, JJ.name)
        }

        function Ls(JJ, ZJ, cJ) {
          return async function(JJ, ZJ, cJ) {
            const eJ = VZ(JJ);
            AJ(JJ, ZJ, Jc), await eJ._initializationPromise;
            const sJ = es(eJ, cJ);
            return await ps(sJ, eJ), sJ._openRedirect(eJ, ZJ, "signInViaRedirect")
          }(JJ, ZJ, cJ)
        }

        function As(JJ, ZJ, cJ) {
          return async function(JJ, ZJ, cJ) {
            const sJ = (0, eJ.K)(JJ);
            AJ(sJ.auth, ZJ, Jc), await sJ.auth._initializationPromise;
            const nJ = es(sJ.auth, cJ);
            await ps(nJ, sJ.auth);
            const WJ = await as(sJ);
            return nJ._openRedirect(sJ.auth, ZJ, "reauthViaRedirect", WJ)
          }(JJ, ZJ, cJ)
        }

        function bs(JJ, ZJ, cJ) {
          return async function(JJ, ZJ, cJ) {
            const sJ = (0, eJ.K)(JJ);
            AJ(sJ.auth, ZJ, Jc), await sJ.auth._initializationPromise;
            const nJ = es(sJ.auth, cJ);
            await qc(!1, sJ, ZJ.providerId), await ps(nJ, sJ.auth);
            const WJ = await as(sJ);
            return nJ._openRedirect(sJ.auth, ZJ, "linkViaRedirect", WJ)
          }(JJ, ZJ, cJ)
        }
        async function Es(JJ, ZJ) {
          return await VZ(JJ)._initializationPromise, Hs(JJ, ZJ, !1)
        }
        async function Hs(JJ, ZJ) {
          let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const eJ = VZ(JJ),
            sJ = es(eJ, ZJ),
            nJ = new gs(eJ, sJ, cJ),
            WJ = await nJ.execute();
          return WJ && !cJ && (delete WJ.user._redirectEventId, await eJ._persistUserIfCurrent(WJ.user), await eJ._setRedirectUser(null, ZJ)), WJ
        }
        async function as(JJ) {
          const ZJ = Ae(`${JJ.uid}:::`);
          return JJ._redirectEventId = ZJ, await JJ.auth._setRedirectUser(JJ), await JJ.auth._persistUserIfCurrent(JJ), ZJ
        }
        class vs {
          constructor(JJ) {
            this.auth = JJ, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(JJ) {
            this.consumers.add(JJ), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, JJ) && (this.sendToConsumer(this.queuedRedirectEvent, JJ), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(JJ) {
            this.consumers.delete(JJ)
          }
          onEvent(JJ) {
            if (this.hasEventBeenHandled(JJ)) return !1;
            let ZJ = !1;
            return this.consumers.forEach((cJ => {
              this.isEventForConsumer(JJ, cJ) && (ZJ = !0, this.sendToConsumer(JJ, cJ), this.saveEventToCache(JJ))
            })), this.hasHandledPotentialRedirect || ! function(JJ) {
              switch (JJ.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return Qs(JJ);
                default:
                  return !1
              }
            }(JJ) || (this.hasHandledPotentialRedirect = !0, ZJ || (this.queuedRedirectEvent = JJ, ZJ = !0)), ZJ
          }
          sendToConsumer(JJ, ZJ) {
            var cJ;
            if (JJ.error && !Qs(JJ)) {
              const eJ = (null === (cJ = JJ.error.code) || void 0 === cJ ? void 0 : cJ.split("auth/")[1]) || "internal-error";
              ZJ.onError(wJ(this.auth, eJ))
            } else ZJ.onAuthEvent(JJ)
          }
          isEventForConsumer(JJ, ZJ) {
            const cJ = null === ZJ.eventId || !!JJ.eventId && JJ.eventId === ZJ.eventId;
            return ZJ.filter.includes(JJ.type) && cJ
          }
          hasEventBeenHandled(JJ) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(zs(JJ))
          }
          saveEventToCache(JJ) {
            this.cachedEventUids.add(zs(JJ)), this.lastProcessedEventTime = Date.now()
          }
        }

        function zs(JJ) {
          return [JJ.type, JJ.eventId, JJ.sessionId, JJ.tenantId].filter((JJ => JJ)).join("-")
        }

        function Qs(JJ) {
          let {
            type: ZJ,
            error: cJ
          } = JJ;
          return "unknown" === ZJ && "auth/no-auth-event" === (null === cJ || void 0 === cJ ? void 0 : cJ.code)
        }
        const Vs = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          Gs = /^https?/;
        async function ks(JJ) {
          if (JJ.config.emulator) return;
          const {
            authorizedDomains: ZJ
          } = await async function(JJ) {
            return uJ(JJ, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(JJ);
          for (const eJ of ZJ) try {
            if (ds(eJ)) return
          } catch (cJ) {}
          IJ(JJ, "unauthorized-domain")
        }

        function ds(JJ) {
          const ZJ = vJ(),
            {
              protocol: cJ,
              hostname: eJ
            } = new URL(ZJ);
          if (JJ.startsWith("chrome-extension://")) {
            const sJ = new URL(JJ);
            return "" === sJ.hostname && "" === eJ ? "chrome-extension:" === cJ && JJ.replace("chrome-extension://", "") === ZJ.replace("chrome-extension://", "") : "chrome-extension:" === cJ && sJ.hostname === eJ
          }
          if (!Gs.test(cJ)) return !1;
          if (Vs.test(JJ)) return eJ === JJ;
          const sJ = JJ.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + sJ + "|" + sJ + ")$", "i").test(eJ)
        }
        const Ms = new VJ(3e4, 6e4);

        function Ys() {
          const JJ = Ee().___jsl;
          if (null === JJ || void 0 === JJ ? void 0 : JJ.H)
            for (const ZJ of Object.keys(JJ.H))
              if (JJ.H[ZJ].r = JJ.H[ZJ].r || [], JJ.H[ZJ].L = JJ.H[ZJ].L || [], JJ.H[ZJ].r = [...JJ.H[ZJ].L], JJ.CP)
                for (let cJ = 0; cJ < JJ.CP.length; cJ++) JJ.CP[cJ] = null
        }
        let us = null;

        function Os(JJ) {
          return us = us || function(JJ) {
            return new Promise(((ZJ, cJ) => {
              var eJ, sJ, nJ;

              function WJ() {
                Ys(), gapi.load("gapi.iframes", {
                  callback: () => {
                    ZJ(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    Ys(), cJ(wJ(JJ, "network-request-failed"))
                  },
                  timeout: Ms.get()
                })
              }
              if (null === (sJ = null === (eJ = Ee().gapi) || void 0 === eJ ? void 0 : eJ.iframes) || void 0 === sJ ? void 0 : sJ.Iframe) ZJ(gapi.iframes.getContext());
              else {
                if (!(null === (nJ = Ee().gapi) || void 0 === nJ ? void 0 : nJ.load)) {
                  const ZJ = HZ("iframefcb");
                  return Ee()[ZJ] = () => {
                    gapi.load ? WJ() : cJ(wJ(JJ, "network-request-failed"))
                  }, EZ(`https://apis.google.com/js/api.js?onload=${ZJ}`).catch((JJ => cJ(JJ)))
                }
                WJ()
              }
            })).catch((JJ => {
              throw us = null, JJ
            }))
          }(JJ), us
        }
        const Ks = new VJ(5e3, 15e3),
          ls = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          Ns = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function ys(JJ) {
          const ZJ = JJ.config;
          EJ(ZJ.authDomain, JJ, "auth-domain-config-required");
          const cJ = ZJ.emulator ? GJ(ZJ, "emulator/auth/iframe") : `https://${JJ.config.authDomain}/__/auth/iframe`,
            nJ = {
              apiKey: ZJ.apiKey,
              appName: JJ.name,
              v: sJ.h
            },
            WJ = Ns.get(JJ.config.apiHost);
          WJ && (nJ.eid = WJ);
          const PJ = JJ._getFrameworks();
          return PJ.length && (nJ.fw = PJ.join(",")), `${cJ}?${(0,eJ.jb)(nJ).slice(1)}`
        }
        const Ds = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class Bs {
          constructor(JJ) {
            this.window = JJ, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (JJ) {}
          }
        }

        function rs(JJ, ZJ, cJ) {
          let sJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            nJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const WJ = Math.max((window.screen.availHeight - nJ) / 2, 0).toString(),
            PJ = Math.max((window.screen.availWidth - sJ) / 2, 0).toString();
          let xJ = "";
          const FJ = Object.assign(Object.assign({}, Ds), {
              width: sJ.toString(),
              height: nJ.toString(),
              top: WJ,
              left: PJ
            }),
            iJ = (0, eJ.M)().toLowerCase();
          cJ && (xJ = RZ(iJ) ? "_blank" : cJ), hZ(iJ) && (ZJ = ZJ || "http://localhost", FJ.scrollbars = "yes");
          const hJ = Object.entries(FJ).reduce(((JJ, ZJ) => {
            let [cJ, eJ] = ZJ;
            return `${JJ}${cJ}=${eJ},`
          }), "");
          if (function() {
              var JJ;
              return qZ(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, eJ.M)()) && !!(null === (JJ = window.navigator) || void 0 === JJ ? void 0 : JJ.standalone)
            }(iJ) && "_self" !== xJ) return function(JJ, ZJ) {
            const cJ = document.createElement("a");
            cJ.href = JJ, cJ.target = ZJ;
            const eJ = document.createEvent("MouseEvent");
            eJ.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), cJ.dispatchEvent(eJ)
          }(ZJ || "", xJ), new Bs(null);
          const SJ = window.open(ZJ || "", xJ, hJ);
          EJ(SJ, JJ, "popup-blocked");
          try {
            SJ.focus()
          } catch (RJ) {}
          return new Bs(SJ)
        }
        const ms = "__/auth/handler",
          fs = "emulator/auth/handler",
          Xs = encodeURIComponent("fac");
        async function Us(JJ, ZJ, cJ, nJ, WJ, PJ) {
            EJ(JJ.config.authDomain, JJ, "auth-domain-config-required"), EJ(JJ.config.apiKey, JJ, "invalid-api-key");
            const xJ = {
              apiKey: JJ.config.apiKey,
              appName: JJ.name,
              authType: cJ,
              redirectUrl: nJ,
              v: sJ.h,
              eventId: WJ
            };
            if (ZJ instanceof Jc) {
              ZJ.setDefaultLanguage(JJ.languageCode), xJ.providerId = ZJ.providerId || "", (0, eJ.U)(ZJ.getCustomParameters()) || (xJ.customParameters = JSON.stringify(ZJ.getCustomParameters()));
              for (const [JJ, ZJ] of Object.entries(PJ || {})) xJ[JJ] = ZJ
            }
            if (ZJ instanceof Zc) {
              const JJ = ZJ.getScopes().filter((JJ => "" !== JJ));
              JJ.length > 0 && (xJ.scopes = JJ.join(","))
            }
            JJ.tenantId && (xJ.tid = JJ.tenantId);
            const FJ = xJ;
            for (const eJ of Object.keys(FJ)) void 0 === FJ[eJ] && delete FJ[eJ];
            const iJ = await JJ._getAppCheckToken(),
              hJ = iJ ? `#${Xs}=${encodeURIComponent(iJ)}` : "";
            return `${function(JJ){let{config:ZJ}=JJ;if(!ZJ.emulator)return`
            https: //${ZJ.authDomain}/${ms}`;return GJ(ZJ,fs)}(JJ)}?${(0,eJ.jb)(FJ).slice(1)}${hJ}`}const Ts="webStorageSupport";const os=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=we,this._completeRedirectFn=Hs,this._overrideRedirectResult=qs}async _openPopup(JJ,ZJ,cJ,eJ){var sJ;aJ(null===(sJ=this.eventManagers[JJ._key()])||void 0===sJ?void 0:sJ.manager,"_initialize() not called before _openPopup()");return rs(JJ,await Us(JJ,ZJ,cJ,vJ(),eJ),Ae())}async _openRedirect(JJ,ZJ,cJ,eJ){await this._originValidation(JJ);return function(JJ){Ee().location.href=JJ}(await Us(JJ,ZJ,cJ,vJ(),eJ)),new Promise((()=>{}))}_initialize(JJ){const ZJ=JJ._key();if(this.eventManagers[ZJ]){const{manager:JJ,promise:cJ}=this.eventManagers[ZJ];return JJ?Promise.resolve(JJ):(aJ(cJ,"If manager is not set, promise should be"),cJ)}const cJ=this.initAndGetManager(JJ);return this.eventManagers[ZJ]={promise:cJ},cJ.catch((()=>{delete this.eventManagers[ZJ]})),cJ}async initAndGetManager(JJ){const ZJ=await async function(JJ){const ZJ=await Os(JJ),cJ=Ee().gapi;return EJ(cJ,JJ,"internal-error"),ZJ.open({where:document.body,url:ys(JJ),messageHandlersFilter:cJ.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:ls,dontclear:!0},(ZJ=>new Promise((async(cJ,eJ)=>{await ZJ.restyle({setHideOnLeave:!1});const sJ=wJ(JJ,"network-request-failed"),nJ=Ee().setTimeout((()=>{eJ(sJ)}),Ks.get());function WJ(){Ee().clearTimeout(nJ),cJ(ZJ)}ZJ.ping(WJ).then(WJ,(()=>{eJ(sJ)}))}))))}(JJ),cJ=new vs(JJ);return ZJ.register("authEvent",(ZJ=>{EJ(null===ZJ||void 0===ZJ?void 0:ZJ.authEvent,JJ,"invalid-auth-event");return{status:cJ.onEvent(ZJ.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[JJ._key()]={manager:cJ},this.iframes[JJ._key()]=ZJ,cJ}_isIframeWebStorageSupported(JJ,ZJ){this.iframes[JJ._key()].send(Ts,{type:Ts},(cJ=>{var eJ;const sJ=null===(eJ=null===cJ||void 0===cJ?void 0:cJ[0])||void 0===eJ?void 0:eJ[Ts];void 0!==sJ&&ZJ(!!sJ),IJ(JJ,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(JJ){const ZJ=JJ._key();return this.originValidationPromises[ZJ]||(this.originValidationPromises[ZJ]=ks(JJ)),this.originValidationPromises[ZJ]}get _shouldInitProactively(){return jZ()||SZ()||qZ()}};class Jn{constructor(JJ){this.factorId=JJ}_process(JJ,ZJ,cJ){switch(ZJ.type){case"enroll":return this._finalizeEnroll(JJ,ZJ.credential,cJ);case"signin":return this._finalizeSignIn(JJ,ZJ.credential);default:return HJ("unexpected MultiFactorSessionType")}}}class Zn extends Jn{constructor(JJ){super("phone"),this.credential=JJ}static _fromCredential(JJ){return new Zn(JJ)}_finalizeEnroll(JJ,ZJ,cJ){return function(JJ,ZJ){return uJ(JJ,"POST","/v2/accounts/mfaEnrollment:finalize",YJ(JJ,ZJ))}(JJ,{idToken:ZJ,displayName:cJ,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(JJ,ZJ){return function(JJ,ZJ){return uJ(JJ,"POST","/v2/accounts/mfaSignIn:finalize",YJ(JJ,ZJ))}(JJ,{mfaPendingCredential:ZJ,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class cn{constructor(){}static assertion(JJ){return Zn._fromCredential(JJ)}}cn.FACTOR_ID="phone";class en{static assertionForEnrollment(JJ,ZJ){return sn._fromSecret(JJ,ZJ)}static assertionForSignIn(JJ,ZJ){return sn._fromEnrollmentId(JJ,ZJ)}static async generateSecret(JJ){const ZJ=JJ;EJ("undefined"!==typeof ZJ.auth,"internal-error");const cJ=await(eJ=ZJ.auth,sJ={idToken:ZJ.credential,totpEnrollmentInfo:{}},uJ(eJ,"POST","/v2/accounts/mfaEnrollment:start",YJ(eJ,sJ)));var eJ,sJ;return nn._fromStartTotpMfaEnrollmentResponse(cJ,ZJ.auth)}}en.FACTOR_ID="totp";class sn extends Jn{constructor(JJ,ZJ,cJ){super("totp"),this.otp=JJ,this.enrollmentId=ZJ,this.secret=cJ}static _fromSecret(JJ,ZJ){return new sn(ZJ,void 0,JJ)}static _fromEnrollmentId(JJ,ZJ){return new sn(ZJ,JJ)}async _finalizeEnroll(JJ,ZJ,cJ){return EJ("undefined"!==typeof this.secret,JJ,"argument-error"),function(JJ,ZJ){return uJ(JJ,"POST","/v2/accounts/mfaEnrollment:finalize",YJ(JJ,ZJ))}(JJ,{idToken:ZJ,displayName:cJ,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(JJ,ZJ){EJ(void 0!==this.enrollmentId&&void 0!==this.otp,JJ,"argument-error");const cJ={verificationCode:this.otp};return function(JJ,ZJ){return uJ(JJ,"POST","/v2/accounts/mfaSignIn:finalize",YJ(JJ,ZJ))}(JJ,{mfaPendingCredential:ZJ,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:cJ})}}class nn{constructor(JJ,ZJ,cJ,eJ,sJ,nJ,WJ){this.sessionInfo=nJ,this.auth=WJ,this.secretKey=JJ,this.hashingAlgorithm=ZJ,this.codeLength=cJ,this.codeIntervalSeconds=eJ,this.enrollmentCompletionDeadline=sJ}static _fromStartTotpMfaEnrollmentResponse(JJ,ZJ){return new nn(JJ.totpSessionInfo.sharedSecretKey,JJ.totpSessionInfo.hashingAlgorithm,JJ.totpSessionInfo.verificationCodeLength,JJ.totpSessionInfo.periodSec,new Date(JJ.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),JJ.totpSessionInfo.sessionInfo,ZJ)}_makeTotpVerificationInfo(JJ){return{sessionInfo:this.sessionInfo,verificationCode:JJ}}generateQrCodeUrl(JJ,ZJ){var cJ;let eJ=!1;return(Wn(JJ)||Wn(ZJ))&&(eJ=!0),eJ&&(Wn(JJ)&&(JJ=(null===(cJ=this.auth.currentUser)||void 0===cJ?void 0:cJ.email)||"unknownuser"),Wn(ZJ)&&(ZJ=this.auth.name)),`otpauth://totp/${ZJ}:${JJ}?secret=${this.secretKey}&issuer=${ZJ}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function Wn(JJ){return"undefined"===typeof JJ||0===(null===JJ||void 0===JJ?void 0:JJ.length)}var Pn="@firebase/auth",xn="0.23.2";class Fn{constructor(JJ){this.auth=JJ,this.internalListeners=new Map}getUid(){var JJ;return this.assertAuthConfigured(),(null===(JJ=this.auth.currentUser)||void 0===JJ?void 0:JJ.uid)||null}async getToken(JJ){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(JJ)}}addAuthTokenListener(JJ){if(this.assertAuthConfigured(),this.internalListeners.has(JJ))return;const ZJ=this.auth.onIdTokenChanged((ZJ=>{JJ((null===ZJ||void 0===ZJ?void 0:ZJ.stsTokenManager.accessToken)||null)}));this.internalListeners.set(JJ,ZJ),this.updateProactiveRefresh()}removeAuthTokenListener(JJ){this.assertAuthConfigured();const ZJ=this.internalListeners.get(JJ);ZJ&&(this.internalListeners.delete(JJ),ZJ(),this.updateProactiveRefresh())}assertAuthConfigured(){EJ(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const hn=(0,eJ.J)("authIdTokenMaxAge")||300;let Sn=null;const Rn=JJ=>async ZJ=>{const cJ=ZJ&&await ZJ.getIdTokenResult(),eJ=cJ&&((new Date).getTime()-Date.parse(cJ.issuedAtTime))/1e3;if(eJ&&eJ>hn)return;const sJ=null===cJ||void 0===cJ?void 0:cJ.token;Sn!==sJ&&(Sn=sJ,await fetch(JJ,{method:sJ?"POST":"DELETE",headers:sJ?{Authorization:`Bearer ${sJ}`}:{}}))};function Cn(){let JJ=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,sJ.I)();const ZJ=(0,sJ.z)(JJ,"auth");if(ZJ.isInitialized())return ZJ.getImmediate();const cJ=kZ(JJ,{popupRedirectResolver:os,persistence:[Ye,je,we]}),nJ=(0,eJ.J)("authTokenSyncURL");if(nJ){const JJ=Rn(nJ);se(cJ,JJ,(()=>JJ(cJ.currentUser))),ee(cJ,(ZJ=>JJ(ZJ)))}const WJ=(0,eJ.G)("auth");return WJ&&dZ(cJ,`http://${WJ}`),cJ}var tn;tn="Browser",(0,sJ.B)(new PJ.g("auth",((JJ,ZJ)=>{let{options:cJ}=ZJ;const eJ=JJ.getProvider("app").getImmediate(),sJ=JJ.getProvider("heartbeat"),nJ=JJ.getProvider("app-check-internal"),{apiKey:WJ,authDomain:PJ}=eJ.options;EJ(WJ&&!WJ.includes(":"),"invalid-api-key",{appName:eJ.name});const xJ={apiKey:WJ,authDomain:PJ,clientPlatform:tn,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:IZ(tn)},FJ=new QZ(eJ,sJ,nJ,xJ);return function(JJ,ZJ){const cJ=(null===ZJ||void 0===ZJ?void 0:ZJ.persistence)||[],eJ=(Array.isArray(cJ)?cJ:[cJ]).map(nZ);(null===ZJ||void 0===ZJ?void 0:ZJ.errorMap)&&JJ._updateErrorMap(ZJ.errorMap),JJ._initializeWithPersistence(eJ,null===ZJ||void 0===ZJ?void 0:ZJ.popupRedirectResolver)}(FJ,cJ),FJ}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((JJ,ZJ,cJ)=>{JJ.getProvider("auth-internal").initialize()}))),(0,sJ.B)(new PJ.g("auth-internal",(JJ=>(JJ=>new Fn(JJ))(VZ(JJ.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,sJ.R)(Pn,xn,function(JJ){switch(JJ){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(tn)),(0,sJ.R)(Pn,xn,"esm2017")}};Object.freeze(modules);for(const JJ in modules)Object.freeze(modules[JJ]);