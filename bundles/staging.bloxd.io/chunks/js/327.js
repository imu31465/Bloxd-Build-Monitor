/*! For license information please see v5qzeo.327.47780e68.chunk.js.LICENSE.txt */
export const id = 327;
export const ids = [327];
export const modules = {
    43129: (YY, QY, bY) => {
        bY.r(QY), bY.d(QY, {
          ActionCodeOperation: () => fY,
          ActionCodeURL: () => SQ,
          AuthCredential: () => tQ,
          AuthErrorCodes: () => KY,
          EmailAuthCredential: () => MQ,
          EmailAuthProvider: () => kQ,
          FacebookAuthProvider: () => lb,
          FactorId: () => VY,
          GithubAuthProvider: () => vb,
          GoogleAuthProvider: () => Hb,
          OAuthCredential: () => XQ,
          OAuthProvider: () => bb,
          OperationType: () => ZY,
          PhoneAuthCredential: () => RQ,
          PhoneAuthProvider: () => QH,
          PhoneMultiFactorGenerator: () => Yv,
          ProviderId: () => yY,
          RecaptchaVerifier: () => Xl,
          SAMLAuthProvider: () => Bb,
          SignInMethod: () => pY,
          TotpMultiFactorGenerator: () => Qv,
          TotpSecret: () => lv,
          TwitterAuthProvider: () => Vb,
          applyActionCode: () => gb,
          beforeAuthStateChanged: () => Hl,
          browserLocalPersistence: () => Dl,
          browserPopupRedirectResolver: () => SH,
          browserSessionPersistence: () => Al,
          checkActionCode: () => zb,
          confirmPasswordReset: () => db,
          connectAuthEmulator: () => uQ,
          createUserWithEmailAndPassword: () => ub,
          debugErrorMap: () => oY,
          deleteUser: () => yl,
          fetchSignInMethodsForEmail: () => Ub,
          getAdditionalUserInfo: () => Yl,
          getAuth: () => Zv,
          getIdToken: () => MY,
          getIdTokenResult: () => aY,
          getMultiFactorResolver: () => fl,
          getRedirectResult: () => mH,
          inMemoryPersistence: () => BQ,
          indexedDBLocalPersistence: () => Wl,
          initializeAuth: () => iQ,
          initializeRecaptchaConfig: () => bl,
          isSignInWithEmailLink: () => tb,
          linkWithCredential: () => Lb,
          linkWithPhoneNumber: () => Sl,
          linkWithPopup: () => ZH,
          linkWithRedirect: () => LH,
          multiFactor: () => Fl,
          onAuthStateChanged: () => vl,
          onIdTokenChanged: () => ll,
          parseActionCodeURL: () => JQ,
          prodErrorMap: () => FY,
          reauthenticateWithCredential: () => mb,
          reauthenticateWithPhoneNumber: () => Jl,
          reauthenticateWithPopup: () => pH,
          reauthenticateWithRedirect: () => AH,
          reload: () => YQ,
          sendEmailVerification: () => Nb,
          sendPasswordResetEmail: () => wb,
          sendSignInLinkToEmail: () => Wb,
          setPersistence: () => Ql,
          signInAnonymously: () => fb,
          signInWithCredential: () => Ab,
          signInWithCustomToken: () => Pb,
          signInWithEmailAndPassword: () => Ob,
          signInWithEmailLink: () => Eb,
          signInWithPhoneNumber: () => Rl,
          signInWithPopup: () => yH,
          signInWithRedirect: () => GH,
          signOut: () => Vl,
          unlink: () => xb,
          updateCurrentUser: () => Bl,
          updateEmail: () => nb,
          updatePassword: () => Mb,
          updatePhoneNumber: () => YH,
          updateProfile: () => sb,
          useDeviceLanguage: () => ql,
          verifyBeforeUpdateEmail: () => Ib,
          verifyPasswordResetCode: () => ib
        });
        var lY = bY(43114),
          HY = bY(43099);

        function vY(YY, QY) {
          var bY = {};
          for (var lY in YY) Object.prototype.hasOwnProperty.call(YY, lY) && QY.indexOf(lY) < 0 && (bY[lY] = YY[lY]);
          if (null != YY && "function" === typeof Object.getOwnPropertySymbols) {
            var HY = 0;
            for (lY = Object.getOwnPropertySymbols(YY); HY < lY.length; HY++) QY.indexOf(lY[HY]) < 0 && Object.prototype.propertyIsEnumerable.call(YY, lY[HY]) && (bY[lY[HY]] = YY[lY[HY]])
          }
          return bY
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var qY = bY(43116),
          BY = bY(43105);
        const VY = {
            PHONE: "phone",
            TOTP: "totp"
          },
          yY = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          pY = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          ZY = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          fY = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function CY() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const oY = function() {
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
          FY = CY,
          xY = new lY.c("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          KY = {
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
          eY = new qY.g("@firebase/auth");

        function DY(YY) {
          if (eY.logLevel <= qY.d.ERROR) {
            for (var QY = arguments.length, bY = new Array(QY > 1 ? QY - 1 : 0), lY = 1; lY < QY; lY++) bY[lY - 1] = arguments[lY];
            eY.error(`Auth (${HY.g}): ${YY}`, ...bY)
          }
        }

        function GY(YY) {
          for (var QY = arguments.length, bY = new Array(QY > 1 ? QY - 1 : 0), lY = 1; lY < QY; lY++) bY[lY - 1] = arguments[lY];
          throw PY(YY, ...bY)
        }

        function AY(YY) {
          for (var QY = arguments.length, bY = new Array(QY > 1 ? QY - 1 : 0), lY = 1; lY < QY; lY++) bY[lY - 1] = arguments[lY];
          return PY(YY, ...bY)
        }

        function LY(YY, QY, bY) {
          const HY = Object.assign(Object.assign({}, FY()), {
            [QY]: bY
          });
          return new lY.c("auth", "Firebase", HY).create(QY, {
            appName: YY.name
          })
        }

        function mY(YY, QY, bY) {
          if (!(QY instanceof bY)) throw bY.name !== QY.constructor.name && GY(YY, "argument-error"), LY(YY, "argument-error", `Type of ${QY.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function PY(YY) {
          for (var QY = arguments.length, bY = new Array(QY > 1 ? QY - 1 : 0), lY = 1; lY < QY; lY++) bY[lY - 1] = arguments[lY];
          if ("string" !== typeof YY) {
            const QY = bY[0],
              lY = [...bY.slice(1)];
            return lY[0] && (lY[0].appName = YY.name), YY._errorFactory.create(QY, ...lY)
          }
          return xY.create(YY, ...bY)
        }

        function rY(YY, QY) {
          if (!YY) {
            for (var bY = arguments.length, lY = new Array(bY > 2 ? bY - 2 : 0), HY = 2; HY < bY; HY++) lY[HY - 2] = arguments[HY];
            throw PY(QY, ...lY)
          }
        }

        function jY(YY) {
          const QY = "INTERNAL ASSERTION FAILED: " + YY;
          throw DY(QY), new Error(QY)
        }

        function cY(YY, QY) {
          YY || jY(QY)
        }

        function hY() {
          var YY;
          return "undefined" !== typeof self && (null === (YY = self.location) || void 0 === YY ? void 0 : YY.href) || ""
        }

        function wY() {
          return "http:" === dY() || "https:" === dY()
        }

        function dY() {
          var YY;
          return "undefined" !== typeof self && (null === (YY = self.location) || void 0 === YY ? void 0 : YY.protocol) || null
        }
        class gY {
          constructor(YY, QY) {
            this.shortDelay = YY, this.longDelay = QY, cY(QY > YY, "Short delay should be less than long delay!"), this.isMobile = (0, lY.X)() || (0, lY.Y)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (wY() || (0, lY.N)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function zY(YY, QY) {
          cY(YY.emulator, "Emulator should always be set here");
          const {
            url: bY
          } = YY.emulator;
          return QY ? `${bY}${QY.startsWith("/")?QY.slice(1):QY}` : bY
        }
        class iY {
          static initialize(YY, QY, bY) {
            this.fetchImpl = YY, QY && (this.headersImpl = QY), bY && (this.responseImpl = bY)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void jY("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void jY("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void jY("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const uY = {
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
          OY = new gY(3e4, 6e4);

        function WY(YY, QY) {
          return YY.tenantId && !QY.tenantId ? Object.assign(Object.assign({}, QY), {
            tenantId: YY.tenantId
          }) : QY
        }
        async function tY(YY, QY, bY, HY) {
          return EY(YY, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let vY = {},
              qY = {};
            HY && ("GET" === QY ? qY = HY : vY = {
              body: JSON.stringify(HY)
            });
            const BY = (0, lY.ab)(Object.assign({
                key: YY.config.apiKey
              }, qY)).slice(1),
              VY = await YY._getAdditionalHeaders();
            return VY["Content-Type"] = "application/json", YY.languageCode && (VY["X-Firebase-Locale"] = YY.languageCode), iY.fetch()(NY(YY, YY.config.apiHost, bY, BY), Object.assign({
              method: QY,
              headers: VY,
              referrerPolicy: "no-referrer"
            }, vY))
          }))
        }
        async function EY(YY, QY, bY) {
          YY._canInitEmulator = !1;
          const HY = Object.assign(Object.assign({}, uY), QY);
          try {
            const QY = new IY(YY),
              lY = await Promise.race([bY(), QY.promise]);
            QY.clearNetworkTimeout();
            const vY = await lY.json();
            if ("needConfirmation" in vY) throw sY(YY, "account-exists-with-different-credential", vY);
            if (lY.ok && !("errorMessage" in vY)) return vY;
            {
              const QY = lY.ok ? vY.errorMessage : vY.error.message,
                [bY, qY] = QY.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === bY) throw sY(YY, "credential-already-in-use", vY);
              if ("EMAIL_EXISTS" === bY) throw sY(YY, "email-already-in-use", vY);
              if ("USER_DISABLED" === bY) throw sY(YY, "user-disabled", vY);
              const BY = HY[bY] || bY.toLowerCase().replace(/[_\s]+/g, "-");
              if (qY) throw LY(YY, BY, qY);
              GY(YY, BY)
            }
          } catch (vY) {
            if (vY instanceof lY.e) throw vY;
            GY(YY, "network-request-failed", {
              message: String(vY)
            })
          }
        }
        async function UY(YY, QY, bY, lY) {
          let HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const vY = await tY(YY, QY, bY, lY, HY);
          return "mfaPendingCredential" in vY && GY(YY, "multi-factor-auth-required", {
            _serverResponse: vY
          }), vY
        }

        function NY(YY, QY, bY, lY) {
          const HY = `${QY}${bY}?${lY}`;
          return YY.config.emulator ? zY(YY.config, HY) : `${YY.config.apiScheme}://${HY}`
        }
        class IY {
          constructor(YY) {
            this.auth = YY, this.timer = null, this.promise = new Promise(((YY, QY) => {
              this.timer = setTimeout((() => QY(AY(this.auth, "network-request-failed"))), OY.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function sY(YY, QY, bY) {
          const lY = {
            appName: YY.name
          };
          bY.email && (lY.email = bY.email), bY.phoneNumber && (lY.phoneNumber = bY.phoneNumber);
          const HY = AY(YY, QY, lY);
          return HY.customData._tokenResponse = bY, HY
        }

        function nY(YY) {
          if (YY) try {
            const QY = new Date(Number(YY));
            if (!isNaN(QY.getTime())) return QY.toUTCString()
          } catch (QY) {}
        }

        function MY(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, lY.J)(YY).getIdToken(QY)
        }
        async function aY(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const bY = (0, lY.J)(YY),
            HY = await bY.getIdToken(QY),
            vY = TY(HY);
          rY(vY && vY.exp && vY.auth_time && vY.iat, bY.auth, "internal-error");
          const qY = "object" === typeof vY.firebase ? vY.firebase : void 0,
            BY = null === qY || void 0 === qY ? void 0 : qY.sign_in_provider;
          return {
            claims: vY,
            token: HY,
            authTime: nY(XY(vY.auth_time)),
            issuedAtTime: nY(XY(vY.iat)),
            expirationTime: nY(XY(vY.exp)),
            signInProvider: BY || null,
            signInSecondFactor: (null === qY || void 0 === qY ? void 0 : qY.sign_in_second_factor) || null
          }
        }

        function XY(YY) {
          return 1e3 * Number(YY)
        }

        function TY(YY) {
          const [QY, bY, HY] = YY.split(".");
          if (void 0 === QY || void 0 === bY || void 0 === HY) return DY("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const YY = (0, lY.k)(bY);
            return YY ? JSON.parse(YY) : (DY("Failed to decode base64 JWT payload"), null)
          } catch (vY) {
            return DY("Caught error parsing JWT payload as JSON", null === vY || void 0 === vY ? void 0 : vY.toString()), null
          }
        }
        async function RY(YY, QY) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return QY;
          try {
            return await QY
          } catch (bY) {
            throw bY instanceof lY.e && function(YY) {
              let {
                code: QY
              } = YY;
              return "auth/user-disabled" === QY || "auth/user-token-expired" === QY
            }(bY) && YY.auth.currentUser === YY && await YY.auth.signOut(), bY
          }
        }
        class SY {
          constructor(YY) {
            this.user = YY, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(YY) {
            var QY;
            if (YY) {
              const YY = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), YY
            } {
              this.errorBackoff = 3e4;
              const YY = (null !== (QY = this.user.stsTokenManager.expirationTime) && void 0 !== QY ? QY : 0) - Date.now() - 3e5;
              return Math.max(0, YY)
            }
          }
          schedule() {
            let YY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const QY = this.getInterval(YY);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), QY)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (YY) {
              return void("auth/network-request-failed" === (null === YY || void 0 === YY ? void 0 : YY.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class JY {
          constructor(YY, QY) {
            this.createdAt = YY, this.lastLoginAt = QY, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = nY(this.lastLoginAt), this.creationTime = nY(this.createdAt)
          }
          _copy(YY) {
            this.createdAt = YY.createdAt, this.lastLoginAt = YY.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function kY(YY) {
          var QY;
          const bY = YY.auth,
            lY = await YY.getIdToken(),
            HY = await RY(YY, async function(YY, QY) {
              return tY(YY, "POST", "/v1/accounts:lookup", QY)
            }(bY, {
              idToken: lY
            }));
          rY(null === HY || void 0 === HY ? void 0 : HY.users.length, bY, "internal-error");
          const qY = HY.users[0];
          YY._notifyReloadListener(qY);
          const BY = (null === (QY = qY.providerUserInfo) || void 0 === QY ? void 0 : QY.length) ? qY.providerUserInfo.map((YY => {
            var {
              providerId: QY
            } = YY, bY = vY(YY, ["providerId"]);
            return {
              providerId: QY,
              uid: bY.rawId || "",
              displayName: bY.displayName || null,
              email: bY.email || null,
              phoneNumber: bY.phoneNumber || null,
              photoURL: bY.photoUrl || null
            }
          })) : [];
          const VY = (yY = YY.providerData, pY = BY, [...yY.filter((YY => !pY.some((QY => QY.providerId === YY.providerId)))), ...pY]);
          var yY, pY;
          const ZY = YY.isAnonymous,
            fY = !(YY.email && qY.passwordHash) && !(null === VY || void 0 === VY ? void 0 : VY.length),
            CY = !!ZY && fY,
            oY = {
              uid: qY.localId,
              displayName: qY.displayName || null,
              photoURL: qY.photoUrl || null,
              email: qY.email || null,
              emailVerified: qY.emailVerified || !1,
              phoneNumber: qY.phoneNumber || null,
              tenantId: qY.tenantId || null,
              providerData: VY,
              metadata: new JY(qY.createdAt, qY.lastLoginAt),
              isAnonymous: CY
            };
          Object.assign(YY, oY)
        }
        async function YQ(YY) {
          const QY = (0, lY.J)(YY);
          await kY(QY), await QY.auth._persistUserIfCurrent(QY), QY.auth._notifyListenersIfCurrent(QY)
        }
        class QQ {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(YY) {
            rY(YY.idToken, "internal-error"), rY("undefined" !== typeof YY.idToken, "internal-error"), rY("undefined" !== typeof YY.refreshToken, "internal-error");
            const QY = "expiresIn" in YY && "undefined" !== typeof YY.expiresIn ? Number(YY.expiresIn) : function(YY) {
              const QY = TY(YY);
              return rY(QY, "internal-error"), rY("undefined" !== typeof QY.exp, "internal-error"), rY("undefined" !== typeof QY.iat, "internal-error"), Number(QY.exp) - Number(QY.iat)
            }(YY.idToken);
            this.updateTokensAndExpiration(YY.idToken, YY.refreshToken, QY)
          }
          async getToken(YY) {
            let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return rY(!this.accessToken || this.refreshToken, YY, "user-token-expired"), QY || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(YY, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(YY, QY) {
            const {
              accessToken: bY,
              refreshToken: HY,
              expiresIn: vY
            } = await async function(YY, QY) {
              const bY = await EY(YY, {}, (async () => {
                const bY = (0, lY.ab)({
                    grant_type: "refresh_token",
                    refresh_token: QY
                  }).slice(1),
                  {
                    tokenApiHost: HY,
                    apiKey: vY
                  } = YY.config,
                  qY = NY(YY, HY, "/v1/token", `key=${vY}`),
                  BY = await YY._getAdditionalHeaders();
                return BY["Content-Type"] = "application/x-www-form-urlencoded", iY.fetch()(qY, {
                  method: "POST",
                  headers: BY,
                  body: bY
                })
              }));
              return {
                accessToken: bY.access_token,
                expiresIn: bY.expires_in,
                refreshToken: bY.refresh_token
              }
            }(YY, QY);
            this.updateTokensAndExpiration(bY, HY, Number(vY))
          }
          updateTokensAndExpiration(YY, QY, bY) {
            this.refreshToken = QY || null, this.accessToken = YY || null, this.expirationTime = Date.now() + 1e3 * bY
          }
          static fromJSON(YY, QY) {
            const {
              refreshToken: bY,
              accessToken: lY,
              expirationTime: HY
            } = QY, vY = new QQ;
            return bY && (rY("string" === typeof bY, "internal-error", {
              appName: YY
            }), vY.refreshToken = bY), lY && (rY("string" === typeof lY, "internal-error", {
              appName: YY
            }), vY.accessToken = lY), HY && (rY("number" === typeof HY, "internal-error", {
              appName: YY
            }), vY.expirationTime = HY), vY
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(YY) {
            this.accessToken = YY.accessToken, this.refreshToken = YY.refreshToken, this.expirationTime = YY.expirationTime
          }
          _clone() {
            return Object.assign(new QQ, this.toJSON())
          }
          _performRefresh() {
            return jY("not implemented")
          }
        }

        function bQ(YY, QY) {
          rY("string" === typeof YY || "undefined" === typeof YY, "internal-error", {
            appName: QY
          })
        }
        class lQ {
          constructor(YY) {
            var {
              uid: QY,
              auth: bY,
              stsTokenManager: lY
            } = YY, HY = vY(YY, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new SY(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = QY, this.auth = bY, this.stsTokenManager = lY, this.accessToken = lY.accessToken, this.displayName = HY.displayName || null, this.email = HY.email || null, this.emailVerified = HY.emailVerified || !1, this.phoneNumber = HY.phoneNumber || null, this.photoURL = HY.photoURL || null, this.isAnonymous = HY.isAnonymous || !1, this.tenantId = HY.tenantId || null, this.providerData = HY.providerData ? [...HY.providerData] : [], this.metadata = new JY(HY.createdAt || void 0, HY.lastLoginAt || void 0)
          }
          async getIdToken(YY) {
            const QY = await RY(this, this.stsTokenManager.getToken(this.auth, YY));
            return rY(QY, this.auth, "internal-error"), this.accessToken !== QY && (this.accessToken = QY, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), QY
          }
          getIdTokenResult(YY) {
            return aY(this, YY)
          }
          reload() {
            return YQ(this)
          }
          _assign(YY) {
            this !== YY && (rY(this.uid === YY.uid, this.auth, "internal-error"), this.displayName = YY.displayName, this.photoURL = YY.photoURL, this.email = YY.email, this.emailVerified = YY.emailVerified, this.phoneNumber = YY.phoneNumber, this.isAnonymous = YY.isAnonymous, this.tenantId = YY.tenantId, this.providerData = YY.providerData.map((YY => Object.assign({}, YY))), this.metadata._copy(YY.metadata), this.stsTokenManager._assign(YY.stsTokenManager))
          }
          _clone(YY) {
            const QY = new lQ(Object.assign(Object.assign({}, this), {
              auth: YY,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return QY.metadata._copy(this.metadata), QY
          }
          _onReload(YY) {
            rY(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = YY, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(YY) {
            this.reloadListener ? this.reloadListener(YY) : this.reloadUserInfo = YY
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(YY) {
            let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              bY = !1;
            YY.idToken && YY.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(YY), bY = !0), QY && await kY(this), await this.auth._persistUserIfCurrent(this), bY && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const YY = await this.getIdToken();
            return await RY(this, async function(YY, QY) {
              return tY(YY, "POST", "/v1/accounts:delete", QY)
            }(this.auth, {
              idToken: YY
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
              providerData: this.providerData.map((YY => Object.assign({}, YY))),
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
          static _fromJSON(YY, QY) {
            var bY, lY, HY, vY, qY, BY, VY, yY;
            const pY = null !== (bY = QY.displayName) && void 0 !== bY ? bY : void 0,
              ZY = null !== (lY = QY.email) && void 0 !== lY ? lY : void 0,
              fY = null !== (HY = QY.phoneNumber) && void 0 !== HY ? HY : void 0,
              CY = null !== (vY = QY.photoURL) && void 0 !== vY ? vY : void 0,
              oY = null !== (qY = QY.tenantId) && void 0 !== qY ? qY : void 0,
              FY = null !== (BY = QY._redirectEventId) && void 0 !== BY ? BY : void 0,
              xY = null !== (VY = QY.createdAt) && void 0 !== VY ? VY : void 0,
              KY = null !== (yY = QY.lastLoginAt) && void 0 !== yY ? yY : void 0,
              {
                uid: eY,
                emailVerified: DY,
                isAnonymous: GY,
                providerData: AY,
                stsTokenManager: LY
              } = QY;
            rY(eY && LY, YY, "internal-error");
            const mY = QQ.fromJSON(this.name, LY);
            rY("string" === typeof eY, YY, "internal-error"), bQ(pY, YY.name), bQ(ZY, YY.name), rY("boolean" === typeof DY, YY, "internal-error"), rY("boolean" === typeof GY, YY, "internal-error"), bQ(fY, YY.name), bQ(CY, YY.name), bQ(oY, YY.name), bQ(FY, YY.name), bQ(xY, YY.name), bQ(KY, YY.name);
            const PY = new lQ({
              uid: eY,
              auth: YY,
              email: ZY,
              emailVerified: DY,
              displayName: pY,
              isAnonymous: GY,
              photoURL: CY,
              phoneNumber: fY,
              tenantId: oY,
              stsTokenManager: mY,
              createdAt: xY,
              lastLoginAt: KY
            });
            return AY && Array.isArray(AY) && (PY.providerData = AY.map((YY => Object.assign({}, YY)))), FY && (PY._redirectEventId = FY), PY
          }
          static async _fromIdTokenResponse(YY, QY) {
            let bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const lY = new QQ;
            lY.updateFromServerResponse(QY);
            const HY = new lQ({
              uid: QY.localId,
              auth: YY,
              stsTokenManager: lY,
              isAnonymous: bY
            });
            return await kY(HY), HY
          }
        }
        const HQ = new Map;

        function vQ(YY) {
          cY(YY instanceof Function, "Expected a class definition");
          let QY = HQ.get(YY);
          return QY ? (cY(QY instanceof YY, "Instance stored in cache mismatched with class"), QY) : (QY = new YY, HQ.set(YY, QY), QY)
        }
        class qQ {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(YY, QY) {
            this.storage[YY] = QY
          }
          async _get(YY) {
            const QY = this.storage[YY];
            return void 0 === QY ? null : QY
          }
          async _remove(YY) {
            delete this.storage[YY]
          }
          _addListener(YY, QY) {}
          _removeListener(YY, QY) {}
        }
        qQ.type = "NONE";
        const BQ = qQ;

        function VQ(YY, QY, bY) {
          return `firebase:${YY}:${QY}:${bY}`
        }
        class yQ {
          constructor(YY, QY, bY) {
            this.persistence = YY, this.auth = QY, this.userKey = bY;
            const {
              config: lY,
              name: HY
            } = this.auth;
            this.fullUserKey = VQ(this.userKey, lY.apiKey, HY), this.fullPersistenceKey = VQ("persistence", lY.apiKey, HY), this.boundEventHandler = QY._onStorageEvent.bind(QY), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(YY) {
            return this.persistence._set(this.fullUserKey, YY.toJSON())
          }
          async getCurrentUser() {
            const YY = await this.persistence._get(this.fullUserKey);
            return YY ? lQ._fromJSON(this.auth, YY) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(YY) {
            if (this.persistence === YY) return;
            const QY = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = YY, QY ? this.setCurrentUser(QY) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(YY, QY) {
            let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!QY.length) return new yQ(vQ(BQ), YY, bY);
            const lY = (await Promise.all(QY.map((async YY => {
              if (await YY._isAvailable()) return YY
            })))).filter((YY => YY));
            let HY = lY[0] || vQ(BQ);
            const vY = VQ(bY, YY.config.apiKey, YY.name);
            let qY = null;
            for (const yY of QY) try {
              const QY = await yY._get(vY);
              if (QY) {
                const bY = lQ._fromJSON(YY, QY);
                yY !== HY && (qY = bY), HY = yY;
                break
              }
            } catch (VY) {}
            const BY = lY.filter((YY => YY._shouldAllowMigration));
            return HY._shouldAllowMigration && BY.length ? (HY = BY[0], qY && await HY._set(vY, qY.toJSON()), await Promise.all(QY.map((async YY => {
              if (YY !== HY) try {
                await YY._remove(vY)
              } catch (VY) {}
            }))), new yQ(HY, YY, bY)) : new yQ(HY, YY, bY)
          }
        }

        function pQ(YY) {
          const QY = YY.toLowerCase();
          if (QY.includes("opera/") || QY.includes("opr/") || QY.includes("opios/")) return "Opera";
          if (oQ(QY)) return "IEMobile";
          if (QY.includes("msie") || QY.includes("trident/")) return "IE";
          if (QY.includes("edge/")) return "Edge";
          if (ZQ(QY)) return "Firefox";
          if (QY.includes("silk/")) return "Silk";
          if (xQ(QY)) return "Blackberry";
          if (KQ(QY)) return "Webos";
          if (fQ(QY)) return "Safari";
          if ((QY.includes("chrome/") || CQ(QY)) && !QY.includes("edge/")) return "Chrome";
          if (FQ(QY)) return "Android";
          {
            const QY = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              bY = YY.match(QY);
            if (2 === (null === bY || void 0 === bY ? void 0 : bY.length)) return bY[1]
          }
          return "Other"
        }

        function ZQ() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, lY.M)();
          return /firefox\//i.test(YY)
        }

        function fQ() {
          const YY = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, lY.M)()).toLowerCase();
          return YY.includes("safari/") && !YY.includes("chrome/") && !YY.includes("crios/") && !YY.includes("android")
        }

        function CQ() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, lY.M)();
          return /crios\//i.test(YY)
        }

        function oQ() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, lY.M)();
          return /iemobile/i.test(YY)
        }

        function FQ() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, lY.M)();
          return /android/i.test(YY)
        }

        function xQ() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, lY.M)();
          return /blackberry/i.test(YY)
        }

        function KQ() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, lY.M)();
          return /webos/i.test(YY)
        }

        function eQ() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, lY.M)();
          return /iphone|ipad|ipod/i.test(YY) || /macintosh/i.test(YY) && /mobile/i.test(YY)
        }

        function DQ() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, lY.M)();
          return eQ(YY) || FQ(YY) || KQ(YY) || xQ(YY) || /windows phone/i.test(YY) || oQ(YY)
        }

        function GQ(YY) {
          let QY, bY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (YY) {
            case "Browser":
              QY = pQ((0, lY.M)());
              break;
            case "Worker":
              QY = `${pQ((0,lY.M)())}-${YY}`;
              break;
            default:
              QY = YY
          }
          const vY = bY.length ? bY.join(",") : "FirebaseCore-web";
          return `${QY}/JsCore/${HY.g}/${vY}`
        }
        async function AQ(YY, QY) {
          return tY(YY, "GET", "/v2/recaptchaConfig", WY(YY, QY))
        }

        function LQ(YY) {
          return void 0 !== YY && void 0 !== YY.getResponse
        }

        function mQ(YY) {
          return void 0 !== YY && void 0 !== YY.enterprise
        }
        class PQ {
          constructor(YY) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === YY.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = YY.recaptchaKey.split("/")[3], this.emailPasswordEnabled = YY.recaptchaEnforcementState.some((YY => "EMAIL_PASSWORD_PROVIDER" === YY.provider && "OFF" !== YY.enforcementState))
          }
        }

        function rQ(YY) {
          return new Promise(((QY, bY) => {
            const lY = document.createElement("script");
            lY.setAttribute("src", YY), lY.onload = QY, lY.onerror = YY => {
                const QY = AY("internal-error");
                QY.customData = YY, bY(QY)
              }, lY.type = "text/javascript", lY.charset = "UTF-8",
              function() {
                var YY, QY;
                return null !== (QY = null === (YY = document.getElementsByTagName("head")) || void 0 === YY ? void 0 : YY[0]) && void 0 !== QY ? QY : document
              }().appendChild(lY)
          }))
        }

        function jQ(YY) {
          return `__${YY}${Math.floor(1e6*Math.random())}`
        }
        class cQ {
          constructor(YY) {
            this.type = "recaptcha-enterprise", this.auth = gQ(YY)
          }
          async verify() {
            let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function bY(QY, bY, lY) {
              const HY = window.grecaptcha;
              mQ(HY) ? HY.enterprise.ready((() => {
                HY.enterprise.execute(QY, {
                  action: YY
                }).then((YY => {
                  bY(YY)
                })).catch((() => {
                  bY("NO_RECAPTCHA")
                }))
              })) : lY(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((YY, lY) => {
              (async function(YY) {
                if (!QY) {
                  if (null == YY.tenantId && null != YY._agentRecaptchaConfig) return YY._agentRecaptchaConfig.siteKey;
                  if (null != YY.tenantId && void 0 !== YY._tenantRecaptchaConfigs[YY.tenantId]) return YY._tenantRecaptchaConfigs[YY.tenantId].siteKey
                }
                return new Promise((async (QY, bY) => {
                  AQ(YY, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((lY => {
                    if (void 0 !== lY.recaptchaKey) {
                      const bY = new PQ(lY);
                      return null == YY.tenantId ? YY._agentRecaptchaConfig = bY : YY._tenantRecaptchaConfigs[YY.tenantId] = bY, QY(bY.siteKey)
                    }
                    bY(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((YY => {
                    bY(YY)
                  }))
                }))
              })(this.auth).then((HY => {
                if (!QY && mQ(window.grecaptcha)) bY(HY, YY, lY);
                else {
                  if ("undefined" === typeof window) return void lY(new Error("RecaptchaVerifier is only supported in browser"));
                  rQ("https://www.google.com/recaptcha/enterprise.js?render=" + HY).then((() => {
                    bY(HY, YY, lY)
                  })).catch((YY => {
                    lY(YY)
                  }))
                }
              })).catch((YY => {
                lY(YY)
              }))
            }))
          }
        }
        async function hQ(YY, QY, bY) {
          let lY = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const HY = new cQ(YY);
          let vY;
          try {
            vY = await HY.verify(bY)
          } catch (BY) {
            vY = await HY.verify(bY, !0)
          }
          const qY = Object.assign({}, QY);
          return lY ? Object.assign(qY, {
            captchaResp: vY
          }) : Object.assign(qY, {
            captchaResponse: vY
          }), Object.assign(qY, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(qY, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), qY
        }
        class wQ {
          constructor(YY) {
            this.auth = YY, this.queue = []
          }
          pushCallback(YY, QY) {
            const bY = QY => new Promise(((bY, lY) => {
              try {
                bY(YY(QY))
              } catch (HY) {
                lY(HY)
              }
            }));
            bY.onAbort = QY, this.queue.push(bY);
            const lY = this.queue.length - 1;
            return () => {
              this.queue[lY] = () => Promise.resolve()
            }
          }
          async runMiddleware(YY) {
            if (this.auth.currentUser === YY) return;
            const QY = [];
            try {
              for (const bY of this.queue) await bY(YY), bY.onAbort && QY.push(bY.onAbort)
            } catch (bY) {
              QY.reverse();
              for (const YY of QY) try {
                YY()
              } catch (lY) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === bY || void 0 === bY ? void 0 : bY.message
              })
            }
          }
        }
        class dQ {
          constructor(YY, QY, bY, lY) {
            this.app = YY, this.heartbeatServiceProvider = QY, this.appCheckServiceProvider = bY, this.config = lY, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new zQ(this), this.idTokenSubscription = new zQ(this), this.beforeStateQueue = new wQ(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = xY, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = YY.name, this.clientVersion = lY.sdkClientVersion
          }
          _initializeWithPersistence(YY, QY) {
            return QY && (this._popupRedirectResolver = vQ(QY)), this._initializationPromise = this.queue((async () => {
              var bY, lY;
              if (!this._deleted && (this.persistenceManager = await yQ.create(this, YY), !this._deleted)) {
                if (null === (bY = this._popupRedirectResolver) || void 0 === bY ? void 0 : bY._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (HY) {}
                await this.initializeCurrentUser(QY), this.lastNotifiedUid = (null === (lY = this.currentUser) || void 0 === lY ? void 0 : lY.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const YY = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || YY ? this.currentUser && YY && this.currentUser.uid === YY.uid ? (this._currentUser._assign(YY), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(YY, !0) : void 0
          }
          async initializeCurrentUser(YY) {
            var QY;
            const bY = await this.assertedPersistence.getCurrentUser();
            let lY = bY,
              HY = !1;
            if (YY && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const bY = null === (QY = this.redirectUser) || void 0 === QY ? void 0 : QY._redirectEventId,
                vY = null === lY || void 0 === lY ? void 0 : lY._redirectEventId,
                qY = await this.tryRedirectSignIn(YY);
              bY && bY !== vY || !(null === qY || void 0 === qY ? void 0 : qY.user) || (lY = qY.user, HY = !0)
            }
            if (!lY) return this.directlySetCurrentUser(null);
            if (!lY._redirectEventId) {
              if (HY) try {
                await this.beforeStateQueue.runMiddleware(lY)
              } catch (vY) {
                lY = bY, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(vY)))
              }
              return lY ? this.reloadAndSetCurrentUserOrClear(lY) : this.directlySetCurrentUser(null)
            }
            return rY(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === lY._redirectEventId ? this.directlySetCurrentUser(lY) : this.reloadAndSetCurrentUserOrClear(lY)
          }
          async tryRedirectSignIn(YY) {
            let QY = null;
            try {
              QY = await this._popupRedirectResolver._completeRedirectFn(this, YY, !0)
            } catch (bY) {
              await this._setRedirectUser(null)
            }
            return QY
          }
          async reloadAndSetCurrentUserOrClear(YY) {
            try {
              await kY(YY)
            } catch (QY) {
              if ("auth/network-request-failed" !== (null === QY || void 0 === QY ? void 0 : QY.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(YY)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const YY = navigator;
              return YY.languages && YY.languages[0] || YY.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(YY) {
            const QY = YY ? (0, lY.J)(YY) : null;
            return QY && rY(QY.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(QY && QY._clone(this))
          }
          async _updateCurrentUser(YY) {
            let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return YY && rY(this.tenantId === YY.tenantId, this, "tenant-id-mismatch"), QY || await this.beforeStateQueue.runMiddleware(YY), this.queue((async () => {
              await this.directlySetCurrentUser(YY), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(YY) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(vQ(YY))
            }))
          }
          async initializeRecaptchaConfig() {
            const YY = await AQ(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              QY = new PQ(YY);
            if (null == this.tenantId ? this._agentRecaptchaConfig = QY : this._tenantRecaptchaConfigs[this.tenantId] = QY, QY.emailPasswordEnabled) {
              new cQ(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(YY) {
            this._errorFactory = new lY.c("auth", "Firebase", YY())
          }
          onAuthStateChanged(YY, QY, bY) {
            return this.registerStateListener(this.authStateSubscription, YY, QY, bY)
          }
          beforeAuthStateChanged(YY, QY) {
            return this.beforeStateQueue.pushCallback(YY, QY)
          }
          onIdTokenChanged(YY, QY, bY) {
            return this.registerStateListener(this.idTokenSubscription, YY, QY, bY)
          }
          toJSON() {
            var YY;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (YY = this._currentUser) || void 0 === YY ? void 0 : YY.toJSON()
            }
          }
          async _setRedirectUser(YY, QY) {
            const bY = await this.getOrInitRedirectPersistenceManager(QY);
            return null === YY ? bY.removeCurrentUser() : bY.setCurrentUser(YY)
          }
          async getOrInitRedirectPersistenceManager(YY) {
            if (!this.redirectPersistenceManager) {
              const QY = YY && vQ(YY) || this._popupRedirectResolver;
              rY(QY, this, "argument-error"), this.redirectPersistenceManager = await yQ.create(this, [vQ(QY._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(YY) {
            var QY, bY;
            return this._isInitialized && await this.queue((async () => {})), (null === (QY = this._currentUser) || void 0 === QY ? void 0 : QY._redirectEventId) === YY ? this._currentUser : (null === (bY = this.redirectUser) || void 0 === bY ? void 0 : bY._redirectEventId) === YY ? this.redirectUser : null
          }
          async _persistUserIfCurrent(YY) {
            if (YY === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(YY)))
          }
          _notifyListenersIfCurrent(YY) {
            YY === this.currentUser && this.notifyAuthListeners()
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
            var YY, QY;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const bY = null !== (QY = null === (YY = this.currentUser) || void 0 === YY ? void 0 : YY.uid) && void 0 !== QY ? QY : null;
            this.lastNotifiedUid !== bY && (this.lastNotifiedUid = bY, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(YY, QY, bY, lY) {
            if (this._deleted) return () => {};
            const HY = "function" === typeof QY ? QY : QY.next.bind(QY),
              vY = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return rY(vY, this, "internal-error"), vY.then((() => HY(this.currentUser))), "function" === typeof QY ? YY.addObserver(QY, bY, lY) : YY.addObserver(QY)
          }
          async directlySetCurrentUser(YY) {
            this.currentUser && this.currentUser !== YY && this._currentUser._stopProactiveRefresh(), YY && this.isProactiveRefreshEnabled && YY._startProactiveRefresh(), this.currentUser = YY, YY ? await this.assertedPersistence.setCurrentUser(YY) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(YY) {
            return this.operations = this.operations.then(YY, YY), this.operations
          }
          get assertedPersistence() {
            return rY(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(YY) {
            YY && !this.frameworks.includes(YY) && (this.frameworks.push(YY), this.frameworks.sort(), this.clientVersion = GQ(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var YY;
            const QY = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (QY["X-Firebase-gmpid"] = this.app.options.appId);
            const bY = await (null === (YY = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === YY ? void 0 : YY.getHeartbeatsHeader());
            bY && (QY["X-Firebase-Client"] = bY);
            const lY = await this._getAppCheckToken();
            return lY && (QY["X-Firebase-AppCheck"] = lY), QY
          }
          async _getAppCheckToken() {
            var YY;
            const QY = await (null === (YY = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === YY ? void 0 : YY.getToken());
            return (null === QY || void 0 === QY ? void 0 : QY.error) && function(YY) {
              if (eY.logLevel <= qY.d.WARN) {
                for (var QY = arguments.length, bY = new Array(QY > 1 ? QY - 1 : 0), lY = 1; lY < QY; lY++) bY[lY - 1] = arguments[lY];
                eY.warn(`Auth (${HY.g}): ${YY}`, ...bY)
              }
            }(`Error while retrieving App Check token: ${QY.error}`), null === QY || void 0 === QY ? void 0 : QY.token
          }
        }

        function gQ(YY) {
          return (0, lY.J)(YY)
        }
        class zQ {
          constructor(YY) {
            this.auth = YY, this.observer = null, this.addObserver = (0, lY.t)((YY => this.observer = YY))
          }
          get next() {
            return rY(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function iQ(YY, QY) {
          const bY = (0, HY.A)(YY, "auth");
          if (bY.isInitialized()) {
            const YY = bY.getImmediate(),
              HY = bY.getOptions();
            if ((0, lY.w)(HY, null !== QY && void 0 !== QY ? QY : {})) return YY;
            GY(YY, "already-initialized")
          }
          return bY.initialize({
            options: QY
          })
        }

        function uQ(YY, QY, bY) {
          const lY = gQ(YY);
          rY(lY._canInitEmulator, lY, "emulator-config-failed"), rY(/^https?:\/\//.test(QY), lY, "invalid-emulator-scheme");
          const HY = !!(null === bY || void 0 === bY ? void 0 : bY.disableWarnings),
            vY = OQ(QY),
            {
              host: qY,
              port: BY
            } = function(YY) {
              const QY = OQ(YY),
                bY = /(\/\/)?([^?#/]+)/.exec(YY.substr(QY.length));
              if (!bY) return {
                host: "",
                port: null
              };
              const lY = bY[2].split("@").pop() || "",
                HY = /^(\[[^\]]+\])(:|$)/.exec(lY);
              if (HY) {
                const YY = HY[1];
                return {
                  host: YY,
                  port: WQ(lY.substr(YY.length + 1))
                }
              } {
                const [YY, QY] = lY.split(":");
                return {
                  host: YY,
                  port: WQ(QY)
                }
              }
            }(QY),
            VY = null === BY ? "" : `:${BY}`;
          lY.config.emulator = {
            url: `${vY}//${qY}${VY}/`
          }, lY.settings.appVerificationDisabledForTesting = !0, lY.emulatorConfig = Object.freeze({
            host: qY,
            port: BY,
            protocol: vY.replace(":", ""),
            options: Object.freeze({
              disableWarnings: HY
            })
          }), HY || function() {
            function YY() {
              const YY = document.createElement("p"),
                QY = YY.style;
              YY.innerText = "Running in emulator mode. Do not use with production credentials.", QY.position = "fixed", QY.width = "100%", QY.backgroundColor = "#ffffff", QY.border = ".1em solid #000000", QY.color = "#b50000", QY.bottom = "0px", QY.left = "0px", QY.margin = "0px", QY.zIndex = "10000", QY.textAlign = "center", YY.classList.add("firebase-emulator-warning"), document.body.appendChild(YY)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", YY) : YY())
          }()
        }

        function OQ(YY) {
          const QY = YY.indexOf(":");
          return QY < 0 ? "" : YY.substr(0, QY + 1)
        }

        function WQ(YY) {
          if (!YY) return null;
          const QY = Number(YY);
          return isNaN(QY) ? null : QY
        }
        class tQ {
          constructor(YY, QY) {
            this.providerId = YY, this.signInMethod = QY
          }
          toJSON() {
            return jY("not implemented")
          }
          _getIdTokenResponse(YY) {
            return jY("not implemented")
          }
          _linkToIdToken(YY, QY) {
            return jY("not implemented")
          }
          _getReauthenticationResolver(YY) {
            return jY("not implemented")
          }
        }
        async function EQ(YY, QY) {
          return tY(YY, "POST", "/v1/accounts:resetPassword", WY(YY, QY))
        }
        async function UQ(YY, QY) {
          return tY(YY, "POST", "/v1/accounts:update", QY)
        }
        async function NQ(YY, QY) {
          return UY(YY, "POST", "/v1/accounts:signInWithPassword", WY(YY, QY))
        }
        async function IQ(YY, QY) {
          return tY(YY, "POST", "/v1/accounts:sendOobCode", WY(YY, QY))
        }
        async function sQ(YY, QY) {
          return IQ(YY, QY)
        }
        async function nQ(YY, QY) {
          return IQ(YY, QY)
        }
        class MQ extends tQ {
          constructor(YY, QY, bY) {
            let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", bY), this._email = YY, this._password = QY, this._tenantId = lY
          }
          static _fromEmailAndPassword(YY, QY) {
            return new MQ(YY, QY, "password")
          }
          static _fromEmailAndCode(YY, QY) {
            return new MQ(YY, QY, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(YY) {
            const QY = "string" === typeof YY ? JSON.parse(YY) : YY;
            if ((null === QY || void 0 === QY ? void 0 : QY.email) && (null === QY || void 0 === QY ? void 0 : QY.password)) {
              if ("password" === QY.signInMethod) return this._fromEmailAndPassword(QY.email, QY.password);
              if ("emailLink" === QY.signInMethod) return this._fromEmailAndCode(QY.email, QY.password, QY.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(YY) {
            var QY;
            switch (this.signInMethod) {
              case "password":
                const bY = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (QY = YY._getRecaptchaConfig()) || void 0 === QY ? void 0 : QY.emailPasswordEnabled) {
                  const QY = await hQ(YY, bY, "signInWithPassword");
                  return NQ(YY, QY)
                }
                return NQ(YY, bY).catch((async QY => {
                  if ("auth/missing-recaptcha-token" === QY.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const QY = await hQ(YY, bY, "signInWithPassword");
                    return NQ(YY, QY)
                  }
                  return Promise.reject(QY)
                }));
              case "emailLink":
                return async function(YY, QY) {
                  return UY(YY, "POST", "/v1/accounts:signInWithEmailLink", WY(YY, QY))
                }(YY, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                GY(YY, "internal-error")
            }
          }
          async _linkToIdToken(YY, QY) {
            switch (this.signInMethod) {
              case "password":
                return UQ(YY, {
                  idToken: QY,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(YY, QY) {
                  return UY(YY, "POST", "/v1/accounts:signInWithEmailLink", WY(YY, QY))
                }(YY, {
                  idToken: QY,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                GY(YY, "internal-error")
            }
          }
          _getReauthenticationResolver(YY) {
            return this._getIdTokenResponse(YY)
          }
        }
        async function aQ(YY, QY) {
          return UY(YY, "POST", "/v1/accounts:signInWithIdp", WY(YY, QY))
        }
        class XQ extends tQ {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(YY) {
            const QY = new XQ(YY.providerId, YY.signInMethod);
            return YY.idToken || YY.accessToken ? (YY.idToken && (QY.idToken = YY.idToken), YY.accessToken && (QY.accessToken = YY.accessToken), YY.nonce && !YY.pendingToken && (QY.nonce = YY.nonce), YY.pendingToken && (QY.pendingToken = YY.pendingToken)) : YY.oauthToken && YY.oauthTokenSecret ? (QY.accessToken = YY.oauthToken, QY.secret = YY.oauthTokenSecret) : GY("argument-error"), QY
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
          static fromJSON(YY) {
            const QY = "string" === typeof YY ? JSON.parse(YY) : YY,
              {
                providerId: bY,
                signInMethod: lY
              } = QY,
              HY = vY(QY, ["providerId", "signInMethod"]);
            if (!bY || !lY) return null;
            const qY = new XQ(bY, lY);
            return qY.idToken = HY.idToken || void 0, qY.accessToken = HY.accessToken || void 0, qY.secret = HY.secret, qY.nonce = HY.nonce, qY.pendingToken = HY.pendingToken || null, qY
          }
          _getIdTokenResponse(YY) {
            return aQ(YY, this.buildRequest())
          }
          _linkToIdToken(YY, QY) {
            const bY = this.buildRequest();
            return bY.idToken = QY, aQ(YY, bY)
          }
          _getReauthenticationResolver(YY) {
            const QY = this.buildRequest();
            return QY.autoCreate = !1, aQ(YY, QY)
          }
          buildRequest() {
            const YY = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) YY.pendingToken = this.pendingToken;
            else {
              const QY = {};
              this.idToken && (QY.id_token = this.idToken), this.accessToken && (QY.access_token = this.accessToken), this.secret && (QY.oauth_token_secret = this.secret), QY.providerId = this.providerId, this.nonce && !this.pendingToken && (QY.nonce = this.nonce), YY.postBody = (0, lY.ab)(QY)
            }
            return YY
          }
        }
        const TQ = {
          USER_NOT_FOUND: "user-not-found"
        };
        class RQ extends tQ {
          constructor(YY) {
            super("phone", "phone"), this.params = YY
          }
          static _fromVerification(YY, QY) {
            return new RQ({
              verificationId: YY,
              verificationCode: QY
            })
          }
          static _fromTokenResponse(YY, QY) {
            return new RQ({
              phoneNumber: YY,
              temporaryProof: QY
            })
          }
          _getIdTokenResponse(YY) {
            return async function(YY, QY) {
              return UY(YY, "POST", "/v1/accounts:signInWithPhoneNumber", WY(YY, QY))
            }(YY, this._makeVerificationRequest())
          }
          _linkToIdToken(YY, QY) {
            return async function(YY, QY) {
              const bY = await UY(YY, "POST", "/v1/accounts:signInWithPhoneNumber", WY(YY, QY));
              if (bY.temporaryProof) throw sY(YY, "account-exists-with-different-credential", bY);
              return bY
            }(YY, Object.assign({
              idToken: QY
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(YY) {
            return async function(YY, QY) {
              return UY(YY, "POST", "/v1/accounts:signInWithPhoneNumber", WY(YY, Object.assign(Object.assign({}, QY), {
                operation: "REAUTH"
              })), TQ)
            }(YY, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: YY,
              phoneNumber: QY,
              verificationId: bY,
              verificationCode: lY
            } = this.params;
            return YY && QY ? {
              temporaryProof: YY,
              phoneNumber: QY
            } : {
              sessionInfo: bY,
              code: lY
            }
          }
          toJSON() {
            const YY = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (YY.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (YY.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (YY.verificationCode = this.params.verificationCode), this.params.verificationId && (YY.verificationId = this.params.verificationId), YY
          }
          static fromJSON(YY) {
            "string" === typeof YY && (YY = JSON.parse(YY));
            const {
              verificationId: QY,
              verificationCode: bY,
              phoneNumber: lY,
              temporaryProof: HY
            } = YY;
            return bY || QY || lY || HY ? new RQ({
              verificationId: QY,
              verificationCode: bY,
              phoneNumber: lY,
              temporaryProof: HY
            }) : null
          }
        }
        class SQ {
          constructor(YY) {
            var QY, bY, HY, vY, qY, BY;
            const VY = (0, lY._)((0, lY.A)(YY)),
              yY = null !== (QY = VY.apiKey) && void 0 !== QY ? QY : null,
              pY = null !== (bY = VY.oobCode) && void 0 !== bY ? bY : null,
              ZY = function(YY) {
                switch (YY) {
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
              }(null !== (HY = VY.mode) && void 0 !== HY ? HY : null);
            rY(yY && pY && ZY, "argument-error"), this.apiKey = yY, this.operation = ZY, this.code = pY, this.continueUrl = null !== (vY = VY.continueUrl) && void 0 !== vY ? vY : null, this.languageCode = null !== (qY = VY.languageCode) && void 0 !== qY ? qY : null, this.tenantId = null !== (BY = VY.tenantId) && void 0 !== BY ? BY : null
          }
          static parseLink(YY) {
            const QY = function(YY) {
              const QY = (0, lY._)((0, lY.A)(YY)).link,
                bY = QY ? (0, lY._)((0, lY.A)(QY)).deep_link_id : null,
                HY = (0, lY._)((0, lY.A)(YY)).deep_link_id;
              return (HY ? (0, lY._)((0, lY.A)(HY)).link : null) || HY || bY || QY || YY
            }(YY);
            try {
              return new SQ(QY)
            } catch (bY) {
              return null
            }
          }
        }

        function JQ(YY) {
          return SQ.parseLink(YY)
        }
        class kQ {
          constructor() {
            this.providerId = kQ.PROVIDER_ID
          }
          static credential(YY, QY) {
            return MQ._fromEmailAndPassword(YY, QY)
          }
          static credentialWithLink(YY, QY) {
            const bY = SQ.parseLink(QY);
            return rY(bY, "argument-error"), MQ._fromEmailAndCode(YY, bY.code, bY.tenantId)
          }
        }
        kQ.PROVIDER_ID = "password", kQ.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", kQ.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class Yb {
          constructor(YY) {
            this.providerId = YY, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(YY) {
            this.defaultLanguageCode = YY
          }
          setCustomParameters(YY) {
            return this.customParameters = YY, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class Qb extends Yb {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(YY) {
            return this.scopes.includes(YY) || this.scopes.push(YY), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class bb extends Qb {
          static credentialFromJSON(YY) {
            const QY = "string" === typeof YY ? JSON.parse(YY) : YY;
            return rY("providerId" in QY && "signInMethod" in QY, "argument-error"), XQ._fromParams(QY)
          }
          credential(YY) {
            return this._credential(Object.assign(Object.assign({}, YY), {
              nonce: YY.rawNonce
            }))
          }
          _credential(YY) {
            return rY(YY.idToken || YY.accessToken, "argument-error"), XQ._fromParams(Object.assign(Object.assign({}, YY), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(YY) {
            return bb.oauthCredentialFromTaggedObject(YY)
          }
          static credentialFromError(YY) {
            return bb.oauthCredentialFromTaggedObject(YY.customData || {})
          }
          static oauthCredentialFromTaggedObject(YY) {
            let {
              _tokenResponse: QY
            } = YY;
            if (!QY) return null;
            const {
              oauthIdToken: bY,
              oauthAccessToken: lY,
              oauthTokenSecret: HY,
              pendingToken: vY,
              nonce: qY,
              providerId: BY
            } = QY;
            if (!lY && !HY && !bY && !vY) return null;
            if (!BY) return null;
            try {
              return new bb(BY)._credential({
                idToken: bY,
                accessToken: lY,
                nonce: qY,
                pendingToken: vY
              })
            } catch (VY) {
              return null
            }
          }
        }
        class lb extends Qb {
          constructor() {
            super("facebook.com")
          }
          static credential(YY) {
            return XQ._fromParams({
              providerId: lb.PROVIDER_ID,
              signInMethod: lb.FACEBOOK_SIGN_IN_METHOD,
              accessToken: YY
            })
          }
          static credentialFromResult(YY) {
            return lb.credentialFromTaggedObject(YY)
          }
          static credentialFromError(YY) {
            return lb.credentialFromTaggedObject(YY.customData || {})
          }
          static credentialFromTaggedObject(YY) {
            let {
              _tokenResponse: QY
            } = YY;
            if (!QY || !("oauthAccessToken" in QY)) return null;
            if (!QY.oauthAccessToken) return null;
            try {
              return lb.credential(QY.oauthAccessToken)
            } catch (bY) {
              return null
            }
          }
        }
        lb.FACEBOOK_SIGN_IN_METHOD = "facebook.com", lb.PROVIDER_ID = "facebook.com";
        class Hb extends Qb {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(YY, QY) {
            return XQ._fromParams({
              providerId: Hb.PROVIDER_ID,
              signInMethod: Hb.GOOGLE_SIGN_IN_METHOD,
              idToken: YY,
              accessToken: QY
            })
          }
          static credentialFromResult(YY) {
            return Hb.credentialFromTaggedObject(YY)
          }
          static credentialFromError(YY) {
            return Hb.credentialFromTaggedObject(YY.customData || {})
          }
          static credentialFromTaggedObject(YY) {
            let {
              _tokenResponse: QY
            } = YY;
            if (!QY) return null;
            const {
              oauthIdToken: bY,
              oauthAccessToken: lY
            } = QY;
            if (!bY && !lY) return null;
            try {
              return Hb.credential(bY, lY)
            } catch (HY) {
              return null
            }
          }
        }
        Hb.GOOGLE_SIGN_IN_METHOD = "google.com", Hb.PROVIDER_ID = "google.com";
        class vb extends Qb {
          constructor() {
            super("github.com")
          }
          static credential(YY) {
            return XQ._fromParams({
              providerId: vb.PROVIDER_ID,
              signInMethod: vb.GITHUB_SIGN_IN_METHOD,
              accessToken: YY
            })
          }
          static credentialFromResult(YY) {
            return vb.credentialFromTaggedObject(YY)
          }
          static credentialFromError(YY) {
            return vb.credentialFromTaggedObject(YY.customData || {})
          }
          static credentialFromTaggedObject(YY) {
            let {
              _tokenResponse: QY
            } = YY;
            if (!QY || !("oauthAccessToken" in QY)) return null;
            if (!QY.oauthAccessToken) return null;
            try {
              return vb.credential(QY.oauthAccessToken)
            } catch (bY) {
              return null
            }
          }
        }
        vb.GITHUB_SIGN_IN_METHOD = "github.com", vb.PROVIDER_ID = "github.com";
        class qb extends tQ {
          constructor(YY, QY) {
            super(YY, YY), this.pendingToken = QY
          }
          _getIdTokenResponse(YY) {
            return aQ(YY, this.buildRequest())
          }
          _linkToIdToken(YY, QY) {
            const bY = this.buildRequest();
            return bY.idToken = QY, aQ(YY, bY)
          }
          _getReauthenticationResolver(YY) {
            const QY = this.buildRequest();
            return QY.autoCreate = !1, aQ(YY, QY)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(YY) {
            const QY = "string" === typeof YY ? JSON.parse(YY) : YY,
              {
                providerId: bY,
                signInMethod: lY,
                pendingToken: HY
              } = QY;
            return bY && lY && HY && bY === lY ? new qb(bY, HY) : null
          }
          static _create(YY, QY) {
            return new qb(YY, QY)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class Bb extends Yb {
          constructor(YY) {
            rY(YY.startsWith("saml."), "argument-error"), super(YY)
          }
          static credentialFromResult(YY) {
            return Bb.samlCredentialFromTaggedObject(YY)
          }
          static credentialFromError(YY) {
            return Bb.samlCredentialFromTaggedObject(YY.customData || {})
          }
          static credentialFromJSON(YY) {
            const QY = qb.fromJSON(YY);
            return rY(QY, "argument-error"), QY
          }
          static samlCredentialFromTaggedObject(YY) {
            let {
              _tokenResponse: QY
            } = YY;
            if (!QY) return null;
            const {
              pendingToken: bY,
              providerId: lY
            } = QY;
            if (!bY || !lY) return null;
            try {
              return qb._create(lY, bY)
            } catch (HY) {
              return null
            }
          }
        }
        class Vb extends Qb {
          constructor() {
            super("twitter.com")
          }
          static credential(YY, QY) {
            return XQ._fromParams({
              providerId: Vb.PROVIDER_ID,
              signInMethod: Vb.TWITTER_SIGN_IN_METHOD,
              oauthToken: YY,
              oauthTokenSecret: QY
            })
          }
          static credentialFromResult(YY) {
            return Vb.credentialFromTaggedObject(YY)
          }
          static credentialFromError(YY) {
            return Vb.credentialFromTaggedObject(YY.customData || {})
          }
          static credentialFromTaggedObject(YY) {
            let {
              _tokenResponse: QY
            } = YY;
            if (!QY) return null;
            const {
              oauthAccessToken: bY,
              oauthTokenSecret: lY
            } = QY;
            if (!bY || !lY) return null;
            try {
              return Vb.credential(bY, lY)
            } catch (HY) {
              return null
            }
          }
        }
        async function yb(YY, QY) {
          return UY(YY, "POST", "/v1/accounts:signUp", WY(YY, QY))
        }
        Vb.TWITTER_SIGN_IN_METHOD = "twitter.com", Vb.PROVIDER_ID = "twitter.com";
        class pb {
          constructor(YY) {
            this.user = YY.user, this.providerId = YY.providerId, this._tokenResponse = YY._tokenResponse, this.operationType = YY.operationType
          }
          static async _fromIdTokenResponse(YY, QY, bY) {
            let lY = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const HY = await lQ._fromIdTokenResponse(YY, bY, lY),
              vY = Zb(bY);
            return new pb({
              user: HY,
              providerId: vY,
              _tokenResponse: bY,
              operationType: QY
            })
          }
          static async _forOperation(YY, QY, bY) {
            await YY._updateTokensIfNecessary(bY, !0);
            const lY = Zb(bY);
            return new pb({
              user: YY,
              providerId: lY,
              _tokenResponse: bY,
              operationType: QY
            })
          }
        }

        function Zb(YY) {
          return YY.providerId ? YY.providerId : "phoneNumber" in YY ? "phone" : null
        }
        async function fb(YY) {
          var QY;
          const bY = gQ(YY);
          if (await bY._initializationPromise, null === (QY = bY.currentUser) || void 0 === QY ? void 0 : QY.isAnonymous) return new pb({
            user: bY.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const lY = await yb(bY, {
              returnSecureToken: !0
            }),
            HY = await pb._fromIdTokenResponse(bY, "signIn", lY, !0);
          return await bY._updateCurrentUser(HY.user), HY
        }
        class Cb extends lY.e {
          constructor(YY, QY, bY, lY) {
            var HY;
            super(QY.code, QY.message), this.operationType = bY, this.user = lY, Object.setPrototypeOf(this, Cb.prototype), this.customData = {
              appName: YY.name,
              tenantId: null !== (HY = YY.tenantId) && void 0 !== HY ? HY : void 0,
              _serverResponse: QY.customData._serverResponse,
              operationType: bY
            }
          }
          static _fromErrorAndOperation(YY, QY, bY, lY) {
            return new Cb(YY, QY, bY, lY)
          }
        }

        function ob(YY, QY, bY, lY) {
          return ("reauthenticate" === QY ? bY._getReauthenticationResolver(YY) : bY._getIdTokenResponse(YY)).catch((bY => {
            if ("auth/multi-factor-auth-required" === bY.code) throw Cb._fromErrorAndOperation(YY, bY, QY, lY);
            throw bY
          }))
        }

        function Fb(YY) {
          return new Set(YY.map((YY => {
            let {
              providerId: QY
            } = YY;
            return QY
          })).filter((YY => !!YY)))
        }
        async function xb(YY, QY) {
          const bY = (0, lY.J)(YY);
          await eb(!0, bY, QY);
          const {
            providerUserInfo: HY
          } = await async function(YY, QY) {
            return tY(YY, "POST", "/v1/accounts:update", QY)
          }(bY.auth, {
            idToken: await bY.getIdToken(),
            deleteProvider: [QY]
          }), vY = Fb(HY || []);
          return bY.providerData = bY.providerData.filter((YY => vY.has(YY.providerId))), vY.has("phone") || (bY.phoneNumber = null), await bY.auth._persistUserIfCurrent(bY), bY
        }
        async function Kb(YY, QY) {
          let bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const lY = await RY(YY, QY._linkToIdToken(YY.auth, await YY.getIdToken()), bY);
          return pb._forOperation(YY, "link", lY)
        }
        async function eb(YY, QY, bY) {
          await kY(QY);
          const lY = !1 === YY ? "provider-already-linked" : "no-such-provider";
          rY(Fb(QY.providerData).has(bY) === YY, QY.auth, lY)
        }
        async function Db(YY, QY) {
          let bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: lY
          } = YY, HY = "reauthenticate";
          try {
            const vY = await RY(YY, ob(lY, HY, QY, YY), bY);
            rY(vY.idToken, lY, "internal-error");
            const qY = TY(vY.idToken);
            rY(qY, lY, "internal-error");
            const {
              sub: BY
            } = qY;
            return rY(YY.uid === BY, lY, "user-mismatch"), pb._forOperation(YY, HY, vY)
          } catch (vY) {
            throw "auth/user-not-found" === (null === vY || void 0 === vY ? void 0 : vY.code) && GY(lY, "user-mismatch"), vY
          }
        }
        async function Gb(YY, QY) {
          let bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const lY = "signIn",
            HY = await ob(YY, lY, QY),
            vY = await pb._fromIdTokenResponse(YY, lY, HY);
          return bY || await YY._updateCurrentUser(vY.user), vY
        }
        async function Ab(YY, QY) {
          return Gb(gQ(YY), QY)
        }
        async function Lb(YY, QY) {
          const bY = (0, lY.J)(YY);
          return await eb(!1, bY, QY.providerId), Kb(bY, QY)
        }
        async function mb(YY, QY) {
          return Db((0, lY.J)(YY), QY)
        }
        async function Pb(YY, QY) {
          const bY = gQ(YY),
            lY = await async function(YY, QY) {
              return UY(YY, "POST", "/v1/accounts:signInWithCustomToken", WY(YY, QY))
            }(bY, {
              token: QY,
              returnSecureToken: !0
            }), HY = await pb._fromIdTokenResponse(bY, "signIn", lY);
          return await bY._updateCurrentUser(HY.user), HY
        }
        class rb {
          constructor(YY, QY) {
            this.factorId = YY, this.uid = QY.mfaEnrollmentId, this.enrollmentTime = new Date(QY.enrolledAt).toUTCString(), this.displayName = QY.displayName
          }
          static _fromServerResponse(YY, QY) {
            return "phoneInfo" in QY ? jb._fromServerResponse(YY, QY) : "totpInfo" in QY ? cb._fromServerResponse(YY, QY) : GY(YY, "internal-error")
          }
        }
        class jb extends rb {
          constructor(YY) {
            super("phone", YY), this.phoneNumber = YY.phoneInfo
          }
          static _fromServerResponse(YY, QY) {
            return new jb(QY)
          }
        }
        class cb extends rb {
          constructor(YY) {
            super("totp", YY)
          }
          static _fromServerResponse(YY, QY) {
            return new cb(QY)
          }
        }

        function hb(YY, QY, bY) {
          var lY;
          rY((null === (lY = bY.url) || void 0 === lY ? void 0 : lY.length) > 0, YY, "invalid-continue-uri"), rY("undefined" === typeof bY.dynamicLinkDomain || bY.dynamicLinkDomain.length > 0, YY, "invalid-dynamic-link-domain"), QY.continueUrl = bY.url, QY.dynamicLinkDomain = bY.dynamicLinkDomain, QY.canHandleCodeInApp = bY.handleCodeInApp, bY.iOS && (rY(bY.iOS.bundleId.length > 0, YY, "missing-ios-bundle-id"), QY.iOSBundleId = bY.iOS.bundleId), bY.android && (rY(bY.android.packageName.length > 0, YY, "missing-android-pkg-name"), QY.androidInstallApp = bY.android.installApp, QY.androidMinimumVersionCode = bY.android.minimumVersion, QY.androidPackageName = bY.android.packageName)
        }
        async function wb(YY, QY, bY) {
          var lY;
          const HY = gQ(YY),
            vY = {
              requestType: "PASSWORD_RESET",
              email: QY,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (lY = HY._getRecaptchaConfig()) || void 0 === lY ? void 0 : lY.emailPasswordEnabled) {
            const YY = await hQ(HY, vY, "getOobCode", !0);
            bY && hb(HY, YY, bY), await sQ(HY, YY)
          } else bY && hb(HY, vY, bY), await sQ(HY, vY).catch((async YY => {
            if ("auth/missing-recaptcha-token" !== YY.code) return Promise.reject(YY);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const YY = await hQ(HY, vY, "getOobCode", !0);
              bY && hb(HY, YY, bY), await sQ(HY, YY)
            }
          }))
        }
        async function db(YY, QY, bY) {
          await EQ((0, lY.J)(YY), {
            oobCode: QY,
            newPassword: bY
          })
        }
        async function gb(YY, QY) {
          await async function(YY, QY) {
            return tY(YY, "POST", "/v1/accounts:update", WY(YY, QY))
          }((0, lY.J)(YY), {
            oobCode: QY
          })
        }
        async function zb(YY, QY) {
          const bY = (0, lY.J)(YY),
            HY = await EQ(bY, {
              oobCode: QY
            }),
            vY = HY.requestType;
          switch (rY(vY, bY, "internal-error"), vY) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              rY(HY.newEmail, bY, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              rY(HY.mfaInfo, bY, "internal-error");
            default:
              rY(HY.email, bY, "internal-error")
          }
          let qY = null;
          return HY.mfaInfo && (qY = rb._fromServerResponse(gQ(bY), HY.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === HY.requestType ? HY.newEmail : HY.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === HY.requestType ? HY.email : HY.newEmail) || null,
              multiFactorInfo: qY
            },
            operation: vY
          }
        }
        async function ib(YY, QY) {
          const {
            data: bY
          } = await zb((0, lY.J)(YY), QY);
          return bY.email
        }
        async function ub(YY, QY, bY) {
          var lY;
          const HY = gQ(YY),
            vY = {
              returnSecureToken: !0,
              email: QY,
              password: bY,
              clientType: "CLIENT_TYPE_WEB"
            };
          let qY;
          if (null === (lY = HY._getRecaptchaConfig()) || void 0 === lY ? void 0 : lY.emailPasswordEnabled) {
            const YY = await hQ(HY, vY, "signUpPassword");
            qY = yb(HY, YY)
          } else qY = yb(HY, vY).catch((async YY => {
            if ("auth/missing-recaptcha-token" === YY.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const YY = await hQ(HY, vY, "signUpPassword");
              return yb(HY, YY)
            }
            return Promise.reject(YY)
          }));
          const BY = await qY.catch((YY => Promise.reject(YY))),
            VY = await pb._fromIdTokenResponse(HY, "signIn", BY);
          return await HY._updateCurrentUser(VY.user), VY
        }

        function Ob(YY, QY, bY) {
          return Ab((0, lY.J)(YY), kQ.credential(QY, bY))
        }
        async function Wb(YY, QY, bY) {
          var lY;
          const HY = gQ(YY),
            vY = {
              requestType: "EMAIL_SIGNIN",
              email: QY,
              clientType: "CLIENT_TYPE_WEB"
            };

          function qY(YY, QY) {
            rY(QY.handleCodeInApp, HY, "argument-error"), QY && hb(HY, YY, QY)
          }
          if (null === (lY = HY._getRecaptchaConfig()) || void 0 === lY ? void 0 : lY.emailPasswordEnabled) {
            const YY = await hQ(HY, vY, "getOobCode", !0);
            qY(YY, bY), await nQ(HY, YY)
          } else qY(vY, bY), await nQ(HY, vY).catch((async YY => {
            if ("auth/missing-recaptcha-token" !== YY.code) return Promise.reject(YY);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const YY = await hQ(HY, vY, "getOobCode", !0);
              qY(YY, bY), await nQ(HY, YY)
            }
          }))
        }

        function tb(YY, QY) {
          const bY = SQ.parseLink(QY);
          return "EMAIL_SIGNIN" === (null === bY || void 0 === bY ? void 0 : bY.operation)
        }
        async function Eb(YY, QY, bY) {
          const HY = (0, lY.J)(YY),
            vY = kQ.credentialWithLink(QY, bY || hY());
          return rY(vY._tenantId === (HY.tenantId || null), HY, "tenant-id-mismatch"), Ab(HY, vY)
        }
        async function Ub(YY, QY) {
          const bY = {
              identifier: QY,
              continueUri: wY() ? hY() : "http://localhost"
            },
            {
              signinMethods: HY
            } = await async function(YY, QY) {
              return tY(YY, "POST", "/v1/accounts:createAuthUri", WY(YY, QY))
            }((0, lY.J)(YY), bY);
          return HY || []
        }
        async function Nb(YY, QY) {
          const bY = (0, lY.J)(YY),
            HY = {
              requestType: "VERIFY_EMAIL",
              idToken: await YY.getIdToken()
            };
          QY && hb(bY.auth, HY, QY);
          const {
            email: vY
          } = await async function(YY, QY) {
            return IQ(YY, QY)
          }(bY.auth, HY);
          vY !== YY.email && await YY.reload()
        }
        async function Ib(YY, QY, bY) {
          const HY = (0, lY.J)(YY),
            vY = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await YY.getIdToken(),
              newEmail: QY
            };
          bY && hb(HY.auth, vY, bY);
          const {
            email: qY
          } = await async function(YY, QY) {
            return IQ(YY, QY)
          }(HY.auth, vY);
          qY !== YY.email && await YY.reload()
        }
        async function sb(YY, QY) {
          let {
            displayName: bY,
            photoURL: HY
          } = QY;
          if (void 0 === bY && void 0 === HY) return;
          const vY = (0, lY.J)(YY),
            qY = {
              idToken: await vY.getIdToken(),
              displayName: bY,
              photoUrl: HY,
              returnSecureToken: !0
            },
            BY = await RY(vY, async function(YY, QY) {
              return tY(YY, "POST", "/v1/accounts:update", QY)
            }(vY.auth, qY));
          vY.displayName = BY.displayName || null, vY.photoURL = BY.photoUrl || null;
          const VY = vY.providerData.find((YY => {
            let {
              providerId: QY
            } = YY;
            return "password" === QY
          }));
          VY && (VY.displayName = vY.displayName, VY.photoURL = vY.photoURL), await vY._updateTokensIfNecessary(BY)
        }

        function nb(YY, QY) {
          return ab((0, lY.J)(YY), QY, null)
        }

        function Mb(YY, QY) {
          return ab((0, lY.J)(YY), null, QY)
        }
        async function ab(YY, QY, bY) {
          const {
            auth: lY
          } = YY, HY = {
            idToken: await YY.getIdToken(),
            returnSecureToken: !0
          };
          QY && (HY.email = QY), bY && (HY.password = bY);
          const vY = await RY(YY, UQ(lY, HY));
          await YY._updateTokensIfNecessary(vY, !0)
        }
        class Xb {
          constructor(YY, QY) {
            let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = YY, this.providerId = QY, this.profile = bY
          }
        }
        class Tb extends Xb {
          constructor(YY, QY, bY, lY) {
            super(YY, QY, bY), this.username = lY
          }
        }
        class Rb extends Xb {
          constructor(YY, QY) {
            super(YY, "facebook.com", QY)
          }
        }
        class Sb extends Tb {
          constructor(YY, QY) {
            super(YY, "github.com", QY, "string" === typeof(null === QY || void 0 === QY ? void 0 : QY.login) ? null === QY || void 0 === QY ? void 0 : QY.login : null)
          }
        }
        class Jb extends Xb {
          constructor(YY, QY) {
            super(YY, "google.com", QY)
          }
        }
        class kb extends Tb {
          constructor(YY, QY, bY) {
            super(YY, "twitter.com", QY, bY)
          }
        }

        function Yl(YY) {
          const {
            user: QY,
            _tokenResponse: bY
          } = YY;
          return QY.isAnonymous && !bY ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(YY) {
            var QY, bY;
            if (!YY) return null;
            const {
              providerId: lY
            } = YY, HY = YY.rawUserInfo ? JSON.parse(YY.rawUserInfo) : {}, vY = YY.isNewUser || "identitytoolkit#SignupNewUserResponse" === YY.kind;
            if (!lY && (null === YY || void 0 === YY ? void 0 : YY.idToken)) {
              const lY = null === (bY = null === (QY = TY(YY.idToken)) || void 0 === QY ? void 0 : QY.firebase) || void 0 === bY ? void 0 : bY.sign_in_provider;
              if (lY) return new Xb(vY, "anonymous" !== lY && "custom" !== lY ? lY : null)
            }
            if (!lY) return null;
            switch (lY) {
              case "facebook.com":
                return new Rb(vY, HY);
              case "github.com":
                return new Sb(vY, HY);
              case "google.com":
                return new Jb(vY, HY);
              case "twitter.com":
                return new kb(vY, HY, YY.screenName || null);
              case "custom":
              case "anonymous":
                return new Xb(vY, null);
              default:
                return new Xb(vY, lY, HY)
            }
          }(bY)
        }

        function Ql(YY, QY) {
          return (0, lY.J)(YY).setPersistence(QY)
        }

        function bl(YY) {
          return gQ(YY).initializeRecaptchaConfig()
        }

        function ll(YY, QY, bY, HY) {
          return (0, lY.J)(YY).onIdTokenChanged(QY, bY, HY)
        }

        function Hl(YY, QY, bY) {
          return (0, lY.J)(YY).beforeAuthStateChanged(QY, bY)
        }

        function vl(YY, QY, bY, HY) {
          return (0, lY.J)(YY).onAuthStateChanged(QY, bY, HY)
        }

        function ql(YY) {
          (0, lY.J)(YY).useDeviceLanguage()
        }

        function Bl(YY, QY) {
          return (0, lY.J)(YY).updateCurrentUser(QY)
        }

        function Vl(YY) {
          return (0, lY.J)(YY).signOut()
        }
        async function yl(YY) {
          return (0, lY.J)(YY).delete()
        }
        class pl {
          constructor(YY, QY, bY) {
            this.type = YY, this.credential = QY, this.auth = bY
          }
          static _fromIdtoken(YY, QY) {
            return new pl("enroll", YY, QY)
          }
          static _fromMfaPendingCredential(YY) {
            return new pl("signin", YY)
          }
          toJSON() {
            const YY = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [YY]: this.credential
              }
            }
          }
          static fromJSON(YY) {
            var QY, bY;
            if (null === YY || void 0 === YY ? void 0 : YY.multiFactorSession) {
              if (null === (QY = YY.multiFactorSession) || void 0 === QY ? void 0 : QY.pendingCredential) return pl._fromMfaPendingCredential(YY.multiFactorSession.pendingCredential);
              if (null === (bY = YY.multiFactorSession) || void 0 === bY ? void 0 : bY.idToken) return pl._fromIdtoken(YY.multiFactorSession.idToken)
            }
            return null
          }
        }
        class Zl {
          constructor(YY, QY, bY) {
            this.session = YY, this.hints = QY, this.signInResolver = bY
          }
          static _fromError(YY, QY) {
            const bY = gQ(YY),
              lY = QY.customData._serverResponse,
              HY = (lY.mfaInfo || []).map((YY => rb._fromServerResponse(bY, YY)));
            rY(lY.mfaPendingCredential, bY, "internal-error");
            const vY = pl._fromMfaPendingCredential(lY.mfaPendingCredential);
            return new Zl(vY, HY, (async YY => {
              const HY = await YY._process(bY, vY);
              delete lY.mfaInfo, delete lY.mfaPendingCredential;
              const qY = Object.assign(Object.assign({}, lY), {
                idToken: HY.idToken,
                refreshToken: HY.refreshToken
              });
              switch (QY.operationType) {
                case "signIn":
                  const YY = await pb._fromIdTokenResponse(bY, QY.operationType, qY);
                  return await bY._updateCurrentUser(YY.user), YY;
                case "reauthenticate":
                  return rY(QY.user, bY, "internal-error"), pb._forOperation(QY.user, QY.operationType, qY);
                default:
                  GY(bY, "internal-error")
              }
            }))
          }
          async resolveSignIn(YY) {
            const QY = YY;
            return this.signInResolver(QY)
          }
        }

        function fl(YY, QY) {
          var bY;
          const HY = (0, lY.J)(YY),
            vY = QY;
          return rY(QY.customData.operationType, HY, "argument-error"), rY(null === (bY = vY.customData._serverResponse) || void 0 === bY ? void 0 : bY.mfaPendingCredential, HY, "argument-error"), Zl._fromError(HY, vY)
        }
        class Cl {
          constructor(YY) {
            this.user = YY, this.enrolledFactors = [], YY._onReload((QY => {
              QY.mfaInfo && (this.enrolledFactors = QY.mfaInfo.map((QY => rb._fromServerResponse(YY.auth, QY))))
            }))
          }
          static _fromUser(YY) {
            return new Cl(YY)
          }
          async getSession() {
            return pl._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(YY, QY) {
            const bY = YY,
              lY = await this.getSession(),
              HY = await RY(this.user, bY._process(this.user.auth, lY, QY));
            return await this.user._updateTokensIfNecessary(HY), this.user.reload()
          }
          async unenroll(YY) {
            const QY = "string" === typeof YY ? YY : YY.uid,
              bY = await this.user.getIdToken();
            try {
              const YY = await RY(this.user, (lY = this.user.auth, HY = {
                idToken: bY,
                mfaEnrollmentId: QY
              }, tY(lY, "POST", "/v2/accounts/mfaEnrollment:withdraw", WY(lY, HY))));
              this.enrolledFactors = this.enrolledFactors.filter((YY => {
                let {
                  uid: bY
                } = YY;
                return bY !== QY
              })), await this.user._updateTokensIfNecessary(YY), await this.user.reload()
            } catch (vY) {
              throw vY
            }
            var lY, HY
          }
        }
        const ol = new WeakMap;

        function Fl(YY) {
          const QY = (0, lY.J)(YY);
          return ol.has(QY) || ol.set(QY, Cl._fromUser(QY)), ol.get(QY)
        }
        const xl = "__sak";
        class Kl {
          constructor(YY, QY) {
            this.storageRetriever = YY, this.type = QY
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(xl, "1"), this.storage.removeItem(xl), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (YY) {
              return Promise.resolve(!1)
            }
          }
          _set(YY, QY) {
            return this.storage.setItem(YY, JSON.stringify(QY)), Promise.resolve()
          }
          _get(YY) {
            const QY = this.storage.getItem(YY);
            return Promise.resolve(QY ? JSON.parse(QY) : null)
          }
          _remove(YY) {
            return this.storage.removeItem(YY), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class el extends Kl {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (YY, QY) => this.onStorageEvent(YY, QY), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const YY = (0, lY.M)();
              return fQ(YY) || eQ(YY)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (YY) {
                return !1
              }
            }(), this.fallbackToPolling = DQ(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(YY) {
            for (const QY of Object.keys(this.listeners)) {
              const bY = this.storage.getItem(QY),
                lY = this.localCache[QY];
              bY !== lY && YY(QY, lY, bY)
            }
          }
          onStorageEvent(YY) {
            let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!YY.key) return void this.forAllChangedKeys(((YY, QY, bY) => {
              this.notifyListeners(YY, bY)
            }));
            const bY = YY.key;
            if (QY ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const lY = this.storage.getItem(bY);
              if (YY.newValue !== lY) null !== YY.newValue ? this.storage.setItem(bY, YY.newValue) : this.storage.removeItem(bY);
              else if (this.localCache[bY] === YY.newValue && !QY) return
            }
            const HY = () => {
                const YY = this.storage.getItem(bY);
                (QY || this.localCache[bY] !== YY) && this.notifyListeners(bY, YY)
              },
              vY = this.storage.getItem(bY);
            (0, lY.U)() && 10 === document.documentMode && vY !== YY.newValue && YY.newValue !== YY.oldValue ? setTimeout(HY, 10) : HY()
          }
          notifyListeners(YY, QY) {
            this.localCache[YY] = QY;
            const bY = this.listeners[YY];
            if (bY)
              for (const lY of Array.from(bY)) lY(QY ? JSON.parse(QY) : QY)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((YY, QY, bY) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: YY,
                  oldValue: QY,
                  newValue: bY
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
          _addListener(YY, QY) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[YY] || (this.listeners[YY] = new Set, this.localCache[YY] = this.storage.getItem(YY)), this.listeners[YY].add(QY)
          }
          _removeListener(YY, QY) {
            this.listeners[YY] && (this.listeners[YY].delete(QY), 0 === this.listeners[YY].size && delete this.listeners[YY]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(YY, QY) {
            await super._set(YY, QY), this.localCache[YY] = JSON.stringify(QY)
          }
          async _get(YY) {
            const QY = await super._get(YY);
            return this.localCache[YY] = JSON.stringify(QY), QY
          }
          async _remove(YY) {
            await super._remove(YY), delete this.localCache[YY]
          }
        }
        el.type = "LOCAL";
        const Dl = el;
        class Gl extends Kl {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(YY, QY) {}
          _removeListener(YY, QY) {}
        }
        Gl.type = "SESSION";
        const Al = Gl;
        class Ll {
          constructor(YY) {
            this.eventTarget = YY, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(YY) {
            const QY = this.receivers.find((QY => QY.isListeningto(YY)));
            if (QY) return QY;
            const bY = new Ll(YY);
            return this.receivers.push(bY), bY
          }
          isListeningto(YY) {
            return this.eventTarget === YY
          }
          async handleEvent(YY) {
            const QY = YY,
              {
                eventId: bY,
                eventType: lY,
                data: HY
              } = QY.data,
              vY = this.handlersMap[lY];
            if (!(null === vY || void 0 === vY ? void 0 : vY.size)) return;
            QY.ports[0].postMessage({
              status: "ack",
              eventId: bY,
              eventType: lY
            });
            const qY = Array.from(vY).map((async YY => YY(QY.origin, HY))),
              BY = await
            function(YY) {
              return Promise.all(YY.map((async YY => {
                try {
                  return {
                    fulfilled: !0,
                    value: await YY
                  }
                } catch (QY) {
                  return {
                    fulfilled: !1,
                    reason: QY
                  }
                }
              })))
            }(qY);
            QY.ports[0].postMessage({
              status: "done",
              eventId: bY,
              eventType: lY,
              response: BY
            })
          }
          _subscribe(YY, QY) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[YY] || (this.handlersMap[YY] = new Set), this.handlersMap[YY].add(QY)
          }
          _unsubscribe(YY, QY) {
            this.handlersMap[YY] && QY && this.handlersMap[YY].delete(QY), QY && 0 !== this.handlersMap[YY].size || delete this.handlersMap[YY], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function ml() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            bY = "";
          for (let lY = 0; lY < QY; lY++) bY += Math.floor(10 * Math.random());
          return YY + bY
        }
        Ll.receivers = [];
        class Pl {
          constructor(YY) {
            this.target = YY, this.handlers = new Set
          }
          removeMessageHandler(YY) {
            YY.messageChannel && (YY.messageChannel.port1.removeEventListener("message", YY.XZ), YY.messageChannel.port1.close()), this.handlers.delete(YY)
          }
          async _send(YY, QY) {
            let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const lY = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!lY) throw new Error("connection_unavailable");
            let HY, vY;
            return new Promise(((qY, BY) => {
              const VY = ml("", 20);
              lY.port1.start();
              const yY = setTimeout((() => {
                BY(new Error("unsupported_event"))
              }), bY);
              vY = {
                messageChannel: lY,
                XZ(YY) {
                  const QY = YY;
                  if (QY.data.eventId === VY) switch (QY.data.status) {
                    case "ack":
                      clearTimeout(yY), HY = setTimeout((() => {
                        BY(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(HY), qY(QY.data.response);
                      break;
                    default:
                      clearTimeout(yY), clearTimeout(HY), BY(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(vY), lY.port1.addEventListener("message", vY.XZ), this.target.postMessage({
                eventType: YY,
                eventId: VY,
                data: QY
              }, [lY.port2])
            })).finally((() => {
              vY && this.removeMessageHandler(vY)
            }))
          }
        }

        function rl() {
          return window
        }

        function jl() {
          return "undefined" !== typeof rl().WorkerGlobalScope && "function" === typeof rl().importScripts
        }
        const cl = "firebaseLocalStorageDb",
          hl = "firebaseLocalStorage",
          wl = "fbase_key";
        class dl {
          constructor(YY) {
            this.request = YY
          }
          toPromise() {
            return new Promise(((YY, QY) => {
              this.request.addEventListener("success", (() => {
                YY(this.request.result)
              })), this.request.addEventListener("error", (() => {
                QY(this.request.error)
              }))
            }))
          }
        }

        function gl(YY, QY) {
          return YY.transaction([hl], QY ? "readwrite" : "readonly").objectStore(hl)
        }

        function zl() {
          const YY = indexedDB.open(cl, 1);
          return new Promise(((QY, bY) => {
            YY.addEventListener("error", (() => {
              bY(YY.error)
            })), YY.addEventListener("upgradeneeded", (() => {
              const QY = YY.result;
              try {
                QY.createObjectStore(hl, {
                  keyPath: wl
                })
              } catch (lY) {
                bY(lY)
              }
            })), YY.addEventListener("success", (async () => {
              const bY = YY.result;
              bY.objectStoreNames.contains(hl) ? QY(bY) : (bY.close(), await
                function() {
                  const YY = indexedDB.deleteDatabase(cl);
                  return new dl(YY).toPromise()
                }(), QY(await zl()))
            }))
          }))
        }
        async function il(YY, QY, bY) {
          const lY = gl(YY, !0).put({
            [wl]: QY,
            value: bY
          });
          return new dl(lY).toPromise()
        }

        function ul(YY, QY) {
          const bY = gl(YY, !0).delete(QY);
          return new dl(bY).toPromise()
        }
        class Ol {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await zl()), this.db
          }
          async _withRetries(YY) {
            let QY = 0;
            for (;;) try {
              const QY = await this._openDb();
              return await YY(QY)
            } catch (bY) {
              if (QY++ > 3) throw bY;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return jl() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = Ll._getInstance(jl() ? self : null), this.receiver._subscribe("keyChanged", (async (YY, QY) => ({
              keyProcessed: (await this._poll()).includes(QY.key)
            }))), this.receiver._subscribe("ping", (async (YY, QY) => ["keyChanged"]))
          }
          async initializeSender() {
            var YY, QY;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (YY) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new Pl(this.activeServiceWorker);
            const bY = await this.sender._send("ping", {}, 800);
            bY && (null === (YY = bY[0]) || void 0 === YY ? void 0 : YY.fulfilled) && (null === (QY = bY[0]) || void 0 === QY ? void 0 : QY.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(YY) {
            if (this.sender && this.activeServiceWorker && function() {
                var YY;
                return (null === (YY = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === YY ? void 0 : YY.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: YY
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (QY) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const YY = await zl();
              return await il(YY, xl, "1"), await ul(YY, xl), !0
            } catch (YY) {}
            return !1
          }
          async _withPendingWrite(YY) {
            this.pendingWrites++;
            try {
              await YY()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(YY, QY) {
            return this._withPendingWrite((async () => (await this._withRetries((bY => il(bY, YY, QY))), this.localCache[YY] = QY, this.notifyServiceWorker(YY))))
          }
          async _get(YY) {
            const QY = await this._withRetries((QY => async function(YY, QY) {
              const bY = gl(YY, !1).get(QY),
                lY = await new dl(bY).toPromise();
              return void 0 === lY ? null : lY.value
            }(QY, YY)));
            return this.localCache[YY] = QY, QY
          }
          async _remove(YY) {
            return this._withPendingWrite((async () => (await this._withRetries((QY => ul(QY, YY))), delete this.localCache[YY], this.notifyServiceWorker(YY))))
          }
          async _poll() {
            const YY = await this._withRetries((YY => {
              const QY = gl(YY, !1).getAll();
              return new dl(QY).toPromise()
            }));
            if (!YY) return [];
            if (0 !== this.pendingWrites) return [];
            const QY = [],
              bY = new Set;
            for (const {
                fbase_key: lY,
                value: HY
              }
              of YY) bY.add(lY), JSON.stringify(this.localCache[lY]) !== JSON.stringify(HY) && (this.notifyListeners(lY, HY), QY.push(lY));
            for (const lY of Object.keys(this.localCache)) this.localCache[lY] && !bY.has(lY) && (this.notifyListeners(lY, null), QY.push(lY));
            return QY
          }
          notifyListeners(YY, QY) {
            this.localCache[YY] = QY;
            const bY = this.listeners[YY];
            if (bY)
              for (const lY of Array.from(bY)) lY(QY)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(YY, QY) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[YY] || (this.listeners[YY] = new Set, this._get(YY)), this.listeners[YY].add(QY)
          }
          _removeListener(YY, QY) {
            this.listeners[YY] && (this.listeners[YY].delete(QY), 0 === this.listeners[YY].size && delete this.listeners[YY]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        Ol.type = "LOCAL";
        const Wl = Ol;
        const tl = 1e12;
        class El {
          constructor(YY) {
            this.auth = YY, this.counter = tl, this._widgets = new Map
          }
          render(YY, QY) {
            const bY = this.counter;
            return this._widgets.set(bY, new Ul(YY, this.auth.name, QY || {})), this.counter++, bY
          }
          reset(YY) {
            var QY;
            const bY = YY || tl;
            null === (QY = this._widgets.get(bY)) || void 0 === QY || QY.delete(), this._widgets.delete(bY)
          }
          getResponse(YY) {
            var QY;
            const bY = YY || tl;
            return (null === (QY = this._widgets.get(bY)) || void 0 === QY ? void 0 : QY.getResponse()) || ""
          }
          async execute(YY) {
            var QY;
            const bY = YY || tl;
            return null === (QY = this._widgets.get(bY)) || void 0 === QY || QY.execute(), ""
          }
        }
        class Ul {
          constructor(YY, QY, bY) {
            this.params = bY, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const lY = "string" === typeof YY ? document.getElementById(YY) : YY;
            rY(lY, "argument-error", {
              appName: QY
            }), this.container = lY, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(YY) {
                const QY = [],
                  bY = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let lY = 0; lY < YY; lY++) QY.push(bY.charAt(Math.floor(Math.random() * bY.length)));
                return QY.join("")
              }(50);
              const {
                callback: YY,
                "expired-callback": QY
              } = this.params;
              if (YY) try {
                YY(this.responseToken)
              } catch (bY) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, QY) try {
                  QY()
                } catch (bY) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const Nl = jQ("rcb"),
          Il = new gY(3e4, 6e4);
        class sl {
          constructor() {
            var YY;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (YY = rl().grecaptcha) || void 0 === YY ? void 0 : YY.render)
          }
          load(YY) {
            let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return rY(function(YY) {
              return YY.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(YY)
            }(QY), YY, "argument-error"), this.shouldResolveImmediately(QY) && LQ(rl().grecaptcha) ? Promise.resolve(rl().grecaptcha) : new Promise(((bY, HY) => {
              const vY = rl().setTimeout((() => {
                HY(AY(YY, "network-request-failed"))
              }), Il.get());
              rl()[Nl] = () => {
                rl().clearTimeout(vY), delete rl()[Nl];
                const lY = rl().grecaptcha;
                if (!lY || !LQ(lY)) return void HY(AY(YY, "internal-error"));
                const qY = lY.render;
                lY.render = (YY, QY) => {
                  const bY = qY(YY, QY);
                  return this.counter++, bY
                }, this.hostLanguage = QY, bY(lY)
              };
              rQ(`https://www.google.com/recaptcha/api.js??${(0,lY.ab)({onload:Nl,render:"explicit",hl:QY})}`).catch((() => {
                clearTimeout(vY), HY(AY(YY, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(YY) {
            var QY;
            return !!(null === (QY = rl().grecaptcha) || void 0 === QY ? void 0 : QY.render) && (YY === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class nl {
          async load(YY) {
            return new El(YY)
          }
          clearedOneInstance() {}
        }
        const Ml = "recaptcha",
          al = {
            theme: "light",
            type: "image"
          };
        class Xl {
          constructor(YY) {
            let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, al),
              bY = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = QY, this.type = Ml, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = gQ(bY), this.isInvisible = "invisible" === this.parameters.size, rY("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const lY = "string" === typeof YY ? document.getElementById(YY) : YY;
            rY(lY, this.auth, "argument-error"), this.container = lY, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new nl : new sl, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const YY = await this.render(),
              QY = this.getAssertedRecaptcha(),
              bY = QY.getResponse(YY);
            return bY || new Promise((bY => {
              const lY = YY => {
                YY && (this.tokenChangeListeners.delete(lY), bY(YY))
              };
              this.tokenChangeListeners.add(lY), this.isInvisible && QY.execute(YY)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (YY) {
              return Promise.reject(YY)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((YY => {
              throw this.renderPromise = null, YY
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((YY => {
              this.container.removeChild(YY)
            }))
          }
          validateStartingState() {
            rY(!this.parameters.sitekey, this.auth, "argument-error"), rY(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), rY("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(YY) {
            return QY => {
              if (this.tokenChangeListeners.forEach((YY => YY(QY))), "function" === typeof YY) YY(QY);
              else if ("string" === typeof YY) {
                const bY = rl()[YY];
                "function" === typeof bY && bY(QY)
              }
            }
          }
          assertNotDestroyed() {
            rY(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let YY = this.container;
              if (!this.isInvisible) {
                const QY = document.createElement("div");
                YY.appendChild(QY), YY = QY
              }
              this.widgetId = this.getAssertedRecaptcha().render(YY, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            rY(wY() && !jl(), this.auth, "internal-error"), await
            function() {
              let YY = null;
              return new Promise((QY => {
                "complete" !== document.readyState ? (YY = () => QY(), window.addEventListener("load", YY)) : QY()
              })).catch((QY => {
                throw YY && window.removeEventListener("load", YY), QY
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const YY = await async function(YY) {
              return (await tY(YY, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            rY(YY, this.auth, "internal-error"), this.parameters.sitekey = YY
          }
          getAssertedRecaptcha() {
            return rY(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class Tl {
          constructor(YY, QY) {
            this.verificationId = YY, this.onConfirmation = QY
          }
          confirm(YY) {
            const QY = RQ._fromVerification(this.verificationId, YY);
            return this.onConfirmation(QY)
          }
        }
        async function Rl(YY, QY, bY) {
          const HY = gQ(YY),
            vY = await kl(HY, QY, (0, lY.J)(bY));
          return new Tl(vY, (YY => Ab(HY, YY)))
        }
        async function Sl(YY, QY, bY) {
          const HY = (0, lY.J)(YY);
          await eb(!1, HY, "phone");
          const vY = await kl(HY.auth, QY, (0, lY.J)(bY));
          return new Tl(vY, (YY => Lb(HY, YY)))
        }
        async function Jl(YY, QY, bY) {
          const HY = (0, lY.J)(YY),
            vY = await kl(HY.auth, QY, (0, lY.J)(bY));
          return new Tl(vY, (YY => mb(HY, YY)))
        }
        async function kl(YY, QY, bY) {
          var lY;
          const HY = await bY.verify();
          try {
            let vY;
            if (rY("string" === typeof HY, YY, "argument-error"), rY(bY.type === Ml, YY, "argument-error"), vY = "string" === typeof QY ? {
                phoneNumber: QY
              } : QY, "session" in vY) {
              const QY = vY.session;
              if ("phoneNumber" in vY) {
                rY("enroll" === QY.type, YY, "internal-error");
                const bY = await
                function(YY, QY) {
                  return tY(YY, "POST", "/v2/accounts/mfaEnrollment:start", WY(YY, QY))
                }(YY, {
                  idToken: QY.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: vY.phoneNumber,
                    recaptchaToken: HY
                  }
                });
                return bY.phoneSessionInfo.sessionInfo
              } {
                rY("signin" === QY.type, YY, "internal-error");
                const bY = (null === (lY = vY.multiFactorHint) || void 0 === lY ? void 0 : lY.uid) || vY.multiFactorUid;
                rY(bY, YY, "missing-multi-factor-info");
                const qY = await
                function(YY, QY) {
                  return tY(YY, "POST", "/v2/accounts/mfaSignIn:start", WY(YY, QY))
                }(YY, {
                  mfaPendingCredential: QY.credential,
                  mfaEnrollmentId: bY,
                  phoneSignInInfo: {
                    recaptchaToken: HY
                  }
                });
                return qY.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: QY
              } = await async function(YY, QY) {
                return tY(YY, "POST", "/v1/accounts:sendVerificationCode", WY(YY, QY))
              }(YY, {
                phoneNumber: vY.phoneNumber,
                recaptchaToken: HY
              });
              return QY
            }
          } finally {
            bY._reset()
          }
        }
        async function YH(YY, QY) {
          await Kb((0, lY.J)(YY), QY)
        }
        class QH {
          constructor(YY) {
            this.providerId = QH.PROVIDER_ID, this.auth = gQ(YY)
          }
          verifyPhoneNumber(YY, QY) {
            return kl(this.auth, YY, (0, lY.J)(QY))
          }
          static credential(YY, QY) {
            return RQ._fromVerification(YY, QY)
          }
          static credentialFromResult(YY) {
            const QY = YY;
            return QH.credentialFromTaggedObject(QY)
          }
          static credentialFromError(YY) {
            return QH.credentialFromTaggedObject(YY.customData || {})
          }
          static credentialFromTaggedObject(YY) {
            let {
              _tokenResponse: QY
            } = YY;
            if (!QY) return null;
            const {
              phoneNumber: bY,
              temporaryProof: lY
            } = QY;
            return bY && lY ? RQ._fromTokenResponse(bY, lY) : null
          }
        }

        function bH(YY, QY) {
          return QY ? vQ(QY) : (rY(YY._popupRedirectResolver, YY, "argument-error"), YY._popupRedirectResolver)
        }
        QH.PROVIDER_ID = "phone", QH.PHONE_SIGN_IN_METHOD = "phone";
        class lH extends tQ {
          constructor(YY) {
            super("custom", "custom"), this.params = YY
          }
          _getIdTokenResponse(YY) {
            return aQ(YY, this._buildIdpRequest())
          }
          _linkToIdToken(YY, QY) {
            return aQ(YY, this._buildIdpRequest(QY))
          }
          _getReauthenticationResolver(YY) {
            return aQ(YY, this._buildIdpRequest())
          }
          _buildIdpRequest(YY) {
            const QY = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return YY && (QY.idToken = YY), QY
          }
        }

        function HH(YY) {
          return Gb(YY.auth, new lH(YY), YY.bypassAuthState)
        }

        function vH(YY) {
          const {
            auth: QY,
            user: bY
          } = YY;
          return rY(bY, QY, "internal-error"), Db(bY, new lH(YY), YY.bypassAuthState)
        }
        async function qH(YY) {
          const {
            auth: QY,
            user: bY
          } = YY;
          return rY(bY, QY, "internal-error"), Kb(bY, new lH(YY), YY.bypassAuthState)
        }
        class BH {
          constructor(YY, QY, bY, lY) {
            let HY = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = YY, this.resolver = bY, this.user = lY, this.bypassAuthState = HY, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(QY) ? QY : [QY]
          }
          execute() {
            return new Promise((async (YY, QY) => {
              this.pendingPromise = {
                resolve: YY,
                reject: QY
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (bY) {
                this.reject(bY)
              }
            }))
          }
          async onAuthEvent(YY) {
            const {
              urlResponse: QY,
              sessionId: bY,
              postBody: lY,
              tenantId: HY,
              error: vY,
              type: qY
            } = YY;
            if (vY) return void this.reject(vY);
            const BY = {
              auth: this.auth,
              requestUri: QY,
              sessionId: bY,
              tenantId: HY || void 0,
              postBody: lY || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(qY)(BY))
            } catch (VY) {
              this.reject(VY)
            }
          }
          onError(YY) {
            this.reject(YY)
          }
          getIdpTask(YY) {
            switch (YY) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return HH;
              case "linkViaPopup":
              case "linkViaRedirect":
                return qH;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return vH;
              default:
                GY(this.auth, "internal-error")
            }
          }
          resolve(YY) {
            cY(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(YY), this.unregisterAndCleanUp()
          }
          reject(YY) {
            cY(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(YY), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const VH = new gY(2e3, 1e4);
        async function yH(YY, QY, bY) {
          const lY = gQ(YY);
          mY(YY, QY, Yb);
          const HY = bH(lY, bY);
          return new fH(lY, "signInViaPopup", QY, HY).executeNotNull()
        }
        async function pH(YY, QY, bY) {
          const HY = (0, lY.J)(YY);
          mY(HY.auth, QY, Yb);
          const vY = bH(HY.auth, bY);
          return new fH(HY.auth, "reauthViaPopup", QY, vY, HY).executeNotNull()
        }
        async function ZH(YY, QY, bY) {
          const HY = (0, lY.J)(YY);
          mY(HY.auth, QY, Yb);
          const vY = bH(HY.auth, bY);
          return new fH(HY.auth, "linkViaPopup", QY, vY, HY).executeNotNull()
        }
        class fH extends BH {
          constructor(YY, QY, bY, lY, HY) {
            super(YY, QY, lY, HY), this.provider = bY, this.authWindow = null, this.pollId = null, fH.currentPopupAction && fH.currentPopupAction.cancel(), fH.currentPopupAction = this
          }
          async executeNotNull() {
            const YY = await this.execute();
            return rY(YY, this.auth, "internal-error"), YY
          }
          async onExecution() {
            cY(1 === this.filter.length, "Popup operations only handle one event");
            const YY = ml();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], YY), this.authWindow.associatedEvent = YY, this.resolver._originValidation(this.auth).catch((YY => {
              this.reject(YY)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (YY => {
              YY || this.reject(AY(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var YY;
            return (null === (YY = this.authWindow) || void 0 === YY ? void 0 : YY.associatedEvent) || null
          }
          cancel() {
            this.reject(AY(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, fH.currentPopupAction = null
          }
          pollUserCancellation() {
            const YY = () => {
              var QY, bY;
              (null === (bY = null === (QY = this.authWindow) || void 0 === QY ? void 0 : QY.window) || void 0 === bY ? void 0 : bY.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(AY(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(YY, VH.get())
            };
            YY()
          }
        }
        fH.currentPopupAction = null;
        const CH = "pendingRedirect",
          oH = new Map;
        class FH extends BH {
          constructor(YY, QY) {
            super(YY, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], QY, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let YY = oH.get(this.auth._key());
            if (!YY) {
              try {
                const QY = await async function(YY, QY) {
                  const bY = DH(QY),
                    lY = eH(YY);
                  if (!await lY._isAvailable()) return !1;
                  const HY = "true" === await lY._get(bY);
                  return await lY._remove(bY), HY
                }(this.resolver, this.auth) ? await super.execute() : null;
                YY = () => Promise.resolve(QY)
              } catch (QY) {
                YY = () => Promise.reject(QY)
              }
              oH.set(this.auth._key(), YY)
            }
            return this.bypassAuthState || oH.set(this.auth._key(), (() => Promise.resolve(null))), YY()
          }
          async onAuthEvent(YY) {
            if ("signInViaRedirect" === YY.type) return super.onAuthEvent(YY);
            if ("unknown" !== YY.type) {
              if (YY.eventId) {
                const QY = await this.auth._redirectUserForId(YY.eventId);
                if (QY) return this.user = QY, super.onAuthEvent(YY);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function xH(YY, QY) {
          return eH(YY)._set(DH(QY), "true")
        }

        function KH(YY, QY) {
          oH.set(YY._key(), QY)
        }

        function eH(YY) {
          return vQ(YY._redirectPersistence)
        }

        function DH(YY) {
          return VQ(CH, YY.config.apiKey, YY.name)
        }

        function GH(YY, QY, bY) {
          return async function(YY, QY, bY) {
            const lY = gQ(YY);
            mY(YY, QY, Yb), await lY._initializationPromise;
            const HY = bH(lY, bY);
            return await xH(HY, lY), HY._openRedirect(lY, QY, "signInViaRedirect")
          }(YY, QY, bY)
        }

        function AH(YY, QY, bY) {
          return async function(YY, QY, bY) {
            const HY = (0, lY.J)(YY);
            mY(HY.auth, QY, Yb), await HY.auth._initializationPromise;
            const vY = bH(HY.auth, bY);
            await xH(vY, HY.auth);
            const qY = await rH(HY);
            return vY._openRedirect(HY.auth, QY, "reauthViaRedirect", qY)
          }(YY, QY, bY)
        }

        function LH(YY, QY, bY) {
          return async function(YY, QY, bY) {
            const HY = (0, lY.J)(YY);
            mY(HY.auth, QY, Yb), await HY.auth._initializationPromise;
            const vY = bH(HY.auth, bY);
            await eb(!1, HY, QY.providerId), await xH(vY, HY.auth);
            const qY = await rH(HY);
            return vY._openRedirect(HY.auth, QY, "linkViaRedirect", qY)
          }(YY, QY, bY)
        }
        async function mH(YY, QY) {
          return await gQ(YY)._initializationPromise, PH(YY, QY, !1)
        }
        async function PH(YY, QY) {
          let bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const lY = gQ(YY),
            HY = bH(lY, QY),
            vY = new FH(lY, HY, bY),
            qY = await vY.execute();
          return qY && !bY && (delete qY.user._redirectEventId, await lY._persistUserIfCurrent(qY.user), await lY._setRedirectUser(null, QY)), qY
        }
        async function rH(YY) {
          const QY = ml(`${YY.uid}:::`);
          return YY._redirectEventId = QY, await YY.auth._setRedirectUser(YY), await YY.auth._persistUserIfCurrent(YY), QY
        }
        class jH {
          constructor(YY) {
            this.auth = YY, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(YY) {
            this.consumers.add(YY), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, YY) && (this.sendToConsumer(this.queuedRedirectEvent, YY), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(YY) {
            this.consumers.delete(YY)
          }
          onEvent(YY) {
            if (this.hasEventBeenHandled(YY)) return !1;
            let QY = !1;
            return this.consumers.forEach((bY => {
              this.isEventForConsumer(YY, bY) && (QY = !0, this.sendToConsumer(YY, bY), this.saveEventToCache(YY))
            })), this.hasHandledPotentialRedirect || ! function(YY) {
              switch (YY.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return hH(YY);
                default:
                  return !1
              }
            }(YY) || (this.hasHandledPotentialRedirect = !0, QY || (this.queuedRedirectEvent = YY, QY = !0)), QY
          }
          sendToConsumer(YY, QY) {
            var bY;
            if (YY.error && !hH(YY)) {
              const lY = (null === (bY = YY.error.code) || void 0 === bY ? void 0 : bY.split("auth/")[1]) || "internal-error";
              QY.onError(AY(this.auth, lY))
            } else QY.onAuthEvent(YY)
          }
          isEventForConsumer(YY, QY) {
            const bY = null === QY.eventId || !!YY.eventId && YY.eventId === QY.eventId;
            return QY.filter.includes(YY.type) && bY
          }
          hasEventBeenHandled(YY) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(cH(YY))
          }
          saveEventToCache(YY) {
            this.cachedEventUids.add(cH(YY)), this.lastProcessedEventTime = Date.now()
          }
        }

        function cH(YY) {
          return [YY.type, YY.eventId, YY.sessionId, YY.tenantId].filter((YY => YY)).join("-")
        }

        function hH(YY) {
          let {
            type: QY,
            error: bY
          } = YY;
          return "unknown" === QY && "auth/no-auth-event" === (null === bY || void 0 === bY ? void 0 : bY.code)
        }
        const wH = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          dH = /^https?/;
        async function gH(YY) {
          if (YY.config.emulator) return;
          const {
            authorizedDomains: QY
          } = await async function(YY) {
            return tY(YY, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(YY);
          for (const lY of QY) try {
            if (zH(lY)) return
          } catch (bY) {}
          GY(YY, "unauthorized-domain")
        }

        function zH(YY) {
          const QY = hY(),
            {
              protocol: bY,
              hostname: lY
            } = new URL(QY);
          if (YY.startsWith("chrome-extension://")) {
            const HY = new URL(YY);
            return "" === HY.hostname && "" === lY ? "chrome-extension:" === bY && YY.replace("chrome-extension://", "") === QY.replace("chrome-extension://", "") : "chrome-extension:" === bY && HY.hostname === lY
          }
          if (!dH.test(bY)) return !1;
          if (wH.test(YY)) return lY === YY;
          const HY = YY.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + HY + "|" + HY + ")$", "i").test(lY)
        }
        const iH = new gY(3e4, 6e4);

        function uH() {
          const YY = rl().___jsl;
          if (null === YY || void 0 === YY ? void 0 : YY.H)
            for (const QY of Object.keys(YY.H))
              if (YY.H[QY].r = YY.H[QY].r || [], YY.H[QY].L = YY.H[QY].L || [], YY.H[QY].r = [...YY.H[QY].L], YY.CP)
                for (let bY = 0; bY < YY.CP.length; bY++) YY.CP[bY] = null
        }
        let OH = null;

        function WH(YY) {
          return OH = OH || function(YY) {
            return new Promise(((QY, bY) => {
              var lY, HY, vY;

              function qY() {
                uH(), gapi.load("gapi.iframes", {
                  callback: () => {
                    QY(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    uH(), bY(AY(YY, "network-request-failed"))
                  },
                  timeout: iH.get()
                })
              }
              if (null === (HY = null === (lY = rl().gapi) || void 0 === lY ? void 0 : lY.iframes) || void 0 === HY ? void 0 : HY.Iframe) QY(gapi.iframes.getContext());
              else {
                if (!(null === (vY = rl().gapi) || void 0 === vY ? void 0 : vY.load)) {
                  const QY = jQ("iframefcb");
                  return rl()[QY] = () => {
                    gapi.load ? qY() : bY(AY(YY, "network-request-failed"))
                  }, rQ(`https://apis.google.com/js/api.js?onload=${QY}`).catch((YY => bY(YY)))
                }
                qY()
              }
            })).catch((YY => {
              throw OH = null, YY
            }))
          }(YY), OH
        }
        const tH = new gY(5e3, 15e3),
          EH = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          UH = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function NH(YY) {
          const QY = YY.config;
          rY(QY.authDomain, YY, "auth-domain-config-required");
          const bY = QY.emulator ? zY(QY, "emulator/auth/iframe") : `https://${YY.config.authDomain}/__/auth/iframe`,
            vY = {
              apiKey: QY.apiKey,
              appName: YY.name,
              v: HY.g
            },
            qY = UH.get(YY.config.apiHost);
          qY && (vY.eid = qY);
          const BY = YY._getFrameworks();
          return BY.length && (vY.fw = BY.join(",")), `${bY}?${(0,lY.ab)(vY).slice(1)}`
        }
        const IH = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class sH {
          constructor(YY) {
            this.window = YY, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (YY) {}
          }
        }

        function nH(YY, QY, bY) {
          let HY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            vY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const qY = Math.max((window.screen.availHeight - vY) / 2, 0).toString(),
            BY = Math.max((window.screen.availWidth - HY) / 2, 0).toString();
          let VY = "";
          const yY = Object.assign(Object.assign({}, IH), {
              width: HY.toString(),
              height: vY.toString(),
              top: qY,
              left: BY
            }),
            pY = (0, lY.M)().toLowerCase();
          bY && (VY = CQ(pY) ? "_blank" : bY), ZQ(pY) && (QY = QY || "http://localhost", yY.scrollbars = "yes");
          const ZY = Object.entries(yY).reduce(((YY, QY) => {
            let [bY, lY] = QY;
            return `${YY}${bY}=${lY},`
          }), "");
          if (function() {
              var YY;
              return eQ(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, lY.M)()) && !!(null === (YY = window.navigator) || void 0 === YY ? void 0 : YY.standalone)
            }(pY) && "_self" !== VY) return function(YY, QY) {
            const bY = document.createElement("a");
            bY.href = YY, bY.target = QY;
            const lY = document.createEvent("MouseEvent");
            lY.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), bY.dispatchEvent(lY)
          }(QY || "", VY), new sH(null);
          const fY = window.open(QY || "", VY, ZY);
          rY(fY, YY, "popup-blocked");
          try {
            fY.focus()
          } catch (CY) {}
          return new sH(fY)
        }
        const MH = "__/auth/handler",
          aH = "emulator/auth/handler",
          XH = encodeURIComponent("fac");
        async function TH(YY, QY, bY, vY, qY, BY) {
            rY(YY.config.authDomain, YY, "auth-domain-config-required"), rY(YY.config.apiKey, YY, "invalid-api-key");
            const VY = {
              apiKey: YY.config.apiKey,
              appName: YY.name,
              authType: bY,
              redirectUrl: vY,
              v: HY.g,
              eventId: qY
            };
            if (QY instanceof Yb) {
              QY.setDefaultLanguage(YY.languageCode), VY.providerId = QY.providerId || "", (0, lY.Q)(QY.getCustomParameters()) || (VY.customParameters = JSON.stringify(QY.getCustomParameters()));
              for (const [YY, QY] of Object.entries(BY || {})) VY[YY] = QY
            }
            if (QY instanceof Qb) {
              const YY = QY.getScopes().filter((YY => "" !== YY));
              YY.length > 0 && (VY.scopes = YY.join(","))
            }
            YY.tenantId && (VY.tid = YY.tenantId);
            const yY = VY;
            for (const lY of Object.keys(yY)) void 0 === yY[lY] && delete yY[lY];
            const pY = await YY._getAppCheckToken(),
              ZY = pY ? `#${XH}=${encodeURIComponent(pY)}` : "";
            return `${function(YY){let{config:QY}=YY;if(!QY.emulator)return`
            https: //${QY.authDomain}/${MH}`;return zY(QY,aH)}(YY)}?${(0,lY.ab)(yY).slice(1)}${ZY}`}const RH="webStorageSupport";const SH=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Al,this._completeRedirectFn=PH,this._overrideRedirectResult=KH}async _openPopup(YY,QY,bY,lY){var HY;cY(null===(HY=this.eventManagers[YY._key()])||void 0===HY?void 0:HY.manager,"_initialize() not called before _openPopup()");return nH(YY,await TH(YY,QY,bY,hY(),lY),ml())}async _openRedirect(YY,QY,bY,lY){await this._originValidation(YY);return function(YY){rl().location.href=YY}(await TH(YY,QY,bY,hY(),lY)),new Promise((()=>{}))}_initialize(YY){const QY=YY._key();if(this.eventManagers[QY]){const{manager:YY,promise:bY}=this.eventManagers[QY];return YY?Promise.resolve(YY):(cY(bY,"If manager is not set, promise should be"),bY)}const bY=this.initAndGetManager(YY);return this.eventManagers[QY]={promise:bY},bY.catch((()=>{delete this.eventManagers[QY]})),bY}async initAndGetManager(YY){const QY=await async function(YY){const QY=await WH(YY),bY=rl().gapi;return rY(bY,YY,"internal-error"),QY.open({where:document.body,url:NH(YY),messageHandlersFilter:bY.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:EH,dontclear:!0},(QY=>new Promise((async(bY,lY)=>{await QY.restyle({setHideOnLeave:!1});const HY=AY(YY,"network-request-failed"),vY=rl().setTimeout((()=>{lY(HY)}),tH.get());function qY(){rl().clearTimeout(vY),bY(QY)}QY.ping(qY).then(qY,(()=>{lY(HY)}))}))))}(YY),bY=new jH(YY);return QY.register("authEvent",(QY=>{rY(null===QY||void 0===QY?void 0:QY.authEvent,YY,"invalid-auth-event");return{status:bY.onEvent(QY.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[YY._key()]={manager:bY},this.iframes[YY._key()]=QY,bY}_isIframeWebStorageSupported(YY,QY){this.iframes[YY._key()].send(RH,{type:RH},(bY=>{var lY;const HY=null===(lY=null===bY||void 0===bY?void 0:bY[0])||void 0===lY?void 0:lY[RH];void 0!==HY&&QY(!!HY),GY(YY,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(YY){const QY=YY._key();return this.originValidationPromises[QY]||(this.originValidationPromises[QY]=gH(YY)),this.originValidationPromises[QY]}get _shouldInitProactively(){return DQ()||fQ()||eQ()}};class JH{constructor(YY){this.factorId=YY}_process(YY,QY,bY){switch(QY.type){case"enroll":return this._finalizeEnroll(YY,QY.credential,bY);case"signin":return this._finalizeSignIn(YY,QY.credential);default:return jY("unexpected MultiFactorSessionType")}}}class kH extends JH{constructor(YY){super("phone"),this.credential=YY}static _fromCredential(YY){return new kH(YY)}_finalizeEnroll(YY,QY,bY){return function(YY,QY){return tY(YY,"POST","/v2/accounts/mfaEnrollment:finalize",WY(YY,QY))}(YY,{idToken:QY,displayName:bY,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(YY,QY){return function(YY,QY){return tY(YY,"POST","/v2/accounts/mfaSignIn:finalize",WY(YY,QY))}(YY,{mfaPendingCredential:QY,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class Yv{constructor(){}static assertion(YY){return kH._fromCredential(YY)}}Yv.FACTOR_ID="phone";class Qv{static assertionForEnrollment(YY,QY){return bv._fromSecret(YY,QY)}static assertionForSignIn(YY,QY){return bv._fromEnrollmentId(YY,QY)}static async generateSecret(YY){const QY=YY;rY("undefined"!==typeof QY.auth,"internal-error");const bY=await(lY=QY.auth,HY={idToken:QY.credential,totpEnrollmentInfo:{}},tY(lY,"POST","/v2/accounts/mfaEnrollment:start",WY(lY,HY)));var lY,HY;return lv._fromStartTotpMfaEnrollmentResponse(bY,QY.auth)}}Qv.FACTOR_ID="totp";class bv extends JH{constructor(YY,QY,bY){super("totp"),this.otp=YY,this.enrollmentId=QY,this.secret=bY}static _fromSecret(YY,QY){return new bv(QY,void 0,YY)}static _fromEnrollmentId(YY,QY){return new bv(QY,YY)}async _finalizeEnroll(YY,QY,bY){return rY("undefined"!==typeof this.secret,YY,"argument-error"),function(YY,QY){return tY(YY,"POST","/v2/accounts/mfaEnrollment:finalize",WY(YY,QY))}(YY,{idToken:QY,displayName:bY,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(YY,QY){rY(void 0!==this.enrollmentId&&void 0!==this.otp,YY,"argument-error");const bY={verificationCode:this.otp};return function(YY,QY){return tY(YY,"POST","/v2/accounts/mfaSignIn:finalize",WY(YY,QY))}(YY,{mfaPendingCredential:QY,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:bY})}}class lv{constructor(YY,QY,bY,lY,HY,vY,qY){this.sessionInfo=vY,this.auth=qY,this.secretKey=YY,this.hashingAlgorithm=QY,this.codeLength=bY,this.codeIntervalSeconds=lY,this.enrollmentCompletionDeadline=HY}static _fromStartTotpMfaEnrollmentResponse(YY,QY){return new lv(YY.totpSessionInfo.sharedSecretKey,YY.totpSessionInfo.hashingAlgorithm,YY.totpSessionInfo.verificationCodeLength,YY.totpSessionInfo.periodSec,new Date(YY.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),YY.totpSessionInfo.sessionInfo,QY)}_makeTotpVerificationInfo(YY){return{sessionInfo:this.sessionInfo,verificationCode:YY}}generateQrCodeUrl(YY,QY){var bY;let lY=!1;return(Hv(YY)||Hv(QY))&&(lY=!0),lY&&(Hv(YY)&&(YY=(null===(bY=this.auth.currentUser)||void 0===bY?void 0:bY.email)||"unknownuser"),Hv(QY)&&(QY=this.auth.name)),`otpauth://totp/${QY}:${YY}?secret=${this.secretKey}&issuer=${QY}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function Hv(YY){return"undefined"===typeof YY||0===(null===YY||void 0===YY?void 0:YY.length)}var vv="@firebase/auth",qv="0.23.2";class Bv{constructor(YY){this.auth=YY,this.internalListeners=new Map}getUid(){var YY;return this.assertAuthConfigured(),(null===(YY=this.auth.currentUser)||void 0===YY?void 0:YY.uid)||null}async getToken(YY){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(YY)}}addAuthTokenListener(YY){if(this.assertAuthConfigured(),this.internalListeners.has(YY))return;const QY=this.auth.onIdTokenChanged((QY=>{YY((null===QY||void 0===QY?void 0:QY.stsTokenManager.accessToken)||null)}));this.internalListeners.set(YY,QY),this.updateProactiveRefresh()}removeAuthTokenListener(YY){this.assertAuthConfigured();const QY=this.internalListeners.get(YY);QY&&(this.internalListeners.delete(YY),QY(),this.updateProactiveRefresh())}assertAuthConfigured(){rY(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const Vv=(0,lY.F)("authIdTokenMaxAge")||300;let yv=null;const pv=YY=>async QY=>{const bY=QY&&await QY.getIdTokenResult(),lY=bY&&((new Date).getTime()-Date.parse(bY.issuedAtTime))/1e3;if(lY&&lY>Vv)return;const HY=null===bY||void 0===bY?void 0:bY.token;yv!==HY&&(yv=HY,await fetch(YY,{method:HY?"POST":"DELETE",headers:HY?{Authorization:`Bearer ${HY}`}:{}}))};function Zv(){let YY=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,HY.L)();const QY=(0,HY.A)(YY,"auth");if(QY.isInitialized())return QY.getImmediate();const bY=iQ(YY,{popupRedirectResolver:SH,persistence:[Wl,Dl,Al]}),vY=(0,lY.F)("authTokenSyncURL");if(vY){const YY=pv(vY);Hl(bY,YY,(()=>YY(bY.currentUser))),ll(bY,(QY=>YY(QY)))}const qY=(0,lY.E)("auth");return qY&&uQ(bY,`http://${qY}`),bY}var fv;fv="Browser",(0,HY.D)(new BY.f("auth",((YY,QY)=>{let{options:bY}=QY;const lY=YY.getProvider("app").getImmediate(),HY=YY.getProvider("heartbeat"),vY=YY.getProvider("app-check-internal"),{apiKey:qY,authDomain:BY}=lY.options;rY(qY&&!qY.includes(":"),"invalid-api-key",{appName:lY.name});const VY={apiKey:qY,authDomain:BY,clientPlatform:fv,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:GQ(fv)},yY=new dQ(lY,HY,vY,VY);return function(YY,QY){const bY=(null===QY||void 0===QY?void 0:QY.persistence)||[],lY=(Array.isArray(bY)?bY:[bY]).map(vQ);(null===QY||void 0===QY?void 0:QY.errorMap)&&YY._updateErrorMap(QY.errorMap),YY._initializeWithPersistence(lY,null===QY||void 0===QY?void 0:QY.popupRedirectResolver)}(yY,bY),yY}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((YY,QY,bY)=>{YY.getProvider("auth-internal").initialize()}))),(0,HY.D)(new BY.f("auth-internal",(YY=>(YY=>new Bv(YY))(gQ(YY.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,HY.P)(vv,qv,function(YY){switch(YY){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(fv)),(0,HY.P)(vv,qv,"esm2017")}};Object.freeze(modules);for(const YY in modules)Object.freeze(modules[YY]);