/*! For license information please see 2goem.312.a2fd48f4.chunk.js.LICENSE.txt */
export const id = 312;
export const ids = [312];
export const modules = {
    43278: (xx, Hx, Ox) => {
        Ox.r(Hx), Ox.d(Hx, {
          ActionCodeOperation: () => ix,
          ActionCodeURL: () => kH,
          AuthCredential: () => pH,
          AuthErrorCodes: () => Ax,
          EmailAuthCredential: () => wH,
          EmailAuthProvider: () => vH,
          FacebookAuthProvider: () => rO,
          FactorId: () => tx,
          GithubAuthProvider: () => hO,
          GoogleAuthProvider: () => KO,
          OAuthCredential: () => ZH,
          OAuthProvider: () => OO,
          OperationType: () => ox,
          PhoneAuthCredential: () => CH,
          PhoneAuthProvider: () => HK,
          PhoneMultiFactorGenerator: () => xh,
          ProviderId: () => Sx,
          RecaptchaVerifier: () => Zr,
          SAMLAuthProvider: () => JO,
          SignInMethod: () => Dx,
          TotpMultiFactorGenerator: () => Hh,
          TotpSecret: () => rh,
          TwitterAuthProvider: () => tO,
          applyActionCode: () => QO,
          beforeAuthStateChanged: () => Kr,
          browserLocalPersistence: () => Tr,
          browserPopupRedirectResolver: () => kK,
          browserSessionPersistence: () => Pr,
          checkActionCode: () => mO,
          confirmPasswordReset: () => MO,
          connectAuthEmulator: () => nH,
          createUserWithEmailAndPassword: () => nO,
          debugErrorMap: () => Ix,
          deleteUser: () => Sr,
          fetchSignInMethodsForEmail: () => RO,
          getAdditionalUserInfo: () => xr,
          getAuth: () => oh,
          getIdToken: () => wx,
          getIdTokenResult: () => Bx,
          getMultiFactorResolver: () => ir,
          getRedirectResult: () => WK,
          inMemoryPersistence: () => JH,
          indexedDBLocalPersistence: () => er,
          initializeAuth: () => sH,
          initializeRecaptchaConfig: () => Or,
          isSignInWithEmailLink: () => pO,
          linkWithCredential: () => zO,
          linkWithPhoneNumber: () => kr,
          linkWithPopup: () => oK,
          linkWithRedirect: () => zK,
          multiFactor: () => jr,
          onAuthStateChanged: () => hr,
          onIdTokenChanged: () => rr,
          parseActionCodeURL: () => yH,
          prodErrorMap: () => jx,
          reauthenticateWithCredential: () => WO,
          reauthenticateWithPhoneNumber: () => yr,
          reauthenticateWithPopup: () => DK,
          reauthenticateWithRedirect: () => PK,
          reload: () => xH,
          sendEmailVerification: () => UO,
          sendPasswordResetEmail: () => bO,
          sendSignInLinkToEmail: () => eO,
          setPersistence: () => Hr,
          signInAnonymously: () => iO,
          signInWithCredential: () => PO,
          signInWithCustomToken: () => YO,
          signInWithEmailAndPassword: () => lO,
          signInWithEmailLink: () => EO,
          signInWithPhoneNumber: () => Cr,
          signInWithPopup: () => SK,
          signInWithRedirect: () => aK,
          signOut: () => tr,
          unlink: () => NO,
          updateCurrentUser: () => Jr,
          updateEmail: () => VO,
          updatePassword: () => wO,
          updatePhoneNumber: () => xK,
          updateProfile: () => LO,
          useDeviceLanguage: () => cr,
          verifyBeforeUpdateEmail: () => qO,
          verifyPasswordResetCode: () => sO
        });
        var rx = Ox(43268),
          Kx = Ox(43260);

        function hx(xx, Hx) {
          var Ox = {};
          for (var rx in xx) Object.prototype.hasOwnProperty.call(xx, rx) && Hx.indexOf(rx) < 0 && (Ox[rx] = xx[rx]);
          if (null != xx && "function" === typeof Object.getOwnPropertySymbols) {
            var Kx = 0;
            for (rx = Object.getOwnPropertySymbols(xx); Kx < rx.length; Kx++) Hx.indexOf(rx[Kx]) < 0 && Object.prototype.propertyIsEnumerable.call(xx, rx[Kx]) && (Ox[rx[Kx]] = xx[rx[Kx]])
          }
          return Ox
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var cx = Ox(43273),
          Jx = Ox(43265);
        const tx = {
            PHONE: "phone",
            TOTP: "totp"
          },
          Sx = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          Dx = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          ox = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          ix = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function Xx() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const Ix = function() {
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
          jx = Xx,
          Nx = new rx.f("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          Ax = {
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
          fx = new cx.d("@firebase/auth");

        function Tx(xx) {
          if (fx.logLevel <= cx.b.ERROR) {
            for (var Hx = arguments.length, Ox = new Array(Hx > 1 ? Hx - 1 : 0), rx = 1; rx < Hx; rx++) Ox[rx - 1] = arguments[rx];
            fx.error(`Auth (${Kx.g}): ${xx}`, ...Ox)
          }
        }

        function ax(xx) {
          for (var Hx = arguments.length, Ox = new Array(Hx > 1 ? Hx - 1 : 0), rx = 1; rx < Hx; rx++) Ox[rx - 1] = arguments[rx];
          throw Yx(xx, ...Ox)
        }

        function Px(xx) {
          for (var Hx = arguments.length, Ox = new Array(Hx > 1 ? Hx - 1 : 0), rx = 1; rx < Hx; rx++) Ox[rx - 1] = arguments[rx];
          return Yx(xx, ...Ox)
        }

        function zx(xx, Hx, Ox) {
          const Kx = Object.assign(Object.assign({}, jx()), {
            [Hx]: Ox
          });
          return new rx.f("auth", "Firebase", Kx).create(Hx, {
            appName: xx.name
          })
        }

        function Wx(xx, Hx, Ox) {
          if (!(Hx instanceof Ox)) throw Ox.name !== Hx.constructor.name && ax(xx, "argument-error"), zx(xx, "argument-error", `Type of ${Hx.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function Yx(xx) {
          for (var Hx = arguments.length, Ox = new Array(Hx > 1 ? Hx - 1 : 0), rx = 1; rx < Hx; rx++) Ox[rx - 1] = arguments[rx];
          if ("string" !== typeof xx) {
            const Hx = Ox[0],
              rx = [...Ox.slice(1)];
            return rx[0] && (rx[0].appName = xx.name), xx._errorFactory.create(Hx, ...rx)
          }
          return Nx.create(xx, ...Ox)
        }

        function Fx(xx, Hx) {
          if (!xx) {
            for (var Ox = arguments.length, rx = new Array(Ox > 2 ? Ox - 2 : 0), Kx = 2; Kx < Ox; Kx++) rx[Kx - 2] = arguments[Kx];
            throw Yx(Hx, ...rx)
          }
        }

        function ux(xx) {
          const Hx = "INTERNAL ASSERTION FAILED: " + xx;
          throw Tx(Hx), new Error(Hx)
        }

        function dx(xx, Hx) {
          xx || ux(Hx)
        }

        function Gx() {
          var xx;
          return "undefined" !== typeof self && (null === (xx = self.location) || void 0 === xx ? void 0 : xx.href) || ""
        }

        function bx() {
          return "http:" === Mx() || "https:" === Mx()
        }

        function Mx() {
          var xx;
          return "undefined" !== typeof self && (null === (xx = self.location) || void 0 === xx ? void 0 : xx.protocol) || null
        }
        class Qx {
          constructor(xx, Hx) {
            this.shortDelay = xx, this.longDelay = Hx, dx(Hx > xx, "Short delay should be less than long delay!"), this.isMobile = (0, rx.U)() || (0, rx.W)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (bx() || (0, rx.M)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function mx(xx, Hx) {
          dx(xx.emulator, "Emulator should always be set here");
          const {
            url: Ox
          } = xx.emulator;
          return Hx ? `${Ox}${Hx.startsWith("/")?Hx.slice(1):Hx}` : Ox
        }
        class sx {
          static initialize(xx, Hx, Ox) {
            this.fetchImpl = xx, Hx && (this.headersImpl = Hx), Ox && (this.responseImpl = Ox)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void ux("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void ux("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void ux("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const nx = {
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
          lx = new Qx(3e4, 6e4);

        function ex(xx, Hx) {
          return xx.tenantId && !Hx.tenantId ? Object.assign(Object.assign({}, Hx), {
            tenantId: xx.tenantId
          }) : Hx
        }
        async function px(xx, Hx, Ox, Kx) {
          return Ex(xx, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let hx = {},
              cx = {};
            Kx && ("GET" === Hx ? cx = Kx : hx = {
              body: JSON.stringify(Kx)
            });
            const Jx = (0, rx.$)(Object.assign({
                key: xx.config.apiKey
              }, cx)).slice(1),
              tx = await xx._getAdditionalHeaders();
            return tx["Content-Type"] = "application/json", xx.languageCode && (tx["X-Firebase-Locale"] = xx.languageCode), sx.fetch()(Ux(xx, xx.config.apiHost, Ox, Jx), Object.assign({
              method: Hx,
              headers: tx,
              referrerPolicy: "no-referrer"
            }, hx))
          }))
        }
        async function Ex(xx, Hx, Ox) {
          xx._canInitEmulator = !1;
          const Kx = Object.assign(Object.assign({}, nx), Hx);
          try {
            const Hx = new qx(xx),
              rx = await Promise.race([Ox(), Hx.promise]);
            Hx.clearNetworkTimeout();
            const hx = await rx.json();
            if ("needConfirmation" in hx) throw Lx(xx, "account-exists-with-different-credential", hx);
            if (rx.ok && !("errorMessage" in hx)) return hx;
            {
              const Hx = rx.ok ? hx.errorMessage : hx.error.message,
                [Ox, cx] = Hx.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === Ox) throw Lx(xx, "credential-already-in-use", hx);
              if ("EMAIL_EXISTS" === Ox) throw Lx(xx, "email-already-in-use", hx);
              if ("USER_DISABLED" === Ox) throw Lx(xx, "user-disabled", hx);
              const Jx = Kx[Ox] || Ox.toLowerCase().replace(/[_\s]+/g, "-");
              if (cx) throw zx(xx, Jx, cx);
              ax(xx, Jx)
            }
          } catch (hx) {
            if (hx instanceof rx.h) throw hx;
            ax(xx, "network-request-failed", {
              message: String(hx)
            })
          }
        }
        async function Rx(xx, Hx, Ox, rx) {
          let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const hx = await px(xx, Hx, Ox, rx, Kx);
          return "mfaPendingCredential" in hx && ax(xx, "multi-factor-auth-required", {
            _serverResponse: hx
          }), hx
        }

        function Ux(xx, Hx, Ox, rx) {
          const Kx = `${Hx}${Ox}?${rx}`;
          return xx.config.emulator ? mx(xx.config, Kx) : `${xx.config.apiScheme}://${Kx}`
        }
        class qx {
          constructor(xx) {
            this.auth = xx, this.timer = null, this.promise = new Promise(((xx, Hx) => {
              this.timer = setTimeout((() => Hx(Px(this.auth, "network-request-failed"))), lx.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function Lx(xx, Hx, Ox) {
          const rx = {
            appName: xx.name
          };
          Ox.email && (rx.email = Ox.email), Ox.phoneNumber && (rx.phoneNumber = Ox.phoneNumber);
          const Kx = Px(xx, Hx, rx);
          return Kx.customData._tokenResponse = Ox, Kx
        }

        function Vx(xx) {
          if (xx) try {
            const Hx = new Date(Number(xx));
            if (!isNaN(Hx.getTime())) return Hx.toUTCString()
          } catch (Hx) {}
        }

        function wx(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, rx.I)(xx).getIdToken(Hx)
        }
        async function Bx(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const Ox = (0, rx.I)(xx),
            Kx = await Ox.getIdToken(Hx),
            hx = gx(Kx);
          Fx(hx && hx.exp && hx.auth_time && hx.iat, Ox.auth, "internal-error");
          const cx = "object" === typeof hx.firebase ? hx.firebase : void 0,
            Jx = null === cx || void 0 === cx ? void 0 : cx.sign_in_provider;
          return {
            claims: hx,
            token: Kx,
            authTime: Vx(Zx(hx.auth_time)),
            issuedAtTime: Vx(Zx(hx.iat)),
            expirationTime: Vx(Zx(hx.exp)),
            signInProvider: Jx || null,
            signInSecondFactor: (null === cx || void 0 === cx ? void 0 : cx.sign_in_second_factor) || null
          }
        }

        function Zx(xx) {
          return 1e3 * Number(xx)
        }

        function gx(xx) {
          const [Hx, Ox, Kx] = xx.split(".");
          if (void 0 === Hx || void 0 === Ox || void 0 === Kx) return Tx("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const xx = (0, rx.m)(Ox);
            return xx ? JSON.parse(xx) : (Tx("Failed to decode base64 JWT payload"), null)
          } catch (hx) {
            return Tx("Caught error parsing JWT payload as JSON", null === hx || void 0 === hx ? void 0 : hx.toString()), null
          }
        }
        async function Cx(xx, Hx) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return Hx;
          try {
            return await Hx
          } catch (Ox) {
            throw Ox instanceof rx.h && function(xx) {
              let {
                code: Hx
              } = xx;
              return "auth/user-disabled" === Hx || "auth/user-token-expired" === Hx
            }(Ox) && xx.auth.currentUser === xx && await xx.auth.signOut(), Ox
          }
        }
        class kx {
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
            var Hx;
            if (xx) {
              const xx = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), xx
            } {
              this.errorBackoff = 3e4;
              const xx = (null !== (Hx = this.user.stsTokenManager.expirationTime) && void 0 !== Hx ? Hx : 0) - Date.now() - 3e5;
              return Math.max(0, xx)
            }
          }
          schedule() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const Hx = this.getInterval(xx);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), Hx)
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
        class yx {
          constructor(xx, Hx) {
            this.createdAt = xx, this.lastLoginAt = Hx, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = Vx(this.lastLoginAt), this.creationTime = Vx(this.createdAt)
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
        async function vx(xx) {
          var Hx;
          const Ox = xx.auth,
            rx = await xx.getIdToken(),
            Kx = await Cx(xx, async function(xx, Hx) {
              return px(xx, "POST", "/v1/accounts:lookup", Hx)
            }(Ox, {
              idToken: rx
            }));
          Fx(null === Kx || void 0 === Kx ? void 0 : Kx.users.length, Ox, "internal-error");
          const cx = Kx.users[0];
          xx._notifyReloadListener(cx);
          const Jx = (null === (Hx = cx.providerUserInfo) || void 0 === Hx ? void 0 : Hx.length) ? cx.providerUserInfo.map((xx => {
            var {
              providerId: Hx
            } = xx, Ox = hx(xx, ["providerId"]);
            return {
              providerId: Hx,
              uid: Ox.rawId || "",
              displayName: Ox.displayName || null,
              email: Ox.email || null,
              phoneNumber: Ox.phoneNumber || null,
              photoURL: Ox.photoUrl || null
            }
          })) : [];
          const tx = (Sx = xx.providerData, Dx = Jx, [...Sx.filter((xx => !Dx.some((Hx => Hx.providerId === xx.providerId)))), ...Dx]);
          var Sx, Dx;
          const ox = xx.isAnonymous,
            ix = !(xx.email && cx.passwordHash) && !(null === tx || void 0 === tx ? void 0 : tx.length),
            Xx = !!ox && ix,
            Ix = {
              uid: cx.localId,
              displayName: cx.displayName || null,
              photoURL: cx.photoUrl || null,
              email: cx.email || null,
              emailVerified: cx.emailVerified || !1,
              phoneNumber: cx.phoneNumber || null,
              tenantId: cx.tenantId || null,
              providerData: tx,
              metadata: new yx(cx.createdAt, cx.lastLoginAt),
              isAnonymous: Xx
            };
          Object.assign(xx, Ix)
        }
        async function xH(xx) {
          const Hx = (0, rx.I)(xx);
          await vx(Hx), await Hx.auth._persistUserIfCurrent(Hx), Hx.auth._notifyListenersIfCurrent(Hx)
        }
        class HH {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(xx) {
            Fx(xx.idToken, "internal-error"), Fx("undefined" !== typeof xx.idToken, "internal-error"), Fx("undefined" !== typeof xx.refreshToken, "internal-error");
            const Hx = "expiresIn" in xx && "undefined" !== typeof xx.expiresIn ? Number(xx.expiresIn) : function(xx) {
              const Hx = gx(xx);
              return Fx(Hx, "internal-error"), Fx("undefined" !== typeof Hx.exp, "internal-error"), Fx("undefined" !== typeof Hx.iat, "internal-error"), Number(Hx.exp) - Number(Hx.iat)
            }(xx.idToken);
            this.updateTokensAndExpiration(xx.idToken, xx.refreshToken, Hx)
          }
          async getToken(xx) {
            let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return Fx(!this.accessToken || this.refreshToken, xx, "user-token-expired"), Hx || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(xx, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(xx, Hx) {
            const {
              accessToken: Ox,
              refreshToken: Kx,
              expiresIn: hx
            } = await async function(xx, Hx) {
              const Ox = await Ex(xx, {}, (async () => {
                const Ox = (0, rx.$)({
                    grant_type: "refresh_token",
                    refresh_token: Hx
                  }).slice(1),
                  {
                    tokenApiHost: Kx,
                    apiKey: hx
                  } = xx.config,
                  cx = Ux(xx, Kx, "/v1/token", `key=${hx}`),
                  Jx = await xx._getAdditionalHeaders();
                return Jx["Content-Type"] = "application/x-www-form-urlencoded", sx.fetch()(cx, {
                  method: "POST",
                  headers: Jx,
                  body: Ox
                })
              }));
              return {
                accessToken: Ox.access_token,
                expiresIn: Ox.expires_in,
                refreshToken: Ox.refresh_token
              }
            }(xx, Hx);
            this.updateTokensAndExpiration(Ox, Kx, Number(hx))
          }
          updateTokensAndExpiration(xx, Hx, Ox) {
            this.refreshToken = Hx || null, this.accessToken = xx || null, this.expirationTime = Date.now() + 1e3 * Ox
          }
          static fromJSON(xx, Hx) {
            const {
              refreshToken: Ox,
              accessToken: rx,
              expirationTime: Kx
            } = Hx, hx = new HH;
            return Ox && (Fx("string" === typeof Ox, "internal-error", {
              appName: xx
            }), hx.refreshToken = Ox), rx && (Fx("string" === typeof rx, "internal-error", {
              appName: xx
            }), hx.accessToken = rx), Kx && (Fx("number" === typeof Kx, "internal-error", {
              appName: xx
            }), hx.expirationTime = Kx), hx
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
            return Object.assign(new HH, this.toJSON())
          }
          _performRefresh() {
            return ux("not implemented")
          }
        }

        function OH(xx, Hx) {
          Fx("string" === typeof xx || "undefined" === typeof xx, "internal-error", {
            appName: Hx
          })
        }
        class rH {
          constructor(xx) {
            var {
              uid: Hx,
              auth: Ox,
              stsTokenManager: rx
            } = xx, Kx = hx(xx, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new kx(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = Hx, this.auth = Ox, this.stsTokenManager = rx, this.accessToken = rx.accessToken, this.displayName = Kx.displayName || null, this.email = Kx.email || null, this.emailVerified = Kx.emailVerified || !1, this.phoneNumber = Kx.phoneNumber || null, this.photoURL = Kx.photoURL || null, this.isAnonymous = Kx.isAnonymous || !1, this.tenantId = Kx.tenantId || null, this.providerData = Kx.providerData ? [...Kx.providerData] : [], this.metadata = new yx(Kx.createdAt || void 0, Kx.lastLoginAt || void 0)
          }
          async getIdToken(xx) {
            const Hx = await Cx(this, this.stsTokenManager.getToken(this.auth, xx));
            return Fx(Hx, this.auth, "internal-error"), this.accessToken !== Hx && (this.accessToken = Hx, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), Hx
          }
          getIdTokenResult(xx) {
            return Bx(this, xx)
          }
          reload() {
            return xH(this)
          }
          _assign(xx) {
            this !== xx && (Fx(this.uid === xx.uid, this.auth, "internal-error"), this.displayName = xx.displayName, this.photoURL = xx.photoURL, this.email = xx.email, this.emailVerified = xx.emailVerified, this.phoneNumber = xx.phoneNumber, this.isAnonymous = xx.isAnonymous, this.tenantId = xx.tenantId, this.providerData = xx.providerData.map((xx => Object.assign({}, xx))), this.metadata._copy(xx.metadata), this.stsTokenManager._assign(xx.stsTokenManager))
          }
          _clone(xx) {
            const Hx = new rH(Object.assign(Object.assign({}, this), {
              auth: xx,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return Hx.metadata._copy(this.metadata), Hx
          }
          _onReload(xx) {
            Fx(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = xx, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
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
            let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              Ox = !1;
            xx.idToken && xx.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(xx), Ox = !0), Hx && await vx(this), await this.auth._persistUserIfCurrent(this), Ox && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const xx = await this.getIdToken();
            return await Cx(this, async function(xx, Hx) {
              return px(xx, "POST", "/v1/accounts:delete", Hx)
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
          static _fromJSON(xx, Hx) {
            var Ox, rx, Kx, hx, cx, Jx, tx, Sx;
            const Dx = null !== (Ox = Hx.displayName) && void 0 !== Ox ? Ox : void 0,
              ox = null !== (rx = Hx.email) && void 0 !== rx ? rx : void 0,
              ix = null !== (Kx = Hx.phoneNumber) && void 0 !== Kx ? Kx : void 0,
              Xx = null !== (hx = Hx.photoURL) && void 0 !== hx ? hx : void 0,
              Ix = null !== (cx = Hx.tenantId) && void 0 !== cx ? cx : void 0,
              jx = null !== (Jx = Hx._redirectEventId) && void 0 !== Jx ? Jx : void 0,
              Nx = null !== (tx = Hx.createdAt) && void 0 !== tx ? tx : void 0,
              Ax = null !== (Sx = Hx.lastLoginAt) && void 0 !== Sx ? Sx : void 0,
              {
                uid: fx,
                emailVerified: Tx,
                isAnonymous: ax,
                providerData: Px,
                stsTokenManager: zx
              } = Hx;
            Fx(fx && zx, xx, "internal-error");
            const Wx = HH.fromJSON(this.name, zx);
            Fx("string" === typeof fx, xx, "internal-error"), OH(Dx, xx.name), OH(ox, xx.name), Fx("boolean" === typeof Tx, xx, "internal-error"), Fx("boolean" === typeof ax, xx, "internal-error"), OH(ix, xx.name), OH(Xx, xx.name), OH(Ix, xx.name), OH(jx, xx.name), OH(Nx, xx.name), OH(Ax, xx.name);
            const Yx = new rH({
              uid: fx,
              auth: xx,
              email: ox,
              emailVerified: Tx,
              displayName: Dx,
              isAnonymous: ax,
              photoURL: Xx,
              phoneNumber: ix,
              tenantId: Ix,
              stsTokenManager: Wx,
              createdAt: Nx,
              lastLoginAt: Ax
            });
            return Px && Array.isArray(Px) && (Yx.providerData = Px.map((xx => Object.assign({}, xx)))), jx && (Yx._redirectEventId = jx), Yx
          }
          static async _fromIdTokenResponse(xx, Hx) {
            let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const rx = new HH;
            rx.updateFromServerResponse(Hx);
            const Kx = new rH({
              uid: Hx.localId,
              auth: xx,
              stsTokenManager: rx,
              isAnonymous: Ox
            });
            return await vx(Kx), Kx
          }
        }
        const KH = new Map;

        function hH(xx) {
          dx(xx instanceof Function, "Expected a class definition");
          let Hx = KH.get(xx);
          return Hx ? (dx(Hx instanceof xx, "Instance stored in cache mismatched with class"), Hx) : (Hx = new xx, KH.set(xx, Hx), Hx)
        }
        class cH {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(xx, Hx) {
            this.storage[xx] = Hx
          }
          async _get(xx) {
            const Hx = this.storage[xx];
            return void 0 === Hx ? null : Hx
          }
          async _remove(xx) {
            delete this.storage[xx]
          }
          _addListener(xx, Hx) {}
          _removeListener(xx, Hx) {}
        }
        cH.type = "NONE";
        const JH = cH;

        function tH(xx, Hx, Ox) {
          return `firebase:${xx}:${Hx}:${Ox}`
        }
        class SH {
          constructor(xx, Hx, Ox) {
            this.persistence = xx, this.auth = Hx, this.userKey = Ox;
            const {
              config: rx,
              name: Kx
            } = this.auth;
            this.fullUserKey = tH(this.userKey, rx.apiKey, Kx), this.fullPersistenceKey = tH("persistence", rx.apiKey, Kx), this.boundEventHandler = Hx._onStorageEvent.bind(Hx), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(xx) {
            return this.persistence._set(this.fullUserKey, xx.toJSON())
          }
          async getCurrentUser() {
            const xx = await this.persistence._get(this.fullUserKey);
            return xx ? rH._fromJSON(this.auth, xx) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(xx) {
            if (this.persistence === xx) return;
            const Hx = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = xx, Hx ? this.setCurrentUser(Hx) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(xx, Hx) {
            let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!Hx.length) return new SH(hH(JH), xx, Ox);
            const rx = (await Promise.all(Hx.map((async xx => {
              if (await xx._isAvailable()) return xx
            })))).filter((xx => xx));
            let Kx = rx[0] || hH(JH);
            const hx = tH(Ox, xx.config.apiKey, xx.name);
            let cx = null;
            for (const Sx of Hx) try {
              const Hx = await Sx._get(hx);
              if (Hx) {
                const Ox = rH._fromJSON(xx, Hx);
                Sx !== Kx && (cx = Ox), Kx = Sx;
                break
              }
            } catch (tx) {}
            const Jx = rx.filter((xx => xx._shouldAllowMigration));
            return Kx._shouldAllowMigration && Jx.length ? (Kx = Jx[0], cx && await Kx._set(hx, cx.toJSON()), await Promise.all(Hx.map((async xx => {
              if (xx !== Kx) try {
                await xx._remove(hx)
              } catch (tx) {}
            }))), new SH(Kx, xx, Ox)) : new SH(Kx, xx, Ox)
          }
        }

        function DH(xx) {
          const Hx = xx.toLowerCase();
          if (Hx.includes("opera/") || Hx.includes("opr/") || Hx.includes("opios/")) return "Opera";
          if (IH(Hx)) return "IEMobile";
          if (Hx.includes("msie") || Hx.includes("trident/")) return "IE";
          if (Hx.includes("edge/")) return "Edge";
          if (oH(Hx)) return "Firefox";
          if (Hx.includes("silk/")) return "Silk";
          if (NH(Hx)) return "Blackberry";
          if (AH(Hx)) return "Webos";
          if (iH(Hx)) return "Safari";
          if ((Hx.includes("chrome/") || XH(Hx)) && !Hx.includes("edge/")) return "Chrome";
          if (jH(Hx)) return "Android";
          {
            const Hx = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              Ox = xx.match(Hx);
            if (2 === (null === Ox || void 0 === Ox ? void 0 : Ox.length)) return Ox[1]
          }
          return "Other"
        }

        function oH() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, rx.K)();
          return /firefox\//i.test(xx)
        }

        function iH() {
          const xx = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, rx.K)()).toLowerCase();
          return xx.includes("safari/") && !xx.includes("chrome/") && !xx.includes("crios/") && !xx.includes("android")
        }

        function XH() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, rx.K)();
          return /crios\//i.test(xx)
        }

        function IH() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, rx.K)();
          return /iemobile/i.test(xx)
        }

        function jH() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, rx.K)();
          return /android/i.test(xx)
        }

        function NH() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, rx.K)();
          return /blackberry/i.test(xx)
        }

        function AH() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, rx.K)();
          return /webos/i.test(xx)
        }

        function fH() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, rx.K)();
          return /iphone|ipad|ipod/i.test(xx) || /macintosh/i.test(xx) && /mobile/i.test(xx)
        }

        function TH() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, rx.K)();
          return fH(xx) || jH(xx) || AH(xx) || NH(xx) || /windows phone/i.test(xx) || IH(xx)
        }

        function aH(xx) {
          let Hx, Ox = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (xx) {
            case "Browser":
              Hx = DH((0, rx.K)());
              break;
            case "Worker":
              Hx = `${DH((0,rx.K)())}-${xx}`;
              break;
            default:
              Hx = xx
          }
          const hx = Ox.length ? Ox.join(",") : "FirebaseCore-web";
          return `${Hx}/JsCore/${Kx.g}/${hx}`
        }
        async function PH(xx, Hx) {
          return px(xx, "GET", "/v2/recaptchaConfig", ex(xx, Hx))
        }

        function zH(xx) {
          return void 0 !== xx && void 0 !== xx.getResponse
        }

        function WH(xx) {
          return void 0 !== xx && void 0 !== xx.enterprise
        }
        class YH {
          constructor(xx) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === xx.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = xx.recaptchaKey.split("/")[3], this.emailPasswordEnabled = xx.recaptchaEnforcementState.some((xx => "EMAIL_PASSWORD_PROVIDER" === xx.provider && "OFF" !== xx.enforcementState))
          }
        }

        function FH(xx) {
          return new Promise(((Hx, Ox) => {
            const rx = document.createElement("script");
            rx.setAttribute("src", xx), rx.onload = Hx, rx.onerror = xx => {
                const Hx = Px("internal-error");
                Hx.customData = xx, Ox(Hx)
              }, rx.type = "text/javascript", rx.charset = "UTF-8",
              function() {
                var xx, Hx;
                return null !== (Hx = null === (xx = document.getElementsByTagName("head")) || void 0 === xx ? void 0 : xx[0]) && void 0 !== Hx ? Hx : document
              }().appendChild(rx)
          }))
        }

        function uH(xx) {
          return `__${xx}${Math.floor(1e6*Math.random())}`
        }
        class dH {
          constructor(xx) {
            this.type = "recaptcha-enterprise", this.auth = QH(xx)
          }
          async verify() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function Ox(Hx, Ox, rx) {
              const Kx = window.grecaptcha;
              WH(Kx) ? Kx.enterprise.ready((() => {
                Kx.enterprise.execute(Hx, {
                  action: xx
                }).then((xx => {
                  Ox(xx)
                })).catch((() => {
                  Ox("NO_RECAPTCHA")
                }))
              })) : rx(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((xx, rx) => {
              (async function(xx) {
                if (!Hx) {
                  if (null == xx.tenantId && null != xx._agentRecaptchaConfig) return xx._agentRecaptchaConfig.siteKey;
                  if (null != xx.tenantId && void 0 !== xx._tenantRecaptchaConfigs[xx.tenantId]) return xx._tenantRecaptchaConfigs[xx.tenantId].siteKey
                }
                return new Promise((async (Hx, Ox) => {
                  PH(xx, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((rx => {
                    if (void 0 !== rx.recaptchaKey) {
                      const Ox = new YH(rx);
                      return null == xx.tenantId ? xx._agentRecaptchaConfig = Ox : xx._tenantRecaptchaConfigs[xx.tenantId] = Ox, Hx(Ox.siteKey)
                    }
                    Ox(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((xx => {
                    Ox(xx)
                  }))
                }))
              })(this.auth).then((Kx => {
                if (!Hx && WH(window.grecaptcha)) Ox(Kx, xx, rx);
                else {
                  if ("undefined" === typeof window) return void rx(new Error("RecaptchaVerifier is only supported in browser"));
                  FH("https://www.google.com/recaptcha/enterprise.js?render=" + Kx).then((() => {
                    Ox(Kx, xx, rx)
                  })).catch((xx => {
                    rx(xx)
                  }))
                }
              })).catch((xx => {
                rx(xx)
              }))
            }))
          }
        }
        async function GH(xx, Hx, Ox) {
          let rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const Kx = new dH(xx);
          let hx;
          try {
            hx = await Kx.verify(Ox)
          } catch (Jx) {
            hx = await Kx.verify(Ox, !0)
          }
          const cx = Object.assign({}, Hx);
          return rx ? Object.assign(cx, {
            captchaResp: hx
          }) : Object.assign(cx, {
            captchaResponse: hx
          }), Object.assign(cx, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(cx, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), cx
        }
        class bH {
          constructor(xx) {
            this.auth = xx, this.queue = []
          }
          pushCallback(xx, Hx) {
            const Ox = Hx => new Promise(((Ox, rx) => {
              try {
                Ox(xx(Hx))
              } catch (Kx) {
                rx(Kx)
              }
            }));
            Ox.onAbort = Hx, this.queue.push(Ox);
            const rx = this.queue.length - 1;
            return () => {
              this.queue[rx] = () => Promise.resolve()
            }
          }
          async runMiddleware(xx) {
            if (this.auth.currentUser === xx) return;
            const Hx = [];
            try {
              for (const Ox of this.queue) await Ox(xx), Ox.onAbort && Hx.push(Ox.onAbort)
            } catch (Ox) {
              Hx.reverse();
              for (const xx of Hx) try {
                xx()
              } catch (rx) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === Ox || void 0 === Ox ? void 0 : Ox.message
              })
            }
          }
        }
        class MH {
          constructor(xx, Hx, Ox, rx) {
            this.app = xx, this.heartbeatServiceProvider = Hx, this.appCheckServiceProvider = Ox, this.config = rx, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new mH(this), this.idTokenSubscription = new mH(this), this.beforeStateQueue = new bH(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = Nx, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = xx.name, this.clientVersion = rx.sdkClientVersion
          }
          _initializeWithPersistence(xx, Hx) {
            return Hx && (this._popupRedirectResolver = hH(Hx)), this._initializationPromise = this.queue((async () => {
              var Ox, rx;
              if (!this._deleted && (this.persistenceManager = await SH.create(this, xx), !this._deleted)) {
                if (null === (Ox = this._popupRedirectResolver) || void 0 === Ox ? void 0 : Ox._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (Kx) {}
                await this.initializeCurrentUser(Hx), this.lastNotifiedUid = (null === (rx = this.currentUser) || void 0 === rx ? void 0 : rx.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const xx = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || xx ? this.currentUser && xx && this.currentUser.uid === xx.uid ? (this._currentUser._assign(xx), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(xx, !0) : void 0
          }
          async initializeCurrentUser(xx) {
            var Hx;
            const Ox = await this.assertedPersistence.getCurrentUser();
            let rx = Ox,
              Kx = !1;
            if (xx && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const Ox = null === (Hx = this.redirectUser) || void 0 === Hx ? void 0 : Hx._redirectEventId,
                hx = null === rx || void 0 === rx ? void 0 : rx._redirectEventId,
                cx = await this.tryRedirectSignIn(xx);
              Ox && Ox !== hx || !(null === cx || void 0 === cx ? void 0 : cx.user) || (rx = cx.user, Kx = !0)
            }
            if (!rx) return this.directlySetCurrentUser(null);
            if (!rx._redirectEventId) {
              if (Kx) try {
                await this.beforeStateQueue.runMiddleware(rx)
              } catch (hx) {
                rx = Ox, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(hx)))
              }
              return rx ? this.reloadAndSetCurrentUserOrClear(rx) : this.directlySetCurrentUser(null)
            }
            return Fx(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === rx._redirectEventId ? this.directlySetCurrentUser(rx) : this.reloadAndSetCurrentUserOrClear(rx)
          }
          async tryRedirectSignIn(xx) {
            let Hx = null;
            try {
              Hx = await this._popupRedirectResolver._completeRedirectFn(this, xx, !0)
            } catch (Ox) {
              await this._setRedirectUser(null)
            }
            return Hx
          }
          async reloadAndSetCurrentUserOrClear(xx) {
            try {
              await vx(xx)
            } catch (Hx) {
              if ("auth/network-request-failed" !== (null === Hx || void 0 === Hx ? void 0 : Hx.code)) return this.directlySetCurrentUser(null)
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
            const Hx = xx ? (0, rx.I)(xx) : null;
            return Hx && Fx(Hx.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(Hx && Hx._clone(this))
          }
          async _updateCurrentUser(xx) {
            let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return xx && Fx(this.tenantId === xx.tenantId, this, "tenant-id-mismatch"), Hx || await this.beforeStateQueue.runMiddleware(xx), this.queue((async () => {
              await this.directlySetCurrentUser(xx), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(xx) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(hH(xx))
            }))
          }
          async initializeRecaptchaConfig() {
            const xx = await PH(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              Hx = new YH(xx);
            if (null == this.tenantId ? this._agentRecaptchaConfig = Hx : this._tenantRecaptchaConfigs[this.tenantId] = Hx, Hx.emailPasswordEnabled) {
              new dH(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(xx) {
            this._errorFactory = new rx.f("auth", "Firebase", xx())
          }
          onAuthStateChanged(xx, Hx, Ox) {
            return this.registerStateListener(this.authStateSubscription, xx, Hx, Ox)
          }
          beforeAuthStateChanged(xx, Hx) {
            return this.beforeStateQueue.pushCallback(xx, Hx)
          }
          onIdTokenChanged(xx, Hx, Ox) {
            return this.registerStateListener(this.idTokenSubscription, xx, Hx, Ox)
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
          async _setRedirectUser(xx, Hx) {
            const Ox = await this.getOrInitRedirectPersistenceManager(Hx);
            return null === xx ? Ox.removeCurrentUser() : Ox.setCurrentUser(xx)
          }
          async getOrInitRedirectPersistenceManager(xx) {
            if (!this.redirectPersistenceManager) {
              const Hx = xx && hH(xx) || this._popupRedirectResolver;
              Fx(Hx, this, "argument-error"), this.redirectPersistenceManager = await SH.create(this, [hH(Hx._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(xx) {
            var Hx, Ox;
            return this._isInitialized && await this.queue((async () => {})), (null === (Hx = this._currentUser) || void 0 === Hx ? void 0 : Hx._redirectEventId) === xx ? this._currentUser : (null === (Ox = this.redirectUser) || void 0 === Ox ? void 0 : Ox._redirectEventId) === xx ? this.redirectUser : null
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
            var xx, Hx;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const Ox = null !== (Hx = null === (xx = this.currentUser) || void 0 === xx ? void 0 : xx.uid) && void 0 !== Hx ? Hx : null;
            this.lastNotifiedUid !== Ox && (this.lastNotifiedUid = Ox, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(xx, Hx, Ox, rx) {
            if (this._deleted) return () => {};
            const Kx = "function" === typeof Hx ? Hx : Hx.next.bind(Hx),
              hx = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return Fx(hx, this, "internal-error"), hx.then((() => Kx(this.currentUser))), "function" === typeof Hx ? xx.addObserver(Hx, Ox, rx) : xx.addObserver(Hx)
          }
          async directlySetCurrentUser(xx) {
            this.currentUser && this.currentUser !== xx && this._currentUser._stopProactiveRefresh(), xx && this.isProactiveRefreshEnabled && xx._startProactiveRefresh(), this.currentUser = xx, xx ? await this.assertedPersistence.setCurrentUser(xx) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(xx) {
            return this.operations = this.operations.then(xx, xx), this.operations
          }
          get assertedPersistence() {
            return Fx(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(xx) {
            xx && !this.frameworks.includes(xx) && (this.frameworks.push(xx), this.frameworks.sort(), this.clientVersion = aH(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var xx;
            const Hx = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (Hx["X-Firebase-gmpid"] = this.app.options.appId);
            const Ox = await (null === (xx = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === xx ? void 0 : xx.getHeartbeatsHeader());
            Ox && (Hx["X-Firebase-Client"] = Ox);
            const rx = await this._getAppCheckToken();
            return rx && (Hx["X-Firebase-AppCheck"] = rx), Hx
          }
          async _getAppCheckToken() {
            var xx;
            const Hx = await (null === (xx = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === xx ? void 0 : xx.getToken());
            return (null === Hx || void 0 === Hx ? void 0 : Hx.error) && function(xx) {
              if (fx.logLevel <= cx.b.WARN) {
                for (var Hx = arguments.length, Ox = new Array(Hx > 1 ? Hx - 1 : 0), rx = 1; rx < Hx; rx++) Ox[rx - 1] = arguments[rx];
                fx.warn(`Auth (${Kx.g}): ${xx}`, ...Ox)
              }
            }(`Error while retrieving App Check token: ${Hx.error}`), null === Hx || void 0 === Hx ? void 0 : Hx.token
          }
        }

        function QH(xx) {
          return (0, rx.I)(xx)
        }
        class mH {
          constructor(xx) {
            this.auth = xx, this.observer = null, this.addObserver = (0, rx.w)((xx => this.observer = xx))
          }
          get next() {
            return Fx(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function sH(xx, Hx) {
          const Ox = (0, Kx.x)(xx, "auth");
          if (Ox.isInitialized()) {
            const xx = Ox.getImmediate(),
              Kx = Ox.getOptions();
            if ((0, rx.y)(Kx, null !== Hx && void 0 !== Hx ? Hx : {})) return xx;
            ax(xx, "already-initialized")
          }
          return Ox.initialize({
            options: Hx
          })
        }

        function nH(xx, Hx, Ox) {
          const rx = QH(xx);
          Fx(rx._canInitEmulator, rx, "emulator-config-failed"), Fx(/^https?:\/\//.test(Hx), rx, "invalid-emulator-scheme");
          const Kx = !!(null === Ox || void 0 === Ox ? void 0 : Ox.disableWarnings),
            hx = lH(Hx),
            {
              host: cx,
              port: Jx
            } = function(xx) {
              const Hx = lH(xx),
                Ox = /(\/\/)?([^?#/]+)/.exec(xx.substr(Hx.length));
              if (!Ox) return {
                host: "",
                port: null
              };
              const rx = Ox[2].split("@").pop() || "",
                Kx = /^(\[[^\]]+\])(:|$)/.exec(rx);
              if (Kx) {
                const xx = Kx[1];
                return {
                  host: xx,
                  port: eH(rx.substr(xx.length + 1))
                }
              } {
                const [xx, Hx] = rx.split(":");
                return {
                  host: xx,
                  port: eH(Hx)
                }
              }
            }(Hx),
            tx = null === Jx ? "" : `:${Jx}`;
          rx.config.emulator = {
            url: `${hx}//${cx}${tx}/`
          }, rx.settings.appVerificationDisabledForTesting = !0, rx.emulatorConfig = Object.freeze({
            host: cx,
            port: Jx,
            protocol: hx.replace(":", ""),
            options: Object.freeze({
              disableWarnings: Kx
            })
          }), Kx || function() {
            function xx() {
              const xx = document.createElement("p"),
                Hx = xx.style;
              xx.innerText = "Running in emulator mode. Do not use with production credentials.", Hx.position = "fixed", Hx.width = "100%", Hx.backgroundColor = "#ffffff", Hx.border = ".1em solid #000000", Hx.color = "#b50000", Hx.bottom = "0px", Hx.left = "0px", Hx.margin = "0px", Hx.zIndex = "10000", Hx.textAlign = "center", xx.classList.add("firebase-emulator-warning"), document.body.appendChild(xx)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", xx) : xx())
          }()
        }

        function lH(xx) {
          const Hx = xx.indexOf(":");
          return Hx < 0 ? "" : xx.substr(0, Hx + 1)
        }

        function eH(xx) {
          if (!xx) return null;
          const Hx = Number(xx);
          return isNaN(Hx) ? null : Hx
        }
        class pH {
          constructor(xx, Hx) {
            this.providerId = xx, this.signInMethod = Hx
          }
          toJSON() {
            return ux("not implemented")
          }
          _getIdTokenResponse(xx) {
            return ux("not implemented")
          }
          _linkToIdToken(xx, Hx) {
            return ux("not implemented")
          }
          _getReauthenticationResolver(xx) {
            return ux("not implemented")
          }
        }
        async function EH(xx, Hx) {
          return px(xx, "POST", "/v1/accounts:resetPassword", ex(xx, Hx))
        }
        async function RH(xx, Hx) {
          return px(xx, "POST", "/v1/accounts:update", Hx)
        }
        async function UH(xx, Hx) {
          return Rx(xx, "POST", "/v1/accounts:signInWithPassword", ex(xx, Hx))
        }
        async function qH(xx, Hx) {
          return px(xx, "POST", "/v1/accounts:sendOobCode", ex(xx, Hx))
        }
        async function LH(xx, Hx) {
          return qH(xx, Hx)
        }
        async function VH(xx, Hx) {
          return qH(xx, Hx)
        }
        class wH extends pH {
          constructor(xx, Hx, Ox) {
            let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", Ox), this._email = xx, this._password = Hx, this._tenantId = rx
          }
          static _fromEmailAndPassword(xx, Hx) {
            return new wH(xx, Hx, "password")
          }
          static _fromEmailAndCode(xx, Hx) {
            return new wH(xx, Hx, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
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
            const Hx = "string" === typeof xx ? JSON.parse(xx) : xx;
            if ((null === Hx || void 0 === Hx ? void 0 : Hx.email) && (null === Hx || void 0 === Hx ? void 0 : Hx.password)) {
              if ("password" === Hx.signInMethod) return this._fromEmailAndPassword(Hx.email, Hx.password);
              if ("emailLink" === Hx.signInMethod) return this._fromEmailAndCode(Hx.email, Hx.password, Hx.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(xx) {
            var Hx;
            switch (this.signInMethod) {
              case "password":
                const Ox = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (Hx = xx._getRecaptchaConfig()) || void 0 === Hx ? void 0 : Hx.emailPasswordEnabled) {
                  const Hx = await GH(xx, Ox, "signInWithPassword");
                  return UH(xx, Hx)
                }
                return UH(xx, Ox).catch((async Hx => {
                  if ("auth/missing-recaptcha-token" === Hx.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const Hx = await GH(xx, Ox, "signInWithPassword");
                    return UH(xx, Hx)
                  }
                  return Promise.reject(Hx)
                }));
              case "emailLink":
                return async function(xx, Hx) {
                  return Rx(xx, "POST", "/v1/accounts:signInWithEmailLink", ex(xx, Hx))
                }(xx, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                ax(xx, "internal-error")
            }
          }
          async _linkToIdToken(xx, Hx) {
            switch (this.signInMethod) {
              case "password":
                return RH(xx, {
                  idToken: Hx,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(xx, Hx) {
                  return Rx(xx, "POST", "/v1/accounts:signInWithEmailLink", ex(xx, Hx))
                }(xx, {
                  idToken: Hx,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                ax(xx, "internal-error")
            }
          }
          _getReauthenticationResolver(xx) {
            return this._getIdTokenResponse(xx)
          }
        }
        async function BH(xx, Hx) {
          return Rx(xx, "POST", "/v1/accounts:signInWithIdp", ex(xx, Hx))
        }
        class ZH extends pH {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(xx) {
            const Hx = new ZH(xx.providerId, xx.signInMethod);
            return xx.idToken || xx.accessToken ? (xx.idToken && (Hx.idToken = xx.idToken), xx.accessToken && (Hx.accessToken = xx.accessToken), xx.nonce && !xx.pendingToken && (Hx.nonce = xx.nonce), xx.pendingToken && (Hx.pendingToken = xx.pendingToken)) : xx.oauthToken && xx.oauthTokenSecret ? (Hx.accessToken = xx.oauthToken, Hx.secret = xx.oauthTokenSecret) : ax("argument-error"), Hx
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
            const Hx = "string" === typeof xx ? JSON.parse(xx) : xx,
              {
                providerId: Ox,
                signInMethod: rx
              } = Hx,
              Kx = hx(Hx, ["providerId", "signInMethod"]);
            if (!Ox || !rx) return null;
            const cx = new ZH(Ox, rx);
            return cx.idToken = Kx.idToken || void 0, cx.accessToken = Kx.accessToken || void 0, cx.secret = Kx.secret, cx.nonce = Kx.nonce, cx.pendingToken = Kx.pendingToken || null, cx
          }
          _getIdTokenResponse(xx) {
            return BH(xx, this.buildRequest())
          }
          _linkToIdToken(xx, Hx) {
            const Ox = this.buildRequest();
            return Ox.idToken = Hx, BH(xx, Ox)
          }
          _getReauthenticationResolver(xx) {
            const Hx = this.buildRequest();
            return Hx.autoCreate = !1, BH(xx, Hx)
          }
          buildRequest() {
            const xx = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) xx.pendingToken = this.pendingToken;
            else {
              const Hx = {};
              this.idToken && (Hx.id_token = this.idToken), this.accessToken && (Hx.access_token = this.accessToken), this.secret && (Hx.oauth_token_secret = this.secret), Hx.providerId = this.providerId, this.nonce && !this.pendingToken && (Hx.nonce = this.nonce), xx.postBody = (0, rx.$)(Hx)
            }
            return xx
          }
        }
        const gH = {
          USER_NOT_FOUND: "user-not-found"
        };
        class CH extends pH {
          constructor(xx) {
            super("phone", "phone"), this.params = xx
          }
          static _fromVerification(xx, Hx) {
            return new CH({
              verificationId: xx,
              verificationCode: Hx
            })
          }
          static _fromTokenResponse(xx, Hx) {
            return new CH({
              phoneNumber: xx,
              temporaryProof: Hx
            })
          }
          _getIdTokenResponse(xx) {
            return async function(xx, Hx) {
              return Rx(xx, "POST", "/v1/accounts:signInWithPhoneNumber", ex(xx, Hx))
            }(xx, this._makeVerificationRequest())
          }
          _linkToIdToken(xx, Hx) {
            return async function(xx, Hx) {
              const Ox = await Rx(xx, "POST", "/v1/accounts:signInWithPhoneNumber", ex(xx, Hx));
              if (Ox.temporaryProof) throw Lx(xx, "account-exists-with-different-credential", Ox);
              return Ox
            }(xx, Object.assign({
              idToken: Hx
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(xx) {
            return async function(xx, Hx) {
              return Rx(xx, "POST", "/v1/accounts:signInWithPhoneNumber", ex(xx, Object.assign(Object.assign({}, Hx), {
                operation: "REAUTH"
              })), gH)
            }(xx, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: xx,
              phoneNumber: Hx,
              verificationId: Ox,
              verificationCode: rx
            } = this.params;
            return xx && Hx ? {
              temporaryProof: xx,
              phoneNumber: Hx
            } : {
              sessionInfo: Ox,
              code: rx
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
              verificationId: Hx,
              verificationCode: Ox,
              phoneNumber: rx,
              temporaryProof: Kx
            } = xx;
            return Ox || Hx || rx || Kx ? new CH({
              verificationId: Hx,
              verificationCode: Ox,
              phoneNumber: rx,
              temporaryProof: Kx
            }) : null
          }
        }
        class kH {
          constructor(xx) {
            var Hx, Ox, Kx, hx, cx, Jx;
            const tx = (0, rx.Z)((0, rx.B)(xx)),
              Sx = null !== (Hx = tx.apiKey) && void 0 !== Hx ? Hx : null,
              Dx = null !== (Ox = tx.oobCode) && void 0 !== Ox ? Ox : null,
              ox = function(xx) {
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
              }(null !== (Kx = tx.mode) && void 0 !== Kx ? Kx : null);
            Fx(Sx && Dx && ox, "argument-error"), this.apiKey = Sx, this.operation = ox, this.code = Dx, this.continueUrl = null !== (hx = tx.continueUrl) && void 0 !== hx ? hx : null, this.languageCode = null !== (cx = tx.languageCode) && void 0 !== cx ? cx : null, this.tenantId = null !== (Jx = tx.tenantId) && void 0 !== Jx ? Jx : null
          }
          static parseLink(xx) {
            const Hx = function(xx) {
              const Hx = (0, rx.Z)((0, rx.B)(xx)).link,
                Ox = Hx ? (0, rx.Z)((0, rx.B)(Hx)).deep_link_id : null,
                Kx = (0, rx.Z)((0, rx.B)(xx)).deep_link_id;
              return (Kx ? (0, rx.Z)((0, rx.B)(Kx)).link : null) || Kx || Ox || Hx || xx
            }(xx);
            try {
              return new kH(Hx)
            } catch (Ox) {
              return null
            }
          }
        }

        function yH(xx) {
          return kH.parseLink(xx)
        }
        class vH {
          constructor() {
            this.providerId = vH.PROVIDER_ID
          }
          static credential(xx, Hx) {
            return wH._fromEmailAndPassword(xx, Hx)
          }
          static credentialWithLink(xx, Hx) {
            const Ox = kH.parseLink(Hx);
            return Fx(Ox, "argument-error"), wH._fromEmailAndCode(xx, Ox.code, Ox.tenantId)
          }
        }
        vH.PROVIDER_ID = "password", vH.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", vH.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class xO {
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
        class HO extends xO {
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
        class OO extends HO {
          static credentialFromJSON(xx) {
            const Hx = "string" === typeof xx ? JSON.parse(xx) : xx;
            return Fx("providerId" in Hx && "signInMethod" in Hx, "argument-error"), ZH._fromParams(Hx)
          }
          credential(xx) {
            return this._credential(Object.assign(Object.assign({}, xx), {
              nonce: xx.rawNonce
            }))
          }
          _credential(xx) {
            return Fx(xx.idToken || xx.accessToken, "argument-error"), ZH._fromParams(Object.assign(Object.assign({}, xx), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(xx) {
            return OO.oauthCredentialFromTaggedObject(xx)
          }
          static credentialFromError(xx) {
            return OO.oauthCredentialFromTaggedObject(xx.customData || {})
          }
          static oauthCredentialFromTaggedObject(xx) {
            let {
              _tokenResponse: Hx
            } = xx;
            if (!Hx) return null;
            const {
              oauthIdToken: Ox,
              oauthAccessToken: rx,
              oauthTokenSecret: Kx,
              pendingToken: hx,
              nonce: cx,
              providerId: Jx
            } = Hx;
            if (!rx && !Kx && !Ox && !hx) return null;
            if (!Jx) return null;
            try {
              return new OO(Jx)._credential({
                idToken: Ox,
                accessToken: rx,
                nonce: cx,
                pendingToken: hx
              })
            } catch (tx) {
              return null
            }
          }
        }
        class rO extends HO {
          constructor() {
            super("facebook.com")
          }
          static credential(xx) {
            return ZH._fromParams({
              providerId: rO.PROVIDER_ID,
              signInMethod: rO.FACEBOOK_SIGN_IN_METHOD,
              accessToken: xx
            })
          }
          static credentialFromResult(xx) {
            return rO.credentialFromTaggedObject(xx)
          }
          static credentialFromError(xx) {
            return rO.credentialFromTaggedObject(xx.customData || {})
          }
          static credentialFromTaggedObject(xx) {
            let {
              _tokenResponse: Hx
            } = xx;
            if (!Hx || !("oauthAccessToken" in Hx)) return null;
            if (!Hx.oauthAccessToken) return null;
            try {
              return rO.credential(Hx.oauthAccessToken)
            } catch (Ox) {
              return null
            }
          }
        }
        rO.FACEBOOK_SIGN_IN_METHOD = "facebook.com", rO.PROVIDER_ID = "facebook.com";
        class KO extends HO {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(xx, Hx) {
            return ZH._fromParams({
              providerId: KO.PROVIDER_ID,
              signInMethod: KO.GOOGLE_SIGN_IN_METHOD,
              idToken: xx,
              accessToken: Hx
            })
          }
          static credentialFromResult(xx) {
            return KO.credentialFromTaggedObject(xx)
          }
          static credentialFromError(xx) {
            return KO.credentialFromTaggedObject(xx.customData || {})
          }
          static credentialFromTaggedObject(xx) {
            let {
              _tokenResponse: Hx
            } = xx;
            if (!Hx) return null;
            const {
              oauthIdToken: Ox,
              oauthAccessToken: rx
            } = Hx;
            if (!Ox && !rx) return null;
            try {
              return KO.credential(Ox, rx)
            } catch (Kx) {
              return null
            }
          }
        }
        KO.GOOGLE_SIGN_IN_METHOD = "google.com", KO.PROVIDER_ID = "google.com";
        class hO extends HO {
          constructor() {
            super("github.com")
          }
          static credential(xx) {
            return ZH._fromParams({
              providerId: hO.PROVIDER_ID,
              signInMethod: hO.GITHUB_SIGN_IN_METHOD,
              accessToken: xx
            })
          }
          static credentialFromResult(xx) {
            return hO.credentialFromTaggedObject(xx)
          }
          static credentialFromError(xx) {
            return hO.credentialFromTaggedObject(xx.customData || {})
          }
          static credentialFromTaggedObject(xx) {
            let {
              _tokenResponse: Hx
            } = xx;
            if (!Hx || !("oauthAccessToken" in Hx)) return null;
            if (!Hx.oauthAccessToken) return null;
            try {
              return hO.credential(Hx.oauthAccessToken)
            } catch (Ox) {
              return null
            }
          }
        }
        hO.GITHUB_SIGN_IN_METHOD = "github.com", hO.PROVIDER_ID = "github.com";
        class cO extends pH {
          constructor(xx, Hx) {
            super(xx, xx), this.pendingToken = Hx
          }
          _getIdTokenResponse(xx) {
            return BH(xx, this.buildRequest())
          }
          _linkToIdToken(xx, Hx) {
            const Ox = this.buildRequest();
            return Ox.idToken = Hx, BH(xx, Ox)
          }
          _getReauthenticationResolver(xx) {
            const Hx = this.buildRequest();
            return Hx.autoCreate = !1, BH(xx, Hx)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(xx) {
            const Hx = "string" === typeof xx ? JSON.parse(xx) : xx,
              {
                providerId: Ox,
                signInMethod: rx,
                pendingToken: Kx
              } = Hx;
            return Ox && rx && Kx && Ox === rx ? new cO(Ox, Kx) : null
          }
          static _create(xx, Hx) {
            return new cO(xx, Hx)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class JO extends xO {
          constructor(xx) {
            Fx(xx.startsWith("saml."), "argument-error"), super(xx)
          }
          static credentialFromResult(xx) {
            return JO.samlCredentialFromTaggedObject(xx)
          }
          static credentialFromError(xx) {
            return JO.samlCredentialFromTaggedObject(xx.customData || {})
          }
          static credentialFromJSON(xx) {
            const Hx = cO.fromJSON(xx);
            return Fx(Hx, "argument-error"), Hx
          }
          static samlCredentialFromTaggedObject(xx) {
            let {
              _tokenResponse: Hx
            } = xx;
            if (!Hx) return null;
            const {
              pendingToken: Ox,
              providerId: rx
            } = Hx;
            if (!Ox || !rx) return null;
            try {
              return cO._create(rx, Ox)
            } catch (Kx) {
              return null
            }
          }
        }
        class tO extends HO {
          constructor() {
            super("twitter.com")
          }
          static credential(xx, Hx) {
            return ZH._fromParams({
              providerId: tO.PROVIDER_ID,
              signInMethod: tO.TWITTER_SIGN_IN_METHOD,
              oauthToken: xx,
              oauthTokenSecret: Hx
            })
          }
          static credentialFromResult(xx) {
            return tO.credentialFromTaggedObject(xx)
          }
          static credentialFromError(xx) {
            return tO.credentialFromTaggedObject(xx.customData || {})
          }
          static credentialFromTaggedObject(xx) {
            let {
              _tokenResponse: Hx
            } = xx;
            if (!Hx) return null;
            const {
              oauthAccessToken: Ox,
              oauthTokenSecret: rx
            } = Hx;
            if (!Ox || !rx) return null;
            try {
              return tO.credential(Ox, rx)
            } catch (Kx) {
              return null
            }
          }
        }
        async function SO(xx, Hx) {
          return Rx(xx, "POST", "/v1/accounts:signUp", ex(xx, Hx))
        }
        tO.TWITTER_SIGN_IN_METHOD = "twitter.com", tO.PROVIDER_ID = "twitter.com";
        class DO {
          constructor(xx) {
            this.user = xx.user, this.providerId = xx.providerId, this._tokenResponse = xx._tokenResponse, this.operationType = xx.operationType
          }
          static async _fromIdTokenResponse(xx, Hx, Ox) {
            let rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const Kx = await rH._fromIdTokenResponse(xx, Ox, rx),
              hx = oO(Ox);
            return new DO({
              user: Kx,
              providerId: hx,
              _tokenResponse: Ox,
              operationType: Hx
            })
          }
          static async _forOperation(xx, Hx, Ox) {
            await xx._updateTokensIfNecessary(Ox, !0);
            const rx = oO(Ox);
            return new DO({
              user: xx,
              providerId: rx,
              _tokenResponse: Ox,
              operationType: Hx
            })
          }
        }

        function oO(xx) {
          return xx.providerId ? xx.providerId : "phoneNumber" in xx ? "phone" : null
        }
        async function iO(xx) {
          var Hx;
          const Ox = QH(xx);
          if (await Ox._initializationPromise, null === (Hx = Ox.currentUser) || void 0 === Hx ? void 0 : Hx.isAnonymous) return new DO({
            user: Ox.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const rx = await SO(Ox, {
              returnSecureToken: !0
            }),
            Kx = await DO._fromIdTokenResponse(Ox, "signIn", rx, !0);
          return await Ox._updateCurrentUser(Kx.user), Kx
        }
        class XO extends rx.h {
          constructor(xx, Hx, Ox, rx) {
            var Kx;
            super(Hx.code, Hx.message), this.operationType = Ox, this.user = rx, Object.setPrototypeOf(this, XO.prototype), this.customData = {
              appName: xx.name,
              tenantId: null !== (Kx = xx.tenantId) && void 0 !== Kx ? Kx : void 0,
              _serverResponse: Hx.customData._serverResponse,
              operationType: Ox
            }
          }
          static _fromErrorAndOperation(xx, Hx, Ox, rx) {
            return new XO(xx, Hx, Ox, rx)
          }
        }

        function IO(xx, Hx, Ox, rx) {
          return ("reauthenticate" === Hx ? Ox._getReauthenticationResolver(xx) : Ox._getIdTokenResponse(xx)).catch((Ox => {
            if ("auth/multi-factor-auth-required" === Ox.code) throw XO._fromErrorAndOperation(xx, Ox, Hx, rx);
            throw Ox
          }))
        }

        function jO(xx) {
          return new Set(xx.map((xx => {
            let {
              providerId: Hx
            } = xx;
            return Hx
          })).filter((xx => !!xx)))
        }
        async function NO(xx, Hx) {
          const Ox = (0, rx.I)(xx);
          await fO(!0, Ox, Hx);
          const {
            providerUserInfo: Kx
          } = await async function(xx, Hx) {
            return px(xx, "POST", "/v1/accounts:update", Hx)
          }(Ox.auth, {
            idToken: await Ox.getIdToken(),
            deleteProvider: [Hx]
          }), hx = jO(Kx || []);
          return Ox.providerData = Ox.providerData.filter((xx => hx.has(xx.providerId))), hx.has("phone") || (Ox.phoneNumber = null), await Ox.auth._persistUserIfCurrent(Ox), Ox
        }
        async function AO(xx, Hx) {
          let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const rx = await Cx(xx, Hx._linkToIdToken(xx.auth, await xx.getIdToken()), Ox);
          return DO._forOperation(xx, "link", rx)
        }
        async function fO(xx, Hx, Ox) {
          await vx(Hx);
          const rx = !1 === xx ? "provider-already-linked" : "no-such-provider";
          Fx(jO(Hx.providerData).has(Ox) === xx, Hx.auth, rx)
        }
        async function TO(xx, Hx) {
          let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: rx
          } = xx, Kx = "reauthenticate";
          try {
            const hx = await Cx(xx, IO(rx, Kx, Hx, xx), Ox);
            Fx(hx.idToken, rx, "internal-error");
            const cx = gx(hx.idToken);
            Fx(cx, rx, "internal-error");
            const {
              sub: Jx
            } = cx;
            return Fx(xx.uid === Jx, rx, "user-mismatch"), DO._forOperation(xx, Kx, hx)
          } catch (hx) {
            throw "auth/user-not-found" === (null === hx || void 0 === hx ? void 0 : hx.code) && ax(rx, "user-mismatch"), hx
          }
        }
        async function aO(xx, Hx) {
          let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const rx = "signIn",
            Kx = await IO(xx, rx, Hx),
            hx = await DO._fromIdTokenResponse(xx, rx, Kx);
          return Ox || await xx._updateCurrentUser(hx.user), hx
        }
        async function PO(xx, Hx) {
          return aO(QH(xx), Hx)
        }
        async function zO(xx, Hx) {
          const Ox = (0, rx.I)(xx);
          return await fO(!1, Ox, Hx.providerId), AO(Ox, Hx)
        }
        async function WO(xx, Hx) {
          return TO((0, rx.I)(xx), Hx)
        }
        async function YO(xx, Hx) {
          const Ox = QH(xx),
            rx = await async function(xx, Hx) {
              return Rx(xx, "POST", "/v1/accounts:signInWithCustomToken", ex(xx, Hx))
            }(Ox, {
              token: Hx,
              returnSecureToken: !0
            }), Kx = await DO._fromIdTokenResponse(Ox, "signIn", rx);
          return await Ox._updateCurrentUser(Kx.user), Kx
        }
        class FO {
          constructor(xx, Hx) {
            this.factorId = xx, this.uid = Hx.mfaEnrollmentId, this.enrollmentTime = new Date(Hx.enrolledAt).toUTCString(), this.displayName = Hx.displayName
          }
          static _fromServerResponse(xx, Hx) {
            return "phoneInfo" in Hx ? uO._fromServerResponse(xx, Hx) : "totpInfo" in Hx ? dO._fromServerResponse(xx, Hx) : ax(xx, "internal-error")
          }
        }
        class uO extends FO {
          constructor(xx) {
            super("phone", xx), this.phoneNumber = xx.phoneInfo
          }
          static _fromServerResponse(xx, Hx) {
            return new uO(Hx)
          }
        }
        class dO extends FO {
          constructor(xx) {
            super("totp", xx)
          }
          static _fromServerResponse(xx, Hx) {
            return new dO(Hx)
          }
        }

        function GO(xx, Hx, Ox) {
          var rx;
          Fx((null === (rx = Ox.url) || void 0 === rx ? void 0 : rx.length) > 0, xx, "invalid-continue-uri"), Fx("undefined" === typeof Ox.dynamicLinkDomain || Ox.dynamicLinkDomain.length > 0, xx, "invalid-dynamic-link-domain"), Hx.continueUrl = Ox.url, Hx.dynamicLinkDomain = Ox.dynamicLinkDomain, Hx.canHandleCodeInApp = Ox.handleCodeInApp, Ox.iOS && (Fx(Ox.iOS.bundleId.length > 0, xx, "missing-ios-bundle-id"), Hx.iOSBundleId = Ox.iOS.bundleId), Ox.android && (Fx(Ox.android.packageName.length > 0, xx, "missing-android-pkg-name"), Hx.androidInstallApp = Ox.android.installApp, Hx.androidMinimumVersionCode = Ox.android.minimumVersion, Hx.androidPackageName = Ox.android.packageName)
        }
        async function bO(xx, Hx, Ox) {
          var rx;
          const Kx = QH(xx),
            hx = {
              requestType: "PASSWORD_RESET",
              email: Hx,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (rx = Kx._getRecaptchaConfig()) || void 0 === rx ? void 0 : rx.emailPasswordEnabled) {
            const xx = await GH(Kx, hx, "getOobCode", !0);
            Ox && GO(Kx, xx, Ox), await LH(Kx, xx)
          } else Ox && GO(Kx, hx, Ox), await LH(Kx, hx).catch((async xx => {
            if ("auth/missing-recaptcha-token" !== xx.code) return Promise.reject(xx);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const xx = await GH(Kx, hx, "getOobCode", !0);
              Ox && GO(Kx, xx, Ox), await LH(Kx, xx)
            }
          }))
        }
        async function MO(xx, Hx, Ox) {
          await EH((0, rx.I)(xx), {
            oobCode: Hx,
            newPassword: Ox
          })
        }
        async function QO(xx, Hx) {
          await async function(xx, Hx) {
            return px(xx, "POST", "/v1/accounts:update", ex(xx, Hx))
          }((0, rx.I)(xx), {
            oobCode: Hx
          })
        }
        async function mO(xx, Hx) {
          const Ox = (0, rx.I)(xx),
            Kx = await EH(Ox, {
              oobCode: Hx
            }),
            hx = Kx.requestType;
          switch (Fx(hx, Ox, "internal-error"), hx) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              Fx(Kx.newEmail, Ox, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              Fx(Kx.mfaInfo, Ox, "internal-error");
            default:
              Fx(Kx.email, Ox, "internal-error")
          }
          let cx = null;
          return Kx.mfaInfo && (cx = FO._fromServerResponse(QH(Ox), Kx.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === Kx.requestType ? Kx.newEmail : Kx.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === Kx.requestType ? Kx.email : Kx.newEmail) || null,
              multiFactorInfo: cx
            },
            operation: hx
          }
        }
        async function sO(xx, Hx) {
          const {
            data: Ox
          } = await mO((0, rx.I)(xx), Hx);
          return Ox.email
        }
        async function nO(xx, Hx, Ox) {
          var rx;
          const Kx = QH(xx),
            hx = {
              returnSecureToken: !0,
              email: Hx,
              password: Ox,
              clientType: "CLIENT_TYPE_WEB"
            };
          let cx;
          if (null === (rx = Kx._getRecaptchaConfig()) || void 0 === rx ? void 0 : rx.emailPasswordEnabled) {
            const xx = await GH(Kx, hx, "signUpPassword");
            cx = SO(Kx, xx)
          } else cx = SO(Kx, hx).catch((async xx => {
            if ("auth/missing-recaptcha-token" === xx.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const xx = await GH(Kx, hx, "signUpPassword");
              return SO(Kx, xx)
            }
            return Promise.reject(xx)
          }));
          const Jx = await cx.catch((xx => Promise.reject(xx))),
            tx = await DO._fromIdTokenResponse(Kx, "signIn", Jx);
          return await Kx._updateCurrentUser(tx.user), tx
        }

        function lO(xx, Hx, Ox) {
          return PO((0, rx.I)(xx), vH.credential(Hx, Ox))
        }
        async function eO(xx, Hx, Ox) {
          var rx;
          const Kx = QH(xx),
            hx = {
              requestType: "EMAIL_SIGNIN",
              email: Hx,
              clientType: "CLIENT_TYPE_WEB"
            };

          function cx(xx, Hx) {
            Fx(Hx.handleCodeInApp, Kx, "argument-error"), Hx && GO(Kx, xx, Hx)
          }
          if (null === (rx = Kx._getRecaptchaConfig()) || void 0 === rx ? void 0 : rx.emailPasswordEnabled) {
            const xx = await GH(Kx, hx, "getOobCode", !0);
            cx(xx, Ox), await VH(Kx, xx)
          } else cx(hx, Ox), await VH(Kx, hx).catch((async xx => {
            if ("auth/missing-recaptcha-token" !== xx.code) return Promise.reject(xx);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const xx = await GH(Kx, hx, "getOobCode", !0);
              cx(xx, Ox), await VH(Kx, xx)
            }
          }))
        }

        function pO(xx, Hx) {
          const Ox = kH.parseLink(Hx);
          return "EMAIL_SIGNIN" === (null === Ox || void 0 === Ox ? void 0 : Ox.operation)
        }
        async function EO(xx, Hx, Ox) {
          const Kx = (0, rx.I)(xx),
            hx = vH.credentialWithLink(Hx, Ox || Gx());
          return Fx(hx._tenantId === (Kx.tenantId || null), Kx, "tenant-id-mismatch"), PO(Kx, hx)
        }
        async function RO(xx, Hx) {
          const Ox = {
              identifier: Hx,
              continueUri: bx() ? Gx() : "http://localhost"
            },
            {
              signinMethods: Kx
            } = await async function(xx, Hx) {
              return px(xx, "POST", "/v1/accounts:createAuthUri", ex(xx, Hx))
            }((0, rx.I)(xx), Ox);
          return Kx || []
        }
        async function UO(xx, Hx) {
          const Ox = (0, rx.I)(xx),
            Kx = {
              requestType: "VERIFY_EMAIL",
              idToken: await xx.getIdToken()
            };
          Hx && GO(Ox.auth, Kx, Hx);
          const {
            email: hx
          } = await async function(xx, Hx) {
            return qH(xx, Hx)
          }(Ox.auth, Kx);
          hx !== xx.email && await xx.reload()
        }
        async function qO(xx, Hx, Ox) {
          const Kx = (0, rx.I)(xx),
            hx = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await xx.getIdToken(),
              newEmail: Hx
            };
          Ox && GO(Kx.auth, hx, Ox);
          const {
            email: cx
          } = await async function(xx, Hx) {
            return qH(xx, Hx)
          }(Kx.auth, hx);
          cx !== xx.email && await xx.reload()
        }
        async function LO(xx, Hx) {
          let {
            displayName: Ox,
            photoURL: Kx
          } = Hx;
          if (void 0 === Ox && void 0 === Kx) return;
          const hx = (0, rx.I)(xx),
            cx = {
              idToken: await hx.getIdToken(),
              displayName: Ox,
              photoUrl: Kx,
              returnSecureToken: !0
            },
            Jx = await Cx(hx, async function(xx, Hx) {
              return px(xx, "POST", "/v1/accounts:update", Hx)
            }(hx.auth, cx));
          hx.displayName = Jx.displayName || null, hx.photoURL = Jx.photoUrl || null;
          const tx = hx.providerData.find((xx => {
            let {
              providerId: Hx
            } = xx;
            return "password" === Hx
          }));
          tx && (tx.displayName = hx.displayName, tx.photoURL = hx.photoURL), await hx._updateTokensIfNecessary(Jx)
        }

        function VO(xx, Hx) {
          return BO((0, rx.I)(xx), Hx, null)
        }

        function wO(xx, Hx) {
          return BO((0, rx.I)(xx), null, Hx)
        }
        async function BO(xx, Hx, Ox) {
          const {
            auth: rx
          } = xx, Kx = {
            idToken: await xx.getIdToken(),
            returnSecureToken: !0
          };
          Hx && (Kx.email = Hx), Ox && (Kx.password = Ox);
          const hx = await Cx(xx, RH(rx, Kx));
          await xx._updateTokensIfNecessary(hx, !0)
        }
        class ZO {
          constructor(xx, Hx) {
            let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = xx, this.providerId = Hx, this.profile = Ox
          }
        }
        class gO extends ZO {
          constructor(xx, Hx, Ox, rx) {
            super(xx, Hx, Ox), this.username = rx
          }
        }
        class CO extends ZO {
          constructor(xx, Hx) {
            super(xx, "facebook.com", Hx)
          }
        }
        class kO extends gO {
          constructor(xx, Hx) {
            super(xx, "github.com", Hx, "string" === typeof(null === Hx || void 0 === Hx ? void 0 : Hx.login) ? null === Hx || void 0 === Hx ? void 0 : Hx.login : null)
          }
        }
        class yO extends ZO {
          constructor(xx, Hx) {
            super(xx, "google.com", Hx)
          }
        }
        class vO extends gO {
          constructor(xx, Hx, Ox) {
            super(xx, "twitter.com", Hx, Ox)
          }
        }

        function xr(xx) {
          const {
            user: Hx,
            _tokenResponse: Ox
          } = xx;
          return Hx.isAnonymous && !Ox ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(xx) {
            var Hx, Ox;
            if (!xx) return null;
            const {
              providerId: rx
            } = xx, Kx = xx.rawUserInfo ? JSON.parse(xx.rawUserInfo) : {}, hx = xx.isNewUser || "identitytoolkit#SignupNewUserResponse" === xx.kind;
            if (!rx && (null === xx || void 0 === xx ? void 0 : xx.idToken)) {
              const rx = null === (Ox = null === (Hx = gx(xx.idToken)) || void 0 === Hx ? void 0 : Hx.firebase) || void 0 === Ox ? void 0 : Ox.sign_in_provider;
              if (rx) return new ZO(hx, "anonymous" !== rx && "custom" !== rx ? rx : null)
            }
            if (!rx) return null;
            switch (rx) {
              case "facebook.com":
                return new CO(hx, Kx);
              case "github.com":
                return new kO(hx, Kx);
              case "google.com":
                return new yO(hx, Kx);
              case "twitter.com":
                return new vO(hx, Kx, xx.screenName || null);
              case "custom":
              case "anonymous":
                return new ZO(hx, null);
              default:
                return new ZO(hx, rx, Kx)
            }
          }(Ox)
        }

        function Hr(xx, Hx) {
          return (0, rx.I)(xx).setPersistence(Hx)
        }

        function Or(xx) {
          return QH(xx).initializeRecaptchaConfig()
        }

        function rr(xx, Hx, Ox, Kx) {
          return (0, rx.I)(xx).onIdTokenChanged(Hx, Ox, Kx)
        }

        function Kr(xx, Hx, Ox) {
          return (0, rx.I)(xx).beforeAuthStateChanged(Hx, Ox)
        }

        function hr(xx, Hx, Ox, Kx) {
          return (0, rx.I)(xx).onAuthStateChanged(Hx, Ox, Kx)
        }

        function cr(xx) {
          (0, rx.I)(xx).useDeviceLanguage()
        }

        function Jr(xx, Hx) {
          return (0, rx.I)(xx).updateCurrentUser(Hx)
        }

        function tr(xx) {
          return (0, rx.I)(xx).signOut()
        }
        async function Sr(xx) {
          return (0, rx.I)(xx).delete()
        }
        class Dr {
          constructor(xx, Hx, Ox) {
            this.type = xx, this.credential = Hx, this.auth = Ox
          }
          static _fromIdtoken(xx, Hx) {
            return new Dr("enroll", xx, Hx)
          }
          static _fromMfaPendingCredential(xx) {
            return new Dr("signin", xx)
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
            var Hx, Ox;
            if (null === xx || void 0 === xx ? void 0 : xx.multiFactorSession) {
              if (null === (Hx = xx.multiFactorSession) || void 0 === Hx ? void 0 : Hx.pendingCredential) return Dr._fromMfaPendingCredential(xx.multiFactorSession.pendingCredential);
              if (null === (Ox = xx.multiFactorSession) || void 0 === Ox ? void 0 : Ox.idToken) return Dr._fromIdtoken(xx.multiFactorSession.idToken)
            }
            return null
          }
        }
        class or {
          constructor(xx, Hx, Ox) {
            this.session = xx, this.hints = Hx, this.signInResolver = Ox
          }
          static _fromError(xx, Hx) {
            const Ox = QH(xx),
              rx = Hx.customData._serverResponse,
              Kx = (rx.mfaInfo || []).map((xx => FO._fromServerResponse(Ox, xx)));
            Fx(rx.mfaPendingCredential, Ox, "internal-error");
            const hx = Dr._fromMfaPendingCredential(rx.mfaPendingCredential);
            return new or(hx, Kx, (async xx => {
              const Kx = await xx._process(Ox, hx);
              delete rx.mfaInfo, delete rx.mfaPendingCredential;
              const cx = Object.assign(Object.assign({}, rx), {
                idToken: Kx.idToken,
                refreshToken: Kx.refreshToken
              });
              switch (Hx.operationType) {
                case "signIn":
                  const xx = await DO._fromIdTokenResponse(Ox, Hx.operationType, cx);
                  return await Ox._updateCurrentUser(xx.user), xx;
                case "reauthenticate":
                  return Fx(Hx.user, Ox, "internal-error"), DO._forOperation(Hx.user, Hx.operationType, cx);
                default:
                  ax(Ox, "internal-error")
              }
            }))
          }
          async resolveSignIn(xx) {
            const Hx = xx;
            return this.signInResolver(Hx)
          }
        }

        function ir(xx, Hx) {
          var Ox;
          const Kx = (0, rx.I)(xx),
            hx = Hx;
          return Fx(Hx.customData.operationType, Kx, "argument-error"), Fx(null === (Ox = hx.customData._serverResponse) || void 0 === Ox ? void 0 : Ox.mfaPendingCredential, Kx, "argument-error"), or._fromError(Kx, hx)
        }
        class Xr {
          constructor(xx) {
            this.user = xx, this.enrolledFactors = [], xx._onReload((Hx => {
              Hx.mfaInfo && (this.enrolledFactors = Hx.mfaInfo.map((Hx => FO._fromServerResponse(xx.auth, Hx))))
            }))
          }
          static _fromUser(xx) {
            return new Xr(xx)
          }
          async getSession() {
            return Dr._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(xx, Hx) {
            const Ox = xx,
              rx = await this.getSession(),
              Kx = await Cx(this.user, Ox._process(this.user.auth, rx, Hx));
            return await this.user._updateTokensIfNecessary(Kx), this.user.reload()
          }
          async unenroll(xx) {
            const Hx = "string" === typeof xx ? xx : xx.uid,
              Ox = await this.user.getIdToken();
            try {
              const xx = await Cx(this.user, (rx = this.user.auth, Kx = {
                idToken: Ox,
                mfaEnrollmentId: Hx
              }, px(rx, "POST", "/v2/accounts/mfaEnrollment:withdraw", ex(rx, Kx))));
              this.enrolledFactors = this.enrolledFactors.filter((xx => {
                let {
                  uid: Ox
                } = xx;
                return Ox !== Hx
              })), await this.user._updateTokensIfNecessary(xx), await this.user.reload()
            } catch (hx) {
              throw hx
            }
            var rx, Kx
          }
        }
        const Ir = new WeakMap;

        function jr(xx) {
          const Hx = (0, rx.I)(xx);
          return Ir.has(Hx) || Ir.set(Hx, Xr._fromUser(Hx)), Ir.get(Hx)
        }
        const Nr = "__sak";
        class Ar {
          constructor(xx, Hx) {
            this.storageRetriever = xx, this.type = Hx
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(Nr, "1"), this.storage.removeItem(Nr), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (xx) {
              return Promise.resolve(!1)
            }
          }
          _set(xx, Hx) {
            return this.storage.setItem(xx, JSON.stringify(Hx)), Promise.resolve()
          }
          _get(xx) {
            const Hx = this.storage.getItem(xx);
            return Promise.resolve(Hx ? JSON.parse(Hx) : null)
          }
          _remove(xx) {
            return this.storage.removeItem(xx), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class fr extends Ar {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (xx, Hx) => this.onStorageEvent(xx, Hx), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const xx = (0, rx.K)();
              return iH(xx) || fH(xx)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (xx) {
                return !1
              }
            }(), this.fallbackToPolling = TH(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(xx) {
            for (const Hx of Object.keys(this.listeners)) {
              const Ox = this.storage.getItem(Hx),
                rx = this.localCache[Hx];
              Ox !== rx && xx(Hx, rx, Ox)
            }
          }
          onStorageEvent(xx) {
            let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!xx.key) return void this.forAllChangedKeys(((xx, Hx, Ox) => {
              this.notifyListeners(xx, Ox)
            }));
            const Ox = xx.key;
            if (Hx ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const rx = this.storage.getItem(Ox);
              if (xx.newValue !== rx) null !== xx.newValue ? this.storage.setItem(Ox, xx.newValue) : this.storage.removeItem(Ox);
              else if (this.localCache[Ox] === xx.newValue && !Hx) return
            }
            const Kx = () => {
                const xx = this.storage.getItem(Ox);
                (Hx || this.localCache[Ox] !== xx) && this.notifyListeners(Ox, xx)
              },
              hx = this.storage.getItem(Ox);
            (0, rx.O)() && 10 === document.documentMode && hx !== xx.newValue && xx.newValue !== xx.oldValue ? setTimeout(Kx, 10) : Kx()
          }
          notifyListeners(xx, Hx) {
            this.localCache[xx] = Hx;
            const Ox = this.listeners[xx];
            if (Ox)
              for (const rx of Array.from(Ox)) rx(Hx ? JSON.parse(Hx) : Hx)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((xx, Hx, Ox) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: xx,
                  oldValue: Hx,
                  newValue: Ox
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
          _addListener(xx, Hx) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[xx] || (this.listeners[xx] = new Set, this.localCache[xx] = this.storage.getItem(xx)), this.listeners[xx].add(Hx)
          }
          _removeListener(xx, Hx) {
            this.listeners[xx] && (this.listeners[xx].delete(Hx), 0 === this.listeners[xx].size && delete this.listeners[xx]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(xx, Hx) {
            await super._set(xx, Hx), this.localCache[xx] = JSON.stringify(Hx)
          }
          async _get(xx) {
            const Hx = await super._get(xx);
            return this.localCache[xx] = JSON.stringify(Hx), Hx
          }
          async _remove(xx) {
            await super._remove(xx), delete this.localCache[xx]
          }
        }
        fr.type = "LOCAL";
        const Tr = fr;
        class ar extends Ar {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(xx, Hx) {}
          _removeListener(xx, Hx) {}
        }
        ar.type = "SESSION";
        const Pr = ar;
        class zr {
          constructor(xx) {
            this.eventTarget = xx, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(xx) {
            const Hx = this.receivers.find((Hx => Hx.isListeningto(xx)));
            if (Hx) return Hx;
            const Ox = new zr(xx);
            return this.receivers.push(Ox), Ox
          }
          isListeningto(xx) {
            return this.eventTarget === xx
          }
          async handleEvent(xx) {
            const Hx = xx,
              {
                eventId: Ox,
                eventType: rx,
                data: Kx
              } = Hx.data,
              hx = this.handlersMap[rx];
            if (!(null === hx || void 0 === hx ? void 0 : hx.size)) return;
            Hx.ports[0].postMessage({
              status: "ack",
              eventId: Ox,
              eventType: rx
            });
            const cx = Array.from(hx).map((async xx => xx(Hx.origin, Kx))),
              Jx = await
            function(xx) {
              return Promise.all(xx.map((async xx => {
                try {
                  return {
                    fulfilled: !0,
                    value: await xx
                  }
                } catch (Hx) {
                  return {
                    fulfilled: !1,
                    reason: Hx
                  }
                }
              })))
            }(cx);
            Hx.ports[0].postMessage({
              status: "done",
              eventId: Ox,
              eventType: rx,
              response: Jx
            })
          }
          _subscribe(xx, Hx) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[xx] || (this.handlersMap[xx] = new Set), this.handlersMap[xx].add(Hx)
          }
          _unsubscribe(xx, Hx) {
            this.handlersMap[xx] && Hx && this.handlersMap[xx].delete(Hx), Hx && 0 !== this.handlersMap[xx].size || delete this.handlersMap[xx], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function Wr() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            Ox = "";
          for (let rx = 0; rx < Hx; rx++) Ox += Math.floor(10 * Math.random());
          return xx + Ox
        }
        zr.receivers = [];
        class Yr {
          constructor(xx) {
            this.target = xx, this.handlers = new Set
          }
          removeMessageHandler(xx) {
            xx.messageChannel && (xx.messageChannel.port1.removeEventListener("message", xx.xA), xx.messageChannel.port1.close()), this.handlers.delete(xx)
          }
          async _send(xx, Hx) {
            let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const rx = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!rx) throw new Error("connection_unavailable");
            let Kx, hx;
            return new Promise(((cx, Jx) => {
              const tx = Wr("", 20);
              rx.port1.start();
              const Sx = setTimeout((() => {
                Jx(new Error("unsupported_event"))
              }), Ox);
              hx = {
                messageChannel: rx,
                xA(xx) {
                  const Hx = xx;
                  if (Hx.data.eventId === tx) switch (Hx.data.status) {
                    case "ack":
                      clearTimeout(Sx), Kx = setTimeout((() => {
                        Jx(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(Kx), cx(Hx.data.response);
                      break;
                    default:
                      clearTimeout(Sx), clearTimeout(Kx), Jx(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(hx), rx.port1.addEventListener("message", hx.xA), this.target.postMessage({
                eventType: xx,
                eventId: tx,
                data: Hx
              }, [rx.port2])
            })).finally((() => {
              hx && this.removeMessageHandler(hx)
            }))
          }
        }

        function Fr() {
          return window
        }

        function ur() {
          return "undefined" !== typeof Fr().WorkerGlobalScope && "function" === typeof Fr().importScripts
        }
        const dr = "firebaseLocalStorageDb",
          Gr = "firebaseLocalStorage",
          br = "fbase_key";
        class Mr {
          constructor(xx) {
            this.request = xx
          }
          toPromise() {
            return new Promise(((xx, Hx) => {
              this.request.addEventListener("success", (() => {
                xx(this.request.result)
              })), this.request.addEventListener("error", (() => {
                Hx(this.request.error)
              }))
            }))
          }
        }

        function Qr(xx, Hx) {
          return xx.transaction([Gr], Hx ? "readwrite" : "readonly").objectStore(Gr)
        }

        function mr() {
          const xx = indexedDB.open(dr, 1);
          return new Promise(((Hx, Ox) => {
            xx.addEventListener("error", (() => {
              Ox(xx.error)
            })), xx.addEventListener("upgradeneeded", (() => {
              const Hx = xx.result;
              try {
                Hx.createObjectStore(Gr, {
                  keyPath: br
                })
              } catch (rx) {
                Ox(rx)
              }
            })), xx.addEventListener("success", (async () => {
              const Ox = xx.result;
              Ox.objectStoreNames.contains(Gr) ? Hx(Ox) : (Ox.close(), await
                function() {
                  const xx = indexedDB.deleteDatabase(dr);
                  return new Mr(xx).toPromise()
                }(), Hx(await mr()))
            }))
          }))
        }
        async function sr(xx, Hx, Ox) {
          const rx = Qr(xx, !0).put({
            [br]: Hx,
            value: Ox
          });
          return new Mr(rx).toPromise()
        }

        function nr(xx, Hx) {
          const Ox = Qr(xx, !0).delete(Hx);
          return new Mr(Ox).toPromise()
        }
        class lr {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await mr()), this.db
          }
          async _withRetries(xx) {
            let Hx = 0;
            for (;;) try {
              const Hx = await this._openDb();
              return await xx(Hx)
            } catch (Ox) {
              if (Hx++ > 3) throw Ox;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return ur() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = zr._getInstance(ur() ? self : null), this.receiver._subscribe("keyChanged", (async (xx, Hx) => ({
              keyProcessed: (await this._poll()).includes(Hx.key)
            }))), this.receiver._subscribe("ping", (async (xx, Hx) => ["keyChanged"]))
          }
          async initializeSender() {
            var xx, Hx;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (xx) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new Yr(this.activeServiceWorker);
            const Ox = await this.sender._send("ping", {}, 800);
            Ox && (null === (xx = Ox[0]) || void 0 === xx ? void 0 : xx.fulfilled) && (null === (Hx = Ox[0]) || void 0 === Hx ? void 0 : Hx.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(xx) {
            if (this.sender && this.activeServiceWorker && function() {
                var xx;
                return (null === (xx = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === xx ? void 0 : xx.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: xx
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (Hx) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const xx = await mr();
              return await sr(xx, Nr, "1"), await nr(xx, Nr), !0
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
          async _set(xx, Hx) {
            return this._withPendingWrite((async () => (await this._withRetries((Ox => sr(Ox, xx, Hx))), this.localCache[xx] = Hx, this.notifyServiceWorker(xx))))
          }
          async _get(xx) {
            const Hx = await this._withRetries((Hx => async function(xx, Hx) {
              const Ox = Qr(xx, !1).get(Hx),
                rx = await new Mr(Ox).toPromise();
              return void 0 === rx ? null : rx.value
            }(Hx, xx)));
            return this.localCache[xx] = Hx, Hx
          }
          async _remove(xx) {
            return this._withPendingWrite((async () => (await this._withRetries((Hx => nr(Hx, xx))), delete this.localCache[xx], this.notifyServiceWorker(xx))))
          }
          async _poll() {
            const xx = await this._withRetries((xx => {
              const Hx = Qr(xx, !1).getAll();
              return new Mr(Hx).toPromise()
            }));
            if (!xx) return [];
            if (0 !== this.pendingWrites) return [];
            const Hx = [],
              Ox = new Set;
            for (const {
                fbase_key: rx,
                value: Kx
              }
              of xx) Ox.add(rx), JSON.stringify(this.localCache[rx]) !== JSON.stringify(Kx) && (this.notifyListeners(rx, Kx), Hx.push(rx));
            for (const rx of Object.keys(this.localCache)) this.localCache[rx] && !Ox.has(rx) && (this.notifyListeners(rx, null), Hx.push(rx));
            return Hx
          }
          notifyListeners(xx, Hx) {
            this.localCache[xx] = Hx;
            const Ox = this.listeners[xx];
            if (Ox)
              for (const rx of Array.from(Ox)) rx(Hx)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(xx, Hx) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[xx] || (this.listeners[xx] = new Set, this._get(xx)), this.listeners[xx].add(Hx)
          }
          _removeListener(xx, Hx) {
            this.listeners[xx] && (this.listeners[xx].delete(Hx), 0 === this.listeners[xx].size && delete this.listeners[xx]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        lr.type = "LOCAL";
        const er = lr;
        const pr = 1e12;
        class Er {
          constructor(xx) {
            this.auth = xx, this.counter = pr, this._widgets = new Map
          }
          render(xx, Hx) {
            const Ox = this.counter;
            return this._widgets.set(Ox, new Rr(xx, this.auth.name, Hx || {})), this.counter++, Ox
          }
          reset(xx) {
            var Hx;
            const Ox = xx || pr;
            null === (Hx = this._widgets.get(Ox)) || void 0 === Hx || Hx.delete(), this._widgets.delete(Ox)
          }
          getResponse(xx) {
            var Hx;
            const Ox = xx || pr;
            return (null === (Hx = this._widgets.get(Ox)) || void 0 === Hx ? void 0 : Hx.getResponse()) || ""
          }
          async execute(xx) {
            var Hx;
            const Ox = xx || pr;
            return null === (Hx = this._widgets.get(Ox)) || void 0 === Hx || Hx.execute(), ""
          }
        }
        class Rr {
          constructor(xx, Hx, Ox) {
            this.params = Ox, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const rx = "string" === typeof xx ? document.getElementById(xx) : xx;
            Fx(rx, "argument-error", {
              appName: Hx
            }), this.container = rx, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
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
                const Hx = [],
                  Ox = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let rx = 0; rx < xx; rx++) Hx.push(Ox.charAt(Math.floor(Math.random() * Ox.length)));
                return Hx.join("")
              }(50);
              const {
                callback: xx,
                "expired-callback": Hx
              } = this.params;
              if (xx) try {
                xx(this.responseToken)
              } catch (Ox) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, Hx) try {
                  Hx()
                } catch (Ox) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const Ur = uH("rcb"),
          qr = new Qx(3e4, 6e4);
        class Lr {
          constructor() {
            var xx;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (xx = Fr().grecaptcha) || void 0 === xx ? void 0 : xx.render)
          }
          load(xx) {
            let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return Fx(function(xx) {
              return xx.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(xx)
            }(Hx), xx, "argument-error"), this.shouldResolveImmediately(Hx) && zH(Fr().grecaptcha) ? Promise.resolve(Fr().grecaptcha) : new Promise(((Ox, Kx) => {
              const hx = Fr().setTimeout((() => {
                Kx(Px(xx, "network-request-failed"))
              }), qr.get());
              Fr()[Ur] = () => {
                Fr().clearTimeout(hx), delete Fr()[Ur];
                const rx = Fr().grecaptcha;
                if (!rx || !zH(rx)) return void Kx(Px(xx, "internal-error"));
                const cx = rx.render;
                rx.render = (xx, Hx) => {
                  const Ox = cx(xx, Hx);
                  return this.counter++, Ox
                }, this.hostLanguage = Hx, Ox(rx)
              };
              FH(`https://www.google.com/recaptcha/api.js??${(0,rx.$)({onload:Ur,render:"explicit",hl:Hx})}`).catch((() => {
                clearTimeout(hx), Kx(Px(xx, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(xx) {
            var Hx;
            return !!(null === (Hx = Fr().grecaptcha) || void 0 === Hx ? void 0 : Hx.render) && (xx === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class Vr {
          async load(xx) {
            return new Er(xx)
          }
          clearedOneInstance() {}
        }
        const wr = "recaptcha",
          Br = {
            theme: "light",
            type: "image"
          };
        class Zr {
          constructor(xx) {
            let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, Br),
              Ox = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = Hx, this.type = wr, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = QH(Ox), this.isInvisible = "invisible" === this.parameters.size, Fx("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const rx = "string" === typeof xx ? document.getElementById(xx) : xx;
            Fx(rx, this.auth, "argument-error"), this.container = rx, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new Vr : new Lr, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const xx = await this.render(),
              Hx = this.getAssertedRecaptcha(),
              Ox = Hx.getResponse(xx);
            return Ox || new Promise((Ox => {
              const rx = xx => {
                xx && (this.tokenChangeListeners.delete(rx), Ox(xx))
              };
              this.tokenChangeListeners.add(rx), this.isInvisible && Hx.execute(xx)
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
            Fx(!this.parameters.sitekey, this.auth, "argument-error"), Fx(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), Fx("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(xx) {
            return Hx => {
              if (this.tokenChangeListeners.forEach((xx => xx(Hx))), "function" === typeof xx) xx(Hx);
              else if ("string" === typeof xx) {
                const Ox = Fr()[xx];
                "function" === typeof Ox && Ox(Hx)
              }
            }
          }
          assertNotDestroyed() {
            Fx(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let xx = this.container;
              if (!this.isInvisible) {
                const Hx = document.createElement("div");
                xx.appendChild(Hx), xx = Hx
              }
              this.widgetId = this.getAssertedRecaptcha().render(xx, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            Fx(bx() && !ur(), this.auth, "internal-error"), await
            function() {
              let xx = null;
              return new Promise((Hx => {
                "complete" !== document.readyState ? (xx = () => Hx(), window.addEventListener("load", xx)) : Hx()
              })).catch((Hx => {
                throw xx && window.removeEventListener("load", xx), Hx
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const xx = await async function(xx) {
              return (await px(xx, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            Fx(xx, this.auth, "internal-error"), this.parameters.sitekey = xx
          }
          getAssertedRecaptcha() {
            return Fx(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class gr {
          constructor(xx, Hx) {
            this.verificationId = xx, this.onConfirmation = Hx
          }
          confirm(xx) {
            const Hx = CH._fromVerification(this.verificationId, xx);
            return this.onConfirmation(Hx)
          }
        }
        async function Cr(xx, Hx, Ox) {
          const Kx = QH(xx),
            hx = await vr(Kx, Hx, (0, rx.I)(Ox));
          return new gr(hx, (xx => PO(Kx, xx)))
        }
        async function kr(xx, Hx, Ox) {
          const Kx = (0, rx.I)(xx);
          await fO(!1, Kx, "phone");
          const hx = await vr(Kx.auth, Hx, (0, rx.I)(Ox));
          return new gr(hx, (xx => zO(Kx, xx)))
        }
        async function yr(xx, Hx, Ox) {
          const Kx = (0, rx.I)(xx),
            hx = await vr(Kx.auth, Hx, (0, rx.I)(Ox));
          return new gr(hx, (xx => WO(Kx, xx)))
        }
        async function vr(xx, Hx, Ox) {
          var rx;
          const Kx = await Ox.verify();
          try {
            let hx;
            if (Fx("string" === typeof Kx, xx, "argument-error"), Fx(Ox.type === wr, xx, "argument-error"), hx = "string" === typeof Hx ? {
                phoneNumber: Hx
              } : Hx, "session" in hx) {
              const Hx = hx.session;
              if ("phoneNumber" in hx) {
                Fx("enroll" === Hx.type, xx, "internal-error");
                const Ox = await
                function(xx, Hx) {
                  return px(xx, "POST", "/v2/accounts/mfaEnrollment:start", ex(xx, Hx))
                }(xx, {
                  idToken: Hx.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: hx.phoneNumber,
                    recaptchaToken: Kx
                  }
                });
                return Ox.phoneSessionInfo.sessionInfo
              } {
                Fx("signin" === Hx.type, xx, "internal-error");
                const Ox = (null === (rx = hx.multiFactorHint) || void 0 === rx ? void 0 : rx.uid) || hx.multiFactorUid;
                Fx(Ox, xx, "missing-multi-factor-info");
                const cx = await
                function(xx, Hx) {
                  return px(xx, "POST", "/v2/accounts/mfaSignIn:start", ex(xx, Hx))
                }(xx, {
                  mfaPendingCredential: Hx.credential,
                  mfaEnrollmentId: Ox,
                  phoneSignInInfo: {
                    recaptchaToken: Kx
                  }
                });
                return cx.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: Hx
              } = await async function(xx, Hx) {
                return px(xx, "POST", "/v1/accounts:sendVerificationCode", ex(xx, Hx))
              }(xx, {
                phoneNumber: hx.phoneNumber,
                recaptchaToken: Kx
              });
              return Hx
            }
          } finally {
            Ox._reset()
          }
        }
        async function xK(xx, Hx) {
          await AO((0, rx.I)(xx), Hx)
        }
        class HK {
          constructor(xx) {
            this.providerId = HK.PROVIDER_ID, this.auth = QH(xx)
          }
          verifyPhoneNumber(xx, Hx) {
            return vr(this.auth, xx, (0, rx.I)(Hx))
          }
          static credential(xx, Hx) {
            return CH._fromVerification(xx, Hx)
          }
          static credentialFromResult(xx) {
            const Hx = xx;
            return HK.credentialFromTaggedObject(Hx)
          }
          static credentialFromError(xx) {
            return HK.credentialFromTaggedObject(xx.customData || {})
          }
          static credentialFromTaggedObject(xx) {
            let {
              _tokenResponse: Hx
            } = xx;
            if (!Hx) return null;
            const {
              phoneNumber: Ox,
              temporaryProof: rx
            } = Hx;
            return Ox && rx ? CH._fromTokenResponse(Ox, rx) : null
          }
        }

        function OK(xx, Hx) {
          return Hx ? hH(Hx) : (Fx(xx._popupRedirectResolver, xx, "argument-error"), xx._popupRedirectResolver)
        }
        HK.PROVIDER_ID = "phone", HK.PHONE_SIGN_IN_METHOD = "phone";
        class rK extends pH {
          constructor(xx) {
            super("custom", "custom"), this.params = xx
          }
          _getIdTokenResponse(xx) {
            return BH(xx, this._buildIdpRequest())
          }
          _linkToIdToken(xx, Hx) {
            return BH(xx, this._buildIdpRequest(Hx))
          }
          _getReauthenticationResolver(xx) {
            return BH(xx, this._buildIdpRequest())
          }
          _buildIdpRequest(xx) {
            const Hx = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return xx && (Hx.idToken = xx), Hx
          }
        }

        function KK(xx) {
          return aO(xx.auth, new rK(xx), xx.bypassAuthState)
        }

        function hK(xx) {
          const {
            auth: Hx,
            user: Ox
          } = xx;
          return Fx(Ox, Hx, "internal-error"), TO(Ox, new rK(xx), xx.bypassAuthState)
        }
        async function cK(xx) {
          const {
            auth: Hx,
            user: Ox
          } = xx;
          return Fx(Ox, Hx, "internal-error"), AO(Ox, new rK(xx), xx.bypassAuthState)
        }
        class JK {
          constructor(xx, Hx, Ox, rx) {
            let Kx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = xx, this.resolver = Ox, this.user = rx, this.bypassAuthState = Kx, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(Hx) ? Hx : [Hx]
          }
          execute() {
            return new Promise((async (xx, Hx) => {
              this.pendingPromise = {
                resolve: xx,
                reject: Hx
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (Ox) {
                this.reject(Ox)
              }
            }))
          }
          async onAuthEvent(xx) {
            const {
              urlResponse: Hx,
              sessionId: Ox,
              postBody: rx,
              tenantId: Kx,
              error: hx,
              type: cx
            } = xx;
            if (hx) return void this.reject(hx);
            const Jx = {
              auth: this.auth,
              requestUri: Hx,
              sessionId: Ox,
              tenantId: Kx || void 0,
              postBody: rx || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(cx)(Jx))
            } catch (tx) {
              this.reject(tx)
            }
          }
          onError(xx) {
            this.reject(xx)
          }
          getIdpTask(xx) {
            switch (xx) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return KK;
              case "linkViaPopup":
              case "linkViaRedirect":
                return cK;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return hK;
              default:
                ax(this.auth, "internal-error")
            }
          }
          resolve(xx) {
            dx(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(xx), this.unregisterAndCleanUp()
          }
          reject(xx) {
            dx(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(xx), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const tK = new Qx(2e3, 1e4);
        async function SK(xx, Hx, Ox) {
          const rx = QH(xx);
          Wx(xx, Hx, xO);
          const Kx = OK(rx, Ox);
          return new iK(rx, "signInViaPopup", Hx, Kx).executeNotNull()
        }
        async function DK(xx, Hx, Ox) {
          const Kx = (0, rx.I)(xx);
          Wx(Kx.auth, Hx, xO);
          const hx = OK(Kx.auth, Ox);
          return new iK(Kx.auth, "reauthViaPopup", Hx, hx, Kx).executeNotNull()
        }
        async function oK(xx, Hx, Ox) {
          const Kx = (0, rx.I)(xx);
          Wx(Kx.auth, Hx, xO);
          const hx = OK(Kx.auth, Ox);
          return new iK(Kx.auth, "linkViaPopup", Hx, hx, Kx).executeNotNull()
        }
        class iK extends JK {
          constructor(xx, Hx, Ox, rx, Kx) {
            super(xx, Hx, rx, Kx), this.provider = Ox, this.authWindow = null, this.pollId = null, iK.currentPopupAction && iK.currentPopupAction.cancel(), iK.currentPopupAction = this
          }
          async executeNotNull() {
            const xx = await this.execute();
            return Fx(xx, this.auth, "internal-error"), xx
          }
          async onExecution() {
            dx(1 === this.filter.length, "Popup operations only handle one event");
            const xx = Wr();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], xx), this.authWindow.associatedEvent = xx, this.resolver._originValidation(this.auth).catch((xx => {
              this.reject(xx)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (xx => {
              xx || this.reject(Px(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var xx;
            return (null === (xx = this.authWindow) || void 0 === xx ? void 0 : xx.associatedEvent) || null
          }
          cancel() {
            this.reject(Px(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, iK.currentPopupAction = null
          }
          pollUserCancellation() {
            const xx = () => {
              var Hx, Ox;
              (null === (Ox = null === (Hx = this.authWindow) || void 0 === Hx ? void 0 : Hx.window) || void 0 === Ox ? void 0 : Ox.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(Px(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(xx, tK.get())
            };
            xx()
          }
        }
        iK.currentPopupAction = null;
        const XK = "pendingRedirect",
          IK = new Map;
        class jK extends JK {
          constructor(xx, Hx) {
            super(xx, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], Hx, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let xx = IK.get(this.auth._key());
            if (!xx) {
              try {
                const Hx = await async function(xx, Hx) {
                  const Ox = TK(Hx),
                    rx = fK(xx);
                  if (!await rx._isAvailable()) return !1;
                  const Kx = "true" === await rx._get(Ox);
                  return await rx._remove(Ox), Kx
                }(this.resolver, this.auth) ? await super.execute() : null;
                xx = () => Promise.resolve(Hx)
              } catch (Hx) {
                xx = () => Promise.reject(Hx)
              }
              IK.set(this.auth._key(), xx)
            }
            return this.bypassAuthState || IK.set(this.auth._key(), (() => Promise.resolve(null))), xx()
          }
          async onAuthEvent(xx) {
            if ("signInViaRedirect" === xx.type) return super.onAuthEvent(xx);
            if ("unknown" !== xx.type) {
              if (xx.eventId) {
                const Hx = await this.auth._redirectUserForId(xx.eventId);
                if (Hx) return this.user = Hx, super.onAuthEvent(xx);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function NK(xx, Hx) {
          return fK(xx)._set(TK(Hx), "true")
        }

        function AK(xx, Hx) {
          IK.set(xx._key(), Hx)
        }

        function fK(xx) {
          return hH(xx._redirectPersistence)
        }

        function TK(xx) {
          return tH(XK, xx.config.apiKey, xx.name)
        }

        function aK(xx, Hx, Ox) {
          return async function(xx, Hx, Ox) {
            const rx = QH(xx);
            Wx(xx, Hx, xO), await rx._initializationPromise;
            const Kx = OK(rx, Ox);
            return await NK(Kx, rx), Kx._openRedirect(rx, Hx, "signInViaRedirect")
          }(xx, Hx, Ox)
        }

        function PK(xx, Hx, Ox) {
          return async function(xx, Hx, Ox) {
            const Kx = (0, rx.I)(xx);
            Wx(Kx.auth, Hx, xO), await Kx.auth._initializationPromise;
            const hx = OK(Kx.auth, Ox);
            await NK(hx, Kx.auth);
            const cx = await FK(Kx);
            return hx._openRedirect(Kx.auth, Hx, "reauthViaRedirect", cx)
          }(xx, Hx, Ox)
        }

        function zK(xx, Hx, Ox) {
          return async function(xx, Hx, Ox) {
            const Kx = (0, rx.I)(xx);
            Wx(Kx.auth, Hx, xO), await Kx.auth._initializationPromise;
            const hx = OK(Kx.auth, Ox);
            await fO(!1, Kx, Hx.providerId), await NK(hx, Kx.auth);
            const cx = await FK(Kx);
            return hx._openRedirect(Kx.auth, Hx, "linkViaRedirect", cx)
          }(xx, Hx, Ox)
        }
        async function WK(xx, Hx) {
          return await QH(xx)._initializationPromise, YK(xx, Hx, !1)
        }
        async function YK(xx, Hx) {
          let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const rx = QH(xx),
            Kx = OK(rx, Hx),
            hx = new jK(rx, Kx, Ox),
            cx = await hx.execute();
          return cx && !Ox && (delete cx.user._redirectEventId, await rx._persistUserIfCurrent(cx.user), await rx._setRedirectUser(null, Hx)), cx
        }
        async function FK(xx) {
          const Hx = Wr(`${xx.uid}:::`);
          return xx._redirectEventId = Hx, await xx.auth._setRedirectUser(xx), await xx.auth._persistUserIfCurrent(xx), Hx
        }
        class uK {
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
            let Hx = !1;
            return this.consumers.forEach((Ox => {
              this.isEventForConsumer(xx, Ox) && (Hx = !0, this.sendToConsumer(xx, Ox), this.saveEventToCache(xx))
            })), this.hasHandledPotentialRedirect || ! function(xx) {
              switch (xx.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return GK(xx);
                default:
                  return !1
              }
            }(xx) || (this.hasHandledPotentialRedirect = !0, Hx || (this.queuedRedirectEvent = xx, Hx = !0)), Hx
          }
          sendToConsumer(xx, Hx) {
            var Ox;
            if (xx.error && !GK(xx)) {
              const rx = (null === (Ox = xx.error.code) || void 0 === Ox ? void 0 : Ox.split("auth/")[1]) || "internal-error";
              Hx.onError(Px(this.auth, rx))
            } else Hx.onAuthEvent(xx)
          }
          isEventForConsumer(xx, Hx) {
            const Ox = null === Hx.eventId || !!xx.eventId && xx.eventId === Hx.eventId;
            return Hx.filter.includes(xx.type) && Ox
          }
          hasEventBeenHandled(xx) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(dK(xx))
          }
          saveEventToCache(xx) {
            this.cachedEventUids.add(dK(xx)), this.lastProcessedEventTime = Date.now()
          }
        }

        function dK(xx) {
          return [xx.type, xx.eventId, xx.sessionId, xx.tenantId].filter((xx => xx)).join("-")
        }

        function GK(xx) {
          let {
            type: Hx,
            error: Ox
          } = xx;
          return "unknown" === Hx && "auth/no-auth-event" === (null === Ox || void 0 === Ox ? void 0 : Ox.code)
        }
        const bK = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          MK = /^https?/;
        async function QK(xx) {
          if (xx.config.emulator) return;
          const {
            authorizedDomains: Hx
          } = await async function(xx) {
            return px(xx, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(xx);
          for (const rx of Hx) try {
            if (mK(rx)) return
          } catch (Ox) {}
          ax(xx, "unauthorized-domain")
        }

        function mK(xx) {
          const Hx = Gx(),
            {
              protocol: Ox,
              hostname: rx
            } = new URL(Hx);
          if (xx.startsWith("chrome-extension://")) {
            const Kx = new URL(xx);
            return "" === Kx.hostname && "" === rx ? "chrome-extension:" === Ox && xx.replace("chrome-extension://", "") === Hx.replace("chrome-extension://", "") : "chrome-extension:" === Ox && Kx.hostname === rx
          }
          if (!MK.test(Ox)) return !1;
          if (bK.test(xx)) return rx === xx;
          const Kx = xx.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + Kx + "|" + Kx + ")$", "i").test(rx)
        }
        const sK = new Qx(3e4, 6e4);

        function nK() {
          const xx = Fr().___jsl;
          if (null === xx || void 0 === xx ? void 0 : xx.H)
            for (const Hx of Object.keys(xx.H))
              if (xx.H[Hx].r = xx.H[Hx].r || [], xx.H[Hx].L = xx.H[Hx].L || [], xx.H[Hx].r = [...xx.H[Hx].L], xx.CP)
                for (let Ox = 0; Ox < xx.CP.length; Ox++) xx.CP[Ox] = null
        }
        let lK = null;

        function eK(xx) {
          return lK = lK || function(xx) {
            return new Promise(((Hx, Ox) => {
              var rx, Kx, hx;

              function cx() {
                nK(), gapi.load("gapi.iframes", {
                  callback: () => {
                    Hx(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    nK(), Ox(Px(xx, "network-request-failed"))
                  },
                  timeout: sK.get()
                })
              }
              if (null === (Kx = null === (rx = Fr().gapi) || void 0 === rx ? void 0 : rx.iframes) || void 0 === Kx ? void 0 : Kx.Iframe) Hx(gapi.iframes.getContext());
              else {
                if (!(null === (hx = Fr().gapi) || void 0 === hx ? void 0 : hx.load)) {
                  const Hx = uH("iframefcb");
                  return Fr()[Hx] = () => {
                    gapi.load ? cx() : Ox(Px(xx, "network-request-failed"))
                  }, FH(`https://apis.google.com/js/api.js?onload=${Hx}`).catch((xx => Ox(xx)))
                }
                cx()
              }
            })).catch((xx => {
              throw lK = null, xx
            }))
          }(xx), lK
        }
        const pK = new Qx(5e3, 15e3),
          EK = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          RK = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function UK(xx) {
          const Hx = xx.config;
          Fx(Hx.authDomain, xx, "auth-domain-config-required");
          const Ox = Hx.emulator ? mx(Hx, "emulator/auth/iframe") : `https://${xx.config.authDomain}/__/auth/iframe`,
            hx = {
              apiKey: Hx.apiKey,
              appName: xx.name,
              v: Kx.g
            },
            cx = RK.get(xx.config.apiHost);
          cx && (hx.eid = cx);
          const Jx = xx._getFrameworks();
          return Jx.length && (hx.fw = Jx.join(",")), `${Ox}?${(0,rx.$)(hx).slice(1)}`
        }
        const qK = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class LK {
          constructor(xx) {
            this.window = xx, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (xx) {}
          }
        }

        function VK(xx, Hx, Ox) {
          let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            hx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const cx = Math.max((window.screen.availHeight - hx) / 2, 0).toString(),
            Jx = Math.max((window.screen.availWidth - Kx) / 2, 0).toString();
          let tx = "";
          const Sx = Object.assign(Object.assign({}, qK), {
              width: Kx.toString(),
              height: hx.toString(),
              top: cx,
              left: Jx
            }),
            Dx = (0, rx.K)().toLowerCase();
          Ox && (tx = XH(Dx) ? "_blank" : Ox), oH(Dx) && (Hx = Hx || "http://localhost", Sx.scrollbars = "yes");
          const ox = Object.entries(Sx).reduce(((xx, Hx) => {
            let [Ox, rx] = Hx;
            return `${xx}${Ox}=${rx},`
          }), "");
          if (function() {
              var xx;
              return fH(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, rx.K)()) && !!(null === (xx = window.navigator) || void 0 === xx ? void 0 : xx.standalone)
            }(Dx) && "_self" !== tx) return function(xx, Hx) {
            const Ox = document.createElement("a");
            Ox.href = xx, Ox.target = Hx;
            const rx = document.createEvent("MouseEvent");
            rx.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), Ox.dispatchEvent(rx)
          }(Hx || "", tx), new LK(null);
          const ix = window.open(Hx || "", tx, ox);
          Fx(ix, xx, "popup-blocked");
          try {
            ix.focus()
          } catch (Xx) {}
          return new LK(ix)
        }
        const wK = "__/auth/handler",
          BK = "emulator/auth/handler",
          ZK = encodeURIComponent("fac");
        async function gK(xx, Hx, Ox, hx, cx, Jx) {
            Fx(xx.config.authDomain, xx, "auth-domain-config-required"), Fx(xx.config.apiKey, xx, "invalid-api-key");
            const tx = {
              apiKey: xx.config.apiKey,
              appName: xx.name,
              authType: Ox,
              redirectUrl: hx,
              v: Kx.g,
              eventId: cx
            };
            if (Hx instanceof xO) {
              Hx.setDefaultLanguage(xx.languageCode), tx.providerId = Hx.providerId || "", (0, rx.N)(Hx.getCustomParameters()) || (tx.customParameters = JSON.stringify(Hx.getCustomParameters()));
              for (const [xx, Hx] of Object.entries(Jx || {})) tx[xx] = Hx
            }
            if (Hx instanceof HO) {
              const xx = Hx.getScopes().filter((xx => "" !== xx));
              xx.length > 0 && (tx.scopes = xx.join(","))
            }
            xx.tenantId && (tx.tid = xx.tenantId);
            const Sx = tx;
            for (const rx of Object.keys(Sx)) void 0 === Sx[rx] && delete Sx[rx];
            const Dx = await xx._getAppCheckToken(),
              ox = Dx ? `#${ZK}=${encodeURIComponent(Dx)}` : "";
            return `${function(xx){let{config:Hx}=xx;if(!Hx.emulator)return`
            https: //${Hx.authDomain}/${wK}`;return mx(Hx,BK)}(xx)}?${(0,rx.$)(Sx).slice(1)}${ox}`}const CK="webStorageSupport";const kK=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Pr,this._completeRedirectFn=YK,this._overrideRedirectResult=AK}async _openPopup(xx,Hx,Ox,rx){var Kx;dx(null===(Kx=this.eventManagers[xx._key()])||void 0===Kx?void 0:Kx.manager,"_initialize() not called before _openPopup()");return VK(xx,await gK(xx,Hx,Ox,Gx(),rx),Wr())}async _openRedirect(xx,Hx,Ox,rx){await this._originValidation(xx);return function(xx){Fr().location.href=xx}(await gK(xx,Hx,Ox,Gx(),rx)),new Promise((()=>{}))}_initialize(xx){const Hx=xx._key();if(this.eventManagers[Hx]){const{manager:xx,promise:Ox}=this.eventManagers[Hx];return xx?Promise.resolve(xx):(dx(Ox,"If manager is not set, promise should be"),Ox)}const Ox=this.initAndGetManager(xx);return this.eventManagers[Hx]={promise:Ox},Ox.catch((()=>{delete this.eventManagers[Hx]})),Ox}async initAndGetManager(xx){const Hx=await async function(xx){const Hx=await eK(xx),Ox=Fr().gapi;return Fx(Ox,xx,"internal-error"),Hx.open({where:document.body,url:UK(xx),messageHandlersFilter:Ox.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:EK,dontclear:!0},(Hx=>new Promise((async(Ox,rx)=>{await Hx.restyle({setHideOnLeave:!1});const Kx=Px(xx,"network-request-failed"),hx=Fr().setTimeout((()=>{rx(Kx)}),pK.get());function cx(){Fr().clearTimeout(hx),Ox(Hx)}Hx.ping(cx).then(cx,(()=>{rx(Kx)}))}))))}(xx),Ox=new uK(xx);return Hx.register("authEvent",(Hx=>{Fx(null===Hx||void 0===Hx?void 0:Hx.authEvent,xx,"invalid-auth-event");return{status:Ox.onEvent(Hx.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[xx._key()]={manager:Ox},this.iframes[xx._key()]=Hx,Ox}_isIframeWebStorageSupported(xx,Hx){this.iframes[xx._key()].send(CK,{type:CK},(Ox=>{var rx;const Kx=null===(rx=null===Ox||void 0===Ox?void 0:Ox[0])||void 0===rx?void 0:rx[CK];void 0!==Kx&&Hx(!!Kx),ax(xx,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(xx){const Hx=xx._key();return this.originValidationPromises[Hx]||(this.originValidationPromises[Hx]=QK(xx)),this.originValidationPromises[Hx]}get _shouldInitProactively(){return TH()||iH()||fH()}};class yK{constructor(xx){this.factorId=xx}_process(xx,Hx,Ox){switch(Hx.type){case"enroll":return this._finalizeEnroll(xx,Hx.credential,Ox);case"signin":return this._finalizeSignIn(xx,Hx.credential);default:return ux("unexpected MultiFactorSessionType")}}}class vK extends yK{constructor(xx){super("phone"),this.credential=xx}static _fromCredential(xx){return new vK(xx)}_finalizeEnroll(xx,Hx,Ox){return function(xx,Hx){return px(xx,"POST","/v2/accounts/mfaEnrollment:finalize",ex(xx,Hx))}(xx,{idToken:Hx,displayName:Ox,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(xx,Hx){return function(xx,Hx){return px(xx,"POST","/v2/accounts/mfaSignIn:finalize",ex(xx,Hx))}(xx,{mfaPendingCredential:Hx,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class xh{constructor(){}static assertion(xx){return vK._fromCredential(xx)}}xh.FACTOR_ID="phone";class Hh{static assertionForEnrollment(xx,Hx){return Oh._fromSecret(xx,Hx)}static assertionForSignIn(xx,Hx){return Oh._fromEnrollmentId(xx,Hx)}static async generateSecret(xx){const Hx=xx;Fx("undefined"!==typeof Hx.auth,"internal-error");const Ox=await(rx=Hx.auth,Kx={idToken:Hx.credential,totpEnrollmentInfo:{}},px(rx,"POST","/v2/accounts/mfaEnrollment:start",ex(rx,Kx)));var rx,Kx;return rh._fromStartTotpMfaEnrollmentResponse(Ox,Hx.auth)}}Hh.FACTOR_ID="totp";class Oh extends yK{constructor(xx,Hx,Ox){super("totp"),this.otp=xx,this.enrollmentId=Hx,this.secret=Ox}static _fromSecret(xx,Hx){return new Oh(Hx,void 0,xx)}static _fromEnrollmentId(xx,Hx){return new Oh(Hx,xx)}async _finalizeEnroll(xx,Hx,Ox){return Fx("undefined"!==typeof this.secret,xx,"argument-error"),function(xx,Hx){return px(xx,"POST","/v2/accounts/mfaEnrollment:finalize",ex(xx,Hx))}(xx,{idToken:Hx,displayName:Ox,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(xx,Hx){Fx(void 0!==this.enrollmentId&&void 0!==this.otp,xx,"argument-error");const Ox={verificationCode:this.otp};return function(xx,Hx){return px(xx,"POST","/v2/accounts/mfaSignIn:finalize",ex(xx,Hx))}(xx,{mfaPendingCredential:Hx,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:Ox})}}class rh{constructor(xx,Hx,Ox,rx,Kx,hx,cx){this.sessionInfo=hx,this.auth=cx,this.secretKey=xx,this.hashingAlgorithm=Hx,this.codeLength=Ox,this.codeIntervalSeconds=rx,this.enrollmentCompletionDeadline=Kx}static _fromStartTotpMfaEnrollmentResponse(xx,Hx){return new rh(xx.totpSessionInfo.sharedSecretKey,xx.totpSessionInfo.hashingAlgorithm,xx.totpSessionInfo.verificationCodeLength,xx.totpSessionInfo.periodSec,new Date(xx.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),xx.totpSessionInfo.sessionInfo,Hx)}_makeTotpVerificationInfo(xx){return{sessionInfo:this.sessionInfo,verificationCode:xx}}generateQrCodeUrl(xx,Hx){var Ox;let rx=!1;return(Kh(xx)||Kh(Hx))&&(rx=!0),rx&&(Kh(xx)&&(xx=(null===(Ox=this.auth.currentUser)||void 0===Ox?void 0:Ox.email)||"unknownuser"),Kh(Hx)&&(Hx=this.auth.name)),`otpauth://totp/${Hx}:${xx}?secret=${this.secretKey}&issuer=${Hx}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function Kh(xx){return"undefined"===typeof xx||0===(null===xx||void 0===xx?void 0:xx.length)}var hh="@firebase/auth",ch="0.23.2";class Jh{constructor(xx){this.auth=xx,this.internalListeners=new Map}getUid(){var xx;return this.assertAuthConfigured(),(null===(xx=this.auth.currentUser)||void 0===xx?void 0:xx.uid)||null}async getToken(xx){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(xx)}}addAuthTokenListener(xx){if(this.assertAuthConfigured(),this.internalListeners.has(xx))return;const Hx=this.auth.onIdTokenChanged((Hx=>{xx((null===Hx||void 0===Hx?void 0:Hx.stsTokenManager.accessToken)||null)}));this.internalListeners.set(xx,Hx),this.updateProactiveRefresh()}removeAuthTokenListener(xx){this.assertAuthConfigured();const Hx=this.internalListeners.get(xx);Hx&&(this.internalListeners.delete(xx),Hx(),this.updateProactiveRefresh())}assertAuthConfigured(){Fx(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const th=(0,rx.G)("authIdTokenMaxAge")||300;let Sh=null;const Dh=xx=>async Hx=>{const Ox=Hx&&await Hx.getIdTokenResult(),rx=Ox&&((new Date).getTime()-Date.parse(Ox.issuedAtTime))/1e3;if(rx&&rx>th)return;const Kx=null===Ox||void 0===Ox?void 0:Ox.token;Sh!==Kx&&(Sh=Kx,await fetch(xx,{method:Kx?"POST":"DELETE",headers:Kx?{Authorization:`Bearer ${Kx}`}:{}}))};function oh(){let xx=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,Kx.H)();const Hx=(0,Kx.x)(xx,"auth");if(Hx.isInitialized())return Hx.getImmediate();const Ox=sH(xx,{popupRedirectResolver:kK,persistence:[er,Tr,Pr]}),hx=(0,rx.G)("authTokenSyncURL");if(hx){const xx=Dh(hx);Kr(Ox,xx,(()=>xx(Ox.currentUser))),rr(Ox,(Hx=>xx(Hx)))}const cx=(0,rx.F)("auth");return cx&&nH(Ox,`http://${cx}`),Ox}var ih;ih="Browser",(0,Kx.y)(new Jx.g("auth",((xx,Hx)=>{let{options:Ox}=Hx;const rx=xx.getProvider("app").getImmediate(),Kx=xx.getProvider("heartbeat"),hx=xx.getProvider("app-check-internal"),{apiKey:cx,authDomain:Jx}=rx.options;Fx(cx&&!cx.includes(":"),"invalid-api-key",{appName:rx.name});const tx={apiKey:cx,authDomain:Jx,clientPlatform:ih,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:aH(ih)},Sx=new MH(rx,Kx,hx,tx);return function(xx,Hx){const Ox=(null===Hx||void 0===Hx?void 0:Hx.persistence)||[],rx=(Array.isArray(Ox)?Ox:[Ox]).map(hH);(null===Hx||void 0===Hx?void 0:Hx.errorMap)&&xx._updateErrorMap(Hx.errorMap),xx._initializeWithPersistence(rx,null===Hx||void 0===Hx?void 0:Hx.popupRedirectResolver)}(Sx,Ox),Sx}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((xx,Hx,Ox)=>{xx.getProvider("auth-internal").initialize()}))),(0,Kx.y)(new Jx.g("auth-internal",(xx=>(xx=>new Jh(xx))(QH(xx.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,Kx.N)(hh,ch,function(xx){switch(xx){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(ih)),(0,Kx.N)(hh,ch,"esm2017")}};Object.freeze(modules);for(const xx in modules)Object.freeze(modules[xx]);