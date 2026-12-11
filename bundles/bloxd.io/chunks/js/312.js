/*! For license information please see bvbs3a.312.caecc033.chunk.js.LICENSE.txt */
export const id = 312;
export const ids = [312];
export const modules = {
    42051: (xx, Ex, Hx) => {
        Hx.r(Ex), Hx.d(Ex, {
          ActionCodeOperation: () => hx,
          ActionCodeURL: () => NE,
          AuthCredential: () => yE,
          AuthErrorCodes: () => Sx,
          EmailAuthCredential: () => LE,
          EmailAuthProvider: () => sE,
          FacebookAuthProvider: () => KH,
          FactorId: () => fx,
          GithubAuthProvider: () => vH,
          GoogleAuthProvider: () => rH,
          OAuthCredential: () => WE,
          OAuthProvider: () => HH,
          OperationType: () => px,
          PhoneAuthCredential: () => zE,
          PhoneAuthProvider: () => Er,
          PhoneMultiFactorGenerator: () => xv,
          ProviderId: () => cx,
          RecaptchaVerifier: () => WK,
          SAMLAuthProvider: () => oH,
          SignInMethod: () => Tx,
          TotpMultiFactorGenerator: () => Ev,
          TotpSecret: () => Kv,
          TwitterAuthProvider: () => fH,
          applyActionCode: () => XH,
          beforeAuthStateChanged: () => rK,
          browserLocalPersistence: () => GK,
          browserPopupRedirectResolver: () => Nr,
          browserSessionPersistence: () => aK,
          checkActionCode: () => qH,
          confirmPasswordReset: () => FH,
          connectAuthEmulator: () => VE,
          createUserWithEmailAndPassword: () => VH,
          debugErrorMap: () => Zx,
          deleteUser: () => cK,
          fetchSignInMethodsForEmail: () => kH,
          getAdditionalUserInfo: () => xK,
          getAuth: () => pv,
          getIdToken: () => Lx,
          getIdTokenResult: () => Ox,
          getMultiFactorResolver: () => hK,
          getRedirectResult: () => tr,
          inMemoryPersistence: () => oE,
          indexedDBLocalPersistence: () => lK,
          initializeAuth: () => gE,
          initializeRecaptchaConfig: () => HK,
          isSignInWithEmailLink: () => yH,
          linkWithCredential: () => RH,
          linkWithPhoneNumber: () => NK,
          linkWithPopup: () => pr,
          linkWithRedirect: () => Rr,
          multiFactor: () => jK,
          onAuthStateChanged: () => vK,
          onIdTokenChanged: () => KK,
          parseActionCodeURL: () => CE,
          prodErrorMap: () => jx,
          reauthenticateWithCredential: () => tH,
          reauthenticateWithPhoneNumber: () => CK,
          reauthenticateWithPopup: () => Tr,
          reauthenticateWithRedirect: () => ar,
          reload: () => xE,
          sendEmailVerification: () => MH,
          sendPasswordResetEmail: () => DH,
          sendSignInLinkToEmail: () => lH,
          setPersistence: () => EK,
          signInAnonymously: () => hH,
          signInWithCredential: () => aH,
          signInWithCustomToken: () => AH,
          signInWithEmailAndPassword: () => IH,
          signInWithEmailLink: () => UH,
          signInWithPhoneNumber: () => zK,
          signInWithPopup: () => cr,
          signInWithRedirect: () => ur,
          signOut: () => fK,
          unlink: () => YH,
          updateCurrentUser: () => oK,
          updateEmail: () => mH,
          updatePassword: () => LH,
          updatePhoneNumber: () => xr,
          updateProfile: () => eH,
          useDeviceLanguage: () => BK,
          verifyBeforeUpdateEmail: () => JH,
          verifyPasswordResetCode: () => gH
        });
        var Kx = Hx(42031),
          rx = Hx(42022);

        function vx(xx, Ex) {
          var Hx = {};
          for (var Kx in xx) Object.prototype.hasOwnProperty.call(xx, Kx) && Ex.indexOf(Kx) < 0 && (Hx[Kx] = xx[Kx]);
          if (null != xx && "function" === typeof Object.getOwnPropertySymbols) {
            var rx = 0;
            for (Kx = Object.getOwnPropertySymbols(xx); rx < Kx.length; rx++) Ex.indexOf(Kx[rx]) < 0 && Object.prototype.propertyIsEnumerable.call(xx, Kx[rx]) && (Hx[Kx[rx]] = xx[Kx[rx]])
          }
          return Hx
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var Bx = Hx(42040),
          ox = Hx(42027);
        const fx = {
            PHONE: "phone",
            TOTP: "totp"
          },
          cx = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          Tx = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          px = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          hx = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function Px() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const Zx = function() {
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
          jx = Px,
          Yx = new Kx.f("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          Sx = {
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
          dx = new Bx.g("@firebase/auth");

        function Gx(xx) {
          if (dx.logLevel <= Bx.d.ERROR) {
            for (var Ex = arguments.length, Hx = new Array(Ex > 1 ? Ex - 1 : 0), Kx = 1; Kx < Ex; Kx++) Hx[Kx - 1] = arguments[Kx];
            dx.error(`Auth (${rx.g}): ${xx}`, ...Hx)
          }
        }

        function ux(xx) {
          for (var Ex = arguments.length, Hx = new Array(Ex > 1 ? Ex - 1 : 0), Kx = 1; Kx < Ex; Kx++) Hx[Kx - 1] = arguments[Kx];
          throw Ax(xx, ...Hx)
        }

        function ax(xx) {
          for (var Ex = arguments.length, Hx = new Array(Ex > 1 ? Ex - 1 : 0), Kx = 1; Kx < Ex; Kx++) Hx[Kx - 1] = arguments[Kx];
          return Ax(xx, ...Hx)
        }

        function Rx(xx, Ex, Hx) {
          const rx = Object.assign(Object.assign({}, jx()), {
            [Ex]: Hx
          });
          return new Kx.f("auth", "Firebase", rx).create(Ex, {
            appName: xx.name
          })
        }

        function tx(xx, Ex, Hx) {
          if (!(Ex instanceof Hx)) throw Hx.name !== Ex.constructor.name && ux(xx, "argument-error"), Rx(xx, "argument-error", `Type of ${Ex.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function Ax(xx) {
          for (var Ex = arguments.length, Hx = new Array(Ex > 1 ? Ex - 1 : 0), Kx = 1; Kx < Ex; Kx++) Hx[Kx - 1] = arguments[Kx];
          if ("string" !== typeof xx) {
            const Ex = Hx[0],
              Kx = [...Hx.slice(1)];
            return Kx[0] && (Kx[0].appName = xx.name), xx._errorFactory.create(Ex, ...Kx)
          }
          return Yx.create(xx, ...Hx)
        }

        function bx(xx, Ex) {
          if (!xx) {
            for (var Hx = arguments.length, Kx = new Array(Hx > 2 ? Hx - 2 : 0), rx = 2; rx < Hx; rx++) Kx[rx - 2] = arguments[rx];
            throw Ax(Ex, ...Kx)
          }
        }

        function Qx(xx) {
          const Ex = "INTERNAL ASSERTION FAILED: " + xx;
          throw Gx(Ex), new Error(Ex)
        }

        function nx(xx, Ex) {
          xx || Qx(Ex)
        }

        function wx() {
          var xx;
          return "undefined" !== typeof self && (null === (xx = self.location) || void 0 === xx ? void 0 : xx.href) || ""
        }

        function Dx() {
          return "http:" === Fx() || "https:" === Fx()
        }

        function Fx() {
          var xx;
          return "undefined" !== typeof self && (null === (xx = self.location) || void 0 === xx ? void 0 : xx.protocol) || null
        }
        class Xx {
          constructor(xx, Ex) {
            this.shortDelay = xx, this.longDelay = Ex, nx(Ex > xx, "Short delay should be less than long delay!"), this.isMobile = (0, Kx.Y)() || (0, Kx.Z)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (Dx() || (0, Kx.O)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function qx(xx, Ex) {
          nx(xx.emulator, "Emulator should always be set here");
          const {
            url: Hx
          } = xx.emulator;
          return Ex ? `${Hx}${Ex.startsWith("/")?Ex.slice(1):Ex}` : Hx
        }
        class gx {
          static initialize(xx, Ex, Hx) {
            this.fetchImpl = xx, Ex && (this.headersImpl = Ex), Hx && (this.responseImpl = Hx)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void Qx("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void Qx("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void Qx("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const Vx = {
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
          Ix = new Xx(3e4, 6e4);

        function lx(xx, Ex) {
          return xx.tenantId && !Ex.tenantId ? Object.assign(Object.assign({}, Ex), {
            tenantId: xx.tenantId
          }) : Ex
        }
        async function yx(xx, Ex, Hx, rx) {
          return Ux(xx, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let vx = {},
              Bx = {};
            rx && ("GET" === Ex ? Bx = rx : vx = {
              body: JSON.stringify(rx)
            });
            const ox = (0, Kx.db)(Object.assign({
                key: xx.config.apiKey
              }, Bx)).slice(1),
              fx = await xx._getAdditionalHeaders();
            return fx["Content-Type"] = "application/json", xx.languageCode && (fx["X-Firebase-Locale"] = xx.languageCode), gx.fetch()(Mx(xx, xx.config.apiHost, Hx, ox), Object.assign({
              method: Ex,
              headers: fx,
              referrerPolicy: "no-referrer"
            }, vx))
          }))
        }
        async function Ux(xx, Ex, Hx) {
          xx._canInitEmulator = !1;
          const rx = Object.assign(Object.assign({}, Vx), Ex);
          try {
            const Ex = new Jx(xx),
              Kx = await Promise.race([Hx(), Ex.promise]);
            Ex.clearNetworkTimeout();
            const vx = await Kx.json();
            if ("needConfirmation" in vx) throw ex(xx, "account-exists-with-different-credential", vx);
            if (Kx.ok && !("errorMessage" in vx)) return vx;
            {
              const Ex = Kx.ok ? vx.errorMessage : vx.error.message,
                [Hx, Bx] = Ex.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === Hx) throw ex(xx, "credential-already-in-use", vx);
              if ("EMAIL_EXISTS" === Hx) throw ex(xx, "email-already-in-use", vx);
              if ("USER_DISABLED" === Hx) throw ex(xx, "user-disabled", vx);
              const ox = rx[Hx] || Hx.toLowerCase().replace(/[_\s]+/g, "-");
              if (Bx) throw Rx(xx, ox, Bx);
              ux(xx, ox)
            }
          } catch (vx) {
            if (vx instanceof Kx.j) throw vx;
            ux(xx, "network-request-failed", {
              message: String(vx)
            })
          }
        }
        async function kx(xx, Ex, Hx, Kx) {
          let rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const vx = await yx(xx, Ex, Hx, Kx, rx);
          return "mfaPendingCredential" in vx && ux(xx, "multi-factor-auth-required", {
            _serverResponse: vx
          }), vx
        }

        function Mx(xx, Ex, Hx, Kx) {
          const rx = `${Ex}${Hx}?${Kx}`;
          return xx.config.emulator ? qx(xx.config, rx) : `${xx.config.apiScheme}://${rx}`
        }
        class Jx {
          constructor(xx) {
            this.auth = xx, this.timer = null, this.promise = new Promise(((xx, Ex) => {
              this.timer = setTimeout((() => Ex(ax(this.auth, "network-request-failed"))), Ix.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function ex(xx, Ex, Hx) {
          const Kx = {
            appName: xx.name
          };
          Hx.email && (Kx.email = Hx.email), Hx.phoneNumber && (Kx.phoneNumber = Hx.phoneNumber);
          const rx = ax(xx, Ex, Kx);
          return rx.customData._tokenResponse = Hx, rx
        }

        function mx(xx) {
          if (xx) try {
            const Ex = new Date(Number(xx));
            if (!isNaN(Ex.getTime())) return Ex.toUTCString()
          } catch (Ex) {}
        }

        function Lx(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, Kx.J)(xx).getIdToken(Ex)
        }
        async function Ox(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const Hx = (0, Kx.J)(xx),
            rx = await Hx.getIdToken(Ex),
            vx = ix(rx);
          bx(vx && vx.exp && vx.auth_time && vx.iat, Hx.auth, "internal-error");
          const Bx = "object" === typeof vx.firebase ? vx.firebase : void 0,
            ox = null === Bx || void 0 === Bx ? void 0 : Bx.sign_in_provider;
          return {
            claims: vx,
            token: rx,
            authTime: mx(Wx(vx.auth_time)),
            issuedAtTime: mx(Wx(vx.iat)),
            expirationTime: mx(Wx(vx.exp)),
            signInProvider: ox || null,
            signInSecondFactor: (null === Bx || void 0 === Bx ? void 0 : Bx.sign_in_second_factor) || null
          }
        }

        function Wx(xx) {
          return 1e3 * Number(xx)
        }

        function ix(xx) {
          const [Ex, Hx, rx] = xx.split(".");
          if (void 0 === Ex || void 0 === Hx || void 0 === rx) return Gx("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const xx = (0, Kx.q)(Hx);
            return xx ? JSON.parse(xx) : (Gx("Failed to decode base64 JWT payload"), null)
          } catch (vx) {
            return Gx("Caught error parsing JWT payload as JSON", null === vx || void 0 === vx ? void 0 : vx.toString()), null
          }
        }
        async function zx(xx, Ex) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return Ex;
          try {
            return await Ex
          } catch (Hx) {
            throw Hx instanceof Kx.j && function(xx) {
              let {
                code: Ex
              } = xx;
              return "auth/user-disabled" === Ex || "auth/user-token-expired" === Ex
            }(Hx) && xx.auth.currentUser === xx && await xx.auth.signOut(), Hx
          }
        }
        class Nx {
          constructor(xx) {
            this.user = xx, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(xx) {
            var Ex;
            if (xx) {
              const xx = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), xx
            } {
              this.errorBackoff = 3e4;
              const xx = (null !== (Ex = this.user.stsTokenManager.expirationTime) && void 0 !== Ex ? Ex : 0) - Date.now() - 3e5;
              return Math.max(0, xx)
            }
          }
          schedule() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const Ex = this.getInterval(xx);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), Ex)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (xx) {
              return void("auth/network-request-failed" === (null === xx || void 0 === xx ? void 0 : xx.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class Cx {
          constructor(xx, Ex) {
            this.createdAt = xx, this.lastLoginAt = Ex, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = mx(this.lastLoginAt), this.creationTime = mx(this.createdAt)
          }
          _copy(xx) {
            this.createdAt = xx.createdAt, this.lastLoginAt = xx.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function sx(xx) {
          var Ex;
          const Hx = xx.auth,
            Kx = await xx.getIdToken(),
            rx = await zx(xx, async function(xx, Ex) {
              return yx(xx, "POST", "/v1/accounts:lookup", Ex)
            }(Hx, {
              idToken: Kx
            }));
          bx(null === rx || void 0 === rx ? void 0 : rx.users.length, Hx, "internal-error");
          const Bx = rx.users[0];
          xx._notifyReloadListener(Bx);
          const ox = (null === (Ex = Bx.providerUserInfo) || void 0 === Ex ? void 0 : Ex.length) ? Bx.providerUserInfo.map((xx => {
            var {
              providerId: Ex
            } = xx, Hx = vx(xx, ["providerId"]);
            return {
              providerId: Ex,
              uid: Hx.rawId || "",
              displayName: Hx.displayName || null,
              email: Hx.email || null,
              phoneNumber: Hx.phoneNumber || null,
              photoURL: Hx.photoUrl || null
            }
          })) : [];
          const fx = (cx = xx.providerData, Tx = ox, [...cx.filter((xx => !Tx.some((Ex => Ex.providerId === xx.providerId)))), ...Tx]);
          var cx, Tx;
          const px = xx.isAnonymous,
            hx = !(xx.email && Bx.passwordHash) && !(null === fx || void 0 === fx ? void 0 : fx.length),
            Px = !!px && hx,
            Zx = {
              uid: Bx.localId,
              displayName: Bx.displayName || null,
              photoURL: Bx.photoUrl || null,
              email: Bx.email || null,
              emailVerified: Bx.emailVerified || !1,
              phoneNumber: Bx.phoneNumber || null,
              tenantId: Bx.tenantId || null,
              providerData: fx,
              metadata: new Cx(Bx.createdAt, Bx.lastLoginAt),
              isAnonymous: Px
            };
          Object.assign(xx, Zx)
        }
        async function xE(xx) {
          const Ex = (0, Kx.J)(xx);
          await sx(Ex), await Ex.auth._persistUserIfCurrent(Ex), Ex.auth._notifyListenersIfCurrent(Ex)
        }
        class EE {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(xx) {
            bx(xx.idToken, "internal-error"), bx("undefined" !== typeof xx.idToken, "internal-error"), bx("undefined" !== typeof xx.refreshToken, "internal-error");
            const Ex = "expiresIn" in xx && "undefined" !== typeof xx.expiresIn ? Number(xx.expiresIn) : function(xx) {
              const Ex = ix(xx);
              return bx(Ex, "internal-error"), bx("undefined" !== typeof Ex.exp, "internal-error"), bx("undefined" !== typeof Ex.iat, "internal-error"), Number(Ex.exp) - Number(Ex.iat)
            }(xx.idToken);
            this.updateTokensAndExpiration(xx.idToken, xx.refreshToken, Ex)
          }
          async getToken(xx) {
            let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return bx(!this.accessToken || this.refreshToken, xx, "user-token-expired"), Ex || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(xx, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(xx, Ex) {
            const {
              accessToken: Hx,
              refreshToken: rx,
              expiresIn: vx
            } = await async function(xx, Ex) {
              const Hx = await Ux(xx, {}, (async () => {
                const Hx = (0, Kx.db)({
                    grant_type: "refresh_token",
                    refresh_token: Ex
                  }).slice(1),
                  {
                    tokenApiHost: rx,
                    apiKey: vx
                  } = xx.config,
                  Bx = Mx(xx, rx, "/v1/token", `key=${vx}`),
                  ox = await xx._getAdditionalHeaders();
                return ox["Content-Type"] = "application/x-www-form-urlencoded", gx.fetch()(Bx, {
                  method: "POST",
                  headers: ox,
                  body: Hx
                })
              }));
              return {
                accessToken: Hx.access_token,
                expiresIn: Hx.expires_in,
                refreshToken: Hx.refresh_token
              }
            }(xx, Ex);
            this.updateTokensAndExpiration(Hx, rx, Number(vx))
          }
          updateTokensAndExpiration(xx, Ex, Hx) {
            this.refreshToken = Ex || null, this.accessToken = xx || null, this.expirationTime = Date.now() + 1e3 * Hx
          }
          static fromJSON(xx, Ex) {
            const {
              refreshToken: Hx,
              accessToken: Kx,
              expirationTime: rx
            } = Ex, vx = new EE;
            return Hx && (bx("string" === typeof Hx, "internal-error", {
              appName: xx
            }), vx.refreshToken = Hx), Kx && (bx("string" === typeof Kx, "internal-error", {
              appName: xx
            }), vx.accessToken = Kx), rx && (bx("number" === typeof rx, "internal-error", {
              appName: xx
            }), vx.expirationTime = rx), vx
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(xx) {
            this.accessToken = xx.accessToken, this.refreshToken = xx.refreshToken, this.expirationTime = xx.expirationTime
          }
          _clone() {
            return Object.assign(new EE, this.toJSON())
          }
          _performRefresh() {
            return Qx("not implemented")
          }
        }

        function HE(xx, Ex) {
          bx("string" === typeof xx || "undefined" === typeof xx, "internal-error", {
            appName: Ex
          })
        }
        class KE {
          constructor(xx) {
            var {
              uid: Ex,
              auth: Hx,
              stsTokenManager: Kx
            } = xx, rx = vx(xx, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new Nx(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = Ex, this.auth = Hx, this.stsTokenManager = Kx, this.accessToken = Kx.accessToken, this.displayName = rx.displayName || null, this.email = rx.email || null, this.emailVerified = rx.emailVerified || !1, this.phoneNumber = rx.phoneNumber || null, this.photoURL = rx.photoURL || null, this.isAnonymous = rx.isAnonymous || !1, this.tenantId = rx.tenantId || null, this.providerData = rx.providerData ? [...rx.providerData] : [], this.metadata = new Cx(rx.createdAt || void 0, rx.lastLoginAt || void 0)
          }
          async getIdToken(xx) {
            const Ex = await zx(this, this.stsTokenManager.getToken(this.auth, xx));
            return bx(Ex, this.auth, "internal-error"), this.accessToken !== Ex && (this.accessToken = Ex, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), Ex
          }
          getIdTokenResult(xx) {
            return Ox(this, xx)
          }
          reload() {
            return xE(this)
          }
          _assign(xx) {
            this !== xx && (bx(this.uid === xx.uid, this.auth, "internal-error"), this.displayName = xx.displayName, this.photoURL = xx.photoURL, this.email = xx.email, this.emailVerified = xx.emailVerified, this.phoneNumber = xx.phoneNumber, this.isAnonymous = xx.isAnonymous, this.tenantId = xx.tenantId, this.providerData = xx.providerData.map((xx => Object.assign({}, xx))), this.metadata._copy(xx.metadata), this.stsTokenManager._assign(xx.stsTokenManager))
          }
          _clone(xx) {
            const Ex = new KE(Object.assign(Object.assign({}, this), {
              auth: xx,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return Ex.metadata._copy(this.metadata), Ex
          }
          _onReload(xx) {
            bx(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = xx, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(xx) {
            this.reloadListener ? this.reloadListener(xx) : this.reloadUserInfo = xx
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(xx) {
            let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              Hx = !1;
            xx.idToken && xx.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(xx), Hx = !0), Ex && await sx(this), await this.auth._persistUserIfCurrent(this), Hx && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const xx = await this.getIdToken();
            return await zx(this, async function(xx, Ex) {
              return yx(xx, "POST", "/v1/accounts:delete", Ex)
            }(this.auth, {
              idToken: xx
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
              providerData: this.providerData.map((xx => Object.assign({}, xx))),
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
          static _fromJSON(xx, Ex) {
            var Hx, Kx, rx, vx, Bx, ox, fx, cx;
            const Tx = null !== (Hx = Ex.displayName) && void 0 !== Hx ? Hx : void 0,
              px = null !== (Kx = Ex.email) && void 0 !== Kx ? Kx : void 0,
              hx = null !== (rx = Ex.phoneNumber) && void 0 !== rx ? rx : void 0,
              Px = null !== (vx = Ex.photoURL) && void 0 !== vx ? vx : void 0,
              Zx = null !== (Bx = Ex.tenantId) && void 0 !== Bx ? Bx : void 0,
              jx = null !== (ox = Ex._redirectEventId) && void 0 !== ox ? ox : void 0,
              Yx = null !== (fx = Ex.createdAt) && void 0 !== fx ? fx : void 0,
              Sx = null !== (cx = Ex.lastLoginAt) && void 0 !== cx ? cx : void 0,
              {
                uid: dx,
                emailVerified: Gx,
                isAnonymous: ux,
                providerData: ax,
                stsTokenManager: Rx
              } = Ex;
            bx(dx && Rx, xx, "internal-error");
            const tx = EE.fromJSON(this.name, Rx);
            bx("string" === typeof dx, xx, "internal-error"), HE(Tx, xx.name), HE(px, xx.name), bx("boolean" === typeof Gx, xx, "internal-error"), bx("boolean" === typeof ux, xx, "internal-error"), HE(hx, xx.name), HE(Px, xx.name), HE(Zx, xx.name), HE(jx, xx.name), HE(Yx, xx.name), HE(Sx, xx.name);
            const Ax = new KE({
              uid: dx,
              auth: xx,
              email: px,
              emailVerified: Gx,
              displayName: Tx,
              isAnonymous: ux,
              photoURL: Px,
              phoneNumber: hx,
              tenantId: Zx,
              stsTokenManager: tx,
              createdAt: Yx,
              lastLoginAt: Sx
            });
            return ax && Array.isArray(ax) && (Ax.providerData = ax.map((xx => Object.assign({}, xx)))), jx && (Ax._redirectEventId = jx), Ax
          }
          static async _fromIdTokenResponse(xx, Ex) {
            let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const Kx = new EE;
            Kx.updateFromServerResponse(Ex);
            const rx = new KE({
              uid: Ex.localId,
              auth: xx,
              stsTokenManager: Kx,
              isAnonymous: Hx
            });
            return await sx(rx), rx
          }
        }
        const rE = new Map;

        function vE(xx) {
          nx(xx instanceof Function, "Expected a class definition");
          let Ex = rE.get(xx);
          return Ex ? (nx(Ex instanceof xx, "Instance stored in cache mismatched with class"), Ex) : (Ex = new xx, rE.set(xx, Ex), Ex)
        }
        class BE {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(xx, Ex) {
            this.storage[xx] = Ex
          }
          async _get(xx) {
            const Ex = this.storage[xx];
            return void 0 === Ex ? null : Ex
          }
          async _remove(xx) {
            delete this.storage[xx]
          }
          _addListener(xx, Ex) {}
          _removeListener(xx, Ex) {}
        }
        BE.type = "NONE";
        const oE = BE;

        function fE(xx, Ex, Hx) {
          return `firebase:${xx}:${Ex}:${Hx}`
        }
        class cE {
          constructor(xx, Ex, Hx) {
            this.persistence = xx, this.auth = Ex, this.userKey = Hx;
            const {
              config: Kx,
              name: rx
            } = this.auth;
            this.fullUserKey = fE(this.userKey, Kx.apiKey, rx), this.fullPersistenceKey = fE("persistence", Kx.apiKey, rx), this.boundEventHandler = Ex._onStorageEvent.bind(Ex), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(xx) {
            return this.persistence._set(this.fullUserKey, xx.toJSON())
          }
          async getCurrentUser() {
            const xx = await this.persistence._get(this.fullUserKey);
            return xx ? KE._fromJSON(this.auth, xx) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(xx) {
            if (this.persistence === xx) return;
            const Ex = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = xx, Ex ? this.setCurrentUser(Ex) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(xx, Ex) {
            let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!Ex.length) return new cE(vE(oE), xx, Hx);
            const Kx = (await Promise.all(Ex.map((async xx => {
              if (await xx._isAvailable()) return xx
            })))).filter((xx => xx));
            let rx = Kx[0] || vE(oE);
            const vx = fE(Hx, xx.config.apiKey, xx.name);
            let Bx = null;
            for (const cx of Ex) try {
              const Ex = await cx._get(vx);
              if (Ex) {
                const Hx = KE._fromJSON(xx, Ex);
                cx !== rx && (Bx = Hx), rx = cx;
                break
              }
            } catch (fx) {}
            const ox = Kx.filter((xx => xx._shouldAllowMigration));
            return rx._shouldAllowMigration && ox.length ? (rx = ox[0], Bx && await rx._set(vx, Bx.toJSON()), await Promise.all(Ex.map((async xx => {
              if (xx !== rx) try {
                await xx._remove(vx)
              } catch (fx) {}
            }))), new cE(rx, xx, Hx)) : new cE(rx, xx, Hx)
          }
        }

        function TE(xx) {
          const Ex = xx.toLowerCase();
          if (Ex.includes("opera/") || Ex.includes("opr/") || Ex.includes("opios/")) return "Opera";
          if (ZE(Ex)) return "IEMobile";
          if (Ex.includes("msie") || Ex.includes("trident/")) return "IE";
          if (Ex.includes("edge/")) return "Edge";
          if (pE(Ex)) return "Firefox";
          if (Ex.includes("silk/")) return "Silk";
          if (YE(Ex)) return "Blackberry";
          if (SE(Ex)) return "Webos";
          if (hE(Ex)) return "Safari";
          if ((Ex.includes("chrome/") || PE(Ex)) && !Ex.includes("edge/")) return "Chrome";
          if (jE(Ex)) return "Android";
          {
            const Ex = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              Hx = xx.match(Ex);
            if (2 === (null === Hx || void 0 === Hx ? void 0 : Hx.length)) return Hx[1]
          }
          return "Other"
        }

        function pE() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Kx.L)();
          return /firefox\//i.test(xx)
        }

        function hE() {
          const xx = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Kx.L)()).toLowerCase();
          return xx.includes("safari/") && !xx.includes("chrome/") && !xx.includes("crios/") && !xx.includes("android")
        }

        function PE() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Kx.L)();
          return /crios\//i.test(xx)
        }

        function ZE() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Kx.L)();
          return /iemobile/i.test(xx)
        }

        function jE() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Kx.L)();
          return /android/i.test(xx)
        }

        function YE() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Kx.L)();
          return /blackberry/i.test(xx)
        }

        function SE() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Kx.L)();
          return /webos/i.test(xx)
        }

        function dE() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Kx.L)();
          return /iphone|ipad|ipod/i.test(xx) || /macintosh/i.test(xx) && /mobile/i.test(xx)
        }

        function GE() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Kx.L)();
          return dE(xx) || jE(xx) || SE(xx) || YE(xx) || /windows phone/i.test(xx) || ZE(xx)
        }

        function uE(xx) {
          let Ex, Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (xx) {
            case "Browser":
              Ex = TE((0, Kx.L)());
              break;
            case "Worker":
              Ex = `${TE((0,Kx.L)())}-${xx}`;
              break;
            default:
              Ex = xx
          }
          const vx = Hx.length ? Hx.join(",") : "FirebaseCore-web";
          return `${Ex}/JsCore/${rx.g}/${vx}`
        }
        async function aE(xx, Ex) {
          return yx(xx, "GET", "/v2/recaptchaConfig", lx(xx, Ex))
        }

        function RE(xx) {
          return void 0 !== xx && void 0 !== xx.getResponse
        }

        function tE(xx) {
          return void 0 !== xx && void 0 !== xx.enterprise
        }
        class AE {
          constructor(xx) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === xx.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = xx.recaptchaKey.split("/")[3], this.emailPasswordEnabled = xx.recaptchaEnforcementState.some((xx => "EMAIL_PASSWORD_PROVIDER" === xx.provider && "OFF" !== xx.enforcementState))
          }
        }

        function bE(xx) {
          return new Promise(((Ex, Hx) => {
            const Kx = document.createElement("script");
            Kx.setAttribute("src", xx), Kx.onload = Ex, Kx.onerror = xx => {
                const Ex = ax("internal-error");
                Ex.customData = xx, Hx(Ex)
              }, Kx.type = "text/javascript", Kx.charset = "UTF-8",
              function() {
                var xx, Ex;
                return null !== (Ex = null === (xx = document.getElementsByTagName("head")) || void 0 === xx ? void 0 : xx[0]) && void 0 !== Ex ? Ex : document
              }().appendChild(Kx)
          }))
        }

        function QE(xx) {
          return `__${xx}${Math.floor(1e6*Math.random())}`
        }
        class nE {
          constructor(xx) {
            this.type = "recaptcha-enterprise", this.auth = XE(xx)
          }
          async verify() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function Hx(Ex, Hx, Kx) {
              const rx = window.grecaptcha;
              tE(rx) ? rx.enterprise.ready((() => {
                rx.enterprise.execute(Ex, {
                  action: xx
                }).then((xx => {
                  Hx(xx)
                })).catch((() => {
                  Hx("NO_RECAPTCHA")
                }))
              })) : Kx(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((xx, Kx) => {
              (async function(xx) {
                if (!Ex) {
                  if (null == xx.tenantId && null != xx._agentRecaptchaConfig) return xx._agentRecaptchaConfig.siteKey;
                  if (null != xx.tenantId && void 0 !== xx._tenantRecaptchaConfigs[xx.tenantId]) return xx._tenantRecaptchaConfigs[xx.tenantId].siteKey
                }
                return new Promise((async (Ex, Hx) => {
                  aE(xx, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((Kx => {
                    if (void 0 !== Kx.recaptchaKey) {
                      const Hx = new AE(Kx);
                      return null == xx.tenantId ? xx._agentRecaptchaConfig = Hx : xx._tenantRecaptchaConfigs[xx.tenantId] = Hx, Ex(Hx.siteKey)
                    }
                    Hx(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((xx => {
                    Hx(xx)
                  }))
                }))
              })(this.auth).then((rx => {
                if (!Ex && tE(window.grecaptcha)) Hx(rx, xx, Kx);
                else {
                  if ("undefined" === typeof window) return void Kx(new Error("RecaptchaVerifier is only supported in browser"));
                  bE("https://www.google.com/recaptcha/enterprise.js?render=" + rx).then((() => {
                    Hx(rx, xx, Kx)
                  })).catch((xx => {
                    Kx(xx)
                  }))
                }
              })).catch((xx => {
                Kx(xx)
              }))
            }))
          }
        }
        async function wE(xx, Ex, Hx) {
          let Kx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const rx = new nE(xx);
          let vx;
          try {
            vx = await rx.verify(Hx)
          } catch (ox) {
            vx = await rx.verify(Hx, !0)
          }
          const Bx = Object.assign({}, Ex);
          return Kx ? Object.assign(Bx, {
            captchaResp: vx
          }) : Object.assign(Bx, {
            captchaResponse: vx
          }), Object.assign(Bx, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(Bx, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), Bx
        }
        class DE {
          constructor(xx) {
            this.auth = xx, this.queue = []
          }
          pushCallback(xx, Ex) {
            const Hx = Ex => new Promise(((Hx, Kx) => {
              try {
                Hx(xx(Ex))
              } catch (rx) {
                Kx(rx)
              }
            }));
            Hx.onAbort = Ex, this.queue.push(Hx);
            const Kx = this.queue.length - 1;
            return () => {
              this.queue[Kx] = () => Promise.resolve()
            }
          }
          async runMiddleware(xx) {
            if (this.auth.currentUser === xx) return;
            const Ex = [];
            try {
              for (const Hx of this.queue) await Hx(xx), Hx.onAbort && Ex.push(Hx.onAbort)
            } catch (Hx) {
              Ex.reverse();
              for (const xx of Ex) try {
                xx()
              } catch (Kx) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === Hx || void 0 === Hx ? void 0 : Hx.message
              })
            }
          }
        }
        class FE {
          constructor(xx, Ex, Hx, Kx) {
            this.app = xx, this.heartbeatServiceProvider = Ex, this.appCheckServiceProvider = Hx, this.config = Kx, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new qE(this), this.idTokenSubscription = new qE(this), this.beforeStateQueue = new DE(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = Yx, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = xx.name, this.clientVersion = Kx.sdkClientVersion
          }
          _initializeWithPersistence(xx, Ex) {
            return Ex && (this._popupRedirectResolver = vE(Ex)), this._initializationPromise = this.queue((async () => {
              var Hx, Kx;
              if (!this._deleted && (this.persistenceManager = await cE.create(this, xx), !this._deleted)) {
                if (null === (Hx = this._popupRedirectResolver) || void 0 === Hx ? void 0 : Hx._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (rx) {}
                await this.initializeCurrentUser(Ex), this.lastNotifiedUid = (null === (Kx = this.currentUser) || void 0 === Kx ? void 0 : Kx.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const xx = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || xx ? this.currentUser && xx && this.currentUser.uid === xx.uid ? (this._currentUser._assign(xx), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(xx, !0) : void 0
          }
          async initializeCurrentUser(xx) {
            var Ex;
            const Hx = await this.assertedPersistence.getCurrentUser();
            let Kx = Hx,
              rx = !1;
            if (xx && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const Hx = null === (Ex = this.redirectUser) || void 0 === Ex ? void 0 : Ex._redirectEventId,
                vx = null === Kx || void 0 === Kx ? void 0 : Kx._redirectEventId,
                Bx = await this.tryRedirectSignIn(xx);
              Hx && Hx !== vx || !(null === Bx || void 0 === Bx ? void 0 : Bx.user) || (Kx = Bx.user, rx = !0)
            }
            if (!Kx) return this.directlySetCurrentUser(null);
            if (!Kx._redirectEventId) {
              if (rx) try {
                await this.beforeStateQueue.runMiddleware(Kx)
              } catch (vx) {
                Kx = Hx, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(vx)))
              }
              return Kx ? this.reloadAndSetCurrentUserOrClear(Kx) : this.directlySetCurrentUser(null)
            }
            return bx(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === Kx._redirectEventId ? this.directlySetCurrentUser(Kx) : this.reloadAndSetCurrentUserOrClear(Kx)
          }
          async tryRedirectSignIn(xx) {
            let Ex = null;
            try {
              Ex = await this._popupRedirectResolver._completeRedirectFn(this, xx, !0)
            } catch (Hx) {
              await this._setRedirectUser(null)
            }
            return Ex
          }
          async reloadAndSetCurrentUserOrClear(xx) {
            try {
              await sx(xx)
            } catch (Ex) {
              if ("auth/network-request-failed" !== (null === Ex || void 0 === Ex ? void 0 : Ex.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(xx)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const xx = navigator;
              return xx.languages && xx.languages[0] || xx.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(xx) {
            const Ex = xx ? (0, Kx.J)(xx) : null;
            return Ex && bx(Ex.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(Ex && Ex._clone(this))
          }
          async _updateCurrentUser(xx) {
            let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return xx && bx(this.tenantId === xx.tenantId, this, "tenant-id-mismatch"), Ex || await this.beforeStateQueue.runMiddleware(xx), this.queue((async () => {
              await this.directlySetCurrentUser(xx), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(xx) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(vE(xx))
            }))
          }
          async initializeRecaptchaConfig() {
            const xx = await aE(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              Ex = new AE(xx);
            if (null == this.tenantId ? this._agentRecaptchaConfig = Ex : this._tenantRecaptchaConfigs[this.tenantId] = Ex, Ex.emailPasswordEnabled) {
              new nE(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(xx) {
            this._errorFactory = new Kx.f("auth", "Firebase", xx())
          }
          onAuthStateChanged(xx, Ex, Hx) {
            return this.registerStateListener(this.authStateSubscription, xx, Ex, Hx)
          }
          beforeAuthStateChanged(xx, Ex) {
            return this.beforeStateQueue.pushCallback(xx, Ex)
          }
          onIdTokenChanged(xx, Ex, Hx) {
            return this.registerStateListener(this.idTokenSubscription, xx, Ex, Hx)
          }
          toJSON() {
            var xx;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (xx = this._currentUser) || void 0 === xx ? void 0 : xx.toJSON()
            }
          }
          async _setRedirectUser(xx, Ex) {
            const Hx = await this.getOrInitRedirectPersistenceManager(Ex);
            return null === xx ? Hx.removeCurrentUser() : Hx.setCurrentUser(xx)
          }
          async getOrInitRedirectPersistenceManager(xx) {
            if (!this.redirectPersistenceManager) {
              const Ex = xx && vE(xx) || this._popupRedirectResolver;
              bx(Ex, this, "argument-error"), this.redirectPersistenceManager = await cE.create(this, [vE(Ex._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(xx) {
            var Ex, Hx;
            return this._isInitialized && await this.queue((async () => {})), (null === (Ex = this._currentUser) || void 0 === Ex ? void 0 : Ex._redirectEventId) === xx ? this._currentUser : (null === (Hx = this.redirectUser) || void 0 === Hx ? void 0 : Hx._redirectEventId) === xx ? this.redirectUser : null
          }
          async _persistUserIfCurrent(xx) {
            if (xx === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(xx)))
          }
          _notifyListenersIfCurrent(xx) {
            xx === this.currentUser && this.notifyAuthListeners()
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
            var xx, Ex;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const Hx = null !== (Ex = null === (xx = this.currentUser) || void 0 === xx ? void 0 : xx.uid) && void 0 !== Ex ? Ex : null;
            this.lastNotifiedUid !== Hx && (this.lastNotifiedUid = Hx, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(xx, Ex, Hx, Kx) {
            if (this._deleted) return () => {};
            const rx = "function" === typeof Ex ? Ex : Ex.next.bind(Ex),
              vx = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return bx(vx, this, "internal-error"), vx.then((() => rx(this.currentUser))), "function" === typeof Ex ? xx.addObserver(Ex, Hx, Kx) : xx.addObserver(Ex)
          }
          async directlySetCurrentUser(xx) {
            this.currentUser && this.currentUser !== xx && this._currentUser._stopProactiveRefresh(), xx && this.isProactiveRefreshEnabled && xx._startProactiveRefresh(), this.currentUser = xx, xx ? await this.assertedPersistence.setCurrentUser(xx) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(xx) {
            return this.operations = this.operations.then(xx, xx), this.operations
          }
          get assertedPersistence() {
            return bx(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(xx) {
            xx && !this.frameworks.includes(xx) && (this.frameworks.push(xx), this.frameworks.sort(), this.clientVersion = uE(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var xx;
            const Ex = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (Ex["X-Firebase-gmpid"] = this.app.options.appId);
            const Hx = await (null === (xx = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === xx ? void 0 : xx.getHeartbeatsHeader());
            Hx && (Ex["X-Firebase-Client"] = Hx);
            const Kx = await this._getAppCheckToken();
            return Kx && (Ex["X-Firebase-AppCheck"] = Kx), Ex
          }
          async _getAppCheckToken() {
            var xx;
            const Ex = await (null === (xx = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === xx ? void 0 : xx.getToken());
            return (null === Ex || void 0 === Ex ? void 0 : Ex.error) && function(xx) {
              if (dx.logLevel <= Bx.d.WARN) {
                for (var Ex = arguments.length, Hx = new Array(Ex > 1 ? Ex - 1 : 0), Kx = 1; Kx < Ex; Kx++) Hx[Kx - 1] = arguments[Kx];
                dx.warn(`Auth (${rx.g}): ${xx}`, ...Hx)
              }
            }(`Error while retrieving App Check token: ${Ex.error}`), null === Ex || void 0 === Ex ? void 0 : Ex.token
          }
        }

        function XE(xx) {
          return (0, Kx.J)(xx)
        }
        class qE {
          constructor(xx) {
            this.auth = xx, this.observer = null, this.addObserver = (0, Kx.w)((xx => this.observer = xx))
          }
          get next() {
            return bx(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function gE(xx, Ex) {
          const Hx = (0, rx.A)(xx, "auth");
          if (Hx.isInitialized()) {
            const xx = Hx.getImmediate(),
              rx = Hx.getOptions();
            if ((0, Kx.y)(rx, null !== Ex && void 0 !== Ex ? Ex : {})) return xx;
            ux(xx, "already-initialized")
          }
          return Hx.initialize({
            options: Ex
          })
        }

        function VE(xx, Ex, Hx) {
          const Kx = XE(xx);
          bx(Kx._canInitEmulator, Kx, "emulator-config-failed"), bx(/^https?:\/\//.test(Ex), Kx, "invalid-emulator-scheme");
          const rx = !!(null === Hx || void 0 === Hx ? void 0 : Hx.disableWarnings),
            vx = IE(Ex),
            {
              host: Bx,
              port: ox
            } = function(xx) {
              const Ex = IE(xx),
                Hx = /(\/\/)?([^?#/]+)/.exec(xx.substr(Ex.length));
              if (!Hx) return {
                host: "",
                port: null
              };
              const Kx = Hx[2].split("@").pop() || "",
                rx = /^(\[[^\]]+\])(:|$)/.exec(Kx);
              if (rx) {
                const xx = rx[1];
                return {
                  host: xx,
                  port: lE(Kx.substr(xx.length + 1))
                }
              } {
                const [xx, Ex] = Kx.split(":");
                return {
                  host: xx,
                  port: lE(Ex)
                }
              }
            }(Ex),
            fx = null === ox ? "" : `:${ox}`;
          Kx.config.emulator = {
            url: `${vx}//${Bx}${fx}/`
          }, Kx.settings.appVerificationDisabledForTesting = !0, Kx.emulatorConfig = Object.freeze({
            host: Bx,
            port: ox,
            protocol: vx.replace(":", ""),
            options: Object.freeze({
              disableWarnings: rx
            })
          }), rx || function() {
            function xx() {
              const xx = document.createElement("p"),
                Ex = xx.style;
              xx.innerText = "Running in emulator mode. Do not use with production credentials.", Ex.position = "fixed", Ex.width = "100%", Ex.backgroundColor = "#ffffff", Ex.border = ".1em solid #000000", Ex.color = "#b50000", Ex.bottom = "0px", Ex.left = "0px", Ex.margin = "0px", Ex.zIndex = "10000", Ex.textAlign = "center", xx.classList.add("firebase-emulator-warning"), document.body.appendChild(xx)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", xx) : xx())
          }()
        }

        function IE(xx) {
          const Ex = xx.indexOf(":");
          return Ex < 0 ? "" : xx.substr(0, Ex + 1)
        }

        function lE(xx) {
          if (!xx) return null;
          const Ex = Number(xx);
          return isNaN(Ex) ? null : Ex
        }
        class yE {
          constructor(xx, Ex) {
            this.providerId = xx, this.signInMethod = Ex
          }
          toJSON() {
            return Qx("not implemented")
          }
          _getIdTokenResponse(xx) {
            return Qx("not implemented")
          }
          _linkToIdToken(xx, Ex) {
            return Qx("not implemented")
          }
          _getReauthenticationResolver(xx) {
            return Qx("not implemented")
          }
        }
        async function UE(xx, Ex) {
          return yx(xx, "POST", "/v1/accounts:resetPassword", lx(xx, Ex))
        }
        async function kE(xx, Ex) {
          return yx(xx, "POST", "/v1/accounts:update", Ex)
        }
        async function ME(xx, Ex) {
          return kx(xx, "POST", "/v1/accounts:signInWithPassword", lx(xx, Ex))
        }
        async function JE(xx, Ex) {
          return yx(xx, "POST", "/v1/accounts:sendOobCode", lx(xx, Ex))
        }
        async function eE(xx, Ex) {
          return JE(xx, Ex)
        }
        async function mE(xx, Ex) {
          return JE(xx, Ex)
        }
        class LE extends yE {
          constructor(xx, Ex, Hx) {
            let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", Hx), this._email = xx, this._password = Ex, this._tenantId = Kx
          }
          static _fromEmailAndPassword(xx, Ex) {
            return new LE(xx, Ex, "password")
          }
          static _fromEmailAndCode(xx, Ex) {
            return new LE(xx, Ex, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(xx) {
            const Ex = "string" === typeof xx ? JSON.parse(xx) : xx;
            if ((null === Ex || void 0 === Ex ? void 0 : Ex.email) && (null === Ex || void 0 === Ex ? void 0 : Ex.password)) {
              if ("password" === Ex.signInMethod) return this._fromEmailAndPassword(Ex.email, Ex.password);
              if ("emailLink" === Ex.signInMethod) return this._fromEmailAndCode(Ex.email, Ex.password, Ex.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(xx) {
            var Ex;
            switch (this.signInMethod) {
              case "password":
                const Hx = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (Ex = xx._getRecaptchaConfig()) || void 0 === Ex ? void 0 : Ex.emailPasswordEnabled) {
                  const Ex = await wE(xx, Hx, "signInWithPassword");
                  return ME(xx, Ex)
                }
                return ME(xx, Hx).catch((async Ex => {
                  if ("auth/missing-recaptcha-token" === Ex.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const Ex = await wE(xx, Hx, "signInWithPassword");
                    return ME(xx, Ex)
                  }
                  return Promise.reject(Ex)
                }));
              case "emailLink":
                return async function(xx, Ex) {
                  return kx(xx, "POST", "/v1/accounts:signInWithEmailLink", lx(xx, Ex))
                }(xx, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                ux(xx, "internal-error")
            }
          }
          async _linkToIdToken(xx, Ex) {
            switch (this.signInMethod) {
              case "password":
                return kE(xx, {
                  idToken: Ex,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(xx, Ex) {
                  return kx(xx, "POST", "/v1/accounts:signInWithEmailLink", lx(xx, Ex))
                }(xx, {
                  idToken: Ex,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                ux(xx, "internal-error")
            }
          }
          _getReauthenticationResolver(xx) {
            return this._getIdTokenResponse(xx)
          }
        }
        async function OE(xx, Ex) {
          return kx(xx, "POST", "/v1/accounts:signInWithIdp", lx(xx, Ex))
        }
        class WE extends yE {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(xx) {
            const Ex = new WE(xx.providerId, xx.signInMethod);
            return xx.idToken || xx.accessToken ? (xx.idToken && (Ex.idToken = xx.idToken), xx.accessToken && (Ex.accessToken = xx.accessToken), xx.nonce && !xx.pendingToken && (Ex.nonce = xx.nonce), xx.pendingToken && (Ex.pendingToken = xx.pendingToken)) : xx.oauthToken && xx.oauthTokenSecret ? (Ex.accessToken = xx.oauthToken, Ex.secret = xx.oauthTokenSecret) : ux("argument-error"), Ex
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
          static fromJSON(xx) {
            const Ex = "string" === typeof xx ? JSON.parse(xx) : xx,
              {
                providerId: Hx,
                signInMethod: Kx
              } = Ex,
              rx = vx(Ex, ["providerId", "signInMethod"]);
            if (!Hx || !Kx) return null;
            const Bx = new WE(Hx, Kx);
            return Bx.idToken = rx.idToken || void 0, Bx.accessToken = rx.accessToken || void 0, Bx.secret = rx.secret, Bx.nonce = rx.nonce, Bx.pendingToken = rx.pendingToken || null, Bx
          }
          _getIdTokenResponse(xx) {
            return OE(xx, this.buildRequest())
          }
          _linkToIdToken(xx, Ex) {
            const Hx = this.buildRequest();
            return Hx.idToken = Ex, OE(xx, Hx)
          }
          _getReauthenticationResolver(xx) {
            const Ex = this.buildRequest();
            return Ex.autoCreate = !1, OE(xx, Ex)
          }
          buildRequest() {
            const xx = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) xx.pendingToken = this.pendingToken;
            else {
              const Ex = {};
              this.idToken && (Ex.id_token = this.idToken), this.accessToken && (Ex.access_token = this.accessToken), this.secret && (Ex.oauth_token_secret = this.secret), Ex.providerId = this.providerId, this.nonce && !this.pendingToken && (Ex.nonce = this.nonce), xx.postBody = (0, Kx.db)(Ex)
            }
            return xx
          }
        }
        const iE = {
          USER_NOT_FOUND: "user-not-found"
        };
        class zE extends yE {
          constructor(xx) {
            super("phone", "phone"), this.params = xx
          }
          static _fromVerification(xx, Ex) {
            return new zE({
              verificationId: xx,
              verificationCode: Ex
            })
          }
          static _fromTokenResponse(xx, Ex) {
            return new zE({
              phoneNumber: xx,
              temporaryProof: Ex
            })
          }
          _getIdTokenResponse(xx) {
            return async function(xx, Ex) {
              return kx(xx, "POST", "/v1/accounts:signInWithPhoneNumber", lx(xx, Ex))
            }(xx, this._makeVerificationRequest())
          }
          _linkToIdToken(xx, Ex) {
            return async function(xx, Ex) {
              const Hx = await kx(xx, "POST", "/v1/accounts:signInWithPhoneNumber", lx(xx, Ex));
              if (Hx.temporaryProof) throw ex(xx, "account-exists-with-different-credential", Hx);
              return Hx
            }(xx, Object.assign({
              idToken: Ex
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(xx) {
            return async function(xx, Ex) {
              return kx(xx, "POST", "/v1/accounts:signInWithPhoneNumber", lx(xx, Object.assign(Object.assign({}, Ex), {
                operation: "REAUTH"
              })), iE)
            }(xx, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: xx,
              phoneNumber: Ex,
              verificationId: Hx,
              verificationCode: Kx
            } = this.params;
            return xx && Ex ? {
              temporaryProof: xx,
              phoneNumber: Ex
            } : {
              sessionInfo: Hx,
              code: Kx
            }
          }
          toJSON() {
            const xx = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (xx.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (xx.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (xx.verificationCode = this.params.verificationCode), this.params.verificationId && (xx.verificationId = this.params.verificationId), xx
          }
          static fromJSON(xx) {
            "string" === typeof xx && (xx = JSON.parse(xx));
            const {
              verificationId: Ex,
              verificationCode: Hx,
              phoneNumber: Kx,
              temporaryProof: rx
            } = xx;
            return Hx || Ex || Kx || rx ? new zE({
              verificationId: Ex,
              verificationCode: Hx,
              phoneNumber: Kx,
              temporaryProof: rx
            }) : null
          }
        }
        class NE {
          constructor(xx) {
            var Ex, Hx, rx, vx, Bx, ox;
            const fx = (0, Kx.ab)((0, Kx.A)(xx)),
              cx = null !== (Ex = fx.apiKey) && void 0 !== Ex ? Ex : null,
              Tx = null !== (Hx = fx.oobCode) && void 0 !== Hx ? Hx : null,
              px = function(xx) {
                switch (xx) {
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
              }(null !== (rx = fx.mode) && void 0 !== rx ? rx : null);
            bx(cx && Tx && px, "argument-error"), this.apiKey = cx, this.operation = px, this.code = Tx, this.continueUrl = null !== (vx = fx.continueUrl) && void 0 !== vx ? vx : null, this.languageCode = null !== (Bx = fx.languageCode) && void 0 !== Bx ? Bx : null, this.tenantId = null !== (ox = fx.tenantId) && void 0 !== ox ? ox : null
          }
          static parseLink(xx) {
            const Ex = function(xx) {
              const Ex = (0, Kx.ab)((0, Kx.A)(xx)).link,
                Hx = Ex ? (0, Kx.ab)((0, Kx.A)(Ex)).deep_link_id : null,
                rx = (0, Kx.ab)((0, Kx.A)(xx)).deep_link_id;
              return (rx ? (0, Kx.ab)((0, Kx.A)(rx)).link : null) || rx || Hx || Ex || xx
            }(xx);
            try {
              return new NE(Ex)
            } catch (Hx) {
              return null
            }
          }
        }

        function CE(xx) {
          return NE.parseLink(xx)
        }
        class sE {
          constructor() {
            this.providerId = sE.PROVIDER_ID
          }
          static credential(xx, Ex) {
            return LE._fromEmailAndPassword(xx, Ex)
          }
          static credentialWithLink(xx, Ex) {
            const Hx = NE.parseLink(Ex);
            return bx(Hx, "argument-error"), LE._fromEmailAndCode(xx, Hx.code, Hx.tenantId)
          }
        }
        sE.PROVIDER_ID = "password", sE.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", sE.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class xH {
          constructor(xx) {
            this.providerId = xx, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(xx) {
            this.defaultLanguageCode = xx
          }
          setCustomParameters(xx) {
            return this.customParameters = xx, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class EH extends xH {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(xx) {
            return this.scopes.includes(xx) || this.scopes.push(xx), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class HH extends EH {
          static credentialFromJSON(xx) {
            const Ex = "string" === typeof xx ? JSON.parse(xx) : xx;
            return bx("providerId" in Ex && "signInMethod" in Ex, "argument-error"), WE._fromParams(Ex)
          }
          credential(xx) {
            return this._credential(Object.assign(Object.assign({}, xx), {
              nonce: xx.rawNonce
            }))
          }
          _credential(xx) {
            return bx(xx.idToken || xx.accessToken, "argument-error"), WE._fromParams(Object.assign(Object.assign({}, xx), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(xx) {
            return HH.oauthCredentialFromTaggedObject(xx)
          }
          static credentialFromError(xx) {
            return HH.oauthCredentialFromTaggedObject(xx.customData || {})
          }
          static oauthCredentialFromTaggedObject(xx) {
            let {
              _tokenResponse: Ex
            } = xx;
            if (!Ex) return null;
            const {
              oauthIdToken: Hx,
              oauthAccessToken: Kx,
              oauthTokenSecret: rx,
              pendingToken: vx,
              nonce: Bx,
              providerId: ox
            } = Ex;
            if (!Kx && !rx && !Hx && !vx) return null;
            if (!ox) return null;
            try {
              return new HH(ox)._credential({
                idToken: Hx,
                accessToken: Kx,
                nonce: Bx,
                pendingToken: vx
              })
            } catch (fx) {
              return null
            }
          }
        }
        class KH extends EH {
          constructor() {
            super("facebook.com")
          }
          static credential(xx) {
            return WE._fromParams({
              providerId: KH.PROVIDER_ID,
              signInMethod: KH.FACEBOOK_SIGN_IN_METHOD,
              accessToken: xx
            })
          }
          static credentialFromResult(xx) {
            return KH.credentialFromTaggedObject(xx)
          }
          static credentialFromError(xx) {
            return KH.credentialFromTaggedObject(xx.customData || {})
          }
          static credentialFromTaggedObject(xx) {
            let {
              _tokenResponse: Ex
            } = xx;
            if (!Ex || !("oauthAccessToken" in Ex)) return null;
            if (!Ex.oauthAccessToken) return null;
            try {
              return KH.credential(Ex.oauthAccessToken)
            } catch (Hx) {
              return null
            }
          }
        }
        KH.FACEBOOK_SIGN_IN_METHOD = "facebook.com", KH.PROVIDER_ID = "facebook.com";
        class rH extends EH {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(xx, Ex) {
            return WE._fromParams({
              providerId: rH.PROVIDER_ID,
              signInMethod: rH.GOOGLE_SIGN_IN_METHOD,
              idToken: xx,
              accessToken: Ex
            })
          }
          static credentialFromResult(xx) {
            return rH.credentialFromTaggedObject(xx)
          }
          static credentialFromError(xx) {
            return rH.credentialFromTaggedObject(xx.customData || {})
          }
          static credentialFromTaggedObject(xx) {
            let {
              _tokenResponse: Ex
            } = xx;
            if (!Ex) return null;
            const {
              oauthIdToken: Hx,
              oauthAccessToken: Kx
            } = Ex;
            if (!Hx && !Kx) return null;
            try {
              return rH.credential(Hx, Kx)
            } catch (rx) {
              return null
            }
          }
        }
        rH.GOOGLE_SIGN_IN_METHOD = "google.com", rH.PROVIDER_ID = "google.com";
        class vH extends EH {
          constructor() {
            super("github.com")
          }
          static credential(xx) {
            return WE._fromParams({
              providerId: vH.PROVIDER_ID,
              signInMethod: vH.GITHUB_SIGN_IN_METHOD,
              accessToken: xx
            })
          }
          static credentialFromResult(xx) {
            return vH.credentialFromTaggedObject(xx)
          }
          static credentialFromError(xx) {
            return vH.credentialFromTaggedObject(xx.customData || {})
          }
          static credentialFromTaggedObject(xx) {
            let {
              _tokenResponse: Ex
            } = xx;
            if (!Ex || !("oauthAccessToken" in Ex)) return null;
            if (!Ex.oauthAccessToken) return null;
            try {
              return vH.credential(Ex.oauthAccessToken)
            } catch (Hx) {
              return null
            }
          }
        }
        vH.GITHUB_SIGN_IN_METHOD = "github.com", vH.PROVIDER_ID = "github.com";
        class BH extends yE {
          constructor(xx, Ex) {
            super(xx, xx), this.pendingToken = Ex
          }
          _getIdTokenResponse(xx) {
            return OE(xx, this.buildRequest())
          }
          _linkToIdToken(xx, Ex) {
            const Hx = this.buildRequest();
            return Hx.idToken = Ex, OE(xx, Hx)
          }
          _getReauthenticationResolver(xx) {
            const Ex = this.buildRequest();
            return Ex.autoCreate = !1, OE(xx, Ex)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(xx) {
            const Ex = "string" === typeof xx ? JSON.parse(xx) : xx,
              {
                providerId: Hx,
                signInMethod: Kx,
                pendingToken: rx
              } = Ex;
            return Hx && Kx && rx && Hx === Kx ? new BH(Hx, rx) : null
          }
          static _create(xx, Ex) {
            return new BH(xx, Ex)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class oH extends xH {
          constructor(xx) {
            bx(xx.startsWith("saml."), "argument-error"), super(xx)
          }
          static credentialFromResult(xx) {
            return oH.samlCredentialFromTaggedObject(xx)
          }
          static credentialFromError(xx) {
            return oH.samlCredentialFromTaggedObject(xx.customData || {})
          }
          static credentialFromJSON(xx) {
            const Ex = BH.fromJSON(xx);
            return bx(Ex, "argument-error"), Ex
          }
          static samlCredentialFromTaggedObject(xx) {
            let {
              _tokenResponse: Ex
            } = xx;
            if (!Ex) return null;
            const {
              pendingToken: Hx,
              providerId: Kx
            } = Ex;
            if (!Hx || !Kx) return null;
            try {
              return BH._create(Kx, Hx)
            } catch (rx) {
              return null
            }
          }
        }
        class fH extends EH {
          constructor() {
            super("twitter.com")
          }
          static credential(xx, Ex) {
            return WE._fromParams({
              providerId: fH.PROVIDER_ID,
              signInMethod: fH.TWITTER_SIGN_IN_METHOD,
              oauthToken: xx,
              oauthTokenSecret: Ex
            })
          }
          static credentialFromResult(xx) {
            return fH.credentialFromTaggedObject(xx)
          }
          static credentialFromError(xx) {
            return fH.credentialFromTaggedObject(xx.customData || {})
          }
          static credentialFromTaggedObject(xx) {
            let {
              _tokenResponse: Ex
            } = xx;
            if (!Ex) return null;
            const {
              oauthAccessToken: Hx,
              oauthTokenSecret: Kx
            } = Ex;
            if (!Hx || !Kx) return null;
            try {
              return fH.credential(Hx, Kx)
            } catch (rx) {
              return null
            }
          }
        }
        async function cH(xx, Ex) {
          return kx(xx, "POST", "/v1/accounts:signUp", lx(xx, Ex))
        }
        fH.TWITTER_SIGN_IN_METHOD = "twitter.com", fH.PROVIDER_ID = "twitter.com";
        class TH {
          constructor(xx) {
            this.user = xx.user, this.providerId = xx.providerId, this._tokenResponse = xx._tokenResponse, this.operationType = xx.operationType
          }
          static async _fromIdTokenResponse(xx, Ex, Hx) {
            let Kx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const rx = await KE._fromIdTokenResponse(xx, Hx, Kx),
              vx = pH(Hx);
            return new TH({
              user: rx,
              providerId: vx,
              _tokenResponse: Hx,
              operationType: Ex
            })
          }
          static async _forOperation(xx, Ex, Hx) {
            await xx._updateTokensIfNecessary(Hx, !0);
            const Kx = pH(Hx);
            return new TH({
              user: xx,
              providerId: Kx,
              _tokenResponse: Hx,
              operationType: Ex
            })
          }
        }

        function pH(xx) {
          return xx.providerId ? xx.providerId : "phoneNumber" in xx ? "phone" : null
        }
        async function hH(xx) {
          var Ex;
          const Hx = XE(xx);
          if (await Hx._initializationPromise, null === (Ex = Hx.currentUser) || void 0 === Ex ? void 0 : Ex.isAnonymous) return new TH({
            user: Hx.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const Kx = await cH(Hx, {
              returnSecureToken: !0
            }),
            rx = await TH._fromIdTokenResponse(Hx, "signIn", Kx, !0);
          return await Hx._updateCurrentUser(rx.user), rx
        }
        class PH extends Kx.j {
          constructor(xx, Ex, Hx, Kx) {
            var rx;
            super(Ex.code, Ex.message), this.operationType = Hx, this.user = Kx, Object.setPrototypeOf(this, PH.prototype), this.customData = {
              appName: xx.name,
              tenantId: null !== (rx = xx.tenantId) && void 0 !== rx ? rx : void 0,
              _serverResponse: Ex.customData._serverResponse,
              operationType: Hx
            }
          }
          static _fromErrorAndOperation(xx, Ex, Hx, Kx) {
            return new PH(xx, Ex, Hx, Kx)
          }
        }

        function ZH(xx, Ex, Hx, Kx) {
          return ("reauthenticate" === Ex ? Hx._getReauthenticationResolver(xx) : Hx._getIdTokenResponse(xx)).catch((Hx => {
            if ("auth/multi-factor-auth-required" === Hx.code) throw PH._fromErrorAndOperation(xx, Hx, Ex, Kx);
            throw Hx
          }))
        }

        function jH(xx) {
          return new Set(xx.map((xx => {
            let {
              providerId: Ex
            } = xx;
            return Ex
          })).filter((xx => !!xx)))
        }
        async function YH(xx, Ex) {
          const Hx = (0, Kx.J)(xx);
          await dH(!0, Hx, Ex);
          const {
            providerUserInfo: rx
          } = await async function(xx, Ex) {
            return yx(xx, "POST", "/v1/accounts:update", Ex)
          }(Hx.auth, {
            idToken: await Hx.getIdToken(),
            deleteProvider: [Ex]
          }), vx = jH(rx || []);
          return Hx.providerData = Hx.providerData.filter((xx => vx.has(xx.providerId))), vx.has("phone") || (Hx.phoneNumber = null), await Hx.auth._persistUserIfCurrent(Hx), Hx
        }
        async function SH(xx, Ex) {
          let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const Kx = await zx(xx, Ex._linkToIdToken(xx.auth, await xx.getIdToken()), Hx);
          return TH._forOperation(xx, "link", Kx)
        }
        async function dH(xx, Ex, Hx) {
          await sx(Ex);
          const Kx = !1 === xx ? "provider-already-linked" : "no-such-provider";
          bx(jH(Ex.providerData).has(Hx) === xx, Ex.auth, Kx)
        }
        async function GH(xx, Ex) {
          let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: Kx
          } = xx, rx = "reauthenticate";
          try {
            const vx = await zx(xx, ZH(Kx, rx, Ex, xx), Hx);
            bx(vx.idToken, Kx, "internal-error");
            const Bx = ix(vx.idToken);
            bx(Bx, Kx, "internal-error");
            const {
              sub: ox
            } = Bx;
            return bx(xx.uid === ox, Kx, "user-mismatch"), TH._forOperation(xx, rx, vx)
          } catch (vx) {
            throw "auth/user-not-found" === (null === vx || void 0 === vx ? void 0 : vx.code) && ux(Kx, "user-mismatch"), vx
          }
        }
        async function uH(xx, Ex) {
          let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const Kx = "signIn",
            rx = await ZH(xx, Kx, Ex),
            vx = await TH._fromIdTokenResponse(xx, Kx, rx);
          return Hx || await xx._updateCurrentUser(vx.user), vx
        }
        async function aH(xx, Ex) {
          return uH(XE(xx), Ex)
        }
        async function RH(xx, Ex) {
          const Hx = (0, Kx.J)(xx);
          return await dH(!1, Hx, Ex.providerId), SH(Hx, Ex)
        }
        async function tH(xx, Ex) {
          return GH((0, Kx.J)(xx), Ex)
        }
        async function AH(xx, Ex) {
          const Hx = XE(xx),
            Kx = await async function(xx, Ex) {
              return kx(xx, "POST", "/v1/accounts:signInWithCustomToken", lx(xx, Ex))
            }(Hx, {
              token: Ex,
              returnSecureToken: !0
            }), rx = await TH._fromIdTokenResponse(Hx, "signIn", Kx);
          return await Hx._updateCurrentUser(rx.user), rx
        }
        class bH {
          constructor(xx, Ex) {
            this.factorId = xx, this.uid = Ex.mfaEnrollmentId, this.enrollmentTime = new Date(Ex.enrolledAt).toUTCString(), this.displayName = Ex.displayName
          }
          static _fromServerResponse(xx, Ex) {
            return "phoneInfo" in Ex ? QH._fromServerResponse(xx, Ex) : "totpInfo" in Ex ? nH._fromServerResponse(xx, Ex) : ux(xx, "internal-error")
          }
        }
        class QH extends bH {
          constructor(xx) {
            super("phone", xx), this.phoneNumber = xx.phoneInfo
          }
          static _fromServerResponse(xx, Ex) {
            return new QH(Ex)
          }
        }
        class nH extends bH {
          constructor(xx) {
            super("totp", xx)
          }
          static _fromServerResponse(xx, Ex) {
            return new nH(Ex)
          }
        }

        function wH(xx, Ex, Hx) {
          var Kx;
          bx((null === (Kx = Hx.url) || void 0 === Kx ? void 0 : Kx.length) > 0, xx, "invalid-continue-uri"), bx("undefined" === typeof Hx.dynamicLinkDomain || Hx.dynamicLinkDomain.length > 0, xx, "invalid-dynamic-link-domain"), Ex.continueUrl = Hx.url, Ex.dynamicLinkDomain = Hx.dynamicLinkDomain, Ex.canHandleCodeInApp = Hx.handleCodeInApp, Hx.iOS && (bx(Hx.iOS.bundleId.length > 0, xx, "missing-ios-bundle-id"), Ex.iOSBundleId = Hx.iOS.bundleId), Hx.android && (bx(Hx.android.packageName.length > 0, xx, "missing-android-pkg-name"), Ex.androidInstallApp = Hx.android.installApp, Ex.androidMinimumVersionCode = Hx.android.minimumVersion, Ex.androidPackageName = Hx.android.packageName)
        }
        async function DH(xx, Ex, Hx) {
          var Kx;
          const rx = XE(xx),
            vx = {
              requestType: "PASSWORD_RESET",
              email: Ex,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (Kx = rx._getRecaptchaConfig()) || void 0 === Kx ? void 0 : Kx.emailPasswordEnabled) {
            const xx = await wE(rx, vx, "getOobCode", !0);
            Hx && wH(rx, xx, Hx), await eE(rx, xx)
          } else Hx && wH(rx, vx, Hx), await eE(rx, vx).catch((async xx => {
            if ("auth/missing-recaptcha-token" !== xx.code) return Promise.reject(xx);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const xx = await wE(rx, vx, "getOobCode", !0);
              Hx && wH(rx, xx, Hx), await eE(rx, xx)
            }
          }))
        }
        async function FH(xx, Ex, Hx) {
          await UE((0, Kx.J)(xx), {
            oobCode: Ex,
            newPassword: Hx
          })
        }
        async function XH(xx, Ex) {
          await async function(xx, Ex) {
            return yx(xx, "POST", "/v1/accounts:update", lx(xx, Ex))
          }((0, Kx.J)(xx), {
            oobCode: Ex
          })
        }
        async function qH(xx, Ex) {
          const Hx = (0, Kx.J)(xx),
            rx = await UE(Hx, {
              oobCode: Ex
            }),
            vx = rx.requestType;
          switch (bx(vx, Hx, "internal-error"), vx) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              bx(rx.newEmail, Hx, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              bx(rx.mfaInfo, Hx, "internal-error");
            default:
              bx(rx.email, Hx, "internal-error")
          }
          let Bx = null;
          return rx.mfaInfo && (Bx = bH._fromServerResponse(XE(Hx), rx.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === rx.requestType ? rx.newEmail : rx.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === rx.requestType ? rx.email : rx.newEmail) || null,
              multiFactorInfo: Bx
            },
            operation: vx
          }
        }
        async function gH(xx, Ex) {
          const {
            data: Hx
          } = await qH((0, Kx.J)(xx), Ex);
          return Hx.email
        }
        async function VH(xx, Ex, Hx) {
          var Kx;
          const rx = XE(xx),
            vx = {
              returnSecureToken: !0,
              email: Ex,
              password: Hx,
              clientType: "CLIENT_TYPE_WEB"
            };
          let Bx;
          if (null === (Kx = rx._getRecaptchaConfig()) || void 0 === Kx ? void 0 : Kx.emailPasswordEnabled) {
            const xx = await wE(rx, vx, "signUpPassword");
            Bx = cH(rx, xx)
          } else Bx = cH(rx, vx).catch((async xx => {
            if ("auth/missing-recaptcha-token" === xx.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const xx = await wE(rx, vx, "signUpPassword");
              return cH(rx, xx)
            }
            return Promise.reject(xx)
          }));
          const ox = await Bx.catch((xx => Promise.reject(xx))),
            fx = await TH._fromIdTokenResponse(rx, "signIn", ox);
          return await rx._updateCurrentUser(fx.user), fx
        }

        function IH(xx, Ex, Hx) {
          return aH((0, Kx.J)(xx), sE.credential(Ex, Hx))
        }
        async function lH(xx, Ex, Hx) {
          var Kx;
          const rx = XE(xx),
            vx = {
              requestType: "EMAIL_SIGNIN",
              email: Ex,
              clientType: "CLIENT_TYPE_WEB"
            };

          function Bx(xx, Ex) {
            bx(Ex.handleCodeInApp, rx, "argument-error"), Ex && wH(rx, xx, Ex)
          }
          if (null === (Kx = rx._getRecaptchaConfig()) || void 0 === Kx ? void 0 : Kx.emailPasswordEnabled) {
            const xx = await wE(rx, vx, "getOobCode", !0);
            Bx(xx, Hx), await mE(rx, xx)
          } else Bx(vx, Hx), await mE(rx, vx).catch((async xx => {
            if ("auth/missing-recaptcha-token" !== xx.code) return Promise.reject(xx);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const xx = await wE(rx, vx, "getOobCode", !0);
              Bx(xx, Hx), await mE(rx, xx)
            }
          }))
        }

        function yH(xx, Ex) {
          const Hx = NE.parseLink(Ex);
          return "EMAIL_SIGNIN" === (null === Hx || void 0 === Hx ? void 0 : Hx.operation)
        }
        async function UH(xx, Ex, Hx) {
          const rx = (0, Kx.J)(xx),
            vx = sE.credentialWithLink(Ex, Hx || wx());
          return bx(vx._tenantId === (rx.tenantId || null), rx, "tenant-id-mismatch"), aH(rx, vx)
        }
        async function kH(xx, Ex) {
          const Hx = {
              identifier: Ex,
              continueUri: Dx() ? wx() : "http://localhost"
            },
            {
              signinMethods: rx
            } = await async function(xx, Ex) {
              return yx(xx, "POST", "/v1/accounts:createAuthUri", lx(xx, Ex))
            }((0, Kx.J)(xx), Hx);
          return rx || []
        }
        async function MH(xx, Ex) {
          const Hx = (0, Kx.J)(xx),
            rx = {
              requestType: "VERIFY_EMAIL",
              idToken: await xx.getIdToken()
            };
          Ex && wH(Hx.auth, rx, Ex);
          const {
            email: vx
          } = await async function(xx, Ex) {
            return JE(xx, Ex)
          }(Hx.auth, rx);
          vx !== xx.email && await xx.reload()
        }
        async function JH(xx, Ex, Hx) {
          const rx = (0, Kx.J)(xx),
            vx = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await xx.getIdToken(),
              newEmail: Ex
            };
          Hx && wH(rx.auth, vx, Hx);
          const {
            email: Bx
          } = await async function(xx, Ex) {
            return JE(xx, Ex)
          }(rx.auth, vx);
          Bx !== xx.email && await xx.reload()
        }
        async function eH(xx, Ex) {
          let {
            displayName: Hx,
            photoURL: rx
          } = Ex;
          if (void 0 === Hx && void 0 === rx) return;
          const vx = (0, Kx.J)(xx),
            Bx = {
              idToken: await vx.getIdToken(),
              displayName: Hx,
              photoUrl: rx,
              returnSecureToken: !0
            },
            ox = await zx(vx, async function(xx, Ex) {
              return yx(xx, "POST", "/v1/accounts:update", Ex)
            }(vx.auth, Bx));
          vx.displayName = ox.displayName || null, vx.photoURL = ox.photoUrl || null;
          const fx = vx.providerData.find((xx => {
            let {
              providerId: Ex
            } = xx;
            return "password" === Ex
          }));
          fx && (fx.displayName = vx.displayName, fx.photoURL = vx.photoURL), await vx._updateTokensIfNecessary(ox)
        }

        function mH(xx, Ex) {
          return OH((0, Kx.J)(xx), Ex, null)
        }

        function LH(xx, Ex) {
          return OH((0, Kx.J)(xx), null, Ex)
        }
        async function OH(xx, Ex, Hx) {
          const {
            auth: Kx
          } = xx, rx = {
            idToken: await xx.getIdToken(),
            returnSecureToken: !0
          };
          Ex && (rx.email = Ex), Hx && (rx.password = Hx);
          const vx = await zx(xx, kE(Kx, rx));
          await xx._updateTokensIfNecessary(vx, !0)
        }
        class WH {
          constructor(xx, Ex) {
            let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = xx, this.providerId = Ex, this.profile = Hx
          }
        }
        class iH extends WH {
          constructor(xx, Ex, Hx, Kx) {
            super(xx, Ex, Hx), this.username = Kx
          }
        }
        class zH extends WH {
          constructor(xx, Ex) {
            super(xx, "facebook.com", Ex)
          }
        }
        class NH extends iH {
          constructor(xx, Ex) {
            super(xx, "github.com", Ex, "string" === typeof(null === Ex || void 0 === Ex ? void 0 : Ex.login) ? null === Ex || void 0 === Ex ? void 0 : Ex.login : null)
          }
        }
        class CH extends WH {
          constructor(xx, Ex) {
            super(xx, "google.com", Ex)
          }
        }
        class sH extends iH {
          constructor(xx, Ex, Hx) {
            super(xx, "twitter.com", Ex, Hx)
          }
        }

        function xK(xx) {
          const {
            user: Ex,
            _tokenResponse: Hx
          } = xx;
          return Ex.isAnonymous && !Hx ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(xx) {
            var Ex, Hx;
            if (!xx) return null;
            const {
              providerId: Kx
            } = xx, rx = xx.rawUserInfo ? JSON.parse(xx.rawUserInfo) : {}, vx = xx.isNewUser || "identitytoolkit#SignupNewUserResponse" === xx.kind;
            if (!Kx && (null === xx || void 0 === xx ? void 0 : xx.idToken)) {
              const Kx = null === (Hx = null === (Ex = ix(xx.idToken)) || void 0 === Ex ? void 0 : Ex.firebase) || void 0 === Hx ? void 0 : Hx.sign_in_provider;
              if (Kx) return new WH(vx, "anonymous" !== Kx && "custom" !== Kx ? Kx : null)
            }
            if (!Kx) return null;
            switch (Kx) {
              case "facebook.com":
                return new zH(vx, rx);
              case "github.com":
                return new NH(vx, rx);
              case "google.com":
                return new CH(vx, rx);
              case "twitter.com":
                return new sH(vx, rx, xx.screenName || null);
              case "custom":
              case "anonymous":
                return new WH(vx, null);
              default:
                return new WH(vx, Kx, rx)
            }
          }(Hx)
        }

        function EK(xx, Ex) {
          return (0, Kx.J)(xx).setPersistence(Ex)
        }

        function HK(xx) {
          return XE(xx).initializeRecaptchaConfig()
        }

        function KK(xx, Ex, Hx, rx) {
          return (0, Kx.J)(xx).onIdTokenChanged(Ex, Hx, rx)
        }

        function rK(xx, Ex, Hx) {
          return (0, Kx.J)(xx).beforeAuthStateChanged(Ex, Hx)
        }

        function vK(xx, Ex, Hx, rx) {
          return (0, Kx.J)(xx).onAuthStateChanged(Ex, Hx, rx)
        }

        function BK(xx) {
          (0, Kx.J)(xx).useDeviceLanguage()
        }

        function oK(xx, Ex) {
          return (0, Kx.J)(xx).updateCurrentUser(Ex)
        }

        function fK(xx) {
          return (0, Kx.J)(xx).signOut()
        }
        async function cK(xx) {
          return (0, Kx.J)(xx).delete()
        }
        class TK {
          constructor(xx, Ex, Hx) {
            this.type = xx, this.credential = Ex, this.auth = Hx
          }
          static _fromIdtoken(xx, Ex) {
            return new TK("enroll", xx, Ex)
          }
          static _fromMfaPendingCredential(xx) {
            return new TK("signin", xx)
          }
          toJSON() {
            const xx = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [xx]: this.credential
              }
            }
          }
          static fromJSON(xx) {
            var Ex, Hx;
            if (null === xx || void 0 === xx ? void 0 : xx.multiFactorSession) {
              if (null === (Ex = xx.multiFactorSession) || void 0 === Ex ? void 0 : Ex.pendingCredential) return TK._fromMfaPendingCredential(xx.multiFactorSession.pendingCredential);
              if (null === (Hx = xx.multiFactorSession) || void 0 === Hx ? void 0 : Hx.idToken) return TK._fromIdtoken(xx.multiFactorSession.idToken)
            }
            return null
          }
        }
        class pK {
          constructor(xx, Ex, Hx) {
            this.session = xx, this.hints = Ex, this.signInResolver = Hx
          }
          static _fromError(xx, Ex) {
            const Hx = XE(xx),
              Kx = Ex.customData._serverResponse,
              rx = (Kx.mfaInfo || []).map((xx => bH._fromServerResponse(Hx, xx)));
            bx(Kx.mfaPendingCredential, Hx, "internal-error");
            const vx = TK._fromMfaPendingCredential(Kx.mfaPendingCredential);
            return new pK(vx, rx, (async xx => {
              const rx = await xx._process(Hx, vx);
              delete Kx.mfaInfo, delete Kx.mfaPendingCredential;
              const Bx = Object.assign(Object.assign({}, Kx), {
                idToken: rx.idToken,
                refreshToken: rx.refreshToken
              });
              switch (Ex.operationType) {
                case "signIn":
                  const xx = await TH._fromIdTokenResponse(Hx, Ex.operationType, Bx);
                  return await Hx._updateCurrentUser(xx.user), xx;
                case "reauthenticate":
                  return bx(Ex.user, Hx, "internal-error"), TH._forOperation(Ex.user, Ex.operationType, Bx);
                default:
                  ux(Hx, "internal-error")
              }
            }))
          }
          async resolveSignIn(xx) {
            const Ex = xx;
            return this.signInResolver(Ex)
          }
        }

        function hK(xx, Ex) {
          var Hx;
          const rx = (0, Kx.J)(xx),
            vx = Ex;
          return bx(Ex.customData.operationType, rx, "argument-error"), bx(null === (Hx = vx.customData._serverResponse) || void 0 === Hx ? void 0 : Hx.mfaPendingCredential, rx, "argument-error"), pK._fromError(rx, vx)
        }
        class PK {
          constructor(xx) {
            this.user = xx, this.enrolledFactors = [], xx._onReload((Ex => {
              Ex.mfaInfo && (this.enrolledFactors = Ex.mfaInfo.map((Ex => bH._fromServerResponse(xx.auth, Ex))))
            }))
          }
          static _fromUser(xx) {
            return new PK(xx)
          }
          async getSession() {
            return TK._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(xx, Ex) {
            const Hx = xx,
              Kx = await this.getSession(),
              rx = await zx(this.user, Hx._process(this.user.auth, Kx, Ex));
            return await this.user._updateTokensIfNecessary(rx), this.user.reload()
          }
          async unenroll(xx) {
            const Ex = "string" === typeof xx ? xx : xx.uid,
              Hx = await this.user.getIdToken();
            try {
              const xx = await zx(this.user, (Kx = this.user.auth, rx = {
                idToken: Hx,
                mfaEnrollmentId: Ex
              }, yx(Kx, "POST", "/v2/accounts/mfaEnrollment:withdraw", lx(Kx, rx))));
              this.enrolledFactors = this.enrolledFactors.filter((xx => {
                let {
                  uid: Hx
                } = xx;
                return Hx !== Ex
              })), await this.user._updateTokensIfNecessary(xx), await this.user.reload()
            } catch (vx) {
              throw vx
            }
            var Kx, rx
          }
        }
        const ZK = new WeakMap;

        function jK(xx) {
          const Ex = (0, Kx.J)(xx);
          return ZK.has(Ex) || ZK.set(Ex, PK._fromUser(Ex)), ZK.get(Ex)
        }
        const YK = "__sak";
        class SK {
          constructor(xx, Ex) {
            this.storageRetriever = xx, this.type = Ex
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(YK, "1"), this.storage.removeItem(YK), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (xx) {
              return Promise.resolve(!1)
            }
          }
          _set(xx, Ex) {
            return this.storage.setItem(xx, JSON.stringify(Ex)), Promise.resolve()
          }
          _get(xx) {
            const Ex = this.storage.getItem(xx);
            return Promise.resolve(Ex ? JSON.parse(Ex) : null)
          }
          _remove(xx) {
            return this.storage.removeItem(xx), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class dK extends SK {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (xx, Ex) => this.onStorageEvent(xx, Ex), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const xx = (0, Kx.L)();
              return hE(xx) || dE(xx)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (xx) {
                return !1
              }
            }(), this.fallbackToPolling = GE(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(xx) {
            for (const Ex of Object.keys(this.listeners)) {
              const Hx = this.storage.getItem(Ex),
                Kx = this.localCache[Ex];
              Hx !== Kx && xx(Ex, Kx, Hx)
            }
          }
          onStorageEvent(xx) {
            let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!xx.key) return void this.forAllChangedKeys(((xx, Ex, Hx) => {
              this.notifyListeners(xx, Hx)
            }));
            const Hx = xx.key;
            if (Ex ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const Kx = this.storage.getItem(Hx);
              if (xx.newValue !== Kx) null !== xx.newValue ? this.storage.setItem(Hx, xx.newValue) : this.storage.removeItem(Hx);
              else if (this.localCache[Hx] === xx.newValue && !Ex) return
            }
            const rx = () => {
                const xx = this.storage.getItem(Hx);
                (Ex || this.localCache[Hx] !== xx) && this.notifyListeners(Hx, xx)
              },
              vx = this.storage.getItem(Hx);
            (0, Kx.U)() && 10 === document.documentMode && vx !== xx.newValue && xx.newValue !== xx.oldValue ? setTimeout(rx, 10) : rx()
          }
          notifyListeners(xx, Ex) {
            this.localCache[xx] = Ex;
            const Hx = this.listeners[xx];
            if (Hx)
              for (const Kx of Array.from(Hx)) Kx(Ex ? JSON.parse(Ex) : Ex)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((xx, Ex, Hx) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: xx,
                  oldValue: Ex,
                  newValue: Hx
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
          _addListener(xx, Ex) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[xx] || (this.listeners[xx] = new Set, this.localCache[xx] = this.storage.getItem(xx)), this.listeners[xx].add(Ex)
          }
          _removeListener(xx, Ex) {
            this.listeners[xx] && (this.listeners[xx].delete(Ex), 0 === this.listeners[xx].size && delete this.listeners[xx]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(xx, Ex) {
            await super._set(xx, Ex), this.localCache[xx] = JSON.stringify(Ex)
          }
          async _get(xx) {
            const Ex = await super._get(xx);
            return this.localCache[xx] = JSON.stringify(Ex), Ex
          }
          async _remove(xx) {
            await super._remove(xx), delete this.localCache[xx]
          }
        }
        dK.type = "LOCAL";
        const GK = dK;
        class uK extends SK {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(xx, Ex) {}
          _removeListener(xx, Ex) {}
        }
        uK.type = "SESSION";
        const aK = uK;
        class RK {
          constructor(xx) {
            this.eventTarget = xx, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(xx) {
            const Ex = this.receivers.find((Ex => Ex.isListeningto(xx)));
            if (Ex) return Ex;
            const Hx = new RK(xx);
            return this.receivers.push(Hx), Hx
          }
          isListeningto(xx) {
            return this.eventTarget === xx
          }
          async handleEvent(xx) {
            const Ex = xx,
              {
                eventId: Hx,
                eventType: Kx,
                data: rx
              } = Ex.data,
              vx = this.handlersMap[Kx];
            if (!(null === vx || void 0 === vx ? void 0 : vx.size)) return;
            Ex.ports[0].postMessage({
              status: "ack",
              eventId: Hx,
              eventType: Kx
            });
            const Bx = Array.from(vx).map((async xx => xx(Ex.origin, rx))),
              ox = await
            function(xx) {
              return Promise.all(xx.map((async xx => {
                try {
                  return {
                    fulfilled: !0,
                    value: await xx
                  }
                } catch (Ex) {
                  return {
                    fulfilled: !1,
                    reason: Ex
                  }
                }
              })))
            }(Bx);
            Ex.ports[0].postMessage({
              status: "done",
              eventId: Hx,
              eventType: Kx,
              response: ox
            })
          }
          _subscribe(xx, Ex) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[xx] || (this.handlersMap[xx] = new Set), this.handlersMap[xx].add(Ex)
          }
          _unsubscribe(xx, Ex) {
            this.handlersMap[xx] && Ex && this.handlersMap[xx].delete(Ex), Ex && 0 !== this.handlersMap[xx].size || delete this.handlersMap[xx], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function tK() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            Hx = "";
          for (let Kx = 0; Kx < Ex; Kx++) Hx += Math.floor(10 * Math.random());
          return xx + Hx
        }
        RK.receivers = [];
        class AK {
          constructor(xx) {
            this.target = xx, this.handlers = new Set
          }
          removeMessageHandler(xx) {
            xx.messageChannel && (xx.messageChannel.port1.removeEventListener("message", xx.ph), xx.messageChannel.port1.close()), this.handlers.delete(xx)
          }
          async _send(xx, Ex) {
            let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const Kx = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!Kx) throw new Error("connection_unavailable");
            let rx, vx;
            return new Promise(((Bx, ox) => {
              const fx = tK("", 20);
              Kx.port1.start();
              const cx = setTimeout((() => {
                ox(new Error("unsupported_event"))
              }), Hx);
              vx = {
                messageChannel: Kx,
                ph(xx) {
                  const Ex = xx;
                  if (Ex.data.eventId === fx) switch (Ex.data.status) {
                    case "ack":
                      clearTimeout(cx), rx = setTimeout((() => {
                        ox(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(rx), Bx(Ex.data.response);
                      break;
                    default:
                      clearTimeout(cx), clearTimeout(rx), ox(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(vx), Kx.port1.addEventListener("message", vx.ph), this.target.postMessage({
                eventType: xx,
                eventId: fx,
                data: Ex
              }, [Kx.port2])
            })).finally((() => {
              vx && this.removeMessageHandler(vx)
            }))
          }
        }

        function bK() {
          return window
        }

        function QK() {
          return "undefined" !== typeof bK().WorkerGlobalScope && "function" === typeof bK().importScripts
        }
        const nK = "firebaseLocalStorageDb",
          wK = "firebaseLocalStorage",
          DK = "fbase_key";
        class FK {
          constructor(xx) {
            this.request = xx
          }
          toPromise() {
            return new Promise(((xx, Ex) => {
              this.request.addEventListener("success", (() => {
                xx(this.request.result)
              })), this.request.addEventListener("error", (() => {
                Ex(this.request.error)
              }))
            }))
          }
        }

        function XK(xx, Ex) {
          return xx.transaction([wK], Ex ? "readwrite" : "readonly").objectStore(wK)
        }

        function qK() {
          const xx = indexedDB.open(nK, 1);
          return new Promise(((Ex, Hx) => {
            xx.addEventListener("error", (() => {
              Hx(xx.error)
            })), xx.addEventListener("upgradeneeded", (() => {
              const Ex = xx.result;
              try {
                Ex.createObjectStore(wK, {
                  keyPath: DK
                })
              } catch (Kx) {
                Hx(Kx)
              }
            })), xx.addEventListener("success", (async () => {
              const Hx = xx.result;
              Hx.objectStoreNames.contains(wK) ? Ex(Hx) : (Hx.close(), await
                function() {
                  const xx = indexedDB.deleteDatabase(nK);
                  return new FK(xx).toPromise()
                }(), Ex(await qK()))
            }))
          }))
        }
        async function gK(xx, Ex, Hx) {
          const Kx = XK(xx, !0).put({
            [DK]: Ex,
            value: Hx
          });
          return new FK(Kx).toPromise()
        }

        function VK(xx, Ex) {
          const Hx = XK(xx, !0).delete(Ex);
          return new FK(Hx).toPromise()
        }
        class IK {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await qK()), this.db
          }
          async _withRetries(xx) {
            let Ex = 0;
            for (;;) try {
              const Ex = await this._openDb();
              return await xx(Ex)
            } catch (Hx) {
              if (Ex++ > 3) throw Hx;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return QK() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = RK._getInstance(QK() ? self : null), this.receiver._subscribe("keyChanged", (async (xx, Ex) => ({
              keyProcessed: (await this._poll()).includes(Ex.key)
            }))), this.receiver._subscribe("ping", (async (xx, Ex) => ["keyChanged"]))
          }
          async initializeSender() {
            var xx, Ex;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (xx) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new AK(this.activeServiceWorker);
            const Hx = await this.sender._send("ping", {}, 800);
            Hx && (null === (xx = Hx[0]) || void 0 === xx ? void 0 : xx.fulfilled) && (null === (Ex = Hx[0]) || void 0 === Ex ? void 0 : Ex.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(xx) {
            if (this.sender && this.activeServiceWorker && function() {
                var xx;
                return (null === (xx = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === xx ? void 0 : xx.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: xx
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (Ex) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const xx = await qK();
              return await gK(xx, YK, "1"), await VK(xx, YK), !0
            } catch (xx) {}
            return !1
          }
          async _withPendingWrite(xx) {
            this.pendingWrites++;
            try {
              await xx()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(xx, Ex) {
            return this._withPendingWrite((async () => (await this._withRetries((Hx => gK(Hx, xx, Ex))), this.localCache[xx] = Ex, this.notifyServiceWorker(xx))))
          }
          async _get(xx) {
            const Ex = await this._withRetries((Ex => async function(xx, Ex) {
              const Hx = XK(xx, !1).get(Ex),
                Kx = await new FK(Hx).toPromise();
              return void 0 === Kx ? null : Kx.value
            }(Ex, xx)));
            return this.localCache[xx] = Ex, Ex
          }
          async _remove(xx) {
            return this._withPendingWrite((async () => (await this._withRetries((Ex => VK(Ex, xx))), delete this.localCache[xx], this.notifyServiceWorker(xx))))
          }
          async _poll() {
            const xx = await this._withRetries((xx => {
              const Ex = XK(xx, !1).getAll();
              return new FK(Ex).toPromise()
            }));
            if (!xx) return [];
            if (0 !== this.pendingWrites) return [];
            const Ex = [],
              Hx = new Set;
            for (const {
                fbase_key: Kx,
                value: rx
              }
              of xx) Hx.add(Kx), JSON.stringify(this.localCache[Kx]) !== JSON.stringify(rx) && (this.notifyListeners(Kx, rx), Ex.push(Kx));
            for (const Kx of Object.keys(this.localCache)) this.localCache[Kx] && !Hx.has(Kx) && (this.notifyListeners(Kx, null), Ex.push(Kx));
            return Ex
          }
          notifyListeners(xx, Ex) {
            this.localCache[xx] = Ex;
            const Hx = this.listeners[xx];
            if (Hx)
              for (const Kx of Array.from(Hx)) Kx(Ex)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(xx, Ex) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[xx] || (this.listeners[xx] = new Set, this._get(xx)), this.listeners[xx].add(Ex)
          }
          _removeListener(xx, Ex) {
            this.listeners[xx] && (this.listeners[xx].delete(Ex), 0 === this.listeners[xx].size && delete this.listeners[xx]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        IK.type = "LOCAL";
        const lK = IK;
        const yK = 1e12;
        class UK {
          constructor(xx) {
            this.auth = xx, this.counter = yK, this._widgets = new Map
          }
          render(xx, Ex) {
            const Hx = this.counter;
            return this._widgets.set(Hx, new kK(xx, this.auth.name, Ex || {})), this.counter++, Hx
          }
          reset(xx) {
            var Ex;
            const Hx = xx || yK;
            null === (Ex = this._widgets.get(Hx)) || void 0 === Ex || Ex.delete(), this._widgets.delete(Hx)
          }
          getResponse(xx) {
            var Ex;
            const Hx = xx || yK;
            return (null === (Ex = this._widgets.get(Hx)) || void 0 === Ex ? void 0 : Ex.getResponse()) || ""
          }
          async execute(xx) {
            var Ex;
            const Hx = xx || yK;
            return null === (Ex = this._widgets.get(Hx)) || void 0 === Ex || Ex.execute(), ""
          }
        }
        class kK {
          constructor(xx, Ex, Hx) {
            this.params = Hx, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const Kx = "string" === typeof xx ? document.getElementById(xx) : xx;
            bx(Kx, "argument-error", {
              appName: Ex
            }), this.container = Kx, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(xx) {
                const Ex = [],
                  Hx = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let Kx = 0; Kx < xx; Kx++) Ex.push(Hx.charAt(Math.floor(Math.random() * Hx.length)));
                return Ex.join("")
              }(50);
              const {
                callback: xx,
                "expired-callback": Ex
              } = this.params;
              if (xx) try {
                xx(this.responseToken)
              } catch (Hx) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, Ex) try {
                  Ex()
                } catch (Hx) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const MK = QE("rcb"),
          JK = new Xx(3e4, 6e4);
        class eK {
          constructor() {
            var xx;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (xx = bK().grecaptcha) || void 0 === xx ? void 0 : xx.render)
          }
          load(xx) {
            let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return bx(function(xx) {
              return xx.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(xx)
            }(Ex), xx, "argument-error"), this.shouldResolveImmediately(Ex) && RE(bK().grecaptcha) ? Promise.resolve(bK().grecaptcha) : new Promise(((Hx, rx) => {
              const vx = bK().setTimeout((() => {
                rx(ax(xx, "network-request-failed"))
              }), JK.get());
              bK()[MK] = () => {
                bK().clearTimeout(vx), delete bK()[MK];
                const Kx = bK().grecaptcha;
                if (!Kx || !RE(Kx)) return void rx(ax(xx, "internal-error"));
                const Bx = Kx.render;
                Kx.render = (xx, Ex) => {
                  const Hx = Bx(xx, Ex);
                  return this.counter++, Hx
                }, this.hostLanguage = Ex, Hx(Kx)
              };
              bE(`https://www.google.com/recaptcha/api.js??${(0,Kx.db)({onload:MK,render:"explicit",hl:Ex})}`).catch((() => {
                clearTimeout(vx), rx(ax(xx, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(xx) {
            var Ex;
            return !!(null === (Ex = bK().grecaptcha) || void 0 === Ex ? void 0 : Ex.render) && (xx === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class mK {
          async load(xx) {
            return new UK(xx)
          }
          clearedOneInstance() {}
        }
        const LK = "recaptcha",
          OK = {
            theme: "light",
            type: "image"
          };
        class WK {
          constructor(xx) {
            let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, OK),
              Hx = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = Ex, this.type = LK, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = XE(Hx), this.isInvisible = "invisible" === this.parameters.size, bx("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const Kx = "string" === typeof xx ? document.getElementById(xx) : xx;
            bx(Kx, this.auth, "argument-error"), this.container = Kx, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new mK : new eK, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const xx = await this.render(),
              Ex = this.getAssertedRecaptcha(),
              Hx = Ex.getResponse(xx);
            return Hx || new Promise((Hx => {
              const Kx = xx => {
                xx && (this.tokenChangeListeners.delete(Kx), Hx(xx))
              };
              this.tokenChangeListeners.add(Kx), this.isInvisible && Ex.execute(xx)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (xx) {
              return Promise.reject(xx)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((xx => {
              throw this.renderPromise = null, xx
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((xx => {
              this.container.removeChild(xx)
            }))
          }
          validateStartingState() {
            bx(!this.parameters.sitekey, this.auth, "argument-error"), bx(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), bx("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(xx) {
            return Ex => {
              if (this.tokenChangeListeners.forEach((xx => xx(Ex))), "function" === typeof xx) xx(Ex);
              else if ("string" === typeof xx) {
                const Hx = bK()[xx];
                "function" === typeof Hx && Hx(Ex)
              }
            }
          }
          assertNotDestroyed() {
            bx(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let xx = this.container;
              if (!this.isInvisible) {
                const Ex = document.createElement("div");
                xx.appendChild(Ex), xx = Ex
              }
              this.widgetId = this.getAssertedRecaptcha().render(xx, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            bx(Dx() && !QK(), this.auth, "internal-error"), await
            function() {
              let xx = null;
              return new Promise((Ex => {
                "complete" !== document.readyState ? (xx = () => Ex(), window.addEventListener("load", xx)) : Ex()
              })).catch((Ex => {
                throw xx && window.removeEventListener("load", xx), Ex
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const xx = await async function(xx) {
              return (await yx(xx, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            bx(xx, this.auth, "internal-error"), this.parameters.sitekey = xx
          }
          getAssertedRecaptcha() {
            return bx(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class iK {
          constructor(xx, Ex) {
            this.verificationId = xx, this.onConfirmation = Ex
          }
          confirm(xx) {
            const Ex = zE._fromVerification(this.verificationId, xx);
            return this.onConfirmation(Ex)
          }
        }
        async function zK(xx, Ex, Hx) {
          const rx = XE(xx),
            vx = await sK(rx, Ex, (0, Kx.J)(Hx));
          return new iK(vx, (xx => aH(rx, xx)))
        }
        async function NK(xx, Ex, Hx) {
          const rx = (0, Kx.J)(xx);
          await dH(!1, rx, "phone");
          const vx = await sK(rx.auth, Ex, (0, Kx.J)(Hx));
          return new iK(vx, (xx => RH(rx, xx)))
        }
        async function CK(xx, Ex, Hx) {
          const rx = (0, Kx.J)(xx),
            vx = await sK(rx.auth, Ex, (0, Kx.J)(Hx));
          return new iK(vx, (xx => tH(rx, xx)))
        }
        async function sK(xx, Ex, Hx) {
          var Kx;
          const rx = await Hx.verify();
          try {
            let vx;
            if (bx("string" === typeof rx, xx, "argument-error"), bx(Hx.type === LK, xx, "argument-error"), vx = "string" === typeof Ex ? {
                phoneNumber: Ex
              } : Ex, "session" in vx) {
              const Ex = vx.session;
              if ("phoneNumber" in vx) {
                bx("enroll" === Ex.type, xx, "internal-error");
                const Hx = await
                function(xx, Ex) {
                  return yx(xx, "POST", "/v2/accounts/mfaEnrollment:start", lx(xx, Ex))
                }(xx, {
                  idToken: Ex.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: vx.phoneNumber,
                    recaptchaToken: rx
                  }
                });
                return Hx.phoneSessionInfo.sessionInfo
              } {
                bx("signin" === Ex.type, xx, "internal-error");
                const Hx = (null === (Kx = vx.multiFactorHint) || void 0 === Kx ? void 0 : Kx.uid) || vx.multiFactorUid;
                bx(Hx, xx, "missing-multi-factor-info");
                const Bx = await
                function(xx, Ex) {
                  return yx(xx, "POST", "/v2/accounts/mfaSignIn:start", lx(xx, Ex))
                }(xx, {
                  mfaPendingCredential: Ex.credential,
                  mfaEnrollmentId: Hx,
                  phoneSignInInfo: {
                    recaptchaToken: rx
                  }
                });
                return Bx.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: Ex
              } = await async function(xx, Ex) {
                return yx(xx, "POST", "/v1/accounts:sendVerificationCode", lx(xx, Ex))
              }(xx, {
                phoneNumber: vx.phoneNumber,
                recaptchaToken: rx
              });
              return Ex
            }
          } finally {
            Hx._reset()
          }
        }
        async function xr(xx, Ex) {
          await SH((0, Kx.J)(xx), Ex)
        }
        class Er {
          constructor(xx) {
            this.providerId = Er.PROVIDER_ID, this.auth = XE(xx)
          }
          verifyPhoneNumber(xx, Ex) {
            return sK(this.auth, xx, (0, Kx.J)(Ex))
          }
          static credential(xx, Ex) {
            return zE._fromVerification(xx, Ex)
          }
          static credentialFromResult(xx) {
            const Ex = xx;
            return Er.credentialFromTaggedObject(Ex)
          }
          static credentialFromError(xx) {
            return Er.credentialFromTaggedObject(xx.customData || {})
          }
          static credentialFromTaggedObject(xx) {
            let {
              _tokenResponse: Ex
            } = xx;
            if (!Ex) return null;
            const {
              phoneNumber: Hx,
              temporaryProof: Kx
            } = Ex;
            return Hx && Kx ? zE._fromTokenResponse(Hx, Kx) : null
          }
        }

        function Hr(xx, Ex) {
          return Ex ? vE(Ex) : (bx(xx._popupRedirectResolver, xx, "argument-error"), xx._popupRedirectResolver)
        }
        Er.PROVIDER_ID = "phone", Er.PHONE_SIGN_IN_METHOD = "phone";
        class Kr extends yE {
          constructor(xx) {
            super("custom", "custom"), this.params = xx
          }
          _getIdTokenResponse(xx) {
            return OE(xx, this._buildIdpRequest())
          }
          _linkToIdToken(xx, Ex) {
            return OE(xx, this._buildIdpRequest(Ex))
          }
          _getReauthenticationResolver(xx) {
            return OE(xx, this._buildIdpRequest())
          }
          _buildIdpRequest(xx) {
            const Ex = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return xx && (Ex.idToken = xx), Ex
          }
        }

        function rr(xx) {
          return uH(xx.auth, new Kr(xx), xx.bypassAuthState)
        }

        function vr(xx) {
          const {
            auth: Ex,
            user: Hx
          } = xx;
          return bx(Hx, Ex, "internal-error"), GH(Hx, new Kr(xx), xx.bypassAuthState)
        }
        async function Br(xx) {
          const {
            auth: Ex,
            user: Hx
          } = xx;
          return bx(Hx, Ex, "internal-error"), SH(Hx, new Kr(xx), xx.bypassAuthState)
        }
        class or {
          constructor(xx, Ex, Hx, Kx) {
            let rx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = xx, this.resolver = Hx, this.user = Kx, this.bypassAuthState = rx, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(Ex) ? Ex : [Ex]
          }
          execute() {
            return new Promise((async (xx, Ex) => {
              this.pendingPromise = {
                resolve: xx,
                reject: Ex
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (Hx) {
                this.reject(Hx)
              }
            }))
          }
          async onAuthEvent(xx) {
            const {
              urlResponse: Ex,
              sessionId: Hx,
              postBody: Kx,
              tenantId: rx,
              error: vx,
              type: Bx
            } = xx;
            if (vx) return void this.reject(vx);
            const ox = {
              auth: this.auth,
              requestUri: Ex,
              sessionId: Hx,
              tenantId: rx || void 0,
              postBody: Kx || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(Bx)(ox))
            } catch (fx) {
              this.reject(fx)
            }
          }
          onError(xx) {
            this.reject(xx)
          }
          getIdpTask(xx) {
            switch (xx) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return rr;
              case "linkViaPopup":
              case "linkViaRedirect":
                return Br;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return vr;
              default:
                ux(this.auth, "internal-error")
            }
          }
          resolve(xx) {
            nx(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(xx), this.unregisterAndCleanUp()
          }
          reject(xx) {
            nx(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(xx), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const fr = new Xx(2e3, 1e4);
        async function cr(xx, Ex, Hx) {
          const Kx = XE(xx);
          tx(xx, Ex, xH);
          const rx = Hr(Kx, Hx);
          return new hr(Kx, "signInViaPopup", Ex, rx).executeNotNull()
        }
        async function Tr(xx, Ex, Hx) {
          const rx = (0, Kx.J)(xx);
          tx(rx.auth, Ex, xH);
          const vx = Hr(rx.auth, Hx);
          return new hr(rx.auth, "reauthViaPopup", Ex, vx, rx).executeNotNull()
        }
        async function pr(xx, Ex, Hx) {
          const rx = (0, Kx.J)(xx);
          tx(rx.auth, Ex, xH);
          const vx = Hr(rx.auth, Hx);
          return new hr(rx.auth, "linkViaPopup", Ex, vx, rx).executeNotNull()
        }
        class hr extends or {
          constructor(xx, Ex, Hx, Kx, rx) {
            super(xx, Ex, Kx, rx), this.provider = Hx, this.authWindow = null, this.pollId = null, hr.currentPopupAction && hr.currentPopupAction.cancel(), hr.currentPopupAction = this
          }
          async executeNotNull() {
            const xx = await this.execute();
            return bx(xx, this.auth, "internal-error"), xx
          }
          async onExecution() {
            nx(1 === this.filter.length, "Popup operations only handle one event");
            const xx = tK();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], xx), this.authWindow.associatedEvent = xx, this.resolver._originValidation(this.auth).catch((xx => {
              this.reject(xx)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (xx => {
              xx || this.reject(ax(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var xx;
            return (null === (xx = this.authWindow) || void 0 === xx ? void 0 : xx.associatedEvent) || null
          }
          cancel() {
            this.reject(ax(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, hr.currentPopupAction = null
          }
          pollUserCancellation() {
            const xx = () => {
              var Ex, Hx;
              (null === (Hx = null === (Ex = this.authWindow) || void 0 === Ex ? void 0 : Ex.window) || void 0 === Hx ? void 0 : Hx.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(ax(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(xx, fr.get())
            };
            xx()
          }
        }
        hr.currentPopupAction = null;
        const Pr = "pendingRedirect",
          Zr = new Map;
        class jr extends or {
          constructor(xx, Ex) {
            super(xx, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], Ex, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let xx = Zr.get(this.auth._key());
            if (!xx) {
              try {
                const Ex = await async function(xx, Ex) {
                  const Hx = Gr(Ex),
                    Kx = dr(xx);
                  if (!await Kx._isAvailable()) return !1;
                  const rx = "true" === await Kx._get(Hx);
                  return await Kx._remove(Hx), rx
                }(this.resolver, this.auth) ? await super.execute() : null;
                xx = () => Promise.resolve(Ex)
              } catch (Ex) {
                xx = () => Promise.reject(Ex)
              }
              Zr.set(this.auth._key(), xx)
            }
            return this.bypassAuthState || Zr.set(this.auth._key(), (() => Promise.resolve(null))), xx()
          }
          async onAuthEvent(xx) {
            if ("signInViaRedirect" === xx.type) return super.onAuthEvent(xx);
            if ("unknown" !== xx.type) {
              if (xx.eventId) {
                const Ex = await this.auth._redirectUserForId(xx.eventId);
                if (Ex) return this.user = Ex, super.onAuthEvent(xx);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function Yr(xx, Ex) {
          return dr(xx)._set(Gr(Ex), "true")
        }

        function Sr(xx, Ex) {
          Zr.set(xx._key(), Ex)
        }

        function dr(xx) {
          return vE(xx._redirectPersistence)
        }

        function Gr(xx) {
          return fE(Pr, xx.config.apiKey, xx.name)
        }

        function ur(xx, Ex, Hx) {
          return async function(xx, Ex, Hx) {
            const Kx = XE(xx);
            tx(xx, Ex, xH), await Kx._initializationPromise;
            const rx = Hr(Kx, Hx);
            return await Yr(rx, Kx), rx._openRedirect(Kx, Ex, "signInViaRedirect")
          }(xx, Ex, Hx)
        }

        function ar(xx, Ex, Hx) {
          return async function(xx, Ex, Hx) {
            const rx = (0, Kx.J)(xx);
            tx(rx.auth, Ex, xH), await rx.auth._initializationPromise;
            const vx = Hr(rx.auth, Hx);
            await Yr(vx, rx.auth);
            const Bx = await br(rx);
            return vx._openRedirect(rx.auth, Ex, "reauthViaRedirect", Bx)
          }(xx, Ex, Hx)
        }

        function Rr(xx, Ex, Hx) {
          return async function(xx, Ex, Hx) {
            const rx = (0, Kx.J)(xx);
            tx(rx.auth, Ex, xH), await rx.auth._initializationPromise;
            const vx = Hr(rx.auth, Hx);
            await dH(!1, rx, Ex.providerId), await Yr(vx, rx.auth);
            const Bx = await br(rx);
            return vx._openRedirect(rx.auth, Ex, "linkViaRedirect", Bx)
          }(xx, Ex, Hx)
        }
        async function tr(xx, Ex) {
          return await XE(xx)._initializationPromise, Ar(xx, Ex, !1)
        }
        async function Ar(xx, Ex) {
          let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const Kx = XE(xx),
            rx = Hr(Kx, Ex),
            vx = new jr(Kx, rx, Hx),
            Bx = await vx.execute();
          return Bx && !Hx && (delete Bx.user._redirectEventId, await Kx._persistUserIfCurrent(Bx.user), await Kx._setRedirectUser(null, Ex)), Bx
        }
        async function br(xx) {
          const Ex = tK(`${xx.uid}:::`);
          return xx._redirectEventId = Ex, await xx.auth._setRedirectUser(xx), await xx.auth._persistUserIfCurrent(xx), Ex
        }
        class Qr {
          constructor(xx) {
            this.auth = xx, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(xx) {
            this.consumers.add(xx), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, xx) && (this.sendToConsumer(this.queuedRedirectEvent, xx), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(xx) {
            this.consumers.delete(xx)
          }
          onEvent(xx) {
            if (this.hasEventBeenHandled(xx)) return !1;
            let Ex = !1;
            return this.consumers.forEach((Hx => {
              this.isEventForConsumer(xx, Hx) && (Ex = !0, this.sendToConsumer(xx, Hx), this.saveEventToCache(xx))
            })), this.hasHandledPotentialRedirect || ! function(xx) {
              switch (xx.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return wr(xx);
                default:
                  return !1
              }
            }(xx) || (this.hasHandledPotentialRedirect = !0, Ex || (this.queuedRedirectEvent = xx, Ex = !0)), Ex
          }
          sendToConsumer(xx, Ex) {
            var Hx;
            if (xx.error && !wr(xx)) {
              const Kx = (null === (Hx = xx.error.code) || void 0 === Hx ? void 0 : Hx.split("auth/")[1]) || "internal-error";
              Ex.onError(ax(this.auth, Kx))
            } else Ex.onAuthEvent(xx)
          }
          isEventForConsumer(xx, Ex) {
            const Hx = null === Ex.eventId || !!xx.eventId && xx.eventId === Ex.eventId;
            return Ex.filter.includes(xx.type) && Hx
          }
          hasEventBeenHandled(xx) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(nr(xx))
          }
          saveEventToCache(xx) {
            this.cachedEventUids.add(nr(xx)), this.lastProcessedEventTime = Date.now()
          }
        }

        function nr(xx) {
          return [xx.type, xx.eventId, xx.sessionId, xx.tenantId].filter((xx => xx)).join("-")
        }

        function wr(xx) {
          let {
            type: Ex,
            error: Hx
          } = xx;
          return "unknown" === Ex && "auth/no-auth-event" === (null === Hx || void 0 === Hx ? void 0 : Hx.code)
        }
        const Dr = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          Fr = /^https?/;
        async function Xr(xx) {
          if (xx.config.emulator) return;
          const {
            authorizedDomains: Ex
          } = await async function(xx) {
            return yx(xx, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(xx);
          for (const Kx of Ex) try {
            if (qr(Kx)) return
          } catch (Hx) {}
          ux(xx, "unauthorized-domain")
        }

        function qr(xx) {
          const Ex = wx(),
            {
              protocol: Hx,
              hostname: Kx
            } = new URL(Ex);
          if (xx.startsWith("chrome-extension://")) {
            const rx = new URL(xx);
            return "" === rx.hostname && "" === Kx ? "chrome-extension:" === Hx && xx.replace("chrome-extension://", "") === Ex.replace("chrome-extension://", "") : "chrome-extension:" === Hx && rx.hostname === Kx
          }
          if (!Fr.test(Hx)) return !1;
          if (Dr.test(xx)) return Kx === xx;
          const rx = xx.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + rx + "|" + rx + ")$", "i").test(Kx)
        }
        const gr = new Xx(3e4, 6e4);

        function Vr() {
          const xx = bK().___jsl;
          if (null === xx || void 0 === xx ? void 0 : xx.H)
            for (const Ex of Object.keys(xx.H))
              if (xx.H[Ex].r = xx.H[Ex].r || [], xx.H[Ex].L = xx.H[Ex].L || [], xx.H[Ex].r = [...xx.H[Ex].L], xx.CP)
                for (let Hx = 0; Hx < xx.CP.length; Hx++) xx.CP[Hx] = null
        }
        let Ir = null;

        function lr(xx) {
          return Ir = Ir || function(xx) {
            return new Promise(((Ex, Hx) => {
              var Kx, rx, vx;

              function Bx() {
                Vr(), gapi.load("gapi.iframes", {
                  callback: () => {
                    Ex(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    Vr(), Hx(ax(xx, "network-request-failed"))
                  },
                  timeout: gr.get()
                })
              }
              if (null === (rx = null === (Kx = bK().gapi) || void 0 === Kx ? void 0 : Kx.iframes) || void 0 === rx ? void 0 : rx.Iframe) Ex(gapi.iframes.getContext());
              else {
                if (!(null === (vx = bK().gapi) || void 0 === vx ? void 0 : vx.load)) {
                  const Ex = QE("iframefcb");
                  return bK()[Ex] = () => {
                    gapi.load ? Bx() : Hx(ax(xx, "network-request-failed"))
                  }, bE(`https://apis.google.com/js/api.js?onload=${Ex}`).catch((xx => Hx(xx)))
                }
                Bx()
              }
            })).catch((xx => {
              throw Ir = null, xx
            }))
          }(xx), Ir
        }
        const yr = new Xx(5e3, 15e3),
          Ur = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          kr = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function Mr(xx) {
          const Ex = xx.config;
          bx(Ex.authDomain, xx, "auth-domain-config-required");
          const Hx = Ex.emulator ? qx(Ex, "emulator/auth/iframe") : `https://${xx.config.authDomain}/__/auth/iframe`,
            vx = {
              apiKey: Ex.apiKey,
              appName: xx.name,
              v: rx.g
            },
            Bx = kr.get(xx.config.apiHost);
          Bx && (vx.eid = Bx);
          const ox = xx._getFrameworks();
          return ox.length && (vx.fw = ox.join(",")), `${Hx}?${(0,Kx.db)(vx).slice(1)}`
        }
        const Jr = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class er {
          constructor(xx) {
            this.window = xx, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (xx) {}
          }
        }

        function mr(xx, Ex, Hx) {
          let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            vx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const Bx = Math.max((window.screen.availHeight - vx) / 2, 0).toString(),
            ox = Math.max((window.screen.availWidth - rx) / 2, 0).toString();
          let fx = "";
          const cx = Object.assign(Object.assign({}, Jr), {
              width: rx.toString(),
              height: vx.toString(),
              top: Bx,
              left: ox
            }),
            Tx = (0, Kx.L)().toLowerCase();
          Hx && (fx = PE(Tx) ? "_blank" : Hx), pE(Tx) && (Ex = Ex || "http://localhost", cx.scrollbars = "yes");
          const px = Object.entries(cx).reduce(((xx, Ex) => {
            let [Hx, Kx] = Ex;
            return `${xx}${Hx}=${Kx},`
          }), "");
          if (function() {
              var xx;
              return dE(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Kx.L)()) && !!(null === (xx = window.navigator) || void 0 === xx ? void 0 : xx.standalone)
            }(Tx) && "_self" !== fx) return function(xx, Ex) {
            const Hx = document.createElement("a");
            Hx.href = xx, Hx.target = Ex;
            const Kx = document.createEvent("MouseEvent");
            Kx.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), Hx.dispatchEvent(Kx)
          }(Ex || "", fx), new er(null);
          const hx = window.open(Ex || "", fx, px);
          bx(hx, xx, "popup-blocked");
          try {
            hx.focus()
          } catch (Px) {}
          return new er(hx)
        }
        const Lr = "__/auth/handler",
          Or = "emulator/auth/handler",
          Wr = encodeURIComponent("fac");
        async function ir(xx, Ex, Hx, vx, Bx, ox) {
            bx(xx.config.authDomain, xx, "auth-domain-config-required"), bx(xx.config.apiKey, xx, "invalid-api-key");
            const fx = {
              apiKey: xx.config.apiKey,
              appName: xx.name,
              authType: Hx,
              redirectUrl: vx,
              v: rx.g,
              eventId: Bx
            };
            if (Ex instanceof xH) {
              Ex.setDefaultLanguage(xx.languageCode), fx.providerId = Ex.providerId || "", (0, Kx.S)(Ex.getCustomParameters()) || (fx.customParameters = JSON.stringify(Ex.getCustomParameters()));
              for (const [xx, Ex] of Object.entries(ox || {})) fx[xx] = Ex
            }
            if (Ex instanceof EH) {
              const xx = Ex.getScopes().filter((xx => "" !== xx));
              xx.length > 0 && (fx.scopes = xx.join(","))
            }
            xx.tenantId && (fx.tid = xx.tenantId);
            const cx = fx;
            for (const Kx of Object.keys(cx)) void 0 === cx[Kx] && delete cx[Kx];
            const Tx = await xx._getAppCheckToken(),
              px = Tx ? `#${Wr}=${encodeURIComponent(Tx)}` : "";
            return `${function(xx){let{config:Ex}=xx;if(!Ex.emulator)return`
            https: //${Ex.authDomain}/${Lr}`;return qx(Ex,Or)}(xx)}?${(0,Kx.db)(cx).slice(1)}${px}`}const zr="webStorageSupport";const Nr=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=aK,this._completeRedirectFn=Ar,this._overrideRedirectResult=Sr}async _openPopup(xx,Ex,Hx,Kx){var rx;nx(null===(rx=this.eventManagers[xx._key()])||void 0===rx?void 0:rx.manager,"_initialize() not called before _openPopup()");return mr(xx,await ir(xx,Ex,Hx,wx(),Kx),tK())}async _openRedirect(xx,Ex,Hx,Kx){await this._originValidation(xx);return function(xx){bK().location.href=xx}(await ir(xx,Ex,Hx,wx(),Kx)),new Promise((()=>{}))}_initialize(xx){const Ex=xx._key();if(this.eventManagers[Ex]){const{manager:xx,promise:Hx}=this.eventManagers[Ex];return xx?Promise.resolve(xx):(nx(Hx,"If manager is not set, promise should be"),Hx)}const Hx=this.initAndGetManager(xx);return this.eventManagers[Ex]={promise:Hx},Hx.catch((()=>{delete this.eventManagers[Ex]})),Hx}async initAndGetManager(xx){const Ex=await async function(xx){const Ex=await lr(xx),Hx=bK().gapi;return bx(Hx,xx,"internal-error"),Ex.open({where:document.body,url:Mr(xx),messageHandlersFilter:Hx.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Ur,dontclear:!0},(Ex=>new Promise((async(Hx,Kx)=>{await Ex.restyle({setHideOnLeave:!1});const rx=ax(xx,"network-request-failed"),vx=bK().setTimeout((()=>{Kx(rx)}),yr.get());function Bx(){bK().clearTimeout(vx),Hx(Ex)}Ex.ping(Bx).then(Bx,(()=>{Kx(rx)}))}))))}(xx),Hx=new Qr(xx);return Ex.register("authEvent",(Ex=>{bx(null===Ex||void 0===Ex?void 0:Ex.authEvent,xx,"invalid-auth-event");return{status:Hx.onEvent(Ex.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[xx._key()]={manager:Hx},this.iframes[xx._key()]=Ex,Hx}_isIframeWebStorageSupported(xx,Ex){this.iframes[xx._key()].send(zr,{type:zr},(Hx=>{var Kx;const rx=null===(Kx=null===Hx||void 0===Hx?void 0:Hx[0])||void 0===Kx?void 0:Kx[zr];void 0!==rx&&Ex(!!rx),ux(xx,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(xx){const Ex=xx._key();return this.originValidationPromises[Ex]||(this.originValidationPromises[Ex]=Xr(xx)),this.originValidationPromises[Ex]}get _shouldInitProactively(){return GE()||hE()||dE()}};class Cr{constructor(xx){this.factorId=xx}_process(xx,Ex,Hx){switch(Ex.type){case"enroll":return this._finalizeEnroll(xx,Ex.credential,Hx);case"signin":return this._finalizeSignIn(xx,Ex.credential);default:return Qx("unexpected MultiFactorSessionType")}}}class sr extends Cr{constructor(xx){super("phone"),this.credential=xx}static _fromCredential(xx){return new sr(xx)}_finalizeEnroll(xx,Ex,Hx){return function(xx,Ex){return yx(xx,"POST","/v2/accounts/mfaEnrollment:finalize",lx(xx,Ex))}(xx,{idToken:Ex,displayName:Hx,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(xx,Ex){return function(xx,Ex){return yx(xx,"POST","/v2/accounts/mfaSignIn:finalize",lx(xx,Ex))}(xx,{mfaPendingCredential:Ex,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class xv{constructor(){}static assertion(xx){return sr._fromCredential(xx)}}xv.FACTOR_ID="phone";class Ev{static assertionForEnrollment(xx,Ex){return Hv._fromSecret(xx,Ex)}static assertionForSignIn(xx,Ex){return Hv._fromEnrollmentId(xx,Ex)}static async generateSecret(xx){const Ex=xx;bx("undefined"!==typeof Ex.auth,"internal-error");const Hx=await(Kx=Ex.auth,rx={idToken:Ex.credential,totpEnrollmentInfo:{}},yx(Kx,"POST","/v2/accounts/mfaEnrollment:start",lx(Kx,rx)));var Kx,rx;return Kv._fromStartTotpMfaEnrollmentResponse(Hx,Ex.auth)}}Ev.FACTOR_ID="totp";class Hv extends Cr{constructor(xx,Ex,Hx){super("totp"),this.otp=xx,this.enrollmentId=Ex,this.secret=Hx}static _fromSecret(xx,Ex){return new Hv(Ex,void 0,xx)}static _fromEnrollmentId(xx,Ex){return new Hv(Ex,xx)}async _finalizeEnroll(xx,Ex,Hx){return bx("undefined"!==typeof this.secret,xx,"argument-error"),function(xx,Ex){return yx(xx,"POST","/v2/accounts/mfaEnrollment:finalize",lx(xx,Ex))}(xx,{idToken:Ex,displayName:Hx,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(xx,Ex){bx(void 0!==this.enrollmentId&&void 0!==this.otp,xx,"argument-error");const Hx={verificationCode:this.otp};return function(xx,Ex){return yx(xx,"POST","/v2/accounts/mfaSignIn:finalize",lx(xx,Ex))}(xx,{mfaPendingCredential:Ex,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:Hx})}}class Kv{constructor(xx,Ex,Hx,Kx,rx,vx,Bx){this.sessionInfo=vx,this.auth=Bx,this.secretKey=xx,this.hashingAlgorithm=Ex,this.codeLength=Hx,this.codeIntervalSeconds=Kx,this.enrollmentCompletionDeadline=rx}static _fromStartTotpMfaEnrollmentResponse(xx,Ex){return new Kv(xx.totpSessionInfo.sharedSecretKey,xx.totpSessionInfo.hashingAlgorithm,xx.totpSessionInfo.verificationCodeLength,xx.totpSessionInfo.periodSec,new Date(xx.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),xx.totpSessionInfo.sessionInfo,Ex)}_makeTotpVerificationInfo(xx){return{sessionInfo:this.sessionInfo,verificationCode:xx}}generateQrCodeUrl(xx,Ex){var Hx;let Kx=!1;return(rv(xx)||rv(Ex))&&(Kx=!0),Kx&&(rv(xx)&&(xx=(null===(Hx=this.auth.currentUser)||void 0===Hx?void 0:Hx.email)||"unknownuser"),rv(Ex)&&(Ex=this.auth.name)),`otpauth://totp/${Ex}:${xx}?secret=${this.secretKey}&issuer=${Ex}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function rv(xx){return"undefined"===typeof xx||0===(null===xx||void 0===xx?void 0:xx.length)}var vv="@firebase/auth",Bv="0.23.2";class ov{constructor(xx){this.auth=xx,this.internalListeners=new Map}getUid(){var xx;return this.assertAuthConfigured(),(null===(xx=this.auth.currentUser)||void 0===xx?void 0:xx.uid)||null}async getToken(xx){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(xx)}}addAuthTokenListener(xx){if(this.assertAuthConfigured(),this.internalListeners.has(xx))return;const Ex=this.auth.onIdTokenChanged((Ex=>{xx((null===Ex||void 0===Ex?void 0:Ex.stsTokenManager.accessToken)||null)}));this.internalListeners.set(xx,Ex),this.updateProactiveRefresh()}removeAuthTokenListener(xx){this.assertAuthConfigured();const Ex=this.internalListeners.get(xx);Ex&&(this.internalListeners.delete(xx),Ex(),this.updateProactiveRefresh())}assertAuthConfigured(){bx(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const fv=(0,Kx.I)("authIdTokenMaxAge")||300;let cv=null;const Tv=xx=>async Ex=>{const Hx=Ex&&await Ex.getIdTokenResult(),Kx=Hx&&((new Date).getTime()-Date.parse(Hx.issuedAtTime))/1e3;if(Kx&&Kx>fv)return;const rx=null===Hx||void 0===Hx?void 0:Hx.token;cv!==rx&&(cv=rx,await fetch(xx,{method:rx?"POST":"DELETE",headers:rx?{Authorization:`Bearer ${rx}`}:{}}))};function pv(){let xx=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,rx.M)();const Ex=(0,rx.A)(xx,"auth");if(Ex.isInitialized())return Ex.getImmediate();const Hx=gE(xx,{popupRedirectResolver:Nr,persistence:[lK,GK,aK]}),vx=(0,Kx.I)("authTokenSyncURL");if(vx){const xx=Tv(vx);rK(Hx,xx,(()=>xx(Hx.currentUser))),KK(Hx,(Ex=>xx(Ex)))}const Bx=(0,Kx.G)("auth");return Bx&&VE(Hx,`http://${Bx}`),Hx}var hv;hv="Browser",(0,rx.D)(new ox.f("auth",((xx,Ex)=>{let{options:Hx}=Ex;const Kx=xx.getProvider("app").getImmediate(),rx=xx.getProvider("heartbeat"),vx=xx.getProvider("app-check-internal"),{apiKey:Bx,authDomain:ox}=Kx.options;bx(Bx&&!Bx.includes(":"),"invalid-api-key",{appName:Kx.name});const fx={apiKey:Bx,authDomain:ox,clientPlatform:hv,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:uE(hv)},cx=new FE(Kx,rx,vx,fx);return function(xx,Ex){const Hx=(null===Ex||void 0===Ex?void 0:Ex.persistence)||[],Kx=(Array.isArray(Hx)?Hx:[Hx]).map(vE);(null===Ex||void 0===Ex?void 0:Ex.errorMap)&&xx._updateErrorMap(Ex.errorMap),xx._initializeWithPersistence(Kx,null===Ex||void 0===Ex?void 0:Ex.popupRedirectResolver)}(cx,Hx),cx}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((xx,Ex,Hx)=>{xx.getProvider("auth-internal").initialize()}))),(0,rx.D)(new ox.f("auth-internal",(xx=>(xx=>new ov(xx))(XE(xx.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,rx.T)(vv,Bv,function(xx){switch(xx){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(hv)),(0,rx.T)(vv,Bv,"esm2017")}};Object.freeze(modules);for(const xx in modules)Object.freeze(modules[xx]);