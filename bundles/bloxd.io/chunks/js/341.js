/*! For license information please see f5x29.341.ea1280e0.chunk.js.LICENSE.txt */
export const id = 341;
export const ids = [341];
export const modules = {
    43802: (DD, JD, FD) => {
        FD.r(JD), FD.d(JD, {
          ActionCodeOperation: () => tD,
          ActionCodeURL: () => wJ,
          AuthCredential: () => NJ,
          AuthErrorCodes: () => GD,
          EmailAuthCredential: () => PJ,
          EmailAuthProvider: () => AJ,
          FacebookAuthProvider: () => kF,
          FactorId: () => uD,
          GithubAuthProvider: () => UF,
          GoogleAuthProvider: () => sF,
          OAuthCredential: () => OJ,
          OAuthProvider: () => FF,
          OperationType: () => jD,
          PhoneAuthCredential: () => XJ,
          PhoneAuthProvider: () => ks,
          PhoneMultiFactorGenerator: () => kU,
          ProviderId: () => pD,
          RecaptchaVerifier: () => Qk,
          SAMLAuthProvider: () => dF,
          SignInMethod: () => zD,
          TotpMultiFactorGenerator: () => sU,
          TotpSecret: () => xU,
          TwitterAuthProvider: () => uF,
          applyActionCode: () => iF,
          beforeAuthStateChanged: () => sk,
          browserLocalPersistence: () => Lk,
          browserPopupRedirectResolver: () => DU,
          browserSessionPersistence: () => fk,
          checkActionCode: () => mF,
          confirmPasswordReset: () => TF,
          connectAuthEmulator: () => EJ,
          createUserWithEmailAndPassword: () => EF,
          debugErrorMap: () => yD,
          deleteUser: () => pk,
          fetchSignInMethodsForEmail: () => RF,
          getAdditionalUserInfo: () => Dk,
          getAuth: () => yU,
          getIdToken: () => PD,
          getIdTokenResult: () => lD,
          getMultiFactorResolver: () => tk,
          getRedirectResult: () => Cs,
          inMemoryPersistence: () => dJ,
          indexedDBLocalPersistence: () => Mk,
          initializeAuth: () => KJ,
          initializeRecaptchaConfig: () => Fk,
          isSignInWithEmailLink: () => NF,
          linkWithCredential: () => nF,
          linkWithPhoneNumber: () => Wk,
          linkWithPopup: () => ys,
          linkWithRedirect: () => cs,
          multiFactor: () => hk,
          onAuthStateChanged: () => Uk,
          onIdTokenChanged: () => kk,
          parseActionCodeURL: () => WJ,
          prodErrorMap: () => hD,
          reauthenticateWithCredential: () => qF,
          reauthenticateWithPhoneNumber: () => Ak,
          reauthenticateWithPopup: () => es,
          reauthenticateWithRedirect: () => Is,
          reload: () => DJ,
          sendEmailVerification: () => HF,
          sendPasswordResetEmail: () => bF,
          sendSignInLinkToEmail: () => MF,
          setPersistence: () => Jk,
          signInAnonymously: () => tF,
          signInWithCredential: () => fF,
          signInWithCustomToken: () => IF,
          signInWithEmailAndPassword: () => YF,
          signInWithEmailLink: () => aF,
          signInWithPhoneNumber: () => wk,
          signInWithPopup: () => ts,
          signInWithRedirect: () => qs,
          signOut: () => uk,
          unlink: () => rF,
          updateCurrentUser: () => dk,
          updateEmail: () => vF,
          updatePassword: () => PF,
          updatePhoneNumber: () => Fs,
          updateProfile: () => gF,
          useDeviceLanguage: () => xk,
          verifyBeforeUpdateEmail: () => oF,
          verifyPasswordResetCode: () => KF
        });
        var kD = FD(43793),
          sD = FD(43784);

        function UD(DD, JD) {
          var FD = {};
          for (var kD in DD) Object.prototype.hasOwnProperty.call(DD, kD) && JD.indexOf(kD) < 0 && (FD[kD] = DD[kD]);
          if (null != DD && "function" === typeof Object.getOwnPropertySymbols) {
            var sD = 0;
            for (kD = Object.getOwnPropertySymbols(DD); sD < kD.length; sD++) JD.indexOf(kD[sD]) < 0 && Object.prototype.propertyIsEnumerable.call(DD, kD[sD]) && (FD[kD[sD]] = DD[kD[sD]])
          }
          return FD
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var xD = FD(43798),
          dD = FD(43788);
        const uD = {
            PHONE: "phone",
            TOTP: "totp"
          },
          pD = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          zD = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          jD = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          tD = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function eD() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const yD = function() {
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
          hD = eD,
          rD = new kD.h("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          GD = {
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
          BD = new xD.e("@firebase/auth");

        function LD(DD) {
          if (BD.logLevel <= xD.b.ERROR) {
            for (var JD = arguments.length, FD = new Array(JD > 1 ? JD - 1 : 0), kD = 1; kD < JD; kD++) FD[kD - 1] = arguments[kD];
            BD.error(`Auth (${sD.e}): ${DD}`, ...FD)
          }
        }

        function SD(DD) {
          for (var JD = arguments.length, FD = new Array(JD > 1 ? JD - 1 : 0), kD = 1; kD < JD; kD++) FD[kD - 1] = arguments[kD];
          throw ID(DD, ...FD)
        }

        function fD(DD) {
          for (var JD = arguments.length, FD = new Array(JD > 1 ? JD - 1 : 0), kD = 1; kD < JD; kD++) FD[kD - 1] = arguments[kD];
          return ID(DD, ...FD)
        }

        function nD(DD, JD, FD) {
          const sD = Object.assign(Object.assign({}, hD()), {
            [JD]: FD
          });
          return new kD.h("auth", "Firebase", sD).create(JD, {
            appName: DD.name
          })
        }

        function qD(DD, JD, FD) {
          if (!(JD instanceof FD)) throw FD.name !== JD.constructor.name && SD(DD, "argument-error"), nD(DD, "argument-error", `Type of ${JD.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function ID(DD) {
          for (var JD = arguments.length, FD = new Array(JD > 1 ? JD - 1 : 0), kD = 1; kD < JD; kD++) FD[kD - 1] = arguments[kD];
          if ("string" !== typeof DD) {
            const JD = FD[0],
              kD = [...FD.slice(1)];
            return kD[0] && (kD[0].appName = DD.name), DD._errorFactory.create(JD, ...kD)
          }
          return rD.create(DD, ...FD)
        }

        function cD(DD, JD) {
          if (!DD) {
            for (var FD = arguments.length, kD = new Array(FD > 2 ? FD - 2 : 0), sD = 2; sD < FD; sD++) kD[sD - 2] = arguments[sD];
            throw ID(JD, ...kD)
          }
        }

        function CD(DD) {
          const JD = "INTERNAL ASSERTION FAILED: " + DD;
          throw LD(JD), new Error(JD)
        }

        function ZD(DD, JD) {
          DD || CD(JD)
        }

        function VD() {
          var DD;
          return "undefined" !== typeof self && (null === (DD = self.location) || void 0 === DD ? void 0 : DD.href) || ""
        }

        function bD() {
          return "http:" === TD() || "https:" === TD()
        }

        function TD() {
          var DD;
          return "undefined" !== typeof self && (null === (DD = self.location) || void 0 === DD ? void 0 : DD.protocol) || null
        }
        class iD {
          constructor(DD, JD) {
            this.shortDelay = DD, this.longDelay = JD, ZD(JD > DD, "Short delay should be less than long delay!"), this.isMobile = (0, kD.Y)() || (0, kD._)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (bD() || (0, kD.N)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function mD(DD, JD) {
          ZD(DD.emulator, "Emulator should always be set here");
          const {
            url: FD
          } = DD.emulator;
          return JD ? `${FD}${JD.startsWith("/")?JD.slice(1):JD}` : FD
        }
        class KD {
          static initialize(DD, JD, FD) {
            this.fetchImpl = DD, JD && (this.headersImpl = JD), FD && (this.responseImpl = FD)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void CD("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void CD("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void CD("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const ED = {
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
          YD = new iD(3e4, 6e4);

        function MD(DD, JD) {
          return DD.tenantId && !JD.tenantId ? Object.assign(Object.assign({}, JD), {
            tenantId: DD.tenantId
          }) : JD
        }
        async function ND(DD, JD, FD, sD) {
          return aD(DD, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let UD = {},
              xD = {};
            sD && ("GET" === JD ? xD = sD : UD = {
              body: JSON.stringify(sD)
            });
            const dD = (0, kD.db)(Object.assign({
                key: DD.config.apiKey
              }, xD)).slice(1),
              uD = await DD._getAdditionalHeaders();
            return uD["Content-Type"] = "application/json", DD.languageCode && (uD["X-Firebase-Locale"] = DD.languageCode), KD.fetch()(HD(DD, DD.config.apiHost, FD, dD), Object.assign({
              method: JD,
              headers: uD,
              referrerPolicy: "no-referrer"
            }, UD))
          }))
        }
        async function aD(DD, JD, FD) {
          DD._canInitEmulator = !1;
          const sD = Object.assign(Object.assign({}, ED), JD);
          try {
            const JD = new oD(DD),
              kD = await Promise.race([FD(), JD.promise]);
            JD.clearNetworkTimeout();
            const UD = await kD.json();
            if ("needConfirmation" in UD) throw gD(DD, "account-exists-with-different-credential", UD);
            if (kD.ok && !("errorMessage" in UD)) return UD;
            {
              const JD = kD.ok ? UD.errorMessage : UD.error.message,
                [FD, xD] = JD.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === FD) throw gD(DD, "credential-already-in-use", UD);
              if ("EMAIL_EXISTS" === FD) throw gD(DD, "email-already-in-use", UD);
              if ("USER_DISABLED" === FD) throw gD(DD, "user-disabled", UD);
              const dD = sD[FD] || FD.toLowerCase().replace(/[_\s]+/g, "-");
              if (xD) throw nD(DD, dD, xD);
              SD(DD, dD)
            }
          } catch (UD) {
            if (UD instanceof kD.i) throw UD;
            SD(DD, "network-request-failed", {
              message: String(UD)
            })
          }
        }
        async function RD(DD, JD, FD, kD) {
          let sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const UD = await ND(DD, JD, FD, kD, sD);
          return "mfaPendingCredential" in UD && SD(DD, "multi-factor-auth-required", {
            _serverResponse: UD
          }), UD
        }

        function HD(DD, JD, FD, kD) {
          const sD = `${JD}${FD}?${kD}`;
          return DD.config.emulator ? mD(DD.config, sD) : `${DD.config.apiScheme}://${sD}`
        }
        class oD {
          constructor(DD) {
            this.auth = DD, this.timer = null, this.promise = new Promise(((DD, JD) => {
              this.timer = setTimeout((() => JD(fD(this.auth, "network-request-failed"))), YD.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function gD(DD, JD, FD) {
          const kD = {
            appName: DD.name
          };
          FD.email && (kD.email = FD.email), FD.phoneNumber && (kD.phoneNumber = FD.phoneNumber);
          const sD = fD(DD, JD, kD);
          return sD.customData._tokenResponse = FD, sD
        }

        function vD(DD) {
          if (DD) try {
            const JD = new Date(Number(DD));
            if (!isNaN(JD.getTime())) return JD.toUTCString()
          } catch (JD) {}
        }

        function PD(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, kD.I)(DD).getIdToken(JD)
        }
        async function lD(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const FD = (0, kD.I)(DD),
            sD = await FD.getIdToken(JD),
            UD = QD(sD);
          cD(UD && UD.exp && UD.auth_time && UD.iat, FD.auth, "internal-error");
          const xD = "object" === typeof UD.firebase ? UD.firebase : void 0,
            dD = null === xD || void 0 === xD ? void 0 : xD.sign_in_provider;
          return {
            claims: UD,
            token: sD,
            authTime: vD(OD(UD.auth_time)),
            issuedAtTime: vD(OD(UD.iat)),
            expirationTime: vD(OD(UD.exp)),
            signInProvider: dD || null,
            signInSecondFactor: (null === xD || void 0 === xD ? void 0 : xD.sign_in_second_factor) || null
          }
        }

        function OD(DD) {
          return 1e3 * Number(DD)
        }

        function QD(DD) {
          const [JD, FD, sD] = DD.split(".");
          if (void 0 === JD || void 0 === FD || void 0 === sD) return LD("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const DD = (0, kD.k)(FD);
            return DD ? JSON.parse(DD) : (LD("Failed to decode base64 JWT payload"), null)
          } catch (UD) {
            return LD("Caught error parsing JWT payload as JSON", null === UD || void 0 === UD ? void 0 : UD.toString()), null
          }
        }
        async function XD(DD, JD) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return JD;
          try {
            return await JD
          } catch (FD) {
            throw FD instanceof kD.i && function(DD) {
              let {
                code: JD
              } = DD;
              return "auth/user-disabled" === JD || "auth/user-token-expired" === JD
            }(FD) && DD.auth.currentUser === DD && await DD.auth.signOut(), FD
          }
        }
        class wD {
          constructor(DD) {
            this.user = DD, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(DD) {
            var JD;
            if (DD) {
              const DD = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), DD
            } {
              this.errorBackoff = 3e4;
              const DD = (null !== (JD = this.user.stsTokenManager.expirationTime) && void 0 !== JD ? JD : 0) - Date.now() - 3e5;
              return Math.max(0, DD)
            }
          }
          schedule() {
            let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const JD = this.getInterval(DD);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), JD)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (DD) {
              return void("auth/network-request-failed" === (null === DD || void 0 === DD ? void 0 : DD.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class WD {
          constructor(DD, JD) {
            this.createdAt = DD, this.lastLoginAt = JD, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = vD(this.lastLoginAt), this.creationTime = vD(this.createdAt)
          }
          _copy(DD) {
            this.createdAt = DD.createdAt, this.lastLoginAt = DD.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function AD(DD) {
          var JD;
          const FD = DD.auth,
            kD = await DD.getIdToken(),
            sD = await XD(DD, async function(DD, JD) {
              return ND(DD, "POST", "/v1/accounts:lookup", JD)
            }(FD, {
              idToken: kD
            }));
          cD(null === sD || void 0 === sD ? void 0 : sD.users.length, FD, "internal-error");
          const xD = sD.users[0];
          DD._notifyReloadListener(xD);
          const dD = (null === (JD = xD.providerUserInfo) || void 0 === JD ? void 0 : JD.length) ? xD.providerUserInfo.map((DD => {
            var {
              providerId: JD
            } = DD, FD = UD(DD, ["providerId"]);
            return {
              providerId: JD,
              uid: FD.rawId || "",
              displayName: FD.displayName || null,
              email: FD.email || null,
              phoneNumber: FD.phoneNumber || null,
              photoURL: FD.photoUrl || null
            }
          })) : [];
          const uD = (pD = DD.providerData, zD = dD, [...pD.filter((DD => !zD.some((JD => JD.providerId === DD.providerId)))), ...zD]);
          var pD, zD;
          const jD = DD.isAnonymous,
            tD = !(DD.email && xD.passwordHash) && !(null === uD || void 0 === uD ? void 0 : uD.length),
            eD = !!jD && tD,
            yD = {
              uid: xD.localId,
              displayName: xD.displayName || null,
              photoURL: xD.photoUrl || null,
              email: xD.email || null,
              emailVerified: xD.emailVerified || !1,
              phoneNumber: xD.phoneNumber || null,
              tenantId: xD.tenantId || null,
              providerData: uD,
              metadata: new WD(xD.createdAt, xD.lastLoginAt),
              isAnonymous: eD
            };
          Object.assign(DD, yD)
        }
        async function DJ(DD) {
          const JD = (0, kD.I)(DD);
          await AD(JD), await JD.auth._persistUserIfCurrent(JD), JD.auth._notifyListenersIfCurrent(JD)
        }
        class JJ {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(DD) {
            cD(DD.idToken, "internal-error"), cD("undefined" !== typeof DD.idToken, "internal-error"), cD("undefined" !== typeof DD.refreshToken, "internal-error");
            const JD = "expiresIn" in DD && "undefined" !== typeof DD.expiresIn ? Number(DD.expiresIn) : function(DD) {
              const JD = QD(DD);
              return cD(JD, "internal-error"), cD("undefined" !== typeof JD.exp, "internal-error"), cD("undefined" !== typeof JD.iat, "internal-error"), Number(JD.exp) - Number(JD.iat)
            }(DD.idToken);
            this.updateTokensAndExpiration(DD.idToken, DD.refreshToken, JD)
          }
          async getToken(DD) {
            let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return cD(!this.accessToken || this.refreshToken, DD, "user-token-expired"), JD || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(DD, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(DD, JD) {
            const {
              accessToken: FD,
              refreshToken: sD,
              expiresIn: UD
            } = await async function(DD, JD) {
              const FD = await aD(DD, {}, (async () => {
                const FD = (0, kD.db)({
                    grant_type: "refresh_token",
                    refresh_token: JD
                  }).slice(1),
                  {
                    tokenApiHost: sD,
                    apiKey: UD
                  } = DD.config,
                  xD = HD(DD, sD, "/v1/token", `key=${UD}`),
                  dD = await DD._getAdditionalHeaders();
                return dD["Content-Type"] = "application/x-www-form-urlencoded", KD.fetch()(xD, {
                  method: "POST",
                  headers: dD,
                  body: FD
                })
              }));
              return {
                accessToken: FD.access_token,
                expiresIn: FD.expires_in,
                refreshToken: FD.refresh_token
              }
            }(DD, JD);
            this.updateTokensAndExpiration(FD, sD, Number(UD))
          }
          updateTokensAndExpiration(DD, JD, FD) {
            this.refreshToken = JD || null, this.accessToken = DD || null, this.expirationTime = Date.now() + 1e3 * FD
          }
          static fromJSON(DD, JD) {
            const {
              refreshToken: FD,
              accessToken: kD,
              expirationTime: sD
            } = JD, UD = new JJ;
            return FD && (cD("string" === typeof FD, "internal-error", {
              appName: DD
            }), UD.refreshToken = FD), kD && (cD("string" === typeof kD, "internal-error", {
              appName: DD
            }), UD.accessToken = kD), sD && (cD("number" === typeof sD, "internal-error", {
              appName: DD
            }), UD.expirationTime = sD), UD
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(DD) {
            this.accessToken = DD.accessToken, this.refreshToken = DD.refreshToken, this.expirationTime = DD.expirationTime
          }
          _clone() {
            return Object.assign(new JJ, this.toJSON())
          }
          _performRefresh() {
            return CD("not implemented")
          }
        }

        function FJ(DD, JD) {
          cD("string" === typeof DD || "undefined" === typeof DD, "internal-error", {
            appName: JD
          })
        }
        class kJ {
          constructor(DD) {
            var {
              uid: JD,
              auth: FD,
              stsTokenManager: kD
            } = DD, sD = UD(DD, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new wD(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = JD, this.auth = FD, this.stsTokenManager = kD, this.accessToken = kD.accessToken, this.displayName = sD.displayName || null, this.email = sD.email || null, this.emailVerified = sD.emailVerified || !1, this.phoneNumber = sD.phoneNumber || null, this.photoURL = sD.photoURL || null, this.isAnonymous = sD.isAnonymous || !1, this.tenantId = sD.tenantId || null, this.providerData = sD.providerData ? [...sD.providerData] : [], this.metadata = new WD(sD.createdAt || void 0, sD.lastLoginAt || void 0)
          }
          async getIdToken(DD) {
            const JD = await XD(this, this.stsTokenManager.getToken(this.auth, DD));
            return cD(JD, this.auth, "internal-error"), this.accessToken !== JD && (this.accessToken = JD, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), JD
          }
          getIdTokenResult(DD) {
            return lD(this, DD)
          }
          reload() {
            return DJ(this)
          }
          _assign(DD) {
            this !== DD && (cD(this.uid === DD.uid, this.auth, "internal-error"), this.displayName = DD.displayName, this.photoURL = DD.photoURL, this.email = DD.email, this.emailVerified = DD.emailVerified, this.phoneNumber = DD.phoneNumber, this.isAnonymous = DD.isAnonymous, this.tenantId = DD.tenantId, this.providerData = DD.providerData.map((DD => Object.assign({}, DD))), this.metadata._copy(DD.metadata), this.stsTokenManager._assign(DD.stsTokenManager))
          }
          _clone(DD) {
            const JD = new kJ(Object.assign(Object.assign({}, this), {
              auth: DD,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return JD.metadata._copy(this.metadata), JD
          }
          _onReload(DD) {
            cD(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = DD, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(DD) {
            this.reloadListener ? this.reloadListener(DD) : this.reloadUserInfo = DD
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(DD) {
            let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              FD = !1;
            DD.idToken && DD.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(DD), FD = !0), JD && await AD(this), await this.auth._persistUserIfCurrent(this), FD && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const DD = await this.getIdToken();
            return await XD(this, async function(DD, JD) {
              return ND(DD, "POST", "/v1/accounts:delete", JD)
            }(this.auth, {
              idToken: DD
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
              providerData: this.providerData.map((DD => Object.assign({}, DD))),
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
          static _fromJSON(DD, JD) {
            var FD, kD, sD, UD, xD, dD, uD, pD;
            const zD = null !== (FD = JD.displayName) && void 0 !== FD ? FD : void 0,
              jD = null !== (kD = JD.email) && void 0 !== kD ? kD : void 0,
              tD = null !== (sD = JD.phoneNumber) && void 0 !== sD ? sD : void 0,
              eD = null !== (UD = JD.photoURL) && void 0 !== UD ? UD : void 0,
              yD = null !== (xD = JD.tenantId) && void 0 !== xD ? xD : void 0,
              hD = null !== (dD = JD._redirectEventId) && void 0 !== dD ? dD : void 0,
              rD = null !== (uD = JD.createdAt) && void 0 !== uD ? uD : void 0,
              GD = null !== (pD = JD.lastLoginAt) && void 0 !== pD ? pD : void 0,
              {
                uid: BD,
                emailVerified: LD,
                isAnonymous: SD,
                providerData: fD,
                stsTokenManager: nD
              } = JD;
            cD(BD && nD, DD, "internal-error");
            const qD = JJ.fromJSON(this.name, nD);
            cD("string" === typeof BD, DD, "internal-error"), FJ(zD, DD.name), FJ(jD, DD.name), cD("boolean" === typeof LD, DD, "internal-error"), cD("boolean" === typeof SD, DD, "internal-error"), FJ(tD, DD.name), FJ(eD, DD.name), FJ(yD, DD.name), FJ(hD, DD.name), FJ(rD, DD.name), FJ(GD, DD.name);
            const ID = new kJ({
              uid: BD,
              auth: DD,
              email: jD,
              emailVerified: LD,
              displayName: zD,
              isAnonymous: SD,
              photoURL: eD,
              phoneNumber: tD,
              tenantId: yD,
              stsTokenManager: qD,
              createdAt: rD,
              lastLoginAt: GD
            });
            return fD && Array.isArray(fD) && (ID.providerData = fD.map((DD => Object.assign({}, DD)))), hD && (ID._redirectEventId = hD), ID
          }
          static async _fromIdTokenResponse(DD, JD) {
            let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const kD = new JJ;
            kD.updateFromServerResponse(JD);
            const sD = new kJ({
              uid: JD.localId,
              auth: DD,
              stsTokenManager: kD,
              isAnonymous: FD
            });
            return await AD(sD), sD
          }
        }
        const sJ = new Map;

        function UJ(DD) {
          ZD(DD instanceof Function, "Expected a class definition");
          let JD = sJ.get(DD);
          return JD ? (ZD(JD instanceof DD, "Instance stored in cache mismatched with class"), JD) : (JD = new DD, sJ.set(DD, JD), JD)
        }
        class xJ {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(DD, JD) {
            this.storage[DD] = JD
          }
          async _get(DD) {
            const JD = this.storage[DD];
            return void 0 === JD ? null : JD
          }
          async _remove(DD) {
            delete this.storage[DD]
          }
          _addListener(DD, JD) {}
          _removeListener(DD, JD) {}
        }
        xJ.type = "NONE";
        const dJ = xJ;

        function uJ(DD, JD, FD) {
          return `firebase:${DD}:${JD}:${FD}`
        }
        class pJ {
          constructor(DD, JD, FD) {
            this.persistence = DD, this.auth = JD, this.userKey = FD;
            const {
              config: kD,
              name: sD
            } = this.auth;
            this.fullUserKey = uJ(this.userKey, kD.apiKey, sD), this.fullPersistenceKey = uJ("persistence", kD.apiKey, sD), this.boundEventHandler = JD._onStorageEvent.bind(JD), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(DD) {
            return this.persistence._set(this.fullUserKey, DD.toJSON())
          }
          async getCurrentUser() {
            const DD = await this.persistence._get(this.fullUserKey);
            return DD ? kJ._fromJSON(this.auth, DD) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(DD) {
            if (this.persistence === DD) return;
            const JD = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = DD, JD ? this.setCurrentUser(JD) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(DD, JD) {
            let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!JD.length) return new pJ(UJ(dJ), DD, FD);
            const kD = (await Promise.all(JD.map((async DD => {
              if (await DD._isAvailable()) return DD
            })))).filter((DD => DD));
            let sD = kD[0] || UJ(dJ);
            const UD = uJ(FD, DD.config.apiKey, DD.name);
            let xD = null;
            for (const pD of JD) try {
              const JD = await pD._get(UD);
              if (JD) {
                const FD = kJ._fromJSON(DD, JD);
                pD !== sD && (xD = FD), sD = pD;
                break
              }
            } catch (uD) {}
            const dD = kD.filter((DD => DD._shouldAllowMigration));
            return sD._shouldAllowMigration && dD.length ? (sD = dD[0], xD && await sD._set(UD, xD.toJSON()), await Promise.all(JD.map((async DD => {
              if (DD !== sD) try {
                await DD._remove(UD)
              } catch (uD) {}
            }))), new pJ(sD, DD, FD)) : new pJ(sD, DD, FD)
          }
        }

        function zJ(DD) {
          const JD = DD.toLowerCase();
          if (JD.includes("opera/") || JD.includes("opr/") || JD.includes("opios/")) return "Opera";
          if (yJ(JD)) return "IEMobile";
          if (JD.includes("msie") || JD.includes("trident/")) return "IE";
          if (JD.includes("edge/")) return "Edge";
          if (jJ(JD)) return "Firefox";
          if (JD.includes("silk/")) return "Silk";
          if (rJ(JD)) return "Blackberry";
          if (GJ(JD)) return "Webos";
          if (tJ(JD)) return "Safari";
          if ((JD.includes("chrome/") || eJ(JD)) && !JD.includes("edge/")) return "Chrome";
          if (hJ(JD)) return "Android";
          {
            const JD = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              FD = DD.match(JD);
            if (2 === (null === FD || void 0 === FD ? void 0 : FD.length)) return FD[1]
          }
          return "Other"
        }

        function jJ() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kD.J)();
          return /firefox\//i.test(DD)
        }

        function tJ() {
          const DD = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kD.J)()).toLowerCase();
          return DD.includes("safari/") && !DD.includes("chrome/") && !DD.includes("crios/") && !DD.includes("android")
        }

        function eJ() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kD.J)();
          return /crios\//i.test(DD)
        }

        function yJ() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kD.J)();
          return /iemobile/i.test(DD)
        }

        function hJ() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kD.J)();
          return /android/i.test(DD)
        }

        function rJ() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kD.J)();
          return /blackberry/i.test(DD)
        }

        function GJ() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kD.J)();
          return /webos/i.test(DD)
        }

        function BJ() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kD.J)();
          return /iphone|ipad|ipod/i.test(DD) || /macintosh/i.test(DD) && /mobile/i.test(DD)
        }

        function LJ() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kD.J)();
          return BJ(DD) || hJ(DD) || GJ(DD) || rJ(DD) || /windows phone/i.test(DD) || yJ(DD)
        }

        function SJ(DD) {
          let JD, FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (DD) {
            case "Browser":
              JD = zJ((0, kD.J)());
              break;
            case "Worker":
              JD = `${zJ((0,kD.J)())}-${DD}`;
              break;
            default:
              JD = DD
          }
          const UD = FD.length ? FD.join(",") : "FirebaseCore-web";
          return `${JD}/JsCore/${sD.e}/${UD}`
        }
        async function fJ(DD, JD) {
          return ND(DD, "GET", "/v2/recaptchaConfig", MD(DD, JD))
        }

        function nJ(DD) {
          return void 0 !== DD && void 0 !== DD.getResponse
        }

        function qJ(DD) {
          return void 0 !== DD && void 0 !== DD.enterprise
        }
        class IJ {
          constructor(DD) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === DD.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = DD.recaptchaKey.split("/")[3], this.emailPasswordEnabled = DD.recaptchaEnforcementState.some((DD => "EMAIL_PASSWORD_PROVIDER" === DD.provider && "OFF" !== DD.enforcementState))
          }
        }

        function cJ(DD) {
          return new Promise(((JD, FD) => {
            const kD = document.createElement("script");
            kD.setAttribute("src", DD), kD.onload = JD, kD.onerror = DD => {
                const JD = fD("internal-error");
                JD.customData = DD, FD(JD)
              }, kD.type = "text/javascript", kD.charset = "UTF-8",
              function() {
                var DD, JD;
                return null !== (JD = null === (DD = document.getElementsByTagName("head")) || void 0 === DD ? void 0 : DD[0]) && void 0 !== JD ? JD : document
              }().appendChild(kD)
          }))
        }

        function CJ(DD) {
          return `__${DD}${Math.floor(1e6*Math.random())}`
        }
        class ZJ {
          constructor(DD) {
            this.type = "recaptcha-enterprise", this.auth = iJ(DD)
          }
          async verify() {
            let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function FD(JD, FD, kD) {
              const sD = window.grecaptcha;
              qJ(sD) ? sD.enterprise.ready((() => {
                sD.enterprise.execute(JD, {
                  action: DD
                }).then((DD => {
                  FD(DD)
                })).catch((() => {
                  FD("NO_RECAPTCHA")
                }))
              })) : kD(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((DD, kD) => {
              (async function(DD) {
                if (!JD) {
                  if (null == DD.tenantId && null != DD._agentRecaptchaConfig) return DD._agentRecaptchaConfig.siteKey;
                  if (null != DD.tenantId && void 0 !== DD._tenantRecaptchaConfigs[DD.tenantId]) return DD._tenantRecaptchaConfigs[DD.tenantId].siteKey
                }
                return new Promise((async (JD, FD) => {
                  fJ(DD, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((kD => {
                    if (void 0 !== kD.recaptchaKey) {
                      const FD = new IJ(kD);
                      return null == DD.tenantId ? DD._agentRecaptchaConfig = FD : DD._tenantRecaptchaConfigs[DD.tenantId] = FD, JD(FD.siteKey)
                    }
                    FD(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((DD => {
                    FD(DD)
                  }))
                }))
              })(this.auth).then((sD => {
                if (!JD && qJ(window.grecaptcha)) FD(sD, DD, kD);
                else {
                  if ("undefined" === typeof window) return void kD(new Error("RecaptchaVerifier is only supported in browser"));
                  cJ("https://www.google.com/recaptcha/enterprise.js?render=" + sD).then((() => {
                    FD(sD, DD, kD)
                  })).catch((DD => {
                    kD(DD)
                  }))
                }
              })).catch((DD => {
                kD(DD)
              }))
            }))
          }
        }
        async function VJ(DD, JD, FD) {
          let kD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const sD = new ZJ(DD);
          let UD;
          try {
            UD = await sD.verify(FD)
          } catch (dD) {
            UD = await sD.verify(FD, !0)
          }
          const xD = Object.assign({}, JD);
          return kD ? Object.assign(xD, {
            captchaResp: UD
          }) : Object.assign(xD, {
            captchaResponse: UD
          }), Object.assign(xD, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(xD, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), xD
        }
        class bJ {
          constructor(DD) {
            this.auth = DD, this.queue = []
          }
          pushCallback(DD, JD) {
            const FD = JD => new Promise(((FD, kD) => {
              try {
                FD(DD(JD))
              } catch (sD) {
                kD(sD)
              }
            }));
            FD.onAbort = JD, this.queue.push(FD);
            const kD = this.queue.length - 1;
            return () => {
              this.queue[kD] = () => Promise.resolve()
            }
          }
          async runMiddleware(DD) {
            if (this.auth.currentUser === DD) return;
            const JD = [];
            try {
              for (const FD of this.queue) await FD(DD), FD.onAbort && JD.push(FD.onAbort)
            } catch (FD) {
              JD.reverse();
              for (const DD of JD) try {
                DD()
              } catch (kD) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === FD || void 0 === FD ? void 0 : FD.message
              })
            }
          }
        }
        class TJ {
          constructor(DD, JD, FD, kD) {
            this.app = DD, this.heartbeatServiceProvider = JD, this.appCheckServiceProvider = FD, this.config = kD, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new mJ(this), this.idTokenSubscription = new mJ(this), this.beforeStateQueue = new bJ(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = rD, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = DD.name, this.clientVersion = kD.sdkClientVersion
          }
          _initializeWithPersistence(DD, JD) {
            return JD && (this._popupRedirectResolver = UJ(JD)), this._initializationPromise = this.queue((async () => {
              var FD, kD;
              if (!this._deleted && (this.persistenceManager = await pJ.create(this, DD), !this._deleted)) {
                if (null === (FD = this._popupRedirectResolver) || void 0 === FD ? void 0 : FD._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (sD) {}
                await this.initializeCurrentUser(JD), this.lastNotifiedUid = (null === (kD = this.currentUser) || void 0 === kD ? void 0 : kD.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const DD = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || DD ? this.currentUser && DD && this.currentUser.uid === DD.uid ? (this._currentUser._assign(DD), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(DD, !0) : void 0
          }
          async initializeCurrentUser(DD) {
            var JD;
            const FD = await this.assertedPersistence.getCurrentUser();
            let kD = FD,
              sD = !1;
            if (DD && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const FD = null === (JD = this.redirectUser) || void 0 === JD ? void 0 : JD._redirectEventId,
                UD = null === kD || void 0 === kD ? void 0 : kD._redirectEventId,
                xD = await this.tryRedirectSignIn(DD);
              FD && FD !== UD || !(null === xD || void 0 === xD ? void 0 : xD.user) || (kD = xD.user, sD = !0)
            }
            if (!kD) return this.directlySetCurrentUser(null);
            if (!kD._redirectEventId) {
              if (sD) try {
                await this.beforeStateQueue.runMiddleware(kD)
              } catch (UD) {
                kD = FD, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(UD)))
              }
              return kD ? this.reloadAndSetCurrentUserOrClear(kD) : this.directlySetCurrentUser(null)
            }
            return cD(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === kD._redirectEventId ? this.directlySetCurrentUser(kD) : this.reloadAndSetCurrentUserOrClear(kD)
          }
          async tryRedirectSignIn(DD) {
            let JD = null;
            try {
              JD = await this._popupRedirectResolver._completeRedirectFn(this, DD, !0)
            } catch (FD) {
              await this._setRedirectUser(null)
            }
            return JD
          }
          async reloadAndSetCurrentUserOrClear(DD) {
            try {
              await AD(DD)
            } catch (JD) {
              if ("auth/network-request-failed" !== (null === JD || void 0 === JD ? void 0 : JD.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(DD)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const DD = navigator;
              return DD.languages && DD.languages[0] || DD.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(DD) {
            const JD = DD ? (0, kD.I)(DD) : null;
            return JD && cD(JD.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(JD && JD._clone(this))
          }
          async _updateCurrentUser(DD) {
            let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return DD && cD(this.tenantId === DD.tenantId, this, "tenant-id-mismatch"), JD || await this.beforeStateQueue.runMiddleware(DD), this.queue((async () => {
              await this.directlySetCurrentUser(DD), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(DD) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(UJ(DD))
            }))
          }
          async initializeRecaptchaConfig() {
            const DD = await fJ(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              JD = new IJ(DD);
            if (null == this.tenantId ? this._agentRecaptchaConfig = JD : this._tenantRecaptchaConfigs[this.tenantId] = JD, JD.emailPasswordEnabled) {
              new ZJ(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(DD) {
            this._errorFactory = new kD.h("auth", "Firebase", DD())
          }
          onAuthStateChanged(DD, JD, FD) {
            return this.registerStateListener(this.authStateSubscription, DD, JD, FD)
          }
          beforeAuthStateChanged(DD, JD) {
            return this.beforeStateQueue.pushCallback(DD, JD)
          }
          onIdTokenChanged(DD, JD, FD) {
            return this.registerStateListener(this.idTokenSubscription, DD, JD, FD)
          }
          toJSON() {
            var DD;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (DD = this._currentUser) || void 0 === DD ? void 0 : DD.toJSON()
            }
          }
          async _setRedirectUser(DD, JD) {
            const FD = await this.getOrInitRedirectPersistenceManager(JD);
            return null === DD ? FD.removeCurrentUser() : FD.setCurrentUser(DD)
          }
          async getOrInitRedirectPersistenceManager(DD) {
            if (!this.redirectPersistenceManager) {
              const JD = DD && UJ(DD) || this._popupRedirectResolver;
              cD(JD, this, "argument-error"), this.redirectPersistenceManager = await pJ.create(this, [UJ(JD._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(DD) {
            var JD, FD;
            return this._isInitialized && await this.queue((async () => {})), (null === (JD = this._currentUser) || void 0 === JD ? void 0 : JD._redirectEventId) === DD ? this._currentUser : (null === (FD = this.redirectUser) || void 0 === FD ? void 0 : FD._redirectEventId) === DD ? this.redirectUser : null
          }
          async _persistUserIfCurrent(DD) {
            if (DD === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(DD)))
          }
          _notifyListenersIfCurrent(DD) {
            DD === this.currentUser && this.notifyAuthListeners()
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
            var DD, JD;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const FD = null !== (JD = null === (DD = this.currentUser) || void 0 === DD ? void 0 : DD.uid) && void 0 !== JD ? JD : null;
            this.lastNotifiedUid !== FD && (this.lastNotifiedUid = FD, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(DD, JD, FD, kD) {
            if (this._deleted) return () => {};
            const sD = "function" === typeof JD ? JD : JD.next.bind(JD),
              UD = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return cD(UD, this, "internal-error"), UD.then((() => sD(this.currentUser))), "function" === typeof JD ? DD.addObserver(JD, FD, kD) : DD.addObserver(JD)
          }
          async directlySetCurrentUser(DD) {
            this.currentUser && this.currentUser !== DD && this._currentUser._stopProactiveRefresh(), DD && this.isProactiveRefreshEnabled && DD._startProactiveRefresh(), this.currentUser = DD, DD ? await this.assertedPersistence.setCurrentUser(DD) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(DD) {
            return this.operations = this.operations.then(DD, DD), this.operations
          }
          get assertedPersistence() {
            return cD(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(DD) {
            DD && !this.frameworks.includes(DD) && (this.frameworks.push(DD), this.frameworks.sort(), this.clientVersion = SJ(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var DD;
            const JD = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (JD["X-Firebase-gmpid"] = this.app.options.appId);
            const FD = await (null === (DD = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === DD ? void 0 : DD.getHeartbeatsHeader());
            FD && (JD["X-Firebase-Client"] = FD);
            const kD = await this._getAppCheckToken();
            return kD && (JD["X-Firebase-AppCheck"] = kD), JD
          }
          async _getAppCheckToken() {
            var DD;
            const JD = await (null === (DD = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === DD ? void 0 : DD.getToken());
            return (null === JD || void 0 === JD ? void 0 : JD.error) && function(DD) {
              if (BD.logLevel <= xD.b.WARN) {
                for (var JD = arguments.length, FD = new Array(JD > 1 ? JD - 1 : 0), kD = 1; kD < JD; kD++) FD[kD - 1] = arguments[kD];
                BD.warn(`Auth (${sD.e}): ${DD}`, ...FD)
              }
            }(`Error while retrieving App Check token: ${JD.error}`), null === JD || void 0 === JD ? void 0 : JD.token
          }
        }

        function iJ(DD) {
          return (0, kD.I)(DD)
        }
        class mJ {
          constructor(DD) {
            this.auth = DD, this.observer = null, this.addObserver = (0, kD.s)((DD => this.observer = DD))
          }
          get next() {
            return cD(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function KJ(DD, JD) {
          const FD = (0, sD.y)(DD, "auth");
          if (FD.isInitialized()) {
            const DD = FD.getImmediate(),
              sD = FD.getOptions();
            if ((0, kD.t)(sD, null !== JD && void 0 !== JD ? JD : {})) return DD;
            SD(DD, "already-initialized")
          }
          return FD.initialize({
            options: JD
          })
        }

        function EJ(DD, JD, FD) {
          const kD = iJ(DD);
          cD(kD._canInitEmulator, kD, "emulator-config-failed"), cD(/^https?:\/\//.test(JD), kD, "invalid-emulator-scheme");
          const sD = !!(null === FD || void 0 === FD ? void 0 : FD.disableWarnings),
            UD = YJ(JD),
            {
              host: xD,
              port: dD
            } = function(DD) {
              const JD = YJ(DD),
                FD = /(\/\/)?([^?#/]+)/.exec(DD.substr(JD.length));
              if (!FD) return {
                host: "",
                port: null
              };
              const kD = FD[2].split("@").pop() || "",
                sD = /^(\[[^\]]+\])(:|$)/.exec(kD);
              if (sD) {
                const DD = sD[1];
                return {
                  host: DD,
                  port: MJ(kD.substr(DD.length + 1))
                }
              } {
                const [DD, JD] = kD.split(":");
                return {
                  host: DD,
                  port: MJ(JD)
                }
              }
            }(JD),
            uD = null === dD ? "" : `:${dD}`;
          kD.config.emulator = {
            url: `${UD}//${xD}${uD}/`
          }, kD.settings.appVerificationDisabledForTesting = !0, kD.emulatorConfig = Object.freeze({
            host: xD,
            port: dD,
            protocol: UD.replace(":", ""),
            options: Object.freeze({
              disableWarnings: sD
            })
          }), sD || function() {
            function DD() {
              const DD = document.createElement("p"),
                JD = DD.style;
              DD.innerText = "Running in emulator mode. Do not use with production credentials.", JD.position = "fixed", JD.width = "100%", JD.backgroundColor = "#ffffff", JD.border = ".1em solid #000000", JD.color = "#b50000", JD.bottom = "0px", JD.left = "0px", JD.margin = "0px", JD.zIndex = "10000", JD.textAlign = "center", DD.classList.add("firebase-emulator-warning"), document.body.appendChild(DD)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", DD) : DD())
          }()
        }

        function YJ(DD) {
          const JD = DD.indexOf(":");
          return JD < 0 ? "" : DD.substr(0, JD + 1)
        }

        function MJ(DD) {
          if (!DD) return null;
          const JD = Number(DD);
          return isNaN(JD) ? null : JD
        }
        class NJ {
          constructor(DD, JD) {
            this.providerId = DD, this.signInMethod = JD
          }
          toJSON() {
            return CD("not implemented")
          }
          _getIdTokenResponse(DD) {
            return CD("not implemented")
          }
          _linkToIdToken(DD, JD) {
            return CD("not implemented")
          }
          _getReauthenticationResolver(DD) {
            return CD("not implemented")
          }
        }
        async function aJ(DD, JD) {
          return ND(DD, "POST", "/v1/accounts:resetPassword", MD(DD, JD))
        }
        async function RJ(DD, JD) {
          return ND(DD, "POST", "/v1/accounts:update", JD)
        }
        async function HJ(DD, JD) {
          return RD(DD, "POST", "/v1/accounts:signInWithPassword", MD(DD, JD))
        }
        async function oJ(DD, JD) {
          return ND(DD, "POST", "/v1/accounts:sendOobCode", MD(DD, JD))
        }
        async function gJ(DD, JD) {
          return oJ(DD, JD)
        }
        async function vJ(DD, JD) {
          return oJ(DD, JD)
        }
        class PJ extends NJ {
          constructor(DD, JD, FD) {
            let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", FD), this._email = DD, this._password = JD, this._tenantId = kD
          }
          static _fromEmailAndPassword(DD, JD) {
            return new PJ(DD, JD, "password")
          }
          static _fromEmailAndCode(DD, JD) {
            return new PJ(DD, JD, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(DD) {
            const JD = "string" === typeof DD ? JSON.parse(DD) : DD;
            if ((null === JD || void 0 === JD ? void 0 : JD.email) && (null === JD || void 0 === JD ? void 0 : JD.password)) {
              if ("password" === JD.signInMethod) return this._fromEmailAndPassword(JD.email, JD.password);
              if ("emailLink" === JD.signInMethod) return this._fromEmailAndCode(JD.email, JD.password, JD.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(DD) {
            var JD;
            switch (this.signInMethod) {
              case "password":
                const FD = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (JD = DD._getRecaptchaConfig()) || void 0 === JD ? void 0 : JD.emailPasswordEnabled) {
                  const JD = await VJ(DD, FD, "signInWithPassword");
                  return HJ(DD, JD)
                }
                return HJ(DD, FD).catch((async JD => {
                  if ("auth/missing-recaptcha-token" === JD.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const JD = await VJ(DD, FD, "signInWithPassword");
                    return HJ(DD, JD)
                  }
                  return Promise.reject(JD)
                }));
              case "emailLink":
                return async function(DD, JD) {
                  return RD(DD, "POST", "/v1/accounts:signInWithEmailLink", MD(DD, JD))
                }(DD, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                SD(DD, "internal-error")
            }
          }
          async _linkToIdToken(DD, JD) {
            switch (this.signInMethod) {
              case "password":
                return RJ(DD, {
                  idToken: JD,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(DD, JD) {
                  return RD(DD, "POST", "/v1/accounts:signInWithEmailLink", MD(DD, JD))
                }(DD, {
                  idToken: JD,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                SD(DD, "internal-error")
            }
          }
          _getReauthenticationResolver(DD) {
            return this._getIdTokenResponse(DD)
          }
        }
        async function lJ(DD, JD) {
          return RD(DD, "POST", "/v1/accounts:signInWithIdp", MD(DD, JD))
        }
        class OJ extends NJ {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(DD) {
            const JD = new OJ(DD.providerId, DD.signInMethod);
            return DD.idToken || DD.accessToken ? (DD.idToken && (JD.idToken = DD.idToken), DD.accessToken && (JD.accessToken = DD.accessToken), DD.nonce && !DD.pendingToken && (JD.nonce = DD.nonce), DD.pendingToken && (JD.pendingToken = DD.pendingToken)) : DD.oauthToken && DD.oauthTokenSecret ? (JD.accessToken = DD.oauthToken, JD.secret = DD.oauthTokenSecret) : SD("argument-error"), JD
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
          static fromJSON(DD) {
            const JD = "string" === typeof DD ? JSON.parse(DD) : DD,
              {
                providerId: FD,
                signInMethod: kD
              } = JD,
              sD = UD(JD, ["providerId", "signInMethod"]);
            if (!FD || !kD) return null;
            const xD = new OJ(FD, kD);
            return xD.idToken = sD.idToken || void 0, xD.accessToken = sD.accessToken || void 0, xD.secret = sD.secret, xD.nonce = sD.nonce, xD.pendingToken = sD.pendingToken || null, xD
          }
          _getIdTokenResponse(DD) {
            return lJ(DD, this.buildRequest())
          }
          _linkToIdToken(DD, JD) {
            const FD = this.buildRequest();
            return FD.idToken = JD, lJ(DD, FD)
          }
          _getReauthenticationResolver(DD) {
            const JD = this.buildRequest();
            return JD.autoCreate = !1, lJ(DD, JD)
          }
          buildRequest() {
            const DD = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) DD.pendingToken = this.pendingToken;
            else {
              const JD = {};
              this.idToken && (JD.id_token = this.idToken), this.accessToken && (JD.access_token = this.accessToken), this.secret && (JD.oauth_token_secret = this.secret), JD.providerId = this.providerId, this.nonce && !this.pendingToken && (JD.nonce = this.nonce), DD.postBody = (0, kD.db)(JD)
            }
            return DD
          }
        }
        const QJ = {
          USER_NOT_FOUND: "user-not-found"
        };
        class XJ extends NJ {
          constructor(DD) {
            super("phone", "phone"), this.params = DD
          }
          static _fromVerification(DD, JD) {
            return new XJ({
              verificationId: DD,
              verificationCode: JD
            })
          }
          static _fromTokenResponse(DD, JD) {
            return new XJ({
              phoneNumber: DD,
              temporaryProof: JD
            })
          }
          _getIdTokenResponse(DD) {
            return async function(DD, JD) {
              return RD(DD, "POST", "/v1/accounts:signInWithPhoneNumber", MD(DD, JD))
            }(DD, this._makeVerificationRequest())
          }
          _linkToIdToken(DD, JD) {
            return async function(DD, JD) {
              const FD = await RD(DD, "POST", "/v1/accounts:signInWithPhoneNumber", MD(DD, JD));
              if (FD.temporaryProof) throw gD(DD, "account-exists-with-different-credential", FD);
              return FD
            }(DD, Object.assign({
              idToken: JD
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(DD) {
            return async function(DD, JD) {
              return RD(DD, "POST", "/v1/accounts:signInWithPhoneNumber", MD(DD, Object.assign(Object.assign({}, JD), {
                operation: "REAUTH"
              })), QJ)
            }(DD, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: DD,
              phoneNumber: JD,
              verificationId: FD,
              verificationCode: kD
            } = this.params;
            return DD && JD ? {
              temporaryProof: DD,
              phoneNumber: JD
            } : {
              sessionInfo: FD,
              code: kD
            }
          }
          toJSON() {
            const DD = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (DD.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (DD.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (DD.verificationCode = this.params.verificationCode), this.params.verificationId && (DD.verificationId = this.params.verificationId), DD
          }
          static fromJSON(DD) {
            "string" === typeof DD && (DD = JSON.parse(DD));
            const {
              verificationId: JD,
              verificationCode: FD,
              phoneNumber: kD,
              temporaryProof: sD
            } = DD;
            return FD || JD || kD || sD ? new XJ({
              verificationId: JD,
              verificationCode: FD,
              phoneNumber: kD,
              temporaryProof: sD
            }) : null
          }
        }
        class wJ {
          constructor(DD) {
            var JD, FD, sD, UD, xD, dD;
            const uD = (0, kD.cb)((0, kD.w)(DD)),
              pD = null !== (JD = uD.apiKey) && void 0 !== JD ? JD : null,
              zD = null !== (FD = uD.oobCode) && void 0 !== FD ? FD : null,
              jD = function(DD) {
                switch (DD) {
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
              }(null !== (sD = uD.mode) && void 0 !== sD ? sD : null);
            cD(pD && zD && jD, "argument-error"), this.apiKey = pD, this.operation = jD, this.code = zD, this.continueUrl = null !== (UD = uD.continueUrl) && void 0 !== UD ? UD : null, this.languageCode = null !== (xD = uD.languageCode) && void 0 !== xD ? xD : null, this.tenantId = null !== (dD = uD.tenantId) && void 0 !== dD ? dD : null
          }
          static parseLink(DD) {
            const JD = function(DD) {
              const JD = (0, kD.cb)((0, kD.w)(DD)).link,
                FD = JD ? (0, kD.cb)((0, kD.w)(JD)).deep_link_id : null,
                sD = (0, kD.cb)((0, kD.w)(DD)).deep_link_id;
              return (sD ? (0, kD.cb)((0, kD.w)(sD)).link : null) || sD || FD || JD || DD
            }(DD);
            try {
              return new wJ(JD)
            } catch (FD) {
              return null
            }
          }
        }

        function WJ(DD) {
          return wJ.parseLink(DD)
        }
        class AJ {
          constructor() {
            this.providerId = AJ.PROVIDER_ID
          }
          static credential(DD, JD) {
            return PJ._fromEmailAndPassword(DD, JD)
          }
          static credentialWithLink(DD, JD) {
            const FD = wJ.parseLink(JD);
            return cD(FD, "argument-error"), PJ._fromEmailAndCode(DD, FD.code, FD.tenantId)
          }
        }
        AJ.PROVIDER_ID = "password", AJ.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", AJ.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class DF {
          constructor(DD) {
            this.providerId = DD, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(DD) {
            this.defaultLanguageCode = DD
          }
          setCustomParameters(DD) {
            return this.customParameters = DD, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class JF extends DF {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(DD) {
            return this.scopes.includes(DD) || this.scopes.push(DD), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class FF extends JF {
          static credentialFromJSON(DD) {
            const JD = "string" === typeof DD ? JSON.parse(DD) : DD;
            return cD("providerId" in JD && "signInMethod" in JD, "argument-error"), OJ._fromParams(JD)
          }
          credential(DD) {
            return this._credential(Object.assign(Object.assign({}, DD), {
              nonce: DD.rawNonce
            }))
          }
          _credential(DD) {
            return cD(DD.idToken || DD.accessToken, "argument-error"), OJ._fromParams(Object.assign(Object.assign({}, DD), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(DD) {
            return FF.oauthCredentialFromTaggedObject(DD)
          }
          static credentialFromError(DD) {
            return FF.oauthCredentialFromTaggedObject(DD.customData || {})
          }
          static oauthCredentialFromTaggedObject(DD) {
            let {
              _tokenResponse: JD
            } = DD;
            if (!JD) return null;
            const {
              oauthIdToken: FD,
              oauthAccessToken: kD,
              oauthTokenSecret: sD,
              pendingToken: UD,
              nonce: xD,
              providerId: dD
            } = JD;
            if (!kD && !sD && !FD && !UD) return null;
            if (!dD) return null;
            try {
              return new FF(dD)._credential({
                idToken: FD,
                accessToken: kD,
                nonce: xD,
                pendingToken: UD
              })
            } catch (uD) {
              return null
            }
          }
        }
        class kF extends JF {
          constructor() {
            super("facebook.com")
          }
          static credential(DD) {
            return OJ._fromParams({
              providerId: kF.PROVIDER_ID,
              signInMethod: kF.FACEBOOK_SIGN_IN_METHOD,
              accessToken: DD
            })
          }
          static credentialFromResult(DD) {
            return kF.credentialFromTaggedObject(DD)
          }
          static credentialFromError(DD) {
            return kF.credentialFromTaggedObject(DD.customData || {})
          }
          static credentialFromTaggedObject(DD) {
            let {
              _tokenResponse: JD
            } = DD;
            if (!JD || !("oauthAccessToken" in JD)) return null;
            if (!JD.oauthAccessToken) return null;
            try {
              return kF.credential(JD.oauthAccessToken)
            } catch (FD) {
              return null
            }
          }
        }
        kF.FACEBOOK_SIGN_IN_METHOD = "facebook.com", kF.PROVIDER_ID = "facebook.com";
        class sF extends JF {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(DD, JD) {
            return OJ._fromParams({
              providerId: sF.PROVIDER_ID,
              signInMethod: sF.GOOGLE_SIGN_IN_METHOD,
              idToken: DD,
              accessToken: JD
            })
          }
          static credentialFromResult(DD) {
            return sF.credentialFromTaggedObject(DD)
          }
          static credentialFromError(DD) {
            return sF.credentialFromTaggedObject(DD.customData || {})
          }
          static credentialFromTaggedObject(DD) {
            let {
              _tokenResponse: JD
            } = DD;
            if (!JD) return null;
            const {
              oauthIdToken: FD,
              oauthAccessToken: kD
            } = JD;
            if (!FD && !kD) return null;
            try {
              return sF.credential(FD, kD)
            } catch (sD) {
              return null
            }
          }
        }
        sF.GOOGLE_SIGN_IN_METHOD = "google.com", sF.PROVIDER_ID = "google.com";
        class UF extends JF {
          constructor() {
            super("github.com")
          }
          static credential(DD) {
            return OJ._fromParams({
              providerId: UF.PROVIDER_ID,
              signInMethod: UF.GITHUB_SIGN_IN_METHOD,
              accessToken: DD
            })
          }
          static credentialFromResult(DD) {
            return UF.credentialFromTaggedObject(DD)
          }
          static credentialFromError(DD) {
            return UF.credentialFromTaggedObject(DD.customData || {})
          }
          static credentialFromTaggedObject(DD) {
            let {
              _tokenResponse: JD
            } = DD;
            if (!JD || !("oauthAccessToken" in JD)) return null;
            if (!JD.oauthAccessToken) return null;
            try {
              return UF.credential(JD.oauthAccessToken)
            } catch (FD) {
              return null
            }
          }
        }
        UF.GITHUB_SIGN_IN_METHOD = "github.com", UF.PROVIDER_ID = "github.com";
        class xF extends NJ {
          constructor(DD, JD) {
            super(DD, DD), this.pendingToken = JD
          }
          _getIdTokenResponse(DD) {
            return lJ(DD, this.buildRequest())
          }
          _linkToIdToken(DD, JD) {
            const FD = this.buildRequest();
            return FD.idToken = JD, lJ(DD, FD)
          }
          _getReauthenticationResolver(DD) {
            const JD = this.buildRequest();
            return JD.autoCreate = !1, lJ(DD, JD)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(DD) {
            const JD = "string" === typeof DD ? JSON.parse(DD) : DD,
              {
                providerId: FD,
                signInMethod: kD,
                pendingToken: sD
              } = JD;
            return FD && kD && sD && FD === kD ? new xF(FD, sD) : null
          }
          static _create(DD, JD) {
            return new xF(DD, JD)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class dF extends DF {
          constructor(DD) {
            cD(DD.startsWith("saml."), "argument-error"), super(DD)
          }
          static credentialFromResult(DD) {
            return dF.samlCredentialFromTaggedObject(DD)
          }
          static credentialFromError(DD) {
            return dF.samlCredentialFromTaggedObject(DD.customData || {})
          }
          static credentialFromJSON(DD) {
            const JD = xF.fromJSON(DD);
            return cD(JD, "argument-error"), JD
          }
          static samlCredentialFromTaggedObject(DD) {
            let {
              _tokenResponse: JD
            } = DD;
            if (!JD) return null;
            const {
              pendingToken: FD,
              providerId: kD
            } = JD;
            if (!FD || !kD) return null;
            try {
              return xF._create(kD, FD)
            } catch (sD) {
              return null
            }
          }
        }
        class uF extends JF {
          constructor() {
            super("twitter.com")
          }
          static credential(DD, JD) {
            return OJ._fromParams({
              providerId: uF.PROVIDER_ID,
              signInMethod: uF.TWITTER_SIGN_IN_METHOD,
              oauthToken: DD,
              oauthTokenSecret: JD
            })
          }
          static credentialFromResult(DD) {
            return uF.credentialFromTaggedObject(DD)
          }
          static credentialFromError(DD) {
            return uF.credentialFromTaggedObject(DD.customData || {})
          }
          static credentialFromTaggedObject(DD) {
            let {
              _tokenResponse: JD
            } = DD;
            if (!JD) return null;
            const {
              oauthAccessToken: FD,
              oauthTokenSecret: kD
            } = JD;
            if (!FD || !kD) return null;
            try {
              return uF.credential(FD, kD)
            } catch (sD) {
              return null
            }
          }
        }
        async function pF(DD, JD) {
          return RD(DD, "POST", "/v1/accounts:signUp", MD(DD, JD))
        }
        uF.TWITTER_SIGN_IN_METHOD = "twitter.com", uF.PROVIDER_ID = "twitter.com";
        class zF {
          constructor(DD) {
            this.user = DD.user, this.providerId = DD.providerId, this._tokenResponse = DD._tokenResponse, this.operationType = DD.operationType
          }
          static async _fromIdTokenResponse(DD, JD, FD) {
            let kD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const sD = await kJ._fromIdTokenResponse(DD, FD, kD),
              UD = jF(FD);
            return new zF({
              user: sD,
              providerId: UD,
              _tokenResponse: FD,
              operationType: JD
            })
          }
          static async _forOperation(DD, JD, FD) {
            await DD._updateTokensIfNecessary(FD, !0);
            const kD = jF(FD);
            return new zF({
              user: DD,
              providerId: kD,
              _tokenResponse: FD,
              operationType: JD
            })
          }
        }

        function jF(DD) {
          return DD.providerId ? DD.providerId : "phoneNumber" in DD ? "phone" : null
        }
        async function tF(DD) {
          var JD;
          const FD = iJ(DD);
          if (await FD._initializationPromise, null === (JD = FD.currentUser) || void 0 === JD ? void 0 : JD.isAnonymous) return new zF({
            user: FD.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const kD = await pF(FD, {
              returnSecureToken: !0
            }),
            sD = await zF._fromIdTokenResponse(FD, "signIn", kD, !0);
          return await FD._updateCurrentUser(sD.user), sD
        }
        class eF extends kD.i {
          constructor(DD, JD, FD, kD) {
            var sD;
            super(JD.code, JD.message), this.operationType = FD, this.user = kD, Object.setPrototypeOf(this, eF.prototype), this.customData = {
              appName: DD.name,
              tenantId: null !== (sD = DD.tenantId) && void 0 !== sD ? sD : void 0,
              _serverResponse: JD.customData._serverResponse,
              operationType: FD
            }
          }
          static _fromErrorAndOperation(DD, JD, FD, kD) {
            return new eF(DD, JD, FD, kD)
          }
        }

        function yF(DD, JD, FD, kD) {
          return ("reauthenticate" === JD ? FD._getReauthenticationResolver(DD) : FD._getIdTokenResponse(DD)).catch((FD => {
            if ("auth/multi-factor-auth-required" === FD.code) throw eF._fromErrorAndOperation(DD, FD, JD, kD);
            throw FD
          }))
        }

        function hF(DD) {
          return new Set(DD.map((DD => {
            let {
              providerId: JD
            } = DD;
            return JD
          })).filter((DD => !!DD)))
        }
        async function rF(DD, JD) {
          const FD = (0, kD.I)(DD);
          await BF(!0, FD, JD);
          const {
            providerUserInfo: sD
          } = await async function(DD, JD) {
            return ND(DD, "POST", "/v1/accounts:update", JD)
          }(FD.auth, {
            idToken: await FD.getIdToken(),
            deleteProvider: [JD]
          }), UD = hF(sD || []);
          return FD.providerData = FD.providerData.filter((DD => UD.has(DD.providerId))), UD.has("phone") || (FD.phoneNumber = null), await FD.auth._persistUserIfCurrent(FD), FD
        }
        async function GF(DD, JD) {
          let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const kD = await XD(DD, JD._linkToIdToken(DD.auth, await DD.getIdToken()), FD);
          return zF._forOperation(DD, "link", kD)
        }
        async function BF(DD, JD, FD) {
          await AD(JD);
          const kD = !1 === DD ? "provider-already-linked" : "no-such-provider";
          cD(hF(JD.providerData).has(FD) === DD, JD.auth, kD)
        }
        async function LF(DD, JD) {
          let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: kD
          } = DD, sD = "reauthenticate";
          try {
            const UD = await XD(DD, yF(kD, sD, JD, DD), FD);
            cD(UD.idToken, kD, "internal-error");
            const xD = QD(UD.idToken);
            cD(xD, kD, "internal-error");
            const {
              sub: dD
            } = xD;
            return cD(DD.uid === dD, kD, "user-mismatch"), zF._forOperation(DD, sD, UD)
          } catch (UD) {
            throw "auth/user-not-found" === (null === UD || void 0 === UD ? void 0 : UD.code) && SD(kD, "user-mismatch"), UD
          }
        }
        async function SF(DD, JD) {
          let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const kD = "signIn",
            sD = await yF(DD, kD, JD),
            UD = await zF._fromIdTokenResponse(DD, kD, sD);
          return FD || await DD._updateCurrentUser(UD.user), UD
        }
        async function fF(DD, JD) {
          return SF(iJ(DD), JD)
        }
        async function nF(DD, JD) {
          const FD = (0, kD.I)(DD);
          return await BF(!1, FD, JD.providerId), GF(FD, JD)
        }
        async function qF(DD, JD) {
          return LF((0, kD.I)(DD), JD)
        }
        async function IF(DD, JD) {
          const FD = iJ(DD),
            kD = await async function(DD, JD) {
              return RD(DD, "POST", "/v1/accounts:signInWithCustomToken", MD(DD, JD))
            }(FD, {
              token: JD,
              returnSecureToken: !0
            }), sD = await zF._fromIdTokenResponse(FD, "signIn", kD);
          return await FD._updateCurrentUser(sD.user), sD
        }
        class cF {
          constructor(DD, JD) {
            this.factorId = DD, this.uid = JD.mfaEnrollmentId, this.enrollmentTime = new Date(JD.enrolledAt).toUTCString(), this.displayName = JD.displayName
          }
          static _fromServerResponse(DD, JD) {
            return "phoneInfo" in JD ? CF._fromServerResponse(DD, JD) : "totpInfo" in JD ? ZF._fromServerResponse(DD, JD) : SD(DD, "internal-error")
          }
        }
        class CF extends cF {
          constructor(DD) {
            super("phone", DD), this.phoneNumber = DD.phoneInfo
          }
          static _fromServerResponse(DD, JD) {
            return new CF(JD)
          }
        }
        class ZF extends cF {
          constructor(DD) {
            super("totp", DD)
          }
          static _fromServerResponse(DD, JD) {
            return new ZF(JD)
          }
        }

        function VF(DD, JD, FD) {
          var kD;
          cD((null === (kD = FD.url) || void 0 === kD ? void 0 : kD.length) > 0, DD, "invalid-continue-uri"), cD("undefined" === typeof FD.dynamicLinkDomain || FD.dynamicLinkDomain.length > 0, DD, "invalid-dynamic-link-domain"), JD.continueUrl = FD.url, JD.dynamicLinkDomain = FD.dynamicLinkDomain, JD.canHandleCodeInApp = FD.handleCodeInApp, FD.iOS && (cD(FD.iOS.bundleId.length > 0, DD, "missing-ios-bundle-id"), JD.iOSBundleId = FD.iOS.bundleId), FD.android && (cD(FD.android.packageName.length > 0, DD, "missing-android-pkg-name"), JD.androidInstallApp = FD.android.installApp, JD.androidMinimumVersionCode = FD.android.minimumVersion, JD.androidPackageName = FD.android.packageName)
        }
        async function bF(DD, JD, FD) {
          var kD;
          const sD = iJ(DD),
            UD = {
              requestType: "PASSWORD_RESET",
              email: JD,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (kD = sD._getRecaptchaConfig()) || void 0 === kD ? void 0 : kD.emailPasswordEnabled) {
            const DD = await VJ(sD, UD, "getOobCode", !0);
            FD && VF(sD, DD, FD), await gJ(sD, DD)
          } else FD && VF(sD, UD, FD), await gJ(sD, UD).catch((async DD => {
            if ("auth/missing-recaptcha-token" !== DD.code) return Promise.reject(DD);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const DD = await VJ(sD, UD, "getOobCode", !0);
              FD && VF(sD, DD, FD), await gJ(sD, DD)
            }
          }))
        }
        async function TF(DD, JD, FD) {
          await aJ((0, kD.I)(DD), {
            oobCode: JD,
            newPassword: FD
          })
        }
        async function iF(DD, JD) {
          await async function(DD, JD) {
            return ND(DD, "POST", "/v1/accounts:update", MD(DD, JD))
          }((0, kD.I)(DD), {
            oobCode: JD
          })
        }
        async function mF(DD, JD) {
          const FD = (0, kD.I)(DD),
            sD = await aJ(FD, {
              oobCode: JD
            }),
            UD = sD.requestType;
          switch (cD(UD, FD, "internal-error"), UD) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              cD(sD.newEmail, FD, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              cD(sD.mfaInfo, FD, "internal-error");
            default:
              cD(sD.email, FD, "internal-error")
          }
          let xD = null;
          return sD.mfaInfo && (xD = cF._fromServerResponse(iJ(FD), sD.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === sD.requestType ? sD.newEmail : sD.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === sD.requestType ? sD.email : sD.newEmail) || null,
              multiFactorInfo: xD
            },
            operation: UD
          }
        }
        async function KF(DD, JD) {
          const {
            data: FD
          } = await mF((0, kD.I)(DD), JD);
          return FD.email
        }
        async function EF(DD, JD, FD) {
          var kD;
          const sD = iJ(DD),
            UD = {
              returnSecureToken: !0,
              email: JD,
              password: FD,
              clientType: "CLIENT_TYPE_WEB"
            };
          let xD;
          if (null === (kD = sD._getRecaptchaConfig()) || void 0 === kD ? void 0 : kD.emailPasswordEnabled) {
            const DD = await VJ(sD, UD, "signUpPassword");
            xD = pF(sD, DD)
          } else xD = pF(sD, UD).catch((async DD => {
            if ("auth/missing-recaptcha-token" === DD.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const DD = await VJ(sD, UD, "signUpPassword");
              return pF(sD, DD)
            }
            return Promise.reject(DD)
          }));
          const dD = await xD.catch((DD => Promise.reject(DD))),
            uD = await zF._fromIdTokenResponse(sD, "signIn", dD);
          return await sD._updateCurrentUser(uD.user), uD
        }

        function YF(DD, JD, FD) {
          return fF((0, kD.I)(DD), AJ.credential(JD, FD))
        }
        async function MF(DD, JD, FD) {
          var kD;
          const sD = iJ(DD),
            UD = {
              requestType: "EMAIL_SIGNIN",
              email: JD,
              clientType: "CLIENT_TYPE_WEB"
            };

          function xD(DD, JD) {
            cD(JD.handleCodeInApp, sD, "argument-error"), JD && VF(sD, DD, JD)
          }
          if (null === (kD = sD._getRecaptchaConfig()) || void 0 === kD ? void 0 : kD.emailPasswordEnabled) {
            const DD = await VJ(sD, UD, "getOobCode", !0);
            xD(DD, FD), await vJ(sD, DD)
          } else xD(UD, FD), await vJ(sD, UD).catch((async DD => {
            if ("auth/missing-recaptcha-token" !== DD.code) return Promise.reject(DD);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const DD = await VJ(sD, UD, "getOobCode", !0);
              xD(DD, FD), await vJ(sD, DD)
            }
          }))
        }

        function NF(DD, JD) {
          const FD = wJ.parseLink(JD);
          return "EMAIL_SIGNIN" === (null === FD || void 0 === FD ? void 0 : FD.operation)
        }
        async function aF(DD, JD, FD) {
          const sD = (0, kD.I)(DD),
            UD = AJ.credentialWithLink(JD, FD || VD());
          return cD(UD._tenantId === (sD.tenantId || null), sD, "tenant-id-mismatch"), fF(sD, UD)
        }
        async function RF(DD, JD) {
          const FD = {
              identifier: JD,
              continueUri: bD() ? VD() : "http://localhost"
            },
            {
              signinMethods: sD
            } = await async function(DD, JD) {
              return ND(DD, "POST", "/v1/accounts:createAuthUri", MD(DD, JD))
            }((0, kD.I)(DD), FD);
          return sD || []
        }
        async function HF(DD, JD) {
          const FD = (0, kD.I)(DD),
            sD = {
              requestType: "VERIFY_EMAIL",
              idToken: await DD.getIdToken()
            };
          JD && VF(FD.auth, sD, JD);
          const {
            email: UD
          } = await async function(DD, JD) {
            return oJ(DD, JD)
          }(FD.auth, sD);
          UD !== DD.email && await DD.reload()
        }
        async function oF(DD, JD, FD) {
          const sD = (0, kD.I)(DD),
            UD = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await DD.getIdToken(),
              newEmail: JD
            };
          FD && VF(sD.auth, UD, FD);
          const {
            email: xD
          } = await async function(DD, JD) {
            return oJ(DD, JD)
          }(sD.auth, UD);
          xD !== DD.email && await DD.reload()
        }
        async function gF(DD, JD) {
          let {
            displayName: FD,
            photoURL: sD
          } = JD;
          if (void 0 === FD && void 0 === sD) return;
          const UD = (0, kD.I)(DD),
            xD = {
              idToken: await UD.getIdToken(),
              displayName: FD,
              photoUrl: sD,
              returnSecureToken: !0
            },
            dD = await XD(UD, async function(DD, JD) {
              return ND(DD, "POST", "/v1/accounts:update", JD)
            }(UD.auth, xD));
          UD.displayName = dD.displayName || null, UD.photoURL = dD.photoUrl || null;
          const uD = UD.providerData.find((DD => {
            let {
              providerId: JD
            } = DD;
            return "password" === JD
          }));
          uD && (uD.displayName = UD.displayName, uD.photoURL = UD.photoURL), await UD._updateTokensIfNecessary(dD)
        }

        function vF(DD, JD) {
          return lF((0, kD.I)(DD), JD, null)
        }

        function PF(DD, JD) {
          return lF((0, kD.I)(DD), null, JD)
        }
        async function lF(DD, JD, FD) {
          const {
            auth: kD
          } = DD, sD = {
            idToken: await DD.getIdToken(),
            returnSecureToken: !0
          };
          JD && (sD.email = JD), FD && (sD.password = FD);
          const UD = await XD(DD, RJ(kD, sD));
          await DD._updateTokensIfNecessary(UD, !0)
        }
        class OF {
          constructor(DD, JD) {
            let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = DD, this.providerId = JD, this.profile = FD
          }
        }
        class QF extends OF {
          constructor(DD, JD, FD, kD) {
            super(DD, JD, FD), this.username = kD
          }
        }
        class XF extends OF {
          constructor(DD, JD) {
            super(DD, "facebook.com", JD)
          }
        }
        class wF extends QF {
          constructor(DD, JD) {
            super(DD, "github.com", JD, "string" === typeof(null === JD || void 0 === JD ? void 0 : JD.login) ? null === JD || void 0 === JD ? void 0 : JD.login : null)
          }
        }
        class WF extends OF {
          constructor(DD, JD) {
            super(DD, "google.com", JD)
          }
        }
        class AF extends QF {
          constructor(DD, JD, FD) {
            super(DD, "twitter.com", JD, FD)
          }
        }

        function Dk(DD) {
          const {
            user: JD,
            _tokenResponse: FD
          } = DD;
          return JD.isAnonymous && !FD ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(DD) {
            var JD, FD;
            if (!DD) return null;
            const {
              providerId: kD
            } = DD, sD = DD.rawUserInfo ? JSON.parse(DD.rawUserInfo) : {}, UD = DD.isNewUser || "identitytoolkit#SignupNewUserResponse" === DD.kind;
            if (!kD && (null === DD || void 0 === DD ? void 0 : DD.idToken)) {
              const kD = null === (FD = null === (JD = QD(DD.idToken)) || void 0 === JD ? void 0 : JD.firebase) || void 0 === FD ? void 0 : FD.sign_in_provider;
              if (kD) return new OF(UD, "anonymous" !== kD && "custom" !== kD ? kD : null)
            }
            if (!kD) return null;
            switch (kD) {
              case "facebook.com":
                return new XF(UD, sD);
              case "github.com":
                return new wF(UD, sD);
              case "google.com":
                return new WF(UD, sD);
              case "twitter.com":
                return new AF(UD, sD, DD.screenName || null);
              case "custom":
              case "anonymous":
                return new OF(UD, null);
              default:
                return new OF(UD, kD, sD)
            }
          }(FD)
        }

        function Jk(DD, JD) {
          return (0, kD.I)(DD).setPersistence(JD)
        }

        function Fk(DD) {
          return iJ(DD).initializeRecaptchaConfig()
        }

        function kk(DD, JD, FD, sD) {
          return (0, kD.I)(DD).onIdTokenChanged(JD, FD, sD)
        }

        function sk(DD, JD, FD) {
          return (0, kD.I)(DD).beforeAuthStateChanged(JD, FD)
        }

        function Uk(DD, JD, FD, sD) {
          return (0, kD.I)(DD).onAuthStateChanged(JD, FD, sD)
        }

        function xk(DD) {
          (0, kD.I)(DD).useDeviceLanguage()
        }

        function dk(DD, JD) {
          return (0, kD.I)(DD).updateCurrentUser(JD)
        }

        function uk(DD) {
          return (0, kD.I)(DD).signOut()
        }
        async function pk(DD) {
          return (0, kD.I)(DD).delete()
        }
        class zk {
          constructor(DD, JD, FD) {
            this.type = DD, this.credential = JD, this.auth = FD
          }
          static _fromIdtoken(DD, JD) {
            return new zk("enroll", DD, JD)
          }
          static _fromMfaPendingCredential(DD) {
            return new zk("signin", DD)
          }
          toJSON() {
            const DD = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [DD]: this.credential
              }
            }
          }
          static fromJSON(DD) {
            var JD, FD;
            if (null === DD || void 0 === DD ? void 0 : DD.multiFactorSession) {
              if (null === (JD = DD.multiFactorSession) || void 0 === JD ? void 0 : JD.pendingCredential) return zk._fromMfaPendingCredential(DD.multiFactorSession.pendingCredential);
              if (null === (FD = DD.multiFactorSession) || void 0 === FD ? void 0 : FD.idToken) return zk._fromIdtoken(DD.multiFactorSession.idToken)
            }
            return null
          }
        }
        class jk {
          constructor(DD, JD, FD) {
            this.session = DD, this.hints = JD, this.signInResolver = FD
          }
          static _fromError(DD, JD) {
            const FD = iJ(DD),
              kD = JD.customData._serverResponse,
              sD = (kD.mfaInfo || []).map((DD => cF._fromServerResponse(FD, DD)));
            cD(kD.mfaPendingCredential, FD, "internal-error");
            const UD = zk._fromMfaPendingCredential(kD.mfaPendingCredential);
            return new jk(UD, sD, (async DD => {
              const sD = await DD._process(FD, UD);
              delete kD.mfaInfo, delete kD.mfaPendingCredential;
              const xD = Object.assign(Object.assign({}, kD), {
                idToken: sD.idToken,
                refreshToken: sD.refreshToken
              });
              switch (JD.operationType) {
                case "signIn":
                  const DD = await zF._fromIdTokenResponse(FD, JD.operationType, xD);
                  return await FD._updateCurrentUser(DD.user), DD;
                case "reauthenticate":
                  return cD(JD.user, FD, "internal-error"), zF._forOperation(JD.user, JD.operationType, xD);
                default:
                  SD(FD, "internal-error")
              }
            }))
          }
          async resolveSignIn(DD) {
            const JD = DD;
            return this.signInResolver(JD)
          }
        }

        function tk(DD, JD) {
          var FD;
          const sD = (0, kD.I)(DD),
            UD = JD;
          return cD(JD.customData.operationType, sD, "argument-error"), cD(null === (FD = UD.customData._serverResponse) || void 0 === FD ? void 0 : FD.mfaPendingCredential, sD, "argument-error"), jk._fromError(sD, UD)
        }
        class ek {
          constructor(DD) {
            this.user = DD, this.enrolledFactors = [], DD._onReload((JD => {
              JD.mfaInfo && (this.enrolledFactors = JD.mfaInfo.map((JD => cF._fromServerResponse(DD.auth, JD))))
            }))
          }
          static _fromUser(DD) {
            return new ek(DD)
          }
          async getSession() {
            return zk._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(DD, JD) {
            const FD = DD,
              kD = await this.getSession(),
              sD = await XD(this.user, FD._process(this.user.auth, kD, JD));
            return await this.user._updateTokensIfNecessary(sD), this.user.reload()
          }
          async unenroll(DD) {
            const JD = "string" === typeof DD ? DD : DD.uid,
              FD = await this.user.getIdToken();
            try {
              const DD = await XD(this.user, (kD = this.user.auth, sD = {
                idToken: FD,
                mfaEnrollmentId: JD
              }, ND(kD, "POST", "/v2/accounts/mfaEnrollment:withdraw", MD(kD, sD))));
              this.enrolledFactors = this.enrolledFactors.filter((DD => {
                let {
                  uid: FD
                } = DD;
                return FD !== JD
              })), await this.user._updateTokensIfNecessary(DD), await this.user.reload()
            } catch (UD) {
              throw UD
            }
            var kD, sD
          }
        }
        const yk = new WeakMap;

        function hk(DD) {
          const JD = (0, kD.I)(DD);
          return yk.has(JD) || yk.set(JD, ek._fromUser(JD)), yk.get(JD)
        }
        const rk = "__sak";
        class Gk {
          constructor(DD, JD) {
            this.storageRetriever = DD, this.type = JD
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(rk, "1"), this.storage.removeItem(rk), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (DD) {
              return Promise.resolve(!1)
            }
          }
          _set(DD, JD) {
            return this.storage.setItem(DD, JSON.stringify(JD)), Promise.resolve()
          }
          _get(DD) {
            const JD = this.storage.getItem(DD);
            return Promise.resolve(JD ? JSON.parse(JD) : null)
          }
          _remove(DD) {
            return this.storage.removeItem(DD), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class Bk extends Gk {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (DD, JD) => this.onStorageEvent(DD, JD), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const DD = (0, kD.J)();
              return tJ(DD) || BJ(DD)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (DD) {
                return !1
              }
            }(), this.fallbackToPolling = LJ(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(DD) {
            for (const JD of Object.keys(this.listeners)) {
              const FD = this.storage.getItem(JD),
                kD = this.localCache[JD];
              FD !== kD && DD(JD, kD, FD)
            }
          }
          onStorageEvent(DD) {
            let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!DD.key) return void this.forAllChangedKeys(((DD, JD, FD) => {
              this.notifyListeners(DD, FD)
            }));
            const FD = DD.key;
            if (JD ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const kD = this.storage.getItem(FD);
              if (DD.newValue !== kD) null !== DD.newValue ? this.storage.setItem(FD, DD.newValue) : this.storage.removeItem(FD);
              else if (this.localCache[FD] === DD.newValue && !JD) return
            }
            const sD = () => {
                const DD = this.storage.getItem(FD);
                (JD || this.localCache[FD] !== DD) && this.notifyListeners(FD, DD)
              },
              UD = this.storage.getItem(FD);
            (0, kD.T)() && 10 === document.documentMode && UD !== DD.newValue && DD.newValue !== DD.oldValue ? setTimeout(sD, 10) : sD()
          }
          notifyListeners(DD, JD) {
            this.localCache[DD] = JD;
            const FD = this.listeners[DD];
            if (FD)
              for (const kD of Array.from(FD)) kD(JD ? JSON.parse(JD) : JD)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((DD, JD, FD) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: DD,
                  oldValue: JD,
                  newValue: FD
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
          _addListener(DD, JD) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[DD] || (this.listeners[DD] = new Set, this.localCache[DD] = this.storage.getItem(DD)), this.listeners[DD].add(JD)
          }
          _removeListener(DD, JD) {
            this.listeners[DD] && (this.listeners[DD].delete(JD), 0 === this.listeners[DD].size && delete this.listeners[DD]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(DD, JD) {
            await super._set(DD, JD), this.localCache[DD] = JSON.stringify(JD)
          }
          async _get(DD) {
            const JD = await super._get(DD);
            return this.localCache[DD] = JSON.stringify(JD), JD
          }
          async _remove(DD) {
            await super._remove(DD), delete this.localCache[DD]
          }
        }
        Bk.type = "LOCAL";
        const Lk = Bk;
        class Sk extends Gk {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(DD, JD) {}
          _removeListener(DD, JD) {}
        }
        Sk.type = "SESSION";
        const fk = Sk;
        class nk {
          constructor(DD) {
            this.eventTarget = DD, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(DD) {
            const JD = this.receivers.find((JD => JD.isListeningto(DD)));
            if (JD) return JD;
            const FD = new nk(DD);
            return this.receivers.push(FD), FD
          }
          isListeningto(DD) {
            return this.eventTarget === DD
          }
          async handleEvent(DD) {
            const JD = DD,
              {
                eventId: FD,
                eventType: kD,
                data: sD
              } = JD.data,
              UD = this.handlersMap[kD];
            if (!(null === UD || void 0 === UD ? void 0 : UD.size)) return;
            JD.ports[0].postMessage({
              status: "ack",
              eventId: FD,
              eventType: kD
            });
            const xD = Array.from(UD).map((async DD => DD(JD.origin, sD))),
              dD = await
            function(DD) {
              return Promise.all(DD.map((async DD => {
                try {
                  return {
                    fulfilled: !0,
                    value: await DD
                  }
                } catch (JD) {
                  return {
                    fulfilled: !1,
                    reason: JD
                  }
                }
              })))
            }(xD);
            JD.ports[0].postMessage({
              status: "done",
              eventId: FD,
              eventType: kD,
              response: dD
            })
          }
          _subscribe(DD, JD) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[DD] || (this.handlersMap[DD] = new Set), this.handlersMap[DD].add(JD)
          }
          _unsubscribe(DD, JD) {
            this.handlersMap[DD] && JD && this.handlersMap[DD].delete(JD), JD && 0 !== this.handlersMap[DD].size || delete this.handlersMap[DD], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function qk() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            FD = "";
          for (let kD = 0; kD < JD; kD++) FD += Math.floor(10 * Math.random());
          return DD + FD
        }
        nk.receivers = [];
        class Ik {
          constructor(DD) {
            this.target = DD, this.handlers = new Set
          }
          removeMessageHandler(DD) {
            DD.messageChannel && (DD.messageChannel.port1.removeEventListener("message", DD.Ut), DD.messageChannel.port1.close()), this.handlers.delete(DD)
          }
          async _send(DD, JD) {
            let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const kD = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!kD) throw new Error("connection_unavailable");
            let sD, UD;
            return new Promise(((xD, dD) => {
              const uD = qk("", 20);
              kD.port1.start();
              const pD = setTimeout((() => {
                dD(new Error("unsupported_event"))
              }), FD);
              UD = {
                messageChannel: kD,
                Ut(DD) {
                  const JD = DD;
                  if (JD.data.eventId === uD) switch (JD.data.status) {
                    case "ack":
                      clearTimeout(pD), sD = setTimeout((() => {
                        dD(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(sD), xD(JD.data.response);
                      break;
                    default:
                      clearTimeout(pD), clearTimeout(sD), dD(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(UD), kD.port1.addEventListener("message", UD.Ut), this.target.postMessage({
                eventType: DD,
                eventId: uD,
                data: JD
              }, [kD.port2])
            })).finally((() => {
              UD && this.removeMessageHandler(UD)
            }))
          }
        }

        function ck() {
          return window
        }

        function Ck() {
          return "undefined" !== typeof ck().WorkerGlobalScope && "function" === typeof ck().importScripts
        }
        const Zk = "firebaseLocalStorageDb",
          Vk = "firebaseLocalStorage",
          bk = "fbase_key";
        class Tk {
          constructor(DD) {
            this.request = DD
          }
          toPromise() {
            return new Promise(((DD, JD) => {
              this.request.addEventListener("success", (() => {
                DD(this.request.result)
              })), this.request.addEventListener("error", (() => {
                JD(this.request.error)
              }))
            }))
          }
        }

        function ik(DD, JD) {
          return DD.transaction([Vk], JD ? "readwrite" : "readonly").objectStore(Vk)
        }

        function mk() {
          const DD = indexedDB.open(Zk, 1);
          return new Promise(((JD, FD) => {
            DD.addEventListener("error", (() => {
              FD(DD.error)
            })), DD.addEventListener("upgradeneeded", (() => {
              const JD = DD.result;
              try {
                JD.createObjectStore(Vk, {
                  keyPath: bk
                })
              } catch (kD) {
                FD(kD)
              }
            })), DD.addEventListener("success", (async () => {
              const FD = DD.result;
              FD.objectStoreNames.contains(Vk) ? JD(FD) : (FD.close(), await
                function() {
                  const DD = indexedDB.deleteDatabase(Zk);
                  return new Tk(DD).toPromise()
                }(), JD(await mk()))
            }))
          }))
        }
        async function Kk(DD, JD, FD) {
          const kD = ik(DD, !0).put({
            [bk]: JD,
            value: FD
          });
          return new Tk(kD).toPromise()
        }

        function Ek(DD, JD) {
          const FD = ik(DD, !0).delete(JD);
          return new Tk(FD).toPromise()
        }
        class Yk {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await mk()), this.db
          }
          async _withRetries(DD) {
            let JD = 0;
            for (;;) try {
              const JD = await this._openDb();
              return await DD(JD)
            } catch (FD) {
              if (JD++ > 3) throw FD;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return Ck() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = nk._getInstance(Ck() ? self : null), this.receiver._subscribe("keyChanged", (async (DD, JD) => ({
              keyProcessed: (await this._poll()).includes(JD.key)
            }))), this.receiver._subscribe("ping", (async (DD, JD) => ["keyChanged"]))
          }
          async initializeSender() {
            var DD, JD;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (DD) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new Ik(this.activeServiceWorker);
            const FD = await this.sender._send("ping", {}, 800);
            FD && (null === (DD = FD[0]) || void 0 === DD ? void 0 : DD.fulfilled) && (null === (JD = FD[0]) || void 0 === JD ? void 0 : JD.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(DD) {
            if (this.sender && this.activeServiceWorker && function() {
                var DD;
                return (null === (DD = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === DD ? void 0 : DD.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: DD
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (JD) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const DD = await mk();
              return await Kk(DD, rk, "1"), await Ek(DD, rk), !0
            } catch (DD) {}
            return !1
          }
          async _withPendingWrite(DD) {
            this.pendingWrites++;
            try {
              await DD()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(DD, JD) {
            return this._withPendingWrite((async () => (await this._withRetries((FD => Kk(FD, DD, JD))), this.localCache[DD] = JD, this.notifyServiceWorker(DD))))
          }
          async _get(DD) {
            const JD = await this._withRetries((JD => async function(DD, JD) {
              const FD = ik(DD, !1).get(JD),
                kD = await new Tk(FD).toPromise();
              return void 0 === kD ? null : kD.value
            }(JD, DD)));
            return this.localCache[DD] = JD, JD
          }
          async _remove(DD) {
            return this._withPendingWrite((async () => (await this._withRetries((JD => Ek(JD, DD))), delete this.localCache[DD], this.notifyServiceWorker(DD))))
          }
          async _poll() {
            const DD = await this._withRetries((DD => {
              const JD = ik(DD, !1).getAll();
              return new Tk(JD).toPromise()
            }));
            if (!DD) return [];
            if (0 !== this.pendingWrites) return [];
            const JD = [],
              FD = new Set;
            for (const {
                fbase_key: kD,
                value: sD
              }
              of DD) FD.add(kD), JSON.stringify(this.localCache[kD]) !== JSON.stringify(sD) && (this.notifyListeners(kD, sD), JD.push(kD));
            for (const kD of Object.keys(this.localCache)) this.localCache[kD] && !FD.has(kD) && (this.notifyListeners(kD, null), JD.push(kD));
            return JD
          }
          notifyListeners(DD, JD) {
            this.localCache[DD] = JD;
            const FD = this.listeners[DD];
            if (FD)
              for (const kD of Array.from(FD)) kD(JD)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(DD, JD) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[DD] || (this.listeners[DD] = new Set, this._get(DD)), this.listeners[DD].add(JD)
          }
          _removeListener(DD, JD) {
            this.listeners[DD] && (this.listeners[DD].delete(JD), 0 === this.listeners[DD].size && delete this.listeners[DD]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        Yk.type = "LOCAL";
        const Mk = Yk;
        const Nk = 1e12;
        class ak {
          constructor(DD) {
            this.auth = DD, this.counter = Nk, this._widgets = new Map
          }
          render(DD, JD) {
            const FD = this.counter;
            return this._widgets.set(FD, new Rk(DD, this.auth.name, JD || {})), this.counter++, FD
          }
          reset(DD) {
            var JD;
            const FD = DD || Nk;
            null === (JD = this._widgets.get(FD)) || void 0 === JD || JD.delete(), this._widgets.delete(FD)
          }
          getResponse(DD) {
            var JD;
            const FD = DD || Nk;
            return (null === (JD = this._widgets.get(FD)) || void 0 === JD ? void 0 : JD.getResponse()) || ""
          }
          async execute(DD) {
            var JD;
            const FD = DD || Nk;
            return null === (JD = this._widgets.get(FD)) || void 0 === JD || JD.execute(), ""
          }
        }
        class Rk {
          constructor(DD, JD, FD) {
            this.params = FD, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const kD = "string" === typeof DD ? document.getElementById(DD) : DD;
            cD(kD, "argument-error", {
              appName: JD
            }), this.container = kD, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(DD) {
                const JD = [],
                  FD = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let kD = 0; kD < DD; kD++) JD.push(FD.charAt(Math.floor(Math.random() * FD.length)));
                return JD.join("")
              }(50);
              const {
                callback: DD,
                "expired-callback": JD
              } = this.params;
              if (DD) try {
                DD(this.responseToken)
              } catch (FD) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, JD) try {
                  JD()
                } catch (FD) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const Hk = CJ("rcb"),
          gk = new iD(3e4, 6e4);
        class vk {
          constructor() {
            var DD;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (DD = ck().grecaptcha) || void 0 === DD ? void 0 : DD.render)
          }
          load(DD) {
            let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return cD(function(DD) {
              return DD.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(DD)
            }(JD), DD, "argument-error"), this.shouldResolveImmediately(JD) && nJ(ck().grecaptcha) ? Promise.resolve(ck().grecaptcha) : new Promise(((FD, sD) => {
              const UD = ck().setTimeout((() => {
                sD(fD(DD, "network-request-failed"))
              }), gk.get());
              ck()[Hk] = () => {
                ck().clearTimeout(UD), delete ck()[Hk];
                const kD = ck().grecaptcha;
                if (!kD || !nJ(kD)) return void sD(fD(DD, "internal-error"));
                const xD = kD.render;
                kD.render = (DD, JD) => {
                  const FD = xD(DD, JD);
                  return this.counter++, FD
                }, this.hostLanguage = JD, FD(kD)
              };
              cJ(`https://www.google.com/recaptcha/api.js??${(0,kD.db)({onload:Hk,render:"explicit",hl:JD})}`).catch((() => {
                clearTimeout(UD), sD(fD(DD, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(DD) {
            var JD;
            return !!(null === (JD = ck().grecaptcha) || void 0 === JD ? void 0 : JD.render) && (DD === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class Pk {
          async load(DD) {
            return new ak(DD)
          }
          clearedOneInstance() {}
        }
        const lk = "recaptcha",
          Ok = {
            theme: "light",
            type: "image"
          };
        class Qk {
          constructor(DD) {
            let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, Ok),
              FD = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = JD, this.type = lk, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = iJ(FD), this.isInvisible = "invisible" === this.parameters.size, cD("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const kD = "string" === typeof DD ? document.getElementById(DD) : DD;
            cD(kD, this.auth, "argument-error"), this.container = kD, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new Pk : new vk, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const DD = await this.render(),
              JD = this.getAssertedRecaptcha(),
              FD = JD.getResponse(DD);
            return FD || new Promise((FD => {
              const kD = DD => {
                DD && (this.tokenChangeListeners.delete(kD), FD(DD))
              };
              this.tokenChangeListeners.add(kD), this.isInvisible && JD.execute(DD)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (DD) {
              return Promise.reject(DD)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((DD => {
              throw this.renderPromise = null, DD
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((DD => {
              this.container.removeChild(DD)
            }))
          }
          validateStartingState() {
            cD(!this.parameters.sitekey, this.auth, "argument-error"), cD(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), cD("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(DD) {
            return JD => {
              if (this.tokenChangeListeners.forEach((DD => DD(JD))), "function" === typeof DD) DD(JD);
              else if ("string" === typeof DD) {
                const FD = ck()[DD];
                "function" === typeof FD && FD(JD)
              }
            }
          }
          assertNotDestroyed() {
            cD(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let DD = this.container;
              if (!this.isInvisible) {
                const JD = document.createElement("div");
                DD.appendChild(JD), DD = JD
              }
              this.widgetId = this.getAssertedRecaptcha().render(DD, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            cD(bD() && !Ck(), this.auth, "internal-error"), await
            function() {
              let DD = null;
              return new Promise((JD => {
                "complete" !== document.readyState ? (DD = () => JD(), window.addEventListener("load", DD)) : JD()
              })).catch((JD => {
                throw DD && window.removeEventListener("load", DD), JD
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const DD = await async function(DD) {
              return (await ND(DD, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            cD(DD, this.auth, "internal-error"), this.parameters.sitekey = DD
          }
          getAssertedRecaptcha() {
            return cD(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class Xk {
          constructor(DD, JD) {
            this.verificationId = DD, this.onConfirmation = JD
          }
          confirm(DD) {
            const JD = XJ._fromVerification(this.verificationId, DD);
            return this.onConfirmation(JD)
          }
        }
        async function wk(DD, JD, FD) {
          const sD = iJ(DD),
            UD = await Ds(sD, JD, (0, kD.I)(FD));
          return new Xk(UD, (DD => fF(sD, DD)))
        }
        async function Wk(DD, JD, FD) {
          const sD = (0, kD.I)(DD);
          await BF(!1, sD, "phone");
          const UD = await Ds(sD.auth, JD, (0, kD.I)(FD));
          return new Xk(UD, (DD => nF(sD, DD)))
        }
        async function Ak(DD, JD, FD) {
          const sD = (0, kD.I)(DD),
            UD = await Ds(sD.auth, JD, (0, kD.I)(FD));
          return new Xk(UD, (DD => qF(sD, DD)))
        }
        async function Ds(DD, JD, FD) {
          var kD;
          const sD = await FD.verify();
          try {
            let UD;
            if (cD("string" === typeof sD, DD, "argument-error"), cD(FD.type === lk, DD, "argument-error"), UD = "string" === typeof JD ? {
                phoneNumber: JD
              } : JD, "session" in UD) {
              const JD = UD.session;
              if ("phoneNumber" in UD) {
                cD("enroll" === JD.type, DD, "internal-error");
                const FD = await
                function(DD, JD) {
                  return ND(DD, "POST", "/v2/accounts/mfaEnrollment:start", MD(DD, JD))
                }(DD, {
                  idToken: JD.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: UD.phoneNumber,
                    recaptchaToken: sD
                  }
                });
                return FD.phoneSessionInfo.sessionInfo
              } {
                cD("signin" === JD.type, DD, "internal-error");
                const FD = (null === (kD = UD.multiFactorHint) || void 0 === kD ? void 0 : kD.uid) || UD.multiFactorUid;
                cD(FD, DD, "missing-multi-factor-info");
                const xD = await
                function(DD, JD) {
                  return ND(DD, "POST", "/v2/accounts/mfaSignIn:start", MD(DD, JD))
                }(DD, {
                  mfaPendingCredential: JD.credential,
                  mfaEnrollmentId: FD,
                  phoneSignInInfo: {
                    recaptchaToken: sD
                  }
                });
                return xD.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: JD
              } = await async function(DD, JD) {
                return ND(DD, "POST", "/v1/accounts:sendVerificationCode", MD(DD, JD))
              }(DD, {
                phoneNumber: UD.phoneNumber,
                recaptchaToken: sD
              });
              return JD
            }
          } finally {
            FD._reset()
          }
        }
        async function Fs(DD, JD) {
          await GF((0, kD.I)(DD), JD)
        }
        class ks {
          constructor(DD) {
            this.providerId = ks.PROVIDER_ID, this.auth = iJ(DD)
          }
          verifyPhoneNumber(DD, JD) {
            return Ds(this.auth, DD, (0, kD.I)(JD))
          }
          static credential(DD, JD) {
            return XJ._fromVerification(DD, JD)
          }
          static credentialFromResult(DD) {
            const JD = DD;
            return ks.credentialFromTaggedObject(JD)
          }
          static credentialFromError(DD) {
            return ks.credentialFromTaggedObject(DD.customData || {})
          }
          static credentialFromTaggedObject(DD) {
            let {
              _tokenResponse: JD
            } = DD;
            if (!JD) return null;
            const {
              phoneNumber: FD,
              temporaryProof: kD
            } = JD;
            return FD && kD ? XJ._fromTokenResponse(FD, kD) : null
          }
        }

        function ss(DD, JD) {
          return JD ? UJ(JD) : (cD(DD._popupRedirectResolver, DD, "argument-error"), DD._popupRedirectResolver)
        }
        ks.PROVIDER_ID = "phone", ks.PHONE_SIGN_IN_METHOD = "phone";
        class Us extends NJ {
          constructor(DD) {
            super("custom", "custom"), this.params = DD
          }
          _getIdTokenResponse(DD) {
            return lJ(DD, this._buildIdpRequest())
          }
          _linkToIdToken(DD, JD) {
            return lJ(DD, this._buildIdpRequest(JD))
          }
          _getReauthenticationResolver(DD) {
            return lJ(DD, this._buildIdpRequest())
          }
          _buildIdpRequest(DD) {
            const JD = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return DD && (JD.idToken = DD), JD
          }
        }

        function xs(DD) {
          return SF(DD.auth, new Us(DD), DD.bypassAuthState)
        }

        function ds(DD) {
          const {
            auth: JD,
            user: FD
          } = DD;
          return cD(FD, JD, "internal-error"), LF(FD, new Us(DD), DD.bypassAuthState)
        }
        async function us(DD) {
          const {
            auth: JD,
            user: FD
          } = DD;
          return cD(FD, JD, "internal-error"), GF(FD, new Us(DD), DD.bypassAuthState)
        }
        class ps {
          constructor(DD, JD, FD, kD) {
            let sD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = DD, this.resolver = FD, this.user = kD, this.bypassAuthState = sD, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(JD) ? JD : [JD]
          }
          execute() {
            return new Promise((async (DD, JD) => {
              this.pendingPromise = {
                resolve: DD,
                reject: JD
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (FD) {
                this.reject(FD)
              }
            }))
          }
          async onAuthEvent(DD) {
            const {
              urlResponse: JD,
              sessionId: FD,
              postBody: kD,
              tenantId: sD,
              error: UD,
              type: xD
            } = DD;
            if (UD) return void this.reject(UD);
            const dD = {
              auth: this.auth,
              requestUri: JD,
              sessionId: FD,
              tenantId: sD || void 0,
              postBody: kD || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(xD)(dD))
            } catch (uD) {
              this.reject(uD)
            }
          }
          onError(DD) {
            this.reject(DD)
          }
          getIdpTask(DD) {
            switch (DD) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return xs;
              case "linkViaPopup":
              case "linkViaRedirect":
                return us;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return ds;
              default:
                SD(this.auth, "internal-error")
            }
          }
          resolve(DD) {
            ZD(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(DD), this.unregisterAndCleanUp()
          }
          reject(DD) {
            ZD(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(DD), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const zs = new iD(2e3, 1e4);
        async function ts(DD, JD, FD) {
          const kD = iJ(DD);
          qD(DD, JD, DF);
          const sD = ss(kD, FD);
          return new hs(kD, "signInViaPopup", JD, sD).executeNotNull()
        }
        async function es(DD, JD, FD) {
          const sD = (0, kD.I)(DD);
          qD(sD.auth, JD, DF);
          const UD = ss(sD.auth, FD);
          return new hs(sD.auth, "reauthViaPopup", JD, UD, sD).executeNotNull()
        }
        async function ys(DD, JD, FD) {
          const sD = (0, kD.I)(DD);
          qD(sD.auth, JD, DF);
          const UD = ss(sD.auth, FD);
          return new hs(sD.auth, "linkViaPopup", JD, UD, sD).executeNotNull()
        }
        class hs extends ps {
          constructor(DD, JD, FD, kD, sD) {
            super(DD, JD, kD, sD), this.provider = FD, this.authWindow = null, this.pollId = null, hs.currentPopupAction && hs.currentPopupAction.cancel(), hs.currentPopupAction = this
          }
          async executeNotNull() {
            const DD = await this.execute();
            return cD(DD, this.auth, "internal-error"), DD
          }
          async onExecution() {
            ZD(1 === this.filter.length, "Popup operations only handle one event");
            const DD = qk();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], DD), this.authWindow.associatedEvent = DD, this.resolver._originValidation(this.auth).catch((DD => {
              this.reject(DD)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (DD => {
              DD || this.reject(fD(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var DD;
            return (null === (DD = this.authWindow) || void 0 === DD ? void 0 : DD.associatedEvent) || null
          }
          cancel() {
            this.reject(fD(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, hs.currentPopupAction = null
          }
          pollUserCancellation() {
            const DD = () => {
              var JD, FD;
              (null === (FD = null === (JD = this.authWindow) || void 0 === JD ? void 0 : JD.window) || void 0 === FD ? void 0 : FD.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(fD(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(DD, zs.get())
            };
            DD()
          }
        }
        hs.currentPopupAction = null;
        const rs = "pendingRedirect",
          Gs = new Map;
        class Bs extends ps {
          constructor(DD, JD) {
            super(DD, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], JD, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let DD = Gs.get(this.auth._key());
            if (!DD) {
              try {
                const JD = await async function(DD, JD) {
                  const FD = ns(JD),
                    kD = fs(DD);
                  if (!await kD._isAvailable()) return !1;
                  const sD = "true" === await kD._get(FD);
                  return await kD._remove(FD), sD
                }(this.resolver, this.auth) ? await super.execute() : null;
                DD = () => Promise.resolve(JD)
              } catch (JD) {
                DD = () => Promise.reject(JD)
              }
              Gs.set(this.auth._key(), DD)
            }
            return this.bypassAuthState || Gs.set(this.auth._key(), (() => Promise.resolve(null))), DD()
          }
          async onAuthEvent(DD) {
            if ("signInViaRedirect" === DD.type) return super.onAuthEvent(DD);
            if ("unknown" !== DD.type) {
              if (DD.eventId) {
                const JD = await this.auth._redirectUserForId(DD.eventId);
                if (JD) return this.user = JD, super.onAuthEvent(DD);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function Ls(DD, JD) {
          return fs(DD)._set(ns(JD), "true")
        }

        function Ss(DD, JD) {
          Gs.set(DD._key(), JD)
        }

        function fs(DD) {
          return UJ(DD._redirectPersistence)
        }

        function ns(DD) {
          return uJ(rs, DD.config.apiKey, DD.name)
        }

        function qs(DD, JD, FD) {
          return async function(DD, JD, FD) {
            const kD = iJ(DD);
            qD(DD, JD, DF), await kD._initializationPromise;
            const sD = ss(kD, FD);
            return await Ls(sD, kD), sD._openRedirect(kD, JD, "signInViaRedirect")
          }(DD, JD, FD)
        }

        function Is(DD, JD, FD) {
          return async function(DD, JD, FD) {
            const sD = (0, kD.I)(DD);
            qD(sD.auth, JD, DF), await sD.auth._initializationPromise;
            const UD = ss(sD.auth, FD);
            await Ls(UD, sD.auth);
            const xD = await Vs(sD);
            return UD._openRedirect(sD.auth, JD, "reauthViaRedirect", xD)
          }(DD, JD, FD)
        }

        function cs(DD, JD, FD) {
          return async function(DD, JD, FD) {
            const sD = (0, kD.I)(DD);
            qD(sD.auth, JD, DF), await sD.auth._initializationPromise;
            const UD = ss(sD.auth, FD);
            await BF(!1, sD, JD.providerId), await Ls(UD, sD.auth);
            const xD = await Vs(sD);
            return UD._openRedirect(sD.auth, JD, "linkViaRedirect", xD)
          }(DD, JD, FD)
        }
        async function Cs(DD, JD) {
          return await iJ(DD)._initializationPromise, Zs(DD, JD, !1)
        }
        async function Zs(DD, JD) {
          let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const kD = iJ(DD),
            sD = ss(kD, JD),
            UD = new Bs(kD, sD, FD),
            xD = await UD.execute();
          return xD && !FD && (delete xD.user._redirectEventId, await kD._persistUserIfCurrent(xD.user), await kD._setRedirectUser(null, JD)), xD
        }
        async function Vs(DD) {
          const JD = qk(`${DD.uid}:::`);
          return DD._redirectEventId = JD, await DD.auth._setRedirectUser(DD), await DD.auth._persistUserIfCurrent(DD), JD
        }
        class bs {
          constructor(DD) {
            this.auth = DD, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(DD) {
            this.consumers.add(DD), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, DD) && (this.sendToConsumer(this.queuedRedirectEvent, DD), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(DD) {
            this.consumers.delete(DD)
          }
          onEvent(DD) {
            if (this.hasEventBeenHandled(DD)) return !1;
            let JD = !1;
            return this.consumers.forEach((FD => {
              this.isEventForConsumer(DD, FD) && (JD = !0, this.sendToConsumer(DD, FD), this.saveEventToCache(DD))
            })), this.hasHandledPotentialRedirect || ! function(DD) {
              switch (DD.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return is(DD);
                default:
                  return !1
              }
            }(DD) || (this.hasHandledPotentialRedirect = !0, JD || (this.queuedRedirectEvent = DD, JD = !0)), JD
          }
          sendToConsumer(DD, JD) {
            var FD;
            if (DD.error && !is(DD)) {
              const kD = (null === (FD = DD.error.code) || void 0 === FD ? void 0 : FD.split("auth/")[1]) || "internal-error";
              JD.onError(fD(this.auth, kD))
            } else JD.onAuthEvent(DD)
          }
          isEventForConsumer(DD, JD) {
            const FD = null === JD.eventId || !!DD.eventId && DD.eventId === JD.eventId;
            return JD.filter.includes(DD.type) && FD
          }
          hasEventBeenHandled(DD) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(Ts(DD))
          }
          saveEventToCache(DD) {
            this.cachedEventUids.add(Ts(DD)), this.lastProcessedEventTime = Date.now()
          }
        }

        function Ts(DD) {
          return [DD.type, DD.eventId, DD.sessionId, DD.tenantId].filter((DD => DD)).join("-")
        }

        function is(DD) {
          let {
            type: JD,
            error: FD
          } = DD;
          return "unknown" === JD && "auth/no-auth-event" === (null === FD || void 0 === FD ? void 0 : FD.code)
        }
        const ms = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          Ks = /^https?/;
        async function Es(DD) {
          if (DD.config.emulator) return;
          const {
            authorizedDomains: JD
          } = await async function(DD) {
            return ND(DD, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(DD);
          for (const kD of JD) try {
            if (Ys(kD)) return
          } catch (FD) {}
          SD(DD, "unauthorized-domain")
        }

        function Ys(DD) {
          const JD = VD(),
            {
              protocol: FD,
              hostname: kD
            } = new URL(JD);
          if (DD.startsWith("chrome-extension://")) {
            const sD = new URL(DD);
            return "" === sD.hostname && "" === kD ? "chrome-extension:" === FD && DD.replace("chrome-extension://", "") === JD.replace("chrome-extension://", "") : "chrome-extension:" === FD && sD.hostname === kD
          }
          if (!Ks.test(FD)) return !1;
          if (ms.test(DD)) return kD === DD;
          const sD = DD.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + sD + "|" + sD + ")$", "i").test(kD)
        }
        const Ms = new iD(3e4, 6e4);

        function Ns() {
          const DD = ck().___jsl;
          if (null === DD || void 0 === DD ? void 0 : DD.H)
            for (const JD of Object.keys(DD.H))
              if (DD.H[JD].r = DD.H[JD].r || [], DD.H[JD].L = DD.H[JD].L || [], DD.H[JD].r = [...DD.H[JD].L], DD.CP)
                for (let FD = 0; FD < DD.CP.length; FD++) DD.CP[FD] = null
        }
        let as = null;

        function Rs(DD) {
          return as = as || function(DD) {
            return new Promise(((JD, FD) => {
              var kD, sD, UD;

              function xD() {
                Ns(), gapi.load("gapi.iframes", {
                  callback: () => {
                    JD(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    Ns(), FD(fD(DD, "network-request-failed"))
                  },
                  timeout: Ms.get()
                })
              }
              if (null === (sD = null === (kD = ck().gapi) || void 0 === kD ? void 0 : kD.iframes) || void 0 === sD ? void 0 : sD.Iframe) JD(gapi.iframes.getContext());
              else {
                if (!(null === (UD = ck().gapi) || void 0 === UD ? void 0 : UD.load)) {
                  const JD = CJ("iframefcb");
                  return ck()[JD] = () => {
                    gapi.load ? xD() : FD(fD(DD, "network-request-failed"))
                  }, cJ(`https://apis.google.com/js/api.js?onload=${JD}`).catch((DD => FD(DD)))
                }
                xD()
              }
            })).catch((DD => {
              throw as = null, DD
            }))
          }(DD), as
        }
        const Hs = new iD(5e3, 15e3),
          os = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          gs = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function vs(DD) {
          const JD = DD.config;
          cD(JD.authDomain, DD, "auth-domain-config-required");
          const FD = JD.emulator ? mD(JD, "emulator/auth/iframe") : `https://${DD.config.authDomain}/__/auth/iframe`,
            UD = {
              apiKey: JD.apiKey,
              appName: DD.name,
              v: sD.e
            },
            xD = gs.get(DD.config.apiHost);
          xD && (UD.eid = xD);
          const dD = DD._getFrameworks();
          return dD.length && (UD.fw = dD.join(",")), `${FD}?${(0,kD.db)(UD).slice(1)}`
        }
        const Ps = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class ls {
          constructor(DD) {
            this.window = DD, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (DD) {}
          }
        }

        function Os(DD, JD, FD) {
          let sD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            UD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const xD = Math.max((window.screen.availHeight - UD) / 2, 0).toString(),
            dD = Math.max((window.screen.availWidth - sD) / 2, 0).toString();
          let uD = "";
          const pD = Object.assign(Object.assign({}, Ps), {
              width: sD.toString(),
              height: UD.toString(),
              top: xD,
              left: dD
            }),
            zD = (0, kD.J)().toLowerCase();
          FD && (uD = eJ(zD) ? "_blank" : FD), jJ(zD) && (JD = JD || "http://localhost", pD.scrollbars = "yes");
          const jD = Object.entries(pD).reduce(((DD, JD) => {
            let [FD, kD] = JD;
            return `${DD}${FD}=${kD},`
          }), "");
          if (function() {
              var DD;
              return BJ(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kD.J)()) && !!(null === (DD = window.navigator) || void 0 === DD ? void 0 : DD.standalone)
            }(zD) && "_self" !== uD) return function(DD, JD) {
            const FD = document.createElement("a");
            FD.href = DD, FD.target = JD;
            const kD = document.createEvent("MouseEvent");
            kD.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), FD.dispatchEvent(kD)
          }(JD || "", uD), new ls(null);
          const tD = window.open(JD || "", uD, jD);
          cD(tD, DD, "popup-blocked");
          try {
            tD.focus()
          } catch (eD) {}
          return new ls(tD)
        }
        const Qs = "__/auth/handler",
          Xs = "emulator/auth/handler",
          ws = encodeURIComponent("fac");
        async function Ws(DD, JD, FD, UD, xD, dD) {
            cD(DD.config.authDomain, DD, "auth-domain-config-required"), cD(DD.config.apiKey, DD, "invalid-api-key");
            const uD = {
              apiKey: DD.config.apiKey,
              appName: DD.name,
              authType: FD,
              redirectUrl: UD,
              v: sD.e,
              eventId: xD
            };
            if (JD instanceof DF) {
              JD.setDefaultLanguage(DD.languageCode), uD.providerId = JD.providerId || "", (0, kD.Q)(JD.getCustomParameters()) || (uD.customParameters = JSON.stringify(JD.getCustomParameters()));
              for (const [DD, JD] of Object.entries(dD || {})) uD[DD] = JD
            }
            if (JD instanceof JF) {
              const DD = JD.getScopes().filter((DD => "" !== DD));
              DD.length > 0 && (uD.scopes = DD.join(","))
            }
            DD.tenantId && (uD.tid = DD.tenantId);
            const pD = uD;
            for (const kD of Object.keys(pD)) void 0 === pD[kD] && delete pD[kD];
            const zD = await DD._getAppCheckToken(),
              jD = zD ? `#${ws}=${encodeURIComponent(zD)}` : "";
            return `${function(DD){let{config:JD}=DD;if(!JD.emulator)return`
            https: //${JD.authDomain}/${Qs}`;return mD(JD,Xs)}(DD)}?${(0,kD.db)(pD).slice(1)}${jD}`}const As="webStorageSupport";const DU=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=fk,this._completeRedirectFn=Zs,this._overrideRedirectResult=Ss}async _openPopup(DD,JD,FD,kD){var sD;ZD(null===(sD=this.eventManagers[DD._key()])||void 0===sD?void 0:sD.manager,"_initialize() not called before _openPopup()");return Os(DD,await Ws(DD,JD,FD,VD(),kD),qk())}async _openRedirect(DD,JD,FD,kD){await this._originValidation(DD);return function(DD){ck().location.href=DD}(await Ws(DD,JD,FD,VD(),kD)),new Promise((()=>{}))}_initialize(DD){const JD=DD._key();if(this.eventManagers[JD]){const{manager:DD,promise:FD}=this.eventManagers[JD];return DD?Promise.resolve(DD):(ZD(FD,"If manager is not set, promise should be"),FD)}const FD=this.initAndGetManager(DD);return this.eventManagers[JD]={promise:FD},FD.catch((()=>{delete this.eventManagers[JD]})),FD}async initAndGetManager(DD){const JD=await async function(DD){const JD=await Rs(DD),FD=ck().gapi;return cD(FD,DD,"internal-error"),JD.open({where:document.body,url:vs(DD),messageHandlersFilter:FD.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:os,dontclear:!0},(JD=>new Promise((async(FD,kD)=>{await JD.restyle({setHideOnLeave:!1});const sD=fD(DD,"network-request-failed"),UD=ck().setTimeout((()=>{kD(sD)}),Hs.get());function xD(){ck().clearTimeout(UD),FD(JD)}JD.ping(xD).then(xD,(()=>{kD(sD)}))}))))}(DD),FD=new bs(DD);return JD.register("authEvent",(JD=>{cD(null===JD||void 0===JD?void 0:JD.authEvent,DD,"invalid-auth-event");return{status:FD.onEvent(JD.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[DD._key()]={manager:FD},this.iframes[DD._key()]=JD,FD}_isIframeWebStorageSupported(DD,JD){this.iframes[DD._key()].send(As,{type:As},(FD=>{var kD;const sD=null===(kD=null===FD||void 0===FD?void 0:FD[0])||void 0===kD?void 0:kD[As];void 0!==sD&&JD(!!sD),SD(DD,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(DD){const JD=DD._key();return this.originValidationPromises[JD]||(this.originValidationPromises[JD]=Es(DD)),this.originValidationPromises[JD]}get _shouldInitProactively(){return LJ()||tJ()||BJ()}};class JU{constructor(DD){this.factorId=DD}_process(DD,JD,FD){switch(JD.type){case"enroll":return this._finalizeEnroll(DD,JD.credential,FD);case"signin":return this._finalizeSignIn(DD,JD.credential);default:return CD("unexpected MultiFactorSessionType")}}}class FU extends JU{constructor(DD){super("phone"),this.credential=DD}static _fromCredential(DD){return new FU(DD)}_finalizeEnroll(DD,JD,FD){return function(DD,JD){return ND(DD,"POST","/v2/accounts/mfaEnrollment:finalize",MD(DD,JD))}(DD,{idToken:JD,displayName:FD,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(DD,JD){return function(DD,JD){return ND(DD,"POST","/v2/accounts/mfaSignIn:finalize",MD(DD,JD))}(DD,{mfaPendingCredential:JD,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class kU{constructor(){}static assertion(DD){return FU._fromCredential(DD)}}kU.FACTOR_ID="phone";class sU{static assertionForEnrollment(DD,JD){return UU._fromSecret(DD,JD)}static assertionForSignIn(DD,JD){return UU._fromEnrollmentId(DD,JD)}static async generateSecret(DD){const JD=DD;cD("undefined"!==typeof JD.auth,"internal-error");const FD=await(kD=JD.auth,sD={idToken:JD.credential,totpEnrollmentInfo:{}},ND(kD,"POST","/v2/accounts/mfaEnrollment:start",MD(kD,sD)));var kD,sD;return xU._fromStartTotpMfaEnrollmentResponse(FD,JD.auth)}}sU.FACTOR_ID="totp";class UU extends JU{constructor(DD,JD,FD){super("totp"),this.otp=DD,this.enrollmentId=JD,this.secret=FD}static _fromSecret(DD,JD){return new UU(JD,void 0,DD)}static _fromEnrollmentId(DD,JD){return new UU(JD,DD)}async _finalizeEnroll(DD,JD,FD){return cD("undefined"!==typeof this.secret,DD,"argument-error"),function(DD,JD){return ND(DD,"POST","/v2/accounts/mfaEnrollment:finalize",MD(DD,JD))}(DD,{idToken:JD,displayName:FD,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(DD,JD){cD(void 0!==this.enrollmentId&&void 0!==this.otp,DD,"argument-error");const FD={verificationCode:this.otp};return function(DD,JD){return ND(DD,"POST","/v2/accounts/mfaSignIn:finalize",MD(DD,JD))}(DD,{mfaPendingCredential:JD,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:FD})}}class xU{constructor(DD,JD,FD,kD,sD,UD,xD){this.sessionInfo=UD,this.auth=xD,this.secretKey=DD,this.hashingAlgorithm=JD,this.codeLength=FD,this.codeIntervalSeconds=kD,this.enrollmentCompletionDeadline=sD}static _fromStartTotpMfaEnrollmentResponse(DD,JD){return new xU(DD.totpSessionInfo.sharedSecretKey,DD.totpSessionInfo.hashingAlgorithm,DD.totpSessionInfo.verificationCodeLength,DD.totpSessionInfo.periodSec,new Date(DD.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),DD.totpSessionInfo.sessionInfo,JD)}_makeTotpVerificationInfo(DD){return{sessionInfo:this.sessionInfo,verificationCode:DD}}generateQrCodeUrl(DD,JD){var FD;let kD=!1;return(dU(DD)||dU(JD))&&(kD=!0),kD&&(dU(DD)&&(DD=(null===(FD=this.auth.currentUser)||void 0===FD?void 0:FD.email)||"unknownuser"),dU(JD)&&(JD=this.auth.name)),`otpauth://totp/${JD}:${DD}?secret=${this.secretKey}&issuer=${JD}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function dU(DD){return"undefined"===typeof DD||0===(null===DD||void 0===DD?void 0:DD.length)}var uU="@firebase/auth",pU="0.23.2";class zU{constructor(DD){this.auth=DD,this.internalListeners=new Map}getUid(){var DD;return this.assertAuthConfigured(),(null===(DD=this.auth.currentUser)||void 0===DD?void 0:DD.uid)||null}async getToken(DD){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(DD)}}addAuthTokenListener(DD){if(this.assertAuthConfigured(),this.internalListeners.has(DD))return;const JD=this.auth.onIdTokenChanged((JD=>{DD((null===JD||void 0===JD?void 0:JD.stsTokenManager.accessToken)||null)}));this.internalListeners.set(DD,JD),this.updateProactiveRefresh()}removeAuthTokenListener(DD){this.assertAuthConfigured();const JD=this.internalListeners.get(DD);JD&&(this.internalListeners.delete(DD),JD(),this.updateProactiveRefresh())}assertAuthConfigured(){cD(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const jU=(0,kD.F)("authIdTokenMaxAge")||300;let tU=null;const eU=DD=>async JD=>{const FD=JD&&await JD.getIdTokenResult(),kD=FD&&((new Date).getTime()-Date.parse(FD.issuedAtTime))/1e3;if(kD&&kD>jU)return;const sD=null===FD||void 0===FD?void 0:FD.token;tU!==sD&&(tU=sD,await fetch(DD,{method:sD?"POST":"DELETE",headers:sD?{Authorization:`Bearer ${sD}`}:{}}))};function yU(){let DD=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,sD.O)();const JD=(0,sD.y)(DD,"auth");if(JD.isInitialized())return JD.getImmediate();const FD=KJ(DD,{popupRedirectResolver:DU,persistence:[Mk,Lk,fk]}),UD=(0,kD.F)("authTokenSyncURL");if(UD){const DD=eU(UD);sk(FD,DD,(()=>DD(FD.currentUser))),kk(FD,(JD=>DD(JD)))}const xD=(0,kD.C)("auth");return xD&&EJ(FD,`http://${xD}`),FD}var hU;hU="Browser",(0,sD.z)(new dD.e("auth",((DD,JD)=>{let{options:FD}=JD;const kD=DD.getProvider("app").getImmediate(),sD=DD.getProvider("heartbeat"),UD=DD.getProvider("app-check-internal"),{apiKey:xD,authDomain:dD}=kD.options;cD(xD&&!xD.includes(":"),"invalid-api-key",{appName:kD.name});const uD={apiKey:xD,authDomain:dD,clientPlatform:hU,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:SJ(hU)},pD=new TJ(kD,sD,UD,uD);return function(DD,JD){const FD=(null===JD||void 0===JD?void 0:JD.persistence)||[],kD=(Array.isArray(FD)?FD:[FD]).map(UJ);(null===JD||void 0===JD?void 0:JD.errorMap)&&DD._updateErrorMap(JD.errorMap),DD._initializeWithPersistence(kD,null===JD||void 0===JD?void 0:JD.popupRedirectResolver)}(pD,FD),pD}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((DD,JD,FD)=>{DD.getProvider("auth-internal").initialize()}))),(0,sD.z)(new dD.e("auth-internal",(DD=>(DD=>new zU(DD))(iJ(DD.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,sD.W)(uU,pU,function(DD){switch(DD){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(hU)),(0,sD.W)(uU,pU,"esm2017")}};Object.freeze(modules);for(const DD in modules)Object.freeze(modules[DD]);