/*! For license information please see awn0ps.347.ddd7b89c.chunk.js.LICENSE.txt */
export const id = 347;
export const ids = [347];
export const modules = {
    43647: (ww, Pw, Uw) => {
        Uw.r(Pw), Uw.d(Pw, {
          ActionCodeOperation: () => ew,
          ActionCodeURL: () => NP,
          AuthCredential: () => vP,
          AuthErrorCodes: () => gw,
          EmailAuthCredential: () => JP,
          EmailAuthProvider: () => wU,
          FacebookAuthProvider: () => DU,
          FactorId: () => ow,
          GithubAuthProvider: () => jU,
          GoogleAuthProvider: () => uU,
          OAuthCredential: () => rP,
          OAuthProvider: () => FU,
          OperationType: () => tw,
          PhoneAuthCredential: () => XP,
          PhoneAuthProvider: () => UD,
          PhoneMultiFactorGenerator: () => Pu,
          ProviderId: () => Lw,
          RecaptchaVerifier: () => rF,
          SAMLAuthProvider: () => oU,
          SignInMethod: () => Kw,
          TotpMultiFactorGenerator: () => Uu,
          TotpSecret: () => Du,
          TwitterAuthProvider: () => LU,
          applyActionCode: () => YU,
          beforeAuthStateChanged: () => uF,
          browserLocalPersistence: () => sF,
          browserPopupRedirectResolver: () => ND,
          browserSessionPersistence: () => AF,
          checkActionCode: () => SU,
          confirmPasswordReset: () => zU,
          connectAuthEmulator: () => kP,
          createUserWithEmailAndPassword: () => kU,
          debugErrorMap: () => hw,
          deleteUser: () => KF,
          fetchSignInMethodsForEmail: () => yU,
          getAdditionalUserInfo: () => PF,
          getAuth: () => eu,
          getIdToken: () => Jw,
          getIdTokenResult: () => Vw,
          getMultiFactorResolver: () => QF,
          getRedirectResult: () => dD,
          inMemoryPersistence: () => oP,
          indexedDBLocalPersistence: () => GF,
          initializeAuth: () => iP,
          initializeRecaptchaConfig: () => FF,
          isSignInWithEmailLink: () => vU,
          linkWithCredential: () => lU,
          linkWithPhoneNumber: () => NF,
          linkWithPopup: () => eD,
          linkWithRedirect: () => lD,
          multiFactor: () => ZF,
          onAuthStateChanged: () => jF,
          onIdTokenChanged: () => DF,
          parseActionCodeURL: () => bP,
          prodErrorMap: () => Ew,
          reauthenticateWithCredential: () => dU,
          reauthenticateWithPhoneNumber: () => bF,
          reauthenticateWithPopup: () => tD,
          reauthenticateWithRedirect: () => AD,
          reload: () => PP,
          sendEmailVerification: () => RU,
          sendPasswordResetEmail: () => BU,
          sendSignInLinkToEmail: () => GU,
          setPersistence: () => UF,
          signInAnonymously: () => QU,
          signInWithCredential: () => AU,
          signInWithCustomToken: () => HU,
          signInWithEmailAndPassword: () => xU,
          signInWithEmailLink: () => CU,
          signInWithPhoneNumber: () => XF,
          signInWithPopup: () => KD,
          signInWithRedirect: () => aD,
          signOut: () => LF,
          unlink: () => gU,
          updateCurrentUser: () => oF,
          updateEmail: () => TU,
          updatePassword: () => JU,
          updatePhoneNumber: () => PD,
          updateProfile: () => cU,
          useDeviceLanguage: () => pF,
          verifyBeforeUpdateEmail: () => OU,
          verifyPasswordResetCode: () => iU
        });
        var Fw = Uw(43630),
          Dw = Uw(43623);

        function uw(ww, Pw) {
          var Uw = {};
          for (var Fw in ww) Object.prototype.hasOwnProperty.call(ww, Fw) && Pw.indexOf(Fw) < 0 && (Uw[Fw] = ww[Fw]);
          if (null != ww && "function" === typeof Object.getOwnPropertySymbols) {
            var Dw = 0;
            for (Fw = Object.getOwnPropertySymbols(ww); Dw < Fw.length; Dw++) Pw.indexOf(Fw[Dw]) < 0 && Object.prototype.propertyIsEnumerable.call(ww, Fw[Dw]) && (Uw[Fw[Dw]] = ww[Fw[Dw]])
          }
          return Uw
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var jw = Uw(43634),
          pw = Uw(43626);
        const ow = {
            PHONE: "phone",
            TOTP: "totp"
          },
          Lw = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          Kw = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          tw = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          ew = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function Qw() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const hw = function() {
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
          Ew = Qw,
          Zw = new Fw.f("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          gw = {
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
          Ww = new jw.g("@firebase/auth");

        function nw(ww) {
          if (Ww.logLevel <= jw.d.ERROR) {
            for (var Pw = arguments.length, Uw = new Array(Pw > 1 ? Pw - 1 : 0), Fw = 1; Fw < Pw; Fw++) Uw[Fw - 1] = arguments[Fw];
            Ww.error(`Auth (${Dw.f}): ${ww}`, ...Uw)
          }
        }

        function sw(ww) {
          for (var Pw = arguments.length, Uw = new Array(Pw > 1 ? Pw - 1 : 0), Fw = 1; Fw < Pw; Fw++) Uw[Fw - 1] = arguments[Fw];
          throw dw(ww, ...Uw)
        }

        function aw(ww) {
          for (var Pw = arguments.length, Uw = new Array(Pw > 1 ? Pw - 1 : 0), Fw = 1; Fw < Pw; Fw++) Uw[Fw - 1] = arguments[Fw];
          return dw(ww, ...Uw)
        }

        function Aw(ww, Pw, Uw) {
          const Dw = Object.assign(Object.assign({}, Ew()), {
            [Pw]: Uw
          });
          return new Fw.f("auth", "Firebase", Dw).create(Pw, {
            appName: ww.name
          })
        }

        function lw(ww, Pw, Uw) {
          if (!(Pw instanceof Uw)) throw Uw.name !== Pw.constructor.name && sw(ww, "argument-error"), Aw(ww, "argument-error", `Type of ${Pw.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function dw(ww) {
          for (var Pw = arguments.length, Uw = new Array(Pw > 1 ? Pw - 1 : 0), Fw = 1; Fw < Pw; Fw++) Uw[Fw - 1] = arguments[Fw];
          if ("string" !== typeof ww) {
            const Pw = Uw[0],
              Fw = [...Uw.slice(1)];
            return Fw[0] && (Fw[0].appName = ww.name), ww._errorFactory.create(Pw, ...Fw)
          }
          return Zw.create(ww, ...Uw)
        }

        function Hw(ww, Pw) {
          if (!ww) {
            for (var Uw = arguments.length, Fw = new Array(Uw > 2 ? Uw - 2 : 0), Dw = 2; Dw < Uw; Dw++) Fw[Dw - 2] = arguments[Dw];
            throw dw(Pw, ...Fw)
          }
        }

        function qw(ww) {
          const Pw = "INTERNAL ASSERTION FAILED: " + ww;
          throw nw(Pw), new Error(Pw)
        }

        function Mw(ww, Pw) {
          ww || qw(Pw)
        }

        function mw() {
          var ww;
          return "undefined" !== typeof self && (null === (ww = self.location) || void 0 === ww ? void 0 : ww.href) || ""
        }

        function fw() {
          return "http:" === Bw() || "https:" === Bw()
        }

        function Bw() {
          var ww;
          return "undefined" !== typeof self && (null === (ww = self.location) || void 0 === ww ? void 0 : ww.protocol) || null
        }
        class zw {
          constructor(ww, Pw) {
            this.shortDelay = ww, this.longDelay = Pw, Mw(Pw > ww, "Short delay should be less than long delay!"), this.isMobile = (0, Fw.$)() || (0, Fw.ab)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (fw() || (0, Fw.N)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function Yw(ww, Pw) {
          Mw(ww.emulator, "Emulator should always be set here");
          const {
            url: Uw
          } = ww.emulator;
          return Pw ? `${Uw}${Pw.startsWith("/")?Pw.slice(1):Pw}` : Uw
        }
        class Sw {
          static initialize(ww, Pw, Uw) {
            this.fetchImpl = ww, Pw && (this.headersImpl = Pw), Uw && (this.responseImpl = Uw)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void qw("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void qw("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void qw("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const iw = {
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
          kw = new zw(3e4, 6e4);

        function xw(ww, Pw) {
          return ww.tenantId && !Pw.tenantId ? Object.assign(Object.assign({}, Pw), {
            tenantId: ww.tenantId
          }) : Pw
        }
        async function Gw(ww, Pw, Uw, Dw) {
          return vw(ww, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let uw = {},
              jw = {};
            Dw && ("GET" === Pw ? jw = Dw : uw = {
              body: JSON.stringify(Dw)
            });
            const pw = (0, Fw.fb)(Object.assign({
                key: ww.config.apiKey
              }, jw)).slice(1),
              ow = await ww._getAdditionalHeaders();
            return ow["Content-Type"] = "application/json", ww.languageCode && (ow["X-Firebase-Locale"] = ww.languageCode), Sw.fetch()(yw(ww, ww.config.apiHost, Uw, pw), Object.assign({
              method: Pw,
              headers: ow,
              referrerPolicy: "no-referrer"
            }, uw))
          }))
        }
        async function vw(ww, Pw, Uw) {
          ww._canInitEmulator = !1;
          const Dw = Object.assign(Object.assign({}, iw), Pw);
          try {
            const Pw = new Rw(ww),
              Fw = await Promise.race([Uw(), Pw.promise]);
            Pw.clearNetworkTimeout();
            const uw = await Fw.json();
            if ("needConfirmation" in uw) throw Ow(ww, "account-exists-with-different-credential", uw);
            if (Fw.ok && !("errorMessage" in uw)) return uw;
            {
              const Pw = Fw.ok ? uw.errorMessage : uw.error.message,
                [Uw, jw] = Pw.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === Uw) throw Ow(ww, "credential-already-in-use", uw);
              if ("EMAIL_EXISTS" === Uw) throw Ow(ww, "email-already-in-use", uw);
              if ("USER_DISABLED" === Uw) throw Ow(ww, "user-disabled", uw);
              const pw = Dw[Uw] || Uw.toLowerCase().replace(/[_\s]+/g, "-");
              if (jw) throw Aw(ww, pw, jw);
              sw(ww, pw)
            }
          } catch (uw) {
            if (uw instanceof Fw.j) throw uw;
            sw(ww, "network-request-failed", {
              message: String(uw)
            })
          }
        }
        async function Cw(ww, Pw, Uw, Fw) {
          let Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const uw = await Gw(ww, Pw, Uw, Fw, Dw);
          return "mfaPendingCredential" in uw && sw(ww, "multi-factor-auth-required", {
            _serverResponse: uw
          }), uw
        }

        function yw(ww, Pw, Uw, Fw) {
          const Dw = `${Pw}${Uw}?${Fw}`;
          return ww.config.emulator ? Yw(ww.config, Dw) : `${ww.config.apiScheme}://${Dw}`
        }
        class Rw {
          constructor(ww) {
            this.auth = ww, this.timer = null, this.promise = new Promise(((ww, Pw) => {
              this.timer = setTimeout((() => Pw(aw(this.auth, "network-request-failed"))), kw.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function Ow(ww, Pw, Uw) {
          const Fw = {
            appName: ww.name
          };
          Uw.email && (Fw.email = Uw.email), Uw.phoneNumber && (Fw.phoneNumber = Uw.phoneNumber);
          const Dw = aw(ww, Pw, Fw);
          return Dw.customData._tokenResponse = Uw, Dw
        }

        function Tw(ww) {
          if (ww) try {
            const Pw = new Date(Number(ww));
            if (!isNaN(Pw.getTime())) return Pw.toUTCString()
          } catch (Pw) {}
        }

        function Jw(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, Fw.K)(ww).getIdToken(Pw)
        }
        async function Vw(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const Uw = (0, Fw.K)(ww),
            Dw = await Uw.getIdToken(Pw),
            uw = Iw(Dw);
          Hw(uw && uw.exp && uw.auth_time && uw.iat, Uw.auth, "internal-error");
          const jw = "object" === typeof uw.firebase ? uw.firebase : void 0,
            pw = null === jw || void 0 === jw ? void 0 : jw.sign_in_provider;
          return {
            claims: uw,
            token: Dw,
            authTime: Tw(rw(uw.auth_time)),
            issuedAtTime: Tw(rw(uw.iat)),
            expirationTime: Tw(rw(uw.exp)),
            signInProvider: pw || null,
            signInSecondFactor: (null === jw || void 0 === jw ? void 0 : jw.sign_in_second_factor) || null
          }
        }

        function rw(ww) {
          return 1e3 * Number(ww)
        }

        function Iw(ww) {
          const [Pw, Uw, Dw] = ww.split(".");
          if (void 0 === Pw || void 0 === Uw || void 0 === Dw) return nw("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const ww = (0, Fw.o)(Uw);
            return ww ? JSON.parse(ww) : (nw("Failed to decode base64 JWT payload"), null)
          } catch (uw) {
            return nw("Caught error parsing JWT payload as JSON", null === uw || void 0 === uw ? void 0 : uw.toString()), null
          }
        }
        async function Xw(ww, Pw) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return Pw;
          try {
            return await Pw
          } catch (Uw) {
            throw Uw instanceof Fw.j && function(ww) {
              let {
                code: Pw
              } = ww;
              return "auth/user-disabled" === Pw || "auth/user-token-expired" === Pw
            }(Uw) && ww.auth.currentUser === ww && await ww.auth.signOut(), Uw
          }
        }
        class Nw {
          constructor(ww) {
            this.user = ww, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(ww) {
            var Pw;
            if (ww) {
              const ww = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), ww
            } {
              this.errorBackoff = 3e4;
              const ww = (null !== (Pw = this.user.stsTokenManager.expirationTime) && void 0 !== Pw ? Pw : 0) - Date.now() - 3e5;
              return Math.max(0, ww)
            }
          }
          schedule() {
            let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const Pw = this.getInterval(ww);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), Pw)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (ww) {
              return void("auth/network-request-failed" === (null === ww || void 0 === ww ? void 0 : ww.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class bw {
          constructor(ww, Pw) {
            this.createdAt = ww, this.lastLoginAt = Pw, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = Tw(this.lastLoginAt), this.creationTime = Tw(this.createdAt)
          }
          _copy(ww) {
            this.createdAt = ww.createdAt, this.lastLoginAt = ww.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function wP(ww) {
          var Pw;
          const Uw = ww.auth,
            Fw = await ww.getIdToken(),
            Dw = await Xw(ww, async function(ww, Pw) {
              return Gw(ww, "POST", "/v1/accounts:lookup", Pw)
            }(Uw, {
              idToken: Fw
            }));
          Hw(null === Dw || void 0 === Dw ? void 0 : Dw.users.length, Uw, "internal-error");
          const jw = Dw.users[0];
          ww._notifyReloadListener(jw);
          const pw = (null === (Pw = jw.providerUserInfo) || void 0 === Pw ? void 0 : Pw.length) ? jw.providerUserInfo.map((ww => {
            var {
              providerId: Pw
            } = ww, Uw = uw(ww, ["providerId"]);
            return {
              providerId: Pw,
              uid: Uw.rawId || "",
              displayName: Uw.displayName || null,
              email: Uw.email || null,
              phoneNumber: Uw.phoneNumber || null,
              photoURL: Uw.photoUrl || null
            }
          })) : [];
          const ow = (Lw = ww.providerData, Kw = pw, [...Lw.filter((ww => !Kw.some((Pw => Pw.providerId === ww.providerId)))), ...Kw]);
          var Lw, Kw;
          const tw = ww.isAnonymous,
            ew = !(ww.email && jw.passwordHash) && !(null === ow || void 0 === ow ? void 0 : ow.length),
            Qw = !!tw && ew,
            hw = {
              uid: jw.localId,
              displayName: jw.displayName || null,
              photoURL: jw.photoUrl || null,
              email: jw.email || null,
              emailVerified: jw.emailVerified || !1,
              phoneNumber: jw.phoneNumber || null,
              tenantId: jw.tenantId || null,
              providerData: ow,
              metadata: new bw(jw.createdAt, jw.lastLoginAt),
              isAnonymous: Qw
            };
          Object.assign(ww, hw)
        }
        async function PP(ww) {
          const Pw = (0, Fw.K)(ww);
          await wP(Pw), await Pw.auth._persistUserIfCurrent(Pw), Pw.auth._notifyListenersIfCurrent(Pw)
        }
        class UP {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(ww) {
            Hw(ww.idToken, "internal-error"), Hw("undefined" !== typeof ww.idToken, "internal-error"), Hw("undefined" !== typeof ww.refreshToken, "internal-error");
            const Pw = "expiresIn" in ww && "undefined" !== typeof ww.expiresIn ? Number(ww.expiresIn) : function(ww) {
              const Pw = Iw(ww);
              return Hw(Pw, "internal-error"), Hw("undefined" !== typeof Pw.exp, "internal-error"), Hw("undefined" !== typeof Pw.iat, "internal-error"), Number(Pw.exp) - Number(Pw.iat)
            }(ww.idToken);
            this.updateTokensAndExpiration(ww.idToken, ww.refreshToken, Pw)
          }
          async getToken(ww) {
            let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return Hw(!this.accessToken || this.refreshToken, ww, "user-token-expired"), Pw || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(ww, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(ww, Pw) {
            const {
              accessToken: Uw,
              refreshToken: Dw,
              expiresIn: uw
            } = await async function(ww, Pw) {
              const Uw = await vw(ww, {}, (async () => {
                const Uw = (0, Fw.fb)({
                    grant_type: "refresh_token",
                    refresh_token: Pw
                  }).slice(1),
                  {
                    tokenApiHost: Dw,
                    apiKey: uw
                  } = ww.config,
                  jw = yw(ww, Dw, "/v1/token", `key=${uw}`),
                  pw = await ww._getAdditionalHeaders();
                return pw["Content-Type"] = "application/x-www-form-urlencoded", Sw.fetch()(jw, {
                  method: "POST",
                  headers: pw,
                  body: Uw
                })
              }));
              return {
                accessToken: Uw.access_token,
                expiresIn: Uw.expires_in,
                refreshToken: Uw.refresh_token
              }
            }(ww, Pw);
            this.updateTokensAndExpiration(Uw, Dw, Number(uw))
          }
          updateTokensAndExpiration(ww, Pw, Uw) {
            this.refreshToken = Pw || null, this.accessToken = ww || null, this.expirationTime = Date.now() + 1e3 * Uw
          }
          static fromJSON(ww, Pw) {
            const {
              refreshToken: Uw,
              accessToken: Fw,
              expirationTime: Dw
            } = Pw, uw = new UP;
            return Uw && (Hw("string" === typeof Uw, "internal-error", {
              appName: ww
            }), uw.refreshToken = Uw), Fw && (Hw("string" === typeof Fw, "internal-error", {
              appName: ww
            }), uw.accessToken = Fw), Dw && (Hw("number" === typeof Dw, "internal-error", {
              appName: ww
            }), uw.expirationTime = Dw), uw
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(ww) {
            this.accessToken = ww.accessToken, this.refreshToken = ww.refreshToken, this.expirationTime = ww.expirationTime
          }
          _clone() {
            return Object.assign(new UP, this.toJSON())
          }
          _performRefresh() {
            return qw("not implemented")
          }
        }

        function FP(ww, Pw) {
          Hw("string" === typeof ww || "undefined" === typeof ww, "internal-error", {
            appName: Pw
          })
        }
        class DP {
          constructor(ww) {
            var {
              uid: Pw,
              auth: Uw,
              stsTokenManager: Fw
            } = ww, Dw = uw(ww, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new Nw(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = Pw, this.auth = Uw, this.stsTokenManager = Fw, this.accessToken = Fw.accessToken, this.displayName = Dw.displayName || null, this.email = Dw.email || null, this.emailVerified = Dw.emailVerified || !1, this.phoneNumber = Dw.phoneNumber || null, this.photoURL = Dw.photoURL || null, this.isAnonymous = Dw.isAnonymous || !1, this.tenantId = Dw.tenantId || null, this.providerData = Dw.providerData ? [...Dw.providerData] : [], this.metadata = new bw(Dw.createdAt || void 0, Dw.lastLoginAt || void 0)
          }
          async getIdToken(ww) {
            const Pw = await Xw(this, this.stsTokenManager.getToken(this.auth, ww));
            return Hw(Pw, this.auth, "internal-error"), this.accessToken !== Pw && (this.accessToken = Pw, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), Pw
          }
          getIdTokenResult(ww) {
            return Vw(this, ww)
          }
          reload() {
            return PP(this)
          }
          _assign(ww) {
            this !== ww && (Hw(this.uid === ww.uid, this.auth, "internal-error"), this.displayName = ww.displayName, this.photoURL = ww.photoURL, this.email = ww.email, this.emailVerified = ww.emailVerified, this.phoneNumber = ww.phoneNumber, this.isAnonymous = ww.isAnonymous, this.tenantId = ww.tenantId, this.providerData = ww.providerData.map((ww => Object.assign({}, ww))), this.metadata._copy(ww.metadata), this.stsTokenManager._assign(ww.stsTokenManager))
          }
          _clone(ww) {
            const Pw = new DP(Object.assign(Object.assign({}, this), {
              auth: ww,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return Pw.metadata._copy(this.metadata), Pw
          }
          _onReload(ww) {
            Hw(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = ww, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(ww) {
            this.reloadListener ? this.reloadListener(ww) : this.reloadUserInfo = ww
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(ww) {
            let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              Uw = !1;
            ww.idToken && ww.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(ww), Uw = !0), Pw && await wP(this), await this.auth._persistUserIfCurrent(this), Uw && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const ww = await this.getIdToken();
            return await Xw(this, async function(ww, Pw) {
              return Gw(ww, "POST", "/v1/accounts:delete", Pw)
            }(this.auth, {
              idToken: ww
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
              providerData: this.providerData.map((ww => Object.assign({}, ww))),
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
          static _fromJSON(ww, Pw) {
            var Uw, Fw, Dw, uw, jw, pw, ow, Lw;
            const Kw = null !== (Uw = Pw.displayName) && void 0 !== Uw ? Uw : void 0,
              tw = null !== (Fw = Pw.email) && void 0 !== Fw ? Fw : void 0,
              ew = null !== (Dw = Pw.phoneNumber) && void 0 !== Dw ? Dw : void 0,
              Qw = null !== (uw = Pw.photoURL) && void 0 !== uw ? uw : void 0,
              hw = null !== (jw = Pw.tenantId) && void 0 !== jw ? jw : void 0,
              Ew = null !== (pw = Pw._redirectEventId) && void 0 !== pw ? pw : void 0,
              Zw = null !== (ow = Pw.createdAt) && void 0 !== ow ? ow : void 0,
              gw = null !== (Lw = Pw.lastLoginAt) && void 0 !== Lw ? Lw : void 0,
              {
                uid: Ww,
                emailVerified: nw,
                isAnonymous: sw,
                providerData: aw,
                stsTokenManager: Aw
              } = Pw;
            Hw(Ww && Aw, ww, "internal-error");
            const lw = UP.fromJSON(this.name, Aw);
            Hw("string" === typeof Ww, ww, "internal-error"), FP(Kw, ww.name), FP(tw, ww.name), Hw("boolean" === typeof nw, ww, "internal-error"), Hw("boolean" === typeof sw, ww, "internal-error"), FP(ew, ww.name), FP(Qw, ww.name), FP(hw, ww.name), FP(Ew, ww.name), FP(Zw, ww.name), FP(gw, ww.name);
            const dw = new DP({
              uid: Ww,
              auth: ww,
              email: tw,
              emailVerified: nw,
              displayName: Kw,
              isAnonymous: sw,
              photoURL: Qw,
              phoneNumber: ew,
              tenantId: hw,
              stsTokenManager: lw,
              createdAt: Zw,
              lastLoginAt: gw
            });
            return aw && Array.isArray(aw) && (dw.providerData = aw.map((ww => Object.assign({}, ww)))), Ew && (dw._redirectEventId = Ew), dw
          }
          static async _fromIdTokenResponse(ww, Pw) {
            let Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const Fw = new UP;
            Fw.updateFromServerResponse(Pw);
            const Dw = new DP({
              uid: Pw.localId,
              auth: ww,
              stsTokenManager: Fw,
              isAnonymous: Uw
            });
            return await wP(Dw), Dw
          }
        }
        const uP = new Map;

        function jP(ww) {
          Mw(ww instanceof Function, "Expected a class definition");
          let Pw = uP.get(ww);
          return Pw ? (Mw(Pw instanceof ww, "Instance stored in cache mismatched with class"), Pw) : (Pw = new ww, uP.set(ww, Pw), Pw)
        }
        class pP {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(ww, Pw) {
            this.storage[ww] = Pw
          }
          async _get(ww) {
            const Pw = this.storage[ww];
            return void 0 === Pw ? null : Pw
          }
          async _remove(ww) {
            delete this.storage[ww]
          }
          _addListener(ww, Pw) {}
          _removeListener(ww, Pw) {}
        }
        pP.type = "NONE";
        const oP = pP;

        function LP(ww, Pw, Uw) {
          return `firebase:${ww}:${Pw}:${Uw}`
        }
        class KP {
          constructor(ww, Pw, Uw) {
            this.persistence = ww, this.auth = Pw, this.userKey = Uw;
            const {
              config: Fw,
              name: Dw
            } = this.auth;
            this.fullUserKey = LP(this.userKey, Fw.apiKey, Dw), this.fullPersistenceKey = LP("persistence", Fw.apiKey, Dw), this.boundEventHandler = Pw._onStorageEvent.bind(Pw), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(ww) {
            return this.persistence._set(this.fullUserKey, ww.toJSON())
          }
          async getCurrentUser() {
            const ww = await this.persistence._get(this.fullUserKey);
            return ww ? DP._fromJSON(this.auth, ww) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(ww) {
            if (this.persistence === ww) return;
            const Pw = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = ww, Pw ? this.setCurrentUser(Pw) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(ww, Pw) {
            let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!Pw.length) return new KP(jP(oP), ww, Uw);
            const Fw = (await Promise.all(Pw.map((async ww => {
              if (await ww._isAvailable()) return ww
            })))).filter((ww => ww));
            let Dw = Fw[0] || jP(oP);
            const uw = LP(Uw, ww.config.apiKey, ww.name);
            let jw = null;
            for (const Lw of Pw) try {
              const Pw = await Lw._get(uw);
              if (Pw) {
                const Uw = DP._fromJSON(ww, Pw);
                Lw !== Dw && (jw = Uw), Dw = Lw;
                break
              }
            } catch (ow) {}
            const pw = Fw.filter((ww => ww._shouldAllowMigration));
            return Dw._shouldAllowMigration && pw.length ? (Dw = pw[0], jw && await Dw._set(uw, jw.toJSON()), await Promise.all(Pw.map((async ww => {
              if (ww !== Dw) try {
                await ww._remove(uw)
              } catch (ow) {}
            }))), new KP(Dw, ww, Uw)) : new KP(Dw, ww, Uw)
          }
        }

        function tP(ww) {
          const Pw = ww.toLowerCase();
          if (Pw.includes("opera/") || Pw.includes("opr/") || Pw.includes("opios/")) return "Opera";
          if (EP(Pw)) return "IEMobile";
          if (Pw.includes("msie") || Pw.includes("trident/")) return "IE";
          if (Pw.includes("edge/")) return "Edge";
          if (eP(Pw)) return "Firefox";
          if (Pw.includes("silk/")) return "Silk";
          if (gP(Pw)) return "Blackberry";
          if (WP(Pw)) return "Webos";
          if (QP(Pw)) return "Safari";
          if ((Pw.includes("chrome/") || hP(Pw)) && !Pw.includes("edge/")) return "Chrome";
          if (ZP(Pw)) return "Android";
          {
            const Pw = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              Uw = ww.match(Pw);
            if (2 === (null === Uw || void 0 === Uw ? void 0 : Uw.length)) return Uw[1]
          }
          return "Other"
        }

        function eP() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Fw.L)();
          return /firefox\//i.test(ww)
        }

        function QP() {
          const ww = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Fw.L)()).toLowerCase();
          return ww.includes("safari/") && !ww.includes("chrome/") && !ww.includes("crios/") && !ww.includes("android")
        }

        function hP() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Fw.L)();
          return /crios\//i.test(ww)
        }

        function EP() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Fw.L)();
          return /iemobile/i.test(ww)
        }

        function ZP() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Fw.L)();
          return /android/i.test(ww)
        }

        function gP() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Fw.L)();
          return /blackberry/i.test(ww)
        }

        function WP() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Fw.L)();
          return /webos/i.test(ww)
        }

        function nP() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Fw.L)();
          return /iphone|ipad|ipod/i.test(ww) || /macintosh/i.test(ww) && /mobile/i.test(ww)
        }

        function sP() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Fw.L)();
          return nP(ww) || ZP(ww) || WP(ww) || gP(ww) || /windows phone/i.test(ww) || EP(ww)
        }

        function aP(ww) {
          let Pw, Uw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (ww) {
            case "Browser":
              Pw = tP((0, Fw.L)());
              break;
            case "Worker":
              Pw = `${tP((0,Fw.L)())}-${ww}`;
              break;
            default:
              Pw = ww
          }
          const uw = Uw.length ? Uw.join(",") : "FirebaseCore-web";
          return `${Pw}/JsCore/${Dw.f}/${uw}`
        }
        async function AP(ww, Pw) {
          return Gw(ww, "GET", "/v2/recaptchaConfig", xw(ww, Pw))
        }

        function lP(ww) {
          return void 0 !== ww && void 0 !== ww.getResponse
        }

        function dP(ww) {
          return void 0 !== ww && void 0 !== ww.enterprise
        }
        class HP {
          constructor(ww) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === ww.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = ww.recaptchaKey.split("/")[3], this.emailPasswordEnabled = ww.recaptchaEnforcementState.some((ww => "EMAIL_PASSWORD_PROVIDER" === ww.provider && "OFF" !== ww.enforcementState))
          }
        }

        function qP(ww) {
          return new Promise(((Pw, Uw) => {
            const Fw = document.createElement("script");
            Fw.setAttribute("src", ww), Fw.onload = Pw, Fw.onerror = ww => {
                const Pw = aw("internal-error");
                Pw.customData = ww, Uw(Pw)
              }, Fw.type = "text/javascript", Fw.charset = "UTF-8",
              function() {
                var ww, Pw;
                return null !== (Pw = null === (ww = document.getElementsByTagName("head")) || void 0 === ww ? void 0 : ww[0]) && void 0 !== Pw ? Pw : document
              }().appendChild(Fw)
          }))
        }

        function MP(ww) {
          return `__${ww}${Math.floor(1e6*Math.random())}`
        }
        class mP {
          constructor(ww) {
            this.type = "recaptcha-enterprise", this.auth = YP(ww)
          }
          async verify() {
            let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function Uw(Pw, Uw, Fw) {
              const Dw = window.grecaptcha;
              dP(Dw) ? Dw.enterprise.ready((() => {
                Dw.enterprise.execute(Pw, {
                  action: ww
                }).then((ww => {
                  Uw(ww)
                })).catch((() => {
                  Uw("NO_RECAPTCHA")
                }))
              })) : Fw(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((ww, Fw) => {
              (async function(ww) {
                if (!Pw) {
                  if (null == ww.tenantId && null != ww._agentRecaptchaConfig) return ww._agentRecaptchaConfig.siteKey;
                  if (null != ww.tenantId && void 0 !== ww._tenantRecaptchaConfigs[ww.tenantId]) return ww._tenantRecaptchaConfigs[ww.tenantId].siteKey
                }
                return new Promise((async (Pw, Uw) => {
                  AP(ww, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((Fw => {
                    if (void 0 !== Fw.recaptchaKey) {
                      const Uw = new HP(Fw);
                      return null == ww.tenantId ? ww._agentRecaptchaConfig = Uw : ww._tenantRecaptchaConfigs[ww.tenantId] = Uw, Pw(Uw.siteKey)
                    }
                    Uw(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((ww => {
                    Uw(ww)
                  }))
                }))
              })(this.auth).then((Dw => {
                if (!Pw && dP(window.grecaptcha)) Uw(Dw, ww, Fw);
                else {
                  if ("undefined" === typeof window) return void Fw(new Error("RecaptchaVerifier is only supported in browser"));
                  qP("https://www.google.com/recaptcha/enterprise.js?render=" + Dw).then((() => {
                    Uw(Dw, ww, Fw)
                  })).catch((ww => {
                    Fw(ww)
                  }))
                }
              })).catch((ww => {
                Fw(ww)
              }))
            }))
          }
        }
        async function fP(ww, Pw, Uw) {
          let Fw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const Dw = new mP(ww);
          let uw;
          try {
            uw = await Dw.verify(Uw)
          } catch (pw) {
            uw = await Dw.verify(Uw, !0)
          }
          const jw = Object.assign({}, Pw);
          return Fw ? Object.assign(jw, {
            captchaResp: uw
          }) : Object.assign(jw, {
            captchaResponse: uw
          }), Object.assign(jw, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(jw, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), jw
        }
        class BP {
          constructor(ww) {
            this.auth = ww, this.queue = []
          }
          pushCallback(ww, Pw) {
            const Uw = Pw => new Promise(((Uw, Fw) => {
              try {
                Uw(ww(Pw))
              } catch (Dw) {
                Fw(Dw)
              }
            }));
            Uw.onAbort = Pw, this.queue.push(Uw);
            const Fw = this.queue.length - 1;
            return () => {
              this.queue[Fw] = () => Promise.resolve()
            }
          }
          async runMiddleware(ww) {
            if (this.auth.currentUser === ww) return;
            const Pw = [];
            try {
              for (const Uw of this.queue) await Uw(ww), Uw.onAbort && Pw.push(Uw.onAbort)
            } catch (Uw) {
              Pw.reverse();
              for (const ww of Pw) try {
                ww()
              } catch (Fw) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === Uw || void 0 === Uw ? void 0 : Uw.message
              })
            }
          }
        }
        class zP {
          constructor(ww, Pw, Uw, Fw) {
            this.app = ww, this.heartbeatServiceProvider = Pw, this.appCheckServiceProvider = Uw, this.config = Fw, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new SP(this), this.idTokenSubscription = new SP(this), this.beforeStateQueue = new BP(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = Zw, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = ww.name, this.clientVersion = Fw.sdkClientVersion
          }
          _initializeWithPersistence(ww, Pw) {
            return Pw && (this._popupRedirectResolver = jP(Pw)), this._initializationPromise = this.queue((async () => {
              var Uw, Fw;
              if (!this._deleted && (this.persistenceManager = await KP.create(this, ww), !this._deleted)) {
                if (null === (Uw = this._popupRedirectResolver) || void 0 === Uw ? void 0 : Uw._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (Dw) {}
                await this.initializeCurrentUser(Pw), this.lastNotifiedUid = (null === (Fw = this.currentUser) || void 0 === Fw ? void 0 : Fw.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const ww = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || ww ? this.currentUser && ww && this.currentUser.uid === ww.uid ? (this._currentUser._assign(ww), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(ww, !0) : void 0
          }
          async initializeCurrentUser(ww) {
            var Pw;
            const Uw = await this.assertedPersistence.getCurrentUser();
            let Fw = Uw,
              Dw = !1;
            if (ww && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const Uw = null === (Pw = this.redirectUser) || void 0 === Pw ? void 0 : Pw._redirectEventId,
                uw = null === Fw || void 0 === Fw ? void 0 : Fw._redirectEventId,
                jw = await this.tryRedirectSignIn(ww);
              Uw && Uw !== uw || !(null === jw || void 0 === jw ? void 0 : jw.user) || (Fw = jw.user, Dw = !0)
            }
            if (!Fw) return this.directlySetCurrentUser(null);
            if (!Fw._redirectEventId) {
              if (Dw) try {
                await this.beforeStateQueue.runMiddleware(Fw)
              } catch (uw) {
                Fw = Uw, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(uw)))
              }
              return Fw ? this.reloadAndSetCurrentUserOrClear(Fw) : this.directlySetCurrentUser(null)
            }
            return Hw(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === Fw._redirectEventId ? this.directlySetCurrentUser(Fw) : this.reloadAndSetCurrentUserOrClear(Fw)
          }
          async tryRedirectSignIn(ww) {
            let Pw = null;
            try {
              Pw = await this._popupRedirectResolver._completeRedirectFn(this, ww, !0)
            } catch (Uw) {
              await this._setRedirectUser(null)
            }
            return Pw
          }
          async reloadAndSetCurrentUserOrClear(ww) {
            try {
              await wP(ww)
            } catch (Pw) {
              if ("auth/network-request-failed" !== (null === Pw || void 0 === Pw ? void 0 : Pw.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(ww)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const ww = navigator;
              return ww.languages && ww.languages[0] || ww.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(ww) {
            const Pw = ww ? (0, Fw.K)(ww) : null;
            return Pw && Hw(Pw.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(Pw && Pw._clone(this))
          }
          async _updateCurrentUser(ww) {
            let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return ww && Hw(this.tenantId === ww.tenantId, this, "tenant-id-mismatch"), Pw || await this.beforeStateQueue.runMiddleware(ww), this.queue((async () => {
              await this.directlySetCurrentUser(ww), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(ww) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(jP(ww))
            }))
          }
          async initializeRecaptchaConfig() {
            const ww = await AP(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              Pw = new HP(ww);
            if (null == this.tenantId ? this._agentRecaptchaConfig = Pw : this._tenantRecaptchaConfigs[this.tenantId] = Pw, Pw.emailPasswordEnabled) {
              new mP(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(ww) {
            this._errorFactory = new Fw.f("auth", "Firebase", ww())
          }
          onAuthStateChanged(ww, Pw, Uw) {
            return this.registerStateListener(this.authStateSubscription, ww, Pw, Uw)
          }
          beforeAuthStateChanged(ww, Pw) {
            return this.beforeStateQueue.pushCallback(ww, Pw)
          }
          onIdTokenChanged(ww, Pw, Uw) {
            return this.registerStateListener(this.idTokenSubscription, ww, Pw, Uw)
          }
          toJSON() {
            var ww;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (ww = this._currentUser) || void 0 === ww ? void 0 : ww.toJSON()
            }
          }
          async _setRedirectUser(ww, Pw) {
            const Uw = await this.getOrInitRedirectPersistenceManager(Pw);
            return null === ww ? Uw.removeCurrentUser() : Uw.setCurrentUser(ww)
          }
          async getOrInitRedirectPersistenceManager(ww) {
            if (!this.redirectPersistenceManager) {
              const Pw = ww && jP(ww) || this._popupRedirectResolver;
              Hw(Pw, this, "argument-error"), this.redirectPersistenceManager = await KP.create(this, [jP(Pw._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(ww) {
            var Pw, Uw;
            return this._isInitialized && await this.queue((async () => {})), (null === (Pw = this._currentUser) || void 0 === Pw ? void 0 : Pw._redirectEventId) === ww ? this._currentUser : (null === (Uw = this.redirectUser) || void 0 === Uw ? void 0 : Uw._redirectEventId) === ww ? this.redirectUser : null
          }
          async _persistUserIfCurrent(ww) {
            if (ww === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(ww)))
          }
          _notifyListenersIfCurrent(ww) {
            ww === this.currentUser && this.notifyAuthListeners()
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
            var ww, Pw;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const Uw = null !== (Pw = null === (ww = this.currentUser) || void 0 === ww ? void 0 : ww.uid) && void 0 !== Pw ? Pw : null;
            this.lastNotifiedUid !== Uw && (this.lastNotifiedUid = Uw, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(ww, Pw, Uw, Fw) {
            if (this._deleted) return () => {};
            const Dw = "function" === typeof Pw ? Pw : Pw.next.bind(Pw),
              uw = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return Hw(uw, this, "internal-error"), uw.then((() => Dw(this.currentUser))), "function" === typeof Pw ? ww.addObserver(Pw, Uw, Fw) : ww.addObserver(Pw)
          }
          async directlySetCurrentUser(ww) {
            this.currentUser && this.currentUser !== ww && this._currentUser._stopProactiveRefresh(), ww && this.isProactiveRefreshEnabled && ww._startProactiveRefresh(), this.currentUser = ww, ww ? await this.assertedPersistence.setCurrentUser(ww) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(ww) {
            return this.operations = this.operations.then(ww, ww), this.operations
          }
          get assertedPersistence() {
            return Hw(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(ww) {
            ww && !this.frameworks.includes(ww) && (this.frameworks.push(ww), this.frameworks.sort(), this.clientVersion = aP(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var ww;
            const Pw = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (Pw["X-Firebase-gmpid"] = this.app.options.appId);
            const Uw = await (null === (ww = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === ww ? void 0 : ww.getHeartbeatsHeader());
            Uw && (Pw["X-Firebase-Client"] = Uw);
            const Fw = await this._getAppCheckToken();
            return Fw && (Pw["X-Firebase-AppCheck"] = Fw), Pw
          }
          async _getAppCheckToken() {
            var ww;
            const Pw = await (null === (ww = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === ww ? void 0 : ww.getToken());
            return (null === Pw || void 0 === Pw ? void 0 : Pw.error) && function(ww) {
              if (Ww.logLevel <= jw.d.WARN) {
                for (var Pw = arguments.length, Uw = new Array(Pw > 1 ? Pw - 1 : 0), Fw = 1; Fw < Pw; Fw++) Uw[Fw - 1] = arguments[Fw];
                Ww.warn(`Auth (${Dw.f}): ${ww}`, ...Uw)
              }
            }(`Error while retrieving App Check token: ${Pw.error}`), null === Pw || void 0 === Pw ? void 0 : Pw.token
          }
        }

        function YP(ww) {
          return (0, Fw.K)(ww)
        }
        class SP {
          constructor(ww) {
            this.auth = ww, this.observer = null, this.addObserver = (0, Fw.y)((ww => this.observer = ww))
          }
          get next() {
            return Hw(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function iP(ww, Pw) {
          const Uw = (0, Dw.x)(ww, "auth");
          if (Uw.isInitialized()) {
            const ww = Uw.getImmediate(),
              Dw = Uw.getOptions();
            if ((0, Fw.z)(Dw, null !== Pw && void 0 !== Pw ? Pw : {})) return ww;
            sw(ww, "already-initialized")
          }
          return Uw.initialize({
            options: Pw
          })
        }

        function kP(ww, Pw, Uw) {
          const Fw = YP(ww);
          Hw(Fw._canInitEmulator, Fw, "emulator-config-failed"), Hw(/^https?:\/\//.test(Pw), Fw, "invalid-emulator-scheme");
          const Dw = !!(null === Uw || void 0 === Uw ? void 0 : Uw.disableWarnings),
            uw = xP(Pw),
            {
              host: jw,
              port: pw
            } = function(ww) {
              const Pw = xP(ww),
                Uw = /(\/\/)?([^?#/]+)/.exec(ww.substr(Pw.length));
              if (!Uw) return {
                host: "",
                port: null
              };
              const Fw = Uw[2].split("@").pop() || "",
                Dw = /^(\[[^\]]+\])(:|$)/.exec(Fw);
              if (Dw) {
                const ww = Dw[1];
                return {
                  host: ww,
                  port: GP(Fw.substr(ww.length + 1))
                }
              } {
                const [ww, Pw] = Fw.split(":");
                return {
                  host: ww,
                  port: GP(Pw)
                }
              }
            }(Pw),
            ow = null === pw ? "" : `:${pw}`;
          Fw.config.emulator = {
            url: `${uw}//${jw}${ow}/`
          }, Fw.settings.appVerificationDisabledForTesting = !0, Fw.emulatorConfig = Object.freeze({
            host: jw,
            port: pw,
            protocol: uw.replace(":", ""),
            options: Object.freeze({
              disableWarnings: Dw
            })
          }), Dw || function() {
            function ww() {
              const ww = document.createElement("p"),
                Pw = ww.style;
              ww.innerText = "Running in emulator mode. Do not use with production credentials.", Pw.position = "fixed", Pw.width = "100%", Pw.backgroundColor = "#ffffff", Pw.border = ".1em solid #000000", Pw.color = "#b50000", Pw.bottom = "0px", Pw.left = "0px", Pw.margin = "0px", Pw.zIndex = "10000", Pw.textAlign = "center", ww.classList.add("firebase-emulator-warning"), document.body.appendChild(ww)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", ww) : ww())
          }()
        }

        function xP(ww) {
          const Pw = ww.indexOf(":");
          return Pw < 0 ? "" : ww.substr(0, Pw + 1)
        }

        function GP(ww) {
          if (!ww) return null;
          const Pw = Number(ww);
          return isNaN(Pw) ? null : Pw
        }
        class vP {
          constructor(ww, Pw) {
            this.providerId = ww, this.signInMethod = Pw
          }
          toJSON() {
            return qw("not implemented")
          }
          _getIdTokenResponse(ww) {
            return qw("not implemented")
          }
          _linkToIdToken(ww, Pw) {
            return qw("not implemented")
          }
          _getReauthenticationResolver(ww) {
            return qw("not implemented")
          }
        }
        async function CP(ww, Pw) {
          return Gw(ww, "POST", "/v1/accounts:resetPassword", xw(ww, Pw))
        }
        async function yP(ww, Pw) {
          return Gw(ww, "POST", "/v1/accounts:update", Pw)
        }
        async function RP(ww, Pw) {
          return Cw(ww, "POST", "/v1/accounts:signInWithPassword", xw(ww, Pw))
        }
        async function OP(ww, Pw) {
          return Gw(ww, "POST", "/v1/accounts:sendOobCode", xw(ww, Pw))
        }
        async function cP(ww, Pw) {
          return OP(ww, Pw)
        }
        async function TP(ww, Pw) {
          return OP(ww, Pw)
        }
        class JP extends vP {
          constructor(ww, Pw, Uw) {
            let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", Uw), this._email = ww, this._password = Pw, this._tenantId = Fw
          }
          static _fromEmailAndPassword(ww, Pw) {
            return new JP(ww, Pw, "password")
          }
          static _fromEmailAndCode(ww, Pw) {
            return new JP(ww, Pw, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(ww) {
            const Pw = "string" === typeof ww ? JSON.parse(ww) : ww;
            if ((null === Pw || void 0 === Pw ? void 0 : Pw.email) && (null === Pw || void 0 === Pw ? void 0 : Pw.password)) {
              if ("password" === Pw.signInMethod) return this._fromEmailAndPassword(Pw.email, Pw.password);
              if ("emailLink" === Pw.signInMethod) return this._fromEmailAndCode(Pw.email, Pw.password, Pw.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(ww) {
            var Pw;
            switch (this.signInMethod) {
              case "password":
                const Uw = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (Pw = ww._getRecaptchaConfig()) || void 0 === Pw ? void 0 : Pw.emailPasswordEnabled) {
                  const Pw = await fP(ww, Uw, "signInWithPassword");
                  return RP(ww, Pw)
                }
                return RP(ww, Uw).catch((async Pw => {
                  if ("auth/missing-recaptcha-token" === Pw.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const Pw = await fP(ww, Uw, "signInWithPassword");
                    return RP(ww, Pw)
                  }
                  return Promise.reject(Pw)
                }));
              case "emailLink":
                return async function(ww, Pw) {
                  return Cw(ww, "POST", "/v1/accounts:signInWithEmailLink", xw(ww, Pw))
                }(ww, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                sw(ww, "internal-error")
            }
          }
          async _linkToIdToken(ww, Pw) {
            switch (this.signInMethod) {
              case "password":
                return yP(ww, {
                  idToken: Pw,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(ww, Pw) {
                  return Cw(ww, "POST", "/v1/accounts:signInWithEmailLink", xw(ww, Pw))
                }(ww, {
                  idToken: Pw,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                sw(ww, "internal-error")
            }
          }
          _getReauthenticationResolver(ww) {
            return this._getIdTokenResponse(ww)
          }
        }
        async function VP(ww, Pw) {
          return Cw(ww, "POST", "/v1/accounts:signInWithIdp", xw(ww, Pw))
        }
        class rP extends vP {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(ww) {
            const Pw = new rP(ww.providerId, ww.signInMethod);
            return ww.idToken || ww.accessToken ? (ww.idToken && (Pw.idToken = ww.idToken), ww.accessToken && (Pw.accessToken = ww.accessToken), ww.nonce && !ww.pendingToken && (Pw.nonce = ww.nonce), ww.pendingToken && (Pw.pendingToken = ww.pendingToken)) : ww.oauthToken && ww.oauthTokenSecret ? (Pw.accessToken = ww.oauthToken, Pw.secret = ww.oauthTokenSecret) : sw("argument-error"), Pw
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
          static fromJSON(ww) {
            const Pw = "string" === typeof ww ? JSON.parse(ww) : ww,
              {
                providerId: Uw,
                signInMethod: Fw
              } = Pw,
              Dw = uw(Pw, ["providerId", "signInMethod"]);
            if (!Uw || !Fw) return null;
            const jw = new rP(Uw, Fw);
            return jw.idToken = Dw.idToken || void 0, jw.accessToken = Dw.accessToken || void 0, jw.secret = Dw.secret, jw.nonce = Dw.nonce, jw.pendingToken = Dw.pendingToken || null, jw
          }
          _getIdTokenResponse(ww) {
            return VP(ww, this.buildRequest())
          }
          _linkToIdToken(ww, Pw) {
            const Uw = this.buildRequest();
            return Uw.idToken = Pw, VP(ww, Uw)
          }
          _getReauthenticationResolver(ww) {
            const Pw = this.buildRequest();
            return Pw.autoCreate = !1, VP(ww, Pw)
          }
          buildRequest() {
            const ww = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) ww.pendingToken = this.pendingToken;
            else {
              const Pw = {};
              this.idToken && (Pw.id_token = this.idToken), this.accessToken && (Pw.access_token = this.accessToken), this.secret && (Pw.oauth_token_secret = this.secret), Pw.providerId = this.providerId, this.nonce && !this.pendingToken && (Pw.nonce = this.nonce), ww.postBody = (0, Fw.fb)(Pw)
            }
            return ww
          }
        }
        const IP = {
          USER_NOT_FOUND: "user-not-found"
        };
        class XP extends vP {
          constructor(ww) {
            super("phone", "phone"), this.params = ww
          }
          static _fromVerification(ww, Pw) {
            return new XP({
              verificationId: ww,
              verificationCode: Pw
            })
          }
          static _fromTokenResponse(ww, Pw) {
            return new XP({
              phoneNumber: ww,
              temporaryProof: Pw
            })
          }
          _getIdTokenResponse(ww) {
            return async function(ww, Pw) {
              return Cw(ww, "POST", "/v1/accounts:signInWithPhoneNumber", xw(ww, Pw))
            }(ww, this._makeVerificationRequest())
          }
          _linkToIdToken(ww, Pw) {
            return async function(ww, Pw) {
              const Uw = await Cw(ww, "POST", "/v1/accounts:signInWithPhoneNumber", xw(ww, Pw));
              if (Uw.temporaryProof) throw Ow(ww, "account-exists-with-different-credential", Uw);
              return Uw
            }(ww, Object.assign({
              idToken: Pw
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(ww) {
            return async function(ww, Pw) {
              return Cw(ww, "POST", "/v1/accounts:signInWithPhoneNumber", xw(ww, Object.assign(Object.assign({}, Pw), {
                operation: "REAUTH"
              })), IP)
            }(ww, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: ww,
              phoneNumber: Pw,
              verificationId: Uw,
              verificationCode: Fw
            } = this.params;
            return ww && Pw ? {
              temporaryProof: ww,
              phoneNumber: Pw
            } : {
              sessionInfo: Uw,
              code: Fw
            }
          }
          toJSON() {
            const ww = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (ww.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (ww.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (ww.verificationCode = this.params.verificationCode), this.params.verificationId && (ww.verificationId = this.params.verificationId), ww
          }
          static fromJSON(ww) {
            "string" === typeof ww && (ww = JSON.parse(ww));
            const {
              verificationId: Pw,
              verificationCode: Uw,
              phoneNumber: Fw,
              temporaryProof: Dw
            } = ww;
            return Uw || Pw || Fw || Dw ? new XP({
              verificationId: Pw,
              verificationCode: Uw,
              phoneNumber: Fw,
              temporaryProof: Dw
            }) : null
          }
        }
        class NP {
          constructor(ww) {
            var Pw, Uw, Dw, uw, jw, pw;
            const ow = (0, Fw.eb)((0, Fw.C)(ww)),
              Lw = null !== (Pw = ow.apiKey) && void 0 !== Pw ? Pw : null,
              Kw = null !== (Uw = ow.oobCode) && void 0 !== Uw ? Uw : null,
              tw = function(ww) {
                switch (ww) {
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
              }(null !== (Dw = ow.mode) && void 0 !== Dw ? Dw : null);
            Hw(Lw && Kw && tw, "argument-error"), this.apiKey = Lw, this.operation = tw, this.code = Kw, this.continueUrl = null !== (uw = ow.continueUrl) && void 0 !== uw ? uw : null, this.languageCode = null !== (jw = ow.languageCode) && void 0 !== jw ? jw : null, this.tenantId = null !== (pw = ow.tenantId) && void 0 !== pw ? pw : null
          }
          static parseLink(ww) {
            const Pw = function(ww) {
              const Pw = (0, Fw.eb)((0, Fw.C)(ww)).link,
                Uw = Pw ? (0, Fw.eb)((0, Fw.C)(Pw)).deep_link_id : null,
                Dw = (0, Fw.eb)((0, Fw.C)(ww)).deep_link_id;
              return (Dw ? (0, Fw.eb)((0, Fw.C)(Dw)).link : null) || Dw || Uw || Pw || ww
            }(ww);
            try {
              return new NP(Pw)
            } catch (Uw) {
              return null
            }
          }
        }

        function bP(ww) {
          return NP.parseLink(ww)
        }
        class wU {
          constructor() {
            this.providerId = wU.PROVIDER_ID
          }
          static credential(ww, Pw) {
            return JP._fromEmailAndPassword(ww, Pw)
          }
          static credentialWithLink(ww, Pw) {
            const Uw = NP.parseLink(Pw);
            return Hw(Uw, "argument-error"), JP._fromEmailAndCode(ww, Uw.code, Uw.tenantId)
          }
        }
        wU.PROVIDER_ID = "password", wU.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", wU.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class PU {
          constructor(ww) {
            this.providerId = ww, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(ww) {
            this.defaultLanguageCode = ww
          }
          setCustomParameters(ww) {
            return this.customParameters = ww, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class UU extends PU {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(ww) {
            return this.scopes.includes(ww) || this.scopes.push(ww), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class FU extends UU {
          static credentialFromJSON(ww) {
            const Pw = "string" === typeof ww ? JSON.parse(ww) : ww;
            return Hw("providerId" in Pw && "signInMethod" in Pw, "argument-error"), rP._fromParams(Pw)
          }
          credential(ww) {
            return this._credential(Object.assign(Object.assign({}, ww), {
              nonce: ww.rawNonce
            }))
          }
          _credential(ww) {
            return Hw(ww.idToken || ww.accessToken, "argument-error"), rP._fromParams(Object.assign(Object.assign({}, ww), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(ww) {
            return FU.oauthCredentialFromTaggedObject(ww)
          }
          static credentialFromError(ww) {
            return FU.oauthCredentialFromTaggedObject(ww.customData || {})
          }
          static oauthCredentialFromTaggedObject(ww) {
            let {
              _tokenResponse: Pw
            } = ww;
            if (!Pw) return null;
            const {
              oauthIdToken: Uw,
              oauthAccessToken: Fw,
              oauthTokenSecret: Dw,
              pendingToken: uw,
              nonce: jw,
              providerId: pw
            } = Pw;
            if (!Fw && !Dw && !Uw && !uw) return null;
            if (!pw) return null;
            try {
              return new FU(pw)._credential({
                idToken: Uw,
                accessToken: Fw,
                nonce: jw,
                pendingToken: uw
              })
            } catch (ow) {
              return null
            }
          }
        }
        class DU extends UU {
          constructor() {
            super("facebook.com")
          }
          static credential(ww) {
            return rP._fromParams({
              providerId: DU.PROVIDER_ID,
              signInMethod: DU.FACEBOOK_SIGN_IN_METHOD,
              accessToken: ww
            })
          }
          static credentialFromResult(ww) {
            return DU.credentialFromTaggedObject(ww)
          }
          static credentialFromError(ww) {
            return DU.credentialFromTaggedObject(ww.customData || {})
          }
          static credentialFromTaggedObject(ww) {
            let {
              _tokenResponse: Pw
            } = ww;
            if (!Pw || !("oauthAccessToken" in Pw)) return null;
            if (!Pw.oauthAccessToken) return null;
            try {
              return DU.credential(Pw.oauthAccessToken)
            } catch (Uw) {
              return null
            }
          }
        }
        DU.FACEBOOK_SIGN_IN_METHOD = "facebook.com", DU.PROVIDER_ID = "facebook.com";
        class uU extends UU {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(ww, Pw) {
            return rP._fromParams({
              providerId: uU.PROVIDER_ID,
              signInMethod: uU.GOOGLE_SIGN_IN_METHOD,
              idToken: ww,
              accessToken: Pw
            })
          }
          static credentialFromResult(ww) {
            return uU.credentialFromTaggedObject(ww)
          }
          static credentialFromError(ww) {
            return uU.credentialFromTaggedObject(ww.customData || {})
          }
          static credentialFromTaggedObject(ww) {
            let {
              _tokenResponse: Pw
            } = ww;
            if (!Pw) return null;
            const {
              oauthIdToken: Uw,
              oauthAccessToken: Fw
            } = Pw;
            if (!Uw && !Fw) return null;
            try {
              return uU.credential(Uw, Fw)
            } catch (Dw) {
              return null
            }
          }
        }
        uU.GOOGLE_SIGN_IN_METHOD = "google.com", uU.PROVIDER_ID = "google.com";
        class jU extends UU {
          constructor() {
            super("github.com")
          }
          static credential(ww) {
            return rP._fromParams({
              providerId: jU.PROVIDER_ID,
              signInMethod: jU.GITHUB_SIGN_IN_METHOD,
              accessToken: ww
            })
          }
          static credentialFromResult(ww) {
            return jU.credentialFromTaggedObject(ww)
          }
          static credentialFromError(ww) {
            return jU.credentialFromTaggedObject(ww.customData || {})
          }
          static credentialFromTaggedObject(ww) {
            let {
              _tokenResponse: Pw
            } = ww;
            if (!Pw || !("oauthAccessToken" in Pw)) return null;
            if (!Pw.oauthAccessToken) return null;
            try {
              return jU.credential(Pw.oauthAccessToken)
            } catch (Uw) {
              return null
            }
          }
        }
        jU.GITHUB_SIGN_IN_METHOD = "github.com", jU.PROVIDER_ID = "github.com";
        class pU extends vP {
          constructor(ww, Pw) {
            super(ww, ww), this.pendingToken = Pw
          }
          _getIdTokenResponse(ww) {
            return VP(ww, this.buildRequest())
          }
          _linkToIdToken(ww, Pw) {
            const Uw = this.buildRequest();
            return Uw.idToken = Pw, VP(ww, Uw)
          }
          _getReauthenticationResolver(ww) {
            const Pw = this.buildRequest();
            return Pw.autoCreate = !1, VP(ww, Pw)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(ww) {
            const Pw = "string" === typeof ww ? JSON.parse(ww) : ww,
              {
                providerId: Uw,
                signInMethod: Fw,
                pendingToken: Dw
              } = Pw;
            return Uw && Fw && Dw && Uw === Fw ? new pU(Uw, Dw) : null
          }
          static _create(ww, Pw) {
            return new pU(ww, Pw)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class oU extends PU {
          constructor(ww) {
            Hw(ww.startsWith("saml."), "argument-error"), super(ww)
          }
          static credentialFromResult(ww) {
            return oU.samlCredentialFromTaggedObject(ww)
          }
          static credentialFromError(ww) {
            return oU.samlCredentialFromTaggedObject(ww.customData || {})
          }
          static credentialFromJSON(ww) {
            const Pw = pU.fromJSON(ww);
            return Hw(Pw, "argument-error"), Pw
          }
          static samlCredentialFromTaggedObject(ww) {
            let {
              _tokenResponse: Pw
            } = ww;
            if (!Pw) return null;
            const {
              pendingToken: Uw,
              providerId: Fw
            } = Pw;
            if (!Uw || !Fw) return null;
            try {
              return pU._create(Fw, Uw)
            } catch (Dw) {
              return null
            }
          }
        }
        class LU extends UU {
          constructor() {
            super("twitter.com")
          }
          static credential(ww, Pw) {
            return rP._fromParams({
              providerId: LU.PROVIDER_ID,
              signInMethod: LU.TWITTER_SIGN_IN_METHOD,
              oauthToken: ww,
              oauthTokenSecret: Pw
            })
          }
          static credentialFromResult(ww) {
            return LU.credentialFromTaggedObject(ww)
          }
          static credentialFromError(ww) {
            return LU.credentialFromTaggedObject(ww.customData || {})
          }
          static credentialFromTaggedObject(ww) {
            let {
              _tokenResponse: Pw
            } = ww;
            if (!Pw) return null;
            const {
              oauthAccessToken: Uw,
              oauthTokenSecret: Fw
            } = Pw;
            if (!Uw || !Fw) return null;
            try {
              return LU.credential(Uw, Fw)
            } catch (Dw) {
              return null
            }
          }
        }
        async function KU(ww, Pw) {
          return Cw(ww, "POST", "/v1/accounts:signUp", xw(ww, Pw))
        }
        LU.TWITTER_SIGN_IN_METHOD = "twitter.com", LU.PROVIDER_ID = "twitter.com";
        class tU {
          constructor(ww) {
            this.user = ww.user, this.providerId = ww.providerId, this._tokenResponse = ww._tokenResponse, this.operationType = ww.operationType
          }
          static async _fromIdTokenResponse(ww, Pw, Uw) {
            let Fw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const Dw = await DP._fromIdTokenResponse(ww, Uw, Fw),
              uw = eU(Uw);
            return new tU({
              user: Dw,
              providerId: uw,
              _tokenResponse: Uw,
              operationType: Pw
            })
          }
          static async _forOperation(ww, Pw, Uw) {
            await ww._updateTokensIfNecessary(Uw, !0);
            const Fw = eU(Uw);
            return new tU({
              user: ww,
              providerId: Fw,
              _tokenResponse: Uw,
              operationType: Pw
            })
          }
        }

        function eU(ww) {
          return ww.providerId ? ww.providerId : "phoneNumber" in ww ? "phone" : null
        }
        async function QU(ww) {
          var Pw;
          const Uw = YP(ww);
          if (await Uw._initializationPromise, null === (Pw = Uw.currentUser) || void 0 === Pw ? void 0 : Pw.isAnonymous) return new tU({
            user: Uw.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const Fw = await KU(Uw, {
              returnSecureToken: !0
            }),
            Dw = await tU._fromIdTokenResponse(Uw, "signIn", Fw, !0);
          return await Uw._updateCurrentUser(Dw.user), Dw
        }
        class hU extends Fw.j {
          constructor(ww, Pw, Uw, Fw) {
            var Dw;
            super(Pw.code, Pw.message), this.operationType = Uw, this.user = Fw, Object.setPrototypeOf(this, hU.prototype), this.customData = {
              appName: ww.name,
              tenantId: null !== (Dw = ww.tenantId) && void 0 !== Dw ? Dw : void 0,
              _serverResponse: Pw.customData._serverResponse,
              operationType: Uw
            }
          }
          static _fromErrorAndOperation(ww, Pw, Uw, Fw) {
            return new hU(ww, Pw, Uw, Fw)
          }
        }

        function EU(ww, Pw, Uw, Fw) {
          return ("reauthenticate" === Pw ? Uw._getReauthenticationResolver(ww) : Uw._getIdTokenResponse(ww)).catch((Uw => {
            if ("auth/multi-factor-auth-required" === Uw.code) throw hU._fromErrorAndOperation(ww, Uw, Pw, Fw);
            throw Uw
          }))
        }

        function ZU(ww) {
          return new Set(ww.map((ww => {
            let {
              providerId: Pw
            } = ww;
            return Pw
          })).filter((ww => !!ww)))
        }
        async function gU(ww, Pw) {
          const Uw = (0, Fw.K)(ww);
          await nU(!0, Uw, Pw);
          const {
            providerUserInfo: Dw
          } = await async function(ww, Pw) {
            return Gw(ww, "POST", "/v1/accounts:update", Pw)
          }(Uw.auth, {
            idToken: await Uw.getIdToken(),
            deleteProvider: [Pw]
          }), uw = ZU(Dw || []);
          return Uw.providerData = Uw.providerData.filter((ww => uw.has(ww.providerId))), uw.has("phone") || (Uw.phoneNumber = null), await Uw.auth._persistUserIfCurrent(Uw), Uw
        }
        async function WU(ww, Pw) {
          let Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const Fw = await Xw(ww, Pw._linkToIdToken(ww.auth, await ww.getIdToken()), Uw);
          return tU._forOperation(ww, "link", Fw)
        }
        async function nU(ww, Pw, Uw) {
          await wP(Pw);
          const Fw = !1 === ww ? "provider-already-linked" : "no-such-provider";
          Hw(ZU(Pw.providerData).has(Uw) === ww, Pw.auth, Fw)
        }
        async function sU(ww, Pw) {
          let Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: Fw
          } = ww, Dw = "reauthenticate";
          try {
            const uw = await Xw(ww, EU(Fw, Dw, Pw, ww), Uw);
            Hw(uw.idToken, Fw, "internal-error");
            const jw = Iw(uw.idToken);
            Hw(jw, Fw, "internal-error");
            const {
              sub: pw
            } = jw;
            return Hw(ww.uid === pw, Fw, "user-mismatch"), tU._forOperation(ww, Dw, uw)
          } catch (uw) {
            throw "auth/user-not-found" === (null === uw || void 0 === uw ? void 0 : uw.code) && sw(Fw, "user-mismatch"), uw
          }
        }
        async function aU(ww, Pw) {
          let Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const Fw = "signIn",
            Dw = await EU(ww, Fw, Pw),
            uw = await tU._fromIdTokenResponse(ww, Fw, Dw);
          return Uw || await ww._updateCurrentUser(uw.user), uw
        }
        async function AU(ww, Pw) {
          return aU(YP(ww), Pw)
        }
        async function lU(ww, Pw) {
          const Uw = (0, Fw.K)(ww);
          return await nU(!1, Uw, Pw.providerId), WU(Uw, Pw)
        }
        async function dU(ww, Pw) {
          return sU((0, Fw.K)(ww), Pw)
        }
        async function HU(ww, Pw) {
          const Uw = YP(ww),
            Fw = await async function(ww, Pw) {
              return Cw(ww, "POST", "/v1/accounts:signInWithCustomToken", xw(ww, Pw))
            }(Uw, {
              token: Pw,
              returnSecureToken: !0
            }), Dw = await tU._fromIdTokenResponse(Uw, "signIn", Fw);
          return await Uw._updateCurrentUser(Dw.user), Dw
        }
        class qU {
          constructor(ww, Pw) {
            this.factorId = ww, this.uid = Pw.mfaEnrollmentId, this.enrollmentTime = new Date(Pw.enrolledAt).toUTCString(), this.displayName = Pw.displayName
          }
          static _fromServerResponse(ww, Pw) {
            return "phoneInfo" in Pw ? MU._fromServerResponse(ww, Pw) : "totpInfo" in Pw ? mU._fromServerResponse(ww, Pw) : sw(ww, "internal-error")
          }
        }
        class MU extends qU {
          constructor(ww) {
            super("phone", ww), this.phoneNumber = ww.phoneInfo
          }
          static _fromServerResponse(ww, Pw) {
            return new MU(Pw)
          }
        }
        class mU extends qU {
          constructor(ww) {
            super("totp", ww)
          }
          static _fromServerResponse(ww, Pw) {
            return new mU(Pw)
          }
        }

        function fU(ww, Pw, Uw) {
          var Fw;
          Hw((null === (Fw = Uw.url) || void 0 === Fw ? void 0 : Fw.length) > 0, ww, "invalid-continue-uri"), Hw("undefined" === typeof Uw.dynamicLinkDomain || Uw.dynamicLinkDomain.length > 0, ww, "invalid-dynamic-link-domain"), Pw.continueUrl = Uw.url, Pw.dynamicLinkDomain = Uw.dynamicLinkDomain, Pw.canHandleCodeInApp = Uw.handleCodeInApp, Uw.iOS && (Hw(Uw.iOS.bundleId.length > 0, ww, "missing-ios-bundle-id"), Pw.iOSBundleId = Uw.iOS.bundleId), Uw.android && (Hw(Uw.android.packageName.length > 0, ww, "missing-android-pkg-name"), Pw.androidInstallApp = Uw.android.installApp, Pw.androidMinimumVersionCode = Uw.android.minimumVersion, Pw.androidPackageName = Uw.android.packageName)
        }
        async function BU(ww, Pw, Uw) {
          var Fw;
          const Dw = YP(ww),
            uw = {
              requestType: "PASSWORD_RESET",
              email: Pw,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (Fw = Dw._getRecaptchaConfig()) || void 0 === Fw ? void 0 : Fw.emailPasswordEnabled) {
            const ww = await fP(Dw, uw, "getOobCode", !0);
            Uw && fU(Dw, ww, Uw), await cP(Dw, ww)
          } else Uw && fU(Dw, uw, Uw), await cP(Dw, uw).catch((async ww => {
            if ("auth/missing-recaptcha-token" !== ww.code) return Promise.reject(ww);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const ww = await fP(Dw, uw, "getOobCode", !0);
              Uw && fU(Dw, ww, Uw), await cP(Dw, ww)
            }
          }))
        }
        async function zU(ww, Pw, Uw) {
          await CP((0, Fw.K)(ww), {
            oobCode: Pw,
            newPassword: Uw
          })
        }
        async function YU(ww, Pw) {
          await async function(ww, Pw) {
            return Gw(ww, "POST", "/v1/accounts:update", xw(ww, Pw))
          }((0, Fw.K)(ww), {
            oobCode: Pw
          })
        }
        async function SU(ww, Pw) {
          const Uw = (0, Fw.K)(ww),
            Dw = await CP(Uw, {
              oobCode: Pw
            }),
            uw = Dw.requestType;
          switch (Hw(uw, Uw, "internal-error"), uw) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              Hw(Dw.newEmail, Uw, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              Hw(Dw.mfaInfo, Uw, "internal-error");
            default:
              Hw(Dw.email, Uw, "internal-error")
          }
          let jw = null;
          return Dw.mfaInfo && (jw = qU._fromServerResponse(YP(Uw), Dw.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === Dw.requestType ? Dw.newEmail : Dw.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === Dw.requestType ? Dw.email : Dw.newEmail) || null,
              multiFactorInfo: jw
            },
            operation: uw
          }
        }
        async function iU(ww, Pw) {
          const {
            data: Uw
          } = await SU((0, Fw.K)(ww), Pw);
          return Uw.email
        }
        async function kU(ww, Pw, Uw) {
          var Fw;
          const Dw = YP(ww),
            uw = {
              returnSecureToken: !0,
              email: Pw,
              password: Uw,
              clientType: "CLIENT_TYPE_WEB"
            };
          let jw;
          if (null === (Fw = Dw._getRecaptchaConfig()) || void 0 === Fw ? void 0 : Fw.emailPasswordEnabled) {
            const ww = await fP(Dw, uw, "signUpPassword");
            jw = KU(Dw, ww)
          } else jw = KU(Dw, uw).catch((async ww => {
            if ("auth/missing-recaptcha-token" === ww.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const ww = await fP(Dw, uw, "signUpPassword");
              return KU(Dw, ww)
            }
            return Promise.reject(ww)
          }));
          const pw = await jw.catch((ww => Promise.reject(ww))),
            ow = await tU._fromIdTokenResponse(Dw, "signIn", pw);
          return await Dw._updateCurrentUser(ow.user), ow
        }

        function xU(ww, Pw, Uw) {
          return AU((0, Fw.K)(ww), wU.credential(Pw, Uw))
        }
        async function GU(ww, Pw, Uw) {
          var Fw;
          const Dw = YP(ww),
            uw = {
              requestType: "EMAIL_SIGNIN",
              email: Pw,
              clientType: "CLIENT_TYPE_WEB"
            };

          function jw(ww, Pw) {
            Hw(Pw.handleCodeInApp, Dw, "argument-error"), Pw && fU(Dw, ww, Pw)
          }
          if (null === (Fw = Dw._getRecaptchaConfig()) || void 0 === Fw ? void 0 : Fw.emailPasswordEnabled) {
            const ww = await fP(Dw, uw, "getOobCode", !0);
            jw(ww, Uw), await TP(Dw, ww)
          } else jw(uw, Uw), await TP(Dw, uw).catch((async ww => {
            if ("auth/missing-recaptcha-token" !== ww.code) return Promise.reject(ww);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const ww = await fP(Dw, uw, "getOobCode", !0);
              jw(ww, Uw), await TP(Dw, ww)
            }
          }))
        }

        function vU(ww, Pw) {
          const Uw = NP.parseLink(Pw);
          return "EMAIL_SIGNIN" === (null === Uw || void 0 === Uw ? void 0 : Uw.operation)
        }
        async function CU(ww, Pw, Uw) {
          const Dw = (0, Fw.K)(ww),
            uw = wU.credentialWithLink(Pw, Uw || mw());
          return Hw(uw._tenantId === (Dw.tenantId || null), Dw, "tenant-id-mismatch"), AU(Dw, uw)
        }
        async function yU(ww, Pw) {
          const Uw = {
              identifier: Pw,
              continueUri: fw() ? mw() : "http://localhost"
            },
            {
              signinMethods: Dw
            } = await async function(ww, Pw) {
              return Gw(ww, "POST", "/v1/accounts:createAuthUri", xw(ww, Pw))
            }((0, Fw.K)(ww), Uw);
          return Dw || []
        }
        async function RU(ww, Pw) {
          const Uw = (0, Fw.K)(ww),
            Dw = {
              requestType: "VERIFY_EMAIL",
              idToken: await ww.getIdToken()
            };
          Pw && fU(Uw.auth, Dw, Pw);
          const {
            email: uw
          } = await async function(ww, Pw) {
            return OP(ww, Pw)
          }(Uw.auth, Dw);
          uw !== ww.email && await ww.reload()
        }
        async function OU(ww, Pw, Uw) {
          const Dw = (0, Fw.K)(ww),
            uw = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await ww.getIdToken(),
              newEmail: Pw
            };
          Uw && fU(Dw.auth, uw, Uw);
          const {
            email: jw
          } = await async function(ww, Pw) {
            return OP(ww, Pw)
          }(Dw.auth, uw);
          jw !== ww.email && await ww.reload()
        }
        async function cU(ww, Pw) {
          let {
            displayName: Uw,
            photoURL: Dw
          } = Pw;
          if (void 0 === Uw && void 0 === Dw) return;
          const uw = (0, Fw.K)(ww),
            jw = {
              idToken: await uw.getIdToken(),
              displayName: Uw,
              photoUrl: Dw,
              returnSecureToken: !0
            },
            pw = await Xw(uw, async function(ww, Pw) {
              return Gw(ww, "POST", "/v1/accounts:update", Pw)
            }(uw.auth, jw));
          uw.displayName = pw.displayName || null, uw.photoURL = pw.photoUrl || null;
          const ow = uw.providerData.find((ww => {
            let {
              providerId: Pw
            } = ww;
            return "password" === Pw
          }));
          ow && (ow.displayName = uw.displayName, ow.photoURL = uw.photoURL), await uw._updateTokensIfNecessary(pw)
        }

        function TU(ww, Pw) {
          return VU((0, Fw.K)(ww), Pw, null)
        }

        function JU(ww, Pw) {
          return VU((0, Fw.K)(ww), null, Pw)
        }
        async function VU(ww, Pw, Uw) {
          const {
            auth: Fw
          } = ww, Dw = {
            idToken: await ww.getIdToken(),
            returnSecureToken: !0
          };
          Pw && (Dw.email = Pw), Uw && (Dw.password = Uw);
          const uw = await Xw(ww, yP(Fw, Dw));
          await ww._updateTokensIfNecessary(uw, !0)
        }
        class rU {
          constructor(ww, Pw) {
            let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = ww, this.providerId = Pw, this.profile = Uw
          }
        }
        class IU extends rU {
          constructor(ww, Pw, Uw, Fw) {
            super(ww, Pw, Uw), this.username = Fw
          }
        }
        class XU extends rU {
          constructor(ww, Pw) {
            super(ww, "facebook.com", Pw)
          }
        }
        class NU extends IU {
          constructor(ww, Pw) {
            super(ww, "github.com", Pw, "string" === typeof(null === Pw || void 0 === Pw ? void 0 : Pw.login) ? null === Pw || void 0 === Pw ? void 0 : Pw.login : null)
          }
        }
        class bU extends rU {
          constructor(ww, Pw) {
            super(ww, "google.com", Pw)
          }
        }
        class wF extends IU {
          constructor(ww, Pw, Uw) {
            super(ww, "twitter.com", Pw, Uw)
          }
        }

        function PF(ww) {
          const {
            user: Pw,
            _tokenResponse: Uw
          } = ww;
          return Pw.isAnonymous && !Uw ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(ww) {
            var Pw, Uw;
            if (!ww) return null;
            const {
              providerId: Fw
            } = ww, Dw = ww.rawUserInfo ? JSON.parse(ww.rawUserInfo) : {}, uw = ww.isNewUser || "identitytoolkit#SignupNewUserResponse" === ww.kind;
            if (!Fw && (null === ww || void 0 === ww ? void 0 : ww.idToken)) {
              const Fw = null === (Uw = null === (Pw = Iw(ww.idToken)) || void 0 === Pw ? void 0 : Pw.firebase) || void 0 === Uw ? void 0 : Uw.sign_in_provider;
              if (Fw) return new rU(uw, "anonymous" !== Fw && "custom" !== Fw ? Fw : null)
            }
            if (!Fw) return null;
            switch (Fw) {
              case "facebook.com":
                return new XU(uw, Dw);
              case "github.com":
                return new NU(uw, Dw);
              case "google.com":
                return new bU(uw, Dw);
              case "twitter.com":
                return new wF(uw, Dw, ww.screenName || null);
              case "custom":
              case "anonymous":
                return new rU(uw, null);
              default:
                return new rU(uw, Fw, Dw)
            }
          }(Uw)
        }

        function UF(ww, Pw) {
          return (0, Fw.K)(ww).setPersistence(Pw)
        }

        function FF(ww) {
          return YP(ww).initializeRecaptchaConfig()
        }

        function DF(ww, Pw, Uw, Dw) {
          return (0, Fw.K)(ww).onIdTokenChanged(Pw, Uw, Dw)
        }

        function uF(ww, Pw, Uw) {
          return (0, Fw.K)(ww).beforeAuthStateChanged(Pw, Uw)
        }

        function jF(ww, Pw, Uw, Dw) {
          return (0, Fw.K)(ww).onAuthStateChanged(Pw, Uw, Dw)
        }

        function pF(ww) {
          (0, Fw.K)(ww).useDeviceLanguage()
        }

        function oF(ww, Pw) {
          return (0, Fw.K)(ww).updateCurrentUser(Pw)
        }

        function LF(ww) {
          return (0, Fw.K)(ww).signOut()
        }
        async function KF(ww) {
          return (0, Fw.K)(ww).delete()
        }
        class tF {
          constructor(ww, Pw, Uw) {
            this.type = ww, this.credential = Pw, this.auth = Uw
          }
          static _fromIdtoken(ww, Pw) {
            return new tF("enroll", ww, Pw)
          }
          static _fromMfaPendingCredential(ww) {
            return new tF("signin", ww)
          }
          toJSON() {
            const ww = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [ww]: this.credential
              }
            }
          }
          static fromJSON(ww) {
            var Pw, Uw;
            if (null === ww || void 0 === ww ? void 0 : ww.multiFactorSession) {
              if (null === (Pw = ww.multiFactorSession) || void 0 === Pw ? void 0 : Pw.pendingCredential) return tF._fromMfaPendingCredential(ww.multiFactorSession.pendingCredential);
              if (null === (Uw = ww.multiFactorSession) || void 0 === Uw ? void 0 : Uw.idToken) return tF._fromIdtoken(ww.multiFactorSession.idToken)
            }
            return null
          }
        }
        class eF {
          constructor(ww, Pw, Uw) {
            this.session = ww, this.hints = Pw, this.signInResolver = Uw
          }
          static _fromError(ww, Pw) {
            const Uw = YP(ww),
              Fw = Pw.customData._serverResponse,
              Dw = (Fw.mfaInfo || []).map((ww => qU._fromServerResponse(Uw, ww)));
            Hw(Fw.mfaPendingCredential, Uw, "internal-error");
            const uw = tF._fromMfaPendingCredential(Fw.mfaPendingCredential);
            return new eF(uw, Dw, (async ww => {
              const Dw = await ww._process(Uw, uw);
              delete Fw.mfaInfo, delete Fw.mfaPendingCredential;
              const jw = Object.assign(Object.assign({}, Fw), {
                idToken: Dw.idToken,
                refreshToken: Dw.refreshToken
              });
              switch (Pw.operationType) {
                case "signIn":
                  const ww = await tU._fromIdTokenResponse(Uw, Pw.operationType, jw);
                  return await Uw._updateCurrentUser(ww.user), ww;
                case "reauthenticate":
                  return Hw(Pw.user, Uw, "internal-error"), tU._forOperation(Pw.user, Pw.operationType, jw);
                default:
                  sw(Uw, "internal-error")
              }
            }))
          }
          async resolveSignIn(ww) {
            const Pw = ww;
            return this.signInResolver(Pw)
          }
        }

        function QF(ww, Pw) {
          var Uw;
          const Dw = (0, Fw.K)(ww),
            uw = Pw;
          return Hw(Pw.customData.operationType, Dw, "argument-error"), Hw(null === (Uw = uw.customData._serverResponse) || void 0 === Uw ? void 0 : Uw.mfaPendingCredential, Dw, "argument-error"), eF._fromError(Dw, uw)
        }
        class hF {
          constructor(ww) {
            this.user = ww, this.enrolledFactors = [], ww._onReload((Pw => {
              Pw.mfaInfo && (this.enrolledFactors = Pw.mfaInfo.map((Pw => qU._fromServerResponse(ww.auth, Pw))))
            }))
          }
          static _fromUser(ww) {
            return new hF(ww)
          }
          async getSession() {
            return tF._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(ww, Pw) {
            const Uw = ww,
              Fw = await this.getSession(),
              Dw = await Xw(this.user, Uw._process(this.user.auth, Fw, Pw));
            return await this.user._updateTokensIfNecessary(Dw), this.user.reload()
          }
          async unenroll(ww) {
            const Pw = "string" === typeof ww ? ww : ww.uid,
              Uw = await this.user.getIdToken();
            try {
              const ww = await Xw(this.user, (Fw = this.user.auth, Dw = {
                idToken: Uw,
                mfaEnrollmentId: Pw
              }, Gw(Fw, "POST", "/v2/accounts/mfaEnrollment:withdraw", xw(Fw, Dw))));
              this.enrolledFactors = this.enrolledFactors.filter((ww => {
                let {
                  uid: Uw
                } = ww;
                return Uw !== Pw
              })), await this.user._updateTokensIfNecessary(ww), await this.user.reload()
            } catch (uw) {
              throw uw
            }
            var Fw, Dw
          }
        }
        const EF = new WeakMap;

        function ZF(ww) {
          const Pw = (0, Fw.K)(ww);
          return EF.has(Pw) || EF.set(Pw, hF._fromUser(Pw)), EF.get(Pw)
        }
        const gF = "__sak";
        class WF {
          constructor(ww, Pw) {
            this.storageRetriever = ww, this.type = Pw
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(gF, "1"), this.storage.removeItem(gF), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (ww) {
              return Promise.resolve(!1)
            }
          }
          _set(ww, Pw) {
            return this.storage.setItem(ww, JSON.stringify(Pw)), Promise.resolve()
          }
          _get(ww) {
            const Pw = this.storage.getItem(ww);
            return Promise.resolve(Pw ? JSON.parse(Pw) : null)
          }
          _remove(ww) {
            return this.storage.removeItem(ww), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class nF extends WF {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (ww, Pw) => this.onStorageEvent(ww, Pw), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const ww = (0, Fw.L)();
              return QP(ww) || nP(ww)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (ww) {
                return !1
              }
            }(), this.fallbackToPolling = sP(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(ww) {
            for (const Pw of Object.keys(this.listeners)) {
              const Uw = this.storage.getItem(Pw),
                Fw = this.localCache[Pw];
              Uw !== Fw && ww(Pw, Fw, Uw)
            }
          }
          onStorageEvent(ww) {
            let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!ww.key) return void this.forAllChangedKeys(((ww, Pw, Uw) => {
              this.notifyListeners(ww, Uw)
            }));
            const Uw = ww.key;
            if (Pw ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const Fw = this.storage.getItem(Uw);
              if (ww.newValue !== Fw) null !== ww.newValue ? this.storage.setItem(Uw, ww.newValue) : this.storage.removeItem(Uw);
              else if (this.localCache[Uw] === ww.newValue && !Pw) return
            }
            const Dw = () => {
                const ww = this.storage.getItem(Uw);
                (Pw || this.localCache[Uw] !== ww) && this.notifyListeners(Uw, ww)
              },
              uw = this.storage.getItem(Uw);
            (0, Fw.U)() && 10 === document.documentMode && uw !== ww.newValue && ww.newValue !== ww.oldValue ? setTimeout(Dw, 10) : Dw()
          }
          notifyListeners(ww, Pw) {
            this.localCache[ww] = Pw;
            const Uw = this.listeners[ww];
            if (Uw)
              for (const Fw of Array.from(Uw)) Fw(Pw ? JSON.parse(Pw) : Pw)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((ww, Pw, Uw) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: ww,
                  oldValue: Pw,
                  newValue: Uw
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
          _addListener(ww, Pw) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[ww] || (this.listeners[ww] = new Set, this.localCache[ww] = this.storage.getItem(ww)), this.listeners[ww].add(Pw)
          }
          _removeListener(ww, Pw) {
            this.listeners[ww] && (this.listeners[ww].delete(Pw), 0 === this.listeners[ww].size && delete this.listeners[ww]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(ww, Pw) {
            await super._set(ww, Pw), this.localCache[ww] = JSON.stringify(Pw)
          }
          async _get(ww) {
            const Pw = await super._get(ww);
            return this.localCache[ww] = JSON.stringify(Pw), Pw
          }
          async _remove(ww) {
            await super._remove(ww), delete this.localCache[ww]
          }
        }
        nF.type = "LOCAL";
        const sF = nF;
        class aF extends WF {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(ww, Pw) {}
          _removeListener(ww, Pw) {}
        }
        aF.type = "SESSION";
        const AF = aF;
        class lF {
          constructor(ww) {
            this.eventTarget = ww, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(ww) {
            const Pw = this.receivers.find((Pw => Pw.isListeningto(ww)));
            if (Pw) return Pw;
            const Uw = new lF(ww);
            return this.receivers.push(Uw), Uw
          }
          isListeningto(ww) {
            return this.eventTarget === ww
          }
          async handleEvent(ww) {
            const Pw = ww,
              {
                eventId: Uw,
                eventType: Fw,
                data: Dw
              } = Pw.data,
              uw = this.handlersMap[Fw];
            if (!(null === uw || void 0 === uw ? void 0 : uw.size)) return;
            Pw.ports[0].postMessage({
              status: "ack",
              eventId: Uw,
              eventType: Fw
            });
            const jw = Array.from(uw).map((async ww => ww(Pw.origin, Dw))),
              pw = await
            function(ww) {
              return Promise.all(ww.map((async ww => {
                try {
                  return {
                    fulfilled: !0,
                    value: await ww
                  }
                } catch (Pw) {
                  return {
                    fulfilled: !1,
                    reason: Pw
                  }
                }
              })))
            }(jw);
            Pw.ports[0].postMessage({
              status: "done",
              eventId: Uw,
              eventType: Fw,
              response: pw
            })
          }
          _subscribe(ww, Pw) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[ww] || (this.handlersMap[ww] = new Set), this.handlersMap[ww].add(Pw)
          }
          _unsubscribe(ww, Pw) {
            this.handlersMap[ww] && Pw && this.handlersMap[ww].delete(Pw), Pw && 0 !== this.handlersMap[ww].size || delete this.handlersMap[ww], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function dF() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            Uw = "";
          for (let Fw = 0; Fw < Pw; Fw++) Uw += Math.floor(10 * Math.random());
          return ww + Uw
        }
        lF.receivers = [];
        class HF {
          constructor(ww) {
            this.target = ww, this.handlers = new Set
          }
          removeMessageHandler(ww) {
            ww.messageChannel && (ww.messageChannel.port1.removeEventListener("message", ww.oe), ww.messageChannel.port1.close()), this.handlers.delete(ww)
          }
          async _send(ww, Pw) {
            let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const Fw = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!Fw) throw new Error("connection_unavailable");
            let Dw, uw;
            return new Promise(((jw, pw) => {
              const ow = dF("", 20);
              Fw.port1.start();
              const Lw = setTimeout((() => {
                pw(new Error("unsupported_event"))
              }), Uw);
              uw = {
                messageChannel: Fw,
                oe(ww) {
                  const Pw = ww;
                  if (Pw.data.eventId === ow) switch (Pw.data.status) {
                    case "ack":
                      clearTimeout(Lw), Dw = setTimeout((() => {
                        pw(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(Dw), jw(Pw.data.response);
                      break;
                    default:
                      clearTimeout(Lw), clearTimeout(Dw), pw(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(uw), Fw.port1.addEventListener("message", uw.oe), this.target.postMessage({
                eventType: ww,
                eventId: ow,
                data: Pw
              }, [Fw.port2])
            })).finally((() => {
              uw && this.removeMessageHandler(uw)
            }))
          }
        }

        function qF() {
          return window
        }

        function MF() {
          return "undefined" !== typeof qF().WorkerGlobalScope && "function" === typeof qF().importScripts
        }
        const mF = "firebaseLocalStorageDb",
          fF = "firebaseLocalStorage",
          BF = "fbase_key";
        class zF {
          constructor(ww) {
            this.request = ww
          }
          toPromise() {
            return new Promise(((ww, Pw) => {
              this.request.addEventListener("success", (() => {
                ww(this.request.result)
              })), this.request.addEventListener("error", (() => {
                Pw(this.request.error)
              }))
            }))
          }
        }

        function YF(ww, Pw) {
          return ww.transaction([fF], Pw ? "readwrite" : "readonly").objectStore(fF)
        }

        function SF() {
          const ww = indexedDB.open(mF, 1);
          return new Promise(((Pw, Uw) => {
            ww.addEventListener("error", (() => {
              Uw(ww.error)
            })), ww.addEventListener("upgradeneeded", (() => {
              const Pw = ww.result;
              try {
                Pw.createObjectStore(fF, {
                  keyPath: BF
                })
              } catch (Fw) {
                Uw(Fw)
              }
            })), ww.addEventListener("success", (async () => {
              const Uw = ww.result;
              Uw.objectStoreNames.contains(fF) ? Pw(Uw) : (Uw.close(), await
                function() {
                  const ww = indexedDB.deleteDatabase(mF);
                  return new zF(ww).toPromise()
                }(), Pw(await SF()))
            }))
          }))
        }
        async function iF(ww, Pw, Uw) {
          const Fw = YF(ww, !0).put({
            [BF]: Pw,
            value: Uw
          });
          return new zF(Fw).toPromise()
        }

        function kF(ww, Pw) {
          const Uw = YF(ww, !0).delete(Pw);
          return new zF(Uw).toPromise()
        }
        class xF {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await SF()), this.db
          }
          async _withRetries(ww) {
            let Pw = 0;
            for (;;) try {
              const Pw = await this._openDb();
              return await ww(Pw)
            } catch (Uw) {
              if (Pw++ > 3) throw Uw;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return MF() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = lF._getInstance(MF() ? self : null), this.receiver._subscribe("keyChanged", (async (ww, Pw) => ({
              keyProcessed: (await this._poll()).includes(Pw.key)
            }))), this.receiver._subscribe("ping", (async (ww, Pw) => ["keyChanged"]))
          }
          async initializeSender() {
            var ww, Pw;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (ww) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new HF(this.activeServiceWorker);
            const Uw = await this.sender._send("ping", {}, 800);
            Uw && (null === (ww = Uw[0]) || void 0 === ww ? void 0 : ww.fulfilled) && (null === (Pw = Uw[0]) || void 0 === Pw ? void 0 : Pw.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(ww) {
            if (this.sender && this.activeServiceWorker && function() {
                var ww;
                return (null === (ww = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === ww ? void 0 : ww.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: ww
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (Pw) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const ww = await SF();
              return await iF(ww, gF, "1"), await kF(ww, gF), !0
            } catch (ww) {}
            return !1
          }
          async _withPendingWrite(ww) {
            this.pendingWrites++;
            try {
              await ww()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(ww, Pw) {
            return this._withPendingWrite((async () => (await this._withRetries((Uw => iF(Uw, ww, Pw))), this.localCache[ww] = Pw, this.notifyServiceWorker(ww))))
          }
          async _get(ww) {
            const Pw = await this._withRetries((Pw => async function(ww, Pw) {
              const Uw = YF(ww, !1).get(Pw),
                Fw = await new zF(Uw).toPromise();
              return void 0 === Fw ? null : Fw.value
            }(Pw, ww)));
            return this.localCache[ww] = Pw, Pw
          }
          async _remove(ww) {
            return this._withPendingWrite((async () => (await this._withRetries((Pw => kF(Pw, ww))), delete this.localCache[ww], this.notifyServiceWorker(ww))))
          }
          async _poll() {
            const ww = await this._withRetries((ww => {
              const Pw = YF(ww, !1).getAll();
              return new zF(Pw).toPromise()
            }));
            if (!ww) return [];
            if (0 !== this.pendingWrites) return [];
            const Pw = [],
              Uw = new Set;
            for (const {
                fbase_key: Fw,
                value: Dw
              }
              of ww) Uw.add(Fw), JSON.stringify(this.localCache[Fw]) !== JSON.stringify(Dw) && (this.notifyListeners(Fw, Dw), Pw.push(Fw));
            for (const Fw of Object.keys(this.localCache)) this.localCache[Fw] && !Uw.has(Fw) && (this.notifyListeners(Fw, null), Pw.push(Fw));
            return Pw
          }
          notifyListeners(ww, Pw) {
            this.localCache[ww] = Pw;
            const Uw = this.listeners[ww];
            if (Uw)
              for (const Fw of Array.from(Uw)) Fw(Pw)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(ww, Pw) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[ww] || (this.listeners[ww] = new Set, this._get(ww)), this.listeners[ww].add(Pw)
          }
          _removeListener(ww, Pw) {
            this.listeners[ww] && (this.listeners[ww].delete(Pw), 0 === this.listeners[ww].size && delete this.listeners[ww]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        xF.type = "LOCAL";
        const GF = xF;
        const vF = 1e12;
        class CF {
          constructor(ww) {
            this.auth = ww, this.counter = vF, this._widgets = new Map
          }
          render(ww, Pw) {
            const Uw = this.counter;
            return this._widgets.set(Uw, new yF(ww, this.auth.name, Pw || {})), this.counter++, Uw
          }
          reset(ww) {
            var Pw;
            const Uw = ww || vF;
            null === (Pw = this._widgets.get(Uw)) || void 0 === Pw || Pw.delete(), this._widgets.delete(Uw)
          }
          getResponse(ww) {
            var Pw;
            const Uw = ww || vF;
            return (null === (Pw = this._widgets.get(Uw)) || void 0 === Pw ? void 0 : Pw.getResponse()) || ""
          }
          async execute(ww) {
            var Pw;
            const Uw = ww || vF;
            return null === (Pw = this._widgets.get(Uw)) || void 0 === Pw || Pw.execute(), ""
          }
        }
        class yF {
          constructor(ww, Pw, Uw) {
            this.params = Uw, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const Fw = "string" === typeof ww ? document.getElementById(ww) : ww;
            Hw(Fw, "argument-error", {
              appName: Pw
            }), this.container = Fw, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(ww) {
                const Pw = [],
                  Uw = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let Fw = 0; Fw < ww; Fw++) Pw.push(Uw.charAt(Math.floor(Math.random() * Uw.length)));
                return Pw.join("")
              }(50);
              const {
                callback: ww,
                "expired-callback": Pw
              } = this.params;
              if (ww) try {
                ww(this.responseToken)
              } catch (Uw) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, Pw) try {
                  Pw()
                } catch (Uw) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const RF = MP("rcb"),
          OF = new zw(3e4, 6e4);
        class cF {
          constructor() {
            var ww;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (ww = qF().grecaptcha) || void 0 === ww ? void 0 : ww.render)
          }
          load(ww) {
            let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return Hw(function(ww) {
              return ww.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(ww)
            }(Pw), ww, "argument-error"), this.shouldResolveImmediately(Pw) && lP(qF().grecaptcha) ? Promise.resolve(qF().grecaptcha) : new Promise(((Uw, Dw) => {
              const uw = qF().setTimeout((() => {
                Dw(aw(ww, "network-request-failed"))
              }), OF.get());
              qF()[RF] = () => {
                qF().clearTimeout(uw), delete qF()[RF];
                const Fw = qF().grecaptcha;
                if (!Fw || !lP(Fw)) return void Dw(aw(ww, "internal-error"));
                const jw = Fw.render;
                Fw.render = (ww, Pw) => {
                  const Uw = jw(ww, Pw);
                  return this.counter++, Uw
                }, this.hostLanguage = Pw, Uw(Fw)
              };
              qP(`https://www.google.com/recaptcha/api.js??${(0,Fw.fb)({onload:RF,render:"explicit",hl:Pw})}`).catch((() => {
                clearTimeout(uw), Dw(aw(ww, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(ww) {
            var Pw;
            return !!(null === (Pw = qF().grecaptcha) || void 0 === Pw ? void 0 : Pw.render) && (ww === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class TF {
          async load(ww) {
            return new CF(ww)
          }
          clearedOneInstance() {}
        }
        const JF = "recaptcha",
          VF = {
            theme: "light",
            type: "image"
          };
        class rF {
          constructor(ww) {
            let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, VF),
              Uw = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = Pw, this.type = JF, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = YP(Uw), this.isInvisible = "invisible" === this.parameters.size, Hw("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const Fw = "string" === typeof ww ? document.getElementById(ww) : ww;
            Hw(Fw, this.auth, "argument-error"), this.container = Fw, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new TF : new cF, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const ww = await this.render(),
              Pw = this.getAssertedRecaptcha(),
              Uw = Pw.getResponse(ww);
            return Uw || new Promise((Uw => {
              const Fw = ww => {
                ww && (this.tokenChangeListeners.delete(Fw), Uw(ww))
              };
              this.tokenChangeListeners.add(Fw), this.isInvisible && Pw.execute(ww)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (ww) {
              return Promise.reject(ww)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((ww => {
              throw this.renderPromise = null, ww
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((ww => {
              this.container.removeChild(ww)
            }))
          }
          validateStartingState() {
            Hw(!this.parameters.sitekey, this.auth, "argument-error"), Hw(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), Hw("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(ww) {
            return Pw => {
              if (this.tokenChangeListeners.forEach((ww => ww(Pw))), "function" === typeof ww) ww(Pw);
              else if ("string" === typeof ww) {
                const Uw = qF()[ww];
                "function" === typeof Uw && Uw(Pw)
              }
            }
          }
          assertNotDestroyed() {
            Hw(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let ww = this.container;
              if (!this.isInvisible) {
                const Pw = document.createElement("div");
                ww.appendChild(Pw), ww = Pw
              }
              this.widgetId = this.getAssertedRecaptcha().render(ww, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            Hw(fw() && !MF(), this.auth, "internal-error"), await
            function() {
              let ww = null;
              return new Promise((Pw => {
                "complete" !== document.readyState ? (ww = () => Pw(), window.addEventListener("load", ww)) : Pw()
              })).catch((Pw => {
                throw ww && window.removeEventListener("load", ww), Pw
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const ww = await async function(ww) {
              return (await Gw(ww, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            Hw(ww, this.auth, "internal-error"), this.parameters.sitekey = ww
          }
          getAssertedRecaptcha() {
            return Hw(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class IF {
          constructor(ww, Pw) {
            this.verificationId = ww, this.onConfirmation = Pw
          }
          confirm(ww) {
            const Pw = XP._fromVerification(this.verificationId, ww);
            return this.onConfirmation(Pw)
          }
        }
        async function XF(ww, Pw, Uw) {
          const Dw = YP(ww),
            uw = await wD(Dw, Pw, (0, Fw.K)(Uw));
          return new IF(uw, (ww => AU(Dw, ww)))
        }
        async function NF(ww, Pw, Uw) {
          const Dw = (0, Fw.K)(ww);
          await nU(!1, Dw, "phone");
          const uw = await wD(Dw.auth, Pw, (0, Fw.K)(Uw));
          return new IF(uw, (ww => lU(Dw, ww)))
        }
        async function bF(ww, Pw, Uw) {
          const Dw = (0, Fw.K)(ww),
            uw = await wD(Dw.auth, Pw, (0, Fw.K)(Uw));
          return new IF(uw, (ww => dU(Dw, ww)))
        }
        async function wD(ww, Pw, Uw) {
          var Fw;
          const Dw = await Uw.verify();
          try {
            let uw;
            if (Hw("string" === typeof Dw, ww, "argument-error"), Hw(Uw.type === JF, ww, "argument-error"), uw = "string" === typeof Pw ? {
                phoneNumber: Pw
              } : Pw, "session" in uw) {
              const Pw = uw.session;
              if ("phoneNumber" in uw) {
                Hw("enroll" === Pw.type, ww, "internal-error");
                const Uw = await
                function(ww, Pw) {
                  return Gw(ww, "POST", "/v2/accounts/mfaEnrollment:start", xw(ww, Pw))
                }(ww, {
                  idToken: Pw.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: uw.phoneNumber,
                    recaptchaToken: Dw
                  }
                });
                return Uw.phoneSessionInfo.sessionInfo
              } {
                Hw("signin" === Pw.type, ww, "internal-error");
                const Uw = (null === (Fw = uw.multiFactorHint) || void 0 === Fw ? void 0 : Fw.uid) || uw.multiFactorUid;
                Hw(Uw, ww, "missing-multi-factor-info");
                const jw = await
                function(ww, Pw) {
                  return Gw(ww, "POST", "/v2/accounts/mfaSignIn:start", xw(ww, Pw))
                }(ww, {
                  mfaPendingCredential: Pw.credential,
                  mfaEnrollmentId: Uw,
                  phoneSignInInfo: {
                    recaptchaToken: Dw
                  }
                });
                return jw.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: Pw
              } = await async function(ww, Pw) {
                return Gw(ww, "POST", "/v1/accounts:sendVerificationCode", xw(ww, Pw))
              }(ww, {
                phoneNumber: uw.phoneNumber,
                recaptchaToken: Dw
              });
              return Pw
            }
          } finally {
            Uw._reset()
          }
        }
        async function PD(ww, Pw) {
          await WU((0, Fw.K)(ww), Pw)
        }
        class UD {
          constructor(ww) {
            this.providerId = UD.PROVIDER_ID, this.auth = YP(ww)
          }
          verifyPhoneNumber(ww, Pw) {
            return wD(this.auth, ww, (0, Fw.K)(Pw))
          }
          static credential(ww, Pw) {
            return XP._fromVerification(ww, Pw)
          }
          static credentialFromResult(ww) {
            const Pw = ww;
            return UD.credentialFromTaggedObject(Pw)
          }
          static credentialFromError(ww) {
            return UD.credentialFromTaggedObject(ww.customData || {})
          }
          static credentialFromTaggedObject(ww) {
            let {
              _tokenResponse: Pw
            } = ww;
            if (!Pw) return null;
            const {
              phoneNumber: Uw,
              temporaryProof: Fw
            } = Pw;
            return Uw && Fw ? XP._fromTokenResponse(Uw, Fw) : null
          }
        }

        function FD(ww, Pw) {
          return Pw ? jP(Pw) : (Hw(ww._popupRedirectResolver, ww, "argument-error"), ww._popupRedirectResolver)
        }
        UD.PROVIDER_ID = "phone", UD.PHONE_SIGN_IN_METHOD = "phone";
        class DD extends vP {
          constructor(ww) {
            super("custom", "custom"), this.params = ww
          }
          _getIdTokenResponse(ww) {
            return VP(ww, this._buildIdpRequest())
          }
          _linkToIdToken(ww, Pw) {
            return VP(ww, this._buildIdpRequest(Pw))
          }
          _getReauthenticationResolver(ww) {
            return VP(ww, this._buildIdpRequest())
          }
          _buildIdpRequest(ww) {
            const Pw = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return ww && (Pw.idToken = ww), Pw
          }
        }

        function uD(ww) {
          return aU(ww.auth, new DD(ww), ww.bypassAuthState)
        }

        function jD(ww) {
          const {
            auth: Pw,
            user: Uw
          } = ww;
          return Hw(Uw, Pw, "internal-error"), sU(Uw, new DD(ww), ww.bypassAuthState)
        }
        async function pD(ww) {
          const {
            auth: Pw,
            user: Uw
          } = ww;
          return Hw(Uw, Pw, "internal-error"), WU(Uw, new DD(ww), ww.bypassAuthState)
        }
        class oD {
          constructor(ww, Pw, Uw, Fw) {
            let Dw = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = ww, this.resolver = Uw, this.user = Fw, this.bypassAuthState = Dw, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(Pw) ? Pw : [Pw]
          }
          execute() {
            return new Promise((async (ww, Pw) => {
              this.pendingPromise = {
                resolve: ww,
                reject: Pw
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (Uw) {
                this.reject(Uw)
              }
            }))
          }
          async onAuthEvent(ww) {
            const {
              urlResponse: Pw,
              sessionId: Uw,
              postBody: Fw,
              tenantId: Dw,
              error: uw,
              type: jw
            } = ww;
            if (uw) return void this.reject(uw);
            const pw = {
              auth: this.auth,
              requestUri: Pw,
              sessionId: Uw,
              tenantId: Dw || void 0,
              postBody: Fw || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(jw)(pw))
            } catch (ow) {
              this.reject(ow)
            }
          }
          onError(ww) {
            this.reject(ww)
          }
          getIdpTask(ww) {
            switch (ww) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return uD;
              case "linkViaPopup":
              case "linkViaRedirect":
                return pD;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return jD;
              default:
                sw(this.auth, "internal-error")
            }
          }
          resolve(ww) {
            Mw(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(ww), this.unregisterAndCleanUp()
          }
          reject(ww) {
            Mw(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(ww), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const LD = new zw(2e3, 1e4);
        async function KD(ww, Pw, Uw) {
          const Fw = YP(ww);
          lw(ww, Pw, PU);
          const Dw = FD(Fw, Uw);
          return new QD(Fw, "signInViaPopup", Pw, Dw).executeNotNull()
        }
        async function tD(ww, Pw, Uw) {
          const Dw = (0, Fw.K)(ww);
          lw(Dw.auth, Pw, PU);
          const uw = FD(Dw.auth, Uw);
          return new QD(Dw.auth, "reauthViaPopup", Pw, uw, Dw).executeNotNull()
        }
        async function eD(ww, Pw, Uw) {
          const Dw = (0, Fw.K)(ww);
          lw(Dw.auth, Pw, PU);
          const uw = FD(Dw.auth, Uw);
          return new QD(Dw.auth, "linkViaPopup", Pw, uw, Dw).executeNotNull()
        }
        class QD extends oD {
          constructor(ww, Pw, Uw, Fw, Dw) {
            super(ww, Pw, Fw, Dw), this.provider = Uw, this.authWindow = null, this.pollId = null, QD.currentPopupAction && QD.currentPopupAction.cancel(), QD.currentPopupAction = this
          }
          async executeNotNull() {
            const ww = await this.execute();
            return Hw(ww, this.auth, "internal-error"), ww
          }
          async onExecution() {
            Mw(1 === this.filter.length, "Popup operations only handle one event");
            const ww = dF();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], ww), this.authWindow.associatedEvent = ww, this.resolver._originValidation(this.auth).catch((ww => {
              this.reject(ww)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (ww => {
              ww || this.reject(aw(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var ww;
            return (null === (ww = this.authWindow) || void 0 === ww ? void 0 : ww.associatedEvent) || null
          }
          cancel() {
            this.reject(aw(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, QD.currentPopupAction = null
          }
          pollUserCancellation() {
            const ww = () => {
              var Pw, Uw;
              (null === (Uw = null === (Pw = this.authWindow) || void 0 === Pw ? void 0 : Pw.window) || void 0 === Uw ? void 0 : Uw.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(aw(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(ww, LD.get())
            };
            ww()
          }
        }
        QD.currentPopupAction = null;
        const hD = "pendingRedirect",
          ED = new Map;
        class ZD extends oD {
          constructor(ww, Pw) {
            super(ww, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], Pw, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let ww = ED.get(this.auth._key());
            if (!ww) {
              try {
                const Pw = await async function(ww, Pw) {
                  const Uw = sD(Pw),
                    Fw = nD(ww);
                  if (!await Fw._isAvailable()) return !1;
                  const Dw = "true" === await Fw._get(Uw);
                  return await Fw._remove(Uw), Dw
                }(this.resolver, this.auth) ? await super.execute() : null;
                ww = () => Promise.resolve(Pw)
              } catch (Pw) {
                ww = () => Promise.reject(Pw)
              }
              ED.set(this.auth._key(), ww)
            }
            return this.bypassAuthState || ED.set(this.auth._key(), (() => Promise.resolve(null))), ww()
          }
          async onAuthEvent(ww) {
            if ("signInViaRedirect" === ww.type) return super.onAuthEvent(ww);
            if ("unknown" !== ww.type) {
              if (ww.eventId) {
                const Pw = await this.auth._redirectUserForId(ww.eventId);
                if (Pw) return this.user = Pw, super.onAuthEvent(ww);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function gD(ww, Pw) {
          return nD(ww)._set(sD(Pw), "true")
        }

        function WD(ww, Pw) {
          ED.set(ww._key(), Pw)
        }

        function nD(ww) {
          return jP(ww._redirectPersistence)
        }

        function sD(ww) {
          return LP(hD, ww.config.apiKey, ww.name)
        }

        function aD(ww, Pw, Uw) {
          return async function(ww, Pw, Uw) {
            const Fw = YP(ww);
            lw(ww, Pw, PU), await Fw._initializationPromise;
            const Dw = FD(Fw, Uw);
            return await gD(Dw, Fw), Dw._openRedirect(Fw, Pw, "signInViaRedirect")
          }(ww, Pw, Uw)
        }

        function AD(ww, Pw, Uw) {
          return async function(ww, Pw, Uw) {
            const Dw = (0, Fw.K)(ww);
            lw(Dw.auth, Pw, PU), await Dw.auth._initializationPromise;
            const uw = FD(Dw.auth, Uw);
            await gD(uw, Dw.auth);
            const jw = await qD(Dw);
            return uw._openRedirect(Dw.auth, Pw, "reauthViaRedirect", jw)
          }(ww, Pw, Uw)
        }

        function lD(ww, Pw, Uw) {
          return async function(ww, Pw, Uw) {
            const Dw = (0, Fw.K)(ww);
            lw(Dw.auth, Pw, PU), await Dw.auth._initializationPromise;
            const uw = FD(Dw.auth, Uw);
            await nU(!1, Dw, Pw.providerId), await gD(uw, Dw.auth);
            const jw = await qD(Dw);
            return uw._openRedirect(Dw.auth, Pw, "linkViaRedirect", jw)
          }(ww, Pw, Uw)
        }
        async function dD(ww, Pw) {
          return await YP(ww)._initializationPromise, HD(ww, Pw, !1)
        }
        async function HD(ww, Pw) {
          let Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const Fw = YP(ww),
            Dw = FD(Fw, Pw),
            uw = new ZD(Fw, Dw, Uw),
            jw = await uw.execute();
          return jw && !Uw && (delete jw.user._redirectEventId, await Fw._persistUserIfCurrent(jw.user), await Fw._setRedirectUser(null, Pw)), jw
        }
        async function qD(ww) {
          const Pw = dF(`${ww.uid}:::`);
          return ww._redirectEventId = Pw, await ww.auth._setRedirectUser(ww), await ww.auth._persistUserIfCurrent(ww), Pw
        }
        class MD {
          constructor(ww) {
            this.auth = ww, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(ww) {
            this.consumers.add(ww), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, ww) && (this.sendToConsumer(this.queuedRedirectEvent, ww), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(ww) {
            this.consumers.delete(ww)
          }
          onEvent(ww) {
            if (this.hasEventBeenHandled(ww)) return !1;
            let Pw = !1;
            return this.consumers.forEach((Uw => {
              this.isEventForConsumer(ww, Uw) && (Pw = !0, this.sendToConsumer(ww, Uw), this.saveEventToCache(ww))
            })), this.hasHandledPotentialRedirect || ! function(ww) {
              switch (ww.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return fD(ww);
                default:
                  return !1
              }
            }(ww) || (this.hasHandledPotentialRedirect = !0, Pw || (this.queuedRedirectEvent = ww, Pw = !0)), Pw
          }
          sendToConsumer(ww, Pw) {
            var Uw;
            if (ww.error && !fD(ww)) {
              const Fw = (null === (Uw = ww.error.code) || void 0 === Uw ? void 0 : Uw.split("auth/")[1]) || "internal-error";
              Pw.onError(aw(this.auth, Fw))
            } else Pw.onAuthEvent(ww)
          }
          isEventForConsumer(ww, Pw) {
            const Uw = null === Pw.eventId || !!ww.eventId && ww.eventId === Pw.eventId;
            return Pw.filter.includes(ww.type) && Uw
          }
          hasEventBeenHandled(ww) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(mD(ww))
          }
          saveEventToCache(ww) {
            this.cachedEventUids.add(mD(ww)), this.lastProcessedEventTime = Date.now()
          }
        }

        function mD(ww) {
          return [ww.type, ww.eventId, ww.sessionId, ww.tenantId].filter((ww => ww)).join("-")
        }

        function fD(ww) {
          let {
            type: Pw,
            error: Uw
          } = ww;
          return "unknown" === Pw && "auth/no-auth-event" === (null === Uw || void 0 === Uw ? void 0 : Uw.code)
        }
        const BD = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          zD = /^https?/;
        async function YD(ww) {
          if (ww.config.emulator) return;
          const {
            authorizedDomains: Pw
          } = await async function(ww) {
            return Gw(ww, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(ww);
          for (const Fw of Pw) try {
            if (SD(Fw)) return
          } catch (Uw) {}
          sw(ww, "unauthorized-domain")
        }

        function SD(ww) {
          const Pw = mw(),
            {
              protocol: Uw,
              hostname: Fw
            } = new URL(Pw);
          if (ww.startsWith("chrome-extension://")) {
            const Dw = new URL(ww);
            return "" === Dw.hostname && "" === Fw ? "chrome-extension:" === Uw && ww.replace("chrome-extension://", "") === Pw.replace("chrome-extension://", "") : "chrome-extension:" === Uw && Dw.hostname === Fw
          }
          if (!zD.test(Uw)) return !1;
          if (BD.test(ww)) return Fw === ww;
          const Dw = ww.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + Dw + "|" + Dw + ")$", "i").test(Fw)
        }
        const iD = new zw(3e4, 6e4);

        function kD() {
          const ww = qF().___jsl;
          if (null === ww || void 0 === ww ? void 0 : ww.H)
            for (const Pw of Object.keys(ww.H))
              if (ww.H[Pw].r = ww.H[Pw].r || [], ww.H[Pw].L = ww.H[Pw].L || [], ww.H[Pw].r = [...ww.H[Pw].L], ww.CP)
                for (let Uw = 0; Uw < ww.CP.length; Uw++) ww.CP[Uw] = null
        }
        let xD = null;

        function GD(ww) {
          return xD = xD || function(ww) {
            return new Promise(((Pw, Uw) => {
              var Fw, Dw, uw;

              function jw() {
                kD(), gapi.load("gapi.iframes", {
                  callback: () => {
                    Pw(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    kD(), Uw(aw(ww, "network-request-failed"))
                  },
                  timeout: iD.get()
                })
              }
              if (null === (Dw = null === (Fw = qF().gapi) || void 0 === Fw ? void 0 : Fw.iframes) || void 0 === Dw ? void 0 : Dw.Iframe) Pw(gapi.iframes.getContext());
              else {
                if (!(null === (uw = qF().gapi) || void 0 === uw ? void 0 : uw.load)) {
                  const Pw = MP("iframefcb");
                  return qF()[Pw] = () => {
                    gapi.load ? jw() : Uw(aw(ww, "network-request-failed"))
                  }, qP(`https://apis.google.com/js/api.js?onload=${Pw}`).catch((ww => Uw(ww)))
                }
                jw()
              }
            })).catch((ww => {
              throw xD = null, ww
            }))
          }(ww), xD
        }
        const vD = new zw(5e3, 15e3),
          CD = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          yD = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function RD(ww) {
          const Pw = ww.config;
          Hw(Pw.authDomain, ww, "auth-domain-config-required");
          const Uw = Pw.emulator ? Yw(Pw, "emulator/auth/iframe") : `https://${ww.config.authDomain}/__/auth/iframe`,
            uw = {
              apiKey: Pw.apiKey,
              appName: ww.name,
              v: Dw.f
            },
            jw = yD.get(ww.config.apiHost);
          jw && (uw.eid = jw);
          const pw = ww._getFrameworks();
          return pw.length && (uw.fw = pw.join(",")), `${Uw}?${(0,Fw.fb)(uw).slice(1)}`
        }
        const OD = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class cD {
          constructor(ww) {
            this.window = ww, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (ww) {}
          }
        }

        function TD(ww, Pw, Uw) {
          let Dw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            uw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const jw = Math.max((window.screen.availHeight - uw) / 2, 0).toString(),
            pw = Math.max((window.screen.availWidth - Dw) / 2, 0).toString();
          let ow = "";
          const Lw = Object.assign(Object.assign({}, OD), {
              width: Dw.toString(),
              height: uw.toString(),
              top: jw,
              left: pw
            }),
            Kw = (0, Fw.L)().toLowerCase();
          Uw && (ow = hP(Kw) ? "_blank" : Uw), eP(Kw) && (Pw = Pw || "http://localhost", Lw.scrollbars = "yes");
          const tw = Object.entries(Lw).reduce(((ww, Pw) => {
            let [Uw, Fw] = Pw;
            return `${ww}${Uw}=${Fw},`
          }), "");
          if (function() {
              var ww;
              return nP(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Fw.L)()) && !!(null === (ww = window.navigator) || void 0 === ww ? void 0 : ww.standalone)
            }(Kw) && "_self" !== ow) return function(ww, Pw) {
            const Uw = document.createElement("a");
            Uw.href = ww, Uw.target = Pw;
            const Fw = document.createEvent("MouseEvent");
            Fw.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), Uw.dispatchEvent(Fw)
          }(Pw || "", ow), new cD(null);
          const ew = window.open(Pw || "", ow, tw);
          Hw(ew, ww, "popup-blocked");
          try {
            ew.focus()
          } catch (Qw) {}
          return new cD(ew)
        }
        const JD = "__/auth/handler",
          VD = "emulator/auth/handler",
          rD = encodeURIComponent("fac");
        async function ID(ww, Pw, Uw, uw, jw, pw) {
            Hw(ww.config.authDomain, ww, "auth-domain-config-required"), Hw(ww.config.apiKey, ww, "invalid-api-key");
            const ow = {
              apiKey: ww.config.apiKey,
              appName: ww.name,
              authType: Uw,
              redirectUrl: uw,
              v: Dw.f,
              eventId: jw
            };
            if (Pw instanceof PU) {
              Pw.setDefaultLanguage(ww.languageCode), ow.providerId = Pw.providerId || "", (0, Fw.R)(Pw.getCustomParameters()) || (ow.customParameters = JSON.stringify(Pw.getCustomParameters()));
              for (const [ww, Pw] of Object.entries(pw || {})) ow[ww] = Pw
            }
            if (Pw instanceof UU) {
              const ww = Pw.getScopes().filter((ww => "" !== ww));
              ww.length > 0 && (ow.scopes = ww.join(","))
            }
            ww.tenantId && (ow.tid = ww.tenantId);
            const Lw = ow;
            for (const Fw of Object.keys(Lw)) void 0 === Lw[Fw] && delete Lw[Fw];
            const Kw = await ww._getAppCheckToken(),
              tw = Kw ? `#${rD}=${encodeURIComponent(Kw)}` : "";
            return `${function(ww){let{config:Pw}=ww;if(!Pw.emulator)return`
            https: //${Pw.authDomain}/${JD}`;return Yw(Pw,VD)}(ww)}?${(0,Fw.fb)(Lw).slice(1)}${tw}`}const XD="webStorageSupport";const ND=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=AF,this._completeRedirectFn=HD,this._overrideRedirectResult=WD}async _openPopup(ww,Pw,Uw,Fw){var Dw;Mw(null===(Dw=this.eventManagers[ww._key()])||void 0===Dw?void 0:Dw.manager,"_initialize() not called before _openPopup()");return TD(ww,await ID(ww,Pw,Uw,mw(),Fw),dF())}async _openRedirect(ww,Pw,Uw,Fw){await this._originValidation(ww);return function(ww){qF().location.href=ww}(await ID(ww,Pw,Uw,mw(),Fw)),new Promise((()=>{}))}_initialize(ww){const Pw=ww._key();if(this.eventManagers[Pw]){const{manager:ww,promise:Uw}=this.eventManagers[Pw];return ww?Promise.resolve(ww):(Mw(Uw,"If manager is not set, promise should be"),Uw)}const Uw=this.initAndGetManager(ww);return this.eventManagers[Pw]={promise:Uw},Uw.catch((()=>{delete this.eventManagers[Pw]})),Uw}async initAndGetManager(ww){const Pw=await async function(ww){const Pw=await GD(ww),Uw=qF().gapi;return Hw(Uw,ww,"internal-error"),Pw.open({where:document.body,url:RD(ww),messageHandlersFilter:Uw.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:CD,dontclear:!0},(Pw=>new Promise((async(Uw,Fw)=>{await Pw.restyle({setHideOnLeave:!1});const Dw=aw(ww,"network-request-failed"),uw=qF().setTimeout((()=>{Fw(Dw)}),vD.get());function jw(){qF().clearTimeout(uw),Uw(Pw)}Pw.ping(jw).then(jw,(()=>{Fw(Dw)}))}))))}(ww),Uw=new MD(ww);return Pw.register("authEvent",(Pw=>{Hw(null===Pw||void 0===Pw?void 0:Pw.authEvent,ww,"invalid-auth-event");return{status:Uw.onEvent(Pw.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[ww._key()]={manager:Uw},this.iframes[ww._key()]=Pw,Uw}_isIframeWebStorageSupported(ww,Pw){this.iframes[ww._key()].send(XD,{type:XD},(Uw=>{var Fw;const Dw=null===(Fw=null===Uw||void 0===Uw?void 0:Uw[0])||void 0===Fw?void 0:Fw[XD];void 0!==Dw&&Pw(!!Dw),sw(ww,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(ww){const Pw=ww._key();return this.originValidationPromises[Pw]||(this.originValidationPromises[Pw]=YD(ww)),this.originValidationPromises[Pw]}get _shouldInitProactively(){return sP()||QP()||nP()}};class bD{constructor(ww){this.factorId=ww}_process(ww,Pw,Uw){switch(Pw.type){case"enroll":return this._finalizeEnroll(ww,Pw.credential,Uw);case"signin":return this._finalizeSignIn(ww,Pw.credential);default:return qw("unexpected MultiFactorSessionType")}}}class wu extends bD{constructor(ww){super("phone"),this.credential=ww}static _fromCredential(ww){return new wu(ww)}_finalizeEnroll(ww,Pw,Uw){return function(ww,Pw){return Gw(ww,"POST","/v2/accounts/mfaEnrollment:finalize",xw(ww,Pw))}(ww,{idToken:Pw,displayName:Uw,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(ww,Pw){return function(ww,Pw){return Gw(ww,"POST","/v2/accounts/mfaSignIn:finalize",xw(ww,Pw))}(ww,{mfaPendingCredential:Pw,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class Pu{constructor(){}static assertion(ww){return wu._fromCredential(ww)}}Pu.FACTOR_ID="phone";class Uu{static assertionForEnrollment(ww,Pw){return Fu._fromSecret(ww,Pw)}static assertionForSignIn(ww,Pw){return Fu._fromEnrollmentId(ww,Pw)}static async generateSecret(ww){const Pw=ww;Hw("undefined"!==typeof Pw.auth,"internal-error");const Uw=await(Fw=Pw.auth,Dw={idToken:Pw.credential,totpEnrollmentInfo:{}},Gw(Fw,"POST","/v2/accounts/mfaEnrollment:start",xw(Fw,Dw)));var Fw,Dw;return Du._fromStartTotpMfaEnrollmentResponse(Uw,Pw.auth)}}Uu.FACTOR_ID="totp";class Fu extends bD{constructor(ww,Pw,Uw){super("totp"),this.otp=ww,this.enrollmentId=Pw,this.secret=Uw}static _fromSecret(ww,Pw){return new Fu(Pw,void 0,ww)}static _fromEnrollmentId(ww,Pw){return new Fu(Pw,ww)}async _finalizeEnroll(ww,Pw,Uw){return Hw("undefined"!==typeof this.secret,ww,"argument-error"),function(ww,Pw){return Gw(ww,"POST","/v2/accounts/mfaEnrollment:finalize",xw(ww,Pw))}(ww,{idToken:Pw,displayName:Uw,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(ww,Pw){Hw(void 0!==this.enrollmentId&&void 0!==this.otp,ww,"argument-error");const Uw={verificationCode:this.otp};return function(ww,Pw){return Gw(ww,"POST","/v2/accounts/mfaSignIn:finalize",xw(ww,Pw))}(ww,{mfaPendingCredential:Pw,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:Uw})}}class Du{constructor(ww,Pw,Uw,Fw,Dw,uw,jw){this.sessionInfo=uw,this.auth=jw,this.secretKey=ww,this.hashingAlgorithm=Pw,this.codeLength=Uw,this.codeIntervalSeconds=Fw,this.enrollmentCompletionDeadline=Dw}static _fromStartTotpMfaEnrollmentResponse(ww,Pw){return new Du(ww.totpSessionInfo.sharedSecretKey,ww.totpSessionInfo.hashingAlgorithm,ww.totpSessionInfo.verificationCodeLength,ww.totpSessionInfo.periodSec,new Date(ww.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),ww.totpSessionInfo.sessionInfo,Pw)}_makeTotpVerificationInfo(ww){return{sessionInfo:this.sessionInfo,verificationCode:ww}}generateQrCodeUrl(ww,Pw){var Uw;let Fw=!1;return(uu(ww)||uu(Pw))&&(Fw=!0),Fw&&(uu(ww)&&(ww=(null===(Uw=this.auth.currentUser)||void 0===Uw?void 0:Uw.email)||"unknownuser"),uu(Pw)&&(Pw=this.auth.name)),`otpauth://totp/${Pw}:${ww}?secret=${this.secretKey}&issuer=${Pw}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function uu(ww){return"undefined"===typeof ww||0===(null===ww||void 0===ww?void 0:ww.length)}var ju="@firebase/auth",pu="0.23.2";class ou{constructor(ww){this.auth=ww,this.internalListeners=new Map}getUid(){var ww;return this.assertAuthConfigured(),(null===(ww=this.auth.currentUser)||void 0===ww?void 0:ww.uid)||null}async getToken(ww){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(ww)}}addAuthTokenListener(ww){if(this.assertAuthConfigured(),this.internalListeners.has(ww))return;const Pw=this.auth.onIdTokenChanged((Pw=>{ww((null===Pw||void 0===Pw?void 0:Pw.stsTokenManager.accessToken)||null)}));this.internalListeners.set(ww,Pw),this.updateProactiveRefresh()}removeAuthTokenListener(ww){this.assertAuthConfigured();const Pw=this.internalListeners.get(ww);Pw&&(this.internalListeners.delete(ww),Pw(),this.updateProactiveRefresh())}assertAuthConfigured(){Hw(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const Lu=(0,Fw.I)("authIdTokenMaxAge")||300;let Ku=null;const tu=ww=>async Pw=>{const Uw=Pw&&await Pw.getIdTokenResult(),Fw=Uw&&((new Date).getTime()-Date.parse(Uw.issuedAtTime))/1e3;if(Fw&&Fw>Lu)return;const Dw=null===Uw||void 0===Uw?void 0:Uw.token;Ku!==Dw&&(Ku=Dw,await fetch(ww,{method:Dw?"POST":"DELETE",headers:Dw?{Authorization:`Bearer ${Dw}`}:{}}))};function eu(){let ww=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,Dw.L)();const Pw=(0,Dw.x)(ww,"auth");if(Pw.isInitialized())return Pw.getImmediate();const Uw=iP(ww,{popupRedirectResolver:ND,persistence:[GF,sF,AF]}),uw=(0,Fw.I)("authTokenSyncURL");if(uw){const ww=tu(uw);uF(Uw,ww,(()=>ww(Uw.currentUser))),DF(Uw,(Pw=>ww(Pw)))}const jw=(0,Fw.G)("auth");return jw&&kP(Uw,`http://${jw}`),Uw}var Qu;Qu="Browser",(0,Dw.A)(new pw.g("auth",((ww,Pw)=>{let{options:Uw}=Pw;const Fw=ww.getProvider("app").getImmediate(),Dw=ww.getProvider("heartbeat"),uw=ww.getProvider("app-check-internal"),{apiKey:jw,authDomain:pw}=Fw.options;Hw(jw&&!jw.includes(":"),"invalid-api-key",{appName:Fw.name});const ow={apiKey:jw,authDomain:pw,clientPlatform:Qu,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:aP(Qu)},Lw=new zP(Fw,Dw,uw,ow);return function(ww,Pw){const Uw=(null===Pw||void 0===Pw?void 0:Pw.persistence)||[],Fw=(Array.isArray(Uw)?Uw:[Uw]).map(jP);(null===Pw||void 0===Pw?void 0:Pw.errorMap)&&ww._updateErrorMap(Pw.errorMap),ww._initializeWithPersistence(Fw,null===Pw||void 0===Pw?void 0:Pw.popupRedirectResolver)}(Lw,Uw),Lw}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((ww,Pw,Uw)=>{ww.getProvider("auth-internal").initialize()}))),(0,Dw.A)(new pw.g("auth-internal",(ww=>(ww=>new ou(ww))(YP(ww.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,Dw.P)(ju,pu,function(ww){switch(ww){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(Qu)),(0,Dw.P)(ju,pu,"esm2017")}};Object.freeze(modules);for(const ww in modules)Object.freeze(modules[ww]);