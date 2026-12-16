/*! For license information please see kqlyxh.347.8907144f.chunk.js.LICENSE.txt */
export const id = 347;
export const ids = [347];
export const modules = {
    44161: (II, JI, iI) => {
        iI.r(JI), iI.d(JI, {
          ActionCodeOperation: () => kI,
          ActionCodeURL: () => vJ,
          AuthCredential: () => sJ,
          AuthErrorCodes: () => XI,
          EmailAuthCredential: () => YJ,
          EmailAuthProvider: () => BJ,
          FacebookAuthProvider: () => ri,
          FactorId: () => wI,
          GithubAuthProvider: () => Ei,
          GoogleAuthProvider: () => mi,
          OAuthCredential: () => QJ,
          OAuthProvider: () => ii,
          OperationType: () => xI,
          PhoneAuthCredential: () => lJ,
          PhoneAuthProvider: () => rr,
          PhoneMultiFactorGenerator: () => pm,
          ProviderId: () => MI,
          RecaptchaVerifier: () => vp,
          SAMLAuthProvider: () => wi,
          SignInMethod: () => uI,
          TotpMultiFactorGenerator: () => rm,
          TotpSecret: () => Em,
          TwitterAuthProvider: () => Mi,
          applyActionCode: () => Gi,
          beforeAuthStateChanged: () => Ep,
          browserLocalPersistence: () => Kp,
          browserPopupRedirectResolver: () => Im,
          browserSessionPersistence: () => cp,
          checkActionCode: () => ji,
          confirmPasswordReset: () => Wi,
          connectAuthEmulator: () => jJ,
          createUserWithEmailAndPassword: () => fi,
          debugErrorMap: () => PI,
          deleteUser: () => kp,
          fetchSignInMethodsForEmail: () => di,
          getAdditionalUserInfo: () => ip,
          getAuth: () => Pm,
          getIdToken: () => YI,
          getIdTokenResult: () => RI,
          getMultiFactorResolver: () => Dp,
          getRedirectResult: () => Cr,
          inMemoryPersistence: () => gJ,
          indexedDBLocalPersistence: () => Sp,
          initializeAuth: () => GJ,
          initializeRecaptchaConfig: () => rp,
          isSignInWithEmailLink: () => Si,
          linkWithCredential: () => ci,
          linkWithPhoneNumber: () => Ir,
          linkWithPopup: () => Pr,
          linkWithRedirect: () => nr,
          multiFactor: () => Hp,
          onAuthStateChanged: () => gp,
          onIdTokenChanged: () => mp,
          parseActionCodeURL: () => zJ,
          prodErrorMap: () => DI,
          reauthenticateWithCredential: () => ni,
          reauthenticateWithPhoneNumber: () => Jr,
          reauthenticateWithPopup: () => er,
          reauthenticateWithRedirect: () => cr,
          reload: () => IJ,
          sendEmailVerification: () => ai,
          sendPasswordResetEmail: () => bi,
          sendSignInLinkToEmail: () => ti,
          setPersistence: () => pp,
          signInAnonymously: () => ei,
          signInWithCredential: () => yi,
          signInWithCustomToken: () => Ci,
          signInWithEmailAndPassword: () => si,
          signInWithEmailLink: () => Ti,
          signInWithPhoneNumber: () => Bp,
          signInWithPopup: () => kr,
          signInWithRedirect: () => yr,
          signOut: () => xp,
          unlink: () => Xi,
          updateCurrentUser: () => Mp,
          updateEmail: () => Ri,
          updatePassword: () => Qi,
          updatePhoneNumber: () => pr,
          updateProfile: () => Yi,
          useDeviceLanguage: () => wp,
          verifyBeforeUpdateEmail: () => Oi,
          verifyPasswordResetCode: () => oi
        });
        var pI = iI(44142),
          rI = iI(44130);

        function mI(II, JI) {
          var iI = {};
          for (var pI in II) Object.prototype.hasOwnProperty.call(II, pI) && JI.indexOf(pI) < 0 && (iI[pI] = II[pI]);
          if (null != II && "function" === typeof Object.getOwnPropertySymbols) {
            var rI = 0;
            for (pI = Object.getOwnPropertySymbols(II); rI < pI.length; rI++) JI.indexOf(pI[rI]) < 0 && Object.prototype.propertyIsEnumerable.call(II, pI[rI]) && (iI[pI[rI]] = II[pI[rI]])
          }
          return iI
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var EI = iI(44150),
          gI = iI(44133);
        const wI = {
            PHONE: "phone",
            TOTP: "totp"
          },
          MI = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          uI = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          xI = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          kI = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function eI() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const PI = function() {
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
          DI = eI,
          LI = new pI.e("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          XI = {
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
          HI = new EI.e("@firebase/auth");

        function qI(II) {
          if (HI.logLevel <= EI.c.ERROR) {
            for (var JI = arguments.length, iI = new Array(JI > 1 ? JI - 1 : 0), pI = 1; pI < JI; pI++) iI[pI - 1] = arguments[pI];
            HI.error(`Auth (${rI.g}): ${II}`, ...iI)
          }
        }

        function hI(II) {
          for (var JI = arguments.length, iI = new Array(JI > 1 ? JI - 1 : 0), pI = 1; pI < JI; pI++) iI[pI - 1] = arguments[pI];
          throw cI(II, ...iI)
        }

        function ZI(II) {
          for (var JI = arguments.length, iI = new Array(JI > 1 ? JI - 1 : 0), pI = 1; pI < JI; pI++) iI[pI - 1] = arguments[pI];
          return cI(II, ...iI)
        }

        function KI(II, JI, iI) {
          const rI = Object.assign(Object.assign({}, DI()), {
            [JI]: iI
          });
          return new pI.e("auth", "Firebase", rI).create(JI, {
            appName: II.name
          })
        }

        function yI(II, JI, iI) {
          if (!(JI instanceof iI)) throw iI.name !== JI.constructor.name && hI(II, "argument-error"), KI(II, "argument-error", `Type of ${JI.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function cI(II) {
          for (var JI = arguments.length, iI = new Array(JI > 1 ? JI - 1 : 0), pI = 1; pI < JI; pI++) iI[pI - 1] = arguments[pI];
          if ("string" !== typeof II) {
            const JI = iI[0],
              pI = [...iI.slice(1)];
            return pI[0] && (pI[0].appName = II.name), II._errorFactory.create(JI, ...pI)
          }
          return LI.create(II, ...iI)
        }

        function nI(II, JI) {
          if (!II) {
            for (var iI = arguments.length, pI = new Array(iI > 2 ? iI - 2 : 0), rI = 2; rI < iI; rI++) pI[rI - 2] = arguments[rI];
            throw cI(JI, ...pI)
          }
        }

        function CI(II) {
          const JI = "INTERNAL ASSERTION FAILED: " + II;
          throw qI(JI), new Error(JI)
        }

        function FI(II, JI) {
          II || CI(JI)
        }

        function NI() {
          var II;
          return "undefined" !== typeof self && (null === (II = self.location) || void 0 === II ? void 0 : II.href) || ""
        }

        function AI() {
          return "http:" === VI() || "https:" === VI()
        }

        function VI() {
          var II;
          return "undefined" !== typeof self && (null === (II = self.location) || void 0 === II ? void 0 : II.protocol) || null
        }
        class bI {
          constructor(II, JI) {
            this.shortDelay = II, this.longDelay = JI, FI(JI > II, "Short delay should be less than long delay!"), this.isMobile = (0, pI.Z)() || (0, pI.ab)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (AI() || (0, pI.R)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function WI(II, JI) {
          FI(II.emulator, "Emulator should always be set here");
          const {
            url: iI
          } = II.emulator;
          return JI ? `${iI}${JI.startsWith("/")?JI.slice(1):JI}` : iI
        }
        class GI {
          static initialize(II, JI, iI) {
            this.fetchImpl = II, JI && (this.headersImpl = JI), iI && (this.responseImpl = iI)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void CI("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void CI("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void CI("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const jI = {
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
          oI = new bI(3e4, 6e4);

        function fI(II, JI) {
          return II.tenantId && !JI.tenantId ? Object.assign(Object.assign({}, JI), {
            tenantId: II.tenantId
          }) : JI
        }
        async function sI(II, JI, iI, rI) {
          return tI(II, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let mI = {},
              EI = {};
            rI && ("GET" === JI ? EI = rI : mI = {
              body: JSON.stringify(rI)
            });
            const gI = (0, pI.gb)(Object.assign({
                key: II.config.apiKey
              }, EI)).slice(1),
              wI = await II._getAdditionalHeaders();
            return wI["Content-Type"] = "application/json", II.languageCode && (wI["X-Firebase-Locale"] = II.languageCode), GI.fetch()(TI(II, II.config.apiHost, iI, gI), Object.assign({
              method: JI,
              headers: wI,
              referrerPolicy: "no-referrer"
            }, mI))
          }))
        }
        async function tI(II, JI, iI) {
          II._canInitEmulator = !1;
          const rI = Object.assign(Object.assign({}, jI), JI);
          try {
            const JI = new dI(II),
              pI = await Promise.race([iI(), JI.promise]);
            JI.clearNetworkTimeout();
            const mI = await pI.json();
            if ("needConfirmation" in mI) throw aI(II, "account-exists-with-different-credential", mI);
            if (pI.ok && !("errorMessage" in mI)) return mI;
            {
              const JI = pI.ok ? mI.errorMessage : mI.error.message,
                [iI, EI] = JI.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === iI) throw aI(II, "credential-already-in-use", mI);
              if ("EMAIL_EXISTS" === iI) throw aI(II, "email-already-in-use", mI);
              if ("USER_DISABLED" === iI) throw aI(II, "user-disabled", mI);
              const gI = rI[iI] || iI.toLowerCase().replace(/[_\s]+/g, "-");
              if (EI) throw KI(II, gI, EI);
              hI(II, gI)
            }
          } catch (mI) {
            if (mI instanceof pI.i) throw mI;
            hI(II, "network-request-failed", {
              message: String(mI)
            })
          }
        }
        async function SI(II, JI, iI, pI) {
          let rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const mI = await sI(II, JI, iI, pI, rI);
          return "mfaPendingCredential" in mI && hI(II, "multi-factor-auth-required", {
            _serverResponse: mI
          }), mI
        }

        function TI(II, JI, iI, pI) {
          const rI = `${JI}${iI}?${pI}`;
          return II.config.emulator ? WI(II.config, rI) : `${II.config.apiScheme}://${rI}`
        }
        class dI {
          constructor(II) {
            this.auth = II, this.timer = null, this.promise = new Promise(((II, JI) => {
              this.timer = setTimeout((() => JI(ZI(this.auth, "network-request-failed"))), oI.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function aI(II, JI, iI) {
          const pI = {
            appName: II.name
          };
          iI.email && (pI.email = iI.email), iI.phoneNumber && (pI.phoneNumber = iI.phoneNumber);
          const rI = ZI(II, JI, pI);
          return rI.customData._tokenResponse = iI, rI
        }

        function OI(II) {
          if (II) try {
            const JI = new Date(Number(II));
            if (!isNaN(JI.getTime())) return JI.toUTCString()
          } catch (JI) {}
        }

        function YI(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, pI.O)(II).getIdToken(JI)
        }
        async function RI(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const iI = (0, pI.O)(II),
            rI = await iI.getIdToken(JI),
            mI = UI(rI);
          nI(mI && mI.exp && mI.auth_time && mI.iat, iI.auth, "internal-error");
          const EI = "object" === typeof mI.firebase ? mI.firebase : void 0,
            gI = null === EI || void 0 === EI ? void 0 : EI.sign_in_provider;
          return {
            claims: mI,
            token: rI,
            authTime: OI(QI(mI.auth_time)),
            issuedAtTime: OI(QI(mI.iat)),
            expirationTime: OI(QI(mI.exp)),
            signInProvider: gI || null,
            signInSecondFactor: (null === EI || void 0 === EI ? void 0 : EI.sign_in_second_factor) || null
          }
        }

        function QI(II) {
          return 1e3 * Number(II)
        }

        function UI(II) {
          const [JI, iI, rI] = II.split(".");
          if (void 0 === JI || void 0 === iI || void 0 === rI) return qI("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const II = (0, pI.p)(iI);
            return II ? JSON.parse(II) : (qI("Failed to decode base64 JWT payload"), null)
          } catch (mI) {
            return qI("Caught error parsing JWT payload as JSON", null === mI || void 0 === mI ? void 0 : mI.toString()), null
          }
        }
        async function lI(II, JI) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return JI;
          try {
            return await JI
          } catch (iI) {
            throw iI instanceof pI.i && function(II) {
              let {
                code: JI
              } = II;
              return "auth/user-disabled" === JI || "auth/user-token-expired" === JI
            }(iI) && II.auth.currentUser === II && await II.auth.signOut(), iI
          }
        }
        class vI {
          constructor(II) {
            this.user = II, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(II) {
            var JI;
            if (II) {
              const II = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), II
            } {
              this.errorBackoff = 3e4;
              const II = (null !== (JI = this.user.stsTokenManager.expirationTime) && void 0 !== JI ? JI : 0) - Date.now() - 3e5;
              return Math.max(0, II)
            }
          }
          schedule() {
            let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const JI = this.getInterval(II);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), JI)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (II) {
              return void("auth/network-request-failed" === (null === II || void 0 === II ? void 0 : II.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class zI {
          constructor(II, JI) {
            this.createdAt = II, this.lastLoginAt = JI, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = OI(this.lastLoginAt), this.creationTime = OI(this.createdAt)
          }
          _copy(II) {
            this.createdAt = II.createdAt, this.lastLoginAt = II.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function BI(II) {
          var JI;
          const iI = II.auth,
            pI = await II.getIdToken(),
            rI = await lI(II, async function(II, JI) {
              return sI(II, "POST", "/v1/accounts:lookup", JI)
            }(iI, {
              idToken: pI
            }));
          nI(null === rI || void 0 === rI ? void 0 : rI.users.length, iI, "internal-error");
          const EI = rI.users[0];
          II._notifyReloadListener(EI);
          const gI = (null === (JI = EI.providerUserInfo) || void 0 === JI ? void 0 : JI.length) ? EI.providerUserInfo.map((II => {
            var {
              providerId: JI
            } = II, iI = mI(II, ["providerId"]);
            return {
              providerId: JI,
              uid: iI.rawId || "",
              displayName: iI.displayName || null,
              email: iI.email || null,
              phoneNumber: iI.phoneNumber || null,
              photoURL: iI.photoUrl || null
            }
          })) : [];
          const wI = (MI = II.providerData, uI = gI, [...MI.filter((II => !uI.some((JI => JI.providerId === II.providerId)))), ...uI]);
          var MI, uI;
          const xI = II.isAnonymous,
            kI = !(II.email && EI.passwordHash) && !(null === wI || void 0 === wI ? void 0 : wI.length),
            eI = !!xI && kI,
            PI = {
              uid: EI.localId,
              displayName: EI.displayName || null,
              photoURL: EI.photoUrl || null,
              email: EI.email || null,
              emailVerified: EI.emailVerified || !1,
              phoneNumber: EI.phoneNumber || null,
              tenantId: EI.tenantId || null,
              providerData: wI,
              metadata: new zI(EI.createdAt, EI.lastLoginAt),
              isAnonymous: eI
            };
          Object.assign(II, PI)
        }
        async function IJ(II) {
          const JI = (0, pI.O)(II);
          await BI(JI), await JI.auth._persistUserIfCurrent(JI), JI.auth._notifyListenersIfCurrent(JI)
        }
        class JJ {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(II) {
            nI(II.idToken, "internal-error"), nI("undefined" !== typeof II.idToken, "internal-error"), nI("undefined" !== typeof II.refreshToken, "internal-error");
            const JI = "expiresIn" in II && "undefined" !== typeof II.expiresIn ? Number(II.expiresIn) : function(II) {
              const JI = UI(II);
              return nI(JI, "internal-error"), nI("undefined" !== typeof JI.exp, "internal-error"), nI("undefined" !== typeof JI.iat, "internal-error"), Number(JI.exp) - Number(JI.iat)
            }(II.idToken);
            this.updateTokensAndExpiration(II.idToken, II.refreshToken, JI)
          }
          async getToken(II) {
            let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return nI(!this.accessToken || this.refreshToken, II, "user-token-expired"), JI || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(II, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(II, JI) {
            const {
              accessToken: iI,
              refreshToken: rI,
              expiresIn: mI
            } = await async function(II, JI) {
              const iI = await tI(II, {}, (async () => {
                const iI = (0, pI.gb)({
                    grant_type: "refresh_token",
                    refresh_token: JI
                  }).slice(1),
                  {
                    tokenApiHost: rI,
                    apiKey: mI
                  } = II.config,
                  EI = TI(II, rI, "/v1/token", `key=${mI}`),
                  gI = await II._getAdditionalHeaders();
                return gI["Content-Type"] = "application/x-www-form-urlencoded", GI.fetch()(EI, {
                  method: "POST",
                  headers: gI,
                  body: iI
                })
              }));
              return {
                accessToken: iI.access_token,
                expiresIn: iI.expires_in,
                refreshToken: iI.refresh_token
              }
            }(II, JI);
            this.updateTokensAndExpiration(iI, rI, Number(mI))
          }
          updateTokensAndExpiration(II, JI, iI) {
            this.refreshToken = JI || null, this.accessToken = II || null, this.expirationTime = Date.now() + 1e3 * iI
          }
          static fromJSON(II, JI) {
            const {
              refreshToken: iI,
              accessToken: pI,
              expirationTime: rI
            } = JI, mI = new JJ;
            return iI && (nI("string" === typeof iI, "internal-error", {
              appName: II
            }), mI.refreshToken = iI), pI && (nI("string" === typeof pI, "internal-error", {
              appName: II
            }), mI.accessToken = pI), rI && (nI("number" === typeof rI, "internal-error", {
              appName: II
            }), mI.expirationTime = rI), mI
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(II) {
            this.accessToken = II.accessToken, this.refreshToken = II.refreshToken, this.expirationTime = II.expirationTime
          }
          _clone() {
            return Object.assign(new JJ, this.toJSON())
          }
          _performRefresh() {
            return CI("not implemented")
          }
        }

        function iJ(II, JI) {
          nI("string" === typeof II || "undefined" === typeof II, "internal-error", {
            appName: JI
          })
        }
        class pJ {
          constructor(II) {
            var {
              uid: JI,
              auth: iI,
              stsTokenManager: pI
            } = II, rI = mI(II, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new vI(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = JI, this.auth = iI, this.stsTokenManager = pI, this.accessToken = pI.accessToken, this.displayName = rI.displayName || null, this.email = rI.email || null, this.emailVerified = rI.emailVerified || !1, this.phoneNumber = rI.phoneNumber || null, this.photoURL = rI.photoURL || null, this.isAnonymous = rI.isAnonymous || !1, this.tenantId = rI.tenantId || null, this.providerData = rI.providerData ? [...rI.providerData] : [], this.metadata = new zI(rI.createdAt || void 0, rI.lastLoginAt || void 0)
          }
          async getIdToken(II) {
            const JI = await lI(this, this.stsTokenManager.getToken(this.auth, II));
            return nI(JI, this.auth, "internal-error"), this.accessToken !== JI && (this.accessToken = JI, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), JI
          }
          getIdTokenResult(II) {
            return RI(this, II)
          }
          reload() {
            return IJ(this)
          }
          _assign(II) {
            this !== II && (nI(this.uid === II.uid, this.auth, "internal-error"), this.displayName = II.displayName, this.photoURL = II.photoURL, this.email = II.email, this.emailVerified = II.emailVerified, this.phoneNumber = II.phoneNumber, this.isAnonymous = II.isAnonymous, this.tenantId = II.tenantId, this.providerData = II.providerData.map((II => Object.assign({}, II))), this.metadata._copy(II.metadata), this.stsTokenManager._assign(II.stsTokenManager))
          }
          _clone(II) {
            const JI = new pJ(Object.assign(Object.assign({}, this), {
              auth: II,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return JI.metadata._copy(this.metadata), JI
          }
          _onReload(II) {
            nI(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = II, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(II) {
            this.reloadListener ? this.reloadListener(II) : this.reloadUserInfo = II
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(II) {
            let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              iI = !1;
            II.idToken && II.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(II), iI = !0), JI && await BI(this), await this.auth._persistUserIfCurrent(this), iI && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const II = await this.getIdToken();
            return await lI(this, async function(II, JI) {
              return sI(II, "POST", "/v1/accounts:delete", JI)
            }(this.auth, {
              idToken: II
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
              providerData: this.providerData.map((II => Object.assign({}, II))),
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
          static _fromJSON(II, JI) {
            var iI, pI, rI, mI, EI, gI, wI, MI;
            const uI = null !== (iI = JI.displayName) && void 0 !== iI ? iI : void 0,
              xI = null !== (pI = JI.email) && void 0 !== pI ? pI : void 0,
              kI = null !== (rI = JI.phoneNumber) && void 0 !== rI ? rI : void 0,
              eI = null !== (mI = JI.photoURL) && void 0 !== mI ? mI : void 0,
              PI = null !== (EI = JI.tenantId) && void 0 !== EI ? EI : void 0,
              DI = null !== (gI = JI._redirectEventId) && void 0 !== gI ? gI : void 0,
              LI = null !== (wI = JI.createdAt) && void 0 !== wI ? wI : void 0,
              XI = null !== (MI = JI.lastLoginAt) && void 0 !== MI ? MI : void 0,
              {
                uid: HI,
                emailVerified: qI,
                isAnonymous: hI,
                providerData: ZI,
                stsTokenManager: KI
              } = JI;
            nI(HI && KI, II, "internal-error");
            const yI = JJ.fromJSON(this.name, KI);
            nI("string" === typeof HI, II, "internal-error"), iJ(uI, II.name), iJ(xI, II.name), nI("boolean" === typeof qI, II, "internal-error"), nI("boolean" === typeof hI, II, "internal-error"), iJ(kI, II.name), iJ(eI, II.name), iJ(PI, II.name), iJ(DI, II.name), iJ(LI, II.name), iJ(XI, II.name);
            const cI = new pJ({
              uid: HI,
              auth: II,
              email: xI,
              emailVerified: qI,
              displayName: uI,
              isAnonymous: hI,
              photoURL: eI,
              phoneNumber: kI,
              tenantId: PI,
              stsTokenManager: yI,
              createdAt: LI,
              lastLoginAt: XI
            });
            return ZI && Array.isArray(ZI) && (cI.providerData = ZI.map((II => Object.assign({}, II)))), DI && (cI._redirectEventId = DI), cI
          }
          static async _fromIdTokenResponse(II, JI) {
            let iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const pI = new JJ;
            pI.updateFromServerResponse(JI);
            const rI = new pJ({
              uid: JI.localId,
              auth: II,
              stsTokenManager: pI,
              isAnonymous: iI
            });
            return await BI(rI), rI
          }
        }
        const rJ = new Map;

        function mJ(II) {
          FI(II instanceof Function, "Expected a class definition");
          let JI = rJ.get(II);
          return JI ? (FI(JI instanceof II, "Instance stored in cache mismatched with class"), JI) : (JI = new II, rJ.set(II, JI), JI)
        }
        class EJ {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(II, JI) {
            this.storage[II] = JI
          }
          async _get(II) {
            const JI = this.storage[II];
            return void 0 === JI ? null : JI
          }
          async _remove(II) {
            delete this.storage[II]
          }
          _addListener(II, JI) {}
          _removeListener(II, JI) {}
        }
        EJ.type = "NONE";
        const gJ = EJ;

        function wJ(II, JI, iI) {
          return `firebase:${II}:${JI}:${iI}`
        }
        class MJ {
          constructor(II, JI, iI) {
            this.persistence = II, this.auth = JI, this.userKey = iI;
            const {
              config: pI,
              name: rI
            } = this.auth;
            this.fullUserKey = wJ(this.userKey, pI.apiKey, rI), this.fullPersistenceKey = wJ("persistence", pI.apiKey, rI), this.boundEventHandler = JI._onStorageEvent.bind(JI), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(II) {
            return this.persistence._set(this.fullUserKey, II.toJSON())
          }
          async getCurrentUser() {
            const II = await this.persistence._get(this.fullUserKey);
            return II ? pJ._fromJSON(this.auth, II) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(II) {
            if (this.persistence === II) return;
            const JI = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = II, JI ? this.setCurrentUser(JI) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(II, JI) {
            let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!JI.length) return new MJ(mJ(gJ), II, iI);
            const pI = (await Promise.all(JI.map((async II => {
              if (await II._isAvailable()) return II
            })))).filter((II => II));
            let rI = pI[0] || mJ(gJ);
            const mI = wJ(iI, II.config.apiKey, II.name);
            let EI = null;
            for (const MI of JI) try {
              const JI = await MI._get(mI);
              if (JI) {
                const iI = pJ._fromJSON(II, JI);
                MI !== rI && (EI = iI), rI = MI;
                break
              }
            } catch (wI) {}
            const gI = pI.filter((II => II._shouldAllowMigration));
            return rI._shouldAllowMigration && gI.length ? (rI = gI[0], EI && await rI._set(mI, EI.toJSON()), await Promise.all(JI.map((async II => {
              if (II !== rI) try {
                await II._remove(mI)
              } catch (wI) {}
            }))), new MJ(rI, II, iI)) : new MJ(rI, II, iI)
          }
        }

        function uJ(II) {
          const JI = II.toLowerCase();
          if (JI.includes("opera/") || JI.includes("opr/") || JI.includes("opios/")) return "Opera";
          if (PJ(JI)) return "IEMobile";
          if (JI.includes("msie") || JI.includes("trident/")) return "IE";
          if (JI.includes("edge/")) return "Edge";
          if (xJ(JI)) return "Firefox";
          if (JI.includes("silk/")) return "Silk";
          if (LJ(JI)) return "Blackberry";
          if (XJ(JI)) return "Webos";
          if (kJ(JI)) return "Safari";
          if ((JI.includes("chrome/") || eJ(JI)) && !JI.includes("edge/")) return "Chrome";
          if (DJ(JI)) return "Android";
          {
            const JI = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              iI = II.match(JI);
            if (2 === (null === iI || void 0 === iI ? void 0 : iI.length)) return iI[1]
          }
          return "Other"
        }

        function xJ() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, pI.P)();
          return /firefox\//i.test(II)
        }

        function kJ() {
          const II = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, pI.P)()).toLowerCase();
          return II.includes("safari/") && !II.includes("chrome/") && !II.includes("crios/") && !II.includes("android")
        }

        function eJ() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, pI.P)();
          return /crios\//i.test(II)
        }

        function PJ() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, pI.P)();
          return /iemobile/i.test(II)
        }

        function DJ() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, pI.P)();
          return /android/i.test(II)
        }

        function LJ() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, pI.P)();
          return /blackberry/i.test(II)
        }

        function XJ() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, pI.P)();
          return /webos/i.test(II)
        }

        function HJ() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, pI.P)();
          return /iphone|ipad|ipod/i.test(II) || /macintosh/i.test(II) && /mobile/i.test(II)
        }

        function qJ() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, pI.P)();
          return HJ(II) || DJ(II) || XJ(II) || LJ(II) || /windows phone/i.test(II) || PJ(II)
        }

        function hJ(II) {
          let JI, iI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (II) {
            case "Browser":
              JI = uJ((0, pI.P)());
              break;
            case "Worker":
              JI = `${uJ((0,pI.P)())}-${II}`;
              break;
            default:
              JI = II
          }
          const mI = iI.length ? iI.join(",") : "FirebaseCore-web";
          return `${JI}/JsCore/${rI.g}/${mI}`
        }
        async function ZJ(II, JI) {
          return sI(II, "GET", "/v2/recaptchaConfig", fI(II, JI))
        }

        function KJ(II) {
          return void 0 !== II && void 0 !== II.getResponse
        }

        function yJ(II) {
          return void 0 !== II && void 0 !== II.enterprise
        }
        class cJ {
          constructor(II) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === II.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = II.recaptchaKey.split("/")[3], this.emailPasswordEnabled = II.recaptchaEnforcementState.some((II => "EMAIL_PASSWORD_PROVIDER" === II.provider && "OFF" !== II.enforcementState))
          }
        }

        function nJ(II) {
          return new Promise(((JI, iI) => {
            const pI = document.createElement("script");
            pI.setAttribute("src", II), pI.onload = JI, pI.onerror = II => {
                const JI = ZI("internal-error");
                JI.customData = II, iI(JI)
              }, pI.type = "text/javascript", pI.charset = "UTF-8",
              function() {
                var II, JI;
                return null !== (JI = null === (II = document.getElementsByTagName("head")) || void 0 === II ? void 0 : II[0]) && void 0 !== JI ? JI : document
              }().appendChild(pI)
          }))
        }

        function CJ(II) {
          return `__${II}${Math.floor(1e6*Math.random())}`
        }
        class FJ {
          constructor(II) {
            this.type = "recaptcha-enterprise", this.auth = bJ(II)
          }
          async verify() {
            let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function iI(JI, iI, pI) {
              const rI = window.grecaptcha;
              yJ(rI) ? rI.enterprise.ready((() => {
                rI.enterprise.execute(JI, {
                  action: II
                }).then((II => {
                  iI(II)
                })).catch((() => {
                  iI("NO_RECAPTCHA")
                }))
              })) : pI(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((II, pI) => {
              (async function(II) {
                if (!JI) {
                  if (null == II.tenantId && null != II._agentRecaptchaConfig) return II._agentRecaptchaConfig.siteKey;
                  if (null != II.tenantId && void 0 !== II._tenantRecaptchaConfigs[II.tenantId]) return II._tenantRecaptchaConfigs[II.tenantId].siteKey
                }
                return new Promise((async (JI, iI) => {
                  ZJ(II, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((pI => {
                    if (void 0 !== pI.recaptchaKey) {
                      const iI = new cJ(pI);
                      return null == II.tenantId ? II._agentRecaptchaConfig = iI : II._tenantRecaptchaConfigs[II.tenantId] = iI, JI(iI.siteKey)
                    }
                    iI(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((II => {
                    iI(II)
                  }))
                }))
              })(this.auth).then((rI => {
                if (!JI && yJ(window.grecaptcha)) iI(rI, II, pI);
                else {
                  if ("undefined" === typeof window) return void pI(new Error("RecaptchaVerifier is only supported in browser"));
                  nJ("https://www.google.com/recaptcha/enterprise.js?render=" + rI).then((() => {
                    iI(rI, II, pI)
                  })).catch((II => {
                    pI(II)
                  }))
                }
              })).catch((II => {
                pI(II)
              }))
            }))
          }
        }
        async function NJ(II, JI, iI) {
          let pI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const rI = new FJ(II);
          let mI;
          try {
            mI = await rI.verify(iI)
          } catch (gI) {
            mI = await rI.verify(iI, !0)
          }
          const EI = Object.assign({}, JI);
          return pI ? Object.assign(EI, {
            captchaResp: mI
          }) : Object.assign(EI, {
            captchaResponse: mI
          }), Object.assign(EI, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(EI, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), EI
        }
        class AJ {
          constructor(II) {
            this.auth = II, this.queue = []
          }
          pushCallback(II, JI) {
            const iI = JI => new Promise(((iI, pI) => {
              try {
                iI(II(JI))
              } catch (rI) {
                pI(rI)
              }
            }));
            iI.onAbort = JI, this.queue.push(iI);
            const pI = this.queue.length - 1;
            return () => {
              this.queue[pI] = () => Promise.resolve()
            }
          }
          async runMiddleware(II) {
            if (this.auth.currentUser === II) return;
            const JI = [];
            try {
              for (const iI of this.queue) await iI(II), iI.onAbort && JI.push(iI.onAbort)
            } catch (iI) {
              JI.reverse();
              for (const II of JI) try {
                II()
              } catch (pI) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === iI || void 0 === iI ? void 0 : iI.message
              })
            }
          }
        }
        class VJ {
          constructor(II, JI, iI, pI) {
            this.app = II, this.heartbeatServiceProvider = JI, this.appCheckServiceProvider = iI, this.config = pI, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new WJ(this), this.idTokenSubscription = new WJ(this), this.beforeStateQueue = new AJ(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = LI, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = II.name, this.clientVersion = pI.sdkClientVersion
          }
          _initializeWithPersistence(II, JI) {
            return JI && (this._popupRedirectResolver = mJ(JI)), this._initializationPromise = this.queue((async () => {
              var iI, pI;
              if (!this._deleted && (this.persistenceManager = await MJ.create(this, II), !this._deleted)) {
                if (null === (iI = this._popupRedirectResolver) || void 0 === iI ? void 0 : iI._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (rI) {}
                await this.initializeCurrentUser(JI), this.lastNotifiedUid = (null === (pI = this.currentUser) || void 0 === pI ? void 0 : pI.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const II = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || II ? this.currentUser && II && this.currentUser.uid === II.uid ? (this._currentUser._assign(II), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(II, !0) : void 0
          }
          async initializeCurrentUser(II) {
            var JI;
            const iI = await this.assertedPersistence.getCurrentUser();
            let pI = iI,
              rI = !1;
            if (II && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const iI = null === (JI = this.redirectUser) || void 0 === JI ? void 0 : JI._redirectEventId,
                mI = null === pI || void 0 === pI ? void 0 : pI._redirectEventId,
                EI = await this.tryRedirectSignIn(II);
              iI && iI !== mI || !(null === EI || void 0 === EI ? void 0 : EI.user) || (pI = EI.user, rI = !0)
            }
            if (!pI) return this.directlySetCurrentUser(null);
            if (!pI._redirectEventId) {
              if (rI) try {
                await this.beforeStateQueue.runMiddleware(pI)
              } catch (mI) {
                pI = iI, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(mI)))
              }
              return pI ? this.reloadAndSetCurrentUserOrClear(pI) : this.directlySetCurrentUser(null)
            }
            return nI(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === pI._redirectEventId ? this.directlySetCurrentUser(pI) : this.reloadAndSetCurrentUserOrClear(pI)
          }
          async tryRedirectSignIn(II) {
            let JI = null;
            try {
              JI = await this._popupRedirectResolver._completeRedirectFn(this, II, !0)
            } catch (iI) {
              await this._setRedirectUser(null)
            }
            return JI
          }
          async reloadAndSetCurrentUserOrClear(II) {
            try {
              await BI(II)
            } catch (JI) {
              if ("auth/network-request-failed" !== (null === JI || void 0 === JI ? void 0 : JI.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(II)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const II = navigator;
              return II.languages && II.languages[0] || II.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(II) {
            const JI = II ? (0, pI.O)(II) : null;
            return JI && nI(JI.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(JI && JI._clone(this))
          }
          async _updateCurrentUser(II) {
            let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return II && nI(this.tenantId === II.tenantId, this, "tenant-id-mismatch"), JI || await this.beforeStateQueue.runMiddleware(II), this.queue((async () => {
              await this.directlySetCurrentUser(II), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(II) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(mJ(II))
            }))
          }
          async initializeRecaptchaConfig() {
            const II = await ZJ(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              JI = new cJ(II);
            if (null == this.tenantId ? this._agentRecaptchaConfig = JI : this._tenantRecaptchaConfigs[this.tenantId] = JI, JI.emailPasswordEnabled) {
              new FJ(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(II) {
            this._errorFactory = new pI.e("auth", "Firebase", II())
          }
          onAuthStateChanged(II, JI, iI) {
            return this.registerStateListener(this.authStateSubscription, II, JI, iI)
          }
          beforeAuthStateChanged(II, JI) {
            return this.beforeStateQueue.pushCallback(II, JI)
          }
          onIdTokenChanged(II, JI, iI) {
            return this.registerStateListener(this.idTokenSubscription, II, JI, iI)
          }
          toJSON() {
            var II;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (II = this._currentUser) || void 0 === II ? void 0 : II.toJSON()
            }
          }
          async _setRedirectUser(II, JI) {
            const iI = await this.getOrInitRedirectPersistenceManager(JI);
            return null === II ? iI.removeCurrentUser() : iI.setCurrentUser(II)
          }
          async getOrInitRedirectPersistenceManager(II) {
            if (!this.redirectPersistenceManager) {
              const JI = II && mJ(II) || this._popupRedirectResolver;
              nI(JI, this, "argument-error"), this.redirectPersistenceManager = await MJ.create(this, [mJ(JI._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(II) {
            var JI, iI;
            return this._isInitialized && await this.queue((async () => {})), (null === (JI = this._currentUser) || void 0 === JI ? void 0 : JI._redirectEventId) === II ? this._currentUser : (null === (iI = this.redirectUser) || void 0 === iI ? void 0 : iI._redirectEventId) === II ? this.redirectUser : null
          }
          async _persistUserIfCurrent(II) {
            if (II === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(II)))
          }
          _notifyListenersIfCurrent(II) {
            II === this.currentUser && this.notifyAuthListeners()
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
            var II, JI;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const iI = null !== (JI = null === (II = this.currentUser) || void 0 === II ? void 0 : II.uid) && void 0 !== JI ? JI : null;
            this.lastNotifiedUid !== iI && (this.lastNotifiedUid = iI, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(II, JI, iI, pI) {
            if (this._deleted) return () => {};
            const rI = "function" === typeof JI ? JI : JI.next.bind(JI),
              mI = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return nI(mI, this, "internal-error"), mI.then((() => rI(this.currentUser))), "function" === typeof JI ? II.addObserver(JI, iI, pI) : II.addObserver(JI)
          }
          async directlySetCurrentUser(II) {
            this.currentUser && this.currentUser !== II && this._currentUser._stopProactiveRefresh(), II && this.isProactiveRefreshEnabled && II._startProactiveRefresh(), this.currentUser = II, II ? await this.assertedPersistence.setCurrentUser(II) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(II) {
            return this.operations = this.operations.then(II, II), this.operations
          }
          get assertedPersistence() {
            return nI(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(II) {
            II && !this.frameworks.includes(II) && (this.frameworks.push(II), this.frameworks.sort(), this.clientVersion = hJ(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var II;
            const JI = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (JI["X-Firebase-gmpid"] = this.app.options.appId);
            const iI = await (null === (II = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === II ? void 0 : II.getHeartbeatsHeader());
            iI && (JI["X-Firebase-Client"] = iI);
            const pI = await this._getAppCheckToken();
            return pI && (JI["X-Firebase-AppCheck"] = pI), JI
          }
          async _getAppCheckToken() {
            var II;
            const JI = await (null === (II = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === II ? void 0 : II.getToken());
            return (null === JI || void 0 === JI ? void 0 : JI.error) && function(II) {
              if (HI.logLevel <= EI.c.WARN) {
                for (var JI = arguments.length, iI = new Array(JI > 1 ? JI - 1 : 0), pI = 1; pI < JI; pI++) iI[pI - 1] = arguments[pI];
                HI.warn(`Auth (${rI.g}): ${II}`, ...iI)
              }
            }(`Error while retrieving App Check token: ${JI.error}`), null === JI || void 0 === JI ? void 0 : JI.token
          }
        }

        function bJ(II) {
          return (0, pI.O)(II)
        }
        class WJ {
          constructor(II) {
            this.auth = II, this.observer = null, this.addObserver = (0, pI.y)((II => this.observer = II))
          }
          get next() {
            return nI(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function GJ(II, JI) {
          const iI = (0, rI.w)(II, "auth");
          if (iI.isInitialized()) {
            const II = iI.getImmediate(),
              rI = iI.getOptions();
            if ((0, pI.B)(rI, null !== JI && void 0 !== JI ? JI : {})) return II;
            hI(II, "already-initialized")
          }
          return iI.initialize({
            options: JI
          })
        }

        function jJ(II, JI, iI) {
          const pI = bJ(II);
          nI(pI._canInitEmulator, pI, "emulator-config-failed"), nI(/^https?:\/\//.test(JI), pI, "invalid-emulator-scheme");
          const rI = !!(null === iI || void 0 === iI ? void 0 : iI.disableWarnings),
            mI = oJ(JI),
            {
              host: EI,
              port: gI
            } = function(II) {
              const JI = oJ(II),
                iI = /(\/\/)?([^?#/]+)/.exec(II.substr(JI.length));
              if (!iI) return {
                host: "",
                port: null
              };
              const pI = iI[2].split("@").pop() || "",
                rI = /^(\[[^\]]+\])(:|$)/.exec(pI);
              if (rI) {
                const II = rI[1];
                return {
                  host: II,
                  port: fJ(pI.substr(II.length + 1))
                }
              } {
                const [II, JI] = pI.split(":");
                return {
                  host: II,
                  port: fJ(JI)
                }
              }
            }(JI),
            wI = null === gI ? "" : `:${gI}`;
          pI.config.emulator = {
            url: `${mI}//${EI}${wI}/`
          }, pI.settings.appVerificationDisabledForTesting = !0, pI.emulatorConfig = Object.freeze({
            host: EI,
            port: gI,
            protocol: mI.replace(":", ""),
            options: Object.freeze({
              disableWarnings: rI
            })
          }), rI || function() {
            function II() {
              const II = document.createElement("p"),
                JI = II.style;
              II.innerText = "Running in emulator mode. Do not use with production credentials.", JI.position = "fixed", JI.width = "100%", JI.backgroundColor = "#ffffff", JI.border = ".1em solid #000000", JI.color = "#b50000", JI.bottom = "0px", JI.left = "0px", JI.margin = "0px", JI.zIndex = "10000", JI.textAlign = "center", II.classList.add("firebase-emulator-warning"), document.body.appendChild(II)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", II) : II())
          }()
        }

        function oJ(II) {
          const JI = II.indexOf(":");
          return JI < 0 ? "" : II.substr(0, JI + 1)
        }

        function fJ(II) {
          if (!II) return null;
          const JI = Number(II);
          return isNaN(JI) ? null : JI
        }
        class sJ {
          constructor(II, JI) {
            this.providerId = II, this.signInMethod = JI
          }
          toJSON() {
            return CI("not implemented")
          }
          _getIdTokenResponse(II) {
            return CI("not implemented")
          }
          _linkToIdToken(II, JI) {
            return CI("not implemented")
          }
          _getReauthenticationResolver(II) {
            return CI("not implemented")
          }
        }
        async function tJ(II, JI) {
          return sI(II, "POST", "/v1/accounts:resetPassword", fI(II, JI))
        }
        async function SJ(II, JI) {
          return sI(II, "POST", "/v1/accounts:update", JI)
        }
        async function TJ(II, JI) {
          return SI(II, "POST", "/v1/accounts:signInWithPassword", fI(II, JI))
        }
        async function dJ(II, JI) {
          return sI(II, "POST", "/v1/accounts:sendOobCode", fI(II, JI))
        }
        async function aJ(II, JI) {
          return dJ(II, JI)
        }
        async function OJ(II, JI) {
          return dJ(II, JI)
        }
        class YJ extends sJ {
          constructor(II, JI, iI) {
            let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", iI), this._email = II, this._password = JI, this._tenantId = pI
          }
          static _fromEmailAndPassword(II, JI) {
            return new YJ(II, JI, "password")
          }
          static _fromEmailAndCode(II, JI) {
            return new YJ(II, JI, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(II) {
            const JI = "string" === typeof II ? JSON.parse(II) : II;
            if ((null === JI || void 0 === JI ? void 0 : JI.email) && (null === JI || void 0 === JI ? void 0 : JI.password)) {
              if ("password" === JI.signInMethod) return this._fromEmailAndPassword(JI.email, JI.password);
              if ("emailLink" === JI.signInMethod) return this._fromEmailAndCode(JI.email, JI.password, JI.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(II) {
            var JI;
            switch (this.signInMethod) {
              case "password":
                const iI = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (JI = II._getRecaptchaConfig()) || void 0 === JI ? void 0 : JI.emailPasswordEnabled) {
                  const JI = await NJ(II, iI, "signInWithPassword");
                  return TJ(II, JI)
                }
                return TJ(II, iI).catch((async JI => {
                  if ("auth/missing-recaptcha-token" === JI.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const JI = await NJ(II, iI, "signInWithPassword");
                    return TJ(II, JI)
                  }
                  return Promise.reject(JI)
                }));
              case "emailLink":
                return async function(II, JI) {
                  return SI(II, "POST", "/v1/accounts:signInWithEmailLink", fI(II, JI))
                }(II, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                hI(II, "internal-error")
            }
          }
          async _linkToIdToken(II, JI) {
            switch (this.signInMethod) {
              case "password":
                return SJ(II, {
                  idToken: JI,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(II, JI) {
                  return SI(II, "POST", "/v1/accounts:signInWithEmailLink", fI(II, JI))
                }(II, {
                  idToken: JI,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                hI(II, "internal-error")
            }
          }
          _getReauthenticationResolver(II) {
            return this._getIdTokenResponse(II)
          }
        }
        async function RJ(II, JI) {
          return SI(II, "POST", "/v1/accounts:signInWithIdp", fI(II, JI))
        }
        class QJ extends sJ {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(II) {
            const JI = new QJ(II.providerId, II.signInMethod);
            return II.idToken || II.accessToken ? (II.idToken && (JI.idToken = II.idToken), II.accessToken && (JI.accessToken = II.accessToken), II.nonce && !II.pendingToken && (JI.nonce = II.nonce), II.pendingToken && (JI.pendingToken = II.pendingToken)) : II.oauthToken && II.oauthTokenSecret ? (JI.accessToken = II.oauthToken, JI.secret = II.oauthTokenSecret) : hI("argument-error"), JI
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
          static fromJSON(II) {
            const JI = "string" === typeof II ? JSON.parse(II) : II,
              {
                providerId: iI,
                signInMethod: pI
              } = JI,
              rI = mI(JI, ["providerId", "signInMethod"]);
            if (!iI || !pI) return null;
            const EI = new QJ(iI, pI);
            return EI.idToken = rI.idToken || void 0, EI.accessToken = rI.accessToken || void 0, EI.secret = rI.secret, EI.nonce = rI.nonce, EI.pendingToken = rI.pendingToken || null, EI
          }
          _getIdTokenResponse(II) {
            return RJ(II, this.buildRequest())
          }
          _linkToIdToken(II, JI) {
            const iI = this.buildRequest();
            return iI.idToken = JI, RJ(II, iI)
          }
          _getReauthenticationResolver(II) {
            const JI = this.buildRequest();
            return JI.autoCreate = !1, RJ(II, JI)
          }
          buildRequest() {
            const II = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) II.pendingToken = this.pendingToken;
            else {
              const JI = {};
              this.idToken && (JI.id_token = this.idToken), this.accessToken && (JI.access_token = this.accessToken), this.secret && (JI.oauth_token_secret = this.secret), JI.providerId = this.providerId, this.nonce && !this.pendingToken && (JI.nonce = this.nonce), II.postBody = (0, pI.gb)(JI)
            }
            return II
          }
        }
        const UJ = {
          USER_NOT_FOUND: "user-not-found"
        };
        class lJ extends sJ {
          constructor(II) {
            super("phone", "phone"), this.params = II
          }
          static _fromVerification(II, JI) {
            return new lJ({
              verificationId: II,
              verificationCode: JI
            })
          }
          static _fromTokenResponse(II, JI) {
            return new lJ({
              phoneNumber: II,
              temporaryProof: JI
            })
          }
          _getIdTokenResponse(II) {
            return async function(II, JI) {
              return SI(II, "POST", "/v1/accounts:signInWithPhoneNumber", fI(II, JI))
            }(II, this._makeVerificationRequest())
          }
          _linkToIdToken(II, JI) {
            return async function(II, JI) {
              const iI = await SI(II, "POST", "/v1/accounts:signInWithPhoneNumber", fI(II, JI));
              if (iI.temporaryProof) throw aI(II, "account-exists-with-different-credential", iI);
              return iI
            }(II, Object.assign({
              idToken: JI
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(II) {
            return async function(II, JI) {
              return SI(II, "POST", "/v1/accounts:signInWithPhoneNumber", fI(II, Object.assign(Object.assign({}, JI), {
                operation: "REAUTH"
              })), UJ)
            }(II, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: II,
              phoneNumber: JI,
              verificationId: iI,
              verificationCode: pI
            } = this.params;
            return II && JI ? {
              temporaryProof: II,
              phoneNumber: JI
            } : {
              sessionInfo: iI,
              code: pI
            }
          }
          toJSON() {
            const II = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (II.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (II.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (II.verificationCode = this.params.verificationCode), this.params.verificationId && (II.verificationId = this.params.verificationId), II
          }
          static fromJSON(II) {
            "string" === typeof II && (II = JSON.parse(II));
            const {
              verificationId: JI,
              verificationCode: iI,
              phoneNumber: pI,
              temporaryProof: rI
            } = II;
            return iI || JI || pI || rI ? new lJ({
              verificationId: JI,
              verificationCode: iI,
              phoneNumber: pI,
              temporaryProof: rI
            }) : null
          }
        }
        class vJ {
          constructor(II) {
            var JI, iI, rI, mI, EI, gI;
            const wI = (0, pI.eb)((0, pI.F)(II)),
              MI = null !== (JI = wI.apiKey) && void 0 !== JI ? JI : null,
              uI = null !== (iI = wI.oobCode) && void 0 !== iI ? iI : null,
              xI = function(II) {
                switch (II) {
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
              }(null !== (rI = wI.mode) && void 0 !== rI ? rI : null);
            nI(MI && uI && xI, "argument-error"), this.apiKey = MI, this.operation = xI, this.code = uI, this.continueUrl = null !== (mI = wI.continueUrl) && void 0 !== mI ? mI : null, this.languageCode = null !== (EI = wI.languageCode) && void 0 !== EI ? EI : null, this.tenantId = null !== (gI = wI.tenantId) && void 0 !== gI ? gI : null
          }
          static parseLink(II) {
            const JI = function(II) {
              const JI = (0, pI.eb)((0, pI.F)(II)).link,
                iI = JI ? (0, pI.eb)((0, pI.F)(JI)).deep_link_id : null,
                rI = (0, pI.eb)((0, pI.F)(II)).deep_link_id;
              return (rI ? (0, pI.eb)((0, pI.F)(rI)).link : null) || rI || iI || JI || II
            }(II);
            try {
              return new vJ(JI)
            } catch (iI) {
              return null
            }
          }
        }

        function zJ(II) {
          return vJ.parseLink(II)
        }
        class BJ {
          constructor() {
            this.providerId = BJ.PROVIDER_ID
          }
          static credential(II, JI) {
            return YJ._fromEmailAndPassword(II, JI)
          }
          static credentialWithLink(II, JI) {
            const iI = vJ.parseLink(JI);
            return nI(iI, "argument-error"), YJ._fromEmailAndCode(II, iI.code, iI.tenantId)
          }
        }
        BJ.PROVIDER_ID = "password", BJ.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", BJ.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class Ii {
          constructor(II) {
            this.providerId = II, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(II) {
            this.defaultLanguageCode = II
          }
          setCustomParameters(II) {
            return this.customParameters = II, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class Ji extends Ii {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(II) {
            return this.scopes.includes(II) || this.scopes.push(II), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class ii extends Ji {
          static credentialFromJSON(II) {
            const JI = "string" === typeof II ? JSON.parse(II) : II;
            return nI("providerId" in JI && "signInMethod" in JI, "argument-error"), QJ._fromParams(JI)
          }
          credential(II) {
            return this._credential(Object.assign(Object.assign({}, II), {
              nonce: II.rawNonce
            }))
          }
          _credential(II) {
            return nI(II.idToken || II.accessToken, "argument-error"), QJ._fromParams(Object.assign(Object.assign({}, II), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(II) {
            return ii.oauthCredentialFromTaggedObject(II)
          }
          static credentialFromError(II) {
            return ii.oauthCredentialFromTaggedObject(II.customData || {})
          }
          static oauthCredentialFromTaggedObject(II) {
            let {
              _tokenResponse: JI
            } = II;
            if (!JI) return null;
            const {
              oauthIdToken: iI,
              oauthAccessToken: pI,
              oauthTokenSecret: rI,
              pendingToken: mI,
              nonce: EI,
              providerId: gI
            } = JI;
            if (!pI && !rI && !iI && !mI) return null;
            if (!gI) return null;
            try {
              return new ii(gI)._credential({
                idToken: iI,
                accessToken: pI,
                nonce: EI,
                pendingToken: mI
              })
            } catch (wI) {
              return null
            }
          }
        }
        class ri extends Ji {
          constructor() {
            super("facebook.com")
          }
          static credential(II) {
            return QJ._fromParams({
              providerId: ri.PROVIDER_ID,
              signInMethod: ri.FACEBOOK_SIGN_IN_METHOD,
              accessToken: II
            })
          }
          static credentialFromResult(II) {
            return ri.credentialFromTaggedObject(II)
          }
          static credentialFromError(II) {
            return ri.credentialFromTaggedObject(II.customData || {})
          }
          static credentialFromTaggedObject(II) {
            let {
              _tokenResponse: JI
            } = II;
            if (!JI || !("oauthAccessToken" in JI)) return null;
            if (!JI.oauthAccessToken) return null;
            try {
              return ri.credential(JI.oauthAccessToken)
            } catch (iI) {
              return null
            }
          }
        }
        ri.FACEBOOK_SIGN_IN_METHOD = "facebook.com", ri.PROVIDER_ID = "facebook.com";
        class mi extends Ji {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(II, JI) {
            return QJ._fromParams({
              providerId: mi.PROVIDER_ID,
              signInMethod: mi.GOOGLE_SIGN_IN_METHOD,
              idToken: II,
              accessToken: JI
            })
          }
          static credentialFromResult(II) {
            return mi.credentialFromTaggedObject(II)
          }
          static credentialFromError(II) {
            return mi.credentialFromTaggedObject(II.customData || {})
          }
          static credentialFromTaggedObject(II) {
            let {
              _tokenResponse: JI
            } = II;
            if (!JI) return null;
            const {
              oauthIdToken: iI,
              oauthAccessToken: pI
            } = JI;
            if (!iI && !pI) return null;
            try {
              return mi.credential(iI, pI)
            } catch (rI) {
              return null
            }
          }
        }
        mi.GOOGLE_SIGN_IN_METHOD = "google.com", mi.PROVIDER_ID = "google.com";
        class Ei extends Ji {
          constructor() {
            super("github.com")
          }
          static credential(II) {
            return QJ._fromParams({
              providerId: Ei.PROVIDER_ID,
              signInMethod: Ei.GITHUB_SIGN_IN_METHOD,
              accessToken: II
            })
          }
          static credentialFromResult(II) {
            return Ei.credentialFromTaggedObject(II)
          }
          static credentialFromError(II) {
            return Ei.credentialFromTaggedObject(II.customData || {})
          }
          static credentialFromTaggedObject(II) {
            let {
              _tokenResponse: JI
            } = II;
            if (!JI || !("oauthAccessToken" in JI)) return null;
            if (!JI.oauthAccessToken) return null;
            try {
              return Ei.credential(JI.oauthAccessToken)
            } catch (iI) {
              return null
            }
          }
        }
        Ei.GITHUB_SIGN_IN_METHOD = "github.com", Ei.PROVIDER_ID = "github.com";
        class gi extends sJ {
          constructor(II, JI) {
            super(II, II), this.pendingToken = JI
          }
          _getIdTokenResponse(II) {
            return RJ(II, this.buildRequest())
          }
          _linkToIdToken(II, JI) {
            const iI = this.buildRequest();
            return iI.idToken = JI, RJ(II, iI)
          }
          _getReauthenticationResolver(II) {
            const JI = this.buildRequest();
            return JI.autoCreate = !1, RJ(II, JI)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(II) {
            const JI = "string" === typeof II ? JSON.parse(II) : II,
              {
                providerId: iI,
                signInMethod: pI,
                pendingToken: rI
              } = JI;
            return iI && pI && rI && iI === pI ? new gi(iI, rI) : null
          }
          static _create(II, JI) {
            return new gi(II, JI)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class wi extends Ii {
          constructor(II) {
            nI(II.startsWith("saml."), "argument-error"), super(II)
          }
          static credentialFromResult(II) {
            return wi.samlCredentialFromTaggedObject(II)
          }
          static credentialFromError(II) {
            return wi.samlCredentialFromTaggedObject(II.customData || {})
          }
          static credentialFromJSON(II) {
            const JI = gi.fromJSON(II);
            return nI(JI, "argument-error"), JI
          }
          static samlCredentialFromTaggedObject(II) {
            let {
              _tokenResponse: JI
            } = II;
            if (!JI) return null;
            const {
              pendingToken: iI,
              providerId: pI
            } = JI;
            if (!iI || !pI) return null;
            try {
              return gi._create(pI, iI)
            } catch (rI) {
              return null
            }
          }
        }
        class Mi extends Ji {
          constructor() {
            super("twitter.com")
          }
          static credential(II, JI) {
            return QJ._fromParams({
              providerId: Mi.PROVIDER_ID,
              signInMethod: Mi.TWITTER_SIGN_IN_METHOD,
              oauthToken: II,
              oauthTokenSecret: JI
            })
          }
          static credentialFromResult(II) {
            return Mi.credentialFromTaggedObject(II)
          }
          static credentialFromError(II) {
            return Mi.credentialFromTaggedObject(II.customData || {})
          }
          static credentialFromTaggedObject(II) {
            let {
              _tokenResponse: JI
            } = II;
            if (!JI) return null;
            const {
              oauthAccessToken: iI,
              oauthTokenSecret: pI
            } = JI;
            if (!iI || !pI) return null;
            try {
              return Mi.credential(iI, pI)
            } catch (rI) {
              return null
            }
          }
        }
        async function ui(II, JI) {
          return SI(II, "POST", "/v1/accounts:signUp", fI(II, JI))
        }
        Mi.TWITTER_SIGN_IN_METHOD = "twitter.com", Mi.PROVIDER_ID = "twitter.com";
        class xi {
          constructor(II) {
            this.user = II.user, this.providerId = II.providerId, this._tokenResponse = II._tokenResponse, this.operationType = II.operationType
          }
          static async _fromIdTokenResponse(II, JI, iI) {
            let pI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const rI = await pJ._fromIdTokenResponse(II, iI, pI),
              mI = ki(iI);
            return new xi({
              user: rI,
              providerId: mI,
              _tokenResponse: iI,
              operationType: JI
            })
          }
          static async _forOperation(II, JI, iI) {
            await II._updateTokensIfNecessary(iI, !0);
            const pI = ki(iI);
            return new xi({
              user: II,
              providerId: pI,
              _tokenResponse: iI,
              operationType: JI
            })
          }
        }

        function ki(II) {
          return II.providerId ? II.providerId : "phoneNumber" in II ? "phone" : null
        }
        async function ei(II) {
          var JI;
          const iI = bJ(II);
          if (await iI._initializationPromise, null === (JI = iI.currentUser) || void 0 === JI ? void 0 : JI.isAnonymous) return new xi({
            user: iI.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const pI = await ui(iI, {
              returnSecureToken: !0
            }),
            rI = await xi._fromIdTokenResponse(iI, "signIn", pI, !0);
          return await iI._updateCurrentUser(rI.user), rI
        }
        class Pi extends pI.i {
          constructor(II, JI, iI, pI) {
            var rI;
            super(JI.code, JI.message), this.operationType = iI, this.user = pI, Object.setPrototypeOf(this, Pi.prototype), this.customData = {
              appName: II.name,
              tenantId: null !== (rI = II.tenantId) && void 0 !== rI ? rI : void 0,
              _serverResponse: JI.customData._serverResponse,
              operationType: iI
            }
          }
          static _fromErrorAndOperation(II, JI, iI, pI) {
            return new Pi(II, JI, iI, pI)
          }
        }

        function Di(II, JI, iI, pI) {
          return ("reauthenticate" === JI ? iI._getReauthenticationResolver(II) : iI._getIdTokenResponse(II)).catch((iI => {
            if ("auth/multi-factor-auth-required" === iI.code) throw Pi._fromErrorAndOperation(II, iI, JI, pI);
            throw iI
          }))
        }

        function Li(II) {
          return new Set(II.map((II => {
            let {
              providerId: JI
            } = II;
            return JI
          })).filter((II => !!II)))
        }
        async function Xi(II, JI) {
          const iI = (0, pI.O)(II);
          await qi(!0, iI, JI);
          const {
            providerUserInfo: rI
          } = await async function(II, JI) {
            return sI(II, "POST", "/v1/accounts:update", JI)
          }(iI.auth, {
            idToken: await iI.getIdToken(),
            deleteProvider: [JI]
          }), mI = Li(rI || []);
          return iI.providerData = iI.providerData.filter((II => mI.has(II.providerId))), mI.has("phone") || (iI.phoneNumber = null), await iI.auth._persistUserIfCurrent(iI), iI
        }
        async function Hi(II, JI) {
          let iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const pI = await lI(II, JI._linkToIdToken(II.auth, await II.getIdToken()), iI);
          return xi._forOperation(II, "link", pI)
        }
        async function qi(II, JI, iI) {
          await BI(JI);
          const pI = !1 === II ? "provider-already-linked" : "no-such-provider";
          nI(Li(JI.providerData).has(iI) === II, JI.auth, pI)
        }
        async function Zi(II, JI) {
          let iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: pI
          } = II, rI = "reauthenticate";
          try {
            const mI = await lI(II, Di(pI, rI, JI, II), iI);
            nI(mI.idToken, pI, "internal-error");
            const EI = UI(mI.idToken);
            nI(EI, pI, "internal-error");
            const {
              sub: gI
            } = EI;
            return nI(II.uid === gI, pI, "user-mismatch"), xi._forOperation(II, rI, mI)
          } catch (mI) {
            throw "auth/user-not-found" === (null === mI || void 0 === mI ? void 0 : mI.code) && hI(pI, "user-mismatch"), mI
          }
        }
        async function Ki(II, JI) {
          let iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const pI = "signIn",
            rI = await Di(II, pI, JI),
            mI = await xi._fromIdTokenResponse(II, pI, rI);
          return iI || await II._updateCurrentUser(mI.user), mI
        }
        async function yi(II, JI) {
          return Ki(bJ(II), JI)
        }
        async function ci(II, JI) {
          const iI = (0, pI.O)(II);
          return await qi(!1, iI, JI.providerId), Hi(iI, JI)
        }
        async function ni(II, JI) {
          return Zi((0, pI.O)(II), JI)
        }
        async function Ci(II, JI) {
          const iI = bJ(II),
            pI = await async function(II, JI) {
              return SI(II, "POST", "/v1/accounts:signInWithCustomToken", fI(II, JI))
            }(iI, {
              token: JI,
              returnSecureToken: !0
            }), rI = await xi._fromIdTokenResponse(iI, "signIn", pI);
          return await iI._updateCurrentUser(rI.user), rI
        }
        class Fi {
          constructor(II, JI) {
            this.factorId = II, this.uid = JI.mfaEnrollmentId, this.enrollmentTime = new Date(JI.enrolledAt).toUTCString(), this.displayName = JI.displayName
          }
          static _fromServerResponse(II, JI) {
            return "phoneInfo" in JI ? Ni._fromServerResponse(II, JI) : "totpInfo" in JI ? Ai._fromServerResponse(II, JI) : hI(II, "internal-error")
          }
        }
        class Ni extends Fi {
          constructor(II) {
            super("phone", II), this.phoneNumber = II.phoneInfo
          }
          static _fromServerResponse(II, JI) {
            return new Ni(JI)
          }
        }
        class Ai extends Fi {
          constructor(II) {
            super("totp", II)
          }
          static _fromServerResponse(II, JI) {
            return new Ai(JI)
          }
        }

        function Vi(II, JI, iI) {
          var pI;
          nI((null === (pI = iI.url) || void 0 === pI ? void 0 : pI.length) > 0, II, "invalid-continue-uri"), nI("undefined" === typeof iI.dynamicLinkDomain || iI.dynamicLinkDomain.length > 0, II, "invalid-dynamic-link-domain"), JI.continueUrl = iI.url, JI.dynamicLinkDomain = iI.dynamicLinkDomain, JI.canHandleCodeInApp = iI.handleCodeInApp, iI.iOS && (nI(iI.iOS.bundleId.length > 0, II, "missing-ios-bundle-id"), JI.iOSBundleId = iI.iOS.bundleId), iI.android && (nI(iI.android.packageName.length > 0, II, "missing-android-pkg-name"), JI.androidInstallApp = iI.android.installApp, JI.androidMinimumVersionCode = iI.android.minimumVersion, JI.androidPackageName = iI.android.packageName)
        }
        async function bi(II, JI, iI) {
          var pI;
          const rI = bJ(II),
            mI = {
              requestType: "PASSWORD_RESET",
              email: JI,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (pI = rI._getRecaptchaConfig()) || void 0 === pI ? void 0 : pI.emailPasswordEnabled) {
            const II = await NJ(rI, mI, "getOobCode", !0);
            iI && Vi(rI, II, iI), await aJ(rI, II)
          } else iI && Vi(rI, mI, iI), await aJ(rI, mI).catch((async II => {
            if ("auth/missing-recaptcha-token" !== II.code) return Promise.reject(II);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const II = await NJ(rI, mI, "getOobCode", !0);
              iI && Vi(rI, II, iI), await aJ(rI, II)
            }
          }))
        }
        async function Wi(II, JI, iI) {
          await tJ((0, pI.O)(II), {
            oobCode: JI,
            newPassword: iI
          })
        }
        async function Gi(II, JI) {
          await async function(II, JI) {
            return sI(II, "POST", "/v1/accounts:update", fI(II, JI))
          }((0, pI.O)(II), {
            oobCode: JI
          })
        }
        async function ji(II, JI) {
          const iI = (0, pI.O)(II),
            rI = await tJ(iI, {
              oobCode: JI
            }),
            mI = rI.requestType;
          switch (nI(mI, iI, "internal-error"), mI) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              nI(rI.newEmail, iI, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              nI(rI.mfaInfo, iI, "internal-error");
            default:
              nI(rI.email, iI, "internal-error")
          }
          let EI = null;
          return rI.mfaInfo && (EI = Fi._fromServerResponse(bJ(iI), rI.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === rI.requestType ? rI.newEmail : rI.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === rI.requestType ? rI.email : rI.newEmail) || null,
              multiFactorInfo: EI
            },
            operation: mI
          }
        }
        async function oi(II, JI) {
          const {
            data: iI
          } = await ji((0, pI.O)(II), JI);
          return iI.email
        }
        async function fi(II, JI, iI) {
          var pI;
          const rI = bJ(II),
            mI = {
              returnSecureToken: !0,
              email: JI,
              password: iI,
              clientType: "CLIENT_TYPE_WEB"
            };
          let EI;
          if (null === (pI = rI._getRecaptchaConfig()) || void 0 === pI ? void 0 : pI.emailPasswordEnabled) {
            const II = await NJ(rI, mI, "signUpPassword");
            EI = ui(rI, II)
          } else EI = ui(rI, mI).catch((async II => {
            if ("auth/missing-recaptcha-token" === II.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const II = await NJ(rI, mI, "signUpPassword");
              return ui(rI, II)
            }
            return Promise.reject(II)
          }));
          const gI = await EI.catch((II => Promise.reject(II))),
            wI = await xi._fromIdTokenResponse(rI, "signIn", gI);
          return await rI._updateCurrentUser(wI.user), wI
        }

        function si(II, JI, iI) {
          return yi((0, pI.O)(II), BJ.credential(JI, iI))
        }
        async function ti(II, JI, iI) {
          var pI;
          const rI = bJ(II),
            mI = {
              requestType: "EMAIL_SIGNIN",
              email: JI,
              clientType: "CLIENT_TYPE_WEB"
            };

          function EI(II, JI) {
            nI(JI.handleCodeInApp, rI, "argument-error"), JI && Vi(rI, II, JI)
          }
          if (null === (pI = rI._getRecaptchaConfig()) || void 0 === pI ? void 0 : pI.emailPasswordEnabled) {
            const II = await NJ(rI, mI, "getOobCode", !0);
            EI(II, iI), await OJ(rI, II)
          } else EI(mI, iI), await OJ(rI, mI).catch((async II => {
            if ("auth/missing-recaptcha-token" !== II.code) return Promise.reject(II);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const II = await NJ(rI, mI, "getOobCode", !0);
              EI(II, iI), await OJ(rI, II)
            }
          }))
        }

        function Si(II, JI) {
          const iI = vJ.parseLink(JI);
          return "EMAIL_SIGNIN" === (null === iI || void 0 === iI ? void 0 : iI.operation)
        }
        async function Ti(II, JI, iI) {
          const rI = (0, pI.O)(II),
            mI = BJ.credentialWithLink(JI, iI || NI());
          return nI(mI._tenantId === (rI.tenantId || null), rI, "tenant-id-mismatch"), yi(rI, mI)
        }
        async function di(II, JI) {
          const iI = {
              identifier: JI,
              continueUri: AI() ? NI() : "http://localhost"
            },
            {
              signinMethods: rI
            } = await async function(II, JI) {
              return sI(II, "POST", "/v1/accounts:createAuthUri", fI(II, JI))
            }((0, pI.O)(II), iI);
          return rI || []
        }
        async function ai(II, JI) {
          const iI = (0, pI.O)(II),
            rI = {
              requestType: "VERIFY_EMAIL",
              idToken: await II.getIdToken()
            };
          JI && Vi(iI.auth, rI, JI);
          const {
            email: mI
          } = await async function(II, JI) {
            return dJ(II, JI)
          }(iI.auth, rI);
          mI !== II.email && await II.reload()
        }
        async function Oi(II, JI, iI) {
          const rI = (0, pI.O)(II),
            mI = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await II.getIdToken(),
              newEmail: JI
            };
          iI && Vi(rI.auth, mI, iI);
          const {
            email: EI
          } = await async function(II, JI) {
            return dJ(II, JI)
          }(rI.auth, mI);
          EI !== II.email && await II.reload()
        }
        async function Yi(II, JI) {
          let {
            displayName: iI,
            photoURL: rI
          } = JI;
          if (void 0 === iI && void 0 === rI) return;
          const mI = (0, pI.O)(II),
            EI = {
              idToken: await mI.getIdToken(),
              displayName: iI,
              photoUrl: rI,
              returnSecureToken: !0
            },
            gI = await lI(mI, async function(II, JI) {
              return sI(II, "POST", "/v1/accounts:update", JI)
            }(mI.auth, EI));
          mI.displayName = gI.displayName || null, mI.photoURL = gI.photoUrl || null;
          const wI = mI.providerData.find((II => {
            let {
              providerId: JI
            } = II;
            return "password" === JI
          }));
          wI && (wI.displayName = mI.displayName, wI.photoURL = mI.photoURL), await mI._updateTokensIfNecessary(gI)
        }

        function Ri(II, JI) {
          return Ui((0, pI.O)(II), JI, null)
        }

        function Qi(II, JI) {
          return Ui((0, pI.O)(II), null, JI)
        }
        async function Ui(II, JI, iI) {
          const {
            auth: pI
          } = II, rI = {
            idToken: await II.getIdToken(),
            returnSecureToken: !0
          };
          JI && (rI.email = JI), iI && (rI.password = iI);
          const mI = await lI(II, SJ(pI, rI));
          await II._updateTokensIfNecessary(mI, !0)
        }
        class li {
          constructor(II, JI) {
            let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = II, this.providerId = JI, this.profile = iI
          }
        }
        class vi extends li {
          constructor(II, JI, iI, pI) {
            super(II, JI, iI), this.username = pI
          }
        }
        class zi extends li {
          constructor(II, JI) {
            super(II, "facebook.com", JI)
          }
        }
        class Bi extends vi {
          constructor(II, JI) {
            super(II, "github.com", JI, "string" === typeof(null === JI || void 0 === JI ? void 0 : JI.login) ? null === JI || void 0 === JI ? void 0 : JI.login : null)
          }
        }
        class Ip extends li {
          constructor(II, JI) {
            super(II, "google.com", JI)
          }
        }
        class Jp extends vi {
          constructor(II, JI, iI) {
            super(II, "twitter.com", JI, iI)
          }
        }

        function ip(II) {
          const {
            user: JI,
            _tokenResponse: iI
          } = II;
          return JI.isAnonymous && !iI ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(II) {
            var JI, iI;
            if (!II) return null;
            const {
              providerId: pI
            } = II, rI = II.rawUserInfo ? JSON.parse(II.rawUserInfo) : {}, mI = II.isNewUser || "identitytoolkit#SignupNewUserResponse" === II.kind;
            if (!pI && (null === II || void 0 === II ? void 0 : II.idToken)) {
              const pI = null === (iI = null === (JI = UI(II.idToken)) || void 0 === JI ? void 0 : JI.firebase) || void 0 === iI ? void 0 : iI.sign_in_provider;
              if (pI) return new li(mI, "anonymous" !== pI && "custom" !== pI ? pI : null)
            }
            if (!pI) return null;
            switch (pI) {
              case "facebook.com":
                return new zi(mI, rI);
              case "github.com":
                return new Bi(mI, rI);
              case "google.com":
                return new Ip(mI, rI);
              case "twitter.com":
                return new Jp(mI, rI, II.screenName || null);
              case "custom":
              case "anonymous":
                return new li(mI, null);
              default:
                return new li(mI, pI, rI)
            }
          }(iI)
        }

        function pp(II, JI) {
          return (0, pI.O)(II).setPersistence(JI)
        }

        function rp(II) {
          return bJ(II).initializeRecaptchaConfig()
        }

        function mp(II, JI, iI, rI) {
          return (0, pI.O)(II).onIdTokenChanged(JI, iI, rI)
        }

        function Ep(II, JI, iI) {
          return (0, pI.O)(II).beforeAuthStateChanged(JI, iI)
        }

        function gp(II, JI, iI, rI) {
          return (0, pI.O)(II).onAuthStateChanged(JI, iI, rI)
        }

        function wp(II) {
          (0, pI.O)(II).useDeviceLanguage()
        }

        function Mp(II, JI) {
          return (0, pI.O)(II).updateCurrentUser(JI)
        }

        function xp(II) {
          return (0, pI.O)(II).signOut()
        }
        async function kp(II) {
          return (0, pI.O)(II).delete()
        }
        class ep {
          constructor(II, JI, iI) {
            this.type = II, this.credential = JI, this.auth = iI
          }
          static _fromIdtoken(II, JI) {
            return new ep("enroll", II, JI)
          }
          static _fromMfaPendingCredential(II) {
            return new ep("signin", II)
          }
          toJSON() {
            const II = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [II]: this.credential
              }
            }
          }
          static fromJSON(II) {
            var JI, iI;
            if (null === II || void 0 === II ? void 0 : II.multiFactorSession) {
              if (null === (JI = II.multiFactorSession) || void 0 === JI ? void 0 : JI.pendingCredential) return ep._fromMfaPendingCredential(II.multiFactorSession.pendingCredential);
              if (null === (iI = II.multiFactorSession) || void 0 === iI ? void 0 : iI.idToken) return ep._fromIdtoken(II.multiFactorSession.idToken)
            }
            return null
          }
        }
        class Pp {
          constructor(II, JI, iI) {
            this.session = II, this.hints = JI, this.signInResolver = iI
          }
          static _fromError(II, JI) {
            const iI = bJ(II),
              pI = JI.customData._serverResponse,
              rI = (pI.mfaInfo || []).map((II => Fi._fromServerResponse(iI, II)));
            nI(pI.mfaPendingCredential, iI, "internal-error");
            const mI = ep._fromMfaPendingCredential(pI.mfaPendingCredential);
            return new Pp(mI, rI, (async II => {
              const rI = await II._process(iI, mI);
              delete pI.mfaInfo, delete pI.mfaPendingCredential;
              const EI = Object.assign(Object.assign({}, pI), {
                idToken: rI.idToken,
                refreshToken: rI.refreshToken
              });
              switch (JI.operationType) {
                case "signIn":
                  const II = await xi._fromIdTokenResponse(iI, JI.operationType, EI);
                  return await iI._updateCurrentUser(II.user), II;
                case "reauthenticate":
                  return nI(JI.user, iI, "internal-error"), xi._forOperation(JI.user, JI.operationType, EI);
                default:
                  hI(iI, "internal-error")
              }
            }))
          }
          async resolveSignIn(II) {
            const JI = II;
            return this.signInResolver(JI)
          }
        }

        function Dp(II, JI) {
          var iI;
          const rI = (0, pI.O)(II),
            mI = JI;
          return nI(JI.customData.operationType, rI, "argument-error"), nI(null === (iI = mI.customData._serverResponse) || void 0 === iI ? void 0 : iI.mfaPendingCredential, rI, "argument-error"), Pp._fromError(rI, mI)
        }
        class Lp {
          constructor(II) {
            this.user = II, this.enrolledFactors = [], II._onReload((JI => {
              JI.mfaInfo && (this.enrolledFactors = JI.mfaInfo.map((JI => Fi._fromServerResponse(II.auth, JI))))
            }))
          }
          static _fromUser(II) {
            return new Lp(II)
          }
          async getSession() {
            return ep._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(II, JI) {
            const iI = II,
              pI = await this.getSession(),
              rI = await lI(this.user, iI._process(this.user.auth, pI, JI));
            return await this.user._updateTokensIfNecessary(rI), this.user.reload()
          }
          async unenroll(II) {
            const JI = "string" === typeof II ? II : II.uid,
              iI = await this.user.getIdToken();
            try {
              const II = await lI(this.user, (pI = this.user.auth, rI = {
                idToken: iI,
                mfaEnrollmentId: JI
              }, sI(pI, "POST", "/v2/accounts/mfaEnrollment:withdraw", fI(pI, rI))));
              this.enrolledFactors = this.enrolledFactors.filter((II => {
                let {
                  uid: iI
                } = II;
                return iI !== JI
              })), await this.user._updateTokensIfNecessary(II), await this.user.reload()
            } catch (mI) {
              throw mI
            }
            var pI, rI
          }
        }
        const Xp = new WeakMap;

        function Hp(II) {
          const JI = (0, pI.O)(II);
          return Xp.has(JI) || Xp.set(JI, Lp._fromUser(JI)), Xp.get(JI)
        }
        const qp = "__sak";
        class hp {
          constructor(II, JI) {
            this.storageRetriever = II, this.type = JI
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(qp, "1"), this.storage.removeItem(qp), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (II) {
              return Promise.resolve(!1)
            }
          }
          _set(II, JI) {
            return this.storage.setItem(II, JSON.stringify(JI)), Promise.resolve()
          }
          _get(II) {
            const JI = this.storage.getItem(II);
            return Promise.resolve(JI ? JSON.parse(JI) : null)
          }
          _remove(II) {
            return this.storage.removeItem(II), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class Zp extends hp {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (II, JI) => this.onStorageEvent(II, JI), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const II = (0, pI.P)();
              return kJ(II) || HJ(II)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (II) {
                return !1
              }
            }(), this.fallbackToPolling = qJ(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(II) {
            for (const JI of Object.keys(this.listeners)) {
              const iI = this.storage.getItem(JI),
                pI = this.localCache[JI];
              iI !== pI && II(JI, pI, iI)
            }
          }
          onStorageEvent(II) {
            let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!II.key) return void this.forAllChangedKeys(((II, JI, iI) => {
              this.notifyListeners(II, iI)
            }));
            const iI = II.key;
            if (JI ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const pI = this.storage.getItem(iI);
              if (II.newValue !== pI) null !== II.newValue ? this.storage.setItem(iI, II.newValue) : this.storage.removeItem(iI);
              else if (this.localCache[iI] === II.newValue && !JI) return
            }
            const rI = () => {
                const II = this.storage.getItem(iI);
                (JI || this.localCache[iI] !== II) && this.notifyListeners(iI, II)
              },
              mI = this.storage.getItem(iI);
            (0, pI.V)() && 10 === document.documentMode && mI !== II.newValue && II.newValue !== II.oldValue ? setTimeout(rI, 10) : rI()
          }
          notifyListeners(II, JI) {
            this.localCache[II] = JI;
            const iI = this.listeners[II];
            if (iI)
              for (const pI of Array.from(iI)) pI(JI ? JSON.parse(JI) : JI)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((II, JI, iI) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: II,
                  oldValue: JI,
                  newValue: iI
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
          _addListener(II, JI) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[II] || (this.listeners[II] = new Set, this.localCache[II] = this.storage.getItem(II)), this.listeners[II].add(JI)
          }
          _removeListener(II, JI) {
            this.listeners[II] && (this.listeners[II].delete(JI), 0 === this.listeners[II].size && delete this.listeners[II]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(II, JI) {
            await super._set(II, JI), this.localCache[II] = JSON.stringify(JI)
          }
          async _get(II) {
            const JI = await super._get(II);
            return this.localCache[II] = JSON.stringify(JI), JI
          }
          async _remove(II) {
            await super._remove(II), delete this.localCache[II]
          }
        }
        Zp.type = "LOCAL";
        const Kp = Zp;
        class yp extends hp {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(II, JI) {}
          _removeListener(II, JI) {}
        }
        yp.type = "SESSION";
        const cp = yp;
        class np {
          constructor(II) {
            this.eventTarget = II, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(II) {
            const JI = this.receivers.find((JI => JI.isListeningto(II)));
            if (JI) return JI;
            const iI = new np(II);
            return this.receivers.push(iI), iI
          }
          isListeningto(II) {
            return this.eventTarget === II
          }
          async handleEvent(II) {
            const JI = II,
              {
                eventId: iI,
                eventType: pI,
                data: rI
              } = JI.data,
              mI = this.handlersMap[pI];
            if (!(null === mI || void 0 === mI ? void 0 : mI.size)) return;
            JI.ports[0].postMessage({
              status: "ack",
              eventId: iI,
              eventType: pI
            });
            const EI = Array.from(mI).map((async II => II(JI.origin, rI))),
              gI = await
            function(II) {
              return Promise.all(II.map((async II => {
                try {
                  return {
                    fulfilled: !0,
                    value: await II
                  }
                } catch (JI) {
                  return {
                    fulfilled: !1,
                    reason: JI
                  }
                }
              })))
            }(EI);
            JI.ports[0].postMessage({
              status: "done",
              eventId: iI,
              eventType: pI,
              response: gI
            })
          }
          _subscribe(II, JI) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[II] || (this.handlersMap[II] = new Set), this.handlersMap[II].add(JI)
          }
          _unsubscribe(II, JI) {
            this.handlersMap[II] && JI && this.handlersMap[II].delete(JI), JI && 0 !== this.handlersMap[II].size || delete this.handlersMap[II], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function Cp() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            iI = "";
          for (let pI = 0; pI < JI; pI++) iI += Math.floor(10 * Math.random());
          return II + iI
        }
        np.receivers = [];
        class Fp {
          constructor(II) {
            this.target = II, this.handlers = new Set
          }
          removeMessageHandler(II) {
            II.messageChannel && (II.messageChannel.port1.removeEventListener("message", II.Dk), II.messageChannel.port1.close()), this.handlers.delete(II)
          }
          async _send(II, JI) {
            let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const pI = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!pI) throw new Error("connection_unavailable");
            let rI, mI;
            return new Promise(((EI, gI) => {
              const wI = Cp("", 20);
              pI.port1.start();
              const MI = setTimeout((() => {
                gI(new Error("unsupported_event"))
              }), iI);
              mI = {
                messageChannel: pI,
                Dk(II) {
                  const JI = II;
                  if (JI.data.eventId === wI) switch (JI.data.status) {
                    case "ack":
                      clearTimeout(MI), rI = setTimeout((() => {
                        gI(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(rI), EI(JI.data.response);
                      break;
                    default:
                      clearTimeout(MI), clearTimeout(rI), gI(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(mI), pI.port1.addEventListener("message", mI.Dk), this.target.postMessage({
                eventType: II,
                eventId: wI,
                data: JI
              }, [pI.port2])
            })).finally((() => {
              mI && this.removeMessageHandler(mI)
            }))
          }
        }

        function Np() {
          return window
        }

        function Ap() {
          return "undefined" !== typeof Np().WorkerGlobalScope && "function" === typeof Np().importScripts
        }
        const Vp = "firebaseLocalStorageDb",
          bp = "firebaseLocalStorage",
          Wp = "fbase_key";
        class Gp {
          constructor(II) {
            this.request = II
          }
          toPromise() {
            return new Promise(((II, JI) => {
              this.request.addEventListener("success", (() => {
                II(this.request.result)
              })), this.request.addEventListener("error", (() => {
                JI(this.request.error)
              }))
            }))
          }
        }

        function jp(II, JI) {
          return II.transaction([bp], JI ? "readwrite" : "readonly").objectStore(bp)
        }

        function op() {
          const II = indexedDB.open(Vp, 1);
          return new Promise(((JI, iI) => {
            II.addEventListener("error", (() => {
              iI(II.error)
            })), II.addEventListener("upgradeneeded", (() => {
              const JI = II.result;
              try {
                JI.createObjectStore(bp, {
                  keyPath: Wp
                })
              } catch (pI) {
                iI(pI)
              }
            })), II.addEventListener("success", (async () => {
              const iI = II.result;
              iI.objectStoreNames.contains(bp) ? JI(iI) : (iI.close(), await
                function() {
                  const II = indexedDB.deleteDatabase(Vp);
                  return new Gp(II).toPromise()
                }(), JI(await op()))
            }))
          }))
        }
        async function fp(II, JI, iI) {
          const pI = jp(II, !0).put({
            [Wp]: JI,
            value: iI
          });
          return new Gp(pI).toPromise()
        }

        function sp(II, JI) {
          const iI = jp(II, !0).delete(JI);
          return new Gp(iI).toPromise()
        }
        class tp {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await op()), this.db
          }
          async _withRetries(II) {
            let JI = 0;
            for (;;) try {
              const JI = await this._openDb();
              return await II(JI)
            } catch (iI) {
              if (JI++ > 3) throw iI;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return Ap() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = np._getInstance(Ap() ? self : null), this.receiver._subscribe("keyChanged", (async (II, JI) => ({
              keyProcessed: (await this._poll()).includes(JI.key)
            }))), this.receiver._subscribe("ping", (async (II, JI) => ["keyChanged"]))
          }
          async initializeSender() {
            var II, JI;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (II) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new Fp(this.activeServiceWorker);
            const iI = await this.sender._send("ping", {}, 800);
            iI && (null === (II = iI[0]) || void 0 === II ? void 0 : II.fulfilled) && (null === (JI = iI[0]) || void 0 === JI ? void 0 : JI.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(II) {
            if (this.sender && this.activeServiceWorker && function() {
                var II;
                return (null === (II = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === II ? void 0 : II.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: II
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (JI) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const II = await op();
              return await fp(II, qp, "1"), await sp(II, qp), !0
            } catch (II) {}
            return !1
          }
          async _withPendingWrite(II) {
            this.pendingWrites++;
            try {
              await II()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(II, JI) {
            return this._withPendingWrite((async () => (await this._withRetries((iI => fp(iI, II, JI))), this.localCache[II] = JI, this.notifyServiceWorker(II))))
          }
          async _get(II) {
            const JI = await this._withRetries((JI => async function(II, JI) {
              const iI = jp(II, !1).get(JI),
                pI = await new Gp(iI).toPromise();
              return void 0 === pI ? null : pI.value
            }(JI, II)));
            return this.localCache[II] = JI, JI
          }
          async _remove(II) {
            return this._withPendingWrite((async () => (await this._withRetries((JI => sp(JI, II))), delete this.localCache[II], this.notifyServiceWorker(II))))
          }
          async _poll() {
            const II = await this._withRetries((II => {
              const JI = jp(II, !1).getAll();
              return new Gp(JI).toPromise()
            }));
            if (!II) return [];
            if (0 !== this.pendingWrites) return [];
            const JI = [],
              iI = new Set;
            for (const {
                fbase_key: pI,
                value: rI
              }
              of II) iI.add(pI), JSON.stringify(this.localCache[pI]) !== JSON.stringify(rI) && (this.notifyListeners(pI, rI), JI.push(pI));
            for (const pI of Object.keys(this.localCache)) this.localCache[pI] && !iI.has(pI) && (this.notifyListeners(pI, null), JI.push(pI));
            return JI
          }
          notifyListeners(II, JI) {
            this.localCache[II] = JI;
            const iI = this.listeners[II];
            if (iI)
              for (const pI of Array.from(iI)) pI(JI)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(II, JI) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[II] || (this.listeners[II] = new Set, this._get(II)), this.listeners[II].add(JI)
          }
          _removeListener(II, JI) {
            this.listeners[II] && (this.listeners[II].delete(JI), 0 === this.listeners[II].size && delete this.listeners[II]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        tp.type = "LOCAL";
        const Sp = tp;
        const Tp = 1e12;
        class dp {
          constructor(II) {
            this.auth = II, this.counter = Tp, this._widgets = new Map
          }
          render(II, JI) {
            const iI = this.counter;
            return this._widgets.set(iI, new ap(II, this.auth.name, JI || {})), this.counter++, iI
          }
          reset(II) {
            var JI;
            const iI = II || Tp;
            null === (JI = this._widgets.get(iI)) || void 0 === JI || JI.delete(), this._widgets.delete(iI)
          }
          getResponse(II) {
            var JI;
            const iI = II || Tp;
            return (null === (JI = this._widgets.get(iI)) || void 0 === JI ? void 0 : JI.getResponse()) || ""
          }
          async execute(II) {
            var JI;
            const iI = II || Tp;
            return null === (JI = this._widgets.get(iI)) || void 0 === JI || JI.execute(), ""
          }
        }
        class ap {
          constructor(II, JI, iI) {
            this.params = iI, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const pI = "string" === typeof II ? document.getElementById(II) : II;
            nI(pI, "argument-error", {
              appName: JI
            }), this.container = pI, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(II) {
                const JI = [],
                  iI = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let pI = 0; pI < II; pI++) JI.push(iI.charAt(Math.floor(Math.random() * iI.length)));
                return JI.join("")
              }(50);
              const {
                callback: II,
                "expired-callback": JI
              } = this.params;
              if (II) try {
                II(this.responseToken)
              } catch (iI) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, JI) try {
                  JI()
                } catch (iI) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const Op = CJ("rcb"),
          Yp = new bI(3e4, 6e4);
        class Rp {
          constructor() {
            var II;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (II = Np().grecaptcha) || void 0 === II ? void 0 : II.render)
          }
          load(II) {
            let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return nI(function(II) {
              return II.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(II)
            }(JI), II, "argument-error"), this.shouldResolveImmediately(JI) && KJ(Np().grecaptcha) ? Promise.resolve(Np().grecaptcha) : new Promise(((iI, rI) => {
              const mI = Np().setTimeout((() => {
                rI(ZI(II, "network-request-failed"))
              }), Yp.get());
              Np()[Op] = () => {
                Np().clearTimeout(mI), delete Np()[Op];
                const pI = Np().grecaptcha;
                if (!pI || !KJ(pI)) return void rI(ZI(II, "internal-error"));
                const EI = pI.render;
                pI.render = (II, JI) => {
                  const iI = EI(II, JI);
                  return this.counter++, iI
                }, this.hostLanguage = JI, iI(pI)
              };
              nJ(`https://www.google.com/recaptcha/api.js??${(0,pI.gb)({onload:Op,render:"explicit",hl:JI})}`).catch((() => {
                clearTimeout(mI), rI(ZI(II, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(II) {
            var JI;
            return !!(null === (JI = Np().grecaptcha) || void 0 === JI ? void 0 : JI.render) && (II === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class Qp {
          async load(II) {
            return new dp(II)
          }
          clearedOneInstance() {}
        }
        const Up = "recaptcha",
          lp = {
            theme: "light",
            type: "image"
          };
        class vp {
          constructor(II) {
            let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, lp),
              iI = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = JI, this.type = Up, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = bJ(iI), this.isInvisible = "invisible" === this.parameters.size, nI("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const pI = "string" === typeof II ? document.getElementById(II) : II;
            nI(pI, this.auth, "argument-error"), this.container = pI, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new Qp : new Rp, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const II = await this.render(),
              JI = this.getAssertedRecaptcha(),
              iI = JI.getResponse(II);
            return iI || new Promise((iI => {
              const pI = II => {
                II && (this.tokenChangeListeners.delete(pI), iI(II))
              };
              this.tokenChangeListeners.add(pI), this.isInvisible && JI.execute(II)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (II) {
              return Promise.reject(II)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((II => {
              throw this.renderPromise = null, II
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((II => {
              this.container.removeChild(II)
            }))
          }
          validateStartingState() {
            nI(!this.parameters.sitekey, this.auth, "argument-error"), nI(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), nI("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(II) {
            return JI => {
              if (this.tokenChangeListeners.forEach((II => II(JI))), "function" === typeof II) II(JI);
              else if ("string" === typeof II) {
                const iI = Np()[II];
                "function" === typeof iI && iI(JI)
              }
            }
          }
          assertNotDestroyed() {
            nI(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let II = this.container;
              if (!this.isInvisible) {
                const JI = document.createElement("div");
                II.appendChild(JI), II = JI
              }
              this.widgetId = this.getAssertedRecaptcha().render(II, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            nI(AI() && !Ap(), this.auth, "internal-error"), await
            function() {
              let II = null;
              return new Promise((JI => {
                "complete" !== document.readyState ? (II = () => JI(), window.addEventListener("load", II)) : JI()
              })).catch((JI => {
                throw II && window.removeEventListener("load", II), JI
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const II = await async function(II) {
              return (await sI(II, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            nI(II, this.auth, "internal-error"), this.parameters.sitekey = II
          }
          getAssertedRecaptcha() {
            return nI(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class zp {
          constructor(II, JI) {
            this.verificationId = II, this.onConfirmation = JI
          }
          confirm(II) {
            const JI = lJ._fromVerification(this.verificationId, II);
            return this.onConfirmation(JI)
          }
        }
        async function Bp(II, JI, iI) {
          const rI = bJ(II),
            mI = await ir(rI, JI, (0, pI.O)(iI));
          return new zp(mI, (II => yi(rI, II)))
        }
        async function Ir(II, JI, iI) {
          const rI = (0, pI.O)(II);
          await qi(!1, rI, "phone");
          const mI = await ir(rI.auth, JI, (0, pI.O)(iI));
          return new zp(mI, (II => ci(rI, II)))
        }
        async function Jr(II, JI, iI) {
          const rI = (0, pI.O)(II),
            mI = await ir(rI.auth, JI, (0, pI.O)(iI));
          return new zp(mI, (II => ni(rI, II)))
        }
        async function ir(II, JI, iI) {
          var pI;
          const rI = await iI.verify();
          try {
            let mI;
            if (nI("string" === typeof rI, II, "argument-error"), nI(iI.type === Up, II, "argument-error"), mI = "string" === typeof JI ? {
                phoneNumber: JI
              } : JI, "session" in mI) {
              const JI = mI.session;
              if ("phoneNumber" in mI) {
                nI("enroll" === JI.type, II, "internal-error");
                const iI = await
                function(II, JI) {
                  return sI(II, "POST", "/v2/accounts/mfaEnrollment:start", fI(II, JI))
                }(II, {
                  idToken: JI.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: mI.phoneNumber,
                    recaptchaToken: rI
                  }
                });
                return iI.phoneSessionInfo.sessionInfo
              } {
                nI("signin" === JI.type, II, "internal-error");
                const iI = (null === (pI = mI.multiFactorHint) || void 0 === pI ? void 0 : pI.uid) || mI.multiFactorUid;
                nI(iI, II, "missing-multi-factor-info");
                const EI = await
                function(II, JI) {
                  return sI(II, "POST", "/v2/accounts/mfaSignIn:start", fI(II, JI))
                }(II, {
                  mfaPendingCredential: JI.credential,
                  mfaEnrollmentId: iI,
                  phoneSignInInfo: {
                    recaptchaToken: rI
                  }
                });
                return EI.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: JI
              } = await async function(II, JI) {
                return sI(II, "POST", "/v1/accounts:sendVerificationCode", fI(II, JI))
              }(II, {
                phoneNumber: mI.phoneNumber,
                recaptchaToken: rI
              });
              return JI
            }
          } finally {
            iI._reset()
          }
        }
        async function pr(II, JI) {
          await Hi((0, pI.O)(II), JI)
        }
        class rr {
          constructor(II) {
            this.providerId = rr.PROVIDER_ID, this.auth = bJ(II)
          }
          verifyPhoneNumber(II, JI) {
            return ir(this.auth, II, (0, pI.O)(JI))
          }
          static credential(II, JI) {
            return lJ._fromVerification(II, JI)
          }
          static credentialFromResult(II) {
            const JI = II;
            return rr.credentialFromTaggedObject(JI)
          }
          static credentialFromError(II) {
            return rr.credentialFromTaggedObject(II.customData || {})
          }
          static credentialFromTaggedObject(II) {
            let {
              _tokenResponse: JI
            } = II;
            if (!JI) return null;
            const {
              phoneNumber: iI,
              temporaryProof: pI
            } = JI;
            return iI && pI ? lJ._fromTokenResponse(iI, pI) : null
          }
        }

        function mr(II, JI) {
          return JI ? mJ(JI) : (nI(II._popupRedirectResolver, II, "argument-error"), II._popupRedirectResolver)
        }
        rr.PROVIDER_ID = "phone", rr.PHONE_SIGN_IN_METHOD = "phone";
        class Er extends sJ {
          constructor(II) {
            super("custom", "custom"), this.params = II
          }
          _getIdTokenResponse(II) {
            return RJ(II, this._buildIdpRequest())
          }
          _linkToIdToken(II, JI) {
            return RJ(II, this._buildIdpRequest(JI))
          }
          _getReauthenticationResolver(II) {
            return RJ(II, this._buildIdpRequest())
          }
          _buildIdpRequest(II) {
            const JI = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return II && (JI.idToken = II), JI
          }
        }

        function gr(II) {
          return Ki(II.auth, new Er(II), II.bypassAuthState)
        }

        function wr(II) {
          const {
            auth: JI,
            user: iI
          } = II;
          return nI(iI, JI, "internal-error"), Zi(iI, new Er(II), II.bypassAuthState)
        }
        async function Mr(II) {
          const {
            auth: JI,
            user: iI
          } = II;
          return nI(iI, JI, "internal-error"), Hi(iI, new Er(II), II.bypassAuthState)
        }
        class ur {
          constructor(II, JI, iI, pI) {
            let rI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = II, this.resolver = iI, this.user = pI, this.bypassAuthState = rI, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(JI) ? JI : [JI]
          }
          execute() {
            return new Promise((async (II, JI) => {
              this.pendingPromise = {
                resolve: II,
                reject: JI
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (iI) {
                this.reject(iI)
              }
            }))
          }
          async onAuthEvent(II) {
            const {
              urlResponse: JI,
              sessionId: iI,
              postBody: pI,
              tenantId: rI,
              error: mI,
              type: EI
            } = II;
            if (mI) return void this.reject(mI);
            const gI = {
              auth: this.auth,
              requestUri: JI,
              sessionId: iI,
              tenantId: rI || void 0,
              postBody: pI || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(EI)(gI))
            } catch (wI) {
              this.reject(wI)
            }
          }
          onError(II) {
            this.reject(II)
          }
          getIdpTask(II) {
            switch (II) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return gr;
              case "linkViaPopup":
              case "linkViaRedirect":
                return Mr;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return wr;
              default:
                hI(this.auth, "internal-error")
            }
          }
          resolve(II) {
            FI(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(II), this.unregisterAndCleanUp()
          }
          reject(II) {
            FI(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(II), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const xr = new bI(2e3, 1e4);
        async function kr(II, JI, iI) {
          const pI = bJ(II);
          yI(II, JI, Ii);
          const rI = mr(pI, iI);
          return new Dr(pI, "signInViaPopup", JI, rI).executeNotNull()
        }
        async function er(II, JI, iI) {
          const rI = (0, pI.O)(II);
          yI(rI.auth, JI, Ii);
          const mI = mr(rI.auth, iI);
          return new Dr(rI.auth, "reauthViaPopup", JI, mI, rI).executeNotNull()
        }
        async function Pr(II, JI, iI) {
          const rI = (0, pI.O)(II);
          yI(rI.auth, JI, Ii);
          const mI = mr(rI.auth, iI);
          return new Dr(rI.auth, "linkViaPopup", JI, mI, rI).executeNotNull()
        }
        class Dr extends ur {
          constructor(II, JI, iI, pI, rI) {
            super(II, JI, pI, rI), this.provider = iI, this.authWindow = null, this.pollId = null, Dr.currentPopupAction && Dr.currentPopupAction.cancel(), Dr.currentPopupAction = this
          }
          async executeNotNull() {
            const II = await this.execute();
            return nI(II, this.auth, "internal-error"), II
          }
          async onExecution() {
            FI(1 === this.filter.length, "Popup operations only handle one event");
            const II = Cp();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], II), this.authWindow.associatedEvent = II, this.resolver._originValidation(this.auth).catch((II => {
              this.reject(II)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (II => {
              II || this.reject(ZI(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var II;
            return (null === (II = this.authWindow) || void 0 === II ? void 0 : II.associatedEvent) || null
          }
          cancel() {
            this.reject(ZI(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, Dr.currentPopupAction = null
          }
          pollUserCancellation() {
            const II = () => {
              var JI, iI;
              (null === (iI = null === (JI = this.authWindow) || void 0 === JI ? void 0 : JI.window) || void 0 === iI ? void 0 : iI.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(ZI(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(II, xr.get())
            };
            II()
          }
        }
        Dr.currentPopupAction = null;
        const Lr = "pendingRedirect",
          Xr = new Map;
        class Hr extends ur {
          constructor(II, JI) {
            super(II, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], JI, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let II = Xr.get(this.auth._key());
            if (!II) {
              try {
                const JI = await async function(II, JI) {
                  const iI = Kr(JI),
                    pI = Zr(II);
                  if (!await pI._isAvailable()) return !1;
                  const rI = "true" === await pI._get(iI);
                  return await pI._remove(iI), rI
                }(this.resolver, this.auth) ? await super.execute() : null;
                II = () => Promise.resolve(JI)
              } catch (JI) {
                II = () => Promise.reject(JI)
              }
              Xr.set(this.auth._key(), II)
            }
            return this.bypassAuthState || Xr.set(this.auth._key(), (() => Promise.resolve(null))), II()
          }
          async onAuthEvent(II) {
            if ("signInViaRedirect" === II.type) return super.onAuthEvent(II);
            if ("unknown" !== II.type) {
              if (II.eventId) {
                const JI = await this.auth._redirectUserForId(II.eventId);
                if (JI) return this.user = JI, super.onAuthEvent(II);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function qr(II, JI) {
          return Zr(II)._set(Kr(JI), "true")
        }

        function hr(II, JI) {
          Xr.set(II._key(), JI)
        }

        function Zr(II) {
          return mJ(II._redirectPersistence)
        }

        function Kr(II) {
          return wJ(Lr, II.config.apiKey, II.name)
        }

        function yr(II, JI, iI) {
          return async function(II, JI, iI) {
            const pI = bJ(II);
            yI(II, JI, Ii), await pI._initializationPromise;
            const rI = mr(pI, iI);
            return await qr(rI, pI), rI._openRedirect(pI, JI, "signInViaRedirect")
          }(II, JI, iI)
        }

        function cr(II, JI, iI) {
          return async function(II, JI, iI) {
            const rI = (0, pI.O)(II);
            yI(rI.auth, JI, Ii), await rI.auth._initializationPromise;
            const mI = mr(rI.auth, iI);
            await qr(mI, rI.auth);
            const EI = await Nr(rI);
            return mI._openRedirect(rI.auth, JI, "reauthViaRedirect", EI)
          }(II, JI, iI)
        }

        function nr(II, JI, iI) {
          return async function(II, JI, iI) {
            const rI = (0, pI.O)(II);
            yI(rI.auth, JI, Ii), await rI.auth._initializationPromise;
            const mI = mr(rI.auth, iI);
            await qi(!1, rI, JI.providerId), await qr(mI, rI.auth);
            const EI = await Nr(rI);
            return mI._openRedirect(rI.auth, JI, "linkViaRedirect", EI)
          }(II, JI, iI)
        }
        async function Cr(II, JI) {
          return await bJ(II)._initializationPromise, Fr(II, JI, !1)
        }
        async function Fr(II, JI) {
          let iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const pI = bJ(II),
            rI = mr(pI, JI),
            mI = new Hr(pI, rI, iI),
            EI = await mI.execute();
          return EI && !iI && (delete EI.user._redirectEventId, await pI._persistUserIfCurrent(EI.user), await pI._setRedirectUser(null, JI)), EI
        }
        async function Nr(II) {
          const JI = Cp(`${II.uid}:::`);
          return II._redirectEventId = JI, await II.auth._setRedirectUser(II), await II.auth._persistUserIfCurrent(II), JI
        }
        class Ar {
          constructor(II) {
            this.auth = II, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(II) {
            this.consumers.add(II), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, II) && (this.sendToConsumer(this.queuedRedirectEvent, II), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(II) {
            this.consumers.delete(II)
          }
          onEvent(II) {
            if (this.hasEventBeenHandled(II)) return !1;
            let JI = !1;
            return this.consumers.forEach((iI => {
              this.isEventForConsumer(II, iI) && (JI = !0, this.sendToConsumer(II, iI), this.saveEventToCache(II))
            })), this.hasHandledPotentialRedirect || ! function(II) {
              switch (II.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return br(II);
                default:
                  return !1
              }
            }(II) || (this.hasHandledPotentialRedirect = !0, JI || (this.queuedRedirectEvent = II, JI = !0)), JI
          }
          sendToConsumer(II, JI) {
            var iI;
            if (II.error && !br(II)) {
              const pI = (null === (iI = II.error.code) || void 0 === iI ? void 0 : iI.split("auth/")[1]) || "internal-error";
              JI.onError(ZI(this.auth, pI))
            } else JI.onAuthEvent(II)
          }
          isEventForConsumer(II, JI) {
            const iI = null === JI.eventId || !!II.eventId && II.eventId === JI.eventId;
            return JI.filter.includes(II.type) && iI
          }
          hasEventBeenHandled(II) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(Vr(II))
          }
          saveEventToCache(II) {
            this.cachedEventUids.add(Vr(II)), this.lastProcessedEventTime = Date.now()
          }
        }

        function Vr(II) {
          return [II.type, II.eventId, II.sessionId, II.tenantId].filter((II => II)).join("-")
        }

        function br(II) {
          let {
            type: JI,
            error: iI
          } = II;
          return "unknown" === JI && "auth/no-auth-event" === (null === iI || void 0 === iI ? void 0 : iI.code)
        }
        const Wr = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          Gr = /^https?/;
        async function jr(II) {
          if (II.config.emulator) return;
          const {
            authorizedDomains: JI
          } = await async function(II) {
            return sI(II, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(II);
          for (const pI of JI) try {
            if (or(pI)) return
          } catch (iI) {}
          hI(II, "unauthorized-domain")
        }

        function or(II) {
          const JI = NI(),
            {
              protocol: iI,
              hostname: pI
            } = new URL(JI);
          if (II.startsWith("chrome-extension://")) {
            const rI = new URL(II);
            return "" === rI.hostname && "" === pI ? "chrome-extension:" === iI && II.replace("chrome-extension://", "") === JI.replace("chrome-extension://", "") : "chrome-extension:" === iI && rI.hostname === pI
          }
          if (!Gr.test(iI)) return !1;
          if (Wr.test(II)) return pI === II;
          const rI = II.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + rI + "|" + rI + ")$", "i").test(pI)
        }
        const fr = new bI(3e4, 6e4);

        function sr() {
          const II = Np().___jsl;
          if (null === II || void 0 === II ? void 0 : II.H)
            for (const JI of Object.keys(II.H))
              if (II.H[JI].r = II.H[JI].r || [], II.H[JI].L = II.H[JI].L || [], II.H[JI].r = [...II.H[JI].L], II.CP)
                for (let iI = 0; iI < II.CP.length; iI++) II.CP[iI] = null
        }
        let tr = null;

        function Sr(II) {
          return tr = tr || function(II) {
            return new Promise(((JI, iI) => {
              var pI, rI, mI;

              function EI() {
                sr(), gapi.load("gapi.iframes", {
                  callback: () => {
                    JI(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    sr(), iI(ZI(II, "network-request-failed"))
                  },
                  timeout: fr.get()
                })
              }
              if (null === (rI = null === (pI = Np().gapi) || void 0 === pI ? void 0 : pI.iframes) || void 0 === rI ? void 0 : rI.Iframe) JI(gapi.iframes.getContext());
              else {
                if (!(null === (mI = Np().gapi) || void 0 === mI ? void 0 : mI.load)) {
                  const JI = CJ("iframefcb");
                  return Np()[JI] = () => {
                    gapi.load ? EI() : iI(ZI(II, "network-request-failed"))
                  }, nJ(`https://apis.google.com/js/api.js?onload=${JI}`).catch((II => iI(II)))
                }
                EI()
              }
            })).catch((II => {
              throw tr = null, II
            }))
          }(II), tr
        }
        const Tr = new bI(5e3, 15e3),
          dr = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          ar = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function Or(II) {
          const JI = II.config;
          nI(JI.authDomain, II, "auth-domain-config-required");
          const iI = JI.emulator ? WI(JI, "emulator/auth/iframe") : `https://${II.config.authDomain}/__/auth/iframe`,
            mI = {
              apiKey: JI.apiKey,
              appName: II.name,
              v: rI.g
            },
            EI = ar.get(II.config.apiHost);
          EI && (mI.eid = EI);
          const gI = II._getFrameworks();
          return gI.length && (mI.fw = gI.join(",")), `${iI}?${(0,pI.gb)(mI).slice(1)}`
        }
        const Yr = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class Rr {
          constructor(II) {
            this.window = II, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (II) {}
          }
        }

        function Qr(II, JI, iI) {
          let rI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            mI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const EI = Math.max((window.screen.availHeight - mI) / 2, 0).toString(),
            gI = Math.max((window.screen.availWidth - rI) / 2, 0).toString();
          let wI = "";
          const MI = Object.assign(Object.assign({}, Yr), {
              width: rI.toString(),
              height: mI.toString(),
              top: EI,
              left: gI
            }),
            uI = (0, pI.P)().toLowerCase();
          iI && (wI = eJ(uI) ? "_blank" : iI), xJ(uI) && (JI = JI || "http://localhost", MI.scrollbars = "yes");
          const xI = Object.entries(MI).reduce(((II, JI) => {
            let [iI, pI] = JI;
            return `${II}${iI}=${pI},`
          }), "");
          if (function() {
              var II;
              return HJ(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, pI.P)()) && !!(null === (II = window.navigator) || void 0 === II ? void 0 : II.standalone)
            }(uI) && "_self" !== wI) return function(II, JI) {
            const iI = document.createElement("a");
            iI.href = II, iI.target = JI;
            const pI = document.createEvent("MouseEvent");
            pI.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), iI.dispatchEvent(pI)
          }(JI || "", wI), new Rr(null);
          const kI = window.open(JI || "", wI, xI);
          nI(kI, II, "popup-blocked");
          try {
            kI.focus()
          } catch (eI) {}
          return new Rr(kI)
        }
        const Ur = "__/auth/handler",
          lr = "emulator/auth/handler",
          vr = encodeURIComponent("fac");
        async function zr(II, JI, iI, mI, EI, gI) {
            nI(II.config.authDomain, II, "auth-domain-config-required"), nI(II.config.apiKey, II, "invalid-api-key");
            const wI = {
              apiKey: II.config.apiKey,
              appName: II.name,
              authType: iI,
              redirectUrl: mI,
              v: rI.g,
              eventId: EI
            };
            if (JI instanceof Ii) {
              JI.setDefaultLanguage(II.languageCode), wI.providerId = JI.providerId || "", (0, pI.U)(JI.getCustomParameters()) || (wI.customParameters = JSON.stringify(JI.getCustomParameters()));
              for (const [II, JI] of Object.entries(gI || {})) wI[II] = JI
            }
            if (JI instanceof Ji) {
              const II = JI.getScopes().filter((II => "" !== II));
              II.length > 0 && (wI.scopes = II.join(","))
            }
            II.tenantId && (wI.tid = II.tenantId);
            const MI = wI;
            for (const pI of Object.keys(MI)) void 0 === MI[pI] && delete MI[pI];
            const uI = await II._getAppCheckToken(),
              xI = uI ? `#${vr}=${encodeURIComponent(uI)}` : "";
            return `${function(II){let{config:JI}=II;if(!JI.emulator)return`
            https: //${JI.authDomain}/${Ur}`;return WI(JI,lr)}(II)}?${(0,pI.gb)(MI).slice(1)}${xI}`}const Br="webStorageSupport";const Im=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=cp,this._completeRedirectFn=Fr,this._overrideRedirectResult=hr}async _openPopup(II,JI,iI,pI){var rI;FI(null===(rI=this.eventManagers[II._key()])||void 0===rI?void 0:rI.manager,"_initialize() not called before _openPopup()");return Qr(II,await zr(II,JI,iI,NI(),pI),Cp())}async _openRedirect(II,JI,iI,pI){await this._originValidation(II);return function(II){Np().location.href=II}(await zr(II,JI,iI,NI(),pI)),new Promise((()=>{}))}_initialize(II){const JI=II._key();if(this.eventManagers[JI]){const{manager:II,promise:iI}=this.eventManagers[JI];return II?Promise.resolve(II):(FI(iI,"If manager is not set, promise should be"),iI)}const iI=this.initAndGetManager(II);return this.eventManagers[JI]={promise:iI},iI.catch((()=>{delete this.eventManagers[JI]})),iI}async initAndGetManager(II){const JI=await async function(II){const JI=await Sr(II),iI=Np().gapi;return nI(iI,II,"internal-error"),JI.open({where:document.body,url:Or(II),messageHandlersFilter:iI.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:dr,dontclear:!0},(JI=>new Promise((async(iI,pI)=>{await JI.restyle({setHideOnLeave:!1});const rI=ZI(II,"network-request-failed"),mI=Np().setTimeout((()=>{pI(rI)}),Tr.get());function EI(){Np().clearTimeout(mI),iI(JI)}JI.ping(EI).then(EI,(()=>{pI(rI)}))}))))}(II),iI=new Ar(II);return JI.register("authEvent",(JI=>{nI(null===JI||void 0===JI?void 0:JI.authEvent,II,"invalid-auth-event");return{status:iI.onEvent(JI.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[II._key()]={manager:iI},this.iframes[II._key()]=JI,iI}_isIframeWebStorageSupported(II,JI){this.iframes[II._key()].send(Br,{type:Br},(iI=>{var pI;const rI=null===(pI=null===iI||void 0===iI?void 0:iI[0])||void 0===pI?void 0:pI[Br];void 0!==rI&&JI(!!rI),hI(II,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(II){const JI=II._key();return this.originValidationPromises[JI]||(this.originValidationPromises[JI]=jr(II)),this.originValidationPromises[JI]}get _shouldInitProactively(){return qJ()||kJ()||HJ()}};class Jm{constructor(II){this.factorId=II}_process(II,JI,iI){switch(JI.type){case"enroll":return this._finalizeEnroll(II,JI.credential,iI);case"signin":return this._finalizeSignIn(II,JI.credential);default:return CI("unexpected MultiFactorSessionType")}}}class im extends Jm{constructor(II){super("phone"),this.credential=II}static _fromCredential(II){return new im(II)}_finalizeEnroll(II,JI,iI){return function(II,JI){return sI(II,"POST","/v2/accounts/mfaEnrollment:finalize",fI(II,JI))}(II,{idToken:JI,displayName:iI,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(II,JI){return function(II,JI){return sI(II,"POST","/v2/accounts/mfaSignIn:finalize",fI(II,JI))}(II,{mfaPendingCredential:JI,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class pm{constructor(){}static assertion(II){return im._fromCredential(II)}}pm.FACTOR_ID="phone";class rm{static assertionForEnrollment(II,JI){return mm._fromSecret(II,JI)}static assertionForSignIn(II,JI){return mm._fromEnrollmentId(II,JI)}static async generateSecret(II){const JI=II;nI("undefined"!==typeof JI.auth,"internal-error");const iI=await(pI=JI.auth,rI={idToken:JI.credential,totpEnrollmentInfo:{}},sI(pI,"POST","/v2/accounts/mfaEnrollment:start",fI(pI,rI)));var pI,rI;return Em._fromStartTotpMfaEnrollmentResponse(iI,JI.auth)}}rm.FACTOR_ID="totp";class mm extends Jm{constructor(II,JI,iI){super("totp"),this.otp=II,this.enrollmentId=JI,this.secret=iI}static _fromSecret(II,JI){return new mm(JI,void 0,II)}static _fromEnrollmentId(II,JI){return new mm(JI,II)}async _finalizeEnroll(II,JI,iI){return nI("undefined"!==typeof this.secret,II,"argument-error"),function(II,JI){return sI(II,"POST","/v2/accounts/mfaEnrollment:finalize",fI(II,JI))}(II,{idToken:JI,displayName:iI,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(II,JI){nI(void 0!==this.enrollmentId&&void 0!==this.otp,II,"argument-error");const iI={verificationCode:this.otp};return function(II,JI){return sI(II,"POST","/v2/accounts/mfaSignIn:finalize",fI(II,JI))}(II,{mfaPendingCredential:JI,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:iI})}}class Em{constructor(II,JI,iI,pI,rI,mI,EI){this.sessionInfo=mI,this.auth=EI,this.secretKey=II,this.hashingAlgorithm=JI,this.codeLength=iI,this.codeIntervalSeconds=pI,this.enrollmentCompletionDeadline=rI}static _fromStartTotpMfaEnrollmentResponse(II,JI){return new Em(II.totpSessionInfo.sharedSecretKey,II.totpSessionInfo.hashingAlgorithm,II.totpSessionInfo.verificationCodeLength,II.totpSessionInfo.periodSec,new Date(II.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),II.totpSessionInfo.sessionInfo,JI)}_makeTotpVerificationInfo(II){return{sessionInfo:this.sessionInfo,verificationCode:II}}generateQrCodeUrl(II,JI){var iI;let pI=!1;return(gm(II)||gm(JI))&&(pI=!0),pI&&(gm(II)&&(II=(null===(iI=this.auth.currentUser)||void 0===iI?void 0:iI.email)||"unknownuser"),gm(JI)&&(JI=this.auth.name)),`otpauth://totp/${JI}:${II}?secret=${this.secretKey}&issuer=${JI}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function gm(II){return"undefined"===typeof II||0===(null===II||void 0===II?void 0:II.length)}var wm="@firebase/auth",Mm="0.23.2";class um{constructor(II){this.auth=II,this.internalListeners=new Map}getUid(){var II;return this.assertAuthConfigured(),(null===(II=this.auth.currentUser)||void 0===II?void 0:II.uid)||null}async getToken(II){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(II)}}addAuthTokenListener(II){if(this.assertAuthConfigured(),this.internalListeners.has(II))return;const JI=this.auth.onIdTokenChanged((JI=>{II((null===JI||void 0===JI?void 0:JI.stsTokenManager.accessToken)||null)}));this.internalListeners.set(II,JI),this.updateProactiveRefresh()}removeAuthTokenListener(II){this.assertAuthConfigured();const JI=this.internalListeners.get(II);JI&&(this.internalListeners.delete(II),JI(),this.updateProactiveRefresh())}assertAuthConfigured(){nI(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const xm=(0,pI.N)("authIdTokenMaxAge")||300;let km=null;const em=II=>async JI=>{const iI=JI&&await JI.getIdTokenResult(),pI=iI&&((new Date).getTime()-Date.parse(iI.issuedAtTime))/1e3;if(pI&&pI>xm)return;const rI=null===iI||void 0===iI?void 0:iI.token;km!==rI&&(km=rI,await fetch(II,{method:rI?"POST":"DELETE",headers:rI?{Authorization:`Bearer ${rI}`}:{}}))};function Pm(){let II=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,rI.J)();const JI=(0,rI.w)(II,"auth");if(JI.isInitialized())return JI.getImmediate();const iI=GJ(II,{popupRedirectResolver:Im,persistence:[Sp,Kp,cp]}),mI=(0,pI.N)("authTokenSyncURL");if(mI){const II=em(mI);Ep(iI,II,(()=>II(iI.currentUser))),mp(iI,(JI=>II(JI)))}const EI=(0,pI.L)("auth");return EI&&jJ(iI,`http://${EI}`),iI}var Dm;Dm="Browser",(0,rI.z)(new gI.f("auth",((II,JI)=>{let{options:iI}=JI;const pI=II.getProvider("app").getImmediate(),rI=II.getProvider("heartbeat"),mI=II.getProvider("app-check-internal"),{apiKey:EI,authDomain:gI}=pI.options;nI(EI&&!EI.includes(":"),"invalid-api-key",{appName:pI.name});const wI={apiKey:EI,authDomain:gI,clientPlatform:Dm,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:hJ(Dm)},MI=new VJ(pI,rI,mI,wI);return function(II,JI){const iI=(null===JI||void 0===JI?void 0:JI.persistence)||[],pI=(Array.isArray(iI)?iI:[iI]).map(mJ);(null===JI||void 0===JI?void 0:JI.errorMap)&&II._updateErrorMap(JI.errorMap),II._initializeWithPersistence(pI,null===JI||void 0===JI?void 0:JI.popupRedirectResolver)}(MI,iI),MI}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((II,JI,iI)=>{II.getProvider("auth-internal").initialize()}))),(0,rI.z)(new gI.f("auth-internal",(II=>(II=>new um(II))(bJ(II.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,rI.O)(wm,Mm,function(II){switch(II){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(Dm)),(0,rI.O)(wm,Mm,"esm2017")}};Object.freeze(modules);for(const II in modules)Object.freeze(modules[II]);