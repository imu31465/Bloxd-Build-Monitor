/*! For license information please see 0b7cto.339.4b621443.chunk.js.LICENSE.txt */
export const id = 339;
export const ids = [339];
export const modules = {
    44625: (xx, px, gx) => {
        gx.r(px), gx.d(px, {
          ActionCodeOperation: () => ax,
          ActionCodeURL: () => Rp,
          AuthCredential: () => Wp,
          AuthErrorCodes: () => cx,
          EmailAuthCredential: () => ip,
          EmailAuthProvider: () => xg,
          FacebookAuthProvider: () => Pg,
          FactorId: () => fx,
          GithubAuthProvider: () => bg,
          GoogleAuthProvider: () => Ug,
          OAuthCredential: () => mp,
          OAuthProvider: () => Zg,
          OperationType: () => sx,
          PhoneAuthCredential: () => jp,
          PhoneAuthProvider: () => gP,
          PhoneMultiFactorGenerator: () => pU,
          ProviderId: () => zx,
          RecaptchaVerifier: () => mZ,
          SAMLAuthProvider: () => fg,
          SignInMethod: () => kx,
          TotpMultiFactorGenerator: () => gU,
          TotpSecret: () => PU,
          TwitterAuthProvider: () => zg,
          applyActionCode: () => yg,
          beforeAuthStateChanged: () => UZ,
          browserLocalPersistence: () => YZ,
          browserPopupRedirectResolver: () => RP,
          browserSessionPersistence: () => hZ,
          checkActionCode: () => Dg,
          confirmPasswordReset: () => Xg,
          connectAuthEmulator: () => Jp,
          createUserWithEmailAndPassword: () => Qg,
          debugErrorMap: () => Nx,
          deleteUser: () => kZ,
          fetchSignInMethodsForEmail: () => Vg,
          getAdditionalUserInfo: () => pZ,
          getAuth: () => aU,
          getIdToken: () => ux,
          getIdTokenResult: () => ix,
          getMultiFactorResolver: () => wZ,
          getRedirectResult: () => oP,
          inMemoryPersistence: () => Fp,
          indexedDBLocalPersistence: () => WZ,
          initializeAuth: () => Dp,
          initializeRecaptchaConfig: () => ZZ,
          isSignInWithEmailLink: () => tg,
          linkWithCredential: () => ng,
          linkWithPhoneNumber: () => RZ,
          linkWithPopup: () => aP,
          linkWithRedirect: () => nP,
          multiFactor: () => IZ,
          onAuthStateChanged: () => bZ,
          onIdTokenChanged: () => PZ,
          parseActionCodeURL: () => Ap,
          prodErrorMap: () => lx,
          reauthenticateWithCredential: () => og,
          reauthenticateWithPhoneNumber: () => AZ,
          reauthenticateWithPopup: () => sP,
          reauthenticateWithRedirect: () => hP,
          reload: () => xp,
          sendEmailVerification: () => Mg,
          sendPasswordResetEmail: () => eg,
          sendSignInLinkToEmail: () => Wg,
          setPersistence: () => gZ,
          signInAnonymously: () => wg,
          signInWithCredential: () => hg,
          signInWithCustomToken: () => Lg,
          signInWithEmailAndPassword: () => Kg,
          signInWithEmailLink: () => Og,
          signInWithPhoneNumber: () => jZ,
          signInWithPopup: () => kP,
          signInWithRedirect: () => qP,
          signOut: () => zZ,
          unlink: () => cg,
          updateCurrentUser: () => fZ,
          updateEmail: () => ug,
          updatePassword: () => ig,
          updatePhoneNumber: () => pP,
          updateProfile: () => Sg,
          useDeviceLanguage: () => FZ,
          verifyBeforeUpdateEmail: () => Gg,
          verifyPasswordResetCode: () => Jg
        });
        var Zx = gx(44612),
          Px = gx(44601);

        function Ux(xx, px) {
          var gx = {};
          for (var Zx in xx) Object.prototype.hasOwnProperty.call(xx, Zx) && px.indexOf(Zx) < 0 && (gx[Zx] = xx[Zx]);
          if (null != xx && "function" === typeof Object.getOwnPropertySymbols) {
            var Px = 0;
            for (Zx = Object.getOwnPropertySymbols(xx); Px < Zx.length; Px++) px.indexOf(Zx[Px]) < 0 && Object.prototype.propertyIsEnumerable.call(xx, Zx[Px]) && (gx[Zx[Px]] = xx[Zx[Px]])
          }
          return gx
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var bx = gx(44614),
          Fx = gx(44603);
        const fx = {
            PHONE: "phone",
            TOTP: "totp"
          },
          zx = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          kx = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          sx = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          ax = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function wx() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const Nx = function() {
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
          lx = wx,
          Ix = new Zx.e("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          cx = {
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
          vx = new bx.e("@firebase/auth");

        function dx(xx) {
          if (vx.logLevel <= bx.c.ERROR) {
            for (var px = arguments.length, gx = new Array(px > 1 ? px - 1 : 0), Zx = 1; Zx < px; Zx++) gx[Zx - 1] = arguments[Zx];
            vx.error(`Auth (${Px.e}): ${xx}`, ...gx)
          }
        }

        function Yx(xx) {
          for (var px = arguments.length, gx = new Array(px > 1 ? px - 1 : 0), Zx = 1; Zx < px; Zx++) gx[Zx - 1] = arguments[Zx];
          throw ox(xx, ...gx)
        }

        function qx(xx) {
          for (var px = arguments.length, gx = new Array(px > 1 ? px - 1 : 0), Zx = 1; Zx < px; Zx++) gx[Zx - 1] = arguments[Zx];
          return ox(xx, ...gx)
        }

        function hx(xx, px, gx) {
          const Px = Object.assign(Object.assign({}, lx()), {
            [px]: gx
          });
          return new Zx.e("auth", "Firebase", Px).create(px, {
            appName: xx.name
          })
        }

        function nx(xx, px, gx) {
          if (!(px instanceof gx)) throw gx.name !== px.constructor.name && Yx(xx, "argument-error"), hx(xx, "argument-error", `Type of ${px.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function ox(xx) {
          for (var px = arguments.length, gx = new Array(px > 1 ? px - 1 : 0), Zx = 1; Zx < px; Zx++) gx[Zx - 1] = arguments[Zx];
          if ("string" !== typeof xx) {
            const px = gx[0],
              Zx = [...gx.slice(1)];
            return Zx[0] && (Zx[0].appName = xx.name), xx._errorFactory.create(px, ...Zx)
          }
          return Ix.create(xx, ...gx)
        }

        function Lx(xx, px) {
          if (!xx) {
            for (var gx = arguments.length, Zx = new Array(gx > 2 ? gx - 2 : 0), Px = 2; Px < gx; Px++) Zx[Px - 2] = arguments[Px];
            throw ox(px, ...Zx)
          }
        }

        function Tx(xx) {
          const px = "INTERNAL ASSERTION FAILED: " + xx;
          throw dx(px), new Error(px)
        }

        function Cx(xx, px) {
          xx || Tx(px)
        }

        function Hx() {
          var xx;
          return "undefined" !== typeof self && (null === (xx = self.location) || void 0 === xx ? void 0 : xx.href) || ""
        }

        function Bx() {
          return "http:" === ex() || "https:" === ex()
        }

        function ex() {
          var xx;
          return "undefined" !== typeof self && (null === (xx = self.location) || void 0 === xx ? void 0 : xx.protocol) || null
        }
        class Xx {
          constructor(xx, px) {
            this.shortDelay = xx, this.longDelay = px, Cx(px > xx, "Short delay should be less than long delay!"), this.isMobile = (0, Zx.W)() || (0, Zx.X)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (Bx() || (0, Zx.M)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function yx(xx, px) {
          Cx(xx.emulator, "Emulator should always be set here");
          const {
            url: gx
          } = xx.emulator;
          return px ? `${gx}${px.startsWith("/")?px.slice(1):px}` : gx
        }
        class Dx {
          static initialize(xx, px, gx) {
            this.fetchImpl = xx, px && (this.headersImpl = px), gx && (this.responseImpl = gx)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void Tx("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void Tx("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void Tx("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const Jx = {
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
          Qx = new Xx(3e4, 6e4);

        function Kx(xx, px) {
          return xx.tenantId && !px.tenantId ? Object.assign(Object.assign({}, px), {
            tenantId: xx.tenantId
          }) : px
        }
        async function Wx(xx, px, gx, Px) {
          return tx(xx, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let Ux = {},
              bx = {};
            Px && ("GET" === px ? bx = Px : Ux = {
              body: JSON.stringify(Px)
            });
            const Fx = (0, Zx.$)(Object.assign({
                key: xx.config.apiKey
              }, bx)).slice(1),
              fx = await xx._getAdditionalHeaders();
            return fx["Content-Type"] = "application/json", xx.languageCode && (fx["X-Firebase-Locale"] = xx.languageCode), Dx.fetch()(Vx(xx, xx.config.apiHost, gx, Fx), Object.assign({
              method: px,
              headers: fx,
              referrerPolicy: "no-referrer"
            }, Ux))
          }))
        }
        async function tx(xx, px, gx) {
          xx._canInitEmulator = !1;
          const Px = Object.assign(Object.assign({}, Jx), px);
          try {
            const px = new Mx(xx),
              Zx = await Promise.race([gx(), px.promise]);
            px.clearNetworkTimeout();
            const Ux = await Zx.json();
            if ("needConfirmation" in Ux) throw Gx(xx, "account-exists-with-different-credential", Ux);
            if (Zx.ok && !("errorMessage" in Ux)) return Ux;
            {
              const px = Zx.ok ? Ux.errorMessage : Ux.error.message,
                [gx, bx] = px.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === gx) throw Gx(xx, "credential-already-in-use", Ux);
              if ("EMAIL_EXISTS" === gx) throw Gx(xx, "email-already-in-use", Ux);
              if ("USER_DISABLED" === gx) throw Gx(xx, "user-disabled", Ux);
              const Fx = Px[gx] || gx.toLowerCase().replace(/[_\s]+/g, "-");
              if (bx) throw hx(xx, Fx, bx);
              Yx(xx, Fx)
            }
          } catch (Ux) {
            if (Ux instanceof Zx.f) throw Ux;
            Yx(xx, "network-request-failed", {
              message: String(Ux)
            })
          }
        }
        async function Ox(xx, px, gx, Zx) {
          let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const Ux = await Wx(xx, px, gx, Zx, Px);
          return "mfaPendingCredential" in Ux && Yx(xx, "multi-factor-auth-required", {
            _serverResponse: Ux
          }), Ux
        }

        function Vx(xx, px, gx, Zx) {
          const Px = `${px}${gx}?${Zx}`;
          return xx.config.emulator ? yx(xx.config, Px) : `${xx.config.apiScheme}://${Px}`
        }
        class Mx {
          constructor(xx) {
            this.auth = xx, this.timer = null, this.promise = new Promise(((xx, px) => {
              this.timer = setTimeout((() => px(qx(this.auth, "network-request-failed"))), Qx.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function Gx(xx, px, gx) {
          const Zx = {
            appName: xx.name
          };
          gx.email && (Zx.email = gx.email), gx.phoneNumber && (Zx.phoneNumber = gx.phoneNumber);
          const Px = qx(xx, px, Zx);
          return Px.customData._tokenResponse = gx, Px
        }

        function Sx(xx) {
          if (xx) try {
            const px = new Date(Number(xx));
            if (!isNaN(px.getTime())) return px.toUTCString()
          } catch (px) {}
        }

        function ux(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, Zx.H)(xx).getIdToken(px)
        }
        async function ix(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const gx = (0, Zx.H)(xx),
            Px = await gx.getIdToken(px),
            Ux = mx(Px);
          Lx(Ux && Ux.exp && Ux.auth_time && Ux.iat, gx.auth, "internal-error");
          const bx = "object" === typeof Ux.firebase ? Ux.firebase : void 0,
            Fx = null === bx || void 0 === bx ? void 0 : bx.sign_in_provider;
          return {
            claims: Ux,
            token: Px,
            authTime: Sx(rx(Ux.auth_time)),
            issuedAtTime: Sx(rx(Ux.iat)),
            expirationTime: Sx(rx(Ux.exp)),
            signInProvider: Fx || null,
            signInSecondFactor: (null === bx || void 0 === bx ? void 0 : bx.sign_in_second_factor) || null
          }
        }

        function rx(xx) {
          return 1e3 * Number(xx)
        }

        function mx(xx) {
          const [px, gx, Px] = xx.split(".");
          if (void 0 === px || void 0 === gx || void 0 === Px) return dx("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const xx = (0, Zx.i)(gx);
            return xx ? JSON.parse(xx) : (dx("Failed to decode base64 JWT payload"), null)
          } catch (Ux) {
            return dx("Caught error parsing JWT payload as JSON", null === Ux || void 0 === Ux ? void 0 : Ux.toString()), null
          }
        }
        async function Ex(xx, px) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return px;
          try {
            return await px
          } catch (gx) {
            throw gx instanceof Zx.f && function(xx) {
              let {
                code: px
              } = xx;
              return "auth/user-disabled" === px || "auth/user-token-expired" === px
            }(gx) && xx.auth.currentUser === xx && await xx.auth.signOut(), gx
          }
        }
        class jx {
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
            var px;
            if (xx) {
              const xx = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), xx
            } {
              this.errorBackoff = 3e4;
              const xx = (null !== (px = this.user.stsTokenManager.expirationTime) && void 0 !== px ? px : 0) - Date.now() - 3e5;
              return Math.max(0, xx)
            }
          }
          schedule() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const px = this.getInterval(xx);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), px)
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
        class Rx {
          constructor(xx, px) {
            this.createdAt = xx, this.lastLoginAt = px, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = Sx(this.lastLoginAt), this.creationTime = Sx(this.createdAt)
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
        async function Ax(xx) {
          var px;
          const gx = xx.auth,
            Zx = await xx.getIdToken(),
            Px = await Ex(xx, async function(xx, px) {
              return Wx(xx, "POST", "/v1/accounts:lookup", px)
            }(gx, {
              idToken: Zx
            }));
          Lx(null === Px || void 0 === Px ? void 0 : Px.users.length, gx, "internal-error");
          const bx = Px.users[0];
          xx._notifyReloadListener(bx);
          const Fx = (null === (px = bx.providerUserInfo) || void 0 === px ? void 0 : px.length) ? bx.providerUserInfo.map((xx => {
            var {
              providerId: px
            } = xx, gx = Ux(xx, ["providerId"]);
            return {
              providerId: px,
              uid: gx.rawId || "",
              displayName: gx.displayName || null,
              email: gx.email || null,
              phoneNumber: gx.phoneNumber || null,
              photoURL: gx.photoUrl || null
            }
          })) : [];
          const fx = (zx = xx.providerData, kx = Fx, [...zx.filter((xx => !kx.some((px => px.providerId === xx.providerId)))), ...kx]);
          var zx, kx;
          const sx = xx.isAnonymous,
            ax = !(xx.email && bx.passwordHash) && !(null === fx || void 0 === fx ? void 0 : fx.length),
            wx = !!sx && ax,
            Nx = {
              uid: bx.localId,
              displayName: bx.displayName || null,
              photoURL: bx.photoUrl || null,
              email: bx.email || null,
              emailVerified: bx.emailVerified || !1,
              phoneNumber: bx.phoneNumber || null,
              tenantId: bx.tenantId || null,
              providerData: fx,
              metadata: new Rx(bx.createdAt, bx.lastLoginAt),
              isAnonymous: wx
            };
          Object.assign(xx, Nx)
        }
        async function xp(xx) {
          const px = (0, Zx.H)(xx);
          await Ax(px), await px.auth._persistUserIfCurrent(px), px.auth._notifyListenersIfCurrent(px)
        }
        class pp {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(xx) {
            Lx(xx.idToken, "internal-error"), Lx("undefined" !== typeof xx.idToken, "internal-error"), Lx("undefined" !== typeof xx.refreshToken, "internal-error");
            const px = "expiresIn" in xx && "undefined" !== typeof xx.expiresIn ? Number(xx.expiresIn) : function(xx) {
              const px = mx(xx);
              return Lx(px, "internal-error"), Lx("undefined" !== typeof px.exp, "internal-error"), Lx("undefined" !== typeof px.iat, "internal-error"), Number(px.exp) - Number(px.iat)
            }(xx.idToken);
            this.updateTokensAndExpiration(xx.idToken, xx.refreshToken, px)
          }
          async getToken(xx) {
            let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return Lx(!this.accessToken || this.refreshToken, xx, "user-token-expired"), px || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(xx, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(xx, px) {
            const {
              accessToken: gx,
              refreshToken: Px,
              expiresIn: Ux
            } = await async function(xx, px) {
              const gx = await tx(xx, {}, (async () => {
                const gx = (0, Zx.$)({
                    grant_type: "refresh_token",
                    refresh_token: px
                  }).slice(1),
                  {
                    tokenApiHost: Px,
                    apiKey: Ux
                  } = xx.config,
                  bx = Vx(xx, Px, "/v1/token", `key=${Ux}`),
                  Fx = await xx._getAdditionalHeaders();
                return Fx["Content-Type"] = "application/x-www-form-urlencoded", Dx.fetch()(bx, {
                  method: "POST",
                  headers: Fx,
                  body: gx
                })
              }));
              return {
                accessToken: gx.access_token,
                expiresIn: gx.expires_in,
                refreshToken: gx.refresh_token
              }
            }(xx, px);
            this.updateTokensAndExpiration(gx, Px, Number(Ux))
          }
          updateTokensAndExpiration(xx, px, gx) {
            this.refreshToken = px || null, this.accessToken = xx || null, this.expirationTime = Date.now() + 1e3 * gx
          }
          static fromJSON(xx, px) {
            const {
              refreshToken: gx,
              accessToken: Zx,
              expirationTime: Px
            } = px, Ux = new pp;
            return gx && (Lx("string" === typeof gx, "internal-error", {
              appName: xx
            }), Ux.refreshToken = gx), Zx && (Lx("string" === typeof Zx, "internal-error", {
              appName: xx
            }), Ux.accessToken = Zx), Px && (Lx("number" === typeof Px, "internal-error", {
              appName: xx
            }), Ux.expirationTime = Px), Ux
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
            return Object.assign(new pp, this.toJSON())
          }
          _performRefresh() {
            return Tx("not implemented")
          }
        }

        function gp(xx, px) {
          Lx("string" === typeof xx || "undefined" === typeof xx, "internal-error", {
            appName: px
          })
        }
        class Zp {
          constructor(xx) {
            var {
              uid: px,
              auth: gx,
              stsTokenManager: Zx
            } = xx, Px = Ux(xx, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new jx(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = px, this.auth = gx, this.stsTokenManager = Zx, this.accessToken = Zx.accessToken, this.displayName = Px.displayName || null, this.email = Px.email || null, this.emailVerified = Px.emailVerified || !1, this.phoneNumber = Px.phoneNumber || null, this.photoURL = Px.photoURL || null, this.isAnonymous = Px.isAnonymous || !1, this.tenantId = Px.tenantId || null, this.providerData = Px.providerData ? [...Px.providerData] : [], this.metadata = new Rx(Px.createdAt || void 0, Px.lastLoginAt || void 0)
          }
          async getIdToken(xx) {
            const px = await Ex(this, this.stsTokenManager.getToken(this.auth, xx));
            return Lx(px, this.auth, "internal-error"), this.accessToken !== px && (this.accessToken = px, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), px
          }
          getIdTokenResult(xx) {
            return ix(this, xx)
          }
          reload() {
            return xp(this)
          }
          _assign(xx) {
            this !== xx && (Lx(this.uid === xx.uid, this.auth, "internal-error"), this.displayName = xx.displayName, this.photoURL = xx.photoURL, this.email = xx.email, this.emailVerified = xx.emailVerified, this.phoneNumber = xx.phoneNumber, this.isAnonymous = xx.isAnonymous, this.tenantId = xx.tenantId, this.providerData = xx.providerData.map((xx => Object.assign({}, xx))), this.metadata._copy(xx.metadata), this.stsTokenManager._assign(xx.stsTokenManager))
          }
          _clone(xx) {
            const px = new Zp(Object.assign(Object.assign({}, this), {
              auth: xx,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return px.metadata._copy(this.metadata), px
          }
          _onReload(xx) {
            Lx(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = xx, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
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
            let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              gx = !1;
            xx.idToken && xx.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(xx), gx = !0), px && await Ax(this), await this.auth._persistUserIfCurrent(this), gx && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const xx = await this.getIdToken();
            return await Ex(this, async function(xx, px) {
              return Wx(xx, "POST", "/v1/accounts:delete", px)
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
          static _fromJSON(xx, px) {
            var gx, Zx, Px, Ux, bx, Fx, fx, zx;
            const kx = null !== (gx = px.displayName) && void 0 !== gx ? gx : void 0,
              sx = null !== (Zx = px.email) && void 0 !== Zx ? Zx : void 0,
              ax = null !== (Px = px.phoneNumber) && void 0 !== Px ? Px : void 0,
              wx = null !== (Ux = px.photoURL) && void 0 !== Ux ? Ux : void 0,
              Nx = null !== (bx = px.tenantId) && void 0 !== bx ? bx : void 0,
              lx = null !== (Fx = px._redirectEventId) && void 0 !== Fx ? Fx : void 0,
              Ix = null !== (fx = px.createdAt) && void 0 !== fx ? fx : void 0,
              cx = null !== (zx = px.lastLoginAt) && void 0 !== zx ? zx : void 0,
              {
                uid: vx,
                emailVerified: dx,
                isAnonymous: Yx,
                providerData: qx,
                stsTokenManager: hx
              } = px;
            Lx(vx && hx, xx, "internal-error");
            const nx = pp.fromJSON(this.name, hx);
            Lx("string" === typeof vx, xx, "internal-error"), gp(kx, xx.name), gp(sx, xx.name), Lx("boolean" === typeof dx, xx, "internal-error"), Lx("boolean" === typeof Yx, xx, "internal-error"), gp(ax, xx.name), gp(wx, xx.name), gp(Nx, xx.name), gp(lx, xx.name), gp(Ix, xx.name), gp(cx, xx.name);
            const ox = new Zp({
              uid: vx,
              auth: xx,
              email: sx,
              emailVerified: dx,
              displayName: kx,
              isAnonymous: Yx,
              photoURL: wx,
              phoneNumber: ax,
              tenantId: Nx,
              stsTokenManager: nx,
              createdAt: Ix,
              lastLoginAt: cx
            });
            return qx && Array.isArray(qx) && (ox.providerData = qx.map((xx => Object.assign({}, xx)))), lx && (ox._redirectEventId = lx), ox
          }
          static async _fromIdTokenResponse(xx, px) {
            let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const Zx = new pp;
            Zx.updateFromServerResponse(px);
            const Px = new Zp({
              uid: px.localId,
              auth: xx,
              stsTokenManager: Zx,
              isAnonymous: gx
            });
            return await Ax(Px), Px
          }
        }
        const Pp = new Map;

        function Up(xx) {
          Cx(xx instanceof Function, "Expected a class definition");
          let px = Pp.get(xx);
          return px ? (Cx(px instanceof xx, "Instance stored in cache mismatched with class"), px) : (px = new xx, Pp.set(xx, px), px)
        }
        class bp {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(xx, px) {
            this.storage[xx] = px
          }
          async _get(xx) {
            const px = this.storage[xx];
            return void 0 === px ? null : px
          }
          async _remove(xx) {
            delete this.storage[xx]
          }
          _addListener(xx, px) {}
          _removeListener(xx, px) {}
        }
        bp.type = "NONE";
        const Fp = bp;

        function fp(xx, px, gx) {
          return `firebase:${xx}:${px}:${gx}`
        }
        class zp {
          constructor(xx, px, gx) {
            this.persistence = xx, this.auth = px, this.userKey = gx;
            const {
              config: Zx,
              name: Px
            } = this.auth;
            this.fullUserKey = fp(this.userKey, Zx.apiKey, Px), this.fullPersistenceKey = fp("persistence", Zx.apiKey, Px), this.boundEventHandler = px._onStorageEvent.bind(px), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(xx) {
            return this.persistence._set(this.fullUserKey, xx.toJSON())
          }
          async getCurrentUser() {
            const xx = await this.persistence._get(this.fullUserKey);
            return xx ? Zp._fromJSON(this.auth, xx) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(xx) {
            if (this.persistence === xx) return;
            const px = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = xx, px ? this.setCurrentUser(px) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(xx, px) {
            let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!px.length) return new zp(Up(Fp), xx, gx);
            const Zx = (await Promise.all(px.map((async xx => {
              if (await xx._isAvailable()) return xx
            })))).filter((xx => xx));
            let Px = Zx[0] || Up(Fp);
            const Ux = fp(gx, xx.config.apiKey, xx.name);
            let bx = null;
            for (const zx of px) try {
              const px = await zx._get(Ux);
              if (px) {
                const gx = Zp._fromJSON(xx, px);
                zx !== Px && (bx = gx), Px = zx;
                break
              }
            } catch (fx) {}
            const Fx = Zx.filter((xx => xx._shouldAllowMigration));
            return Px._shouldAllowMigration && Fx.length ? (Px = Fx[0], bx && await Px._set(Ux, bx.toJSON()), await Promise.all(px.map((async xx => {
              if (xx !== Px) try {
                await xx._remove(Ux)
              } catch (fx) {}
            }))), new zp(Px, xx, gx)) : new zp(Px, xx, gx)
          }
        }

        function kp(xx) {
          const px = xx.toLowerCase();
          if (px.includes("opera/") || px.includes("opr/") || px.includes("opios/")) return "Opera";
          if (Np(px)) return "IEMobile";
          if (px.includes("msie") || px.includes("trident/")) return "IE";
          if (px.includes("edge/")) return "Edge";
          if (sp(px)) return "Firefox";
          if (px.includes("silk/")) return "Silk";
          if (Ip(px)) return "Blackberry";
          if (cp(px)) return "Webos";
          if (ap(px)) return "Safari";
          if ((px.includes("chrome/") || wp(px)) && !px.includes("edge/")) return "Chrome";
          if (lp(px)) return "Android";
          {
            const px = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              gx = xx.match(px);
            if (2 === (null === gx || void 0 === gx ? void 0 : gx.length)) return gx[1]
          }
          return "Other"
        }

        function sp() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Zx.K)();
          return /firefox\//i.test(xx)
        }

        function ap() {
          const xx = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Zx.K)()).toLowerCase();
          return xx.includes("safari/") && !xx.includes("chrome/") && !xx.includes("crios/") && !xx.includes("android")
        }

        function wp() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Zx.K)();
          return /crios\//i.test(xx)
        }

        function Np() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Zx.K)();
          return /iemobile/i.test(xx)
        }

        function lp() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Zx.K)();
          return /android/i.test(xx)
        }

        function Ip() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Zx.K)();
          return /blackberry/i.test(xx)
        }

        function cp() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Zx.K)();
          return /webos/i.test(xx)
        }

        function vp() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Zx.K)();
          return /iphone|ipad|ipod/i.test(xx) || /macintosh/i.test(xx) && /mobile/i.test(xx)
        }

        function dp() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Zx.K)();
          return vp(xx) || lp(xx) || cp(xx) || Ip(xx) || /windows phone/i.test(xx) || Np(xx)
        }

        function Yp(xx) {
          let px, gx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (xx) {
            case "Browser":
              px = kp((0, Zx.K)());
              break;
            case "Worker":
              px = `${kp((0,Zx.K)())}-${xx}`;
              break;
            default:
              px = xx
          }
          const Ux = gx.length ? gx.join(",") : "FirebaseCore-web";
          return `${px}/JsCore/${Px.e}/${Ux}`
        }
        async function qp(xx, px) {
          return Wx(xx, "GET", "/v2/recaptchaConfig", Kx(xx, px))
        }

        function hp(xx) {
          return void 0 !== xx && void 0 !== xx.getResponse
        }

        function np(xx) {
          return void 0 !== xx && void 0 !== xx.enterprise
        }
        class op {
          constructor(xx) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === xx.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = xx.recaptchaKey.split("/")[3], this.emailPasswordEnabled = xx.recaptchaEnforcementState.some((xx => "EMAIL_PASSWORD_PROVIDER" === xx.provider && "OFF" !== xx.enforcementState))
          }
        }

        function Lp(xx) {
          return new Promise(((px, gx) => {
            const Zx = document.createElement("script");
            Zx.setAttribute("src", xx), Zx.onload = px, Zx.onerror = xx => {
                const px = qx("internal-error");
                px.customData = xx, gx(px)
              }, Zx.type = "text/javascript", Zx.charset = "UTF-8",
              function() {
                var xx, px;
                return null !== (px = null === (xx = document.getElementsByTagName("head")) || void 0 === xx ? void 0 : xx[0]) && void 0 !== px ? px : document
              }().appendChild(Zx)
          }))
        }

        function Tp(xx) {
          return `__${xx}${Math.floor(1e6*Math.random())}`
        }
        class Cp {
          constructor(xx) {
            this.type = "recaptcha-enterprise", this.auth = Xp(xx)
          }
          async verify() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function gx(px, gx, Zx) {
              const Px = window.grecaptcha;
              np(Px) ? Px.enterprise.ready((() => {
                Px.enterprise.execute(px, {
                  action: xx
                }).then((xx => {
                  gx(xx)
                })).catch((() => {
                  gx("NO_RECAPTCHA")
                }))
              })) : Zx(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((xx, Zx) => {
              (async function(xx) {
                if (!px) {
                  if (null == xx.tenantId && null != xx._agentRecaptchaConfig) return xx._agentRecaptchaConfig.siteKey;
                  if (null != xx.tenantId && void 0 !== xx._tenantRecaptchaConfigs[xx.tenantId]) return xx._tenantRecaptchaConfigs[xx.tenantId].siteKey
                }
                return new Promise((async (px, gx) => {
                  qp(xx, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((Zx => {
                    if (void 0 !== Zx.recaptchaKey) {
                      const gx = new op(Zx);
                      return null == xx.tenantId ? xx._agentRecaptchaConfig = gx : xx._tenantRecaptchaConfigs[xx.tenantId] = gx, px(gx.siteKey)
                    }
                    gx(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((xx => {
                    gx(xx)
                  }))
                }))
              })(this.auth).then((Px => {
                if (!px && np(window.grecaptcha)) gx(Px, xx, Zx);
                else {
                  if ("undefined" === typeof window) return void Zx(new Error("RecaptchaVerifier is only supported in browser"));
                  Lp("https://www.google.com/recaptcha/enterprise.js?render=" + Px).then((() => {
                    gx(Px, xx, Zx)
                  })).catch((xx => {
                    Zx(xx)
                  }))
                }
              })).catch((xx => {
                Zx(xx)
              }))
            }))
          }
        }
        async function Hp(xx, px, gx) {
          let Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const Px = new Cp(xx);
          let Ux;
          try {
            Ux = await Px.verify(gx)
          } catch (Fx) {
            Ux = await Px.verify(gx, !0)
          }
          const bx = Object.assign({}, px);
          return Zx ? Object.assign(bx, {
            captchaResp: Ux
          }) : Object.assign(bx, {
            captchaResponse: Ux
          }), Object.assign(bx, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(bx, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), bx
        }
        class Bp {
          constructor(xx) {
            this.auth = xx, this.queue = []
          }
          pushCallback(xx, px) {
            const gx = px => new Promise(((gx, Zx) => {
              try {
                gx(xx(px))
              } catch (Px) {
                Zx(Px)
              }
            }));
            gx.onAbort = px, this.queue.push(gx);
            const Zx = this.queue.length - 1;
            return () => {
              this.queue[Zx] = () => Promise.resolve()
            }
          }
          async runMiddleware(xx) {
            if (this.auth.currentUser === xx) return;
            const px = [];
            try {
              for (const gx of this.queue) await gx(xx), gx.onAbort && px.push(gx.onAbort)
            } catch (gx) {
              px.reverse();
              for (const xx of px) try {
                xx()
              } catch (Zx) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === gx || void 0 === gx ? void 0 : gx.message
              })
            }
          }
        }
        class ep {
          constructor(xx, px, gx, Zx) {
            this.app = xx, this.heartbeatServiceProvider = px, this.appCheckServiceProvider = gx, this.config = Zx, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new yp(this), this.idTokenSubscription = new yp(this), this.beforeStateQueue = new Bp(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = Ix, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = xx.name, this.clientVersion = Zx.sdkClientVersion
          }
          _initializeWithPersistence(xx, px) {
            return px && (this._popupRedirectResolver = Up(px)), this._initializationPromise = this.queue((async () => {
              var gx, Zx;
              if (!this._deleted && (this.persistenceManager = await zp.create(this, xx), !this._deleted)) {
                if (null === (gx = this._popupRedirectResolver) || void 0 === gx ? void 0 : gx._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (Px) {}
                await this.initializeCurrentUser(px), this.lastNotifiedUid = (null === (Zx = this.currentUser) || void 0 === Zx ? void 0 : Zx.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const xx = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || xx ? this.currentUser && xx && this.currentUser.uid === xx.uid ? (this._currentUser._assign(xx), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(xx, !0) : void 0
          }
          async initializeCurrentUser(xx) {
            var px;
            const gx = await this.assertedPersistence.getCurrentUser();
            let Zx = gx,
              Px = !1;
            if (xx && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const gx = null === (px = this.redirectUser) || void 0 === px ? void 0 : px._redirectEventId,
                Ux = null === Zx || void 0 === Zx ? void 0 : Zx._redirectEventId,
                bx = await this.tryRedirectSignIn(xx);
              gx && gx !== Ux || !(null === bx || void 0 === bx ? void 0 : bx.user) || (Zx = bx.user, Px = !0)
            }
            if (!Zx) return this.directlySetCurrentUser(null);
            if (!Zx._redirectEventId) {
              if (Px) try {
                await this.beforeStateQueue.runMiddleware(Zx)
              } catch (Ux) {
                Zx = gx, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(Ux)))
              }
              return Zx ? this.reloadAndSetCurrentUserOrClear(Zx) : this.directlySetCurrentUser(null)
            }
            return Lx(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === Zx._redirectEventId ? this.directlySetCurrentUser(Zx) : this.reloadAndSetCurrentUserOrClear(Zx)
          }
          async tryRedirectSignIn(xx) {
            let px = null;
            try {
              px = await this._popupRedirectResolver._completeRedirectFn(this, xx, !0)
            } catch (gx) {
              await this._setRedirectUser(null)
            }
            return px
          }
          async reloadAndSetCurrentUserOrClear(xx) {
            try {
              await Ax(xx)
            } catch (px) {
              if ("auth/network-request-failed" !== (null === px || void 0 === px ? void 0 : px.code)) return this.directlySetCurrentUser(null)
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
            const px = xx ? (0, Zx.H)(xx) : null;
            return px && Lx(px.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(px && px._clone(this))
          }
          async _updateCurrentUser(xx) {
            let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return xx && Lx(this.tenantId === xx.tenantId, this, "tenant-id-mismatch"), px || await this.beforeStateQueue.runMiddleware(xx), this.queue((async () => {
              await this.directlySetCurrentUser(xx), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(xx) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(Up(xx))
            }))
          }
          async initializeRecaptchaConfig() {
            const xx = await qp(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              px = new op(xx);
            if (null == this.tenantId ? this._agentRecaptchaConfig = px : this._tenantRecaptchaConfigs[this.tenantId] = px, px.emailPasswordEnabled) {
              new Cp(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(xx) {
            this._errorFactory = new Zx.e("auth", "Firebase", xx())
          }
          onAuthStateChanged(xx, px, gx) {
            return this.registerStateListener(this.authStateSubscription, xx, px, gx)
          }
          beforeAuthStateChanged(xx, px) {
            return this.beforeStateQueue.pushCallback(xx, px)
          }
          onIdTokenChanged(xx, px, gx) {
            return this.registerStateListener(this.idTokenSubscription, xx, px, gx)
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
          async _setRedirectUser(xx, px) {
            const gx = await this.getOrInitRedirectPersistenceManager(px);
            return null === xx ? gx.removeCurrentUser() : gx.setCurrentUser(xx)
          }
          async getOrInitRedirectPersistenceManager(xx) {
            if (!this.redirectPersistenceManager) {
              const px = xx && Up(xx) || this._popupRedirectResolver;
              Lx(px, this, "argument-error"), this.redirectPersistenceManager = await zp.create(this, [Up(px._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(xx) {
            var px, gx;
            return this._isInitialized && await this.queue((async () => {})), (null === (px = this._currentUser) || void 0 === px ? void 0 : px._redirectEventId) === xx ? this._currentUser : (null === (gx = this.redirectUser) || void 0 === gx ? void 0 : gx._redirectEventId) === xx ? this.redirectUser : null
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
            var xx, px;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const gx = null !== (px = null === (xx = this.currentUser) || void 0 === xx ? void 0 : xx.uid) && void 0 !== px ? px : null;
            this.lastNotifiedUid !== gx && (this.lastNotifiedUid = gx, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(xx, px, gx, Zx) {
            if (this._deleted) return () => {};
            const Px = "function" === typeof px ? px : px.next.bind(px),
              Ux = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return Lx(Ux, this, "internal-error"), Ux.then((() => Px(this.currentUser))), "function" === typeof px ? xx.addObserver(px, gx, Zx) : xx.addObserver(px)
          }
          async directlySetCurrentUser(xx) {
            this.currentUser && this.currentUser !== xx && this._currentUser._stopProactiveRefresh(), xx && this.isProactiveRefreshEnabled && xx._startProactiveRefresh(), this.currentUser = xx, xx ? await this.assertedPersistence.setCurrentUser(xx) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(xx) {
            return this.operations = this.operations.then(xx, xx), this.operations
          }
          get assertedPersistence() {
            return Lx(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(xx) {
            xx && !this.frameworks.includes(xx) && (this.frameworks.push(xx), this.frameworks.sort(), this.clientVersion = Yp(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var xx;
            const px = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (px["X-Firebase-gmpid"] = this.app.options.appId);
            const gx = await (null === (xx = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === xx ? void 0 : xx.getHeartbeatsHeader());
            gx && (px["X-Firebase-Client"] = gx);
            const Zx = await this._getAppCheckToken();
            return Zx && (px["X-Firebase-AppCheck"] = Zx), px
          }
          async _getAppCheckToken() {
            var xx;
            const px = await (null === (xx = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === xx ? void 0 : xx.getToken());
            return (null === px || void 0 === px ? void 0 : px.error) && function(xx) {
              if (vx.logLevel <= bx.c.WARN) {
                for (var px = arguments.length, gx = new Array(px > 1 ? px - 1 : 0), Zx = 1; Zx < px; Zx++) gx[Zx - 1] = arguments[Zx];
                vx.warn(`Auth (${Px.e}): ${xx}`, ...gx)
              }
            }(`Error while retrieving App Check token: ${px.error}`), null === px || void 0 === px ? void 0 : px.token
          }
        }

        function Xp(xx) {
          return (0, Zx.H)(xx)
        }
        class yp {
          constructor(xx) {
            this.auth = xx, this.observer = null, this.addObserver = (0, Zx.s)((xx => this.observer = xx))
          }
          get next() {
            return Lx(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function Dp(xx, px) {
          const gx = (0, Px.u)(xx, "auth");
          if (gx.isInitialized()) {
            const xx = gx.getImmediate(),
              Px = gx.getOptions();
            if ((0, Zx.u)(Px, null !== px && void 0 !== px ? px : {})) return xx;
            Yx(xx, "already-initialized")
          }
          return gx.initialize({
            options: px
          })
        }

        function Jp(xx, px, gx) {
          const Zx = Xp(xx);
          Lx(Zx._canInitEmulator, Zx, "emulator-config-failed"), Lx(/^https?:\/\//.test(px), Zx, "invalid-emulator-scheme");
          const Px = !!(null === gx || void 0 === gx ? void 0 : gx.disableWarnings),
            Ux = Qp(px),
            {
              host: bx,
              port: Fx
            } = function(xx) {
              const px = Qp(xx),
                gx = /(\/\/)?([^?#/]+)/.exec(xx.substr(px.length));
              if (!gx) return {
                host: "",
                port: null
              };
              const Zx = gx[2].split("@").pop() || "",
                Px = /^(\[[^\]]+\])(:|$)/.exec(Zx);
              if (Px) {
                const xx = Px[1];
                return {
                  host: xx,
                  port: Kp(Zx.substr(xx.length + 1))
                }
              } {
                const [xx, px] = Zx.split(":");
                return {
                  host: xx,
                  port: Kp(px)
                }
              }
            }(px),
            fx = null === Fx ? "" : `:${Fx}`;
          Zx.config.emulator = {
            url: `${Ux}//${bx}${fx}/`
          }, Zx.settings.appVerificationDisabledForTesting = !0, Zx.emulatorConfig = Object.freeze({
            host: bx,
            port: Fx,
            protocol: Ux.replace(":", ""),
            options: Object.freeze({
              disableWarnings: Px
            })
          }), Px || function() {
            function xx() {
              const xx = document.createElement("p"),
                px = xx.style;
              xx.innerText = "Running in emulator mode. Do not use with production credentials.", px.position = "fixed", px.width = "100%", px.backgroundColor = "#ffffff", px.border = ".1em solid #000000", px.color = "#b50000", px.bottom = "0px", px.left = "0px", px.margin = "0px", px.zIndex = "10000", px.textAlign = "center", xx.classList.add("firebase-emulator-warning"), document.body.appendChild(xx)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", xx) : xx())
          }()
        }

        function Qp(xx) {
          const px = xx.indexOf(":");
          return px < 0 ? "" : xx.substr(0, px + 1)
        }

        function Kp(xx) {
          if (!xx) return null;
          const px = Number(xx);
          return isNaN(px) ? null : px
        }
        class Wp {
          constructor(xx, px) {
            this.providerId = xx, this.signInMethod = px
          }
          toJSON() {
            return Tx("not implemented")
          }
          _getIdTokenResponse(xx) {
            return Tx("not implemented")
          }
          _linkToIdToken(xx, px) {
            return Tx("not implemented")
          }
          _getReauthenticationResolver(xx) {
            return Tx("not implemented")
          }
        }
        async function tp(xx, px) {
          return Wx(xx, "POST", "/v1/accounts:resetPassword", Kx(xx, px))
        }
        async function Op(xx, px) {
          return Wx(xx, "POST", "/v1/accounts:update", px)
        }
        async function Vp(xx, px) {
          return Ox(xx, "POST", "/v1/accounts:signInWithPassword", Kx(xx, px))
        }
        async function Mp(xx, px) {
          return Wx(xx, "POST", "/v1/accounts:sendOobCode", Kx(xx, px))
        }
        async function Gp(xx, px) {
          return Mp(xx, px)
        }
        async function Sp(xx, px) {
          return Mp(xx, px)
        }
        class ip extends Wp {
          constructor(xx, px, gx) {
            let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", gx), this._email = xx, this._password = px, this._tenantId = Zx
          }
          static _fromEmailAndPassword(xx, px) {
            return new ip(xx, px, "password")
          }
          static _fromEmailAndCode(xx, px) {
            return new ip(xx, px, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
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
            const px = "string" === typeof xx ? JSON.parse(xx) : xx;
            if ((null === px || void 0 === px ? void 0 : px.email) && (null === px || void 0 === px ? void 0 : px.password)) {
              if ("password" === px.signInMethod) return this._fromEmailAndPassword(px.email, px.password);
              if ("emailLink" === px.signInMethod) return this._fromEmailAndCode(px.email, px.password, px.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(xx) {
            var px;
            switch (this.signInMethod) {
              case "password":
                const gx = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (px = xx._getRecaptchaConfig()) || void 0 === px ? void 0 : px.emailPasswordEnabled) {
                  const px = await Hp(xx, gx, "signInWithPassword");
                  return Vp(xx, px)
                }
                return Vp(xx, gx).catch((async px => {
                  if ("auth/missing-recaptcha-token" === px.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const px = await Hp(xx, gx, "signInWithPassword");
                    return Vp(xx, px)
                  }
                  return Promise.reject(px)
                }));
              case "emailLink":
                return async function(xx, px) {
                  return Ox(xx, "POST", "/v1/accounts:signInWithEmailLink", Kx(xx, px))
                }(xx, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                Yx(xx, "internal-error")
            }
          }
          async _linkToIdToken(xx, px) {
            switch (this.signInMethod) {
              case "password":
                return Op(xx, {
                  idToken: px,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(xx, px) {
                  return Ox(xx, "POST", "/v1/accounts:signInWithEmailLink", Kx(xx, px))
                }(xx, {
                  idToken: px,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                Yx(xx, "internal-error")
            }
          }
          _getReauthenticationResolver(xx) {
            return this._getIdTokenResponse(xx)
          }
        }
        async function rp(xx, px) {
          return Ox(xx, "POST", "/v1/accounts:signInWithIdp", Kx(xx, px))
        }
        class mp extends Wp {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(xx) {
            const px = new mp(xx.providerId, xx.signInMethod);
            return xx.idToken || xx.accessToken ? (xx.idToken && (px.idToken = xx.idToken), xx.accessToken && (px.accessToken = xx.accessToken), xx.nonce && !xx.pendingToken && (px.nonce = xx.nonce), xx.pendingToken && (px.pendingToken = xx.pendingToken)) : xx.oauthToken && xx.oauthTokenSecret ? (px.accessToken = xx.oauthToken, px.secret = xx.oauthTokenSecret) : Yx("argument-error"), px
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
            const px = "string" === typeof xx ? JSON.parse(xx) : xx,
              {
                providerId: gx,
                signInMethod: Zx
              } = px,
              Px = Ux(px, ["providerId", "signInMethod"]);
            if (!gx || !Zx) return null;
            const bx = new mp(gx, Zx);
            return bx.idToken = Px.idToken || void 0, bx.accessToken = Px.accessToken || void 0, bx.secret = Px.secret, bx.nonce = Px.nonce, bx.pendingToken = Px.pendingToken || null, bx
          }
          _getIdTokenResponse(xx) {
            return rp(xx, this.buildRequest())
          }
          _linkToIdToken(xx, px) {
            const gx = this.buildRequest();
            return gx.idToken = px, rp(xx, gx)
          }
          _getReauthenticationResolver(xx) {
            const px = this.buildRequest();
            return px.autoCreate = !1, rp(xx, px)
          }
          buildRequest() {
            const xx = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) xx.pendingToken = this.pendingToken;
            else {
              const px = {};
              this.idToken && (px.id_token = this.idToken), this.accessToken && (px.access_token = this.accessToken), this.secret && (px.oauth_token_secret = this.secret), px.providerId = this.providerId, this.nonce && !this.pendingToken && (px.nonce = this.nonce), xx.postBody = (0, Zx.$)(px)
            }
            return xx
          }
        }
        const Ep = {
          USER_NOT_FOUND: "user-not-found"
        };
        class jp extends Wp {
          constructor(xx) {
            super("phone", "phone"), this.params = xx
          }
          static _fromVerification(xx, px) {
            return new jp({
              verificationId: xx,
              verificationCode: px
            })
          }
          static _fromTokenResponse(xx, px) {
            return new jp({
              phoneNumber: xx,
              temporaryProof: px
            })
          }
          _getIdTokenResponse(xx) {
            return async function(xx, px) {
              return Ox(xx, "POST", "/v1/accounts:signInWithPhoneNumber", Kx(xx, px))
            }(xx, this._makeVerificationRequest())
          }
          _linkToIdToken(xx, px) {
            return async function(xx, px) {
              const gx = await Ox(xx, "POST", "/v1/accounts:signInWithPhoneNumber", Kx(xx, px));
              if (gx.temporaryProof) throw Gx(xx, "account-exists-with-different-credential", gx);
              return gx
            }(xx, Object.assign({
              idToken: px
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(xx) {
            return async function(xx, px) {
              return Ox(xx, "POST", "/v1/accounts:signInWithPhoneNumber", Kx(xx, Object.assign(Object.assign({}, px), {
                operation: "REAUTH"
              })), Ep)
            }(xx, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: xx,
              phoneNumber: px,
              verificationId: gx,
              verificationCode: Zx
            } = this.params;
            return xx && px ? {
              temporaryProof: xx,
              phoneNumber: px
            } : {
              sessionInfo: gx,
              code: Zx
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
              verificationId: px,
              verificationCode: gx,
              phoneNumber: Zx,
              temporaryProof: Px
            } = xx;
            return gx || px || Zx || Px ? new jp({
              verificationId: px,
              verificationCode: gx,
              phoneNumber: Zx,
              temporaryProof: Px
            }) : null
          }
        }
        class Rp {
          constructor(xx) {
            var px, gx, Px, Ux, bx, Fx;
            const fx = (0, Zx._)((0, Zx.x)(xx)),
              zx = null !== (px = fx.apiKey) && void 0 !== px ? px : null,
              kx = null !== (gx = fx.oobCode) && void 0 !== gx ? gx : null,
              sx = function(xx) {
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
              }(null !== (Px = fx.mode) && void 0 !== Px ? Px : null);
            Lx(zx && kx && sx, "argument-error"), this.apiKey = zx, this.operation = sx, this.code = kx, this.continueUrl = null !== (Ux = fx.continueUrl) && void 0 !== Ux ? Ux : null, this.languageCode = null !== (bx = fx.languageCode) && void 0 !== bx ? bx : null, this.tenantId = null !== (Fx = fx.tenantId) && void 0 !== Fx ? Fx : null
          }
          static parseLink(xx) {
            const px = function(xx) {
              const px = (0, Zx._)((0, Zx.x)(xx)).link,
                gx = px ? (0, Zx._)((0, Zx.x)(px)).deep_link_id : null,
                Px = (0, Zx._)((0, Zx.x)(xx)).deep_link_id;
              return (Px ? (0, Zx._)((0, Zx.x)(Px)).link : null) || Px || gx || px || xx
            }(xx);
            try {
              return new Rp(px)
            } catch (gx) {
              return null
            }
          }
        }

        function Ap(xx) {
          return Rp.parseLink(xx)
        }
        class xg {
          constructor() {
            this.providerId = xg.PROVIDER_ID
          }
          static credential(xx, px) {
            return ip._fromEmailAndPassword(xx, px)
          }
          static credentialWithLink(xx, px) {
            const gx = Rp.parseLink(px);
            return Lx(gx, "argument-error"), ip._fromEmailAndCode(xx, gx.code, gx.tenantId)
          }
        }
        xg.PROVIDER_ID = "password", xg.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", xg.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class pg {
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
        class gg extends pg {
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
        class Zg extends gg {
          static credentialFromJSON(xx) {
            const px = "string" === typeof xx ? JSON.parse(xx) : xx;
            return Lx("providerId" in px && "signInMethod" in px, "argument-error"), mp._fromParams(px)
          }
          credential(xx) {
            return this._credential(Object.assign(Object.assign({}, xx), {
              nonce: xx.rawNonce
            }))
          }
          _credential(xx) {
            return Lx(xx.idToken || xx.accessToken, "argument-error"), mp._fromParams(Object.assign(Object.assign({}, xx), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(xx) {
            return Zg.oauthCredentialFromTaggedObject(xx)
          }
          static credentialFromError(xx) {
            return Zg.oauthCredentialFromTaggedObject(xx.customData || {})
          }
          static oauthCredentialFromTaggedObject(xx) {
            let {
              _tokenResponse: px
            } = xx;
            if (!px) return null;
            const {
              oauthIdToken: gx,
              oauthAccessToken: Zx,
              oauthTokenSecret: Px,
              pendingToken: Ux,
              nonce: bx,
              providerId: Fx
            } = px;
            if (!Zx && !Px && !gx && !Ux) return null;
            if (!Fx) return null;
            try {
              return new Zg(Fx)._credential({
                idToken: gx,
                accessToken: Zx,
                nonce: bx,
                pendingToken: Ux
              })
            } catch (fx) {
              return null
            }
          }
        }
        class Pg extends gg {
          constructor() {
            super("facebook.com")
          }
          static credential(xx) {
            return mp._fromParams({
              providerId: Pg.PROVIDER_ID,
              signInMethod: Pg.FACEBOOK_SIGN_IN_METHOD,
              accessToken: xx
            })
          }
          static credentialFromResult(xx) {
            return Pg.credentialFromTaggedObject(xx)
          }
          static credentialFromError(xx) {
            return Pg.credentialFromTaggedObject(xx.customData || {})
          }
          static credentialFromTaggedObject(xx) {
            let {
              _tokenResponse: px
            } = xx;
            if (!px || !("oauthAccessToken" in px)) return null;
            if (!px.oauthAccessToken) return null;
            try {
              return Pg.credential(px.oauthAccessToken)
            } catch (gx) {
              return null
            }
          }
        }
        Pg.FACEBOOK_SIGN_IN_METHOD = "facebook.com", Pg.PROVIDER_ID = "facebook.com";
        class Ug extends gg {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(xx, px) {
            return mp._fromParams({
              providerId: Ug.PROVIDER_ID,
              signInMethod: Ug.GOOGLE_SIGN_IN_METHOD,
              idToken: xx,
              accessToken: px
            })
          }
          static credentialFromResult(xx) {
            return Ug.credentialFromTaggedObject(xx)
          }
          static credentialFromError(xx) {
            return Ug.credentialFromTaggedObject(xx.customData || {})
          }
          static credentialFromTaggedObject(xx) {
            let {
              _tokenResponse: px
            } = xx;
            if (!px) return null;
            const {
              oauthIdToken: gx,
              oauthAccessToken: Zx
            } = px;
            if (!gx && !Zx) return null;
            try {
              return Ug.credential(gx, Zx)
            } catch (Px) {
              return null
            }
          }
        }
        Ug.GOOGLE_SIGN_IN_METHOD = "google.com", Ug.PROVIDER_ID = "google.com";
        class bg extends gg {
          constructor() {
            super("github.com")
          }
          static credential(xx) {
            return mp._fromParams({
              providerId: bg.PROVIDER_ID,
              signInMethod: bg.GITHUB_SIGN_IN_METHOD,
              accessToken: xx
            })
          }
          static credentialFromResult(xx) {
            return bg.credentialFromTaggedObject(xx)
          }
          static credentialFromError(xx) {
            return bg.credentialFromTaggedObject(xx.customData || {})
          }
          static credentialFromTaggedObject(xx) {
            let {
              _tokenResponse: px
            } = xx;
            if (!px || !("oauthAccessToken" in px)) return null;
            if (!px.oauthAccessToken) return null;
            try {
              return bg.credential(px.oauthAccessToken)
            } catch (gx) {
              return null
            }
          }
        }
        bg.GITHUB_SIGN_IN_METHOD = "github.com", bg.PROVIDER_ID = "github.com";
        class Fg extends Wp {
          constructor(xx, px) {
            super(xx, xx), this.pendingToken = px
          }
          _getIdTokenResponse(xx) {
            return rp(xx, this.buildRequest())
          }
          _linkToIdToken(xx, px) {
            const gx = this.buildRequest();
            return gx.idToken = px, rp(xx, gx)
          }
          _getReauthenticationResolver(xx) {
            const px = this.buildRequest();
            return px.autoCreate = !1, rp(xx, px)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(xx) {
            const px = "string" === typeof xx ? JSON.parse(xx) : xx,
              {
                providerId: gx,
                signInMethod: Zx,
                pendingToken: Px
              } = px;
            return gx && Zx && Px && gx === Zx ? new Fg(gx, Px) : null
          }
          static _create(xx, px) {
            return new Fg(xx, px)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class fg extends pg {
          constructor(xx) {
            Lx(xx.startsWith("saml."), "argument-error"), super(xx)
          }
          static credentialFromResult(xx) {
            return fg.samlCredentialFromTaggedObject(xx)
          }
          static credentialFromError(xx) {
            return fg.samlCredentialFromTaggedObject(xx.customData || {})
          }
          static credentialFromJSON(xx) {
            const px = Fg.fromJSON(xx);
            return Lx(px, "argument-error"), px
          }
          static samlCredentialFromTaggedObject(xx) {
            let {
              _tokenResponse: px
            } = xx;
            if (!px) return null;
            const {
              pendingToken: gx,
              providerId: Zx
            } = px;
            if (!gx || !Zx) return null;
            try {
              return Fg._create(Zx, gx)
            } catch (Px) {
              return null
            }
          }
        }
        class zg extends gg {
          constructor() {
            super("twitter.com")
          }
          static credential(xx, px) {
            return mp._fromParams({
              providerId: zg.PROVIDER_ID,
              signInMethod: zg.TWITTER_SIGN_IN_METHOD,
              oauthToken: xx,
              oauthTokenSecret: px
            })
          }
          static credentialFromResult(xx) {
            return zg.credentialFromTaggedObject(xx)
          }
          static credentialFromError(xx) {
            return zg.credentialFromTaggedObject(xx.customData || {})
          }
          static credentialFromTaggedObject(xx) {
            let {
              _tokenResponse: px
            } = xx;
            if (!px) return null;
            const {
              oauthAccessToken: gx,
              oauthTokenSecret: Zx
            } = px;
            if (!gx || !Zx) return null;
            try {
              return zg.credential(gx, Zx)
            } catch (Px) {
              return null
            }
          }
        }
        async function kg(xx, px) {
          return Ox(xx, "POST", "/v1/accounts:signUp", Kx(xx, px))
        }
        zg.TWITTER_SIGN_IN_METHOD = "twitter.com", zg.PROVIDER_ID = "twitter.com";
        class sg {
          constructor(xx) {
            this.user = xx.user, this.providerId = xx.providerId, this._tokenResponse = xx._tokenResponse, this.operationType = xx.operationType
          }
          static async _fromIdTokenResponse(xx, px, gx) {
            let Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const Px = await Zp._fromIdTokenResponse(xx, gx, Zx),
              Ux = ag(gx);
            return new sg({
              user: Px,
              providerId: Ux,
              _tokenResponse: gx,
              operationType: px
            })
          }
          static async _forOperation(xx, px, gx) {
            await xx._updateTokensIfNecessary(gx, !0);
            const Zx = ag(gx);
            return new sg({
              user: xx,
              providerId: Zx,
              _tokenResponse: gx,
              operationType: px
            })
          }
        }

        function ag(xx) {
          return xx.providerId ? xx.providerId : "phoneNumber" in xx ? "phone" : null
        }
        async function wg(xx) {
          var px;
          const gx = Xp(xx);
          if (await gx._initializationPromise, null === (px = gx.currentUser) || void 0 === px ? void 0 : px.isAnonymous) return new sg({
            user: gx.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const Zx = await kg(gx, {
              returnSecureToken: !0
            }),
            Px = await sg._fromIdTokenResponse(gx, "signIn", Zx, !0);
          return await gx._updateCurrentUser(Px.user), Px
        }
        class Ng extends Zx.f {
          constructor(xx, px, gx, Zx) {
            var Px;
            super(px.code, px.message), this.operationType = gx, this.user = Zx, Object.setPrototypeOf(this, Ng.prototype), this.customData = {
              appName: xx.name,
              tenantId: null !== (Px = xx.tenantId) && void 0 !== Px ? Px : void 0,
              _serverResponse: px.customData._serverResponse,
              operationType: gx
            }
          }
          static _fromErrorAndOperation(xx, px, gx, Zx) {
            return new Ng(xx, px, gx, Zx)
          }
        }

        function lg(xx, px, gx, Zx) {
          return ("reauthenticate" === px ? gx._getReauthenticationResolver(xx) : gx._getIdTokenResponse(xx)).catch((gx => {
            if ("auth/multi-factor-auth-required" === gx.code) throw Ng._fromErrorAndOperation(xx, gx, px, Zx);
            throw gx
          }))
        }

        function Ig(xx) {
          return new Set(xx.map((xx => {
            let {
              providerId: px
            } = xx;
            return px
          })).filter((xx => !!xx)))
        }
        async function cg(xx, px) {
          const gx = (0, Zx.H)(xx);
          await dg(!0, gx, px);
          const {
            providerUserInfo: Px
          } = await async function(xx, px) {
            return Wx(xx, "POST", "/v1/accounts:update", px)
          }(gx.auth, {
            idToken: await gx.getIdToken(),
            deleteProvider: [px]
          }), Ux = Ig(Px || []);
          return gx.providerData = gx.providerData.filter((xx => Ux.has(xx.providerId))), Ux.has("phone") || (gx.phoneNumber = null), await gx.auth._persistUserIfCurrent(gx), gx
        }
        async function vg(xx, px) {
          let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const Zx = await Ex(xx, px._linkToIdToken(xx.auth, await xx.getIdToken()), gx);
          return sg._forOperation(xx, "link", Zx)
        }
        async function dg(xx, px, gx) {
          await Ax(px);
          const Zx = !1 === xx ? "provider-already-linked" : "no-such-provider";
          Lx(Ig(px.providerData).has(gx) === xx, px.auth, Zx)
        }
        async function Yg(xx, px) {
          let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: Zx
          } = xx, Px = "reauthenticate";
          try {
            const Ux = await Ex(xx, lg(Zx, Px, px, xx), gx);
            Lx(Ux.idToken, Zx, "internal-error");
            const bx = mx(Ux.idToken);
            Lx(bx, Zx, "internal-error");
            const {
              sub: Fx
            } = bx;
            return Lx(xx.uid === Fx, Zx, "user-mismatch"), sg._forOperation(xx, Px, Ux)
          } catch (Ux) {
            throw "auth/user-not-found" === (null === Ux || void 0 === Ux ? void 0 : Ux.code) && Yx(Zx, "user-mismatch"), Ux
          }
        }
        async function qg(xx, px) {
          let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const Zx = "signIn",
            Px = await lg(xx, Zx, px),
            Ux = await sg._fromIdTokenResponse(xx, Zx, Px);
          return gx || await xx._updateCurrentUser(Ux.user), Ux
        }
        async function hg(xx, px) {
          return qg(Xp(xx), px)
        }
        async function ng(xx, px) {
          const gx = (0, Zx.H)(xx);
          return await dg(!1, gx, px.providerId), vg(gx, px)
        }
        async function og(xx, px) {
          return Yg((0, Zx.H)(xx), px)
        }
        async function Lg(xx, px) {
          const gx = Xp(xx),
            Zx = await async function(xx, px) {
              return Ox(xx, "POST", "/v1/accounts:signInWithCustomToken", Kx(xx, px))
            }(gx, {
              token: px,
              returnSecureToken: !0
            }), Px = await sg._fromIdTokenResponse(gx, "signIn", Zx);
          return await gx._updateCurrentUser(Px.user), Px
        }
        class Tg {
          constructor(xx, px) {
            this.factorId = xx, this.uid = px.mfaEnrollmentId, this.enrollmentTime = new Date(px.enrolledAt).toUTCString(), this.displayName = px.displayName
          }
          static _fromServerResponse(xx, px) {
            return "phoneInfo" in px ? Cg._fromServerResponse(xx, px) : "totpInfo" in px ? Hg._fromServerResponse(xx, px) : Yx(xx, "internal-error")
          }
        }
        class Cg extends Tg {
          constructor(xx) {
            super("phone", xx), this.phoneNumber = xx.phoneInfo
          }
          static _fromServerResponse(xx, px) {
            return new Cg(px)
          }
        }
        class Hg extends Tg {
          constructor(xx) {
            super("totp", xx)
          }
          static _fromServerResponse(xx, px) {
            return new Hg(px)
          }
        }

        function Bg(xx, px, gx) {
          var Zx;
          Lx((null === (Zx = gx.url) || void 0 === Zx ? void 0 : Zx.length) > 0, xx, "invalid-continue-uri"), Lx("undefined" === typeof gx.dynamicLinkDomain || gx.dynamicLinkDomain.length > 0, xx, "invalid-dynamic-link-domain"), px.continueUrl = gx.url, px.dynamicLinkDomain = gx.dynamicLinkDomain, px.canHandleCodeInApp = gx.handleCodeInApp, gx.iOS && (Lx(gx.iOS.bundleId.length > 0, xx, "missing-ios-bundle-id"), px.iOSBundleId = gx.iOS.bundleId), gx.android && (Lx(gx.android.packageName.length > 0, xx, "missing-android-pkg-name"), px.androidInstallApp = gx.android.installApp, px.androidMinimumVersionCode = gx.android.minimumVersion, px.androidPackageName = gx.android.packageName)
        }
        async function eg(xx, px, gx) {
          var Zx;
          const Px = Xp(xx),
            Ux = {
              requestType: "PASSWORD_RESET",
              email: px,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (Zx = Px._getRecaptchaConfig()) || void 0 === Zx ? void 0 : Zx.emailPasswordEnabled) {
            const xx = await Hp(Px, Ux, "getOobCode", !0);
            gx && Bg(Px, xx, gx), await Gp(Px, xx)
          } else gx && Bg(Px, Ux, gx), await Gp(Px, Ux).catch((async xx => {
            if ("auth/missing-recaptcha-token" !== xx.code) return Promise.reject(xx);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const xx = await Hp(Px, Ux, "getOobCode", !0);
              gx && Bg(Px, xx, gx), await Gp(Px, xx)
            }
          }))
        }
        async function Xg(xx, px, gx) {
          await tp((0, Zx.H)(xx), {
            oobCode: px,
            newPassword: gx
          })
        }
        async function yg(xx, px) {
          await async function(xx, px) {
            return Wx(xx, "POST", "/v1/accounts:update", Kx(xx, px))
          }((0, Zx.H)(xx), {
            oobCode: px
          })
        }
        async function Dg(xx, px) {
          const gx = (0, Zx.H)(xx),
            Px = await tp(gx, {
              oobCode: px
            }),
            Ux = Px.requestType;
          switch (Lx(Ux, gx, "internal-error"), Ux) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              Lx(Px.newEmail, gx, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              Lx(Px.mfaInfo, gx, "internal-error");
            default:
              Lx(Px.email, gx, "internal-error")
          }
          let bx = null;
          return Px.mfaInfo && (bx = Tg._fromServerResponse(Xp(gx), Px.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === Px.requestType ? Px.newEmail : Px.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === Px.requestType ? Px.email : Px.newEmail) || null,
              multiFactorInfo: bx
            },
            operation: Ux
          }
        }
        async function Jg(xx, px) {
          const {
            data: gx
          } = await Dg((0, Zx.H)(xx), px);
          return gx.email
        }
        async function Qg(xx, px, gx) {
          var Zx;
          const Px = Xp(xx),
            Ux = {
              returnSecureToken: !0,
              email: px,
              password: gx,
              clientType: "CLIENT_TYPE_WEB"
            };
          let bx;
          if (null === (Zx = Px._getRecaptchaConfig()) || void 0 === Zx ? void 0 : Zx.emailPasswordEnabled) {
            const xx = await Hp(Px, Ux, "signUpPassword");
            bx = kg(Px, xx)
          } else bx = kg(Px, Ux).catch((async xx => {
            if ("auth/missing-recaptcha-token" === xx.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const xx = await Hp(Px, Ux, "signUpPassword");
              return kg(Px, xx)
            }
            return Promise.reject(xx)
          }));
          const Fx = await bx.catch((xx => Promise.reject(xx))),
            fx = await sg._fromIdTokenResponse(Px, "signIn", Fx);
          return await Px._updateCurrentUser(fx.user), fx
        }

        function Kg(xx, px, gx) {
          return hg((0, Zx.H)(xx), xg.credential(px, gx))
        }
        async function Wg(xx, px, gx) {
          var Zx;
          const Px = Xp(xx),
            Ux = {
              requestType: "EMAIL_SIGNIN",
              email: px,
              clientType: "CLIENT_TYPE_WEB"
            };

          function bx(xx, px) {
            Lx(px.handleCodeInApp, Px, "argument-error"), px && Bg(Px, xx, px)
          }
          if (null === (Zx = Px._getRecaptchaConfig()) || void 0 === Zx ? void 0 : Zx.emailPasswordEnabled) {
            const xx = await Hp(Px, Ux, "getOobCode", !0);
            bx(xx, gx), await Sp(Px, xx)
          } else bx(Ux, gx), await Sp(Px, Ux).catch((async xx => {
            if ("auth/missing-recaptcha-token" !== xx.code) return Promise.reject(xx);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const xx = await Hp(Px, Ux, "getOobCode", !0);
              bx(xx, gx), await Sp(Px, xx)
            }
          }))
        }

        function tg(xx, px) {
          const gx = Rp.parseLink(px);
          return "EMAIL_SIGNIN" === (null === gx || void 0 === gx ? void 0 : gx.operation)
        }
        async function Og(xx, px, gx) {
          const Px = (0, Zx.H)(xx),
            Ux = xg.credentialWithLink(px, gx || Hx());
          return Lx(Ux._tenantId === (Px.tenantId || null), Px, "tenant-id-mismatch"), hg(Px, Ux)
        }
        async function Vg(xx, px) {
          const gx = {
              identifier: px,
              continueUri: Bx() ? Hx() : "http://localhost"
            },
            {
              signinMethods: Px
            } = await async function(xx, px) {
              return Wx(xx, "POST", "/v1/accounts:createAuthUri", Kx(xx, px))
            }((0, Zx.H)(xx), gx);
          return Px || []
        }
        async function Mg(xx, px) {
          const gx = (0, Zx.H)(xx),
            Px = {
              requestType: "VERIFY_EMAIL",
              idToken: await xx.getIdToken()
            };
          px && Bg(gx.auth, Px, px);
          const {
            email: Ux
          } = await async function(xx, px) {
            return Mp(xx, px)
          }(gx.auth, Px);
          Ux !== xx.email && await xx.reload()
        }
        async function Gg(xx, px, gx) {
          const Px = (0, Zx.H)(xx),
            Ux = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await xx.getIdToken(),
              newEmail: px
            };
          gx && Bg(Px.auth, Ux, gx);
          const {
            email: bx
          } = await async function(xx, px) {
            return Mp(xx, px)
          }(Px.auth, Ux);
          bx !== xx.email && await xx.reload()
        }
        async function Sg(xx, px) {
          let {
            displayName: gx,
            photoURL: Px
          } = px;
          if (void 0 === gx && void 0 === Px) return;
          const Ux = (0, Zx.H)(xx),
            bx = {
              idToken: await Ux.getIdToken(),
              displayName: gx,
              photoUrl: Px,
              returnSecureToken: !0
            },
            Fx = await Ex(Ux, async function(xx, px) {
              return Wx(xx, "POST", "/v1/accounts:update", px)
            }(Ux.auth, bx));
          Ux.displayName = Fx.displayName || null, Ux.photoURL = Fx.photoUrl || null;
          const fx = Ux.providerData.find((xx => {
            let {
              providerId: px
            } = xx;
            return "password" === px
          }));
          fx && (fx.displayName = Ux.displayName, fx.photoURL = Ux.photoURL), await Ux._updateTokensIfNecessary(Fx)
        }

        function ug(xx, px) {
          return rg((0, Zx.H)(xx), px, null)
        }

        function ig(xx, px) {
          return rg((0, Zx.H)(xx), null, px)
        }
        async function rg(xx, px, gx) {
          const {
            auth: Zx
          } = xx, Px = {
            idToken: await xx.getIdToken(),
            returnSecureToken: !0
          };
          px && (Px.email = px), gx && (Px.password = gx);
          const Ux = await Ex(xx, Op(Zx, Px));
          await xx._updateTokensIfNecessary(Ux, !0)
        }
        class mg {
          constructor(xx, px) {
            let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = xx, this.providerId = px, this.profile = gx
          }
        }
        class Eg extends mg {
          constructor(xx, px, gx, Zx) {
            super(xx, px, gx), this.username = Zx
          }
        }
        class jg extends mg {
          constructor(xx, px) {
            super(xx, "facebook.com", px)
          }
        }
        class Rg extends Eg {
          constructor(xx, px) {
            super(xx, "github.com", px, "string" === typeof(null === px || void 0 === px ? void 0 : px.login) ? null === px || void 0 === px ? void 0 : px.login : null)
          }
        }
        class Ag extends mg {
          constructor(xx, px) {
            super(xx, "google.com", px)
          }
        }
        class xZ extends Eg {
          constructor(xx, px, gx) {
            super(xx, "twitter.com", px, gx)
          }
        }

        function pZ(xx) {
          const {
            user: px,
            _tokenResponse: gx
          } = xx;
          return px.isAnonymous && !gx ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(xx) {
            var px, gx;
            if (!xx) return null;
            const {
              providerId: Zx
            } = xx, Px = xx.rawUserInfo ? JSON.parse(xx.rawUserInfo) : {}, Ux = xx.isNewUser || "identitytoolkit#SignupNewUserResponse" === xx.kind;
            if (!Zx && (null === xx || void 0 === xx ? void 0 : xx.idToken)) {
              const Zx = null === (gx = null === (px = mx(xx.idToken)) || void 0 === px ? void 0 : px.firebase) || void 0 === gx ? void 0 : gx.sign_in_provider;
              if (Zx) return new mg(Ux, "anonymous" !== Zx && "custom" !== Zx ? Zx : null)
            }
            if (!Zx) return null;
            switch (Zx) {
              case "facebook.com":
                return new jg(Ux, Px);
              case "github.com":
                return new Rg(Ux, Px);
              case "google.com":
                return new Ag(Ux, Px);
              case "twitter.com":
                return new xZ(Ux, Px, xx.screenName || null);
              case "custom":
              case "anonymous":
                return new mg(Ux, null);
              default:
                return new mg(Ux, Zx, Px)
            }
          }(gx)
        }

        function gZ(xx, px) {
          return (0, Zx.H)(xx).setPersistence(px)
        }

        function ZZ(xx) {
          return Xp(xx).initializeRecaptchaConfig()
        }

        function PZ(xx, px, gx, Px) {
          return (0, Zx.H)(xx).onIdTokenChanged(px, gx, Px)
        }

        function UZ(xx, px, gx) {
          return (0, Zx.H)(xx).beforeAuthStateChanged(px, gx)
        }

        function bZ(xx, px, gx, Px) {
          return (0, Zx.H)(xx).onAuthStateChanged(px, gx, Px)
        }

        function FZ(xx) {
          (0, Zx.H)(xx).useDeviceLanguage()
        }

        function fZ(xx, px) {
          return (0, Zx.H)(xx).updateCurrentUser(px)
        }

        function zZ(xx) {
          return (0, Zx.H)(xx).signOut()
        }
        async function kZ(xx) {
          return (0, Zx.H)(xx).delete()
        }
        class sZ {
          constructor(xx, px, gx) {
            this.type = xx, this.credential = px, this.auth = gx
          }
          static _fromIdtoken(xx, px) {
            return new sZ("enroll", xx, px)
          }
          static _fromMfaPendingCredential(xx) {
            return new sZ("signin", xx)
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
            var px, gx;
            if (null === xx || void 0 === xx ? void 0 : xx.multiFactorSession) {
              if (null === (px = xx.multiFactorSession) || void 0 === px ? void 0 : px.pendingCredential) return sZ._fromMfaPendingCredential(xx.multiFactorSession.pendingCredential);
              if (null === (gx = xx.multiFactorSession) || void 0 === gx ? void 0 : gx.idToken) return sZ._fromIdtoken(xx.multiFactorSession.idToken)
            }
            return null
          }
        }
        class aZ {
          constructor(xx, px, gx) {
            this.session = xx, this.hints = px, this.signInResolver = gx
          }
          static _fromError(xx, px) {
            const gx = Xp(xx),
              Zx = px.customData._serverResponse,
              Px = (Zx.mfaInfo || []).map((xx => Tg._fromServerResponse(gx, xx)));
            Lx(Zx.mfaPendingCredential, gx, "internal-error");
            const Ux = sZ._fromMfaPendingCredential(Zx.mfaPendingCredential);
            return new aZ(Ux, Px, (async xx => {
              const Px = await xx._process(gx, Ux);
              delete Zx.mfaInfo, delete Zx.mfaPendingCredential;
              const bx = Object.assign(Object.assign({}, Zx), {
                idToken: Px.idToken,
                refreshToken: Px.refreshToken
              });
              switch (px.operationType) {
                case "signIn":
                  const xx = await sg._fromIdTokenResponse(gx, px.operationType, bx);
                  return await gx._updateCurrentUser(xx.user), xx;
                case "reauthenticate":
                  return Lx(px.user, gx, "internal-error"), sg._forOperation(px.user, px.operationType, bx);
                default:
                  Yx(gx, "internal-error")
              }
            }))
          }
          async resolveSignIn(xx) {
            const px = xx;
            return this.signInResolver(px)
          }
        }

        function wZ(xx, px) {
          var gx;
          const Px = (0, Zx.H)(xx),
            Ux = px;
          return Lx(px.customData.operationType, Px, "argument-error"), Lx(null === (gx = Ux.customData._serverResponse) || void 0 === gx ? void 0 : gx.mfaPendingCredential, Px, "argument-error"), aZ._fromError(Px, Ux)
        }
        class NZ {
          constructor(xx) {
            this.user = xx, this.enrolledFactors = [], xx._onReload((px => {
              px.mfaInfo && (this.enrolledFactors = px.mfaInfo.map((px => Tg._fromServerResponse(xx.auth, px))))
            }))
          }
          static _fromUser(xx) {
            return new NZ(xx)
          }
          async getSession() {
            return sZ._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(xx, px) {
            const gx = xx,
              Zx = await this.getSession(),
              Px = await Ex(this.user, gx._process(this.user.auth, Zx, px));
            return await this.user._updateTokensIfNecessary(Px), this.user.reload()
          }
          async unenroll(xx) {
            const px = "string" === typeof xx ? xx : xx.uid,
              gx = await this.user.getIdToken();
            try {
              const xx = await Ex(this.user, (Zx = this.user.auth, Px = {
                idToken: gx,
                mfaEnrollmentId: px
              }, Wx(Zx, "POST", "/v2/accounts/mfaEnrollment:withdraw", Kx(Zx, Px))));
              this.enrolledFactors = this.enrolledFactors.filter((xx => {
                let {
                  uid: gx
                } = xx;
                return gx !== px
              })), await this.user._updateTokensIfNecessary(xx), await this.user.reload()
            } catch (Ux) {
              throw Ux
            }
            var Zx, Px
          }
        }
        const lZ = new WeakMap;

        function IZ(xx) {
          const px = (0, Zx.H)(xx);
          return lZ.has(px) || lZ.set(px, NZ._fromUser(px)), lZ.get(px)
        }
        const cZ = "__sak";
        class vZ {
          constructor(xx, px) {
            this.storageRetriever = xx, this.type = px
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(cZ, "1"), this.storage.removeItem(cZ), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (xx) {
              return Promise.resolve(!1)
            }
          }
          _set(xx, px) {
            return this.storage.setItem(xx, JSON.stringify(px)), Promise.resolve()
          }
          _get(xx) {
            const px = this.storage.getItem(xx);
            return Promise.resolve(px ? JSON.parse(px) : null)
          }
          _remove(xx) {
            return this.storage.removeItem(xx), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class dZ extends vZ {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (xx, px) => this.onStorageEvent(xx, px), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const xx = (0, Zx.K)();
              return ap(xx) || vp(xx)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (xx) {
                return !1
              }
            }(), this.fallbackToPolling = dp(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(xx) {
            for (const px of Object.keys(this.listeners)) {
              const gx = this.storage.getItem(px),
                Zx = this.localCache[px];
              gx !== Zx && xx(px, Zx, gx)
            }
          }
          onStorageEvent(xx) {
            let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!xx.key) return void this.forAllChangedKeys(((xx, px, gx) => {
              this.notifyListeners(xx, gx)
            }));
            const gx = xx.key;
            if (px ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const Zx = this.storage.getItem(gx);
              if (xx.newValue !== Zx) null !== xx.newValue ? this.storage.setItem(gx, xx.newValue) : this.storage.removeItem(gx);
              else if (this.localCache[gx] === xx.newValue && !px) return
            }
            const Px = () => {
                const xx = this.storage.getItem(gx);
                (px || this.localCache[gx] !== xx) && this.notifyListeners(gx, xx)
              },
              Ux = this.storage.getItem(gx);
            (0, Zx.P)() && 10 === document.documentMode && Ux !== xx.newValue && xx.newValue !== xx.oldValue ? setTimeout(Px, 10) : Px()
          }
          notifyListeners(xx, px) {
            this.localCache[xx] = px;
            const gx = this.listeners[xx];
            if (gx)
              for (const Zx of Array.from(gx)) Zx(px ? JSON.parse(px) : px)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((xx, px, gx) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: xx,
                  oldValue: px,
                  newValue: gx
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
          _addListener(xx, px) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[xx] || (this.listeners[xx] = new Set, this.localCache[xx] = this.storage.getItem(xx)), this.listeners[xx].add(px)
          }
          _removeListener(xx, px) {
            this.listeners[xx] && (this.listeners[xx].delete(px), 0 === this.listeners[xx].size && delete this.listeners[xx]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(xx, px) {
            await super._set(xx, px), this.localCache[xx] = JSON.stringify(px)
          }
          async _get(xx) {
            const px = await super._get(xx);
            return this.localCache[xx] = JSON.stringify(px), px
          }
          async _remove(xx) {
            await super._remove(xx), delete this.localCache[xx]
          }
        }
        dZ.type = "LOCAL";
        const YZ = dZ;
        class qZ extends vZ {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(xx, px) {}
          _removeListener(xx, px) {}
        }
        qZ.type = "SESSION";
        const hZ = qZ;
        class nZ {
          constructor(xx) {
            this.eventTarget = xx, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(xx) {
            const px = this.receivers.find((px => px.isListeningto(xx)));
            if (px) return px;
            const gx = new nZ(xx);
            return this.receivers.push(gx), gx
          }
          isListeningto(xx) {
            return this.eventTarget === xx
          }
          async handleEvent(xx) {
            const px = xx,
              {
                eventId: gx,
                eventType: Zx,
                data: Px
              } = px.data,
              Ux = this.handlersMap[Zx];
            if (!(null === Ux || void 0 === Ux ? void 0 : Ux.size)) return;
            px.ports[0].postMessage({
              status: "ack",
              eventId: gx,
              eventType: Zx
            });
            const bx = Array.from(Ux).map((async xx => xx(px.origin, Px))),
              Fx = await
            function(xx) {
              return Promise.all(xx.map((async xx => {
                try {
                  return {
                    fulfilled: !0,
                    value: await xx
                  }
                } catch (px) {
                  return {
                    fulfilled: !1,
                    reason: px
                  }
                }
              })))
            }(bx);
            px.ports[0].postMessage({
              status: "done",
              eventId: gx,
              eventType: Zx,
              response: Fx
            })
          }
          _subscribe(xx, px) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[xx] || (this.handlersMap[xx] = new Set), this.handlersMap[xx].add(px)
          }
          _unsubscribe(xx, px) {
            this.handlersMap[xx] && px && this.handlersMap[xx].delete(px), px && 0 !== this.handlersMap[xx].size || delete this.handlersMap[xx], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function oZ() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            gx = "";
          for (let Zx = 0; Zx < px; Zx++) gx += Math.floor(10 * Math.random());
          return xx + gx
        }
        nZ.receivers = [];
        class LZ {
          constructor(xx) {
            this.target = xx, this.handlers = new Set
          }
          removeMessageHandler(xx) {
            xx.messageChannel && (xx.messageChannel.port1.removeEventListener("message", xx.RI), xx.messageChannel.port1.close()), this.handlers.delete(xx)
          }
          async _send(xx, px) {
            let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const Zx = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!Zx) throw new Error("connection_unavailable");
            let Px, Ux;
            return new Promise(((bx, Fx) => {
              const fx = oZ("", 20);
              Zx.port1.start();
              const zx = setTimeout((() => {
                Fx(new Error("unsupported_event"))
              }), gx);
              Ux = {
                messageChannel: Zx,
                RI(xx) {
                  const px = xx;
                  if (px.data.eventId === fx) switch (px.data.status) {
                    case "ack":
                      clearTimeout(zx), Px = setTimeout((() => {
                        Fx(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(Px), bx(px.data.response);
                      break;
                    default:
                      clearTimeout(zx), clearTimeout(Px), Fx(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(Ux), Zx.port1.addEventListener("message", Ux.RI), this.target.postMessage({
                eventType: xx,
                eventId: fx,
                data: px
              }, [Zx.port2])
            })).finally((() => {
              Ux && this.removeMessageHandler(Ux)
            }))
          }
        }

        function TZ() {
          return window
        }

        function CZ() {
          return "undefined" !== typeof TZ().WorkerGlobalScope && "function" === typeof TZ().importScripts
        }
        const HZ = "firebaseLocalStorageDb",
          BZ = "firebaseLocalStorage",
          eZ = "fbase_key";
        class XZ {
          constructor(xx) {
            this.request = xx
          }
          toPromise() {
            return new Promise(((xx, px) => {
              this.request.addEventListener("success", (() => {
                xx(this.request.result)
              })), this.request.addEventListener("error", (() => {
                px(this.request.error)
              }))
            }))
          }
        }

        function yZ(xx, px) {
          return xx.transaction([BZ], px ? "readwrite" : "readonly").objectStore(BZ)
        }

        function DZ() {
          const xx = indexedDB.open(HZ, 1);
          return new Promise(((px, gx) => {
            xx.addEventListener("error", (() => {
              gx(xx.error)
            })), xx.addEventListener("upgradeneeded", (() => {
              const px = xx.result;
              try {
                px.createObjectStore(BZ, {
                  keyPath: eZ
                })
              } catch (Zx) {
                gx(Zx)
              }
            })), xx.addEventListener("success", (async () => {
              const gx = xx.result;
              gx.objectStoreNames.contains(BZ) ? px(gx) : (gx.close(), await
                function() {
                  const xx = indexedDB.deleteDatabase(HZ);
                  return new XZ(xx).toPromise()
                }(), px(await DZ()))
            }))
          }))
        }
        async function JZ(xx, px, gx) {
          const Zx = yZ(xx, !0).put({
            [eZ]: px,
            value: gx
          });
          return new XZ(Zx).toPromise()
        }

        function QZ(xx, px) {
          const gx = yZ(xx, !0).delete(px);
          return new XZ(gx).toPromise()
        }
        class KZ {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await DZ()), this.db
          }
          async _withRetries(xx) {
            let px = 0;
            for (;;) try {
              const px = await this._openDb();
              return await xx(px)
            } catch (gx) {
              if (px++ > 3) throw gx;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return CZ() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = nZ._getInstance(CZ() ? self : null), this.receiver._subscribe("keyChanged", (async (xx, px) => ({
              keyProcessed: (await this._poll()).includes(px.key)
            }))), this.receiver._subscribe("ping", (async (xx, px) => ["keyChanged"]))
          }
          async initializeSender() {
            var xx, px;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (xx) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new LZ(this.activeServiceWorker);
            const gx = await this.sender._send("ping", {}, 800);
            gx && (null === (xx = gx[0]) || void 0 === xx ? void 0 : xx.fulfilled) && (null === (px = gx[0]) || void 0 === px ? void 0 : px.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(xx) {
            if (this.sender && this.activeServiceWorker && function() {
                var xx;
                return (null === (xx = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === xx ? void 0 : xx.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: xx
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (px) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const xx = await DZ();
              return await JZ(xx, cZ, "1"), await QZ(xx, cZ), !0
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
          async _set(xx, px) {
            return this._withPendingWrite((async () => (await this._withRetries((gx => JZ(gx, xx, px))), this.localCache[xx] = px, this.notifyServiceWorker(xx))))
          }
          async _get(xx) {
            const px = await this._withRetries((px => async function(xx, px) {
              const gx = yZ(xx, !1).get(px),
                Zx = await new XZ(gx).toPromise();
              return void 0 === Zx ? null : Zx.value
            }(px, xx)));
            return this.localCache[xx] = px, px
          }
          async _remove(xx) {
            return this._withPendingWrite((async () => (await this._withRetries((px => QZ(px, xx))), delete this.localCache[xx], this.notifyServiceWorker(xx))))
          }
          async _poll() {
            const xx = await this._withRetries((xx => {
              const px = yZ(xx, !1).getAll();
              return new XZ(px).toPromise()
            }));
            if (!xx) return [];
            if (0 !== this.pendingWrites) return [];
            const px = [],
              gx = new Set;
            for (const {
                fbase_key: Zx,
                value: Px
              }
              of xx) gx.add(Zx), JSON.stringify(this.localCache[Zx]) !== JSON.stringify(Px) && (this.notifyListeners(Zx, Px), px.push(Zx));
            for (const Zx of Object.keys(this.localCache)) this.localCache[Zx] && !gx.has(Zx) && (this.notifyListeners(Zx, null), px.push(Zx));
            return px
          }
          notifyListeners(xx, px) {
            this.localCache[xx] = px;
            const gx = this.listeners[xx];
            if (gx)
              for (const Zx of Array.from(gx)) Zx(px)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(xx, px) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[xx] || (this.listeners[xx] = new Set, this._get(xx)), this.listeners[xx].add(px)
          }
          _removeListener(xx, px) {
            this.listeners[xx] && (this.listeners[xx].delete(px), 0 === this.listeners[xx].size && delete this.listeners[xx]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        KZ.type = "LOCAL";
        const WZ = KZ;
        const tZ = 1e12;
        class OZ {
          constructor(xx) {
            this.auth = xx, this.counter = tZ, this._widgets = new Map
          }
          render(xx, px) {
            const gx = this.counter;
            return this._widgets.set(gx, new VZ(xx, this.auth.name, px || {})), this.counter++, gx
          }
          reset(xx) {
            var px;
            const gx = xx || tZ;
            null === (px = this._widgets.get(gx)) || void 0 === px || px.delete(), this._widgets.delete(gx)
          }
          getResponse(xx) {
            var px;
            const gx = xx || tZ;
            return (null === (px = this._widgets.get(gx)) || void 0 === px ? void 0 : px.getResponse()) || ""
          }
          async execute(xx) {
            var px;
            const gx = xx || tZ;
            return null === (px = this._widgets.get(gx)) || void 0 === px || px.execute(), ""
          }
        }
        class VZ {
          constructor(xx, px, gx) {
            this.params = gx, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const Zx = "string" === typeof xx ? document.getElementById(xx) : xx;
            Lx(Zx, "argument-error", {
              appName: px
            }), this.container = Zx, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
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
                const px = [],
                  gx = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let Zx = 0; Zx < xx; Zx++) px.push(gx.charAt(Math.floor(Math.random() * gx.length)));
                return px.join("")
              }(50);
              const {
                callback: xx,
                "expired-callback": px
              } = this.params;
              if (xx) try {
                xx(this.responseToken)
              } catch (gx) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, px) try {
                  px()
                } catch (gx) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const MZ = Tp("rcb"),
          GZ = new Xx(3e4, 6e4);
        class SZ {
          constructor() {
            var xx;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (xx = TZ().grecaptcha) || void 0 === xx ? void 0 : xx.render)
          }
          load(xx) {
            let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return Lx(function(xx) {
              return xx.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(xx)
            }(px), xx, "argument-error"), this.shouldResolveImmediately(px) && hp(TZ().grecaptcha) ? Promise.resolve(TZ().grecaptcha) : new Promise(((gx, Px) => {
              const Ux = TZ().setTimeout((() => {
                Px(qx(xx, "network-request-failed"))
              }), GZ.get());
              TZ()[MZ] = () => {
                TZ().clearTimeout(Ux), delete TZ()[MZ];
                const Zx = TZ().grecaptcha;
                if (!Zx || !hp(Zx)) return void Px(qx(xx, "internal-error"));
                const bx = Zx.render;
                Zx.render = (xx, px) => {
                  const gx = bx(xx, px);
                  return this.counter++, gx
                }, this.hostLanguage = px, gx(Zx)
              };
              Lp(`https://www.google.com/recaptcha/api.js??${(0,Zx.$)({onload:MZ,render:"explicit",hl:px})}`).catch((() => {
                clearTimeout(Ux), Px(qx(xx, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(xx) {
            var px;
            return !!(null === (px = TZ().grecaptcha) || void 0 === px ? void 0 : px.render) && (xx === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class uZ {
          async load(xx) {
            return new OZ(xx)
          }
          clearedOneInstance() {}
        }
        const iZ = "recaptcha",
          rZ = {
            theme: "light",
            type: "image"
          };
        class mZ {
          constructor(xx) {
            let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, rZ),
              gx = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = px, this.type = iZ, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = Xp(gx), this.isInvisible = "invisible" === this.parameters.size, Lx("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const Zx = "string" === typeof xx ? document.getElementById(xx) : xx;
            Lx(Zx, this.auth, "argument-error"), this.container = Zx, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new uZ : new SZ, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const xx = await this.render(),
              px = this.getAssertedRecaptcha(),
              gx = px.getResponse(xx);
            return gx || new Promise((gx => {
              const Zx = xx => {
                xx && (this.tokenChangeListeners.delete(Zx), gx(xx))
              };
              this.tokenChangeListeners.add(Zx), this.isInvisible && px.execute(xx)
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
            Lx(!this.parameters.sitekey, this.auth, "argument-error"), Lx(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), Lx("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(xx) {
            return px => {
              if (this.tokenChangeListeners.forEach((xx => xx(px))), "function" === typeof xx) xx(px);
              else if ("string" === typeof xx) {
                const gx = TZ()[xx];
                "function" === typeof gx && gx(px)
              }
            }
          }
          assertNotDestroyed() {
            Lx(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let xx = this.container;
              if (!this.isInvisible) {
                const px = document.createElement("div");
                xx.appendChild(px), xx = px
              }
              this.widgetId = this.getAssertedRecaptcha().render(xx, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            Lx(Bx() && !CZ(), this.auth, "internal-error"), await
            function() {
              let xx = null;
              return new Promise((px => {
                "complete" !== document.readyState ? (xx = () => px(), window.addEventListener("load", xx)) : px()
              })).catch((px => {
                throw xx && window.removeEventListener("load", xx), px
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const xx = await async function(xx) {
              return (await Wx(xx, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            Lx(xx, this.auth, "internal-error"), this.parameters.sitekey = xx
          }
          getAssertedRecaptcha() {
            return Lx(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class EZ {
          constructor(xx, px) {
            this.verificationId = xx, this.onConfirmation = px
          }
          confirm(xx) {
            const px = jp._fromVerification(this.verificationId, xx);
            return this.onConfirmation(px)
          }
        }
        async function jZ(xx, px, gx) {
          const Px = Xp(xx),
            Ux = await xP(Px, px, (0, Zx.H)(gx));
          return new EZ(Ux, (xx => hg(Px, xx)))
        }
        async function RZ(xx, px, gx) {
          const Px = (0, Zx.H)(xx);
          await dg(!1, Px, "phone");
          const Ux = await xP(Px.auth, px, (0, Zx.H)(gx));
          return new EZ(Ux, (xx => ng(Px, xx)))
        }
        async function AZ(xx, px, gx) {
          const Px = (0, Zx.H)(xx),
            Ux = await xP(Px.auth, px, (0, Zx.H)(gx));
          return new EZ(Ux, (xx => og(Px, xx)))
        }
        async function xP(xx, px, gx) {
          var Zx;
          const Px = await gx.verify();
          try {
            let Ux;
            if (Lx("string" === typeof Px, xx, "argument-error"), Lx(gx.type === iZ, xx, "argument-error"), Ux = "string" === typeof px ? {
                phoneNumber: px
              } : px, "session" in Ux) {
              const px = Ux.session;
              if ("phoneNumber" in Ux) {
                Lx("enroll" === px.type, xx, "internal-error");
                const gx = await
                function(xx, px) {
                  return Wx(xx, "POST", "/v2/accounts/mfaEnrollment:start", Kx(xx, px))
                }(xx, {
                  idToken: px.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: Ux.phoneNumber,
                    recaptchaToken: Px
                  }
                });
                return gx.phoneSessionInfo.sessionInfo
              } {
                Lx("signin" === px.type, xx, "internal-error");
                const gx = (null === (Zx = Ux.multiFactorHint) || void 0 === Zx ? void 0 : Zx.uid) || Ux.multiFactorUid;
                Lx(gx, xx, "missing-multi-factor-info");
                const bx = await
                function(xx, px) {
                  return Wx(xx, "POST", "/v2/accounts/mfaSignIn:start", Kx(xx, px))
                }(xx, {
                  mfaPendingCredential: px.credential,
                  mfaEnrollmentId: gx,
                  phoneSignInInfo: {
                    recaptchaToken: Px
                  }
                });
                return bx.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: px
              } = await async function(xx, px) {
                return Wx(xx, "POST", "/v1/accounts:sendVerificationCode", Kx(xx, px))
              }(xx, {
                phoneNumber: Ux.phoneNumber,
                recaptchaToken: Px
              });
              return px
            }
          } finally {
            gx._reset()
          }
        }
        async function pP(xx, px) {
          await vg((0, Zx.H)(xx), px)
        }
        class gP {
          constructor(xx) {
            this.providerId = gP.PROVIDER_ID, this.auth = Xp(xx)
          }
          verifyPhoneNumber(xx, px) {
            return xP(this.auth, xx, (0, Zx.H)(px))
          }
          static credential(xx, px) {
            return jp._fromVerification(xx, px)
          }
          static credentialFromResult(xx) {
            const px = xx;
            return gP.credentialFromTaggedObject(px)
          }
          static credentialFromError(xx) {
            return gP.credentialFromTaggedObject(xx.customData || {})
          }
          static credentialFromTaggedObject(xx) {
            let {
              _tokenResponse: px
            } = xx;
            if (!px) return null;
            const {
              phoneNumber: gx,
              temporaryProof: Zx
            } = px;
            return gx && Zx ? jp._fromTokenResponse(gx, Zx) : null
          }
        }

        function ZP(xx, px) {
          return px ? Up(px) : (Lx(xx._popupRedirectResolver, xx, "argument-error"), xx._popupRedirectResolver)
        }
        gP.PROVIDER_ID = "phone", gP.PHONE_SIGN_IN_METHOD = "phone";
        class PP extends Wp {
          constructor(xx) {
            super("custom", "custom"), this.params = xx
          }
          _getIdTokenResponse(xx) {
            return rp(xx, this._buildIdpRequest())
          }
          _linkToIdToken(xx, px) {
            return rp(xx, this._buildIdpRequest(px))
          }
          _getReauthenticationResolver(xx) {
            return rp(xx, this._buildIdpRequest())
          }
          _buildIdpRequest(xx) {
            const px = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return xx && (px.idToken = xx), px
          }
        }

        function UP(xx) {
          return qg(xx.auth, new PP(xx), xx.bypassAuthState)
        }

        function bP(xx) {
          const {
            auth: px,
            user: gx
          } = xx;
          return Lx(gx, px, "internal-error"), Yg(gx, new PP(xx), xx.bypassAuthState)
        }
        async function FP(xx) {
          const {
            auth: px,
            user: gx
          } = xx;
          return Lx(gx, px, "internal-error"), vg(gx, new PP(xx), xx.bypassAuthState)
        }
        class fP {
          constructor(xx, px, gx, Zx) {
            let Px = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = xx, this.resolver = gx, this.user = Zx, this.bypassAuthState = Px, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(px) ? px : [px]
          }
          execute() {
            return new Promise((async (xx, px) => {
              this.pendingPromise = {
                resolve: xx,
                reject: px
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (gx) {
                this.reject(gx)
              }
            }))
          }
          async onAuthEvent(xx) {
            const {
              urlResponse: px,
              sessionId: gx,
              postBody: Zx,
              tenantId: Px,
              error: Ux,
              type: bx
            } = xx;
            if (Ux) return void this.reject(Ux);
            const Fx = {
              auth: this.auth,
              requestUri: px,
              sessionId: gx,
              tenantId: Px || void 0,
              postBody: Zx || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(bx)(Fx))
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
                return UP;
              case "linkViaPopup":
              case "linkViaRedirect":
                return FP;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return bP;
              default:
                Yx(this.auth, "internal-error")
            }
          }
          resolve(xx) {
            Cx(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(xx), this.unregisterAndCleanUp()
          }
          reject(xx) {
            Cx(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(xx), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const zP = new Xx(2e3, 1e4);
        async function kP(xx, px, gx) {
          const Zx = Xp(xx);
          nx(xx, px, pg);
          const Px = ZP(Zx, gx);
          return new wP(Zx, "signInViaPopup", px, Px).executeNotNull()
        }
        async function sP(xx, px, gx) {
          const Px = (0, Zx.H)(xx);
          nx(Px.auth, px, pg);
          const Ux = ZP(Px.auth, gx);
          return new wP(Px.auth, "reauthViaPopup", px, Ux, Px).executeNotNull()
        }
        async function aP(xx, px, gx) {
          const Px = (0, Zx.H)(xx);
          nx(Px.auth, px, pg);
          const Ux = ZP(Px.auth, gx);
          return new wP(Px.auth, "linkViaPopup", px, Ux, Px).executeNotNull()
        }
        class wP extends fP {
          constructor(xx, px, gx, Zx, Px) {
            super(xx, px, Zx, Px), this.provider = gx, this.authWindow = null, this.pollId = null, wP.currentPopupAction && wP.currentPopupAction.cancel(), wP.currentPopupAction = this
          }
          async executeNotNull() {
            const xx = await this.execute();
            return Lx(xx, this.auth, "internal-error"), xx
          }
          async onExecution() {
            Cx(1 === this.filter.length, "Popup operations only handle one event");
            const xx = oZ();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], xx), this.authWindow.associatedEvent = xx, this.resolver._originValidation(this.auth).catch((xx => {
              this.reject(xx)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (xx => {
              xx || this.reject(qx(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var xx;
            return (null === (xx = this.authWindow) || void 0 === xx ? void 0 : xx.associatedEvent) || null
          }
          cancel() {
            this.reject(qx(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, wP.currentPopupAction = null
          }
          pollUserCancellation() {
            const xx = () => {
              var px, gx;
              (null === (gx = null === (px = this.authWindow) || void 0 === px ? void 0 : px.window) || void 0 === gx ? void 0 : gx.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(qx(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(xx, zP.get())
            };
            xx()
          }
        }
        wP.currentPopupAction = null;
        const NP = "pendingRedirect",
          lP = new Map;
        class IP extends fP {
          constructor(xx, px) {
            super(xx, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], px, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let xx = lP.get(this.auth._key());
            if (!xx) {
              try {
                const px = await async function(xx, px) {
                  const gx = YP(px),
                    Zx = dP(xx);
                  if (!await Zx._isAvailable()) return !1;
                  const Px = "true" === await Zx._get(gx);
                  return await Zx._remove(gx), Px
                }(this.resolver, this.auth) ? await super.execute() : null;
                xx = () => Promise.resolve(px)
              } catch (px) {
                xx = () => Promise.reject(px)
              }
              lP.set(this.auth._key(), xx)
            }
            return this.bypassAuthState || lP.set(this.auth._key(), (() => Promise.resolve(null))), xx()
          }
          async onAuthEvent(xx) {
            if ("signInViaRedirect" === xx.type) return super.onAuthEvent(xx);
            if ("unknown" !== xx.type) {
              if (xx.eventId) {
                const px = await this.auth._redirectUserForId(xx.eventId);
                if (px) return this.user = px, super.onAuthEvent(xx);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function cP(xx, px) {
          return dP(xx)._set(YP(px), "true")
        }

        function vP(xx, px) {
          lP.set(xx._key(), px)
        }

        function dP(xx) {
          return Up(xx._redirectPersistence)
        }

        function YP(xx) {
          return fp(NP, xx.config.apiKey, xx.name)
        }

        function qP(xx, px, gx) {
          return async function(xx, px, gx) {
            const Zx = Xp(xx);
            nx(xx, px, pg), await Zx._initializationPromise;
            const Px = ZP(Zx, gx);
            return await cP(Px, Zx), Px._openRedirect(Zx, px, "signInViaRedirect")
          }(xx, px, gx)
        }

        function hP(xx, px, gx) {
          return async function(xx, px, gx) {
            const Px = (0, Zx.H)(xx);
            nx(Px.auth, px, pg), await Px.auth._initializationPromise;
            const Ux = ZP(Px.auth, gx);
            await cP(Ux, Px.auth);
            const bx = await TP(Px);
            return Ux._openRedirect(Px.auth, px, "reauthViaRedirect", bx)
          }(xx, px, gx)
        }

        function nP(xx, px, gx) {
          return async function(xx, px, gx) {
            const Px = (0, Zx.H)(xx);
            nx(Px.auth, px, pg), await Px.auth._initializationPromise;
            const Ux = ZP(Px.auth, gx);
            await dg(!1, Px, px.providerId), await cP(Ux, Px.auth);
            const bx = await TP(Px);
            return Ux._openRedirect(Px.auth, px, "linkViaRedirect", bx)
          }(xx, px, gx)
        }
        async function oP(xx, px) {
          return await Xp(xx)._initializationPromise, LP(xx, px, !1)
        }
        async function LP(xx, px) {
          let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const Zx = Xp(xx),
            Px = ZP(Zx, px),
            Ux = new IP(Zx, Px, gx),
            bx = await Ux.execute();
          return bx && !gx && (delete bx.user._redirectEventId, await Zx._persistUserIfCurrent(bx.user), await Zx._setRedirectUser(null, px)), bx
        }
        async function TP(xx) {
          const px = oZ(`${xx.uid}:::`);
          return xx._redirectEventId = px, await xx.auth._setRedirectUser(xx), await xx.auth._persistUserIfCurrent(xx), px
        }
        class CP {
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
            let px = !1;
            return this.consumers.forEach((gx => {
              this.isEventForConsumer(xx, gx) && (px = !0, this.sendToConsumer(xx, gx), this.saveEventToCache(xx))
            })), this.hasHandledPotentialRedirect || ! function(xx) {
              switch (xx.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return BP(xx);
                default:
                  return !1
              }
            }(xx) || (this.hasHandledPotentialRedirect = !0, px || (this.queuedRedirectEvent = xx, px = !0)), px
          }
          sendToConsumer(xx, px) {
            var gx;
            if (xx.error && !BP(xx)) {
              const Zx = (null === (gx = xx.error.code) || void 0 === gx ? void 0 : gx.split("auth/")[1]) || "internal-error";
              px.onError(qx(this.auth, Zx))
            } else px.onAuthEvent(xx)
          }
          isEventForConsumer(xx, px) {
            const gx = null === px.eventId || !!xx.eventId && xx.eventId === px.eventId;
            return px.filter.includes(xx.type) && gx
          }
          hasEventBeenHandled(xx) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(HP(xx))
          }
          saveEventToCache(xx) {
            this.cachedEventUids.add(HP(xx)), this.lastProcessedEventTime = Date.now()
          }
        }

        function HP(xx) {
          return [xx.type, xx.eventId, xx.sessionId, xx.tenantId].filter((xx => xx)).join("-")
        }

        function BP(xx) {
          let {
            type: px,
            error: gx
          } = xx;
          return "unknown" === px && "auth/no-auth-event" === (null === gx || void 0 === gx ? void 0 : gx.code)
        }
        const eP = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          XP = /^https?/;
        async function yP(xx) {
          if (xx.config.emulator) return;
          const {
            authorizedDomains: px
          } = await async function(xx) {
            return Wx(xx, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(xx);
          for (const Zx of px) try {
            if (DP(Zx)) return
          } catch (gx) {}
          Yx(xx, "unauthorized-domain")
        }

        function DP(xx) {
          const px = Hx(),
            {
              protocol: gx,
              hostname: Zx
            } = new URL(px);
          if (xx.startsWith("chrome-extension://")) {
            const Px = new URL(xx);
            return "" === Px.hostname && "" === Zx ? "chrome-extension:" === gx && xx.replace("chrome-extension://", "") === px.replace("chrome-extension://", "") : "chrome-extension:" === gx && Px.hostname === Zx
          }
          if (!XP.test(gx)) return !1;
          if (eP.test(xx)) return Zx === xx;
          const Px = xx.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + Px + "|" + Px + ")$", "i").test(Zx)
        }
        const JP = new Xx(3e4, 6e4);

        function QP() {
          const xx = TZ().___jsl;
          if (null === xx || void 0 === xx ? void 0 : xx.H)
            for (const px of Object.keys(xx.H))
              if (xx.H[px].r = xx.H[px].r || [], xx.H[px].L = xx.H[px].L || [], xx.H[px].r = [...xx.H[px].L], xx.CP)
                for (let gx = 0; gx < xx.CP.length; gx++) xx.CP[gx] = null
        }
        let KP = null;

        function WP(xx) {
          return KP = KP || function(xx) {
            return new Promise(((px, gx) => {
              var Zx, Px, Ux;

              function bx() {
                QP(), gapi.load("gapi.iframes", {
                  callback: () => {
                    px(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    QP(), gx(qx(xx, "network-request-failed"))
                  },
                  timeout: JP.get()
                })
              }
              if (null === (Px = null === (Zx = TZ().gapi) || void 0 === Zx ? void 0 : Zx.iframes) || void 0 === Px ? void 0 : Px.Iframe) px(gapi.iframes.getContext());
              else {
                if (!(null === (Ux = TZ().gapi) || void 0 === Ux ? void 0 : Ux.load)) {
                  const px = Tp("iframefcb");
                  return TZ()[px] = () => {
                    gapi.load ? bx() : gx(qx(xx, "network-request-failed"))
                  }, Lp(`https://apis.google.com/js/api.js?onload=${px}`).catch((xx => gx(xx)))
                }
                bx()
              }
            })).catch((xx => {
              throw KP = null, xx
            }))
          }(xx), KP
        }
        const tP = new Xx(5e3, 15e3),
          OP = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          VP = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function MP(xx) {
          const px = xx.config;
          Lx(px.authDomain, xx, "auth-domain-config-required");
          const gx = px.emulator ? yx(px, "emulator/auth/iframe") : `https://${xx.config.authDomain}/__/auth/iframe`,
            Ux = {
              apiKey: px.apiKey,
              appName: xx.name,
              v: Px.e
            },
            bx = VP.get(xx.config.apiHost);
          bx && (Ux.eid = bx);
          const Fx = xx._getFrameworks();
          return Fx.length && (Ux.fw = Fx.join(",")), `${gx}?${(0,Zx.$)(Ux).slice(1)}`
        }
        const GP = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class SP {
          constructor(xx) {
            this.window = xx, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (xx) {}
          }
        }

        function uP(xx, px, gx) {
          let Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            Ux = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const bx = Math.max((window.screen.availHeight - Ux) / 2, 0).toString(),
            Fx = Math.max((window.screen.availWidth - Px) / 2, 0).toString();
          let fx = "";
          const zx = Object.assign(Object.assign({}, GP), {
              width: Px.toString(),
              height: Ux.toString(),
              top: bx,
              left: Fx
            }),
            kx = (0, Zx.K)().toLowerCase();
          gx && (fx = wp(kx) ? "_blank" : gx), sp(kx) && (px = px || "http://localhost", zx.scrollbars = "yes");
          const sx = Object.entries(zx).reduce(((xx, px) => {
            let [gx, Zx] = px;
            return `${xx}${gx}=${Zx},`
          }), "");
          if (function() {
              var xx;
              return vp(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Zx.K)()) && !!(null === (xx = window.navigator) || void 0 === xx ? void 0 : xx.standalone)
            }(kx) && "_self" !== fx) return function(xx, px) {
            const gx = document.createElement("a");
            gx.href = xx, gx.target = px;
            const Zx = document.createEvent("MouseEvent");
            Zx.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), gx.dispatchEvent(Zx)
          }(px || "", fx), new SP(null);
          const ax = window.open(px || "", fx, sx);
          Lx(ax, xx, "popup-blocked");
          try {
            ax.focus()
          } catch (wx) {}
          return new SP(ax)
        }
        const iP = "__/auth/handler",
          rP = "emulator/auth/handler",
          mP = encodeURIComponent("fac");
        async function EP(xx, px, gx, Ux, bx, Fx) {
            Lx(xx.config.authDomain, xx, "auth-domain-config-required"), Lx(xx.config.apiKey, xx, "invalid-api-key");
            const fx = {
              apiKey: xx.config.apiKey,
              appName: xx.name,
              authType: gx,
              redirectUrl: Ux,
              v: Px.e,
              eventId: bx
            };
            if (px instanceof pg) {
              px.setDefaultLanguage(xx.languageCode), fx.providerId = px.providerId || "", (0, Zx.O)(px.getCustomParameters()) || (fx.customParameters = JSON.stringify(px.getCustomParameters()));
              for (const [xx, px] of Object.entries(Fx || {})) fx[xx] = px
            }
            if (px instanceof gg) {
              const xx = px.getScopes().filter((xx => "" !== xx));
              xx.length > 0 && (fx.scopes = xx.join(","))
            }
            xx.tenantId && (fx.tid = xx.tenantId);
            const zx = fx;
            for (const Zx of Object.keys(zx)) void 0 === zx[Zx] && delete zx[Zx];
            const kx = await xx._getAppCheckToken(),
              sx = kx ? `#${mP}=${encodeURIComponent(kx)}` : "";
            return `${function(xx){let{config:px}=xx;if(!px.emulator)return`
            https: //${px.authDomain}/${iP}`;return yx(px,rP)}(xx)}?${(0,Zx.$)(zx).slice(1)}${sx}`}const jP="webStorageSupport";const RP=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=hZ,this._completeRedirectFn=LP,this._overrideRedirectResult=vP}async _openPopup(xx,px,gx,Zx){var Px;Cx(null===(Px=this.eventManagers[xx._key()])||void 0===Px?void 0:Px.manager,"_initialize() not called before _openPopup()");return uP(xx,await EP(xx,px,gx,Hx(),Zx),oZ())}async _openRedirect(xx,px,gx,Zx){await this._originValidation(xx);return function(xx){TZ().location.href=xx}(await EP(xx,px,gx,Hx(),Zx)),new Promise((()=>{}))}_initialize(xx){const px=xx._key();if(this.eventManagers[px]){const{manager:xx,promise:gx}=this.eventManagers[px];return xx?Promise.resolve(xx):(Cx(gx,"If manager is not set, promise should be"),gx)}const gx=this.initAndGetManager(xx);return this.eventManagers[px]={promise:gx},gx.catch((()=>{delete this.eventManagers[px]})),gx}async initAndGetManager(xx){const px=await async function(xx){const px=await WP(xx),gx=TZ().gapi;return Lx(gx,xx,"internal-error"),px.open({where:document.body,url:MP(xx),messageHandlersFilter:gx.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:OP,dontclear:!0},(px=>new Promise((async(gx,Zx)=>{await px.restyle({setHideOnLeave:!1});const Px=qx(xx,"network-request-failed"),Ux=TZ().setTimeout((()=>{Zx(Px)}),tP.get());function bx(){TZ().clearTimeout(Ux),gx(px)}px.ping(bx).then(bx,(()=>{Zx(Px)}))}))))}(xx),gx=new CP(xx);return px.register("authEvent",(px=>{Lx(null===px||void 0===px?void 0:px.authEvent,xx,"invalid-auth-event");return{status:gx.onEvent(px.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[xx._key()]={manager:gx},this.iframes[xx._key()]=px,gx}_isIframeWebStorageSupported(xx,px){this.iframes[xx._key()].send(jP,{type:jP},(gx=>{var Zx;const Px=null===(Zx=null===gx||void 0===gx?void 0:gx[0])||void 0===Zx?void 0:Zx[jP];void 0!==Px&&px(!!Px),Yx(xx,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(xx){const px=xx._key();return this.originValidationPromises[px]||(this.originValidationPromises[px]=yP(xx)),this.originValidationPromises[px]}get _shouldInitProactively(){return dp()||ap()||vp()}};class AP{constructor(xx){this.factorId=xx}_process(xx,px,gx){switch(px.type){case"enroll":return this._finalizeEnroll(xx,px.credential,gx);case"signin":return this._finalizeSignIn(xx,px.credential);default:return Tx("unexpected MultiFactorSessionType")}}}class xU extends AP{constructor(xx){super("phone"),this.credential=xx}static _fromCredential(xx){return new xU(xx)}_finalizeEnroll(xx,px,gx){return function(xx,px){return Wx(xx,"POST","/v2/accounts/mfaEnrollment:finalize",Kx(xx,px))}(xx,{idToken:px,displayName:gx,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(xx,px){return function(xx,px){return Wx(xx,"POST","/v2/accounts/mfaSignIn:finalize",Kx(xx,px))}(xx,{mfaPendingCredential:px,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class pU{constructor(){}static assertion(xx){return xU._fromCredential(xx)}}pU.FACTOR_ID="phone";class gU{static assertionForEnrollment(xx,px){return ZU._fromSecret(xx,px)}static assertionForSignIn(xx,px){return ZU._fromEnrollmentId(xx,px)}static async generateSecret(xx){const px=xx;Lx("undefined"!==typeof px.auth,"internal-error");const gx=await(Zx=px.auth,Px={idToken:px.credential,totpEnrollmentInfo:{}},Wx(Zx,"POST","/v2/accounts/mfaEnrollment:start",Kx(Zx,Px)));var Zx,Px;return PU._fromStartTotpMfaEnrollmentResponse(gx,px.auth)}}gU.FACTOR_ID="totp";class ZU extends AP{constructor(xx,px,gx){super("totp"),this.otp=xx,this.enrollmentId=px,this.secret=gx}static _fromSecret(xx,px){return new ZU(px,void 0,xx)}static _fromEnrollmentId(xx,px){return new ZU(px,xx)}async _finalizeEnroll(xx,px,gx){return Lx("undefined"!==typeof this.secret,xx,"argument-error"),function(xx,px){return Wx(xx,"POST","/v2/accounts/mfaEnrollment:finalize",Kx(xx,px))}(xx,{idToken:px,displayName:gx,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(xx,px){Lx(void 0!==this.enrollmentId&&void 0!==this.otp,xx,"argument-error");const gx={verificationCode:this.otp};return function(xx,px){return Wx(xx,"POST","/v2/accounts/mfaSignIn:finalize",Kx(xx,px))}(xx,{mfaPendingCredential:px,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:gx})}}class PU{constructor(xx,px,gx,Zx,Px,Ux,bx){this.sessionInfo=Ux,this.auth=bx,this.secretKey=xx,this.hashingAlgorithm=px,this.codeLength=gx,this.codeIntervalSeconds=Zx,this.enrollmentCompletionDeadline=Px}static _fromStartTotpMfaEnrollmentResponse(xx,px){return new PU(xx.totpSessionInfo.sharedSecretKey,xx.totpSessionInfo.hashingAlgorithm,xx.totpSessionInfo.verificationCodeLength,xx.totpSessionInfo.periodSec,new Date(xx.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),xx.totpSessionInfo.sessionInfo,px)}_makeTotpVerificationInfo(xx){return{sessionInfo:this.sessionInfo,verificationCode:xx}}generateQrCodeUrl(xx,px){var gx;let Zx=!1;return(UU(xx)||UU(px))&&(Zx=!0),Zx&&(UU(xx)&&(xx=(null===(gx=this.auth.currentUser)||void 0===gx?void 0:gx.email)||"unknownuser"),UU(px)&&(px=this.auth.name)),`otpauth://totp/${px}:${xx}?secret=${this.secretKey}&issuer=${px}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function UU(xx){return"undefined"===typeof xx||0===(null===xx||void 0===xx?void 0:xx.length)}var bU="@firebase/auth",FU="0.23.2";class fU{constructor(xx){this.auth=xx,this.internalListeners=new Map}getUid(){var xx;return this.assertAuthConfigured(),(null===(xx=this.auth.currentUser)||void 0===xx?void 0:xx.uid)||null}async getToken(xx){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(xx)}}addAuthTokenListener(xx){if(this.assertAuthConfigured(),this.internalListeners.has(xx))return;const px=this.auth.onIdTokenChanged((px=>{xx((null===px||void 0===px?void 0:px.stsTokenManager.accessToken)||null)}));this.internalListeners.set(xx,px),this.updateProactiveRefresh()}removeAuthTokenListener(xx){this.assertAuthConfigured();const px=this.internalListeners.get(xx);px&&(this.internalListeners.delete(xx),px(),this.updateProactiveRefresh())}assertAuthConfigured(){Lx(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const zU=(0,Zx.E)("authIdTokenMaxAge")||300;let kU=null;const sU=xx=>async px=>{const gx=px&&await px.getIdTokenResult(),Zx=gx&&((new Date).getTime()-Date.parse(gx.issuedAtTime))/1e3;if(Zx&&Zx>zU)return;const Px=null===gx||void 0===gx?void 0:gx.token;kU!==Px&&(kU=Px,await fetch(xx,{method:Px?"POST":"DELETE",headers:Px?{Authorization:`Bearer ${Px}`}:{}}))};function aU(){let xx=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,Px.H)();const px=(0,Px.u)(xx,"auth");if(px.isInitialized())return px.getImmediate();const gx=Dp(xx,{popupRedirectResolver:RP,persistence:[WZ,YZ,hZ]}),Ux=(0,Zx.E)("authTokenSyncURL");if(Ux){const xx=sU(Ux);UZ(gx,xx,(()=>xx(gx.currentUser))),PZ(gx,(px=>xx(px)))}const bx=(0,Zx.D)("auth");return bx&&Jp(gx,`http://${bx}`),gx}var wU;wU="Browser",(0,Px.v)(new Fx.e("auth",((xx,px)=>{let{options:gx}=px;const Zx=xx.getProvider("app").getImmediate(),Px=xx.getProvider("heartbeat"),Ux=xx.getProvider("app-check-internal"),{apiKey:bx,authDomain:Fx}=Zx.options;Lx(bx&&!bx.includes(":"),"invalid-api-key",{appName:Zx.name});const fx={apiKey:bx,authDomain:Fx,clientPlatform:wU,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Yp(wU)},zx=new ep(Zx,Px,Ux,fx);return function(xx,px){const gx=(null===px||void 0===px?void 0:px.persistence)||[],Zx=(Array.isArray(gx)?gx:[gx]).map(Up);(null===px||void 0===px?void 0:px.errorMap)&&xx._updateErrorMap(px.errorMap),xx._initializeWithPersistence(Zx,null===px||void 0===px?void 0:px.popupRedirectResolver)}(zx,gx),zx}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((xx,px,gx)=>{xx.getProvider("auth-internal").initialize()}))),(0,Px.v)(new Fx.e("auth-internal",(xx=>(xx=>new fU(xx))(Xp(xx.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,Px.O)(bU,FU,function(xx){switch(xx){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(wU)),(0,Px.O)(bU,FU,"esm2017")}};Object.freeze(modules);for(const xx in modules)Object.freeze(modules[xx]);