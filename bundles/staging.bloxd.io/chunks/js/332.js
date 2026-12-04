/*! For license information please see tjvbl.332.ef46b5b1.chunk.js.LICENSE.txt */
export const id = 332;
export const ids = [332];
export const modules = {
    43997: (FF, cF, IF) => {
        IF.r(cF), IF.d(cF, {
          ActionCodeOperation: () => kF,
          ActionCodeURL: () => gc,
          AuthCredential: () => lc,
          AuthErrorCodes: () => JF,
          EmailAuthCredential: () => Zc,
          EmailAuthProvider: () => vc,
          FacebookAuthProvider: () => KI,
          FactorId: () => bF,
          GithubAuthProvider: () => AI,
          GoogleAuthProvider: () => sI,
          OAuthCredential: () => Nc,
          OAuthProvider: () => II,
          OperationType: () => GF,
          PhoneAuthCredential: () => Ec,
          PhoneAuthProvider: () => cs,
          PhoneMultiFactorGenerator: () => IA,
          ProviderId: () => oF,
          RecaptchaVerifier: () => NK,
          SAMLAuthProvider: () => iI,
          SignInMethod: () => rF,
          TotpMultiFactorGenerator: () => KA,
          TotpSecret: () => AA,
          TwitterAuthProvider: () => bI,
          applyActionCode: () => qI,
          beforeAuthStateChanged: () => sK,
          browserLocalPersistence: () => VK,
          browserPopupRedirectResolver: () => vs,
          browserSessionPersistence: () => RK,
          checkActionCode: () => PI,
          confirmPasswordReset: () => aI,
          connectAuthEmulator: () => dc,
          createUserWithEmailAndPassword: () => dI,
          debugErrorMap: () => YF,
          deleteUser: () => oK,
          fetchSignInMethodsForEmail: () => OI,
          getAdditionalUserInfo: () => FK,
          getAuth: () => QA,
          getIdToken: () => ZF,
          getIdTokenResult: () => jF,
          getMultiFactorResolver: () => kK,
          getRedirectResult: () => Ms,
          inMemoryPersistence: () => ic,
          indexedDBLocalPersistence: () => yK,
          initializeAuth: () => Tc,
          initializeRecaptchaConfig: () => IK,
          isSignInWithEmailLink: () => lI,
          linkWithCredential: () => pI,
          linkWithPhoneNumber: () => gK,
          linkWithPopup: () => Gs,
          linkWithRedirect: () => fs,
          multiFactor: () => zK,
          onAuthStateChanged: () => AK,
          onIdTokenChanged: () => KK,
          parseActionCodeURL: () => Wc,
          prodErrorMap: () => zF,
          reauthenticateWithCredential: () => fI,
          reauthenticateWithPhoneNumber: () => WK,
          reauthenticateWithPopup: () => rs,
          reauthenticateWithRedirect: () => ps,
          reload: () => Fc,
          sendEmailVerification: () => UI,
          sendPasswordResetEmail: () => xI,
          sendSignInLinkToEmail: () => yI,
          setPersistence: () => cK,
          signInAnonymously: () => kI,
          signInWithCredential: () => RI,
          signInWithCustomToken: () => MI,
          signInWithEmailAndPassword: () => XI,
          signInWithEmailLink: () => HI,
          signInWithPhoneNumber: () => EK,
          signInWithPopup: () => os,
          signInWithRedirect: () => Rs,
          signOut: () => bK,
          unlink: () => BI,
          updateCurrentUser: () => iK,
          updateEmail: () => nI,
          updatePassword: () => ZI,
          updatePhoneNumber: () => Fs,
          updateProfile: () => mI,
          useDeviceLanguage: () => uK,
          verifyBeforeUpdateEmail: () => hI,
          verifyPasswordResetCode: () => TI
        });
        var KF = IF(43977),
          sF = IF(43965);

        function AF(FF, cF) {
          var IF = {};
          for (var KF in FF) Object.prototype.hasOwnProperty.call(FF, KF) && cF.indexOf(KF) < 0 && (IF[KF] = FF[KF]);
          if (null != FF && "function" === typeof Object.getOwnPropertySymbols) {
            var sF = 0;
            for (KF = Object.getOwnPropertySymbols(FF); sF < KF.length; sF++) cF.indexOf(KF[sF]) < 0 && Object.prototype.propertyIsEnumerable.call(FF, KF[sF]) && (IF[KF[sF]] = FF[KF[sF]])
          }
          return IF
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var uF = IF(43985),
          iF = IF(43971);
        const bF = {
            PHONE: "phone",
            TOTP: "totp"
          },
          oF = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          rF = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          GF = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          kF = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function QF() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const YF = function() {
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
          zF = QF,
          BF = new KF.c("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          JF = {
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
          SF = new uF.g("@firebase/auth");

        function VF(FF) {
          if (SF.logLevel <= uF.c.ERROR) {
            for (var cF = arguments.length, IF = new Array(cF > 1 ? cF - 1 : 0), KF = 1; KF < cF; KF++) IF[KF - 1] = arguments[KF];
            SF.error(`Auth (${sF.f}): ${FF}`, ...IF)
          }
        }

        function tF(FF) {
          for (var cF = arguments.length, IF = new Array(cF > 1 ? cF - 1 : 0), KF = 1; KF < cF; KF++) IF[KF - 1] = arguments[KF];
          throw MF(FF, ...IF)
        }

        function RF(FF) {
          for (var cF = arguments.length, IF = new Array(cF > 1 ? cF - 1 : 0), KF = 1; KF < cF; KF++) IF[KF - 1] = arguments[KF];
          return MF(FF, ...IF)
        }

        function pF(FF, cF, IF) {
          const sF = Object.assign(Object.assign({}, zF()), {
            [cF]: IF
          });
          return new KF.c("auth", "Firebase", sF).create(cF, {
            appName: FF.name
          })
        }

        function fF(FF, cF, IF) {
          if (!(cF instanceof IF)) throw IF.name !== cF.constructor.name && tF(FF, "argument-error"), pF(FF, "argument-error", `Type of ${cF.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function MF(FF) {
          for (var cF = arguments.length, IF = new Array(cF > 1 ? cF - 1 : 0), KF = 1; KF < cF; KF++) IF[KF - 1] = arguments[KF];
          if ("string" !== typeof FF) {
            const cF = IF[0],
              KF = [...IF.slice(1)];
            return KF[0] && (KF[0].appName = FF.name), FF._errorFactory.create(cF, ...KF)
          }
          return BF.create(FF, ...IF)
        }

        function eF(FF, cF) {
          if (!FF) {
            for (var IF = arguments.length, KF = new Array(IF > 2 ? IF - 2 : 0), sF = 2; sF < IF; sF++) KF[sF - 2] = arguments[sF];
            throw MF(cF, ...KF)
          }
        }

        function DF(FF) {
          const cF = "INTERNAL ASSERTION FAILED: " + FF;
          throw VF(cF), new Error(cF)
        }

        function LF(FF, cF) {
          FF || DF(cF)
        }

        function CF() {
          var FF;
          return "undefined" !== typeof self && (null === (FF = self.location) || void 0 === FF ? void 0 : FF.href) || ""
        }

        function xF() {
          return "http:" === aF() || "https:" === aF()
        }

        function aF() {
          var FF;
          return "undefined" !== typeof self && (null === (FF = self.location) || void 0 === FF ? void 0 : FF.protocol) || null
        }
        class qF {
          constructor(FF, cF) {
            this.shortDelay = FF, this.longDelay = cF, LF(cF > FF, "Short delay should be less than long delay!"), this.isMobile = (0, KF.ab)() || (0, KF.bb)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (xF() || (0, KF.T)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function PF(FF, cF) {
          LF(FF.emulator, "Emulator should always be set here");
          const {
            url: IF
          } = FF.emulator;
          return cF ? `${IF}${cF.startsWith("/")?cF.slice(1):cF}` : IF
        }
        class TF {
          static initialize(FF, cF, IF) {
            this.fetchImpl = FF, cF && (this.headersImpl = cF), IF && (this.responseImpl = IF)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void DF("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void DF("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void DF("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const dF = {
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
          XF = new qF(3e4, 6e4);

        function yF(FF, cF) {
          return FF.tenantId && !cF.tenantId ? Object.assign(Object.assign({}, cF), {
            tenantId: FF.tenantId
          }) : cF
        }
        async function lF(FF, cF, IF, sF) {
          return HF(FF, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let AF = {},
              uF = {};
            sF && ("GET" === cF ? uF = sF : AF = {
              body: JSON.stringify(sF)
            });
            const iF = (0, KF.hb)(Object.assign({
                key: FF.config.apiKey
              }, uF)).slice(1),
              bF = await FF._getAdditionalHeaders();
            return bF["Content-Type"] = "application/json", FF.languageCode && (bF["X-Firebase-Locale"] = FF.languageCode), TF.fetch()(UF(FF, FF.config.apiHost, IF, iF), Object.assign({
              method: cF,
              headers: bF,
              referrerPolicy: "no-referrer"
            }, AF))
          }))
        }
        async function HF(FF, cF, IF) {
          FF._canInitEmulator = !1;
          const sF = Object.assign(Object.assign({}, dF), cF);
          try {
            const cF = new hF(FF),
              KF = await Promise.race([IF(), cF.promise]);
            cF.clearNetworkTimeout();
            const AF = await KF.json();
            if ("needConfirmation" in AF) throw mF(FF, "account-exists-with-different-credential", AF);
            if (KF.ok && !("errorMessage" in AF)) return AF;
            {
              const cF = KF.ok ? AF.errorMessage : AF.error.message,
                [IF, uF] = cF.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === IF) throw mF(FF, "credential-already-in-use", AF);
              if ("EMAIL_EXISTS" === IF) throw mF(FF, "email-already-in-use", AF);
              if ("USER_DISABLED" === IF) throw mF(FF, "user-disabled", AF);
              const iF = sF[IF] || IF.toLowerCase().replace(/[_\s]+/g, "-");
              if (uF) throw pF(FF, iF, uF);
              tF(FF, iF)
            }
          } catch (AF) {
            if (AF instanceof KF.f) throw AF;
            tF(FF, "network-request-failed", {
              message: String(AF)
            })
          }
        }
        async function OF(FF, cF, IF, KF) {
          let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const AF = await lF(FF, cF, IF, KF, sF);
          return "mfaPendingCredential" in AF && tF(FF, "multi-factor-auth-required", {
            _serverResponse: AF
          }), AF
        }

        function UF(FF, cF, IF, KF) {
          const sF = `${cF}${IF}?${KF}`;
          return FF.config.emulator ? PF(FF.config, sF) : `${FF.config.apiScheme}://${sF}`
        }
        class hF {
          constructor(FF) {
            this.auth = FF, this.timer = null, this.promise = new Promise(((FF, cF) => {
              this.timer = setTimeout((() => cF(RF(this.auth, "network-request-failed"))), XF.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function mF(FF, cF, IF) {
          const KF = {
            appName: FF.name
          };
          IF.email && (KF.email = IF.email), IF.phoneNumber && (KF.phoneNumber = IF.phoneNumber);
          const sF = RF(FF, cF, KF);
          return sF.customData._tokenResponse = IF, sF
        }

        function nF(FF) {
          if (FF) try {
            const cF = new Date(Number(FF));
            if (!isNaN(cF.getTime())) return cF.toUTCString()
          } catch (cF) {}
        }

        function ZF(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, KF.O)(FF).getIdToken(cF)
        }
        async function jF(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const IF = (0, KF.O)(FF),
            sF = await IF.getIdToken(cF),
            AF = wF(sF);
          eF(AF && AF.exp && AF.auth_time && AF.iat, IF.auth, "internal-error");
          const uF = "object" === typeof AF.firebase ? AF.firebase : void 0,
            iF = null === uF || void 0 === uF ? void 0 : uF.sign_in_provider;
          return {
            claims: AF,
            token: sF,
            authTime: nF(NF(AF.auth_time)),
            issuedAtTime: nF(NF(AF.iat)),
            expirationTime: nF(NF(AF.exp)),
            signInProvider: iF || null,
            signInSecondFactor: (null === uF || void 0 === uF ? void 0 : uF.sign_in_second_factor) || null
          }
        }

        function NF(FF) {
          return 1e3 * Number(FF)
        }

        function wF(FF) {
          const [cF, IF, sF] = FF.split(".");
          if (void 0 === cF || void 0 === IF || void 0 === sF) return VF("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const FF = (0, KF.l)(IF);
            return FF ? JSON.parse(FF) : (VF("Failed to decode base64 JWT payload"), null)
          } catch (AF) {
            return VF("Caught error parsing JWT payload as JSON", null === AF || void 0 === AF ? void 0 : AF.toString()), null
          }
        }
        async function EF(FF, cF) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return cF;
          try {
            return await cF
          } catch (IF) {
            throw IF instanceof KF.f && function(FF) {
              let {
                code: cF
              } = FF;
              return "auth/user-disabled" === cF || "auth/user-token-expired" === cF
            }(IF) && FF.auth.currentUser === FF && await FF.auth.signOut(), IF
          }
        }
        class gF {
          constructor(FF) {
            this.user = FF, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(FF) {
            var cF;
            if (FF) {
              const FF = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), FF
            } {
              this.errorBackoff = 3e4;
              const FF = (null !== (cF = this.user.stsTokenManager.expirationTime) && void 0 !== cF ? cF : 0) - Date.now() - 3e5;
              return Math.max(0, FF)
            }
          }
          schedule() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const cF = this.getInterval(FF);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), cF)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (FF) {
              return void("auth/network-request-failed" === (null === FF || void 0 === FF ? void 0 : FF.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class WF {
          constructor(FF, cF) {
            this.createdAt = FF, this.lastLoginAt = cF, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = nF(this.lastLoginAt), this.creationTime = nF(this.createdAt)
          }
          _copy(FF) {
            this.createdAt = FF.createdAt, this.lastLoginAt = FF.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function vF(FF) {
          var cF;
          const IF = FF.auth,
            KF = await FF.getIdToken(),
            sF = await EF(FF, async function(FF, cF) {
              return lF(FF, "POST", "/v1/accounts:lookup", cF)
            }(IF, {
              idToken: KF
            }));
          eF(null === sF || void 0 === sF ? void 0 : sF.users.length, IF, "internal-error");
          const uF = sF.users[0];
          FF._notifyReloadListener(uF);
          const iF = (null === (cF = uF.providerUserInfo) || void 0 === cF ? void 0 : cF.length) ? uF.providerUserInfo.map((FF => {
            var {
              providerId: cF
            } = FF, IF = AF(FF, ["providerId"]);
            return {
              providerId: cF,
              uid: IF.rawId || "",
              displayName: IF.displayName || null,
              email: IF.email || null,
              phoneNumber: IF.phoneNumber || null,
              photoURL: IF.photoUrl || null
            }
          })) : [];
          const bF = (oF = FF.providerData, rF = iF, [...oF.filter((FF => !rF.some((cF => cF.providerId === FF.providerId)))), ...rF]);
          var oF, rF;
          const GF = FF.isAnonymous,
            kF = !(FF.email && uF.passwordHash) && !(null === bF || void 0 === bF ? void 0 : bF.length),
            QF = !!GF && kF,
            YF = {
              uid: uF.localId,
              displayName: uF.displayName || null,
              photoURL: uF.photoUrl || null,
              email: uF.email || null,
              emailVerified: uF.emailVerified || !1,
              phoneNumber: uF.phoneNumber || null,
              tenantId: uF.tenantId || null,
              providerData: bF,
              metadata: new WF(uF.createdAt, uF.lastLoginAt),
              isAnonymous: QF
            };
          Object.assign(FF, YF)
        }
        async function Fc(FF) {
          const cF = (0, KF.O)(FF);
          await vF(cF), await cF.auth._persistUserIfCurrent(cF), cF.auth._notifyListenersIfCurrent(cF)
        }
        class cc {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(FF) {
            eF(FF.idToken, "internal-error"), eF("undefined" !== typeof FF.idToken, "internal-error"), eF("undefined" !== typeof FF.refreshToken, "internal-error");
            const cF = "expiresIn" in FF && "undefined" !== typeof FF.expiresIn ? Number(FF.expiresIn) : function(FF) {
              const cF = wF(FF);
              return eF(cF, "internal-error"), eF("undefined" !== typeof cF.exp, "internal-error"), eF("undefined" !== typeof cF.iat, "internal-error"), Number(cF.exp) - Number(cF.iat)
            }(FF.idToken);
            this.updateTokensAndExpiration(FF.idToken, FF.refreshToken, cF)
          }
          async getToken(FF) {
            let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return eF(!this.accessToken || this.refreshToken, FF, "user-token-expired"), cF || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(FF, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(FF, cF) {
            const {
              accessToken: IF,
              refreshToken: sF,
              expiresIn: AF
            } = await async function(FF, cF) {
              const IF = await HF(FF, {}, (async () => {
                const IF = (0, KF.hb)({
                    grant_type: "refresh_token",
                    refresh_token: cF
                  }).slice(1),
                  {
                    tokenApiHost: sF,
                    apiKey: AF
                  } = FF.config,
                  uF = UF(FF, sF, "/v1/token", `key=${AF}`),
                  iF = await FF._getAdditionalHeaders();
                return iF["Content-Type"] = "application/x-www-form-urlencoded", TF.fetch()(uF, {
                  method: "POST",
                  headers: iF,
                  body: IF
                })
              }));
              return {
                accessToken: IF.access_token,
                expiresIn: IF.expires_in,
                refreshToken: IF.refresh_token
              }
            }(FF, cF);
            this.updateTokensAndExpiration(IF, sF, Number(AF))
          }
          updateTokensAndExpiration(FF, cF, IF) {
            this.refreshToken = cF || null, this.accessToken = FF || null, this.expirationTime = Date.now() + 1e3 * IF
          }
          static fromJSON(FF, cF) {
            const {
              refreshToken: IF,
              accessToken: KF,
              expirationTime: sF
            } = cF, AF = new cc;
            return IF && (eF("string" === typeof IF, "internal-error", {
              appName: FF
            }), AF.refreshToken = IF), KF && (eF("string" === typeof KF, "internal-error", {
              appName: FF
            }), AF.accessToken = KF), sF && (eF("number" === typeof sF, "internal-error", {
              appName: FF
            }), AF.expirationTime = sF), AF
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(FF) {
            this.accessToken = FF.accessToken, this.refreshToken = FF.refreshToken, this.expirationTime = FF.expirationTime
          }
          _clone() {
            return Object.assign(new cc, this.toJSON())
          }
          _performRefresh() {
            return DF("not implemented")
          }
        }

        function Ic(FF, cF) {
          eF("string" === typeof FF || "undefined" === typeof FF, "internal-error", {
            appName: cF
          })
        }
        class Kc {
          constructor(FF) {
            var {
              uid: cF,
              auth: IF,
              stsTokenManager: KF
            } = FF, sF = AF(FF, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new gF(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = cF, this.auth = IF, this.stsTokenManager = KF, this.accessToken = KF.accessToken, this.displayName = sF.displayName || null, this.email = sF.email || null, this.emailVerified = sF.emailVerified || !1, this.phoneNumber = sF.phoneNumber || null, this.photoURL = sF.photoURL || null, this.isAnonymous = sF.isAnonymous || !1, this.tenantId = sF.tenantId || null, this.providerData = sF.providerData ? [...sF.providerData] : [], this.metadata = new WF(sF.createdAt || void 0, sF.lastLoginAt || void 0)
          }
          async getIdToken(FF) {
            const cF = await EF(this, this.stsTokenManager.getToken(this.auth, FF));
            return eF(cF, this.auth, "internal-error"), this.accessToken !== cF && (this.accessToken = cF, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), cF
          }
          getIdTokenResult(FF) {
            return jF(this, FF)
          }
          reload() {
            return Fc(this)
          }
          _assign(FF) {
            this !== FF && (eF(this.uid === FF.uid, this.auth, "internal-error"), this.displayName = FF.displayName, this.photoURL = FF.photoURL, this.email = FF.email, this.emailVerified = FF.emailVerified, this.phoneNumber = FF.phoneNumber, this.isAnonymous = FF.isAnonymous, this.tenantId = FF.tenantId, this.providerData = FF.providerData.map((FF => Object.assign({}, FF))), this.metadata._copy(FF.metadata), this.stsTokenManager._assign(FF.stsTokenManager))
          }
          _clone(FF) {
            const cF = new Kc(Object.assign(Object.assign({}, this), {
              auth: FF,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return cF.metadata._copy(this.metadata), cF
          }
          _onReload(FF) {
            eF(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = FF, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(FF) {
            this.reloadListener ? this.reloadListener(FF) : this.reloadUserInfo = FF
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(FF) {
            let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              IF = !1;
            FF.idToken && FF.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(FF), IF = !0), cF && await vF(this), await this.auth._persistUserIfCurrent(this), IF && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const FF = await this.getIdToken();
            return await EF(this, async function(FF, cF) {
              return lF(FF, "POST", "/v1/accounts:delete", cF)
            }(this.auth, {
              idToken: FF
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
              providerData: this.providerData.map((FF => Object.assign({}, FF))),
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
          static _fromJSON(FF, cF) {
            var IF, KF, sF, AF, uF, iF, bF, oF;
            const rF = null !== (IF = cF.displayName) && void 0 !== IF ? IF : void 0,
              GF = null !== (KF = cF.email) && void 0 !== KF ? KF : void 0,
              kF = null !== (sF = cF.phoneNumber) && void 0 !== sF ? sF : void 0,
              QF = null !== (AF = cF.photoURL) && void 0 !== AF ? AF : void 0,
              YF = null !== (uF = cF.tenantId) && void 0 !== uF ? uF : void 0,
              zF = null !== (iF = cF._redirectEventId) && void 0 !== iF ? iF : void 0,
              BF = null !== (bF = cF.createdAt) && void 0 !== bF ? bF : void 0,
              JF = null !== (oF = cF.lastLoginAt) && void 0 !== oF ? oF : void 0,
              {
                uid: SF,
                emailVerified: VF,
                isAnonymous: tF,
                providerData: RF,
                stsTokenManager: pF
              } = cF;
            eF(SF && pF, FF, "internal-error");
            const fF = cc.fromJSON(this.name, pF);
            eF("string" === typeof SF, FF, "internal-error"), Ic(rF, FF.name), Ic(GF, FF.name), eF("boolean" === typeof VF, FF, "internal-error"), eF("boolean" === typeof tF, FF, "internal-error"), Ic(kF, FF.name), Ic(QF, FF.name), Ic(YF, FF.name), Ic(zF, FF.name), Ic(BF, FF.name), Ic(JF, FF.name);
            const MF = new Kc({
              uid: SF,
              auth: FF,
              email: GF,
              emailVerified: VF,
              displayName: rF,
              isAnonymous: tF,
              photoURL: QF,
              phoneNumber: kF,
              tenantId: YF,
              stsTokenManager: fF,
              createdAt: BF,
              lastLoginAt: JF
            });
            return RF && Array.isArray(RF) && (MF.providerData = RF.map((FF => Object.assign({}, FF)))), zF && (MF._redirectEventId = zF), MF
          }
          static async _fromIdTokenResponse(FF, cF) {
            let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const KF = new cc;
            KF.updateFromServerResponse(cF);
            const sF = new Kc({
              uid: cF.localId,
              auth: FF,
              stsTokenManager: KF,
              isAnonymous: IF
            });
            return await vF(sF), sF
          }
        }
        const sc = new Map;

        function Ac(FF) {
          LF(FF instanceof Function, "Expected a class definition");
          let cF = sc.get(FF);
          return cF ? (LF(cF instanceof FF, "Instance stored in cache mismatched with class"), cF) : (cF = new FF, sc.set(FF, cF), cF)
        }
        class uc {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(FF, cF) {
            this.storage[FF] = cF
          }
          async _get(FF) {
            const cF = this.storage[FF];
            return void 0 === cF ? null : cF
          }
          async _remove(FF) {
            delete this.storage[FF]
          }
          _addListener(FF, cF) {}
          _removeListener(FF, cF) {}
        }
        uc.type = "NONE";
        const ic = uc;

        function bc(FF, cF, IF) {
          return `firebase:${FF}:${cF}:${IF}`
        }
        class oc {
          constructor(FF, cF, IF) {
            this.persistence = FF, this.auth = cF, this.userKey = IF;
            const {
              config: KF,
              name: sF
            } = this.auth;
            this.fullUserKey = bc(this.userKey, KF.apiKey, sF), this.fullPersistenceKey = bc("persistence", KF.apiKey, sF), this.boundEventHandler = cF._onStorageEvent.bind(cF), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(FF) {
            return this.persistence._set(this.fullUserKey, FF.toJSON())
          }
          async getCurrentUser() {
            const FF = await this.persistence._get(this.fullUserKey);
            return FF ? Kc._fromJSON(this.auth, FF) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(FF) {
            if (this.persistence === FF) return;
            const cF = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = FF, cF ? this.setCurrentUser(cF) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(FF, cF) {
            let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!cF.length) return new oc(Ac(ic), FF, IF);
            const KF = (await Promise.all(cF.map((async FF => {
              if (await FF._isAvailable()) return FF
            })))).filter((FF => FF));
            let sF = KF[0] || Ac(ic);
            const AF = bc(IF, FF.config.apiKey, FF.name);
            let uF = null;
            for (const oF of cF) try {
              const cF = await oF._get(AF);
              if (cF) {
                const IF = Kc._fromJSON(FF, cF);
                oF !== sF && (uF = IF), sF = oF;
                break
              }
            } catch (bF) {}
            const iF = KF.filter((FF => FF._shouldAllowMigration));
            return sF._shouldAllowMigration && iF.length ? (sF = iF[0], uF && await sF._set(AF, uF.toJSON()), await Promise.all(cF.map((async FF => {
              if (FF !== sF) try {
                await FF._remove(AF)
              } catch (bF) {}
            }))), new oc(sF, FF, IF)) : new oc(sF, FF, IF)
          }
        }

        function rc(FF) {
          const cF = FF.toLowerCase();
          if (cF.includes("opera/") || cF.includes("opr/") || cF.includes("opios/")) return "Opera";
          if (Yc(cF)) return "IEMobile";
          if (cF.includes("msie") || cF.includes("trident/")) return "IE";
          if (cF.includes("edge/")) return "Edge";
          if (Gc(cF)) return "Firefox";
          if (cF.includes("silk/")) return "Silk";
          if (Bc(cF)) return "Blackberry";
          if (Jc(cF)) return "Webos";
          if (kc(cF)) return "Safari";
          if ((cF.includes("chrome/") || Qc(cF)) && !cF.includes("edge/")) return "Chrome";
          if (zc(cF)) return "Android";
          {
            const cF = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              IF = FF.match(cF);
            if (2 === (null === IF || void 0 === IF ? void 0 : IF.length)) return IF[1]
          }
          return "Other"
        }

        function Gc() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, KF.R)();
          return /firefox\//i.test(FF)
        }

        function kc() {
          const FF = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, KF.R)()).toLowerCase();
          return FF.includes("safari/") && !FF.includes("chrome/") && !FF.includes("crios/") && !FF.includes("android")
        }

        function Qc() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, KF.R)();
          return /crios\//i.test(FF)
        }

        function Yc() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, KF.R)();
          return /iemobile/i.test(FF)
        }

        function zc() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, KF.R)();
          return /android/i.test(FF)
        }

        function Bc() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, KF.R)();
          return /blackberry/i.test(FF)
        }

        function Jc() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, KF.R)();
          return /webos/i.test(FF)
        }

        function Sc() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, KF.R)();
          return /iphone|ipad|ipod/i.test(FF) || /macintosh/i.test(FF) && /mobile/i.test(FF)
        }

        function Vc() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, KF.R)();
          return Sc(FF) || zc(FF) || Jc(FF) || Bc(FF) || /windows phone/i.test(FF) || Yc(FF)
        }

        function tc(FF) {
          let cF, IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (FF) {
            case "Browser":
              cF = rc((0, KF.R)());
              break;
            case "Worker":
              cF = `${rc((0,KF.R)())}-${FF}`;
              break;
            default:
              cF = FF
          }
          const AF = IF.length ? IF.join(",") : "FirebaseCore-web";
          return `${cF}/JsCore/${sF.f}/${AF}`
        }
        async function Rc(FF, cF) {
          return lF(FF, "GET", "/v2/recaptchaConfig", yF(FF, cF))
        }

        function pc(FF) {
          return void 0 !== FF && void 0 !== FF.getResponse
        }

        function fc(FF) {
          return void 0 !== FF && void 0 !== FF.enterprise
        }
        class Mc {
          constructor(FF) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === FF.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = FF.recaptchaKey.split("/")[3], this.emailPasswordEnabled = FF.recaptchaEnforcementState.some((FF => "EMAIL_PASSWORD_PROVIDER" === FF.provider && "OFF" !== FF.enforcementState))
          }
        }

        function ec(FF) {
          return new Promise(((cF, IF) => {
            const KF = document.createElement("script");
            KF.setAttribute("src", FF), KF.onload = cF, KF.onerror = FF => {
                const cF = RF("internal-error");
                cF.customData = FF, IF(cF)
              }, KF.type = "text/javascript", KF.charset = "UTF-8",
              function() {
                var FF, cF;
                return null !== (cF = null === (FF = document.getElementsByTagName("head")) || void 0 === FF ? void 0 : FF[0]) && void 0 !== cF ? cF : document
              }().appendChild(KF)
          }))
        }

        function Dc(FF) {
          return `__${FF}${Math.floor(1e6*Math.random())}`
        }
        class Lc {
          constructor(FF) {
            this.type = "recaptcha-enterprise", this.auth = qc(FF)
          }
          async verify() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function IF(cF, IF, KF) {
              const sF = window.grecaptcha;
              fc(sF) ? sF.enterprise.ready((() => {
                sF.enterprise.execute(cF, {
                  action: FF
                }).then((FF => {
                  IF(FF)
                })).catch((() => {
                  IF("NO_RECAPTCHA")
                }))
              })) : KF(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((FF, KF) => {
              (async function(FF) {
                if (!cF) {
                  if (null == FF.tenantId && null != FF._agentRecaptchaConfig) return FF._agentRecaptchaConfig.siteKey;
                  if (null != FF.tenantId && void 0 !== FF._tenantRecaptchaConfigs[FF.tenantId]) return FF._tenantRecaptchaConfigs[FF.tenantId].siteKey
                }
                return new Promise((async (cF, IF) => {
                  Rc(FF, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((KF => {
                    if (void 0 !== KF.recaptchaKey) {
                      const IF = new Mc(KF);
                      return null == FF.tenantId ? FF._agentRecaptchaConfig = IF : FF._tenantRecaptchaConfigs[FF.tenantId] = IF, cF(IF.siteKey)
                    }
                    IF(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((FF => {
                    IF(FF)
                  }))
                }))
              })(this.auth).then((sF => {
                if (!cF && fc(window.grecaptcha)) IF(sF, FF, KF);
                else {
                  if ("undefined" === typeof window) return void KF(new Error("RecaptchaVerifier is only supported in browser"));
                  ec("https://www.google.com/recaptcha/enterprise.js?render=" + sF).then((() => {
                    IF(sF, FF, KF)
                  })).catch((FF => {
                    KF(FF)
                  }))
                }
              })).catch((FF => {
                KF(FF)
              }))
            }))
          }
        }
        async function Cc(FF, cF, IF) {
          let KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const sF = new Lc(FF);
          let AF;
          try {
            AF = await sF.verify(IF)
          } catch (iF) {
            AF = await sF.verify(IF, !0)
          }
          const uF = Object.assign({}, cF);
          return KF ? Object.assign(uF, {
            captchaResp: AF
          }) : Object.assign(uF, {
            captchaResponse: AF
          }), Object.assign(uF, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(uF, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), uF
        }
        class xc {
          constructor(FF) {
            this.auth = FF, this.queue = []
          }
          pushCallback(FF, cF) {
            const IF = cF => new Promise(((IF, KF) => {
              try {
                IF(FF(cF))
              } catch (sF) {
                KF(sF)
              }
            }));
            IF.onAbort = cF, this.queue.push(IF);
            const KF = this.queue.length - 1;
            return () => {
              this.queue[KF] = () => Promise.resolve()
            }
          }
          async runMiddleware(FF) {
            if (this.auth.currentUser === FF) return;
            const cF = [];
            try {
              for (const IF of this.queue) await IF(FF), IF.onAbort && cF.push(IF.onAbort)
            } catch (IF) {
              cF.reverse();
              for (const FF of cF) try {
                FF()
              } catch (KF) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === IF || void 0 === IF ? void 0 : IF.message
              })
            }
          }
        }
        class ac {
          constructor(FF, cF, IF, KF) {
            this.app = FF, this.heartbeatServiceProvider = cF, this.appCheckServiceProvider = IF, this.config = KF, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new Pc(this), this.idTokenSubscription = new Pc(this), this.beforeStateQueue = new xc(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = BF, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = FF.name, this.clientVersion = KF.sdkClientVersion
          }
          _initializeWithPersistence(FF, cF) {
            return cF && (this._popupRedirectResolver = Ac(cF)), this._initializationPromise = this.queue((async () => {
              var IF, KF;
              if (!this._deleted && (this.persistenceManager = await oc.create(this, FF), !this._deleted)) {
                if (null === (IF = this._popupRedirectResolver) || void 0 === IF ? void 0 : IF._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (sF) {}
                await this.initializeCurrentUser(cF), this.lastNotifiedUid = (null === (KF = this.currentUser) || void 0 === KF ? void 0 : KF.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const FF = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || FF ? this.currentUser && FF && this.currentUser.uid === FF.uid ? (this._currentUser._assign(FF), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(FF, !0) : void 0
          }
          async initializeCurrentUser(FF) {
            var cF;
            const IF = await this.assertedPersistence.getCurrentUser();
            let KF = IF,
              sF = !1;
            if (FF && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const IF = null === (cF = this.redirectUser) || void 0 === cF ? void 0 : cF._redirectEventId,
                AF = null === KF || void 0 === KF ? void 0 : KF._redirectEventId,
                uF = await this.tryRedirectSignIn(FF);
              IF && IF !== AF || !(null === uF || void 0 === uF ? void 0 : uF.user) || (KF = uF.user, sF = !0)
            }
            if (!KF) return this.directlySetCurrentUser(null);
            if (!KF._redirectEventId) {
              if (sF) try {
                await this.beforeStateQueue.runMiddleware(KF)
              } catch (AF) {
                KF = IF, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(AF)))
              }
              return KF ? this.reloadAndSetCurrentUserOrClear(KF) : this.directlySetCurrentUser(null)
            }
            return eF(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === KF._redirectEventId ? this.directlySetCurrentUser(KF) : this.reloadAndSetCurrentUserOrClear(KF)
          }
          async tryRedirectSignIn(FF) {
            let cF = null;
            try {
              cF = await this._popupRedirectResolver._completeRedirectFn(this, FF, !0)
            } catch (IF) {
              await this._setRedirectUser(null)
            }
            return cF
          }
          async reloadAndSetCurrentUserOrClear(FF) {
            try {
              await vF(FF)
            } catch (cF) {
              if ("auth/network-request-failed" !== (null === cF || void 0 === cF ? void 0 : cF.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(FF)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const FF = navigator;
              return FF.languages && FF.languages[0] || FF.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(FF) {
            const cF = FF ? (0, KF.O)(FF) : null;
            return cF && eF(cF.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(cF && cF._clone(this))
          }
          async _updateCurrentUser(FF) {
            let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return FF && eF(this.tenantId === FF.tenantId, this, "tenant-id-mismatch"), cF || await this.beforeStateQueue.runMiddleware(FF), this.queue((async () => {
              await this.directlySetCurrentUser(FF), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(FF) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(Ac(FF))
            }))
          }
          async initializeRecaptchaConfig() {
            const FF = await Rc(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              cF = new Mc(FF);
            if (null == this.tenantId ? this._agentRecaptchaConfig = cF : this._tenantRecaptchaConfigs[this.tenantId] = cF, cF.emailPasswordEnabled) {
              new Lc(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(FF) {
            this._errorFactory = new KF.c("auth", "Firebase", FF())
          }
          onAuthStateChanged(FF, cF, IF) {
            return this.registerStateListener(this.authStateSubscription, FF, cF, IF)
          }
          beforeAuthStateChanged(FF, cF) {
            return this.beforeStateQueue.pushCallback(FF, cF)
          }
          onIdTokenChanged(FF, cF, IF) {
            return this.registerStateListener(this.idTokenSubscription, FF, cF, IF)
          }
          toJSON() {
            var FF;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (FF = this._currentUser) || void 0 === FF ? void 0 : FF.toJSON()
            }
          }
          async _setRedirectUser(FF, cF) {
            const IF = await this.getOrInitRedirectPersistenceManager(cF);
            return null === FF ? IF.removeCurrentUser() : IF.setCurrentUser(FF)
          }
          async getOrInitRedirectPersistenceManager(FF) {
            if (!this.redirectPersistenceManager) {
              const cF = FF && Ac(FF) || this._popupRedirectResolver;
              eF(cF, this, "argument-error"), this.redirectPersistenceManager = await oc.create(this, [Ac(cF._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(FF) {
            var cF, IF;
            return this._isInitialized && await this.queue((async () => {})), (null === (cF = this._currentUser) || void 0 === cF ? void 0 : cF._redirectEventId) === FF ? this._currentUser : (null === (IF = this.redirectUser) || void 0 === IF ? void 0 : IF._redirectEventId) === FF ? this.redirectUser : null
          }
          async _persistUserIfCurrent(FF) {
            if (FF === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(FF)))
          }
          _notifyListenersIfCurrent(FF) {
            FF === this.currentUser && this.notifyAuthListeners()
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
            var FF, cF;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const IF = null !== (cF = null === (FF = this.currentUser) || void 0 === FF ? void 0 : FF.uid) && void 0 !== cF ? cF : null;
            this.lastNotifiedUid !== IF && (this.lastNotifiedUid = IF, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(FF, cF, IF, KF) {
            if (this._deleted) return () => {};
            const sF = "function" === typeof cF ? cF : cF.next.bind(cF),
              AF = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return eF(AF, this, "internal-error"), AF.then((() => sF(this.currentUser))), "function" === typeof cF ? FF.addObserver(cF, IF, KF) : FF.addObserver(cF)
          }
          async directlySetCurrentUser(FF) {
            this.currentUser && this.currentUser !== FF && this._currentUser._stopProactiveRefresh(), FF && this.isProactiveRefreshEnabled && FF._startProactiveRefresh(), this.currentUser = FF, FF ? await this.assertedPersistence.setCurrentUser(FF) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(FF) {
            return this.operations = this.operations.then(FF, FF), this.operations
          }
          get assertedPersistence() {
            return eF(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(FF) {
            FF && !this.frameworks.includes(FF) && (this.frameworks.push(FF), this.frameworks.sort(), this.clientVersion = tc(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var FF;
            const cF = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (cF["X-Firebase-gmpid"] = this.app.options.appId);
            const IF = await (null === (FF = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === FF ? void 0 : FF.getHeartbeatsHeader());
            IF && (cF["X-Firebase-Client"] = IF);
            const KF = await this._getAppCheckToken();
            return KF && (cF["X-Firebase-AppCheck"] = KF), cF
          }
          async _getAppCheckToken() {
            var FF;
            const cF = await (null === (FF = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === FF ? void 0 : FF.getToken());
            return (null === cF || void 0 === cF ? void 0 : cF.error) && function(FF) {
              if (SF.logLevel <= uF.c.WARN) {
                for (var cF = arguments.length, IF = new Array(cF > 1 ? cF - 1 : 0), KF = 1; KF < cF; KF++) IF[KF - 1] = arguments[KF];
                SF.warn(`Auth (${sF.f}): ${FF}`, ...IF)
              }
            }(`Error while retrieving App Check token: ${cF.error}`), null === cF || void 0 === cF ? void 0 : cF.token
          }
        }

        function qc(FF) {
          return (0, KF.O)(FF)
        }
        class Pc {
          constructor(FF) {
            this.auth = FF, this.observer = null, this.addObserver = (0, KF.u)((FF => this.observer = FF))
          }
          get next() {
            return eF(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function Tc(FF, cF) {
          const IF = (0, sF.u)(FF, "auth");
          if (IF.isInitialized()) {
            const FF = IF.getImmediate(),
              sF = IF.getOptions();
            if ((0, KF.y)(sF, null !== cF && void 0 !== cF ? cF : {})) return FF;
            tF(FF, "already-initialized")
          }
          return IF.initialize({
            options: cF
          })
        }

        function dc(FF, cF, IF) {
          const KF = qc(FF);
          eF(KF._canInitEmulator, KF, "emulator-config-failed"), eF(/^https?:\/\//.test(cF), KF, "invalid-emulator-scheme");
          const sF = !!(null === IF || void 0 === IF ? void 0 : IF.disableWarnings),
            AF = Xc(cF),
            {
              host: uF,
              port: iF
            } = function(FF) {
              const cF = Xc(FF),
                IF = /(\/\/)?([^?#/]+)/.exec(FF.substr(cF.length));
              if (!IF) return {
                host: "",
                port: null
              };
              const KF = IF[2].split("@").pop() || "",
                sF = /^(\[[^\]]+\])(:|$)/.exec(KF);
              if (sF) {
                const FF = sF[1];
                return {
                  host: FF,
                  port: yc(KF.substr(FF.length + 1))
                }
              } {
                const [FF, cF] = KF.split(":");
                return {
                  host: FF,
                  port: yc(cF)
                }
              }
            }(cF),
            bF = null === iF ? "" : `:${iF}`;
          KF.config.emulator = {
            url: `${AF}//${uF}${bF}/`
          }, KF.settings.appVerificationDisabledForTesting = !0, KF.emulatorConfig = Object.freeze({
            host: uF,
            port: iF,
            protocol: AF.replace(":", ""),
            options: Object.freeze({
              disableWarnings: sF
            })
          }), sF || function() {
            function FF() {
              const FF = document.createElement("p"),
                cF = FF.style;
              FF.innerText = "Running in emulator mode. Do not use with production credentials.", cF.position = "fixed", cF.width = "100%", cF.backgroundColor = "#ffffff", cF.border = ".1em solid #000000", cF.color = "#b50000", cF.bottom = "0px", cF.left = "0px", cF.margin = "0px", cF.zIndex = "10000", cF.textAlign = "center", FF.classList.add("firebase-emulator-warning"), document.body.appendChild(FF)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", FF) : FF())
          }()
        }

        function Xc(FF) {
          const cF = FF.indexOf(":");
          return cF < 0 ? "" : FF.substr(0, cF + 1)
        }

        function yc(FF) {
          if (!FF) return null;
          const cF = Number(FF);
          return isNaN(cF) ? null : cF
        }
        class lc {
          constructor(FF, cF) {
            this.providerId = FF, this.signInMethod = cF
          }
          toJSON() {
            return DF("not implemented")
          }
          _getIdTokenResponse(FF) {
            return DF("not implemented")
          }
          _linkToIdToken(FF, cF) {
            return DF("not implemented")
          }
          _getReauthenticationResolver(FF) {
            return DF("not implemented")
          }
        }
        async function Hc(FF, cF) {
          return lF(FF, "POST", "/v1/accounts:resetPassword", yF(FF, cF))
        }
        async function Oc(FF, cF) {
          return lF(FF, "POST", "/v1/accounts:update", cF)
        }
        async function Uc(FF, cF) {
          return OF(FF, "POST", "/v1/accounts:signInWithPassword", yF(FF, cF))
        }
        async function hc(FF, cF) {
          return lF(FF, "POST", "/v1/accounts:sendOobCode", yF(FF, cF))
        }
        async function mc(FF, cF) {
          return hc(FF, cF)
        }
        async function nc(FF, cF) {
          return hc(FF, cF)
        }
        class Zc extends lc {
          constructor(FF, cF, IF) {
            let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", IF), this._email = FF, this._password = cF, this._tenantId = KF
          }
          static _fromEmailAndPassword(FF, cF) {
            return new Zc(FF, cF, "password")
          }
          static _fromEmailAndCode(FF, cF) {
            return new Zc(FF, cF, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(FF) {
            const cF = "string" === typeof FF ? JSON.parse(FF) : FF;
            if ((null === cF || void 0 === cF ? void 0 : cF.email) && (null === cF || void 0 === cF ? void 0 : cF.password)) {
              if ("password" === cF.signInMethod) return this._fromEmailAndPassword(cF.email, cF.password);
              if ("emailLink" === cF.signInMethod) return this._fromEmailAndCode(cF.email, cF.password, cF.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(FF) {
            var cF;
            switch (this.signInMethod) {
              case "password":
                const IF = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (cF = FF._getRecaptchaConfig()) || void 0 === cF ? void 0 : cF.emailPasswordEnabled) {
                  const cF = await Cc(FF, IF, "signInWithPassword");
                  return Uc(FF, cF)
                }
                return Uc(FF, IF).catch((async cF => {
                  if ("auth/missing-recaptcha-token" === cF.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const cF = await Cc(FF, IF, "signInWithPassword");
                    return Uc(FF, cF)
                  }
                  return Promise.reject(cF)
                }));
              case "emailLink":
                return async function(FF, cF) {
                  return OF(FF, "POST", "/v1/accounts:signInWithEmailLink", yF(FF, cF))
                }(FF, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                tF(FF, "internal-error")
            }
          }
          async _linkToIdToken(FF, cF) {
            switch (this.signInMethod) {
              case "password":
                return Oc(FF, {
                  idToken: cF,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(FF, cF) {
                  return OF(FF, "POST", "/v1/accounts:signInWithEmailLink", yF(FF, cF))
                }(FF, {
                  idToken: cF,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                tF(FF, "internal-error")
            }
          }
          _getReauthenticationResolver(FF) {
            return this._getIdTokenResponse(FF)
          }
        }
        async function jc(FF, cF) {
          return OF(FF, "POST", "/v1/accounts:signInWithIdp", yF(FF, cF))
        }
        class Nc extends lc {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(FF) {
            const cF = new Nc(FF.providerId, FF.signInMethod);
            return FF.idToken || FF.accessToken ? (FF.idToken && (cF.idToken = FF.idToken), FF.accessToken && (cF.accessToken = FF.accessToken), FF.nonce && !FF.pendingToken && (cF.nonce = FF.nonce), FF.pendingToken && (cF.pendingToken = FF.pendingToken)) : FF.oauthToken && FF.oauthTokenSecret ? (cF.accessToken = FF.oauthToken, cF.secret = FF.oauthTokenSecret) : tF("argument-error"), cF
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
          static fromJSON(FF) {
            const cF = "string" === typeof FF ? JSON.parse(FF) : FF,
              {
                providerId: IF,
                signInMethod: KF
              } = cF,
              sF = AF(cF, ["providerId", "signInMethod"]);
            if (!IF || !KF) return null;
            const uF = new Nc(IF, KF);
            return uF.idToken = sF.idToken || void 0, uF.accessToken = sF.accessToken || void 0, uF.secret = sF.secret, uF.nonce = sF.nonce, uF.pendingToken = sF.pendingToken || null, uF
          }
          _getIdTokenResponse(FF) {
            return jc(FF, this.buildRequest())
          }
          _linkToIdToken(FF, cF) {
            const IF = this.buildRequest();
            return IF.idToken = cF, jc(FF, IF)
          }
          _getReauthenticationResolver(FF) {
            const cF = this.buildRequest();
            return cF.autoCreate = !1, jc(FF, cF)
          }
          buildRequest() {
            const FF = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) FF.pendingToken = this.pendingToken;
            else {
              const cF = {};
              this.idToken && (cF.id_token = this.idToken), this.accessToken && (cF.access_token = this.accessToken), this.secret && (cF.oauth_token_secret = this.secret), cF.providerId = this.providerId, this.nonce && !this.pendingToken && (cF.nonce = this.nonce), FF.postBody = (0, KF.hb)(cF)
            }
            return FF
          }
        }
        const wc = {
          USER_NOT_FOUND: "user-not-found"
        };
        class Ec extends lc {
          constructor(FF) {
            super("phone", "phone"), this.params = FF
          }
          static _fromVerification(FF, cF) {
            return new Ec({
              verificationId: FF,
              verificationCode: cF
            })
          }
          static _fromTokenResponse(FF, cF) {
            return new Ec({
              phoneNumber: FF,
              temporaryProof: cF
            })
          }
          _getIdTokenResponse(FF) {
            return async function(FF, cF) {
              return OF(FF, "POST", "/v1/accounts:signInWithPhoneNumber", yF(FF, cF))
            }(FF, this._makeVerificationRequest())
          }
          _linkToIdToken(FF, cF) {
            return async function(FF, cF) {
              const IF = await OF(FF, "POST", "/v1/accounts:signInWithPhoneNumber", yF(FF, cF));
              if (IF.temporaryProof) throw mF(FF, "account-exists-with-different-credential", IF);
              return IF
            }(FF, Object.assign({
              idToken: cF
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(FF) {
            return async function(FF, cF) {
              return OF(FF, "POST", "/v1/accounts:signInWithPhoneNumber", yF(FF, Object.assign(Object.assign({}, cF), {
                operation: "REAUTH"
              })), wc)
            }(FF, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: FF,
              phoneNumber: cF,
              verificationId: IF,
              verificationCode: KF
            } = this.params;
            return FF && cF ? {
              temporaryProof: FF,
              phoneNumber: cF
            } : {
              sessionInfo: IF,
              code: KF
            }
          }
          toJSON() {
            const FF = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (FF.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (FF.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (FF.verificationCode = this.params.verificationCode), this.params.verificationId && (FF.verificationId = this.params.verificationId), FF
          }
          static fromJSON(FF) {
            "string" === typeof FF && (FF = JSON.parse(FF));
            const {
              verificationId: cF,
              verificationCode: IF,
              phoneNumber: KF,
              temporaryProof: sF
            } = FF;
            return IF || cF || KF || sF ? new Ec({
              verificationId: cF,
              verificationCode: IF,
              phoneNumber: KF,
              temporaryProof: sF
            }) : null
          }
        }
        class gc {
          constructor(FF) {
            var cF, IF, sF, AF, uF, iF;
            const bF = (0, KF.fb)((0, KF.C)(FF)),
              oF = null !== (cF = bF.apiKey) && void 0 !== cF ? cF : null,
              rF = null !== (IF = bF.oobCode) && void 0 !== IF ? IF : null,
              GF = function(FF) {
                switch (FF) {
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
              }(null !== (sF = bF.mode) && void 0 !== sF ? sF : null);
            eF(oF && rF && GF, "argument-error"), this.apiKey = oF, this.operation = GF, this.code = rF, this.continueUrl = null !== (AF = bF.continueUrl) && void 0 !== AF ? AF : null, this.languageCode = null !== (uF = bF.languageCode) && void 0 !== uF ? uF : null, this.tenantId = null !== (iF = bF.tenantId) && void 0 !== iF ? iF : null
          }
          static parseLink(FF) {
            const cF = function(FF) {
              const cF = (0, KF.fb)((0, KF.C)(FF)).link,
                IF = cF ? (0, KF.fb)((0, KF.C)(cF)).deep_link_id : null,
                sF = (0, KF.fb)((0, KF.C)(FF)).deep_link_id;
              return (sF ? (0, KF.fb)((0, KF.C)(sF)).link : null) || sF || IF || cF || FF
            }(FF);
            try {
              return new gc(cF)
            } catch (IF) {
              return null
            }
          }
        }

        function Wc(FF) {
          return gc.parseLink(FF)
        }
        class vc {
          constructor() {
            this.providerId = vc.PROVIDER_ID
          }
          static credential(FF, cF) {
            return Zc._fromEmailAndPassword(FF, cF)
          }
          static credentialWithLink(FF, cF) {
            const IF = gc.parseLink(cF);
            return eF(IF, "argument-error"), Zc._fromEmailAndCode(FF, IF.code, IF.tenantId)
          }
        }
        vc.PROVIDER_ID = "password", vc.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", vc.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class FI {
          constructor(FF) {
            this.providerId = FF, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(FF) {
            this.defaultLanguageCode = FF
          }
          setCustomParameters(FF) {
            return this.customParameters = FF, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class cI extends FI {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(FF) {
            return this.scopes.includes(FF) || this.scopes.push(FF), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class II extends cI {
          static credentialFromJSON(FF) {
            const cF = "string" === typeof FF ? JSON.parse(FF) : FF;
            return eF("providerId" in cF && "signInMethod" in cF, "argument-error"), Nc._fromParams(cF)
          }
          credential(FF) {
            return this._credential(Object.assign(Object.assign({}, FF), {
              nonce: FF.rawNonce
            }))
          }
          _credential(FF) {
            return eF(FF.idToken || FF.accessToken, "argument-error"), Nc._fromParams(Object.assign(Object.assign({}, FF), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(FF) {
            return II.oauthCredentialFromTaggedObject(FF)
          }
          static credentialFromError(FF) {
            return II.oauthCredentialFromTaggedObject(FF.customData || {})
          }
          static oauthCredentialFromTaggedObject(FF) {
            let {
              _tokenResponse: cF
            } = FF;
            if (!cF) return null;
            const {
              oauthIdToken: IF,
              oauthAccessToken: KF,
              oauthTokenSecret: sF,
              pendingToken: AF,
              nonce: uF,
              providerId: iF
            } = cF;
            if (!KF && !sF && !IF && !AF) return null;
            if (!iF) return null;
            try {
              return new II(iF)._credential({
                idToken: IF,
                accessToken: KF,
                nonce: uF,
                pendingToken: AF
              })
            } catch (bF) {
              return null
            }
          }
        }
        class KI extends cI {
          constructor() {
            super("facebook.com")
          }
          static credential(FF) {
            return Nc._fromParams({
              providerId: KI.PROVIDER_ID,
              signInMethod: KI.FACEBOOK_SIGN_IN_METHOD,
              accessToken: FF
            })
          }
          static credentialFromResult(FF) {
            return KI.credentialFromTaggedObject(FF)
          }
          static credentialFromError(FF) {
            return KI.credentialFromTaggedObject(FF.customData || {})
          }
          static credentialFromTaggedObject(FF) {
            let {
              _tokenResponse: cF
            } = FF;
            if (!cF || !("oauthAccessToken" in cF)) return null;
            if (!cF.oauthAccessToken) return null;
            try {
              return KI.credential(cF.oauthAccessToken)
            } catch (IF) {
              return null
            }
          }
        }
        KI.FACEBOOK_SIGN_IN_METHOD = "facebook.com", KI.PROVIDER_ID = "facebook.com";
        class sI extends cI {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(FF, cF) {
            return Nc._fromParams({
              providerId: sI.PROVIDER_ID,
              signInMethod: sI.GOOGLE_SIGN_IN_METHOD,
              idToken: FF,
              accessToken: cF
            })
          }
          static credentialFromResult(FF) {
            return sI.credentialFromTaggedObject(FF)
          }
          static credentialFromError(FF) {
            return sI.credentialFromTaggedObject(FF.customData || {})
          }
          static credentialFromTaggedObject(FF) {
            let {
              _tokenResponse: cF
            } = FF;
            if (!cF) return null;
            const {
              oauthIdToken: IF,
              oauthAccessToken: KF
            } = cF;
            if (!IF && !KF) return null;
            try {
              return sI.credential(IF, KF)
            } catch (sF) {
              return null
            }
          }
        }
        sI.GOOGLE_SIGN_IN_METHOD = "google.com", sI.PROVIDER_ID = "google.com";
        class AI extends cI {
          constructor() {
            super("github.com")
          }
          static credential(FF) {
            return Nc._fromParams({
              providerId: AI.PROVIDER_ID,
              signInMethod: AI.GITHUB_SIGN_IN_METHOD,
              accessToken: FF
            })
          }
          static credentialFromResult(FF) {
            return AI.credentialFromTaggedObject(FF)
          }
          static credentialFromError(FF) {
            return AI.credentialFromTaggedObject(FF.customData || {})
          }
          static credentialFromTaggedObject(FF) {
            let {
              _tokenResponse: cF
            } = FF;
            if (!cF || !("oauthAccessToken" in cF)) return null;
            if (!cF.oauthAccessToken) return null;
            try {
              return AI.credential(cF.oauthAccessToken)
            } catch (IF) {
              return null
            }
          }
        }
        AI.GITHUB_SIGN_IN_METHOD = "github.com", AI.PROVIDER_ID = "github.com";
        class uI extends lc {
          constructor(FF, cF) {
            super(FF, FF), this.pendingToken = cF
          }
          _getIdTokenResponse(FF) {
            return jc(FF, this.buildRequest())
          }
          _linkToIdToken(FF, cF) {
            const IF = this.buildRequest();
            return IF.idToken = cF, jc(FF, IF)
          }
          _getReauthenticationResolver(FF) {
            const cF = this.buildRequest();
            return cF.autoCreate = !1, jc(FF, cF)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(FF) {
            const cF = "string" === typeof FF ? JSON.parse(FF) : FF,
              {
                providerId: IF,
                signInMethod: KF,
                pendingToken: sF
              } = cF;
            return IF && KF && sF && IF === KF ? new uI(IF, sF) : null
          }
          static _create(FF, cF) {
            return new uI(FF, cF)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class iI extends FI {
          constructor(FF) {
            eF(FF.startsWith("saml."), "argument-error"), super(FF)
          }
          static credentialFromResult(FF) {
            return iI.samlCredentialFromTaggedObject(FF)
          }
          static credentialFromError(FF) {
            return iI.samlCredentialFromTaggedObject(FF.customData || {})
          }
          static credentialFromJSON(FF) {
            const cF = uI.fromJSON(FF);
            return eF(cF, "argument-error"), cF
          }
          static samlCredentialFromTaggedObject(FF) {
            let {
              _tokenResponse: cF
            } = FF;
            if (!cF) return null;
            const {
              pendingToken: IF,
              providerId: KF
            } = cF;
            if (!IF || !KF) return null;
            try {
              return uI._create(KF, IF)
            } catch (sF) {
              return null
            }
          }
        }
        class bI extends cI {
          constructor() {
            super("twitter.com")
          }
          static credential(FF, cF) {
            return Nc._fromParams({
              providerId: bI.PROVIDER_ID,
              signInMethod: bI.TWITTER_SIGN_IN_METHOD,
              oauthToken: FF,
              oauthTokenSecret: cF
            })
          }
          static credentialFromResult(FF) {
            return bI.credentialFromTaggedObject(FF)
          }
          static credentialFromError(FF) {
            return bI.credentialFromTaggedObject(FF.customData || {})
          }
          static credentialFromTaggedObject(FF) {
            let {
              _tokenResponse: cF
            } = FF;
            if (!cF) return null;
            const {
              oauthAccessToken: IF,
              oauthTokenSecret: KF
            } = cF;
            if (!IF || !KF) return null;
            try {
              return bI.credential(IF, KF)
            } catch (sF) {
              return null
            }
          }
        }
        async function oI(FF, cF) {
          return OF(FF, "POST", "/v1/accounts:signUp", yF(FF, cF))
        }
        bI.TWITTER_SIGN_IN_METHOD = "twitter.com", bI.PROVIDER_ID = "twitter.com";
        class rI {
          constructor(FF) {
            this.user = FF.user, this.providerId = FF.providerId, this._tokenResponse = FF._tokenResponse, this.operationType = FF.operationType
          }
          static async _fromIdTokenResponse(FF, cF, IF) {
            let KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const sF = await Kc._fromIdTokenResponse(FF, IF, KF),
              AF = GI(IF);
            return new rI({
              user: sF,
              providerId: AF,
              _tokenResponse: IF,
              operationType: cF
            })
          }
          static async _forOperation(FF, cF, IF) {
            await FF._updateTokensIfNecessary(IF, !0);
            const KF = GI(IF);
            return new rI({
              user: FF,
              providerId: KF,
              _tokenResponse: IF,
              operationType: cF
            })
          }
        }

        function GI(FF) {
          return FF.providerId ? FF.providerId : "phoneNumber" in FF ? "phone" : null
        }
        async function kI(FF) {
          var cF;
          const IF = qc(FF);
          if (await IF._initializationPromise, null === (cF = IF.currentUser) || void 0 === cF ? void 0 : cF.isAnonymous) return new rI({
            user: IF.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const KF = await oI(IF, {
              returnSecureToken: !0
            }),
            sF = await rI._fromIdTokenResponse(IF, "signIn", KF, !0);
          return await IF._updateCurrentUser(sF.user), sF
        }
        class QI extends KF.f {
          constructor(FF, cF, IF, KF) {
            var sF;
            super(cF.code, cF.message), this.operationType = IF, this.user = KF, Object.setPrototypeOf(this, QI.prototype), this.customData = {
              appName: FF.name,
              tenantId: null !== (sF = FF.tenantId) && void 0 !== sF ? sF : void 0,
              _serverResponse: cF.customData._serverResponse,
              operationType: IF
            }
          }
          static _fromErrorAndOperation(FF, cF, IF, KF) {
            return new QI(FF, cF, IF, KF)
          }
        }

        function YI(FF, cF, IF, KF) {
          return ("reauthenticate" === cF ? IF._getReauthenticationResolver(FF) : IF._getIdTokenResponse(FF)).catch((IF => {
            if ("auth/multi-factor-auth-required" === IF.code) throw QI._fromErrorAndOperation(FF, IF, cF, KF);
            throw IF
          }))
        }

        function zI(FF) {
          return new Set(FF.map((FF => {
            let {
              providerId: cF
            } = FF;
            return cF
          })).filter((FF => !!FF)))
        }
        async function BI(FF, cF) {
          const IF = (0, KF.O)(FF);
          await SI(!0, IF, cF);
          const {
            providerUserInfo: sF
          } = await async function(FF, cF) {
            return lF(FF, "POST", "/v1/accounts:update", cF)
          }(IF.auth, {
            idToken: await IF.getIdToken(),
            deleteProvider: [cF]
          }), AF = zI(sF || []);
          return IF.providerData = IF.providerData.filter((FF => AF.has(FF.providerId))), AF.has("phone") || (IF.phoneNumber = null), await IF.auth._persistUserIfCurrent(IF), IF
        }
        async function JI(FF, cF) {
          let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const KF = await EF(FF, cF._linkToIdToken(FF.auth, await FF.getIdToken()), IF);
          return rI._forOperation(FF, "link", KF)
        }
        async function SI(FF, cF, IF) {
          await vF(cF);
          const KF = !1 === FF ? "provider-already-linked" : "no-such-provider";
          eF(zI(cF.providerData).has(IF) === FF, cF.auth, KF)
        }
        async function VI(FF, cF) {
          let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: KF
          } = FF, sF = "reauthenticate";
          try {
            const AF = await EF(FF, YI(KF, sF, cF, FF), IF);
            eF(AF.idToken, KF, "internal-error");
            const uF = wF(AF.idToken);
            eF(uF, KF, "internal-error");
            const {
              sub: iF
            } = uF;
            return eF(FF.uid === iF, KF, "user-mismatch"), rI._forOperation(FF, sF, AF)
          } catch (AF) {
            throw "auth/user-not-found" === (null === AF || void 0 === AF ? void 0 : AF.code) && tF(KF, "user-mismatch"), AF
          }
        }
        async function tI(FF, cF) {
          let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const KF = "signIn",
            sF = await YI(FF, KF, cF),
            AF = await rI._fromIdTokenResponse(FF, KF, sF);
          return IF || await FF._updateCurrentUser(AF.user), AF
        }
        async function RI(FF, cF) {
          return tI(qc(FF), cF)
        }
        async function pI(FF, cF) {
          const IF = (0, KF.O)(FF);
          return await SI(!1, IF, cF.providerId), JI(IF, cF)
        }
        async function fI(FF, cF) {
          return VI((0, KF.O)(FF), cF)
        }
        async function MI(FF, cF) {
          const IF = qc(FF),
            KF = await async function(FF, cF) {
              return OF(FF, "POST", "/v1/accounts:signInWithCustomToken", yF(FF, cF))
            }(IF, {
              token: cF,
              returnSecureToken: !0
            }), sF = await rI._fromIdTokenResponse(IF, "signIn", KF);
          return await IF._updateCurrentUser(sF.user), sF
        }
        class eI {
          constructor(FF, cF) {
            this.factorId = FF, this.uid = cF.mfaEnrollmentId, this.enrollmentTime = new Date(cF.enrolledAt).toUTCString(), this.displayName = cF.displayName
          }
          static _fromServerResponse(FF, cF) {
            return "phoneInfo" in cF ? DI._fromServerResponse(FF, cF) : "totpInfo" in cF ? LI._fromServerResponse(FF, cF) : tF(FF, "internal-error")
          }
        }
        class DI extends eI {
          constructor(FF) {
            super("phone", FF), this.phoneNumber = FF.phoneInfo
          }
          static _fromServerResponse(FF, cF) {
            return new DI(cF)
          }
        }
        class LI extends eI {
          constructor(FF) {
            super("totp", FF)
          }
          static _fromServerResponse(FF, cF) {
            return new LI(cF)
          }
        }

        function CI(FF, cF, IF) {
          var KF;
          eF((null === (KF = IF.url) || void 0 === KF ? void 0 : KF.length) > 0, FF, "invalid-continue-uri"), eF("undefined" === typeof IF.dynamicLinkDomain || IF.dynamicLinkDomain.length > 0, FF, "invalid-dynamic-link-domain"), cF.continueUrl = IF.url, cF.dynamicLinkDomain = IF.dynamicLinkDomain, cF.canHandleCodeInApp = IF.handleCodeInApp, IF.iOS && (eF(IF.iOS.bundleId.length > 0, FF, "missing-ios-bundle-id"), cF.iOSBundleId = IF.iOS.bundleId), IF.android && (eF(IF.android.packageName.length > 0, FF, "missing-android-pkg-name"), cF.androidInstallApp = IF.android.installApp, cF.androidMinimumVersionCode = IF.android.minimumVersion, cF.androidPackageName = IF.android.packageName)
        }
        async function xI(FF, cF, IF) {
          var KF;
          const sF = qc(FF),
            AF = {
              requestType: "PASSWORD_RESET",
              email: cF,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (KF = sF._getRecaptchaConfig()) || void 0 === KF ? void 0 : KF.emailPasswordEnabled) {
            const FF = await Cc(sF, AF, "getOobCode", !0);
            IF && CI(sF, FF, IF), await mc(sF, FF)
          } else IF && CI(sF, AF, IF), await mc(sF, AF).catch((async FF => {
            if ("auth/missing-recaptcha-token" !== FF.code) return Promise.reject(FF);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const FF = await Cc(sF, AF, "getOobCode", !0);
              IF && CI(sF, FF, IF), await mc(sF, FF)
            }
          }))
        }
        async function aI(FF, cF, IF) {
          await Hc((0, KF.O)(FF), {
            oobCode: cF,
            newPassword: IF
          })
        }
        async function qI(FF, cF) {
          await async function(FF, cF) {
            return lF(FF, "POST", "/v1/accounts:update", yF(FF, cF))
          }((0, KF.O)(FF), {
            oobCode: cF
          })
        }
        async function PI(FF, cF) {
          const IF = (0, KF.O)(FF),
            sF = await Hc(IF, {
              oobCode: cF
            }),
            AF = sF.requestType;
          switch (eF(AF, IF, "internal-error"), AF) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              eF(sF.newEmail, IF, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              eF(sF.mfaInfo, IF, "internal-error");
            default:
              eF(sF.email, IF, "internal-error")
          }
          let uF = null;
          return sF.mfaInfo && (uF = eI._fromServerResponse(qc(IF), sF.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === sF.requestType ? sF.newEmail : sF.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === sF.requestType ? sF.email : sF.newEmail) || null,
              multiFactorInfo: uF
            },
            operation: AF
          }
        }
        async function TI(FF, cF) {
          const {
            data: IF
          } = await PI((0, KF.O)(FF), cF);
          return IF.email
        }
        async function dI(FF, cF, IF) {
          var KF;
          const sF = qc(FF),
            AF = {
              returnSecureToken: !0,
              email: cF,
              password: IF,
              clientType: "CLIENT_TYPE_WEB"
            };
          let uF;
          if (null === (KF = sF._getRecaptchaConfig()) || void 0 === KF ? void 0 : KF.emailPasswordEnabled) {
            const FF = await Cc(sF, AF, "signUpPassword");
            uF = oI(sF, FF)
          } else uF = oI(sF, AF).catch((async FF => {
            if ("auth/missing-recaptcha-token" === FF.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const FF = await Cc(sF, AF, "signUpPassword");
              return oI(sF, FF)
            }
            return Promise.reject(FF)
          }));
          const iF = await uF.catch((FF => Promise.reject(FF))),
            bF = await rI._fromIdTokenResponse(sF, "signIn", iF);
          return await sF._updateCurrentUser(bF.user), bF
        }

        function XI(FF, cF, IF) {
          return RI((0, KF.O)(FF), vc.credential(cF, IF))
        }
        async function yI(FF, cF, IF) {
          var KF;
          const sF = qc(FF),
            AF = {
              requestType: "EMAIL_SIGNIN",
              email: cF,
              clientType: "CLIENT_TYPE_WEB"
            };

          function uF(FF, cF) {
            eF(cF.handleCodeInApp, sF, "argument-error"), cF && CI(sF, FF, cF)
          }
          if (null === (KF = sF._getRecaptchaConfig()) || void 0 === KF ? void 0 : KF.emailPasswordEnabled) {
            const FF = await Cc(sF, AF, "getOobCode", !0);
            uF(FF, IF), await nc(sF, FF)
          } else uF(AF, IF), await nc(sF, AF).catch((async FF => {
            if ("auth/missing-recaptcha-token" !== FF.code) return Promise.reject(FF);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const FF = await Cc(sF, AF, "getOobCode", !0);
              uF(FF, IF), await nc(sF, FF)
            }
          }))
        }

        function lI(FF, cF) {
          const IF = gc.parseLink(cF);
          return "EMAIL_SIGNIN" === (null === IF || void 0 === IF ? void 0 : IF.operation)
        }
        async function HI(FF, cF, IF) {
          const sF = (0, KF.O)(FF),
            AF = vc.credentialWithLink(cF, IF || CF());
          return eF(AF._tenantId === (sF.tenantId || null), sF, "tenant-id-mismatch"), RI(sF, AF)
        }
        async function OI(FF, cF) {
          const IF = {
              identifier: cF,
              continueUri: xF() ? CF() : "http://localhost"
            },
            {
              signinMethods: sF
            } = await async function(FF, cF) {
              return lF(FF, "POST", "/v1/accounts:createAuthUri", yF(FF, cF))
            }((0, KF.O)(FF), IF);
          return sF || []
        }
        async function UI(FF, cF) {
          const IF = (0, KF.O)(FF),
            sF = {
              requestType: "VERIFY_EMAIL",
              idToken: await FF.getIdToken()
            };
          cF && CI(IF.auth, sF, cF);
          const {
            email: AF
          } = await async function(FF, cF) {
            return hc(FF, cF)
          }(IF.auth, sF);
          AF !== FF.email && await FF.reload()
        }
        async function hI(FF, cF, IF) {
          const sF = (0, KF.O)(FF),
            AF = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await FF.getIdToken(),
              newEmail: cF
            };
          IF && CI(sF.auth, AF, IF);
          const {
            email: uF
          } = await async function(FF, cF) {
            return hc(FF, cF)
          }(sF.auth, AF);
          uF !== FF.email && await FF.reload()
        }
        async function mI(FF, cF) {
          let {
            displayName: IF,
            photoURL: sF
          } = cF;
          if (void 0 === IF && void 0 === sF) return;
          const AF = (0, KF.O)(FF),
            uF = {
              idToken: await AF.getIdToken(),
              displayName: IF,
              photoUrl: sF,
              returnSecureToken: !0
            },
            iF = await EF(AF, async function(FF, cF) {
              return lF(FF, "POST", "/v1/accounts:update", cF)
            }(AF.auth, uF));
          AF.displayName = iF.displayName || null, AF.photoURL = iF.photoUrl || null;
          const bF = AF.providerData.find((FF => {
            let {
              providerId: cF
            } = FF;
            return "password" === cF
          }));
          bF && (bF.displayName = AF.displayName, bF.photoURL = AF.photoURL), await AF._updateTokensIfNecessary(iF)
        }

        function nI(FF, cF) {
          return jI((0, KF.O)(FF), cF, null)
        }

        function ZI(FF, cF) {
          return jI((0, KF.O)(FF), null, cF)
        }
        async function jI(FF, cF, IF) {
          const {
            auth: KF
          } = FF, sF = {
            idToken: await FF.getIdToken(),
            returnSecureToken: !0
          };
          cF && (sF.email = cF), IF && (sF.password = IF);
          const AF = await EF(FF, Oc(KF, sF));
          await FF._updateTokensIfNecessary(AF, !0)
        }
        class NI {
          constructor(FF, cF) {
            let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = FF, this.providerId = cF, this.profile = IF
          }
        }
        class wI extends NI {
          constructor(FF, cF, IF, KF) {
            super(FF, cF, IF), this.username = KF
          }
        }
        class EI extends NI {
          constructor(FF, cF) {
            super(FF, "facebook.com", cF)
          }
        }
        class gI extends wI {
          constructor(FF, cF) {
            super(FF, "github.com", cF, "string" === typeof(null === cF || void 0 === cF ? void 0 : cF.login) ? null === cF || void 0 === cF ? void 0 : cF.login : null)
          }
        }
        class WI extends NI {
          constructor(FF, cF) {
            super(FF, "google.com", cF)
          }
        }
        class vI extends wI {
          constructor(FF, cF, IF) {
            super(FF, "twitter.com", cF, IF)
          }
        }

        function FK(FF) {
          const {
            user: cF,
            _tokenResponse: IF
          } = FF;
          return cF.isAnonymous && !IF ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(FF) {
            var cF, IF;
            if (!FF) return null;
            const {
              providerId: KF
            } = FF, sF = FF.rawUserInfo ? JSON.parse(FF.rawUserInfo) : {}, AF = FF.isNewUser || "identitytoolkit#SignupNewUserResponse" === FF.kind;
            if (!KF && (null === FF || void 0 === FF ? void 0 : FF.idToken)) {
              const KF = null === (IF = null === (cF = wF(FF.idToken)) || void 0 === cF ? void 0 : cF.firebase) || void 0 === IF ? void 0 : IF.sign_in_provider;
              if (KF) return new NI(AF, "anonymous" !== KF && "custom" !== KF ? KF : null)
            }
            if (!KF) return null;
            switch (KF) {
              case "facebook.com":
                return new EI(AF, sF);
              case "github.com":
                return new gI(AF, sF);
              case "google.com":
                return new WI(AF, sF);
              case "twitter.com":
                return new vI(AF, sF, FF.screenName || null);
              case "custom":
              case "anonymous":
                return new NI(AF, null);
              default:
                return new NI(AF, KF, sF)
            }
          }(IF)
        }

        function cK(FF, cF) {
          return (0, KF.O)(FF).setPersistence(cF)
        }

        function IK(FF) {
          return qc(FF).initializeRecaptchaConfig()
        }

        function KK(FF, cF, IF, sF) {
          return (0, KF.O)(FF).onIdTokenChanged(cF, IF, sF)
        }

        function sK(FF, cF, IF) {
          return (0, KF.O)(FF).beforeAuthStateChanged(cF, IF)
        }

        function AK(FF, cF, IF, sF) {
          return (0, KF.O)(FF).onAuthStateChanged(cF, IF, sF)
        }

        function uK(FF) {
          (0, KF.O)(FF).useDeviceLanguage()
        }

        function iK(FF, cF) {
          return (0, KF.O)(FF).updateCurrentUser(cF)
        }

        function bK(FF) {
          return (0, KF.O)(FF).signOut()
        }
        async function oK(FF) {
          return (0, KF.O)(FF).delete()
        }
        class rK {
          constructor(FF, cF, IF) {
            this.type = FF, this.credential = cF, this.auth = IF
          }
          static _fromIdtoken(FF, cF) {
            return new rK("enroll", FF, cF)
          }
          static _fromMfaPendingCredential(FF) {
            return new rK("signin", FF)
          }
          toJSON() {
            const FF = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [FF]: this.credential
              }
            }
          }
          static fromJSON(FF) {
            var cF, IF;
            if (null === FF || void 0 === FF ? void 0 : FF.multiFactorSession) {
              if (null === (cF = FF.multiFactorSession) || void 0 === cF ? void 0 : cF.pendingCredential) return rK._fromMfaPendingCredential(FF.multiFactorSession.pendingCredential);
              if (null === (IF = FF.multiFactorSession) || void 0 === IF ? void 0 : IF.idToken) return rK._fromIdtoken(FF.multiFactorSession.idToken)
            }
            return null
          }
        }
        class GK {
          constructor(FF, cF, IF) {
            this.session = FF, this.hints = cF, this.signInResolver = IF
          }
          static _fromError(FF, cF) {
            const IF = qc(FF),
              KF = cF.customData._serverResponse,
              sF = (KF.mfaInfo || []).map((FF => eI._fromServerResponse(IF, FF)));
            eF(KF.mfaPendingCredential, IF, "internal-error");
            const AF = rK._fromMfaPendingCredential(KF.mfaPendingCredential);
            return new GK(AF, sF, (async FF => {
              const sF = await FF._process(IF, AF);
              delete KF.mfaInfo, delete KF.mfaPendingCredential;
              const uF = Object.assign(Object.assign({}, KF), {
                idToken: sF.idToken,
                refreshToken: sF.refreshToken
              });
              switch (cF.operationType) {
                case "signIn":
                  const FF = await rI._fromIdTokenResponse(IF, cF.operationType, uF);
                  return await IF._updateCurrentUser(FF.user), FF;
                case "reauthenticate":
                  return eF(cF.user, IF, "internal-error"), rI._forOperation(cF.user, cF.operationType, uF);
                default:
                  tF(IF, "internal-error")
              }
            }))
          }
          async resolveSignIn(FF) {
            const cF = FF;
            return this.signInResolver(cF)
          }
        }

        function kK(FF, cF) {
          var IF;
          const sF = (0, KF.O)(FF),
            AF = cF;
          return eF(cF.customData.operationType, sF, "argument-error"), eF(null === (IF = AF.customData._serverResponse) || void 0 === IF ? void 0 : IF.mfaPendingCredential, sF, "argument-error"), GK._fromError(sF, AF)
        }
        class QK {
          constructor(FF) {
            this.user = FF, this.enrolledFactors = [], FF._onReload((cF => {
              cF.mfaInfo && (this.enrolledFactors = cF.mfaInfo.map((cF => eI._fromServerResponse(FF.auth, cF))))
            }))
          }
          static _fromUser(FF) {
            return new QK(FF)
          }
          async getSession() {
            return rK._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(FF, cF) {
            const IF = FF,
              KF = await this.getSession(),
              sF = await EF(this.user, IF._process(this.user.auth, KF, cF));
            return await this.user._updateTokensIfNecessary(sF), this.user.reload()
          }
          async unenroll(FF) {
            const cF = "string" === typeof FF ? FF : FF.uid,
              IF = await this.user.getIdToken();
            try {
              const FF = await EF(this.user, (KF = this.user.auth, sF = {
                idToken: IF,
                mfaEnrollmentId: cF
              }, lF(KF, "POST", "/v2/accounts/mfaEnrollment:withdraw", yF(KF, sF))));
              this.enrolledFactors = this.enrolledFactors.filter((FF => {
                let {
                  uid: IF
                } = FF;
                return IF !== cF
              })), await this.user._updateTokensIfNecessary(FF), await this.user.reload()
            } catch (AF) {
              throw AF
            }
            var KF, sF
          }
        }
        const YK = new WeakMap;

        function zK(FF) {
          const cF = (0, KF.O)(FF);
          return YK.has(cF) || YK.set(cF, QK._fromUser(cF)), YK.get(cF)
        }
        const BK = "__sak";
        class JK {
          constructor(FF, cF) {
            this.storageRetriever = FF, this.type = cF
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(BK, "1"), this.storage.removeItem(BK), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (FF) {
              return Promise.resolve(!1)
            }
          }
          _set(FF, cF) {
            return this.storage.setItem(FF, JSON.stringify(cF)), Promise.resolve()
          }
          _get(FF) {
            const cF = this.storage.getItem(FF);
            return Promise.resolve(cF ? JSON.parse(cF) : null)
          }
          _remove(FF) {
            return this.storage.removeItem(FF), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class SK extends JK {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (FF, cF) => this.onStorageEvent(FF, cF), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const FF = (0, KF.R)();
              return kc(FF) || Sc(FF)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (FF) {
                return !1
              }
            }(), this.fallbackToPolling = Vc(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(FF) {
            for (const cF of Object.keys(this.listeners)) {
              const IF = this.storage.getItem(cF),
                KF = this.localCache[cF];
              IF !== KF && FF(cF, KF, IF)
            }
          }
          onStorageEvent(FF) {
            let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!FF.key) return void this.forAllChangedKeys(((FF, cF, IF) => {
              this.notifyListeners(FF, IF)
            }));
            const IF = FF.key;
            if (cF ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const KF = this.storage.getItem(IF);
              if (FF.newValue !== KF) null !== FF.newValue ? this.storage.setItem(IF, FF.newValue) : this.storage.removeItem(IF);
              else if (this.localCache[IF] === FF.newValue && !cF) return
            }
            const sF = () => {
                const FF = this.storage.getItem(IF);
                (cF || this.localCache[IF] !== FF) && this.notifyListeners(IF, FF)
              },
              AF = this.storage.getItem(IF);
            (0, KF.Y)() && 10 === document.documentMode && AF !== FF.newValue && FF.newValue !== FF.oldValue ? setTimeout(sF, 10) : sF()
          }
          notifyListeners(FF, cF) {
            this.localCache[FF] = cF;
            const IF = this.listeners[FF];
            if (IF)
              for (const KF of Array.from(IF)) KF(cF ? JSON.parse(cF) : cF)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((FF, cF, IF) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: FF,
                  oldValue: cF,
                  newValue: IF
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
          _addListener(FF, cF) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[FF] || (this.listeners[FF] = new Set, this.localCache[FF] = this.storage.getItem(FF)), this.listeners[FF].add(cF)
          }
          _removeListener(FF, cF) {
            this.listeners[FF] && (this.listeners[FF].delete(cF), 0 === this.listeners[FF].size && delete this.listeners[FF]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(FF, cF) {
            await super._set(FF, cF), this.localCache[FF] = JSON.stringify(cF)
          }
          async _get(FF) {
            const cF = await super._get(FF);
            return this.localCache[FF] = JSON.stringify(cF), cF
          }
          async _remove(FF) {
            await super._remove(FF), delete this.localCache[FF]
          }
        }
        SK.type = "LOCAL";
        const VK = SK;
        class tK extends JK {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(FF, cF) {}
          _removeListener(FF, cF) {}
        }
        tK.type = "SESSION";
        const RK = tK;
        class pK {
          constructor(FF) {
            this.eventTarget = FF, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(FF) {
            const cF = this.receivers.find((cF => cF.isListeningto(FF)));
            if (cF) return cF;
            const IF = new pK(FF);
            return this.receivers.push(IF), IF
          }
          isListeningto(FF) {
            return this.eventTarget === FF
          }
          async handleEvent(FF) {
            const cF = FF,
              {
                eventId: IF,
                eventType: KF,
                data: sF
              } = cF.data,
              AF = this.handlersMap[KF];
            if (!(null === AF || void 0 === AF ? void 0 : AF.size)) return;
            cF.ports[0].postMessage({
              status: "ack",
              eventId: IF,
              eventType: KF
            });
            const uF = Array.from(AF).map((async FF => FF(cF.origin, sF))),
              iF = await
            function(FF) {
              return Promise.all(FF.map((async FF => {
                try {
                  return {
                    fulfilled: !0,
                    value: await FF
                  }
                } catch (cF) {
                  return {
                    fulfilled: !1,
                    reason: cF
                  }
                }
              })))
            }(uF);
            cF.ports[0].postMessage({
              status: "done",
              eventId: IF,
              eventType: KF,
              response: iF
            })
          }
          _subscribe(FF, cF) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[FF] || (this.handlersMap[FF] = new Set), this.handlersMap[FF].add(cF)
          }
          _unsubscribe(FF, cF) {
            this.handlersMap[FF] && cF && this.handlersMap[FF].delete(cF), cF && 0 !== this.handlersMap[FF].size || delete this.handlersMap[FF], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function fK() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            IF = "";
          for (let KF = 0; KF < cF; KF++) IF += Math.floor(10 * Math.random());
          return FF + IF
        }
        pK.receivers = [];
        class MK {
          constructor(FF) {
            this.target = FF, this.handlers = new Set
          }
          removeMessageHandler(FF) {
            FF.messageChannel && (FF.messageChannel.port1.removeEventListener("message", FF.vB), FF.messageChannel.port1.close()), this.handlers.delete(FF)
          }
          async _send(FF, cF) {
            let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const KF = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!KF) throw new Error("connection_unavailable");
            let sF, AF;
            return new Promise(((uF, iF) => {
              const bF = fK("", 20);
              KF.port1.start();
              const oF = setTimeout((() => {
                iF(new Error("unsupported_event"))
              }), IF);
              AF = {
                messageChannel: KF,
                vB(FF) {
                  const cF = FF;
                  if (cF.data.eventId === bF) switch (cF.data.status) {
                    case "ack":
                      clearTimeout(oF), sF = setTimeout((() => {
                        iF(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(sF), uF(cF.data.response);
                      break;
                    default:
                      clearTimeout(oF), clearTimeout(sF), iF(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(AF), KF.port1.addEventListener("message", AF.vB), this.target.postMessage({
                eventType: FF,
                eventId: bF,
                data: cF
              }, [KF.port2])
            })).finally((() => {
              AF && this.removeMessageHandler(AF)
            }))
          }
        }

        function eK() {
          return window
        }

        function DK() {
          return "undefined" !== typeof eK().WorkerGlobalScope && "function" === typeof eK().importScripts
        }
        const LK = "firebaseLocalStorageDb",
          CK = "firebaseLocalStorage",
          xK = "fbase_key";
        class aK {
          constructor(FF) {
            this.request = FF
          }
          toPromise() {
            return new Promise(((FF, cF) => {
              this.request.addEventListener("success", (() => {
                FF(this.request.result)
              })), this.request.addEventListener("error", (() => {
                cF(this.request.error)
              }))
            }))
          }
        }

        function qK(FF, cF) {
          return FF.transaction([CK], cF ? "readwrite" : "readonly").objectStore(CK)
        }

        function PK() {
          const FF = indexedDB.open(LK, 1);
          return new Promise(((cF, IF) => {
            FF.addEventListener("error", (() => {
              IF(FF.error)
            })), FF.addEventListener("upgradeneeded", (() => {
              const cF = FF.result;
              try {
                cF.createObjectStore(CK, {
                  keyPath: xK
                })
              } catch (KF) {
                IF(KF)
              }
            })), FF.addEventListener("success", (async () => {
              const IF = FF.result;
              IF.objectStoreNames.contains(CK) ? cF(IF) : (IF.close(), await
                function() {
                  const FF = indexedDB.deleteDatabase(LK);
                  return new aK(FF).toPromise()
                }(), cF(await PK()))
            }))
          }))
        }
        async function TK(FF, cF, IF) {
          const KF = qK(FF, !0).put({
            [xK]: cF,
            value: IF
          });
          return new aK(KF).toPromise()
        }

        function dK(FF, cF) {
          const IF = qK(FF, !0).delete(cF);
          return new aK(IF).toPromise()
        }
        class XK {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await PK()), this.db
          }
          async _withRetries(FF) {
            let cF = 0;
            for (;;) try {
              const cF = await this._openDb();
              return await FF(cF)
            } catch (IF) {
              if (cF++ > 3) throw IF;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return DK() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = pK._getInstance(DK() ? self : null), this.receiver._subscribe("keyChanged", (async (FF, cF) => ({
              keyProcessed: (await this._poll()).includes(cF.key)
            }))), this.receiver._subscribe("ping", (async (FF, cF) => ["keyChanged"]))
          }
          async initializeSender() {
            var FF, cF;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (FF) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new MK(this.activeServiceWorker);
            const IF = await this.sender._send("ping", {}, 800);
            IF && (null === (FF = IF[0]) || void 0 === FF ? void 0 : FF.fulfilled) && (null === (cF = IF[0]) || void 0 === cF ? void 0 : cF.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(FF) {
            if (this.sender && this.activeServiceWorker && function() {
                var FF;
                return (null === (FF = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === FF ? void 0 : FF.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: FF
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (cF) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const FF = await PK();
              return await TK(FF, BK, "1"), await dK(FF, BK), !0
            } catch (FF) {}
            return !1
          }
          async _withPendingWrite(FF) {
            this.pendingWrites++;
            try {
              await FF()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(FF, cF) {
            return this._withPendingWrite((async () => (await this._withRetries((IF => TK(IF, FF, cF))), this.localCache[FF] = cF, this.notifyServiceWorker(FF))))
          }
          async _get(FF) {
            const cF = await this._withRetries((cF => async function(FF, cF) {
              const IF = qK(FF, !1).get(cF),
                KF = await new aK(IF).toPromise();
              return void 0 === KF ? null : KF.value
            }(cF, FF)));
            return this.localCache[FF] = cF, cF
          }
          async _remove(FF) {
            return this._withPendingWrite((async () => (await this._withRetries((cF => dK(cF, FF))), delete this.localCache[FF], this.notifyServiceWorker(FF))))
          }
          async _poll() {
            const FF = await this._withRetries((FF => {
              const cF = qK(FF, !1).getAll();
              return new aK(cF).toPromise()
            }));
            if (!FF) return [];
            if (0 !== this.pendingWrites) return [];
            const cF = [],
              IF = new Set;
            for (const {
                fbase_key: KF,
                value: sF
              }
              of FF) IF.add(KF), JSON.stringify(this.localCache[KF]) !== JSON.stringify(sF) && (this.notifyListeners(KF, sF), cF.push(KF));
            for (const KF of Object.keys(this.localCache)) this.localCache[KF] && !IF.has(KF) && (this.notifyListeners(KF, null), cF.push(KF));
            return cF
          }
          notifyListeners(FF, cF) {
            this.localCache[FF] = cF;
            const IF = this.listeners[FF];
            if (IF)
              for (const KF of Array.from(IF)) KF(cF)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(FF, cF) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[FF] || (this.listeners[FF] = new Set, this._get(FF)), this.listeners[FF].add(cF)
          }
          _removeListener(FF, cF) {
            this.listeners[FF] && (this.listeners[FF].delete(cF), 0 === this.listeners[FF].size && delete this.listeners[FF]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        XK.type = "LOCAL";
        const yK = XK;
        const lK = 1e12;
        class HK {
          constructor(FF) {
            this.auth = FF, this.counter = lK, this._widgets = new Map
          }
          render(FF, cF) {
            const IF = this.counter;
            return this._widgets.set(IF, new OK(FF, this.auth.name, cF || {})), this.counter++, IF
          }
          reset(FF) {
            var cF;
            const IF = FF || lK;
            null === (cF = this._widgets.get(IF)) || void 0 === cF || cF.delete(), this._widgets.delete(IF)
          }
          getResponse(FF) {
            var cF;
            const IF = FF || lK;
            return (null === (cF = this._widgets.get(IF)) || void 0 === cF ? void 0 : cF.getResponse()) || ""
          }
          async execute(FF) {
            var cF;
            const IF = FF || lK;
            return null === (cF = this._widgets.get(IF)) || void 0 === cF || cF.execute(), ""
          }
        }
        class OK {
          constructor(FF, cF, IF) {
            this.params = IF, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const KF = "string" === typeof FF ? document.getElementById(FF) : FF;
            eF(KF, "argument-error", {
              appName: cF
            }), this.container = KF, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(FF) {
                const cF = [],
                  IF = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let KF = 0; KF < FF; KF++) cF.push(IF.charAt(Math.floor(Math.random() * IF.length)));
                return cF.join("")
              }(50);
              const {
                callback: FF,
                "expired-callback": cF
              } = this.params;
              if (FF) try {
                FF(this.responseToken)
              } catch (IF) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, cF) try {
                  cF()
                } catch (IF) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const UK = Dc("rcb"),
          hK = new qF(3e4, 6e4);
        class mK {
          constructor() {
            var FF;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (FF = eK().grecaptcha) || void 0 === FF ? void 0 : FF.render)
          }
          load(FF) {
            let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return eF(function(FF) {
              return FF.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(FF)
            }(cF), FF, "argument-error"), this.shouldResolveImmediately(cF) && pc(eK().grecaptcha) ? Promise.resolve(eK().grecaptcha) : new Promise(((IF, sF) => {
              const AF = eK().setTimeout((() => {
                sF(RF(FF, "network-request-failed"))
              }), hK.get());
              eK()[UK] = () => {
                eK().clearTimeout(AF), delete eK()[UK];
                const KF = eK().grecaptcha;
                if (!KF || !pc(KF)) return void sF(RF(FF, "internal-error"));
                const uF = KF.render;
                KF.render = (FF, cF) => {
                  const IF = uF(FF, cF);
                  return this.counter++, IF
                }, this.hostLanguage = cF, IF(KF)
              };
              ec(`https://www.google.com/recaptcha/api.js??${(0,KF.hb)({onload:UK,render:"explicit",hl:cF})}`).catch((() => {
                clearTimeout(AF), sF(RF(FF, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(FF) {
            var cF;
            return !!(null === (cF = eK().grecaptcha) || void 0 === cF ? void 0 : cF.render) && (FF === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class nK {
          async load(FF) {
            return new HK(FF)
          }
          clearedOneInstance() {}
        }
        const ZK = "recaptcha",
          jK = {
            theme: "light",
            type: "image"
          };
        class NK {
          constructor(FF) {
            let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, jK),
              IF = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = cF, this.type = ZK, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = qc(IF), this.isInvisible = "invisible" === this.parameters.size, eF("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const KF = "string" === typeof FF ? document.getElementById(FF) : FF;
            eF(KF, this.auth, "argument-error"), this.container = KF, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new nK : new mK, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const FF = await this.render(),
              cF = this.getAssertedRecaptcha(),
              IF = cF.getResponse(FF);
            return IF || new Promise((IF => {
              const KF = FF => {
                FF && (this.tokenChangeListeners.delete(KF), IF(FF))
              };
              this.tokenChangeListeners.add(KF), this.isInvisible && cF.execute(FF)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (FF) {
              return Promise.reject(FF)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((FF => {
              throw this.renderPromise = null, FF
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((FF => {
              this.container.removeChild(FF)
            }))
          }
          validateStartingState() {
            eF(!this.parameters.sitekey, this.auth, "argument-error"), eF(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), eF("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(FF) {
            return cF => {
              if (this.tokenChangeListeners.forEach((FF => FF(cF))), "function" === typeof FF) FF(cF);
              else if ("string" === typeof FF) {
                const IF = eK()[FF];
                "function" === typeof IF && IF(cF)
              }
            }
          }
          assertNotDestroyed() {
            eF(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let FF = this.container;
              if (!this.isInvisible) {
                const cF = document.createElement("div");
                FF.appendChild(cF), FF = cF
              }
              this.widgetId = this.getAssertedRecaptcha().render(FF, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            eF(xF() && !DK(), this.auth, "internal-error"), await
            function() {
              let FF = null;
              return new Promise((cF => {
                "complete" !== document.readyState ? (FF = () => cF(), window.addEventListener("load", FF)) : cF()
              })).catch((cF => {
                throw FF && window.removeEventListener("load", FF), cF
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const FF = await async function(FF) {
              return (await lF(FF, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            eF(FF, this.auth, "internal-error"), this.parameters.sitekey = FF
          }
          getAssertedRecaptcha() {
            return eF(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class wK {
          constructor(FF, cF) {
            this.verificationId = FF, this.onConfirmation = cF
          }
          confirm(FF) {
            const cF = Ec._fromVerification(this.verificationId, FF);
            return this.onConfirmation(cF)
          }
        }
        async function EK(FF, cF, IF) {
          const sF = qc(FF),
            AF = await vK(sF, cF, (0, KF.O)(IF));
          return new wK(AF, (FF => RI(sF, FF)))
        }
        async function gK(FF, cF, IF) {
          const sF = (0, KF.O)(FF);
          await SI(!1, sF, "phone");
          const AF = await vK(sF.auth, cF, (0, KF.O)(IF));
          return new wK(AF, (FF => pI(sF, FF)))
        }
        async function WK(FF, cF, IF) {
          const sF = (0, KF.O)(FF),
            AF = await vK(sF.auth, cF, (0, KF.O)(IF));
          return new wK(AF, (FF => fI(sF, FF)))
        }
        async function vK(FF, cF, IF) {
          var KF;
          const sF = await IF.verify();
          try {
            let AF;
            if (eF("string" === typeof sF, FF, "argument-error"), eF(IF.type === ZK, FF, "argument-error"), AF = "string" === typeof cF ? {
                phoneNumber: cF
              } : cF, "session" in AF) {
              const cF = AF.session;
              if ("phoneNumber" in AF) {
                eF("enroll" === cF.type, FF, "internal-error");
                const IF = await
                function(FF, cF) {
                  return lF(FF, "POST", "/v2/accounts/mfaEnrollment:start", yF(FF, cF))
                }(FF, {
                  idToken: cF.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: AF.phoneNumber,
                    recaptchaToken: sF
                  }
                });
                return IF.phoneSessionInfo.sessionInfo
              } {
                eF("signin" === cF.type, FF, "internal-error");
                const IF = (null === (KF = AF.multiFactorHint) || void 0 === KF ? void 0 : KF.uid) || AF.multiFactorUid;
                eF(IF, FF, "missing-multi-factor-info");
                const uF = await
                function(FF, cF) {
                  return lF(FF, "POST", "/v2/accounts/mfaSignIn:start", yF(FF, cF))
                }(FF, {
                  mfaPendingCredential: cF.credential,
                  mfaEnrollmentId: IF,
                  phoneSignInInfo: {
                    recaptchaToken: sF
                  }
                });
                return uF.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: cF
              } = await async function(FF, cF) {
                return lF(FF, "POST", "/v1/accounts:sendVerificationCode", yF(FF, cF))
              }(FF, {
                phoneNumber: AF.phoneNumber,
                recaptchaToken: sF
              });
              return cF
            }
          } finally {
            IF._reset()
          }
        }
        async function Fs(FF, cF) {
          await JI((0, KF.O)(FF), cF)
        }
        class cs {
          constructor(FF) {
            this.providerId = cs.PROVIDER_ID, this.auth = qc(FF)
          }
          verifyPhoneNumber(FF, cF) {
            return vK(this.auth, FF, (0, KF.O)(cF))
          }
          static credential(FF, cF) {
            return Ec._fromVerification(FF, cF)
          }
          static credentialFromResult(FF) {
            const cF = FF;
            return cs.credentialFromTaggedObject(cF)
          }
          static credentialFromError(FF) {
            return cs.credentialFromTaggedObject(FF.customData || {})
          }
          static credentialFromTaggedObject(FF) {
            let {
              _tokenResponse: cF
            } = FF;
            if (!cF) return null;
            const {
              phoneNumber: IF,
              temporaryProof: KF
            } = cF;
            return IF && KF ? Ec._fromTokenResponse(IF, KF) : null
          }
        }

        function Is(FF, cF) {
          return cF ? Ac(cF) : (eF(FF._popupRedirectResolver, FF, "argument-error"), FF._popupRedirectResolver)
        }
        cs.PROVIDER_ID = "phone", cs.PHONE_SIGN_IN_METHOD = "phone";
        class Ks extends lc {
          constructor(FF) {
            super("custom", "custom"), this.params = FF
          }
          _getIdTokenResponse(FF) {
            return jc(FF, this._buildIdpRequest())
          }
          _linkToIdToken(FF, cF) {
            return jc(FF, this._buildIdpRequest(cF))
          }
          _getReauthenticationResolver(FF) {
            return jc(FF, this._buildIdpRequest())
          }
          _buildIdpRequest(FF) {
            const cF = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return FF && (cF.idToken = FF), cF
          }
        }

        function ss(FF) {
          return tI(FF.auth, new Ks(FF), FF.bypassAuthState)
        }

        function As(FF) {
          const {
            auth: cF,
            user: IF
          } = FF;
          return eF(IF, cF, "internal-error"), VI(IF, new Ks(FF), FF.bypassAuthState)
        }
        async function us(FF) {
          const {
            auth: cF,
            user: IF
          } = FF;
          return eF(IF, cF, "internal-error"), JI(IF, new Ks(FF), FF.bypassAuthState)
        }
        class is {
          constructor(FF, cF, IF, KF) {
            let sF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = FF, this.resolver = IF, this.user = KF, this.bypassAuthState = sF, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(cF) ? cF : [cF]
          }
          execute() {
            return new Promise((async (FF, cF) => {
              this.pendingPromise = {
                resolve: FF,
                reject: cF
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (IF) {
                this.reject(IF)
              }
            }))
          }
          async onAuthEvent(FF) {
            const {
              urlResponse: cF,
              sessionId: IF,
              postBody: KF,
              tenantId: sF,
              error: AF,
              type: uF
            } = FF;
            if (AF) return void this.reject(AF);
            const iF = {
              auth: this.auth,
              requestUri: cF,
              sessionId: IF,
              tenantId: sF || void 0,
              postBody: KF || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(uF)(iF))
            } catch (bF) {
              this.reject(bF)
            }
          }
          onError(FF) {
            this.reject(FF)
          }
          getIdpTask(FF) {
            switch (FF) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return ss;
              case "linkViaPopup":
              case "linkViaRedirect":
                return us;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return As;
              default:
                tF(this.auth, "internal-error")
            }
          }
          resolve(FF) {
            LF(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(FF), this.unregisterAndCleanUp()
          }
          reject(FF) {
            LF(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(FF), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const bs = new qF(2e3, 1e4);
        async function os(FF, cF, IF) {
          const KF = qc(FF);
          fF(FF, cF, FI);
          const sF = Is(KF, IF);
          return new ks(KF, "signInViaPopup", cF, sF).executeNotNull()
        }
        async function rs(FF, cF, IF) {
          const sF = (0, KF.O)(FF);
          fF(sF.auth, cF, FI);
          const AF = Is(sF.auth, IF);
          return new ks(sF.auth, "reauthViaPopup", cF, AF, sF).executeNotNull()
        }
        async function Gs(FF, cF, IF) {
          const sF = (0, KF.O)(FF);
          fF(sF.auth, cF, FI);
          const AF = Is(sF.auth, IF);
          return new ks(sF.auth, "linkViaPopup", cF, AF, sF).executeNotNull()
        }
        class ks extends is {
          constructor(FF, cF, IF, KF, sF) {
            super(FF, cF, KF, sF), this.provider = IF, this.authWindow = null, this.pollId = null, ks.currentPopupAction && ks.currentPopupAction.cancel(), ks.currentPopupAction = this
          }
          async executeNotNull() {
            const FF = await this.execute();
            return eF(FF, this.auth, "internal-error"), FF
          }
          async onExecution() {
            LF(1 === this.filter.length, "Popup operations only handle one event");
            const FF = fK();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], FF), this.authWindow.associatedEvent = FF, this.resolver._originValidation(this.auth).catch((FF => {
              this.reject(FF)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (FF => {
              FF || this.reject(RF(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var FF;
            return (null === (FF = this.authWindow) || void 0 === FF ? void 0 : FF.associatedEvent) || null
          }
          cancel() {
            this.reject(RF(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, ks.currentPopupAction = null
          }
          pollUserCancellation() {
            const FF = () => {
              var cF, IF;
              (null === (IF = null === (cF = this.authWindow) || void 0 === cF ? void 0 : cF.window) || void 0 === IF ? void 0 : IF.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(RF(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(FF, bs.get())
            };
            FF()
          }
        }
        ks.currentPopupAction = null;
        const Qs = "pendingRedirect",
          Ys = new Map;
        class zs extends is {
          constructor(FF, cF) {
            super(FF, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], cF, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let FF = Ys.get(this.auth._key());
            if (!FF) {
              try {
                const cF = await async function(FF, cF) {
                  const IF = ts(cF),
                    KF = Vs(FF);
                  if (!await KF._isAvailable()) return !1;
                  const sF = "true" === await KF._get(IF);
                  return await KF._remove(IF), sF
                }(this.resolver, this.auth) ? await super.execute() : null;
                FF = () => Promise.resolve(cF)
              } catch (cF) {
                FF = () => Promise.reject(cF)
              }
              Ys.set(this.auth._key(), FF)
            }
            return this.bypassAuthState || Ys.set(this.auth._key(), (() => Promise.resolve(null))), FF()
          }
          async onAuthEvent(FF) {
            if ("signInViaRedirect" === FF.type) return super.onAuthEvent(FF);
            if ("unknown" !== FF.type) {
              if (FF.eventId) {
                const cF = await this.auth._redirectUserForId(FF.eventId);
                if (cF) return this.user = cF, super.onAuthEvent(FF);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function Bs(FF, cF) {
          return Vs(FF)._set(ts(cF), "true")
        }

        function Ss(FF, cF) {
          Ys.set(FF._key(), cF)
        }

        function Vs(FF) {
          return Ac(FF._redirectPersistence)
        }

        function ts(FF) {
          return bc(Qs, FF.config.apiKey, FF.name)
        }

        function Rs(FF, cF, IF) {
          return async function(FF, cF, IF) {
            const KF = qc(FF);
            fF(FF, cF, FI), await KF._initializationPromise;
            const sF = Is(KF, IF);
            return await Bs(sF, KF), sF._openRedirect(KF, cF, "signInViaRedirect")
          }(FF, cF, IF)
        }

        function ps(FF, cF, IF) {
          return async function(FF, cF, IF) {
            const sF = (0, KF.O)(FF);
            fF(sF.auth, cF, FI), await sF.auth._initializationPromise;
            const AF = Is(sF.auth, IF);
            await Bs(AF, sF.auth);
            const uF = await Ds(sF);
            return AF._openRedirect(sF.auth, cF, "reauthViaRedirect", uF)
          }(FF, cF, IF)
        }

        function fs(FF, cF, IF) {
          return async function(FF, cF, IF) {
            const sF = (0, KF.O)(FF);
            fF(sF.auth, cF, FI), await sF.auth._initializationPromise;
            const AF = Is(sF.auth, IF);
            await SI(!1, sF, cF.providerId), await Bs(AF, sF.auth);
            const uF = await Ds(sF);
            return AF._openRedirect(sF.auth, cF, "linkViaRedirect", uF)
          }(FF, cF, IF)
        }
        async function Ms(FF, cF) {
          return await qc(FF)._initializationPromise, es(FF, cF, !1)
        }
        async function es(FF, cF) {
          let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const KF = qc(FF),
            sF = Is(KF, cF),
            AF = new zs(KF, sF, IF),
            uF = await AF.execute();
          return uF && !IF && (delete uF.user._redirectEventId, await KF._persistUserIfCurrent(uF.user), await KF._setRedirectUser(null, cF)), uF
        }
        async function Ds(FF) {
          const cF = fK(`${FF.uid}:::`);
          return FF._redirectEventId = cF, await FF.auth._setRedirectUser(FF), await FF.auth._persistUserIfCurrent(FF), cF
        }
        class Ls {
          constructor(FF) {
            this.auth = FF, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(FF) {
            this.consumers.add(FF), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, FF) && (this.sendToConsumer(this.queuedRedirectEvent, FF), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(FF) {
            this.consumers.delete(FF)
          }
          onEvent(FF) {
            if (this.hasEventBeenHandled(FF)) return !1;
            let cF = !1;
            return this.consumers.forEach((IF => {
              this.isEventForConsumer(FF, IF) && (cF = !0, this.sendToConsumer(FF, IF), this.saveEventToCache(FF))
            })), this.hasHandledPotentialRedirect || ! function(FF) {
              switch (FF.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return xs(FF);
                default:
                  return !1
              }
            }(FF) || (this.hasHandledPotentialRedirect = !0, cF || (this.queuedRedirectEvent = FF, cF = !0)), cF
          }
          sendToConsumer(FF, cF) {
            var IF;
            if (FF.error && !xs(FF)) {
              const KF = (null === (IF = FF.error.code) || void 0 === IF ? void 0 : IF.split("auth/")[1]) || "internal-error";
              cF.onError(RF(this.auth, KF))
            } else cF.onAuthEvent(FF)
          }
          isEventForConsumer(FF, cF) {
            const IF = null === cF.eventId || !!FF.eventId && FF.eventId === cF.eventId;
            return cF.filter.includes(FF.type) && IF
          }
          hasEventBeenHandled(FF) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(Cs(FF))
          }
          saveEventToCache(FF) {
            this.cachedEventUids.add(Cs(FF)), this.lastProcessedEventTime = Date.now()
          }
        }

        function Cs(FF) {
          return [FF.type, FF.eventId, FF.sessionId, FF.tenantId].filter((FF => FF)).join("-")
        }

        function xs(FF) {
          let {
            type: cF,
            error: IF
          } = FF;
          return "unknown" === cF && "auth/no-auth-event" === (null === IF || void 0 === IF ? void 0 : IF.code)
        }
        const as = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          qs = /^https?/;
        async function Ps(FF) {
          if (FF.config.emulator) return;
          const {
            authorizedDomains: cF
          } = await async function(FF) {
            return lF(FF, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(FF);
          for (const KF of cF) try {
            if (Ts(KF)) return
          } catch (IF) {}
          tF(FF, "unauthorized-domain")
        }

        function Ts(FF) {
          const cF = CF(),
            {
              protocol: IF,
              hostname: KF
            } = new URL(cF);
          if (FF.startsWith("chrome-extension://")) {
            const sF = new URL(FF);
            return "" === sF.hostname && "" === KF ? "chrome-extension:" === IF && FF.replace("chrome-extension://", "") === cF.replace("chrome-extension://", "") : "chrome-extension:" === IF && sF.hostname === KF
          }
          if (!qs.test(IF)) return !1;
          if (as.test(FF)) return KF === FF;
          const sF = FF.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + sF + "|" + sF + ")$", "i").test(KF)
        }
        const ds = new qF(3e4, 6e4);

        function Xs() {
          const FF = eK().___jsl;
          if (null === FF || void 0 === FF ? void 0 : FF.H)
            for (const cF of Object.keys(FF.H))
              if (FF.H[cF].r = FF.H[cF].r || [], FF.H[cF].L = FF.H[cF].L || [], FF.H[cF].r = [...FF.H[cF].L], FF.CP)
                for (let IF = 0; IF < FF.CP.length; IF++) FF.CP[IF] = null
        }
        let ys = null;

        function ls(FF) {
          return ys = ys || function(FF) {
            return new Promise(((cF, IF) => {
              var KF, sF, AF;

              function uF() {
                Xs(), gapi.load("gapi.iframes", {
                  callback: () => {
                    cF(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    Xs(), IF(RF(FF, "network-request-failed"))
                  },
                  timeout: ds.get()
                })
              }
              if (null === (sF = null === (KF = eK().gapi) || void 0 === KF ? void 0 : KF.iframes) || void 0 === sF ? void 0 : sF.Iframe) cF(gapi.iframes.getContext());
              else {
                if (!(null === (AF = eK().gapi) || void 0 === AF ? void 0 : AF.load)) {
                  const cF = Dc("iframefcb");
                  return eK()[cF] = () => {
                    gapi.load ? uF() : IF(RF(FF, "network-request-failed"))
                  }, ec(`https://apis.google.com/js/api.js?onload=${cF}`).catch((FF => IF(FF)))
                }
                uF()
              }
            })).catch((FF => {
              throw ys = null, FF
            }))
          }(FF), ys
        }
        const Hs = new qF(5e3, 15e3),
          Os = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          Us = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function hs(FF) {
          const cF = FF.config;
          eF(cF.authDomain, FF, "auth-domain-config-required");
          const IF = cF.emulator ? PF(cF, "emulator/auth/iframe") : `https://${FF.config.authDomain}/__/auth/iframe`,
            AF = {
              apiKey: cF.apiKey,
              appName: FF.name,
              v: sF.f
            },
            uF = Us.get(FF.config.apiHost);
          uF && (AF.eid = uF);
          const iF = FF._getFrameworks();
          return iF.length && (AF.fw = iF.join(",")), `${IF}?${(0,KF.hb)(AF).slice(1)}`
        }
        const ms = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class ns {
          constructor(FF) {
            this.window = FF, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (FF) {}
          }
        }

        function Zs(FF, cF, IF) {
          let sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            AF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const uF = Math.max((window.screen.availHeight - AF) / 2, 0).toString(),
            iF = Math.max((window.screen.availWidth - sF) / 2, 0).toString();
          let bF = "";
          const oF = Object.assign(Object.assign({}, ms), {
              width: sF.toString(),
              height: AF.toString(),
              top: uF,
              left: iF
            }),
            rF = (0, KF.R)().toLowerCase();
          IF && (bF = Qc(rF) ? "_blank" : IF), Gc(rF) && (cF = cF || "http://localhost", oF.scrollbars = "yes");
          const GF = Object.entries(oF).reduce(((FF, cF) => {
            let [IF, KF] = cF;
            return `${FF}${IF}=${KF},`
          }), "");
          if (function() {
              var FF;
              return Sc(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, KF.R)()) && !!(null === (FF = window.navigator) || void 0 === FF ? void 0 : FF.standalone)
            }(rF) && "_self" !== bF) return function(FF, cF) {
            const IF = document.createElement("a");
            IF.href = FF, IF.target = cF;
            const KF = document.createEvent("MouseEvent");
            KF.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), IF.dispatchEvent(KF)
          }(cF || "", bF), new ns(null);
          const kF = window.open(cF || "", bF, GF);
          eF(kF, FF, "popup-blocked");
          try {
            kF.focus()
          } catch (QF) {}
          return new ns(kF)
        }
        const Ns = "__/auth/handler",
          ws = "emulator/auth/handler",
          Es = encodeURIComponent("fac");
        async function gs(FF, cF, IF, AF, uF, iF) {
            eF(FF.config.authDomain, FF, "auth-domain-config-required"), eF(FF.config.apiKey, FF, "invalid-api-key");
            const bF = {
              apiKey: FF.config.apiKey,
              appName: FF.name,
              authType: IF,
              redirectUrl: AF,
              v: sF.f,
              eventId: uF
            };
            if (cF instanceof FI) {
              cF.setDefaultLanguage(FF.languageCode), bF.providerId = cF.providerId || "", (0, KF.X)(cF.getCustomParameters()) || (bF.customParameters = JSON.stringify(cF.getCustomParameters()));
              for (const [FF, cF] of Object.entries(iF || {})) bF[FF] = cF
            }
            if (cF instanceof cI) {
              const FF = cF.getScopes().filter((FF => "" !== FF));
              FF.length > 0 && (bF.scopes = FF.join(","))
            }
            FF.tenantId && (bF.tid = FF.tenantId);
            const oF = bF;
            for (const KF of Object.keys(oF)) void 0 === oF[KF] && delete oF[KF];
            const rF = await FF._getAppCheckToken(),
              GF = rF ? `#${Es}=${encodeURIComponent(rF)}` : "";
            return `${function(FF){let{config:cF}=FF;if(!cF.emulator)return`
            https: //${cF.authDomain}/${Ns}`;return PF(cF,ws)}(FF)}?${(0,KF.hb)(oF).slice(1)}${GF}`}const Ws="webStorageSupport";const vs=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=RK,this._completeRedirectFn=es,this._overrideRedirectResult=Ss}async _openPopup(FF,cF,IF,KF){var sF;LF(null===(sF=this.eventManagers[FF._key()])||void 0===sF?void 0:sF.manager,"_initialize() not called before _openPopup()");return Zs(FF,await gs(FF,cF,IF,CF(),KF),fK())}async _openRedirect(FF,cF,IF,KF){await this._originValidation(FF);return function(FF){eK().location.href=FF}(await gs(FF,cF,IF,CF(),KF)),new Promise((()=>{}))}_initialize(FF){const cF=FF._key();if(this.eventManagers[cF]){const{manager:FF,promise:IF}=this.eventManagers[cF];return FF?Promise.resolve(FF):(LF(IF,"If manager is not set, promise should be"),IF)}const IF=this.initAndGetManager(FF);return this.eventManagers[cF]={promise:IF},IF.catch((()=>{delete this.eventManagers[cF]})),IF}async initAndGetManager(FF){const cF=await async function(FF){const cF=await ls(FF),IF=eK().gapi;return eF(IF,FF,"internal-error"),cF.open({where:document.body,url:hs(FF),messageHandlersFilter:IF.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Os,dontclear:!0},(cF=>new Promise((async(IF,KF)=>{await cF.restyle({setHideOnLeave:!1});const sF=RF(FF,"network-request-failed"),AF=eK().setTimeout((()=>{KF(sF)}),Hs.get());function uF(){eK().clearTimeout(AF),IF(cF)}cF.ping(uF).then(uF,(()=>{KF(sF)}))}))))}(FF),IF=new Ls(FF);return cF.register("authEvent",(cF=>{eF(null===cF||void 0===cF?void 0:cF.authEvent,FF,"invalid-auth-event");return{status:IF.onEvent(cF.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[FF._key()]={manager:IF},this.iframes[FF._key()]=cF,IF}_isIframeWebStorageSupported(FF,cF){this.iframes[FF._key()].send(Ws,{type:Ws},(IF=>{var KF;const sF=null===(KF=null===IF||void 0===IF?void 0:IF[0])||void 0===KF?void 0:KF[Ws];void 0!==sF&&cF(!!sF),tF(FF,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(FF){const cF=FF._key();return this.originValidationPromises[cF]||(this.originValidationPromises[cF]=Ps(FF)),this.originValidationPromises[cF]}get _shouldInitProactively(){return Vc()||kc()||Sc()}};class FA{constructor(FF){this.factorId=FF}_process(FF,cF,IF){switch(cF.type){case"enroll":return this._finalizeEnroll(FF,cF.credential,IF);case"signin":return this._finalizeSignIn(FF,cF.credential);default:return DF("unexpected MultiFactorSessionType")}}}class cA extends FA{constructor(FF){super("phone"),this.credential=FF}static _fromCredential(FF){return new cA(FF)}_finalizeEnroll(FF,cF,IF){return function(FF,cF){return lF(FF,"POST","/v2/accounts/mfaEnrollment:finalize",yF(FF,cF))}(FF,{idToken:cF,displayName:IF,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(FF,cF){return function(FF,cF){return lF(FF,"POST","/v2/accounts/mfaSignIn:finalize",yF(FF,cF))}(FF,{mfaPendingCredential:cF,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class IA{constructor(){}static assertion(FF){return cA._fromCredential(FF)}}IA.FACTOR_ID="phone";class KA{static assertionForEnrollment(FF,cF){return sA._fromSecret(FF,cF)}static assertionForSignIn(FF,cF){return sA._fromEnrollmentId(FF,cF)}static async generateSecret(FF){const cF=FF;eF("undefined"!==typeof cF.auth,"internal-error");const IF=await(KF=cF.auth,sF={idToken:cF.credential,totpEnrollmentInfo:{}},lF(KF,"POST","/v2/accounts/mfaEnrollment:start",yF(KF,sF)));var KF,sF;return AA._fromStartTotpMfaEnrollmentResponse(IF,cF.auth)}}KA.FACTOR_ID="totp";class sA extends FA{constructor(FF,cF,IF){super("totp"),this.otp=FF,this.enrollmentId=cF,this.secret=IF}static _fromSecret(FF,cF){return new sA(cF,void 0,FF)}static _fromEnrollmentId(FF,cF){return new sA(cF,FF)}async _finalizeEnroll(FF,cF,IF){return eF("undefined"!==typeof this.secret,FF,"argument-error"),function(FF,cF){return lF(FF,"POST","/v2/accounts/mfaEnrollment:finalize",yF(FF,cF))}(FF,{idToken:cF,displayName:IF,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(FF,cF){eF(void 0!==this.enrollmentId&&void 0!==this.otp,FF,"argument-error");const IF={verificationCode:this.otp};return function(FF,cF){return lF(FF,"POST","/v2/accounts/mfaSignIn:finalize",yF(FF,cF))}(FF,{mfaPendingCredential:cF,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:IF})}}class AA{constructor(FF,cF,IF,KF,sF,AF,uF){this.sessionInfo=AF,this.auth=uF,this.secretKey=FF,this.hashingAlgorithm=cF,this.codeLength=IF,this.codeIntervalSeconds=KF,this.enrollmentCompletionDeadline=sF}static _fromStartTotpMfaEnrollmentResponse(FF,cF){return new AA(FF.totpSessionInfo.sharedSecretKey,FF.totpSessionInfo.hashingAlgorithm,FF.totpSessionInfo.verificationCodeLength,FF.totpSessionInfo.periodSec,new Date(FF.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),FF.totpSessionInfo.sessionInfo,cF)}_makeTotpVerificationInfo(FF){return{sessionInfo:this.sessionInfo,verificationCode:FF}}generateQrCodeUrl(FF,cF){var IF;let KF=!1;return(uA(FF)||uA(cF))&&(KF=!0),KF&&(uA(FF)&&(FF=(null===(IF=this.auth.currentUser)||void 0===IF?void 0:IF.email)||"unknownuser"),uA(cF)&&(cF=this.auth.name)),`otpauth://totp/${cF}:${FF}?secret=${this.secretKey}&issuer=${cF}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function uA(FF){return"undefined"===typeof FF||0===(null===FF||void 0===FF?void 0:FF.length)}var iA="@firebase/auth",bA="0.23.2";class oA{constructor(FF){this.auth=FF,this.internalListeners=new Map}getUid(){var FF;return this.assertAuthConfigured(),(null===(FF=this.auth.currentUser)||void 0===FF?void 0:FF.uid)||null}async getToken(FF){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(FF)}}addAuthTokenListener(FF){if(this.assertAuthConfigured(),this.internalListeners.has(FF))return;const cF=this.auth.onIdTokenChanged((cF=>{FF((null===cF||void 0===cF?void 0:cF.stsTokenManager.accessToken)||null)}));this.internalListeners.set(FF,cF),this.updateProactiveRefresh()}removeAuthTokenListener(FF){this.assertAuthConfigured();const cF=this.internalListeners.get(FF);cF&&(this.internalListeners.delete(FF),cF(),this.updateProactiveRefresh())}assertAuthConfigured(){eF(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const rA=(0,KF.K)("authIdTokenMaxAge")||300;let GA=null;const kA=FF=>async cF=>{const IF=cF&&await cF.getIdTokenResult(),KF=IF&&((new Date).getTime()-Date.parse(IF.issuedAtTime))/1e3;if(KF&&KF>rA)return;const sF=null===IF||void 0===IF?void 0:IF.token;GA!==sF&&(GA=sF,await fetch(FF,{method:sF?"POST":"DELETE",headers:sF?{Authorization:`Bearer ${sF}`}:{}}))};function QA(){let FF=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,sF.I)();const cF=(0,sF.u)(FF,"auth");if(cF.isInitialized())return cF.getImmediate();const IF=Tc(FF,{popupRedirectResolver:vs,persistence:[yK,VK,RK]}),AF=(0,KF.K)("authTokenSyncURL");if(AF){const FF=kA(AF);sK(IF,FF,(()=>FF(IF.currentUser))),KK(IF,(cF=>FF(cF)))}const uF=(0,KF.G)("auth");return uF&&dc(IF,`http://${uF}`),IF}var YA;YA="Browser",(0,sF.y)(new iF.f("auth",((FF,cF)=>{let{options:IF}=cF;const KF=FF.getProvider("app").getImmediate(),sF=FF.getProvider("heartbeat"),AF=FF.getProvider("app-check-internal"),{apiKey:uF,authDomain:iF}=KF.options;eF(uF&&!uF.includes(":"),"invalid-api-key",{appName:KF.name});const bF={apiKey:uF,authDomain:iF,clientPlatform:YA,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:tc(YA)},oF=new ac(KF,sF,AF,bF);return function(FF,cF){const IF=(null===cF||void 0===cF?void 0:cF.persistence)||[],KF=(Array.isArray(IF)?IF:[IF]).map(Ac);(null===cF||void 0===cF?void 0:cF.errorMap)&&FF._updateErrorMap(cF.errorMap),FF._initializeWithPersistence(KF,null===cF||void 0===cF?void 0:cF.popupRedirectResolver)}(oF,IF),oF}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((FF,cF,IF)=>{FF.getProvider("auth-internal").initialize()}))),(0,sF.y)(new iF.f("auth-internal",(FF=>(FF=>new oA(FF))(qc(FF.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,sF.Q)(iA,bA,function(FF){switch(FF){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(YA)),(0,sF.Q)(iA,bA,"esm2017")}};Object.freeze(modules);for(const FF in modules)Object.freeze(modules[FF]);