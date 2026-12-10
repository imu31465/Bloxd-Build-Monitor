/*! For license information please see u5xdw.307.843bf5d1.chunk.js.LICENSE.txt */
export const id = 307;
export const ids = [307];
export const modules = {
    41900: (rr, Wr, or) => {
        or.r(Wr), or.d(Wr, {
          ActionCodeOperation: () => Sr,
          ActionCodeURL: () => iW,
          AuthCredential: () => eW,
          AuthErrorCodes: () => zr,
          EmailAuthCredential: () => uW,
          EmailAuthProvider: () => jW,
          FacebookAuthProvider: () => mo,
          FactorId: () => Rr,
          GithubAuthProvider: () => Vo,
          GoogleAuthProvider: () => xo,
          OAuthCredential: () => YW,
          OAuthProvider: () => oo,
          OperationType: () => nr,
          PhoneAuthCredential: () => yW,
          PhoneAuthProvider: () => xx,
          PhoneMultiFactorGenerator: () => mV,
          ProviderId: () => gr,
          RecaptchaVerifier: () => im,
          SAMLAuthProvider: () => Ro,
          SignInMethod: () => Xr,
          TotpMultiFactorGenerator: () => xV,
          TotpSecret: () => ZV,
          TwitterAuthProvider: () => go,
          applyActionCode: () => co,
          beforeAuthStateChanged: () => Zm,
          browserLocalPersistence: () => Lm,
          browserPopupRedirectResolver: () => rV,
          browserSessionPersistence: () => Qm,
          checkActionCode: () => bo,
          confirmPasswordReset: () => ho,
          connectAuthEmulator: () => bW,
          createUserWithEmailAndPassword: () => to,
          debugErrorMap: () => Br,
          deleteUser: () => nm,
          fetchSignInMethodsForEmail: () => Jo,
          getAdditionalUserInfo: () => om,
          getAuth: () => BV,
          getIdToken: () => ur,
          getIdTokenResult: () => Tr,
          getMultiFactorResolver: () => Bm,
          getRedirectResult: () => Cx,
          inMemoryPersistence: () => dW,
          indexedDBLocalPersistence: () => Im,
          initializeAuth: () => cW,
          initializeRecaptchaConfig: () => xm,
          isSignInWithEmailLink: () => vo,
          linkWithCredential: () => Fo,
          linkWithPhoneNumber: () => rx,
          linkWithPopup: () => Bx,
          linkWithRedirect: () => ax,
          multiFactor: () => zm,
          onAuthStateChanged: () => dm,
          onIdTokenChanged: () => Vm,
          parseActionCodeURL: () => PW,
          prodErrorMap: () => Nr,
          reauthenticateWithCredential: () => ao,
          reauthenticateWithPhoneNumber: () => Wx,
          reauthenticateWithPopup: () => Ex,
          reauthenticateWithRedirect: () => Fx,
          reload: () => rW,
          sendEmailVerification: () => qo,
          sendPasswordResetEmail: () => ko,
          sendSignInLinkToEmail: () => Io,
          setPersistence: () => mm,
          signInAnonymously: () => Eo,
          signInWithCredential: () => Qo,
          signInWithCustomToken: () => Co,
          signInWithEmailAndPassword: () => eo,
          signInWithEmailLink: () => Mo,
          signInWithPhoneNumber: () => jm,
          signInWithPopup: () => Sx,
          signInWithRedirect: () => Qx,
          signOut: () => Xm,
          unlink: () => zo,
          updateCurrentUser: () => gm,
          updateEmail: () => To,
          updatePassword: () => Yo,
          updatePhoneNumber: () => mx,
          updateProfile: () => uo,
          useDeviceLanguage: () => Rm,
          verifyBeforeUpdateEmail: () => Ho,
          verifyPasswordResetCode: () => Go
        });
        var mr = or(41886),
          xr = or(41880);

        function Vr(rr, Wr) {
          var or = {};
          for (var mr in rr) Object.prototype.hasOwnProperty.call(rr, mr) && Wr.indexOf(mr) < 0 && (or[mr] = rr[mr]);
          if (null != rr && "function" === typeof Object.getOwnPropertySymbols) {
            var xr = 0;
            for (mr = Object.getOwnPropertySymbols(rr); xr < mr.length; xr++) Wr.indexOf(mr[xr]) < 0 && Object.prototype.propertyIsEnumerable.call(rr, mr[xr]) && (or[mr[xr]] = rr[mr[xr]])
          }
          return or
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var Zr = or(41894),
          dr = or(41884);
        const Rr = {
            PHONE: "phone",
            TOTP: "totp"
          },
          gr = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          Xr = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          nr = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          Sr = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function Er() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const Br = function() {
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
          Nr = Er,
          Ur = new mr.f("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          zr = {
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
          Dr = new Zr.h("@firebase/auth");

        function pr(rr) {
          if (Dr.logLevel <= Zr.d.ERROR) {
            for (var Wr = arguments.length, or = new Array(Wr > 1 ? Wr - 1 : 0), mr = 1; mr < Wr; mr++) or[mr - 1] = arguments[mr];
            Dr.error(`Auth (${xr.g}): ${rr}`, ...or)
          }
        }

        function Kr(rr) {
          for (var Wr = arguments.length, or = new Array(Wr > 1 ? Wr - 1 : 0), mr = 1; mr < Wr; mr++) or[mr - 1] = arguments[mr];
          throw Fr(rr, ...or)
        }

        function Lr(rr) {
          for (var Wr = arguments.length, or = new Array(Wr > 1 ? Wr - 1 : 0), mr = 1; mr < Wr; mr++) or[mr - 1] = arguments[mr];
          return Fr(rr, ...or)
        }

        function lr(rr, Wr, or) {
          const xr = Object.assign(Object.assign({}, Nr()), {
            [Wr]: or
          });
          return new mr.f("auth", "Firebase", xr).create(Wr, {
            appName: rr.name
          })
        }

        function Qr(rr, Wr, or) {
          if (!(Wr instanceof or)) throw or.name !== Wr.constructor.name && Kr(rr, "argument-error"), lr(rr, "argument-error", `Type of ${Wr.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function Fr(rr) {
          for (var Wr = arguments.length, or = new Array(Wr > 1 ? Wr - 1 : 0), mr = 1; mr < Wr; mr++) or[mr - 1] = arguments[mr];
          if ("string" !== typeof rr) {
            const Wr = or[0],
              mr = [...or.slice(1)];
            return mr[0] && (mr[0].appName = rr.name), rr._errorFactory.create(Wr, ...mr)
          }
          return Ur.create(rr, ...or)
        }

        function ar(rr, Wr) {
          if (!rr) {
            for (var or = arguments.length, mr = new Array(or > 2 ? or - 2 : 0), xr = 2; xr < or; xr++) mr[xr - 2] = arguments[xr];
            throw Fr(Wr, ...mr)
          }
        }

        function Cr(rr) {
          const Wr = "INTERNAL ASSERTION FAILED: " + rr;
          throw pr(Wr), new Error(Wr)
        }

        function Ar(rr, Wr) {
          rr || Cr(Wr)
        }

        function fr() {
          var rr;
          return "undefined" !== typeof self && (null === (rr = self.location) || void 0 === rr ? void 0 : rr.href) || ""
        }

        function wr() {
          return "http:" === Or() || "https:" === Or()
        }

        function Or() {
          var rr;
          return "undefined" !== typeof self && (null === (rr = self.location) || void 0 === rr ? void 0 : rr.protocol) || null
        }
        class kr {
          constructor(rr, Wr) {
            this.shortDelay = rr, this.longDelay = Wr, Ar(Wr > rr, "Short delay should be less than long delay!"), this.isMobile = (0, mr.Y)() || (0, mr.Z)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (wr() || (0, mr.Q)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function hr(rr, Wr) {
          Ar(rr.emulator, "Emulator should always be set here");
          const {
            url: or
          } = rr.emulator;
          return Wr ? `${or}${Wr.startsWith("/")?Wr.slice(1):Wr}` : or
        }
        class cr {
          static initialize(rr, Wr, or) {
            this.fetchImpl = rr, Wr && (this.headersImpl = Wr), or && (this.responseImpl = or)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void Cr("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void Cr("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void Cr("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const br = {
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
          Gr = new kr(3e4, 6e4);

        function tr(rr, Wr) {
          return rr.tenantId && !Wr.tenantId ? Object.assign(Object.assign({}, Wr), {
            tenantId: rr.tenantId
          }) : Wr
        }
        async function er(rr, Wr, or, xr) {
          return Ir(rr, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let Vr = {},
              Zr = {};
            xr && ("GET" === Wr ? Zr = xr : Vr = {
              body: JSON.stringify(xr)
            });
            const dr = (0, mr.bb)(Object.assign({
                key: rr.config.apiKey
              }, Zr)).slice(1),
              Rr = await rr._getAdditionalHeaders();
            return Rr["Content-Type"] = "application/json", rr.languageCode && (Rr["X-Firebase-Locale"] = rr.languageCode), cr.fetch()(Mr(rr, rr.config.apiHost, or, dr), Object.assign({
              method: Wr,
              headers: Rr,
              referrerPolicy: "no-referrer"
            }, Vr))
          }))
        }
        async function Ir(rr, Wr, or) {
          rr._canInitEmulator = !1;
          const xr = Object.assign(Object.assign({}, br), Wr);
          try {
            const Wr = new Jr(rr),
              mr = await Promise.race([or(), Wr.promise]);
            Wr.clearNetworkTimeout();
            const Vr = await mr.json();
            if ("needConfirmation" in Vr) throw qr(rr, "account-exists-with-different-credential", Vr);
            if (mr.ok && !("errorMessage" in Vr)) return Vr;
            {
              const Wr = mr.ok ? Vr.errorMessage : Vr.error.message,
                [or, Zr] = Wr.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === or) throw qr(rr, "credential-already-in-use", Vr);
              if ("EMAIL_EXISTS" === or) throw qr(rr, "email-already-in-use", Vr);
              if ("USER_DISABLED" === or) throw qr(rr, "user-disabled", Vr);
              const dr = xr[or] || or.toLowerCase().replace(/[_\s]+/g, "-");
              if (Zr) throw lr(rr, dr, Zr);
              Kr(rr, dr)
            }
          } catch (Vr) {
            if (Vr instanceof mr.j) throw Vr;
            Kr(rr, "network-request-failed", {
              message: String(Vr)
            })
          }
        }
        async function vr(rr, Wr, or, mr) {
          let xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const Vr = await er(rr, Wr, or, mr, xr);
          return "mfaPendingCredential" in Vr && Kr(rr, "multi-factor-auth-required", {
            _serverResponse: Vr
          }), Vr
        }

        function Mr(rr, Wr, or, mr) {
          const xr = `${Wr}${or}?${mr}`;
          return rr.config.emulator ? hr(rr.config, xr) : `${rr.config.apiScheme}://${xr}`
        }
        class Jr {
          constructor(rr) {
            this.auth = rr, this.timer = null, this.promise = new Promise(((rr, Wr) => {
              this.timer = setTimeout((() => Wr(Lr(this.auth, "network-request-failed"))), Gr.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function qr(rr, Wr, or) {
          const mr = {
            appName: rr.name
          };
          or.email && (mr.email = or.email), or.phoneNumber && (mr.phoneNumber = or.phoneNumber);
          const xr = Lr(rr, Wr, mr);
          return xr.customData._tokenResponse = or, xr
        }

        function Hr(rr) {
          if (rr) try {
            const Wr = new Date(Number(rr));
            if (!isNaN(Wr.getTime())) return Wr.toUTCString()
          } catch (Wr) {}
        }

        function ur(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, mr.J)(rr).getIdToken(Wr)
        }
        async function Tr(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const or = (0, mr.J)(rr),
            xr = await or.getIdToken(Wr),
            Vr = sr(xr);
          ar(Vr && Vr.exp && Vr.auth_time && Vr.iat, or.auth, "internal-error");
          const Zr = "object" === typeof Vr.firebase ? Vr.firebase : void 0,
            dr = null === Zr || void 0 === Zr ? void 0 : Zr.sign_in_provider;
          return {
            claims: Vr,
            token: xr,
            authTime: Hr(Yr(Vr.auth_time)),
            issuedAtTime: Hr(Yr(Vr.iat)),
            expirationTime: Hr(Yr(Vr.exp)),
            signInProvider: dr || null,
            signInSecondFactor: (null === Zr || void 0 === Zr ? void 0 : Zr.sign_in_second_factor) || null
          }
        }

        function Yr(rr) {
          return 1e3 * Number(rr)
        }

        function sr(rr) {
          const [Wr, or, xr] = rr.split(".");
          if (void 0 === Wr || void 0 === or || void 0 === xr) return pr("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const rr = (0, mr.n)(or);
            return rr ? JSON.parse(rr) : (pr("Failed to decode base64 JWT payload"), null)
          } catch (Vr) {
            return pr("Caught error parsing JWT payload as JSON", null === Vr || void 0 === Vr ? void 0 : Vr.toString()), null
          }
        }
        async function yr(rr, Wr) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return Wr;
          try {
            return await Wr
          } catch (or) {
            throw or instanceof mr.j && function(rr) {
              let {
                code: Wr
              } = rr;
              return "auth/user-disabled" === Wr || "auth/user-token-expired" === Wr
            }(or) && rr.auth.currentUser === rr && await rr.auth.signOut(), or
          }
        }
        class ir {
          constructor(rr) {
            this.user = rr, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(rr) {
            var Wr;
            if (rr) {
              const rr = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), rr
            } {
              this.errorBackoff = 3e4;
              const rr = (null !== (Wr = this.user.stsTokenManager.expirationTime) && void 0 !== Wr ? Wr : 0) - Date.now() - 3e5;
              return Math.max(0, rr)
            }
          }
          schedule() {
            let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const Wr = this.getInterval(rr);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), Wr)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (rr) {
              return void("auth/network-request-failed" === (null === rr || void 0 === rr ? void 0 : rr.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class Pr {
          constructor(rr, Wr) {
            this.createdAt = rr, this.lastLoginAt = Wr, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = Hr(this.lastLoginAt), this.creationTime = Hr(this.createdAt)
          }
          _copy(rr) {
            this.createdAt = rr.createdAt, this.lastLoginAt = rr.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function jr(rr) {
          var Wr;
          const or = rr.auth,
            mr = await rr.getIdToken(),
            xr = await yr(rr, async function(rr, Wr) {
              return er(rr, "POST", "/v1/accounts:lookup", Wr)
            }(or, {
              idToken: mr
            }));
          ar(null === xr || void 0 === xr ? void 0 : xr.users.length, or, "internal-error");
          const Zr = xr.users[0];
          rr._notifyReloadListener(Zr);
          const dr = (null === (Wr = Zr.providerUserInfo) || void 0 === Wr ? void 0 : Wr.length) ? Zr.providerUserInfo.map((rr => {
            var {
              providerId: Wr
            } = rr, or = Vr(rr, ["providerId"]);
            return {
              providerId: Wr,
              uid: or.rawId || "",
              displayName: or.displayName || null,
              email: or.email || null,
              phoneNumber: or.phoneNumber || null,
              photoURL: or.photoUrl || null
            }
          })) : [];
          const Rr = (gr = rr.providerData, Xr = dr, [...gr.filter((rr => !Xr.some((Wr => Wr.providerId === rr.providerId)))), ...Xr]);
          var gr, Xr;
          const nr = rr.isAnonymous,
            Sr = !(rr.email && Zr.passwordHash) && !(null === Rr || void 0 === Rr ? void 0 : Rr.length),
            Er = !!nr && Sr,
            Br = {
              uid: Zr.localId,
              displayName: Zr.displayName || null,
              photoURL: Zr.photoUrl || null,
              email: Zr.email || null,
              emailVerified: Zr.emailVerified || !1,
              phoneNumber: Zr.phoneNumber || null,
              tenantId: Zr.tenantId || null,
              providerData: Rr,
              metadata: new Pr(Zr.createdAt, Zr.lastLoginAt),
              isAnonymous: Er
            };
          Object.assign(rr, Br)
        }
        async function rW(rr) {
          const Wr = (0, mr.J)(rr);
          await jr(Wr), await Wr.auth._persistUserIfCurrent(Wr), Wr.auth._notifyListenersIfCurrent(Wr)
        }
        class WW {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(rr) {
            ar(rr.idToken, "internal-error"), ar("undefined" !== typeof rr.idToken, "internal-error"), ar("undefined" !== typeof rr.refreshToken, "internal-error");
            const Wr = "expiresIn" in rr && "undefined" !== typeof rr.expiresIn ? Number(rr.expiresIn) : function(rr) {
              const Wr = sr(rr);
              return ar(Wr, "internal-error"), ar("undefined" !== typeof Wr.exp, "internal-error"), ar("undefined" !== typeof Wr.iat, "internal-error"), Number(Wr.exp) - Number(Wr.iat)
            }(rr.idToken);
            this.updateTokensAndExpiration(rr.idToken, rr.refreshToken, Wr)
          }
          async getToken(rr) {
            let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return ar(!this.accessToken || this.refreshToken, rr, "user-token-expired"), Wr || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(rr, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(rr, Wr) {
            const {
              accessToken: or,
              refreshToken: xr,
              expiresIn: Vr
            } = await async function(rr, Wr) {
              const or = await Ir(rr, {}, (async () => {
                const or = (0, mr.bb)({
                    grant_type: "refresh_token",
                    refresh_token: Wr
                  }).slice(1),
                  {
                    tokenApiHost: xr,
                    apiKey: Vr
                  } = rr.config,
                  Zr = Mr(rr, xr, "/v1/token", `key=${Vr}`),
                  dr = await rr._getAdditionalHeaders();
                return dr["Content-Type"] = "application/x-www-form-urlencoded", cr.fetch()(Zr, {
                  method: "POST",
                  headers: dr,
                  body: or
                })
              }));
              return {
                accessToken: or.access_token,
                expiresIn: or.expires_in,
                refreshToken: or.refresh_token
              }
            }(rr, Wr);
            this.updateTokensAndExpiration(or, xr, Number(Vr))
          }
          updateTokensAndExpiration(rr, Wr, or) {
            this.refreshToken = Wr || null, this.accessToken = rr || null, this.expirationTime = Date.now() + 1e3 * or
          }
          static fromJSON(rr, Wr) {
            const {
              refreshToken: or,
              accessToken: mr,
              expirationTime: xr
            } = Wr, Vr = new WW;
            return or && (ar("string" === typeof or, "internal-error", {
              appName: rr
            }), Vr.refreshToken = or), mr && (ar("string" === typeof mr, "internal-error", {
              appName: rr
            }), Vr.accessToken = mr), xr && (ar("number" === typeof xr, "internal-error", {
              appName: rr
            }), Vr.expirationTime = xr), Vr
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(rr) {
            this.accessToken = rr.accessToken, this.refreshToken = rr.refreshToken, this.expirationTime = rr.expirationTime
          }
          _clone() {
            return Object.assign(new WW, this.toJSON())
          }
          _performRefresh() {
            return Cr("not implemented")
          }
        }

        function oW(rr, Wr) {
          ar("string" === typeof rr || "undefined" === typeof rr, "internal-error", {
            appName: Wr
          })
        }
        class mW {
          constructor(rr) {
            var {
              uid: Wr,
              auth: or,
              stsTokenManager: mr
            } = rr, xr = Vr(rr, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new ir(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = Wr, this.auth = or, this.stsTokenManager = mr, this.accessToken = mr.accessToken, this.displayName = xr.displayName || null, this.email = xr.email || null, this.emailVerified = xr.emailVerified || !1, this.phoneNumber = xr.phoneNumber || null, this.photoURL = xr.photoURL || null, this.isAnonymous = xr.isAnonymous || !1, this.tenantId = xr.tenantId || null, this.providerData = xr.providerData ? [...xr.providerData] : [], this.metadata = new Pr(xr.createdAt || void 0, xr.lastLoginAt || void 0)
          }
          async getIdToken(rr) {
            const Wr = await yr(this, this.stsTokenManager.getToken(this.auth, rr));
            return ar(Wr, this.auth, "internal-error"), this.accessToken !== Wr && (this.accessToken = Wr, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), Wr
          }
          getIdTokenResult(rr) {
            return Tr(this, rr)
          }
          reload() {
            return rW(this)
          }
          _assign(rr) {
            this !== rr && (ar(this.uid === rr.uid, this.auth, "internal-error"), this.displayName = rr.displayName, this.photoURL = rr.photoURL, this.email = rr.email, this.emailVerified = rr.emailVerified, this.phoneNumber = rr.phoneNumber, this.isAnonymous = rr.isAnonymous, this.tenantId = rr.tenantId, this.providerData = rr.providerData.map((rr => Object.assign({}, rr))), this.metadata._copy(rr.metadata), this.stsTokenManager._assign(rr.stsTokenManager))
          }
          _clone(rr) {
            const Wr = new mW(Object.assign(Object.assign({}, this), {
              auth: rr,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return Wr.metadata._copy(this.metadata), Wr
          }
          _onReload(rr) {
            ar(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = rr, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(rr) {
            this.reloadListener ? this.reloadListener(rr) : this.reloadUserInfo = rr
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(rr) {
            let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              or = !1;
            rr.idToken && rr.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(rr), or = !0), Wr && await jr(this), await this.auth._persistUserIfCurrent(this), or && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const rr = await this.getIdToken();
            return await yr(this, async function(rr, Wr) {
              return er(rr, "POST", "/v1/accounts:delete", Wr)
            }(this.auth, {
              idToken: rr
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
              providerData: this.providerData.map((rr => Object.assign({}, rr))),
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
          static _fromJSON(rr, Wr) {
            var or, mr, xr, Vr, Zr, dr, Rr, gr;
            const Xr = null !== (or = Wr.displayName) && void 0 !== or ? or : void 0,
              nr = null !== (mr = Wr.email) && void 0 !== mr ? mr : void 0,
              Sr = null !== (xr = Wr.phoneNumber) && void 0 !== xr ? xr : void 0,
              Er = null !== (Vr = Wr.photoURL) && void 0 !== Vr ? Vr : void 0,
              Br = null !== (Zr = Wr.tenantId) && void 0 !== Zr ? Zr : void 0,
              Nr = null !== (dr = Wr._redirectEventId) && void 0 !== dr ? dr : void 0,
              Ur = null !== (Rr = Wr.createdAt) && void 0 !== Rr ? Rr : void 0,
              zr = null !== (gr = Wr.lastLoginAt) && void 0 !== gr ? gr : void 0,
              {
                uid: Dr,
                emailVerified: pr,
                isAnonymous: Kr,
                providerData: Lr,
                stsTokenManager: lr
              } = Wr;
            ar(Dr && lr, rr, "internal-error");
            const Qr = WW.fromJSON(this.name, lr);
            ar("string" === typeof Dr, rr, "internal-error"), oW(Xr, rr.name), oW(nr, rr.name), ar("boolean" === typeof pr, rr, "internal-error"), ar("boolean" === typeof Kr, rr, "internal-error"), oW(Sr, rr.name), oW(Er, rr.name), oW(Br, rr.name), oW(Nr, rr.name), oW(Ur, rr.name), oW(zr, rr.name);
            const Fr = new mW({
              uid: Dr,
              auth: rr,
              email: nr,
              emailVerified: pr,
              displayName: Xr,
              isAnonymous: Kr,
              photoURL: Er,
              phoneNumber: Sr,
              tenantId: Br,
              stsTokenManager: Qr,
              createdAt: Ur,
              lastLoginAt: zr
            });
            return Lr && Array.isArray(Lr) && (Fr.providerData = Lr.map((rr => Object.assign({}, rr)))), Nr && (Fr._redirectEventId = Nr), Fr
          }
          static async _fromIdTokenResponse(rr, Wr) {
            let or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const mr = new WW;
            mr.updateFromServerResponse(Wr);
            const xr = new mW({
              uid: Wr.localId,
              auth: rr,
              stsTokenManager: mr,
              isAnonymous: or
            });
            return await jr(xr), xr
          }
        }
        const xW = new Map;

        function VW(rr) {
          Ar(rr instanceof Function, "Expected a class definition");
          let Wr = xW.get(rr);
          return Wr ? (Ar(Wr instanceof rr, "Instance stored in cache mismatched with class"), Wr) : (Wr = new rr, xW.set(rr, Wr), Wr)
        }
        class ZW {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(rr, Wr) {
            this.storage[rr] = Wr
          }
          async _get(rr) {
            const Wr = this.storage[rr];
            return void 0 === Wr ? null : Wr
          }
          async _remove(rr) {
            delete this.storage[rr]
          }
          _addListener(rr, Wr) {}
          _removeListener(rr, Wr) {}
        }
        ZW.type = "NONE";
        const dW = ZW;

        function RW(rr, Wr, or) {
          return `firebase:${rr}:${Wr}:${or}`
        }
        class gW {
          constructor(rr, Wr, or) {
            this.persistence = rr, this.auth = Wr, this.userKey = or;
            const {
              config: mr,
              name: xr
            } = this.auth;
            this.fullUserKey = RW(this.userKey, mr.apiKey, xr), this.fullPersistenceKey = RW("persistence", mr.apiKey, xr), this.boundEventHandler = Wr._onStorageEvent.bind(Wr), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(rr) {
            return this.persistence._set(this.fullUserKey, rr.toJSON())
          }
          async getCurrentUser() {
            const rr = await this.persistence._get(this.fullUserKey);
            return rr ? mW._fromJSON(this.auth, rr) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(rr) {
            if (this.persistence === rr) return;
            const Wr = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = rr, Wr ? this.setCurrentUser(Wr) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(rr, Wr) {
            let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!Wr.length) return new gW(VW(dW), rr, or);
            const mr = (await Promise.all(Wr.map((async rr => {
              if (await rr._isAvailable()) return rr
            })))).filter((rr => rr));
            let xr = mr[0] || VW(dW);
            const Vr = RW(or, rr.config.apiKey, rr.name);
            let Zr = null;
            for (const gr of Wr) try {
              const Wr = await gr._get(Vr);
              if (Wr) {
                const or = mW._fromJSON(rr, Wr);
                gr !== xr && (Zr = or), xr = gr;
                break
              }
            } catch (Rr) {}
            const dr = mr.filter((rr => rr._shouldAllowMigration));
            return xr._shouldAllowMigration && dr.length ? (xr = dr[0], Zr && await xr._set(Vr, Zr.toJSON()), await Promise.all(Wr.map((async rr => {
              if (rr !== xr) try {
                await rr._remove(Vr)
              } catch (Rr) {}
            }))), new gW(xr, rr, or)) : new gW(xr, rr, or)
          }
        }

        function XW(rr) {
          const Wr = rr.toLowerCase();
          if (Wr.includes("opera/") || Wr.includes("opr/") || Wr.includes("opios/")) return "Opera";
          if (BW(Wr)) return "IEMobile";
          if (Wr.includes("msie") || Wr.includes("trident/")) return "IE";
          if (Wr.includes("edge/")) return "Edge";
          if (nW(Wr)) return "Firefox";
          if (Wr.includes("silk/")) return "Silk";
          if (UW(Wr)) return "Blackberry";
          if (zW(Wr)) return "Webos";
          if (SW(Wr)) return "Safari";
          if ((Wr.includes("chrome/") || EW(Wr)) && !Wr.includes("edge/")) return "Chrome";
          if (NW(Wr)) return "Android";
          {
            const Wr = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              or = rr.match(Wr);
            if (2 === (null === or || void 0 === or ? void 0 : or.length)) return or[1]
          }
          return "Other"
        }

        function nW() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, mr.N)();
          return /firefox\//i.test(rr)
        }

        function SW() {
          const rr = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, mr.N)()).toLowerCase();
          return rr.includes("safari/") && !rr.includes("chrome/") && !rr.includes("crios/") && !rr.includes("android")
        }

        function EW() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, mr.N)();
          return /crios\//i.test(rr)
        }

        function BW() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, mr.N)();
          return /iemobile/i.test(rr)
        }

        function NW() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, mr.N)();
          return /android/i.test(rr)
        }

        function UW() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, mr.N)();
          return /blackberry/i.test(rr)
        }

        function zW() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, mr.N)();
          return /webos/i.test(rr)
        }

        function DW() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, mr.N)();
          return /iphone|ipad|ipod/i.test(rr) || /macintosh/i.test(rr) && /mobile/i.test(rr)
        }

        function pW() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, mr.N)();
          return DW(rr) || NW(rr) || zW(rr) || UW(rr) || /windows phone/i.test(rr) || BW(rr)
        }

        function KW(rr) {
          let Wr, or = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (rr) {
            case "Browser":
              Wr = XW((0, mr.N)());
              break;
            case "Worker":
              Wr = `${XW((0,mr.N)())}-${rr}`;
              break;
            default:
              Wr = rr
          }
          const Vr = or.length ? or.join(",") : "FirebaseCore-web";
          return `${Wr}/JsCore/${xr.g}/${Vr}`
        }
        async function LW(rr, Wr) {
          return er(rr, "GET", "/v2/recaptchaConfig", tr(rr, Wr))
        }

        function lW(rr) {
          return void 0 !== rr && void 0 !== rr.getResponse
        }

        function QW(rr) {
          return void 0 !== rr && void 0 !== rr.enterprise
        }
        class FW {
          constructor(rr) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === rr.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = rr.recaptchaKey.split("/")[3], this.emailPasswordEnabled = rr.recaptchaEnforcementState.some((rr => "EMAIL_PASSWORD_PROVIDER" === rr.provider && "OFF" !== rr.enforcementState))
          }
        }

        function aW(rr) {
          return new Promise(((Wr, or) => {
            const mr = document.createElement("script");
            mr.setAttribute("src", rr), mr.onload = Wr, mr.onerror = rr => {
                const Wr = Lr("internal-error");
                Wr.customData = rr, or(Wr)
              }, mr.type = "text/javascript", mr.charset = "UTF-8",
              function() {
                var rr, Wr;
                return null !== (Wr = null === (rr = document.getElementsByTagName("head")) || void 0 === rr ? void 0 : rr[0]) && void 0 !== Wr ? Wr : document
              }().appendChild(mr)
          }))
        }

        function CW(rr) {
          return `__${rr}${Math.floor(1e6*Math.random())}`
        }
        class AW {
          constructor(rr) {
            this.type = "recaptcha-enterprise", this.auth = kW(rr)
          }
          async verify() {
            let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function or(Wr, or, mr) {
              const xr = window.grecaptcha;
              QW(xr) ? xr.enterprise.ready((() => {
                xr.enterprise.execute(Wr, {
                  action: rr
                }).then((rr => {
                  or(rr)
                })).catch((() => {
                  or("NO_RECAPTCHA")
                }))
              })) : mr(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((rr, mr) => {
              (async function(rr) {
                if (!Wr) {
                  if (null == rr.tenantId && null != rr._agentRecaptchaConfig) return rr._agentRecaptchaConfig.siteKey;
                  if (null != rr.tenantId && void 0 !== rr._tenantRecaptchaConfigs[rr.tenantId]) return rr._tenantRecaptchaConfigs[rr.tenantId].siteKey
                }
                return new Promise((async (Wr, or) => {
                  LW(rr, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((mr => {
                    if (void 0 !== mr.recaptchaKey) {
                      const or = new FW(mr);
                      return null == rr.tenantId ? rr._agentRecaptchaConfig = or : rr._tenantRecaptchaConfigs[rr.tenantId] = or, Wr(or.siteKey)
                    }
                    or(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((rr => {
                    or(rr)
                  }))
                }))
              })(this.auth).then((xr => {
                if (!Wr && QW(window.grecaptcha)) or(xr, rr, mr);
                else {
                  if ("undefined" === typeof window) return void mr(new Error("RecaptchaVerifier is only supported in browser"));
                  aW("https://www.google.com/recaptcha/enterprise.js?render=" + xr).then((() => {
                    or(xr, rr, mr)
                  })).catch((rr => {
                    mr(rr)
                  }))
                }
              })).catch((rr => {
                mr(rr)
              }))
            }))
          }
        }
        async function fW(rr, Wr, or) {
          let mr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const xr = new AW(rr);
          let Vr;
          try {
            Vr = await xr.verify(or)
          } catch (dr) {
            Vr = await xr.verify(or, !0)
          }
          const Zr = Object.assign({}, Wr);
          return mr ? Object.assign(Zr, {
            captchaResp: Vr
          }) : Object.assign(Zr, {
            captchaResponse: Vr
          }), Object.assign(Zr, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(Zr, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), Zr
        }
        class wW {
          constructor(rr) {
            this.auth = rr, this.queue = []
          }
          pushCallback(rr, Wr) {
            const or = Wr => new Promise(((or, mr) => {
              try {
                or(rr(Wr))
              } catch (xr) {
                mr(xr)
              }
            }));
            or.onAbort = Wr, this.queue.push(or);
            const mr = this.queue.length - 1;
            return () => {
              this.queue[mr] = () => Promise.resolve()
            }
          }
          async runMiddleware(rr) {
            if (this.auth.currentUser === rr) return;
            const Wr = [];
            try {
              for (const or of this.queue) await or(rr), or.onAbort && Wr.push(or.onAbort)
            } catch (or) {
              Wr.reverse();
              for (const rr of Wr) try {
                rr()
              } catch (mr) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === or || void 0 === or ? void 0 : or.message
              })
            }
          }
        }
        class OW {
          constructor(rr, Wr, or, mr) {
            this.app = rr, this.heartbeatServiceProvider = Wr, this.appCheckServiceProvider = or, this.config = mr, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new hW(this), this.idTokenSubscription = new hW(this), this.beforeStateQueue = new wW(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = Ur, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = rr.name, this.clientVersion = mr.sdkClientVersion
          }
          _initializeWithPersistence(rr, Wr) {
            return Wr && (this._popupRedirectResolver = VW(Wr)), this._initializationPromise = this.queue((async () => {
              var or, mr;
              if (!this._deleted && (this.persistenceManager = await gW.create(this, rr), !this._deleted)) {
                if (null === (or = this._popupRedirectResolver) || void 0 === or ? void 0 : or._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (xr) {}
                await this.initializeCurrentUser(Wr), this.lastNotifiedUid = (null === (mr = this.currentUser) || void 0 === mr ? void 0 : mr.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const rr = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || rr ? this.currentUser && rr && this.currentUser.uid === rr.uid ? (this._currentUser._assign(rr), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(rr, !0) : void 0
          }
          async initializeCurrentUser(rr) {
            var Wr;
            const or = await this.assertedPersistence.getCurrentUser();
            let mr = or,
              xr = !1;
            if (rr && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const or = null === (Wr = this.redirectUser) || void 0 === Wr ? void 0 : Wr._redirectEventId,
                Vr = null === mr || void 0 === mr ? void 0 : mr._redirectEventId,
                Zr = await this.tryRedirectSignIn(rr);
              or && or !== Vr || !(null === Zr || void 0 === Zr ? void 0 : Zr.user) || (mr = Zr.user, xr = !0)
            }
            if (!mr) return this.directlySetCurrentUser(null);
            if (!mr._redirectEventId) {
              if (xr) try {
                await this.beforeStateQueue.runMiddleware(mr)
              } catch (Vr) {
                mr = or, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(Vr)))
              }
              return mr ? this.reloadAndSetCurrentUserOrClear(mr) : this.directlySetCurrentUser(null)
            }
            return ar(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === mr._redirectEventId ? this.directlySetCurrentUser(mr) : this.reloadAndSetCurrentUserOrClear(mr)
          }
          async tryRedirectSignIn(rr) {
            let Wr = null;
            try {
              Wr = await this._popupRedirectResolver._completeRedirectFn(this, rr, !0)
            } catch (or) {
              await this._setRedirectUser(null)
            }
            return Wr
          }
          async reloadAndSetCurrentUserOrClear(rr) {
            try {
              await jr(rr)
            } catch (Wr) {
              if ("auth/network-request-failed" !== (null === Wr || void 0 === Wr ? void 0 : Wr.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(rr)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const rr = navigator;
              return rr.languages && rr.languages[0] || rr.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(rr) {
            const Wr = rr ? (0, mr.J)(rr) : null;
            return Wr && ar(Wr.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(Wr && Wr._clone(this))
          }
          async _updateCurrentUser(rr) {
            let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return rr && ar(this.tenantId === rr.tenantId, this, "tenant-id-mismatch"), Wr || await this.beforeStateQueue.runMiddleware(rr), this.queue((async () => {
              await this.directlySetCurrentUser(rr), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(rr) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(VW(rr))
            }))
          }
          async initializeRecaptchaConfig() {
            const rr = await LW(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              Wr = new FW(rr);
            if (null == this.tenantId ? this._agentRecaptchaConfig = Wr : this._tenantRecaptchaConfigs[this.tenantId] = Wr, Wr.emailPasswordEnabled) {
              new AW(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(rr) {
            this._errorFactory = new mr.f("auth", "Firebase", rr())
          }
          onAuthStateChanged(rr, Wr, or) {
            return this.registerStateListener(this.authStateSubscription, rr, Wr, or)
          }
          beforeAuthStateChanged(rr, Wr) {
            return this.beforeStateQueue.pushCallback(rr, Wr)
          }
          onIdTokenChanged(rr, Wr, or) {
            return this.registerStateListener(this.idTokenSubscription, rr, Wr, or)
          }
          toJSON() {
            var rr;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (rr = this._currentUser) || void 0 === rr ? void 0 : rr.toJSON()
            }
          }
          async _setRedirectUser(rr, Wr) {
            const or = await this.getOrInitRedirectPersistenceManager(Wr);
            return null === rr ? or.removeCurrentUser() : or.setCurrentUser(rr)
          }
          async getOrInitRedirectPersistenceManager(rr) {
            if (!this.redirectPersistenceManager) {
              const Wr = rr && VW(rr) || this._popupRedirectResolver;
              ar(Wr, this, "argument-error"), this.redirectPersistenceManager = await gW.create(this, [VW(Wr._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(rr) {
            var Wr, or;
            return this._isInitialized && await this.queue((async () => {})), (null === (Wr = this._currentUser) || void 0 === Wr ? void 0 : Wr._redirectEventId) === rr ? this._currentUser : (null === (or = this.redirectUser) || void 0 === or ? void 0 : or._redirectEventId) === rr ? this.redirectUser : null
          }
          async _persistUserIfCurrent(rr) {
            if (rr === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(rr)))
          }
          _notifyListenersIfCurrent(rr) {
            rr === this.currentUser && this.notifyAuthListeners()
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
            var rr, Wr;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const or = null !== (Wr = null === (rr = this.currentUser) || void 0 === rr ? void 0 : rr.uid) && void 0 !== Wr ? Wr : null;
            this.lastNotifiedUid !== or && (this.lastNotifiedUid = or, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(rr, Wr, or, mr) {
            if (this._deleted) return () => {};
            const xr = "function" === typeof Wr ? Wr : Wr.next.bind(Wr),
              Vr = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return ar(Vr, this, "internal-error"), Vr.then((() => xr(this.currentUser))), "function" === typeof Wr ? rr.addObserver(Wr, or, mr) : rr.addObserver(Wr)
          }
          async directlySetCurrentUser(rr) {
            this.currentUser && this.currentUser !== rr && this._currentUser._stopProactiveRefresh(), rr && this.isProactiveRefreshEnabled && rr._startProactiveRefresh(), this.currentUser = rr, rr ? await this.assertedPersistence.setCurrentUser(rr) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(rr) {
            return this.operations = this.operations.then(rr, rr), this.operations
          }
          get assertedPersistence() {
            return ar(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(rr) {
            rr && !this.frameworks.includes(rr) && (this.frameworks.push(rr), this.frameworks.sort(), this.clientVersion = KW(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var rr;
            const Wr = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (Wr["X-Firebase-gmpid"] = this.app.options.appId);
            const or = await (null === (rr = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === rr ? void 0 : rr.getHeartbeatsHeader());
            or && (Wr["X-Firebase-Client"] = or);
            const mr = await this._getAppCheckToken();
            return mr && (Wr["X-Firebase-AppCheck"] = mr), Wr
          }
          async _getAppCheckToken() {
            var rr;
            const Wr = await (null === (rr = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === rr ? void 0 : rr.getToken());
            return (null === Wr || void 0 === Wr ? void 0 : Wr.error) && function(rr) {
              if (Dr.logLevel <= Zr.d.WARN) {
                for (var Wr = arguments.length, or = new Array(Wr > 1 ? Wr - 1 : 0), mr = 1; mr < Wr; mr++) or[mr - 1] = arguments[mr];
                Dr.warn(`Auth (${xr.g}): ${rr}`, ...or)
              }
            }(`Error while retrieving App Check token: ${Wr.error}`), null === Wr || void 0 === Wr ? void 0 : Wr.token
          }
        }

        function kW(rr) {
          return (0, mr.J)(rr)
        }
        class hW {
          constructor(rr) {
            this.auth = rr, this.observer = null, this.addObserver = (0, mr.s)((rr => this.observer = rr))
          }
          get next() {
            return ar(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function cW(rr, Wr) {
          const or = (0, xr.y)(rr, "auth");
          if (or.isInitialized()) {
            const rr = or.getImmediate(),
              xr = or.getOptions();
            if ((0, mr.v)(xr, null !== Wr && void 0 !== Wr ? Wr : {})) return rr;
            Kr(rr, "already-initialized")
          }
          return or.initialize({
            options: Wr
          })
        }

        function bW(rr, Wr, or) {
          const mr = kW(rr);
          ar(mr._canInitEmulator, mr, "emulator-config-failed"), ar(/^https?:\/\//.test(Wr), mr, "invalid-emulator-scheme");
          const xr = !!(null === or || void 0 === or ? void 0 : or.disableWarnings),
            Vr = GW(Wr),
            {
              host: Zr,
              port: dr
            } = function(rr) {
              const Wr = GW(rr),
                or = /(\/\/)?([^?#/]+)/.exec(rr.substr(Wr.length));
              if (!or) return {
                host: "",
                port: null
              };
              const mr = or[2].split("@").pop() || "",
                xr = /^(\[[^\]]+\])(:|$)/.exec(mr);
              if (xr) {
                const rr = xr[1];
                return {
                  host: rr,
                  port: tW(mr.substr(rr.length + 1))
                }
              } {
                const [rr, Wr] = mr.split(":");
                return {
                  host: rr,
                  port: tW(Wr)
                }
              }
            }(Wr),
            Rr = null === dr ? "" : `:${dr}`;
          mr.config.emulator = {
            url: `${Vr}//${Zr}${Rr}/`
          }, mr.settings.appVerificationDisabledForTesting = !0, mr.emulatorConfig = Object.freeze({
            host: Zr,
            port: dr,
            protocol: Vr.replace(":", ""),
            options: Object.freeze({
              disableWarnings: xr
            })
          }), xr || function() {
            function rr() {
              const rr = document.createElement("p"),
                Wr = rr.style;
              rr.innerText = "Running in emulator mode. Do not use with production credentials.", Wr.position = "fixed", Wr.width = "100%", Wr.backgroundColor = "#ffffff", Wr.border = ".1em solid #000000", Wr.color = "#b50000", Wr.bottom = "0px", Wr.left = "0px", Wr.margin = "0px", Wr.zIndex = "10000", Wr.textAlign = "center", rr.classList.add("firebase-emulator-warning"), document.body.appendChild(rr)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", rr) : rr())
          }()
        }

        function GW(rr) {
          const Wr = rr.indexOf(":");
          return Wr < 0 ? "" : rr.substr(0, Wr + 1)
        }

        function tW(rr) {
          if (!rr) return null;
          const Wr = Number(rr);
          return isNaN(Wr) ? null : Wr
        }
        class eW {
          constructor(rr, Wr) {
            this.providerId = rr, this.signInMethod = Wr
          }
          toJSON() {
            return Cr("not implemented")
          }
          _getIdTokenResponse(rr) {
            return Cr("not implemented")
          }
          _linkToIdToken(rr, Wr) {
            return Cr("not implemented")
          }
          _getReauthenticationResolver(rr) {
            return Cr("not implemented")
          }
        }
        async function IW(rr, Wr) {
          return er(rr, "POST", "/v1/accounts:resetPassword", tr(rr, Wr))
        }
        async function vW(rr, Wr) {
          return er(rr, "POST", "/v1/accounts:update", Wr)
        }
        async function MW(rr, Wr) {
          return vr(rr, "POST", "/v1/accounts:signInWithPassword", tr(rr, Wr))
        }
        async function JW(rr, Wr) {
          return er(rr, "POST", "/v1/accounts:sendOobCode", tr(rr, Wr))
        }
        async function qW(rr, Wr) {
          return JW(rr, Wr)
        }
        async function HW(rr, Wr) {
          return JW(rr, Wr)
        }
        class uW extends eW {
          constructor(rr, Wr, or) {
            let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", or), this._email = rr, this._password = Wr, this._tenantId = mr
          }
          static _fromEmailAndPassword(rr, Wr) {
            return new uW(rr, Wr, "password")
          }
          static _fromEmailAndCode(rr, Wr) {
            return new uW(rr, Wr, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(rr) {
            const Wr = "string" === typeof rr ? JSON.parse(rr) : rr;
            if ((null === Wr || void 0 === Wr ? void 0 : Wr.email) && (null === Wr || void 0 === Wr ? void 0 : Wr.password)) {
              if ("password" === Wr.signInMethod) return this._fromEmailAndPassword(Wr.email, Wr.password);
              if ("emailLink" === Wr.signInMethod) return this._fromEmailAndCode(Wr.email, Wr.password, Wr.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(rr) {
            var Wr;
            switch (this.signInMethod) {
              case "password":
                const or = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (Wr = rr._getRecaptchaConfig()) || void 0 === Wr ? void 0 : Wr.emailPasswordEnabled) {
                  const Wr = await fW(rr, or, "signInWithPassword");
                  return MW(rr, Wr)
                }
                return MW(rr, or).catch((async Wr => {
                  if ("auth/missing-recaptcha-token" === Wr.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const Wr = await fW(rr, or, "signInWithPassword");
                    return MW(rr, Wr)
                  }
                  return Promise.reject(Wr)
                }));
              case "emailLink":
                return async function(rr, Wr) {
                  return vr(rr, "POST", "/v1/accounts:signInWithEmailLink", tr(rr, Wr))
                }(rr, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                Kr(rr, "internal-error")
            }
          }
          async _linkToIdToken(rr, Wr) {
            switch (this.signInMethod) {
              case "password":
                return vW(rr, {
                  idToken: Wr,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(rr, Wr) {
                  return vr(rr, "POST", "/v1/accounts:signInWithEmailLink", tr(rr, Wr))
                }(rr, {
                  idToken: Wr,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                Kr(rr, "internal-error")
            }
          }
          _getReauthenticationResolver(rr) {
            return this._getIdTokenResponse(rr)
          }
        }
        async function TW(rr, Wr) {
          return vr(rr, "POST", "/v1/accounts:signInWithIdp", tr(rr, Wr))
        }
        class YW extends eW {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(rr) {
            const Wr = new YW(rr.providerId, rr.signInMethod);
            return rr.idToken || rr.accessToken ? (rr.idToken && (Wr.idToken = rr.idToken), rr.accessToken && (Wr.accessToken = rr.accessToken), rr.nonce && !rr.pendingToken && (Wr.nonce = rr.nonce), rr.pendingToken && (Wr.pendingToken = rr.pendingToken)) : rr.oauthToken && rr.oauthTokenSecret ? (Wr.accessToken = rr.oauthToken, Wr.secret = rr.oauthTokenSecret) : Kr("argument-error"), Wr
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
          static fromJSON(rr) {
            const Wr = "string" === typeof rr ? JSON.parse(rr) : rr,
              {
                providerId: or,
                signInMethod: mr
              } = Wr,
              xr = Vr(Wr, ["providerId", "signInMethod"]);
            if (!or || !mr) return null;
            const Zr = new YW(or, mr);
            return Zr.idToken = xr.idToken || void 0, Zr.accessToken = xr.accessToken || void 0, Zr.secret = xr.secret, Zr.nonce = xr.nonce, Zr.pendingToken = xr.pendingToken || null, Zr
          }
          _getIdTokenResponse(rr) {
            return TW(rr, this.buildRequest())
          }
          _linkToIdToken(rr, Wr) {
            const or = this.buildRequest();
            return or.idToken = Wr, TW(rr, or)
          }
          _getReauthenticationResolver(rr) {
            const Wr = this.buildRequest();
            return Wr.autoCreate = !1, TW(rr, Wr)
          }
          buildRequest() {
            const rr = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) rr.pendingToken = this.pendingToken;
            else {
              const Wr = {};
              this.idToken && (Wr.id_token = this.idToken), this.accessToken && (Wr.access_token = this.accessToken), this.secret && (Wr.oauth_token_secret = this.secret), Wr.providerId = this.providerId, this.nonce && !this.pendingToken && (Wr.nonce = this.nonce), rr.postBody = (0, mr.bb)(Wr)
            }
            return rr
          }
        }
        const sW = {
          USER_NOT_FOUND: "user-not-found"
        };
        class yW extends eW {
          constructor(rr) {
            super("phone", "phone"), this.params = rr
          }
          static _fromVerification(rr, Wr) {
            return new yW({
              verificationId: rr,
              verificationCode: Wr
            })
          }
          static _fromTokenResponse(rr, Wr) {
            return new yW({
              phoneNumber: rr,
              temporaryProof: Wr
            })
          }
          _getIdTokenResponse(rr) {
            return async function(rr, Wr) {
              return vr(rr, "POST", "/v1/accounts:signInWithPhoneNumber", tr(rr, Wr))
            }(rr, this._makeVerificationRequest())
          }
          _linkToIdToken(rr, Wr) {
            return async function(rr, Wr) {
              const or = await vr(rr, "POST", "/v1/accounts:signInWithPhoneNumber", tr(rr, Wr));
              if (or.temporaryProof) throw qr(rr, "account-exists-with-different-credential", or);
              return or
            }(rr, Object.assign({
              idToken: Wr
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(rr) {
            return async function(rr, Wr) {
              return vr(rr, "POST", "/v1/accounts:signInWithPhoneNumber", tr(rr, Object.assign(Object.assign({}, Wr), {
                operation: "REAUTH"
              })), sW)
            }(rr, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: rr,
              phoneNumber: Wr,
              verificationId: or,
              verificationCode: mr
            } = this.params;
            return rr && Wr ? {
              temporaryProof: rr,
              phoneNumber: Wr
            } : {
              sessionInfo: or,
              code: mr
            }
          }
          toJSON() {
            const rr = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (rr.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (rr.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (rr.verificationCode = this.params.verificationCode), this.params.verificationId && (rr.verificationId = this.params.verificationId), rr
          }
          static fromJSON(rr) {
            "string" === typeof rr && (rr = JSON.parse(rr));
            const {
              verificationId: Wr,
              verificationCode: or,
              phoneNumber: mr,
              temporaryProof: xr
            } = rr;
            return or || Wr || mr || xr ? new yW({
              verificationId: Wr,
              verificationCode: or,
              phoneNumber: mr,
              temporaryProof: xr
            }) : null
          }
        }
        class iW {
          constructor(rr) {
            var Wr, or, xr, Vr, Zr, dr;
            const Rr = (0, mr._)((0, mr.y)(rr)),
              gr = null !== (Wr = Rr.apiKey) && void 0 !== Wr ? Wr : null,
              Xr = null !== (or = Rr.oobCode) && void 0 !== or ? or : null,
              nr = function(rr) {
                switch (rr) {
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
              }(null !== (xr = Rr.mode) && void 0 !== xr ? xr : null);
            ar(gr && Xr && nr, "argument-error"), this.apiKey = gr, this.operation = nr, this.code = Xr, this.continueUrl = null !== (Vr = Rr.continueUrl) && void 0 !== Vr ? Vr : null, this.languageCode = null !== (Zr = Rr.languageCode) && void 0 !== Zr ? Zr : null, this.tenantId = null !== (dr = Rr.tenantId) && void 0 !== dr ? dr : null
          }
          static parseLink(rr) {
            const Wr = function(rr) {
              const Wr = (0, mr._)((0, mr.y)(rr)).link,
                or = Wr ? (0, mr._)((0, mr.y)(Wr)).deep_link_id : null,
                xr = (0, mr._)((0, mr.y)(rr)).deep_link_id;
              return (xr ? (0, mr._)((0, mr.y)(xr)).link : null) || xr || or || Wr || rr
            }(rr);
            try {
              return new iW(Wr)
            } catch (or) {
              return null
            }
          }
        }

        function PW(rr) {
          return iW.parseLink(rr)
        }
        class jW {
          constructor() {
            this.providerId = jW.PROVIDER_ID
          }
          static credential(rr, Wr) {
            return uW._fromEmailAndPassword(rr, Wr)
          }
          static credentialWithLink(rr, Wr) {
            const or = iW.parseLink(Wr);
            return ar(or, "argument-error"), uW._fromEmailAndCode(rr, or.code, or.tenantId)
          }
        }
        jW.PROVIDER_ID = "password", jW.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", jW.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class ro {
          constructor(rr) {
            this.providerId = rr, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(rr) {
            this.defaultLanguageCode = rr
          }
          setCustomParameters(rr) {
            return this.customParameters = rr, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class Wo extends ro {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(rr) {
            return this.scopes.includes(rr) || this.scopes.push(rr), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class oo extends Wo {
          static credentialFromJSON(rr) {
            const Wr = "string" === typeof rr ? JSON.parse(rr) : rr;
            return ar("providerId" in Wr && "signInMethod" in Wr, "argument-error"), YW._fromParams(Wr)
          }
          credential(rr) {
            return this._credential(Object.assign(Object.assign({}, rr), {
              nonce: rr.rawNonce
            }))
          }
          _credential(rr) {
            return ar(rr.idToken || rr.accessToken, "argument-error"), YW._fromParams(Object.assign(Object.assign({}, rr), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(rr) {
            return oo.oauthCredentialFromTaggedObject(rr)
          }
          static credentialFromError(rr) {
            return oo.oauthCredentialFromTaggedObject(rr.customData || {})
          }
          static oauthCredentialFromTaggedObject(rr) {
            let {
              _tokenResponse: Wr
            } = rr;
            if (!Wr) return null;
            const {
              oauthIdToken: or,
              oauthAccessToken: mr,
              oauthTokenSecret: xr,
              pendingToken: Vr,
              nonce: Zr,
              providerId: dr
            } = Wr;
            if (!mr && !xr && !or && !Vr) return null;
            if (!dr) return null;
            try {
              return new oo(dr)._credential({
                idToken: or,
                accessToken: mr,
                nonce: Zr,
                pendingToken: Vr
              })
            } catch (Rr) {
              return null
            }
          }
        }
        class mo extends Wo {
          constructor() {
            super("facebook.com")
          }
          static credential(rr) {
            return YW._fromParams({
              providerId: mo.PROVIDER_ID,
              signInMethod: mo.FACEBOOK_SIGN_IN_METHOD,
              accessToken: rr
            })
          }
          static credentialFromResult(rr) {
            return mo.credentialFromTaggedObject(rr)
          }
          static credentialFromError(rr) {
            return mo.credentialFromTaggedObject(rr.customData || {})
          }
          static credentialFromTaggedObject(rr) {
            let {
              _tokenResponse: Wr
            } = rr;
            if (!Wr || !("oauthAccessToken" in Wr)) return null;
            if (!Wr.oauthAccessToken) return null;
            try {
              return mo.credential(Wr.oauthAccessToken)
            } catch (or) {
              return null
            }
          }
        }
        mo.FACEBOOK_SIGN_IN_METHOD = "facebook.com", mo.PROVIDER_ID = "facebook.com";
        class xo extends Wo {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(rr, Wr) {
            return YW._fromParams({
              providerId: xo.PROVIDER_ID,
              signInMethod: xo.GOOGLE_SIGN_IN_METHOD,
              idToken: rr,
              accessToken: Wr
            })
          }
          static credentialFromResult(rr) {
            return xo.credentialFromTaggedObject(rr)
          }
          static credentialFromError(rr) {
            return xo.credentialFromTaggedObject(rr.customData || {})
          }
          static credentialFromTaggedObject(rr) {
            let {
              _tokenResponse: Wr
            } = rr;
            if (!Wr) return null;
            const {
              oauthIdToken: or,
              oauthAccessToken: mr
            } = Wr;
            if (!or && !mr) return null;
            try {
              return xo.credential(or, mr)
            } catch (xr) {
              return null
            }
          }
        }
        xo.GOOGLE_SIGN_IN_METHOD = "google.com", xo.PROVIDER_ID = "google.com";
        class Vo extends Wo {
          constructor() {
            super("github.com")
          }
          static credential(rr) {
            return YW._fromParams({
              providerId: Vo.PROVIDER_ID,
              signInMethod: Vo.GITHUB_SIGN_IN_METHOD,
              accessToken: rr
            })
          }
          static credentialFromResult(rr) {
            return Vo.credentialFromTaggedObject(rr)
          }
          static credentialFromError(rr) {
            return Vo.credentialFromTaggedObject(rr.customData || {})
          }
          static credentialFromTaggedObject(rr) {
            let {
              _tokenResponse: Wr
            } = rr;
            if (!Wr || !("oauthAccessToken" in Wr)) return null;
            if (!Wr.oauthAccessToken) return null;
            try {
              return Vo.credential(Wr.oauthAccessToken)
            } catch (or) {
              return null
            }
          }
        }
        Vo.GITHUB_SIGN_IN_METHOD = "github.com", Vo.PROVIDER_ID = "github.com";
        class Zo extends eW {
          constructor(rr, Wr) {
            super(rr, rr), this.pendingToken = Wr
          }
          _getIdTokenResponse(rr) {
            return TW(rr, this.buildRequest())
          }
          _linkToIdToken(rr, Wr) {
            const or = this.buildRequest();
            return or.idToken = Wr, TW(rr, or)
          }
          _getReauthenticationResolver(rr) {
            const Wr = this.buildRequest();
            return Wr.autoCreate = !1, TW(rr, Wr)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(rr) {
            const Wr = "string" === typeof rr ? JSON.parse(rr) : rr,
              {
                providerId: or,
                signInMethod: mr,
                pendingToken: xr
              } = Wr;
            return or && mr && xr && or === mr ? new Zo(or, xr) : null
          }
          static _create(rr, Wr) {
            return new Zo(rr, Wr)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class Ro extends ro {
          constructor(rr) {
            ar(rr.startsWith("saml."), "argument-error"), super(rr)
          }
          static credentialFromResult(rr) {
            return Ro.samlCredentialFromTaggedObject(rr)
          }
          static credentialFromError(rr) {
            return Ro.samlCredentialFromTaggedObject(rr.customData || {})
          }
          static credentialFromJSON(rr) {
            const Wr = Zo.fromJSON(rr);
            return ar(Wr, "argument-error"), Wr
          }
          static samlCredentialFromTaggedObject(rr) {
            let {
              _tokenResponse: Wr
            } = rr;
            if (!Wr) return null;
            const {
              pendingToken: or,
              providerId: mr
            } = Wr;
            if (!or || !mr) return null;
            try {
              return Zo._create(mr, or)
            } catch (xr) {
              return null
            }
          }
        }
        class go extends Wo {
          constructor() {
            super("twitter.com")
          }
          static credential(rr, Wr) {
            return YW._fromParams({
              providerId: go.PROVIDER_ID,
              signInMethod: go.TWITTER_SIGN_IN_METHOD,
              oauthToken: rr,
              oauthTokenSecret: Wr
            })
          }
          static credentialFromResult(rr) {
            return go.credentialFromTaggedObject(rr)
          }
          static credentialFromError(rr) {
            return go.credentialFromTaggedObject(rr.customData || {})
          }
          static credentialFromTaggedObject(rr) {
            let {
              _tokenResponse: Wr
            } = rr;
            if (!Wr) return null;
            const {
              oauthAccessToken: or,
              oauthTokenSecret: mr
            } = Wr;
            if (!or || !mr) return null;
            try {
              return go.credential(or, mr)
            } catch (xr) {
              return null
            }
          }
        }
        async function Xo(rr, Wr) {
          return vr(rr, "POST", "/v1/accounts:signUp", tr(rr, Wr))
        }
        go.TWITTER_SIGN_IN_METHOD = "twitter.com", go.PROVIDER_ID = "twitter.com";
        class no {
          constructor(rr) {
            this.user = rr.user, this.providerId = rr.providerId, this._tokenResponse = rr._tokenResponse, this.operationType = rr.operationType
          }
          static async _fromIdTokenResponse(rr, Wr, or) {
            let mr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const xr = await mW._fromIdTokenResponse(rr, or, mr),
              Vr = So(or);
            return new no({
              user: xr,
              providerId: Vr,
              _tokenResponse: or,
              operationType: Wr
            })
          }
          static async _forOperation(rr, Wr, or) {
            await rr._updateTokensIfNecessary(or, !0);
            const mr = So(or);
            return new no({
              user: rr,
              providerId: mr,
              _tokenResponse: or,
              operationType: Wr
            })
          }
        }

        function So(rr) {
          return rr.providerId ? rr.providerId : "phoneNumber" in rr ? "phone" : null
        }
        async function Eo(rr) {
          var Wr;
          const or = kW(rr);
          if (await or._initializationPromise, null === (Wr = or.currentUser) || void 0 === Wr ? void 0 : Wr.isAnonymous) return new no({
            user: or.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const mr = await Xo(or, {
              returnSecureToken: !0
            }),
            xr = await no._fromIdTokenResponse(or, "signIn", mr, !0);
          return await or._updateCurrentUser(xr.user), xr
        }
        class Bo extends mr.j {
          constructor(rr, Wr, or, mr) {
            var xr;
            super(Wr.code, Wr.message), this.operationType = or, this.user = mr, Object.setPrototypeOf(this, Bo.prototype), this.customData = {
              appName: rr.name,
              tenantId: null !== (xr = rr.tenantId) && void 0 !== xr ? xr : void 0,
              _serverResponse: Wr.customData._serverResponse,
              operationType: or
            }
          }
          static _fromErrorAndOperation(rr, Wr, or, mr) {
            return new Bo(rr, Wr, or, mr)
          }
        }

        function No(rr, Wr, or, mr) {
          return ("reauthenticate" === Wr ? or._getReauthenticationResolver(rr) : or._getIdTokenResponse(rr)).catch((or => {
            if ("auth/multi-factor-auth-required" === or.code) throw Bo._fromErrorAndOperation(rr, or, Wr, mr);
            throw or
          }))
        }

        function Uo(rr) {
          return new Set(rr.map((rr => {
            let {
              providerId: Wr
            } = rr;
            return Wr
          })).filter((rr => !!rr)))
        }
        async function zo(rr, Wr) {
          const or = (0, mr.J)(rr);
          await po(!0, or, Wr);
          const {
            providerUserInfo: xr
          } = await async function(rr, Wr) {
            return er(rr, "POST", "/v1/accounts:update", Wr)
          }(or.auth, {
            idToken: await or.getIdToken(),
            deleteProvider: [Wr]
          }), Vr = Uo(xr || []);
          return or.providerData = or.providerData.filter((rr => Vr.has(rr.providerId))), Vr.has("phone") || (or.phoneNumber = null), await or.auth._persistUserIfCurrent(or), or
        }
        async function Do(rr, Wr) {
          let or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const mr = await yr(rr, Wr._linkToIdToken(rr.auth, await rr.getIdToken()), or);
          return no._forOperation(rr, "link", mr)
        }
        async function po(rr, Wr, or) {
          await jr(Wr);
          const mr = !1 === rr ? "provider-already-linked" : "no-such-provider";
          ar(Uo(Wr.providerData).has(or) === rr, Wr.auth, mr)
        }
        async function Ko(rr, Wr) {
          let or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: mr
          } = rr, xr = "reauthenticate";
          try {
            const Vr = await yr(rr, No(mr, xr, Wr, rr), or);
            ar(Vr.idToken, mr, "internal-error");
            const Zr = sr(Vr.idToken);
            ar(Zr, mr, "internal-error");
            const {
              sub: dr
            } = Zr;
            return ar(rr.uid === dr, mr, "user-mismatch"), no._forOperation(rr, xr, Vr)
          } catch (Vr) {
            throw "auth/user-not-found" === (null === Vr || void 0 === Vr ? void 0 : Vr.code) && Kr(mr, "user-mismatch"), Vr
          }
        }
        async function Lo(rr, Wr) {
          let or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const mr = "signIn",
            xr = await No(rr, mr, Wr),
            Vr = await no._fromIdTokenResponse(rr, mr, xr);
          return or || await rr._updateCurrentUser(Vr.user), Vr
        }
        async function Qo(rr, Wr) {
          return Lo(kW(rr), Wr)
        }
        async function Fo(rr, Wr) {
          const or = (0, mr.J)(rr);
          return await po(!1, or, Wr.providerId), Do(or, Wr)
        }
        async function ao(rr, Wr) {
          return Ko((0, mr.J)(rr), Wr)
        }
        async function Co(rr, Wr) {
          const or = kW(rr),
            mr = await async function(rr, Wr) {
              return vr(rr, "POST", "/v1/accounts:signInWithCustomToken", tr(rr, Wr))
            }(or, {
              token: Wr,
              returnSecureToken: !0
            }), xr = await no._fromIdTokenResponse(or, "signIn", mr);
          return await or._updateCurrentUser(xr.user), xr
        }
        class Ao {
          constructor(rr, Wr) {
            this.factorId = rr, this.uid = Wr.mfaEnrollmentId, this.enrollmentTime = new Date(Wr.enrolledAt).toUTCString(), this.displayName = Wr.displayName
          }
          static _fromServerResponse(rr, Wr) {
            return "phoneInfo" in Wr ? fo._fromServerResponse(rr, Wr) : "totpInfo" in Wr ? wo._fromServerResponse(rr, Wr) : Kr(rr, "internal-error")
          }
        }
        class fo extends Ao {
          constructor(rr) {
            super("phone", rr), this.phoneNumber = rr.phoneInfo
          }
          static _fromServerResponse(rr, Wr) {
            return new fo(Wr)
          }
        }
        class wo extends Ao {
          constructor(rr) {
            super("totp", rr)
          }
          static _fromServerResponse(rr, Wr) {
            return new wo(Wr)
          }
        }

        function Oo(rr, Wr, or) {
          var mr;
          ar((null === (mr = or.url) || void 0 === mr ? void 0 : mr.length) > 0, rr, "invalid-continue-uri"), ar("undefined" === typeof or.dynamicLinkDomain || or.dynamicLinkDomain.length > 0, rr, "invalid-dynamic-link-domain"), Wr.continueUrl = or.url, Wr.dynamicLinkDomain = or.dynamicLinkDomain, Wr.canHandleCodeInApp = or.handleCodeInApp, or.iOS && (ar(or.iOS.bundleId.length > 0, rr, "missing-ios-bundle-id"), Wr.iOSBundleId = or.iOS.bundleId), or.android && (ar(or.android.packageName.length > 0, rr, "missing-android-pkg-name"), Wr.androidInstallApp = or.android.installApp, Wr.androidMinimumVersionCode = or.android.minimumVersion, Wr.androidPackageName = or.android.packageName)
        }
        async function ko(rr, Wr, or) {
          var mr;
          const xr = kW(rr),
            Vr = {
              requestType: "PASSWORD_RESET",
              email: Wr,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (mr = xr._getRecaptchaConfig()) || void 0 === mr ? void 0 : mr.emailPasswordEnabled) {
            const rr = await fW(xr, Vr, "getOobCode", !0);
            or && Oo(xr, rr, or), await qW(xr, rr)
          } else or && Oo(xr, Vr, or), await qW(xr, Vr).catch((async rr => {
            if ("auth/missing-recaptcha-token" !== rr.code) return Promise.reject(rr);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const rr = await fW(xr, Vr, "getOobCode", !0);
              or && Oo(xr, rr, or), await qW(xr, rr)
            }
          }))
        }
        async function ho(rr, Wr, or) {
          await IW((0, mr.J)(rr), {
            oobCode: Wr,
            newPassword: or
          })
        }
        async function co(rr, Wr) {
          await async function(rr, Wr) {
            return er(rr, "POST", "/v1/accounts:update", tr(rr, Wr))
          }((0, mr.J)(rr), {
            oobCode: Wr
          })
        }
        async function bo(rr, Wr) {
          const or = (0, mr.J)(rr),
            xr = await IW(or, {
              oobCode: Wr
            }),
            Vr = xr.requestType;
          switch (ar(Vr, or, "internal-error"), Vr) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              ar(xr.newEmail, or, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              ar(xr.mfaInfo, or, "internal-error");
            default:
              ar(xr.email, or, "internal-error")
          }
          let Zr = null;
          return xr.mfaInfo && (Zr = Ao._fromServerResponse(kW(or), xr.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === xr.requestType ? xr.newEmail : xr.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === xr.requestType ? xr.email : xr.newEmail) || null,
              multiFactorInfo: Zr
            },
            operation: Vr
          }
        }
        async function Go(rr, Wr) {
          const {
            data: or
          } = await bo((0, mr.J)(rr), Wr);
          return or.email
        }
        async function to(rr, Wr, or) {
          var mr;
          const xr = kW(rr),
            Vr = {
              returnSecureToken: !0,
              email: Wr,
              password: or,
              clientType: "CLIENT_TYPE_WEB"
            };
          let Zr;
          if (null === (mr = xr._getRecaptchaConfig()) || void 0 === mr ? void 0 : mr.emailPasswordEnabled) {
            const rr = await fW(xr, Vr, "signUpPassword");
            Zr = Xo(xr, rr)
          } else Zr = Xo(xr, Vr).catch((async rr => {
            if ("auth/missing-recaptcha-token" === rr.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const rr = await fW(xr, Vr, "signUpPassword");
              return Xo(xr, rr)
            }
            return Promise.reject(rr)
          }));
          const dr = await Zr.catch((rr => Promise.reject(rr))),
            Rr = await no._fromIdTokenResponse(xr, "signIn", dr);
          return await xr._updateCurrentUser(Rr.user), Rr
        }

        function eo(rr, Wr, or) {
          return Qo((0, mr.J)(rr), jW.credential(Wr, or))
        }
        async function Io(rr, Wr, or) {
          var mr;
          const xr = kW(rr),
            Vr = {
              requestType: "EMAIL_SIGNIN",
              email: Wr,
              clientType: "CLIENT_TYPE_WEB"
            };

          function Zr(rr, Wr) {
            ar(Wr.handleCodeInApp, xr, "argument-error"), Wr && Oo(xr, rr, Wr)
          }
          if (null === (mr = xr._getRecaptchaConfig()) || void 0 === mr ? void 0 : mr.emailPasswordEnabled) {
            const rr = await fW(xr, Vr, "getOobCode", !0);
            Zr(rr, or), await HW(xr, rr)
          } else Zr(Vr, or), await HW(xr, Vr).catch((async rr => {
            if ("auth/missing-recaptcha-token" !== rr.code) return Promise.reject(rr);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const rr = await fW(xr, Vr, "getOobCode", !0);
              Zr(rr, or), await HW(xr, rr)
            }
          }))
        }

        function vo(rr, Wr) {
          const or = iW.parseLink(Wr);
          return "EMAIL_SIGNIN" === (null === or || void 0 === or ? void 0 : or.operation)
        }
        async function Mo(rr, Wr, or) {
          const xr = (0, mr.J)(rr),
            Vr = jW.credentialWithLink(Wr, or || fr());
          return ar(Vr._tenantId === (xr.tenantId || null), xr, "tenant-id-mismatch"), Qo(xr, Vr)
        }
        async function Jo(rr, Wr) {
          const or = {
              identifier: Wr,
              continueUri: wr() ? fr() : "http://localhost"
            },
            {
              signinMethods: xr
            } = await async function(rr, Wr) {
              return er(rr, "POST", "/v1/accounts:createAuthUri", tr(rr, Wr))
            }((0, mr.J)(rr), or);
          return xr || []
        }
        async function qo(rr, Wr) {
          const or = (0, mr.J)(rr),
            xr = {
              requestType: "VERIFY_EMAIL",
              idToken: await rr.getIdToken()
            };
          Wr && Oo(or.auth, xr, Wr);
          const {
            email: Vr
          } = await async function(rr, Wr) {
            return JW(rr, Wr)
          }(or.auth, xr);
          Vr !== rr.email && await rr.reload()
        }
        async function Ho(rr, Wr, or) {
          const xr = (0, mr.J)(rr),
            Vr = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await rr.getIdToken(),
              newEmail: Wr
            };
          or && Oo(xr.auth, Vr, or);
          const {
            email: Zr
          } = await async function(rr, Wr) {
            return JW(rr, Wr)
          }(xr.auth, Vr);
          Zr !== rr.email && await rr.reload()
        }
        async function uo(rr, Wr) {
          let {
            displayName: or,
            photoURL: xr
          } = Wr;
          if (void 0 === or && void 0 === xr) return;
          const Vr = (0, mr.J)(rr),
            Zr = {
              idToken: await Vr.getIdToken(),
              displayName: or,
              photoUrl: xr,
              returnSecureToken: !0
            },
            dr = await yr(Vr, async function(rr, Wr) {
              return er(rr, "POST", "/v1/accounts:update", Wr)
            }(Vr.auth, Zr));
          Vr.displayName = dr.displayName || null, Vr.photoURL = dr.photoUrl || null;
          const Rr = Vr.providerData.find((rr => {
            let {
              providerId: Wr
            } = rr;
            return "password" === Wr
          }));
          Rr && (Rr.displayName = Vr.displayName, Rr.photoURL = Vr.photoURL), await Vr._updateTokensIfNecessary(dr)
        }

        function To(rr, Wr) {
          return so((0, mr.J)(rr), Wr, null)
        }

        function Yo(rr, Wr) {
          return so((0, mr.J)(rr), null, Wr)
        }
        async function so(rr, Wr, or) {
          const {
            auth: mr
          } = rr, xr = {
            idToken: await rr.getIdToken(),
            returnSecureToken: !0
          };
          Wr && (xr.email = Wr), or && (xr.password = or);
          const Vr = await yr(rr, vW(mr, xr));
          await rr._updateTokensIfNecessary(Vr, !0)
        }
        class yo {
          constructor(rr, Wr) {
            let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = rr, this.providerId = Wr, this.profile = or
          }
        }
        class io extends yo {
          constructor(rr, Wr, or, mr) {
            super(rr, Wr, or), this.username = mr
          }
        }
        class Po extends yo {
          constructor(rr, Wr) {
            super(rr, "facebook.com", Wr)
          }
        }
        class jo extends io {
          constructor(rr, Wr) {
            super(rr, "github.com", Wr, "string" === typeof(null === Wr || void 0 === Wr ? void 0 : Wr.login) ? null === Wr || void 0 === Wr ? void 0 : Wr.login : null)
          }
        }
        class rm extends yo {
          constructor(rr, Wr) {
            super(rr, "google.com", Wr)
          }
        }
        class Wm extends io {
          constructor(rr, Wr, or) {
            super(rr, "twitter.com", Wr, or)
          }
        }

        function om(rr) {
          const {
            user: Wr,
            _tokenResponse: or
          } = rr;
          return Wr.isAnonymous && !or ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(rr) {
            var Wr, or;
            if (!rr) return null;
            const {
              providerId: mr
            } = rr, xr = rr.rawUserInfo ? JSON.parse(rr.rawUserInfo) : {}, Vr = rr.isNewUser || "identitytoolkit#SignupNewUserResponse" === rr.kind;
            if (!mr && (null === rr || void 0 === rr ? void 0 : rr.idToken)) {
              const mr = null === (or = null === (Wr = sr(rr.idToken)) || void 0 === Wr ? void 0 : Wr.firebase) || void 0 === or ? void 0 : or.sign_in_provider;
              if (mr) return new yo(Vr, "anonymous" !== mr && "custom" !== mr ? mr : null)
            }
            if (!mr) return null;
            switch (mr) {
              case "facebook.com":
                return new Po(Vr, xr);
              case "github.com":
                return new jo(Vr, xr);
              case "google.com":
                return new rm(Vr, xr);
              case "twitter.com":
                return new Wm(Vr, xr, rr.screenName || null);
              case "custom":
              case "anonymous":
                return new yo(Vr, null);
              default:
                return new yo(Vr, mr, xr)
            }
          }(or)
        }

        function mm(rr, Wr) {
          return (0, mr.J)(rr).setPersistence(Wr)
        }

        function xm(rr) {
          return kW(rr).initializeRecaptchaConfig()
        }

        function Vm(rr, Wr, or, xr) {
          return (0, mr.J)(rr).onIdTokenChanged(Wr, or, xr)
        }

        function Zm(rr, Wr, or) {
          return (0, mr.J)(rr).beforeAuthStateChanged(Wr, or)
        }

        function dm(rr, Wr, or, xr) {
          return (0, mr.J)(rr).onAuthStateChanged(Wr, or, xr)
        }

        function Rm(rr) {
          (0, mr.J)(rr).useDeviceLanguage()
        }

        function gm(rr, Wr) {
          return (0, mr.J)(rr).updateCurrentUser(Wr)
        }

        function Xm(rr) {
          return (0, mr.J)(rr).signOut()
        }
        async function nm(rr) {
          return (0, mr.J)(rr).delete()
        }
        class Sm {
          constructor(rr, Wr, or) {
            this.type = rr, this.credential = Wr, this.auth = or
          }
          static _fromIdtoken(rr, Wr) {
            return new Sm("enroll", rr, Wr)
          }
          static _fromMfaPendingCredential(rr) {
            return new Sm("signin", rr)
          }
          toJSON() {
            const rr = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [rr]: this.credential
              }
            }
          }
          static fromJSON(rr) {
            var Wr, or;
            if (null === rr || void 0 === rr ? void 0 : rr.multiFactorSession) {
              if (null === (Wr = rr.multiFactorSession) || void 0 === Wr ? void 0 : Wr.pendingCredential) return Sm._fromMfaPendingCredential(rr.multiFactorSession.pendingCredential);
              if (null === (or = rr.multiFactorSession) || void 0 === or ? void 0 : or.idToken) return Sm._fromIdtoken(rr.multiFactorSession.idToken)
            }
            return null
          }
        }
        class Em {
          constructor(rr, Wr, or) {
            this.session = rr, this.hints = Wr, this.signInResolver = or
          }
          static _fromError(rr, Wr) {
            const or = kW(rr),
              mr = Wr.customData._serverResponse,
              xr = (mr.mfaInfo || []).map((rr => Ao._fromServerResponse(or, rr)));
            ar(mr.mfaPendingCredential, or, "internal-error");
            const Vr = Sm._fromMfaPendingCredential(mr.mfaPendingCredential);
            return new Em(Vr, xr, (async rr => {
              const xr = await rr._process(or, Vr);
              delete mr.mfaInfo, delete mr.mfaPendingCredential;
              const Zr = Object.assign(Object.assign({}, mr), {
                idToken: xr.idToken,
                refreshToken: xr.refreshToken
              });
              switch (Wr.operationType) {
                case "signIn":
                  const rr = await no._fromIdTokenResponse(or, Wr.operationType, Zr);
                  return await or._updateCurrentUser(rr.user), rr;
                case "reauthenticate":
                  return ar(Wr.user, or, "internal-error"), no._forOperation(Wr.user, Wr.operationType, Zr);
                default:
                  Kr(or, "internal-error")
              }
            }))
          }
          async resolveSignIn(rr) {
            const Wr = rr;
            return this.signInResolver(Wr)
          }
        }

        function Bm(rr, Wr) {
          var or;
          const xr = (0, mr.J)(rr),
            Vr = Wr;
          return ar(Wr.customData.operationType, xr, "argument-error"), ar(null === (or = Vr.customData._serverResponse) || void 0 === or ? void 0 : or.mfaPendingCredential, xr, "argument-error"), Em._fromError(xr, Vr)
        }
        class Nm {
          constructor(rr) {
            this.user = rr, this.enrolledFactors = [], rr._onReload((Wr => {
              Wr.mfaInfo && (this.enrolledFactors = Wr.mfaInfo.map((Wr => Ao._fromServerResponse(rr.auth, Wr))))
            }))
          }
          static _fromUser(rr) {
            return new Nm(rr)
          }
          async getSession() {
            return Sm._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(rr, Wr) {
            const or = rr,
              mr = await this.getSession(),
              xr = await yr(this.user, or._process(this.user.auth, mr, Wr));
            return await this.user._updateTokensIfNecessary(xr), this.user.reload()
          }
          async unenroll(rr) {
            const Wr = "string" === typeof rr ? rr : rr.uid,
              or = await this.user.getIdToken();
            try {
              const rr = await yr(this.user, (mr = this.user.auth, xr = {
                idToken: or,
                mfaEnrollmentId: Wr
              }, er(mr, "POST", "/v2/accounts/mfaEnrollment:withdraw", tr(mr, xr))));
              this.enrolledFactors = this.enrolledFactors.filter((rr => {
                let {
                  uid: or
                } = rr;
                return or !== Wr
              })), await this.user._updateTokensIfNecessary(rr), await this.user.reload()
            } catch (Vr) {
              throw Vr
            }
            var mr, xr
          }
        }
        const Um = new WeakMap;

        function zm(rr) {
          const Wr = (0, mr.J)(rr);
          return Um.has(Wr) || Um.set(Wr, Nm._fromUser(Wr)), Um.get(Wr)
        }
        const Dm = "__sak";
        class pm {
          constructor(rr, Wr) {
            this.storageRetriever = rr, this.type = Wr
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(Dm, "1"), this.storage.removeItem(Dm), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (rr) {
              return Promise.resolve(!1)
            }
          }
          _set(rr, Wr) {
            return this.storage.setItem(rr, JSON.stringify(Wr)), Promise.resolve()
          }
          _get(rr) {
            const Wr = this.storage.getItem(rr);
            return Promise.resolve(Wr ? JSON.parse(Wr) : null)
          }
          _remove(rr) {
            return this.storage.removeItem(rr), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class Km extends pm {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (rr, Wr) => this.onStorageEvent(rr, Wr), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const rr = (0, mr.N)();
              return SW(rr) || DW(rr)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (rr) {
                return !1
              }
            }(), this.fallbackToPolling = pW(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(rr) {
            for (const Wr of Object.keys(this.listeners)) {
              const or = this.storage.getItem(Wr),
                mr = this.localCache[Wr];
              or !== mr && rr(Wr, mr, or)
            }
          }
          onStorageEvent(rr) {
            let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!rr.key) return void this.forAllChangedKeys(((rr, Wr, or) => {
              this.notifyListeners(rr, or)
            }));
            const or = rr.key;
            if (Wr ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const mr = this.storage.getItem(or);
              if (rr.newValue !== mr) null !== rr.newValue ? this.storage.setItem(or, rr.newValue) : this.storage.removeItem(or);
              else if (this.localCache[or] === rr.newValue && !Wr) return
            }
            const xr = () => {
                const rr = this.storage.getItem(or);
                (Wr || this.localCache[or] !== rr) && this.notifyListeners(or, rr)
              },
              Vr = this.storage.getItem(or);
            (0, mr.T)() && 10 === document.documentMode && Vr !== rr.newValue && rr.newValue !== rr.oldValue ? setTimeout(xr, 10) : xr()
          }
          notifyListeners(rr, Wr) {
            this.localCache[rr] = Wr;
            const or = this.listeners[rr];
            if (or)
              for (const mr of Array.from(or)) mr(Wr ? JSON.parse(Wr) : Wr)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((rr, Wr, or) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: rr,
                  oldValue: Wr,
                  newValue: or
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
          _addListener(rr, Wr) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[rr] || (this.listeners[rr] = new Set, this.localCache[rr] = this.storage.getItem(rr)), this.listeners[rr].add(Wr)
          }
          _removeListener(rr, Wr) {
            this.listeners[rr] && (this.listeners[rr].delete(Wr), 0 === this.listeners[rr].size && delete this.listeners[rr]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(rr, Wr) {
            await super._set(rr, Wr), this.localCache[rr] = JSON.stringify(Wr)
          }
          async _get(rr) {
            const Wr = await super._get(rr);
            return this.localCache[rr] = JSON.stringify(Wr), Wr
          }
          async _remove(rr) {
            await super._remove(rr), delete this.localCache[rr]
          }
        }
        Km.type = "LOCAL";
        const Lm = Km;
        class lm extends pm {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(rr, Wr) {}
          _removeListener(rr, Wr) {}
        }
        lm.type = "SESSION";
        const Qm = lm;
        class Fm {
          constructor(rr) {
            this.eventTarget = rr, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(rr) {
            const Wr = this.receivers.find((Wr => Wr.isListeningto(rr)));
            if (Wr) return Wr;
            const or = new Fm(rr);
            return this.receivers.push(or), or
          }
          isListeningto(rr) {
            return this.eventTarget === rr
          }
          async handleEvent(rr) {
            const Wr = rr,
              {
                eventId: or,
                eventType: mr,
                data: xr
              } = Wr.data,
              Vr = this.handlersMap[mr];
            if (!(null === Vr || void 0 === Vr ? void 0 : Vr.size)) return;
            Wr.ports[0].postMessage({
              status: "ack",
              eventId: or,
              eventType: mr
            });
            const Zr = Array.from(Vr).map((async rr => rr(Wr.origin, xr))),
              dr = await
            function(rr) {
              return Promise.all(rr.map((async rr => {
                try {
                  return {
                    fulfilled: !0,
                    value: await rr
                  }
                } catch (Wr) {
                  return {
                    fulfilled: !1,
                    reason: Wr
                  }
                }
              })))
            }(Zr);
            Wr.ports[0].postMessage({
              status: "done",
              eventId: or,
              eventType: mr,
              response: dr
            })
          }
          _subscribe(rr, Wr) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[rr] || (this.handlersMap[rr] = new Set), this.handlersMap[rr].add(Wr)
          }
          _unsubscribe(rr, Wr) {
            this.handlersMap[rr] && Wr && this.handlersMap[rr].delete(Wr), Wr && 0 !== this.handlersMap[rr].size || delete this.handlersMap[rr], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function am() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            or = "";
          for (let mr = 0; mr < Wr; mr++) or += Math.floor(10 * Math.random());
          return rr + or
        }
        Fm.receivers = [];
        class Cm {
          constructor(rr) {
            this.target = rr, this.handlers = new Set
          }
          removeMessageHandler(rr) {
            rr.messageChannel && (rr.messageChannel.port1.removeEventListener("message", rr.NS), rr.messageChannel.port1.close()), this.handlers.delete(rr)
          }
          async _send(rr, Wr) {
            let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const mr = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!mr) throw new Error("connection_unavailable");
            let xr, Vr;
            return new Promise(((Zr, dr) => {
              const Rr = am("", 20);
              mr.port1.start();
              const gr = setTimeout((() => {
                dr(new Error("unsupported_event"))
              }), or);
              Vr = {
                messageChannel: mr,
                NS(rr) {
                  const Wr = rr;
                  if (Wr.data.eventId === Rr) switch (Wr.data.status) {
                    case "ack":
                      clearTimeout(gr), xr = setTimeout((() => {
                        dr(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(xr), Zr(Wr.data.response);
                      break;
                    default:
                      clearTimeout(gr), clearTimeout(xr), dr(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(Vr), mr.port1.addEventListener("message", Vr.NS), this.target.postMessage({
                eventType: rr,
                eventId: Rr,
                data: Wr
              }, [mr.port2])
            })).finally((() => {
              Vr && this.removeMessageHandler(Vr)
            }))
          }
        }

        function Am() {
          return window
        }

        function fm() {
          return "undefined" !== typeof Am().WorkerGlobalScope && "function" === typeof Am().importScripts
        }
        const wm = "firebaseLocalStorageDb",
          Om = "firebaseLocalStorage",
          km = "fbase_key";
        class hm {
          constructor(rr) {
            this.request = rr
          }
          toPromise() {
            return new Promise(((rr, Wr) => {
              this.request.addEventListener("success", (() => {
                rr(this.request.result)
              })), this.request.addEventListener("error", (() => {
                Wr(this.request.error)
              }))
            }))
          }
        }

        function cm(rr, Wr) {
          return rr.transaction([Om], Wr ? "readwrite" : "readonly").objectStore(Om)
        }

        function bm() {
          const rr = indexedDB.open(wm, 1);
          return new Promise(((Wr, or) => {
            rr.addEventListener("error", (() => {
              or(rr.error)
            })), rr.addEventListener("upgradeneeded", (() => {
              const Wr = rr.result;
              try {
                Wr.createObjectStore(Om, {
                  keyPath: km
                })
              } catch (mr) {
                or(mr)
              }
            })), rr.addEventListener("success", (async () => {
              const or = rr.result;
              or.objectStoreNames.contains(Om) ? Wr(or) : (or.close(), await
                function() {
                  const rr = indexedDB.deleteDatabase(wm);
                  return new hm(rr).toPromise()
                }(), Wr(await bm()))
            }))
          }))
        }
        async function Gm(rr, Wr, or) {
          const mr = cm(rr, !0).put({
            [km]: Wr,
            value: or
          });
          return new hm(mr).toPromise()
        }

        function tm(rr, Wr) {
          const or = cm(rr, !0).delete(Wr);
          return new hm(or).toPromise()
        }
        class em {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await bm()), this.db
          }
          async _withRetries(rr) {
            let Wr = 0;
            for (;;) try {
              const Wr = await this._openDb();
              return await rr(Wr)
            } catch (or) {
              if (Wr++ > 3) throw or;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return fm() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = Fm._getInstance(fm() ? self : null), this.receiver._subscribe("keyChanged", (async (rr, Wr) => ({
              keyProcessed: (await this._poll()).includes(Wr.key)
            }))), this.receiver._subscribe("ping", (async (rr, Wr) => ["keyChanged"]))
          }
          async initializeSender() {
            var rr, Wr;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (rr) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new Cm(this.activeServiceWorker);
            const or = await this.sender._send("ping", {}, 800);
            or && (null === (rr = or[0]) || void 0 === rr ? void 0 : rr.fulfilled) && (null === (Wr = or[0]) || void 0 === Wr ? void 0 : Wr.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(rr) {
            if (this.sender && this.activeServiceWorker && function() {
                var rr;
                return (null === (rr = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === rr ? void 0 : rr.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: rr
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (Wr) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const rr = await bm();
              return await Gm(rr, Dm, "1"), await tm(rr, Dm), !0
            } catch (rr) {}
            return !1
          }
          async _withPendingWrite(rr) {
            this.pendingWrites++;
            try {
              await rr()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(rr, Wr) {
            return this._withPendingWrite((async () => (await this._withRetries((or => Gm(or, rr, Wr))), this.localCache[rr] = Wr, this.notifyServiceWorker(rr))))
          }
          async _get(rr) {
            const Wr = await this._withRetries((Wr => async function(rr, Wr) {
              const or = cm(rr, !1).get(Wr),
                mr = await new hm(or).toPromise();
              return void 0 === mr ? null : mr.value
            }(Wr, rr)));
            return this.localCache[rr] = Wr, Wr
          }
          async _remove(rr) {
            return this._withPendingWrite((async () => (await this._withRetries((Wr => tm(Wr, rr))), delete this.localCache[rr], this.notifyServiceWorker(rr))))
          }
          async _poll() {
            const rr = await this._withRetries((rr => {
              const Wr = cm(rr, !1).getAll();
              return new hm(Wr).toPromise()
            }));
            if (!rr) return [];
            if (0 !== this.pendingWrites) return [];
            const Wr = [],
              or = new Set;
            for (const {
                fbase_key: mr,
                value: xr
              }
              of rr) or.add(mr), JSON.stringify(this.localCache[mr]) !== JSON.stringify(xr) && (this.notifyListeners(mr, xr), Wr.push(mr));
            for (const mr of Object.keys(this.localCache)) this.localCache[mr] && !or.has(mr) && (this.notifyListeners(mr, null), Wr.push(mr));
            return Wr
          }
          notifyListeners(rr, Wr) {
            this.localCache[rr] = Wr;
            const or = this.listeners[rr];
            if (or)
              for (const mr of Array.from(or)) mr(Wr)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(rr, Wr) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[rr] || (this.listeners[rr] = new Set, this._get(rr)), this.listeners[rr].add(Wr)
          }
          _removeListener(rr, Wr) {
            this.listeners[rr] && (this.listeners[rr].delete(Wr), 0 === this.listeners[rr].size && delete this.listeners[rr]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        em.type = "LOCAL";
        const Im = em;
        const Mm = 1e12;
        class Jm {
          constructor(rr) {
            this.auth = rr, this.counter = Mm, this._widgets = new Map
          }
          render(rr, Wr) {
            const or = this.counter;
            return this._widgets.set(or, new qm(rr, this.auth.name, Wr || {})), this.counter++, or
          }
          reset(rr) {
            var Wr;
            const or = rr || Mm;
            null === (Wr = this._widgets.get(or)) || void 0 === Wr || Wr.delete(), this._widgets.delete(or)
          }
          getResponse(rr) {
            var Wr;
            const or = rr || Mm;
            return (null === (Wr = this._widgets.get(or)) || void 0 === Wr ? void 0 : Wr.getResponse()) || ""
          }
          async execute(rr) {
            var Wr;
            const or = rr || Mm;
            return null === (Wr = this._widgets.get(or)) || void 0 === Wr || Wr.execute(), ""
          }
        }
        class qm {
          constructor(rr, Wr, or) {
            this.params = or, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const mr = "string" === typeof rr ? document.getElementById(rr) : rr;
            ar(mr, "argument-error", {
              appName: Wr
            }), this.container = mr, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(rr) {
                const Wr = [],
                  or = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let mr = 0; mr < rr; mr++) Wr.push(or.charAt(Math.floor(Math.random() * or.length)));
                return Wr.join("")
              }(50);
              const {
                callback: rr,
                "expired-callback": Wr
              } = this.params;
              if (rr) try {
                rr(this.responseToken)
              } catch (or) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, Wr) try {
                  Wr()
                } catch (or) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const Hm = CW("rcb"),
          um = new kr(3e4, 6e4);
        class Tm {
          constructor() {
            var rr;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (rr = Am().grecaptcha) || void 0 === rr ? void 0 : rr.render)
          }
          load(rr) {
            let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return ar(function(rr) {
              return rr.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(rr)
            }(Wr), rr, "argument-error"), this.shouldResolveImmediately(Wr) && lW(Am().grecaptcha) ? Promise.resolve(Am().grecaptcha) : new Promise(((or, xr) => {
              const Vr = Am().setTimeout((() => {
                xr(Lr(rr, "network-request-failed"))
              }), um.get());
              Am()[Hm] = () => {
                Am().clearTimeout(Vr), delete Am()[Hm];
                const mr = Am().grecaptcha;
                if (!mr || !lW(mr)) return void xr(Lr(rr, "internal-error"));
                const Zr = mr.render;
                mr.render = (rr, Wr) => {
                  const or = Zr(rr, Wr);
                  return this.counter++, or
                }, this.hostLanguage = Wr, or(mr)
              };
              aW(`https://www.google.com/recaptcha/api.js??${(0,mr.bb)({onload:Hm,render:"explicit",hl:Wr})}`).catch((() => {
                clearTimeout(Vr), xr(Lr(rr, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(rr) {
            var Wr;
            return !!(null === (Wr = Am().grecaptcha) || void 0 === Wr ? void 0 : Wr.render) && (rr === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class Ym {
          async load(rr) {
            return new Jm(rr)
          }
          clearedOneInstance() {}
        }
        const sm = "recaptcha",
          ym = {
            theme: "light",
            type: "image"
          };
        class im {
          constructor(rr) {
            let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, ym),
              or = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = Wr, this.type = sm, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = kW(or), this.isInvisible = "invisible" === this.parameters.size, ar("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const mr = "string" === typeof rr ? document.getElementById(rr) : rr;
            ar(mr, this.auth, "argument-error"), this.container = mr, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new Ym : new Tm, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const rr = await this.render(),
              Wr = this.getAssertedRecaptcha(),
              or = Wr.getResponse(rr);
            return or || new Promise((or => {
              const mr = rr => {
                rr && (this.tokenChangeListeners.delete(mr), or(rr))
              };
              this.tokenChangeListeners.add(mr), this.isInvisible && Wr.execute(rr)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (rr) {
              return Promise.reject(rr)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((rr => {
              throw this.renderPromise = null, rr
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((rr => {
              this.container.removeChild(rr)
            }))
          }
          validateStartingState() {
            ar(!this.parameters.sitekey, this.auth, "argument-error"), ar(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), ar("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(rr) {
            return Wr => {
              if (this.tokenChangeListeners.forEach((rr => rr(Wr))), "function" === typeof rr) rr(Wr);
              else if ("string" === typeof rr) {
                const or = Am()[rr];
                "function" === typeof or && or(Wr)
              }
            }
          }
          assertNotDestroyed() {
            ar(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let rr = this.container;
              if (!this.isInvisible) {
                const Wr = document.createElement("div");
                rr.appendChild(Wr), rr = Wr
              }
              this.widgetId = this.getAssertedRecaptcha().render(rr, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            ar(wr() && !fm(), this.auth, "internal-error"), await
            function() {
              let rr = null;
              return new Promise((Wr => {
                "complete" !== document.readyState ? (rr = () => Wr(), window.addEventListener("load", rr)) : Wr()
              })).catch((Wr => {
                throw rr && window.removeEventListener("load", rr), Wr
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const rr = await async function(rr) {
              return (await er(rr, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            ar(rr, this.auth, "internal-error"), this.parameters.sitekey = rr
          }
          getAssertedRecaptcha() {
            return ar(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class Pm {
          constructor(rr, Wr) {
            this.verificationId = rr, this.onConfirmation = Wr
          }
          confirm(rr) {
            const Wr = yW._fromVerification(this.verificationId, rr);
            return this.onConfirmation(Wr)
          }
        }
        async function jm(rr, Wr, or) {
          const xr = kW(rr),
            Vr = await ox(xr, Wr, (0, mr.J)(or));
          return new Pm(Vr, (rr => Qo(xr, rr)))
        }
        async function rx(rr, Wr, or) {
          const xr = (0, mr.J)(rr);
          await po(!1, xr, "phone");
          const Vr = await ox(xr.auth, Wr, (0, mr.J)(or));
          return new Pm(Vr, (rr => Fo(xr, rr)))
        }
        async function Wx(rr, Wr, or) {
          const xr = (0, mr.J)(rr),
            Vr = await ox(xr.auth, Wr, (0, mr.J)(or));
          return new Pm(Vr, (rr => ao(xr, rr)))
        }
        async function ox(rr, Wr, or) {
          var mr;
          const xr = await or.verify();
          try {
            let Vr;
            if (ar("string" === typeof xr, rr, "argument-error"), ar(or.type === sm, rr, "argument-error"), Vr = "string" === typeof Wr ? {
                phoneNumber: Wr
              } : Wr, "session" in Vr) {
              const Wr = Vr.session;
              if ("phoneNumber" in Vr) {
                ar("enroll" === Wr.type, rr, "internal-error");
                const or = await
                function(rr, Wr) {
                  return er(rr, "POST", "/v2/accounts/mfaEnrollment:start", tr(rr, Wr))
                }(rr, {
                  idToken: Wr.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: Vr.phoneNumber,
                    recaptchaToken: xr
                  }
                });
                return or.phoneSessionInfo.sessionInfo
              } {
                ar("signin" === Wr.type, rr, "internal-error");
                const or = (null === (mr = Vr.multiFactorHint) || void 0 === mr ? void 0 : mr.uid) || Vr.multiFactorUid;
                ar(or, rr, "missing-multi-factor-info");
                const Zr = await
                function(rr, Wr) {
                  return er(rr, "POST", "/v2/accounts/mfaSignIn:start", tr(rr, Wr))
                }(rr, {
                  mfaPendingCredential: Wr.credential,
                  mfaEnrollmentId: or,
                  phoneSignInInfo: {
                    recaptchaToken: xr
                  }
                });
                return Zr.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: Wr
              } = await async function(rr, Wr) {
                return er(rr, "POST", "/v1/accounts:sendVerificationCode", tr(rr, Wr))
              }(rr, {
                phoneNumber: Vr.phoneNumber,
                recaptchaToken: xr
              });
              return Wr
            }
          } finally {
            or._reset()
          }
        }
        async function mx(rr, Wr) {
          await Do((0, mr.J)(rr), Wr)
        }
        class xx {
          constructor(rr) {
            this.providerId = xx.PROVIDER_ID, this.auth = kW(rr)
          }
          verifyPhoneNumber(rr, Wr) {
            return ox(this.auth, rr, (0, mr.J)(Wr))
          }
          static credential(rr, Wr) {
            return yW._fromVerification(rr, Wr)
          }
          static credentialFromResult(rr) {
            const Wr = rr;
            return xx.credentialFromTaggedObject(Wr)
          }
          static credentialFromError(rr) {
            return xx.credentialFromTaggedObject(rr.customData || {})
          }
          static credentialFromTaggedObject(rr) {
            let {
              _tokenResponse: Wr
            } = rr;
            if (!Wr) return null;
            const {
              phoneNumber: or,
              temporaryProof: mr
            } = Wr;
            return or && mr ? yW._fromTokenResponse(or, mr) : null
          }
        }

        function Vx(rr, Wr) {
          return Wr ? VW(Wr) : (ar(rr._popupRedirectResolver, rr, "argument-error"), rr._popupRedirectResolver)
        }
        xx.PROVIDER_ID = "phone", xx.PHONE_SIGN_IN_METHOD = "phone";
        class Zx extends eW {
          constructor(rr) {
            super("custom", "custom"), this.params = rr
          }
          _getIdTokenResponse(rr) {
            return TW(rr, this._buildIdpRequest())
          }
          _linkToIdToken(rr, Wr) {
            return TW(rr, this._buildIdpRequest(Wr))
          }
          _getReauthenticationResolver(rr) {
            return TW(rr, this._buildIdpRequest())
          }
          _buildIdpRequest(rr) {
            const Wr = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return rr && (Wr.idToken = rr), Wr
          }
        }

        function dx(rr) {
          return Lo(rr.auth, new Zx(rr), rr.bypassAuthState)
        }

        function Rx(rr) {
          const {
            auth: Wr,
            user: or
          } = rr;
          return ar(or, Wr, "internal-error"), Ko(or, new Zx(rr), rr.bypassAuthState)
        }
        async function gx(rr) {
          const {
            auth: Wr,
            user: or
          } = rr;
          return ar(or, Wr, "internal-error"), Do(or, new Zx(rr), rr.bypassAuthState)
        }
        class Xx {
          constructor(rr, Wr, or, mr) {
            let xr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = rr, this.resolver = or, this.user = mr, this.bypassAuthState = xr, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(Wr) ? Wr : [Wr]
          }
          execute() {
            return new Promise((async (rr, Wr) => {
              this.pendingPromise = {
                resolve: rr,
                reject: Wr
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (or) {
                this.reject(or)
              }
            }))
          }
          async onAuthEvent(rr) {
            const {
              urlResponse: Wr,
              sessionId: or,
              postBody: mr,
              tenantId: xr,
              error: Vr,
              type: Zr
            } = rr;
            if (Vr) return void this.reject(Vr);
            const dr = {
              auth: this.auth,
              requestUri: Wr,
              sessionId: or,
              tenantId: xr || void 0,
              postBody: mr || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(Zr)(dr))
            } catch (Rr) {
              this.reject(Rr)
            }
          }
          onError(rr) {
            this.reject(rr)
          }
          getIdpTask(rr) {
            switch (rr) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return dx;
              case "linkViaPopup":
              case "linkViaRedirect":
                return gx;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return Rx;
              default:
                Kr(this.auth, "internal-error")
            }
          }
          resolve(rr) {
            Ar(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(rr), this.unregisterAndCleanUp()
          }
          reject(rr) {
            Ar(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(rr), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const nx = new kr(2e3, 1e4);
        async function Sx(rr, Wr, or) {
          const mr = kW(rr);
          Qr(rr, Wr, ro);
          const xr = Vx(mr, or);
          return new Nx(mr, "signInViaPopup", Wr, xr).executeNotNull()
        }
        async function Ex(rr, Wr, or) {
          const xr = (0, mr.J)(rr);
          Qr(xr.auth, Wr, ro);
          const Vr = Vx(xr.auth, or);
          return new Nx(xr.auth, "reauthViaPopup", Wr, Vr, xr).executeNotNull()
        }
        async function Bx(rr, Wr, or) {
          const xr = (0, mr.J)(rr);
          Qr(xr.auth, Wr, ro);
          const Vr = Vx(xr.auth, or);
          return new Nx(xr.auth, "linkViaPopup", Wr, Vr, xr).executeNotNull()
        }
        class Nx extends Xx {
          constructor(rr, Wr, or, mr, xr) {
            super(rr, Wr, mr, xr), this.provider = or, this.authWindow = null, this.pollId = null, Nx.currentPopupAction && Nx.currentPopupAction.cancel(), Nx.currentPopupAction = this
          }
          async executeNotNull() {
            const rr = await this.execute();
            return ar(rr, this.auth, "internal-error"), rr
          }
          async onExecution() {
            Ar(1 === this.filter.length, "Popup operations only handle one event");
            const rr = am();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], rr), this.authWindow.associatedEvent = rr, this.resolver._originValidation(this.auth).catch((rr => {
              this.reject(rr)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (rr => {
              rr || this.reject(Lr(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var rr;
            return (null === (rr = this.authWindow) || void 0 === rr ? void 0 : rr.associatedEvent) || null
          }
          cancel() {
            this.reject(Lr(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, Nx.currentPopupAction = null
          }
          pollUserCancellation() {
            const rr = () => {
              var Wr, or;
              (null === (or = null === (Wr = this.authWindow) || void 0 === Wr ? void 0 : Wr.window) || void 0 === or ? void 0 : or.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(Lr(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(rr, nx.get())
            };
            rr()
          }
        }
        Nx.currentPopupAction = null;
        const Ux = "pendingRedirect",
          zx = new Map;
        class Dx extends Xx {
          constructor(rr, Wr) {
            super(rr, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], Wr, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let rr = zx.get(this.auth._key());
            if (!rr) {
              try {
                const Wr = await async function(rr, Wr) {
                  const or = lx(Wr),
                    mr = Lx(rr);
                  if (!await mr._isAvailable()) return !1;
                  const xr = "true" === await mr._get(or);
                  return await mr._remove(or), xr
                }(this.resolver, this.auth) ? await super.execute() : null;
                rr = () => Promise.resolve(Wr)
              } catch (Wr) {
                rr = () => Promise.reject(Wr)
              }
              zx.set(this.auth._key(), rr)
            }
            return this.bypassAuthState || zx.set(this.auth._key(), (() => Promise.resolve(null))), rr()
          }
          async onAuthEvent(rr) {
            if ("signInViaRedirect" === rr.type) return super.onAuthEvent(rr);
            if ("unknown" !== rr.type) {
              if (rr.eventId) {
                const Wr = await this.auth._redirectUserForId(rr.eventId);
                if (Wr) return this.user = Wr, super.onAuthEvent(rr);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function px(rr, Wr) {
          return Lx(rr)._set(lx(Wr), "true")
        }

        function Kx(rr, Wr) {
          zx.set(rr._key(), Wr)
        }

        function Lx(rr) {
          return VW(rr._redirectPersistence)
        }

        function lx(rr) {
          return RW(Ux, rr.config.apiKey, rr.name)
        }

        function Qx(rr, Wr, or) {
          return async function(rr, Wr, or) {
            const mr = kW(rr);
            Qr(rr, Wr, ro), await mr._initializationPromise;
            const xr = Vx(mr, or);
            return await px(xr, mr), xr._openRedirect(mr, Wr, "signInViaRedirect")
          }(rr, Wr, or)
        }

        function Fx(rr, Wr, or) {
          return async function(rr, Wr, or) {
            const xr = (0, mr.J)(rr);
            Qr(xr.auth, Wr, ro), await xr.auth._initializationPromise;
            const Vr = Vx(xr.auth, or);
            await px(Vr, xr.auth);
            const Zr = await fx(xr);
            return Vr._openRedirect(xr.auth, Wr, "reauthViaRedirect", Zr)
          }(rr, Wr, or)
        }

        function ax(rr, Wr, or) {
          return async function(rr, Wr, or) {
            const xr = (0, mr.J)(rr);
            Qr(xr.auth, Wr, ro), await xr.auth._initializationPromise;
            const Vr = Vx(xr.auth, or);
            await po(!1, xr, Wr.providerId), await px(Vr, xr.auth);
            const Zr = await fx(xr);
            return Vr._openRedirect(xr.auth, Wr, "linkViaRedirect", Zr)
          }(rr, Wr, or)
        }
        async function Cx(rr, Wr) {
          return await kW(rr)._initializationPromise, Ax(rr, Wr, !1)
        }
        async function Ax(rr, Wr) {
          let or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const mr = kW(rr),
            xr = Vx(mr, Wr),
            Vr = new Dx(mr, xr, or),
            Zr = await Vr.execute();
          return Zr && !or && (delete Zr.user._redirectEventId, await mr._persistUserIfCurrent(Zr.user), await mr._setRedirectUser(null, Wr)), Zr
        }
        async function fx(rr) {
          const Wr = am(`${rr.uid}:::`);
          return rr._redirectEventId = Wr, await rr.auth._setRedirectUser(rr), await rr.auth._persistUserIfCurrent(rr), Wr
        }
        class wx {
          constructor(rr) {
            this.auth = rr, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(rr) {
            this.consumers.add(rr), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, rr) && (this.sendToConsumer(this.queuedRedirectEvent, rr), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(rr) {
            this.consumers.delete(rr)
          }
          onEvent(rr) {
            if (this.hasEventBeenHandled(rr)) return !1;
            let Wr = !1;
            return this.consumers.forEach((or => {
              this.isEventForConsumer(rr, or) && (Wr = !0, this.sendToConsumer(rr, or), this.saveEventToCache(rr))
            })), this.hasHandledPotentialRedirect || ! function(rr) {
              switch (rr.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return kx(rr);
                default:
                  return !1
              }
            }(rr) || (this.hasHandledPotentialRedirect = !0, Wr || (this.queuedRedirectEvent = rr, Wr = !0)), Wr
          }
          sendToConsumer(rr, Wr) {
            var or;
            if (rr.error && !kx(rr)) {
              const mr = (null === (or = rr.error.code) || void 0 === or ? void 0 : or.split("auth/")[1]) || "internal-error";
              Wr.onError(Lr(this.auth, mr))
            } else Wr.onAuthEvent(rr)
          }
          isEventForConsumer(rr, Wr) {
            const or = null === Wr.eventId || !!rr.eventId && rr.eventId === Wr.eventId;
            return Wr.filter.includes(rr.type) && or
          }
          hasEventBeenHandled(rr) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(Ox(rr))
          }
          saveEventToCache(rr) {
            this.cachedEventUids.add(Ox(rr)), this.lastProcessedEventTime = Date.now()
          }
        }

        function Ox(rr) {
          return [rr.type, rr.eventId, rr.sessionId, rr.tenantId].filter((rr => rr)).join("-")
        }

        function kx(rr) {
          let {
            type: Wr,
            error: or
          } = rr;
          return "unknown" === Wr && "auth/no-auth-event" === (null === or || void 0 === or ? void 0 : or.code)
        }
        const hx = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          cx = /^https?/;
        async function bx(rr) {
          if (rr.config.emulator) return;
          const {
            authorizedDomains: Wr
          } = await async function(rr) {
            return er(rr, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(rr);
          for (const mr of Wr) try {
            if (Gx(mr)) return
          } catch (or) {}
          Kr(rr, "unauthorized-domain")
        }

        function Gx(rr) {
          const Wr = fr(),
            {
              protocol: or,
              hostname: mr
            } = new URL(Wr);
          if (rr.startsWith("chrome-extension://")) {
            const xr = new URL(rr);
            return "" === xr.hostname && "" === mr ? "chrome-extension:" === or && rr.replace("chrome-extension://", "") === Wr.replace("chrome-extension://", "") : "chrome-extension:" === or && xr.hostname === mr
          }
          if (!cx.test(or)) return !1;
          if (hx.test(rr)) return mr === rr;
          const xr = rr.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + xr + "|" + xr + ")$", "i").test(mr)
        }
        const tx = new kr(3e4, 6e4);

        function ex() {
          const rr = Am().___jsl;
          if (null === rr || void 0 === rr ? void 0 : rr.H)
            for (const Wr of Object.keys(rr.H))
              if (rr.H[Wr].r = rr.H[Wr].r || [], rr.H[Wr].L = rr.H[Wr].L || [], rr.H[Wr].r = [...rr.H[Wr].L], rr.CP)
                for (let or = 0; or < rr.CP.length; or++) rr.CP[or] = null
        }
        let Ix = null;

        function vx(rr) {
          return Ix = Ix || function(rr) {
            return new Promise(((Wr, or) => {
              var mr, xr, Vr;

              function Zr() {
                ex(), gapi.load("gapi.iframes", {
                  callback: () => {
                    Wr(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    ex(), or(Lr(rr, "network-request-failed"))
                  },
                  timeout: tx.get()
                })
              }
              if (null === (xr = null === (mr = Am().gapi) || void 0 === mr ? void 0 : mr.iframes) || void 0 === xr ? void 0 : xr.Iframe) Wr(gapi.iframes.getContext());
              else {
                if (!(null === (Vr = Am().gapi) || void 0 === Vr ? void 0 : Vr.load)) {
                  const Wr = CW("iframefcb");
                  return Am()[Wr] = () => {
                    gapi.load ? Zr() : or(Lr(rr, "network-request-failed"))
                  }, aW(`https://apis.google.com/js/api.js?onload=${Wr}`).catch((rr => or(rr)))
                }
                Zr()
              }
            })).catch((rr => {
              throw Ix = null, rr
            }))
          }(rr), Ix
        }
        const Mx = new kr(5e3, 15e3),
          Jx = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          qx = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function Hx(rr) {
          const Wr = rr.config;
          ar(Wr.authDomain, rr, "auth-domain-config-required");
          const or = Wr.emulator ? hr(Wr, "emulator/auth/iframe") : `https://${rr.config.authDomain}/__/auth/iframe`,
            Vr = {
              apiKey: Wr.apiKey,
              appName: rr.name,
              v: xr.g
            },
            Zr = qx.get(rr.config.apiHost);
          Zr && (Vr.eid = Zr);
          const dr = rr._getFrameworks();
          return dr.length && (Vr.fw = dr.join(",")), `${or}?${(0,mr.bb)(Vr).slice(1)}`
        }
        const ux = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class Tx {
          constructor(rr) {
            this.window = rr, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (rr) {}
          }
        }

        function Yx(rr, Wr, or) {
          let xr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            Vr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const Zr = Math.max((window.screen.availHeight - Vr) / 2, 0).toString(),
            dr = Math.max((window.screen.availWidth - xr) / 2, 0).toString();
          let Rr = "";
          const gr = Object.assign(Object.assign({}, ux), {
              width: xr.toString(),
              height: Vr.toString(),
              top: Zr,
              left: dr
            }),
            Xr = (0, mr.N)().toLowerCase();
          or && (Rr = EW(Xr) ? "_blank" : or), nW(Xr) && (Wr = Wr || "http://localhost", gr.scrollbars = "yes");
          const nr = Object.entries(gr).reduce(((rr, Wr) => {
            let [or, mr] = Wr;
            return `${rr}${or}=${mr},`
          }), "");
          if (function() {
              var rr;
              return DW(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, mr.N)()) && !!(null === (rr = window.navigator) || void 0 === rr ? void 0 : rr.standalone)
            }(Xr) && "_self" !== Rr) return function(rr, Wr) {
            const or = document.createElement("a");
            or.href = rr, or.target = Wr;
            const mr = document.createEvent("MouseEvent");
            mr.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), or.dispatchEvent(mr)
          }(Wr || "", Rr), new Tx(null);
          const Sr = window.open(Wr || "", Rr, nr);
          ar(Sr, rr, "popup-blocked");
          try {
            Sr.focus()
          } catch (Er) {}
          return new Tx(Sr)
        }
        const sx = "__/auth/handler",
          yx = "emulator/auth/handler",
          ix = encodeURIComponent("fac");
        async function Px(rr, Wr, or, Vr, Zr, dr) {
            ar(rr.config.authDomain, rr, "auth-domain-config-required"), ar(rr.config.apiKey, rr, "invalid-api-key");
            const Rr = {
              apiKey: rr.config.apiKey,
              appName: rr.name,
              authType: or,
              redirectUrl: Vr,
              v: xr.g,
              eventId: Zr
            };
            if (Wr instanceof ro) {
              Wr.setDefaultLanguage(rr.languageCode), Rr.providerId = Wr.providerId || "", (0, mr.S)(Wr.getCustomParameters()) || (Rr.customParameters = JSON.stringify(Wr.getCustomParameters()));
              for (const [rr, Wr] of Object.entries(dr || {})) Rr[rr] = Wr
            }
            if (Wr instanceof Wo) {
              const rr = Wr.getScopes().filter((rr => "" !== rr));
              rr.length > 0 && (Rr.scopes = rr.join(","))
            }
            rr.tenantId && (Rr.tid = rr.tenantId);
            const gr = Rr;
            for (const mr of Object.keys(gr)) void 0 === gr[mr] && delete gr[mr];
            const Xr = await rr._getAppCheckToken(),
              nr = Xr ? `#${ix}=${encodeURIComponent(Xr)}` : "";
            return `${function(rr){let{config:Wr}=rr;if(!Wr.emulator)return`
            https: //${Wr.authDomain}/${sx}`;return hr(Wr,yx)}(rr)}?${(0,mr.bb)(gr).slice(1)}${nr}`}const jx="webStorageSupport";const rV=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Qm,this._completeRedirectFn=Ax,this._overrideRedirectResult=Kx}async _openPopup(rr,Wr,or,mr){var xr;Ar(null===(xr=this.eventManagers[rr._key()])||void 0===xr?void 0:xr.manager,"_initialize() not called before _openPopup()");return Yx(rr,await Px(rr,Wr,or,fr(),mr),am())}async _openRedirect(rr,Wr,or,mr){await this._originValidation(rr);return function(rr){Am().location.href=rr}(await Px(rr,Wr,or,fr(),mr)),new Promise((()=>{}))}_initialize(rr){const Wr=rr._key();if(this.eventManagers[Wr]){const{manager:rr,promise:or}=this.eventManagers[Wr];return rr?Promise.resolve(rr):(Ar(or,"If manager is not set, promise should be"),or)}const or=this.initAndGetManager(rr);return this.eventManagers[Wr]={promise:or},or.catch((()=>{delete this.eventManagers[Wr]})),or}async initAndGetManager(rr){const Wr=await async function(rr){const Wr=await vx(rr),or=Am().gapi;return ar(or,rr,"internal-error"),Wr.open({where:document.body,url:Hx(rr),messageHandlersFilter:or.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Jx,dontclear:!0},(Wr=>new Promise((async(or,mr)=>{await Wr.restyle({setHideOnLeave:!1});const xr=Lr(rr,"network-request-failed"),Vr=Am().setTimeout((()=>{mr(xr)}),Mx.get());function Zr(){Am().clearTimeout(Vr),or(Wr)}Wr.ping(Zr).then(Zr,(()=>{mr(xr)}))}))))}(rr),or=new wx(rr);return Wr.register("authEvent",(Wr=>{ar(null===Wr||void 0===Wr?void 0:Wr.authEvent,rr,"invalid-auth-event");return{status:or.onEvent(Wr.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[rr._key()]={manager:or},this.iframes[rr._key()]=Wr,or}_isIframeWebStorageSupported(rr,Wr){this.iframes[rr._key()].send(jx,{type:jx},(or=>{var mr;const xr=null===(mr=null===or||void 0===or?void 0:or[0])||void 0===mr?void 0:mr[jx];void 0!==xr&&Wr(!!xr),Kr(rr,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(rr){const Wr=rr._key();return this.originValidationPromises[Wr]||(this.originValidationPromises[Wr]=bx(rr)),this.originValidationPromises[Wr]}get _shouldInitProactively(){return pW()||SW()||DW()}};class WV{constructor(rr){this.factorId=rr}_process(rr,Wr,or){switch(Wr.type){case"enroll":return this._finalizeEnroll(rr,Wr.credential,or);case"signin":return this._finalizeSignIn(rr,Wr.credential);default:return Cr("unexpected MultiFactorSessionType")}}}class oV extends WV{constructor(rr){super("phone"),this.credential=rr}static _fromCredential(rr){return new oV(rr)}_finalizeEnroll(rr,Wr,or){return function(rr,Wr){return er(rr,"POST","/v2/accounts/mfaEnrollment:finalize",tr(rr,Wr))}(rr,{idToken:Wr,displayName:or,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(rr,Wr){return function(rr,Wr){return er(rr,"POST","/v2/accounts/mfaSignIn:finalize",tr(rr,Wr))}(rr,{mfaPendingCredential:Wr,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class mV{constructor(){}static assertion(rr){return oV._fromCredential(rr)}}mV.FACTOR_ID="phone";class xV{static assertionForEnrollment(rr,Wr){return VV._fromSecret(rr,Wr)}static assertionForSignIn(rr,Wr){return VV._fromEnrollmentId(rr,Wr)}static async generateSecret(rr){const Wr=rr;ar("undefined"!==typeof Wr.auth,"internal-error");const or=await(mr=Wr.auth,xr={idToken:Wr.credential,totpEnrollmentInfo:{}},er(mr,"POST","/v2/accounts/mfaEnrollment:start",tr(mr,xr)));var mr,xr;return ZV._fromStartTotpMfaEnrollmentResponse(or,Wr.auth)}}xV.FACTOR_ID="totp";class VV extends WV{constructor(rr,Wr,or){super("totp"),this.otp=rr,this.enrollmentId=Wr,this.secret=or}static _fromSecret(rr,Wr){return new VV(Wr,void 0,rr)}static _fromEnrollmentId(rr,Wr){return new VV(Wr,rr)}async _finalizeEnroll(rr,Wr,or){return ar("undefined"!==typeof this.secret,rr,"argument-error"),function(rr,Wr){return er(rr,"POST","/v2/accounts/mfaEnrollment:finalize",tr(rr,Wr))}(rr,{idToken:Wr,displayName:or,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(rr,Wr){ar(void 0!==this.enrollmentId&&void 0!==this.otp,rr,"argument-error");const or={verificationCode:this.otp};return function(rr,Wr){return er(rr,"POST","/v2/accounts/mfaSignIn:finalize",tr(rr,Wr))}(rr,{mfaPendingCredential:Wr,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:or})}}class ZV{constructor(rr,Wr,or,mr,xr,Vr,Zr){this.sessionInfo=Vr,this.auth=Zr,this.secretKey=rr,this.hashingAlgorithm=Wr,this.codeLength=or,this.codeIntervalSeconds=mr,this.enrollmentCompletionDeadline=xr}static _fromStartTotpMfaEnrollmentResponse(rr,Wr){return new ZV(rr.totpSessionInfo.sharedSecretKey,rr.totpSessionInfo.hashingAlgorithm,rr.totpSessionInfo.verificationCodeLength,rr.totpSessionInfo.periodSec,new Date(rr.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),rr.totpSessionInfo.sessionInfo,Wr)}_makeTotpVerificationInfo(rr){return{sessionInfo:this.sessionInfo,verificationCode:rr}}generateQrCodeUrl(rr,Wr){var or;let mr=!1;return(dV(rr)||dV(Wr))&&(mr=!0),mr&&(dV(rr)&&(rr=(null===(or=this.auth.currentUser)||void 0===or?void 0:or.email)||"unknownuser"),dV(Wr)&&(Wr=this.auth.name)),`otpauth://totp/${Wr}:${rr}?secret=${this.secretKey}&issuer=${Wr}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function dV(rr){return"undefined"===typeof rr||0===(null===rr||void 0===rr?void 0:rr.length)}var RV="@firebase/auth",gV="0.23.2";class XV{constructor(rr){this.auth=rr,this.internalListeners=new Map}getUid(){var rr;return this.assertAuthConfigured(),(null===(rr=this.auth.currentUser)||void 0===rr?void 0:rr.uid)||null}async getToken(rr){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(rr)}}addAuthTokenListener(rr){if(this.assertAuthConfigured(),this.internalListeners.has(rr))return;const Wr=this.auth.onIdTokenChanged((Wr=>{rr((null===Wr||void 0===Wr?void 0:Wr.stsTokenManager.accessToken)||null)}));this.internalListeners.set(rr,Wr),this.updateProactiveRefresh()}removeAuthTokenListener(rr){this.assertAuthConfigured();const Wr=this.internalListeners.get(rr);Wr&&(this.internalListeners.delete(rr),Wr(),this.updateProactiveRefresh())}assertAuthConfigured(){ar(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const nV=(0,mr.G)("authIdTokenMaxAge")||300;let SV=null;const EV=rr=>async Wr=>{const or=Wr&&await Wr.getIdTokenResult(),mr=or&&((new Date).getTime()-Date.parse(or.issuedAtTime))/1e3;if(mr&&mr>nV)return;const xr=null===or||void 0===or?void 0:or.token;SV!==xr&&(SV=xr,await fetch(rr,{method:xr?"POST":"DELETE",headers:xr?{Authorization:`Bearer ${xr}`}:{}}))};function BV(){let rr=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,xr.I)();const Wr=(0,xr.y)(rr,"auth");if(Wr.isInitialized())return Wr.getImmediate();const or=cW(rr,{popupRedirectResolver:rV,persistence:[Im,Lm,Qm]}),Vr=(0,mr.G)("authTokenSyncURL");if(Vr){const rr=EV(Vr);Zm(or,rr,(()=>rr(or.currentUser))),Vm(or,(Wr=>rr(Wr)))}const Zr=(0,mr.D)("auth");return Zr&&bW(or,`http://${Zr}`),or}var NV;NV="Browser",(0,xr.z)(new dr.f("auth",((rr,Wr)=>{let{options:or}=Wr;const mr=rr.getProvider("app").getImmediate(),xr=rr.getProvider("heartbeat"),Vr=rr.getProvider("app-check-internal"),{apiKey:Zr,authDomain:dr}=mr.options;ar(Zr&&!Zr.includes(":"),"invalid-api-key",{appName:mr.name});const Rr={apiKey:Zr,authDomain:dr,clientPlatform:NV,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:KW(NV)},gr=new OW(mr,xr,Vr,Rr);return function(rr,Wr){const or=(null===Wr||void 0===Wr?void 0:Wr.persistence)||[],mr=(Array.isArray(or)?or:[or]).map(VW);(null===Wr||void 0===Wr?void 0:Wr.errorMap)&&rr._updateErrorMap(Wr.errorMap),rr._initializeWithPersistence(mr,null===Wr||void 0===Wr?void 0:Wr.popupRedirectResolver)}(gr,or),gr}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((rr,Wr,or)=>{rr.getProvider("auth-internal").initialize()}))),(0,xr.z)(new dr.f("auth-internal",(rr=>(rr=>new XV(rr))(kW(rr.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,xr.S)(RV,gV,function(rr){switch(rr){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(NV)),(0,xr.S)(RV,gV,"esm2017")}};Object.freeze(modules);for(const rr in modules)Object.freeze(modules[rr]);