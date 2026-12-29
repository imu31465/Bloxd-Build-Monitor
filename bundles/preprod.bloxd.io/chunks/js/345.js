/*! For license information please see gzjsf9.345.9c3040b2.chunk.js.LICENSE.txt */
export const id = 345;
export const ids = [345];
export const modules = {
    44612: (kk, ek, Ck) => {
        Ck.r(ek), Ck.d(ek, {
          ActionCodeOperation: () => uk,
          ActionCodeURL: () => Be,
          AuthCredential: () => De,
          AuthErrorCodes: () => xk,
          EmailAuthCredential: () => ve,
          EmailAuthProvider: () => kC,
          FacebookAuthProvider: () => SC,
          FactorId: () => Gk,
          GithubAuthProvider: () => TC,
          GoogleAuthProvider: () => oC,
          OAuthCredential: () => Oe,
          OAuthProvider: () => XC,
          OperationType: () => dk,
          PhoneAuthCredential: () => Ne,
          PhoneAuthProvider: () => CS,
          PhoneMultiFactorGenerator: () => eo,
          ProviderId: () => Vk,
          RecaptchaVerifier: () => OX,
          SAMLAuthProvider: () => iC,
          SignInMethod: () => Yk,
          TotpMultiFactorGenerator: () => Co,
          TotpSecret: () => So,
          TwitterAuthProvider: () => GC,
          applyActionCode: () => rC,
          beforeAuthStateChanged: () => oX,
          browserLocalPersistence: () => AX,
          browserPopupRedirectResolver: () => BS,
          browserSessionPersistence: () => UX,
          checkActionCode: () => MC,
          confirmPasswordReset: () => bC,
          connectAuthEmulator: () => Le,
          createUserWithEmailAndPassword: () => LC,
          debugErrorMap: () => Qk,
          deleteUser: () => VX,
          fetchSignInMethodsForEmail: () => sC,
          getAdditionalUserInfo: () => eX,
          getAuth: () => uo,
          getIdToken: () => vk,
          getIdTokenResult: () => mk,
          getMultiFactorResolver: () => uX,
          getRedirectResult: () => lS,
          inMemoryPersistence: () => ie,
          indexedDBLocalPersistence: () => hX,
          initializeAuth: () => je,
          initializeRecaptchaConfig: () => XX,
          isSignInWithEmailLink: () => DC,
          linkWithCredential: () => RC,
          linkWithPhoneNumber: () => BX,
          linkWithPopup: () => dS,
          linkWithRedirect: () => RS,
          multiFactor: () => JX,
          onAuthStateChanged: () => TX,
          onIdTokenChanged: () => SX,
          parseActionCodeURL: () => Fe,
          prodErrorMap: () => Jk,
          reauthenticateWithCredential: () => lC,
          reauthenticateWithPhoneNumber: () => FX,
          reauthenticateWithPopup: () => YS,
          reauthenticateWithRedirect: () => US,
          reload: () => ee,
          sendEmailVerification: () => IC,
          sendPasswordResetEmail: () => qC,
          sendSignInLinkToEmail: () => hC,
          setPersistence: () => CX,
          signInAnonymously: () => uC,
          signInWithCredential: () => UC,
          signInWithCustomToken: () => pC,
          signInWithEmailAndPassword: () => zC,
          signInWithEmailLink: () => EC,
          signInWithPhoneNumber: () => NX,
          signInWithPopup: () => VS,
          signInWithRedirect: () => yS,
          signOut: () => GX,
          unlink: () => PC,
          updateCurrentUser: () => iX,
          updateEmail: () => HC,
          updatePassword: () => vC,
          updatePhoneNumber: () => eS,
          updateProfile: () => WC,
          useDeviceLanguage: () => wX,
          verifyBeforeUpdateEmail: () => tC,
          verifyPasswordResetCode: () => jC
        });
        var Xk = Ck(44588),
          Sk = Ck(44582);

        function Tk(kk, ek) {
          var Ck = {};
          for (var Xk in kk) Object.prototype.hasOwnProperty.call(kk, Xk) && ek.indexOf(Xk) < 0 && (Ck[Xk] = kk[Xk]);
          if (null != kk && "function" === typeof Object.getOwnPropertySymbols) {
            var Sk = 0;
            for (Xk = Object.getOwnPropertySymbols(kk); Sk < Xk.length; Sk++) ek.indexOf(Xk[Sk]) < 0 && Object.prototype.propertyIsEnumerable.call(kk, Xk[Sk]) && (Ck[Xk[Sk]] = kk[Xk[Sk]])
          }
          return Ck
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var wk = Ck(44596),
          ik = Ck(44586);
        const Gk = {
            PHONE: "phone",
            TOTP: "totp"
          },
          Vk = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          Yk = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          dk = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          uk = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function Kk() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const Qk = function() {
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
          Jk = Kk,
          Pk = new Xk.e("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          xk = {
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
          ck = new wk.c("@firebase/auth");

        function Ak(kk) {
          if (ck.logLevel <= wk.b.ERROR) {
            for (var ek = arguments.length, Ck = new Array(ek > 1 ? ek - 1 : 0), Xk = 1; Xk < ek; Xk++) Ck[Xk - 1] = arguments[Xk];
            ck.error(`Auth (${Sk.h}): ${kk}`, ...Ck)
          }
        }

        function yk(kk) {
          for (var ek = arguments.length, Ck = new Array(ek > 1 ? ek - 1 : 0), Xk = 1; Xk < ek; Xk++) Ck[Xk - 1] = arguments[Xk];
          throw pk(kk, ...Ck)
        }

        function Uk(kk) {
          for (var ek = arguments.length, Ck = new Array(ek > 1 ? ek - 1 : 0), Xk = 1; Xk < ek; Xk++) Ck[Xk - 1] = arguments[Xk];
          return pk(kk, ...Ck)
        }

        function Rk(kk, ek, Ck) {
          const Sk = Object.assign(Object.assign({}, Jk()), {
            [ek]: Ck
          });
          return new Xk.e("auth", "Firebase", Sk).create(ek, {
            appName: kk.name
          })
        }

        function lk(kk, ek, Ck) {
          if (!(ek instanceof Ck)) throw Ck.name !== ek.constructor.name && yk(kk, "argument-error"), Rk(kk, "argument-error", `Type of ${ek.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function pk(kk) {
          for (var ek = arguments.length, Ck = new Array(ek > 1 ? ek - 1 : 0), Xk = 1; Xk < ek; Xk++) Ck[Xk - 1] = arguments[Xk];
          if ("string" !== typeof kk) {
            const ek = Ck[0],
              Xk = [...Ck.slice(1)];
            return Xk[0] && (Xk[0].appName = kk.name), kk._errorFactory.create(ek, ...Xk)
          }
          return Pk.create(kk, ...Ck)
        }

        function nk(kk, ek) {
          if (!kk) {
            for (var Ck = arguments.length, Xk = new Array(Ck > 2 ? Ck - 2 : 0), Sk = 2; Sk < Ck; Sk++) Xk[Sk - 2] = arguments[Sk];
            throw pk(ek, ...Xk)
          }
        }

        function fk(kk) {
          const ek = "INTERNAL ASSERTION FAILED: " + kk;
          throw Ak(ek), new Error(ek)
        }

        function Zk(kk, ek) {
          kk || fk(ek)
        }

        function ak() {
          var kk;
          return "undefined" !== typeof self && (null === (kk = self.location) || void 0 === kk ? void 0 : kk.href) || ""
        }

        function qk() {
          return "http:" === bk() || "https:" === bk()
        }

        function bk() {
          var kk;
          return "undefined" !== typeof self && (null === (kk = self.location) || void 0 === kk ? void 0 : kk.protocol) || null
        }
        class rk {
          constructor(kk, ek) {
            this.shortDelay = kk, this.longDelay = ek, Zk(ek > kk, "Short delay should be less than long delay!"), this.isMobile = (0, Xk.P)() || (0, Xk.T)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (qk() || (0, Xk.J)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function Mk(kk, ek) {
          Zk(kk.emulator, "Emulator should always be set here");
          const {
            url: Ck
          } = kk.emulator;
          return ek ? `${Ck}${ek.startsWith("/")?ek.slice(1):ek}` : Ck
        }
        class jk {
          static initialize(kk, ek, Ck) {
            this.fetchImpl = kk, ek && (this.headersImpl = ek), Ck && (this.responseImpl = Ck)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void fk("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void fk("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void fk("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const Lk = {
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
          zk = new rk(3e4, 6e4);

        function hk(kk, ek) {
          return kk.tenantId && !ek.tenantId ? Object.assign(Object.assign({}, ek), {
            tenantId: kk.tenantId
          }) : ek
        }
        async function Dk(kk, ek, Ck, Sk) {
          return Ek(kk, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let Tk = {},
              wk = {};
            Sk && ("GET" === ek ? wk = Sk : Tk = {
              body: JSON.stringify(Sk)
            });
            const ik = (0, Xk.X)(Object.assign({
                key: kk.config.apiKey
              }, wk)).slice(1),
              Gk = await kk._getAdditionalHeaders();
            return Gk["Content-Type"] = "application/json", kk.languageCode && (Gk["X-Firebase-Locale"] = kk.languageCode), jk.fetch()(Ik(kk, kk.config.apiHost, Ck, ik), Object.assign({
              method: ek,
              headers: Gk,
              referrerPolicy: "no-referrer"
            }, Tk))
          }))
        }
        async function Ek(kk, ek, Ck) {
          kk._canInitEmulator = !1;
          const Sk = Object.assign(Object.assign({}, Lk), ek);
          try {
            const ek = new tk(kk),
              Xk = await Promise.race([Ck(), ek.promise]);
            ek.clearNetworkTimeout();
            const Tk = await Xk.json();
            if ("needConfirmation" in Tk) throw Wk(kk, "account-exists-with-different-credential", Tk);
            if (Xk.ok && !("errorMessage" in Tk)) return Tk;
            {
              const ek = Xk.ok ? Tk.errorMessage : Tk.error.message,
                [Ck, wk] = ek.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === Ck) throw Wk(kk, "credential-already-in-use", Tk);
              if ("EMAIL_EXISTS" === Ck) throw Wk(kk, "email-already-in-use", Tk);
              if ("USER_DISABLED" === Ck) throw Wk(kk, "user-disabled", Tk);
              const ik = Sk[Ck] || Ck.toLowerCase().replace(/[_\s]+/g, "-");
              if (wk) throw Rk(kk, ik, wk);
              yk(kk, ik)
            }
          } catch (Tk) {
            if (Tk instanceof Xk.h) throw Tk;
            yk(kk, "network-request-failed", {
              message: String(Tk)
            })
          }
        }
        async function sk(kk, ek, Ck, Xk) {
          let Sk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const Tk = await Dk(kk, ek, Ck, Xk, Sk);
          return "mfaPendingCredential" in Tk && yk(kk, "multi-factor-auth-required", {
            _serverResponse: Tk
          }), Tk
        }

        function Ik(kk, ek, Ck, Xk) {
          const Sk = `${ek}${Ck}?${Xk}`;
          return kk.config.emulator ? Mk(kk.config, Sk) : `${kk.config.apiScheme}://${Sk}`
        }
        class tk {
          constructor(kk) {
            this.auth = kk, this.timer = null, this.promise = new Promise(((kk, ek) => {
              this.timer = setTimeout((() => ek(Uk(this.auth, "network-request-failed"))), zk.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function Wk(kk, ek, Ck) {
          const Xk = {
            appName: kk.name
          };
          Ck.email && (Xk.email = Ck.email), Ck.phoneNumber && (Xk.phoneNumber = Ck.phoneNumber);
          const Sk = Uk(kk, ek, Xk);
          return Sk.customData._tokenResponse = Ck, Sk
        }

        function Hk(kk) {
          if (kk) try {
            const ek = new Date(Number(kk));
            if (!isNaN(ek.getTime())) return ek.toUTCString()
          } catch (ek) {}
        }

        function vk(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, Xk.E)(kk).getIdToken(ek)
        }
        async function mk(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const Ck = (0, Xk.E)(kk),
            Sk = await Ck.getIdToken(ek),
            Tk = gk(Sk);
          nk(Tk && Tk.exp && Tk.auth_time && Tk.iat, Ck.auth, "internal-error");
          const wk = "object" === typeof Tk.firebase ? Tk.firebase : void 0,
            ik = null === wk || void 0 === wk ? void 0 : wk.sign_in_provider;
          return {
            claims: Tk,
            token: Sk,
            authTime: Hk(Ok(Tk.auth_time)),
            issuedAtTime: Hk(Ok(Tk.iat)),
            expirationTime: Hk(Ok(Tk.exp)),
            signInProvider: ik || null,
            signInSecondFactor: (null === wk || void 0 === wk ? void 0 : wk.sign_in_second_factor) || null
          }
        }

        function Ok(kk) {
          return 1e3 * Number(kk)
        }

        function gk(kk) {
          const [ek, Ck, Sk] = kk.split(".");
          if (void 0 === ek || void 0 === Ck || void 0 === Sk) return Ak("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const kk = (0, Xk.k)(Ck);
            return kk ? JSON.parse(kk) : (Ak("Failed to decode base64 JWT payload"), null)
          } catch (Tk) {
            return Ak("Caught error parsing JWT payload as JSON", null === Tk || void 0 === Tk ? void 0 : Tk.toString()), null
          }
        }
        async function Nk(kk, ek) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return ek;
          try {
            return await ek
          } catch (Ck) {
            throw Ck instanceof Xk.h && function(kk) {
              let {
                code: ek
              } = kk;
              return "auth/user-disabled" === ek || "auth/user-token-expired" === ek
            }(Ck) && kk.auth.currentUser === kk && await kk.auth.signOut(), Ck
          }
        }
        class Bk {
          constructor(kk) {
            this.user = kk, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(kk) {
            var ek;
            if (kk) {
              const kk = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), kk
            } {
              this.errorBackoff = 3e4;
              const kk = (null !== (ek = this.user.stsTokenManager.expirationTime) && void 0 !== ek ? ek : 0) - Date.now() - 3e5;
              return Math.max(0, kk)
            }
          }
          schedule() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const ek = this.getInterval(kk);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), ek)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (kk) {
              return void("auth/network-request-failed" === (null === kk || void 0 === kk ? void 0 : kk.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class Fk {
          constructor(kk, ek) {
            this.createdAt = kk, this.lastLoginAt = ek, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = Hk(this.lastLoginAt), this.creationTime = Hk(this.createdAt)
          }
          _copy(kk) {
            this.createdAt = kk.createdAt, this.lastLoginAt = kk.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function ke(kk) {
          var ek;
          const Ck = kk.auth,
            Xk = await kk.getIdToken(),
            Sk = await Nk(kk, async function(kk, ek) {
              return Dk(kk, "POST", "/v1/accounts:lookup", ek)
            }(Ck, {
              idToken: Xk
            }));
          nk(null === Sk || void 0 === Sk ? void 0 : Sk.users.length, Ck, "internal-error");
          const wk = Sk.users[0];
          kk._notifyReloadListener(wk);
          const ik = (null === (ek = wk.providerUserInfo) || void 0 === ek ? void 0 : ek.length) ? wk.providerUserInfo.map((kk => {
            var {
              providerId: ek
            } = kk, Ck = Tk(kk, ["providerId"]);
            return {
              providerId: ek,
              uid: Ck.rawId || "",
              displayName: Ck.displayName || null,
              email: Ck.email || null,
              phoneNumber: Ck.phoneNumber || null,
              photoURL: Ck.photoUrl || null
            }
          })) : [];
          const Gk = (Vk = kk.providerData, Yk = ik, [...Vk.filter((kk => !Yk.some((ek => ek.providerId === kk.providerId)))), ...Yk]);
          var Vk, Yk;
          const dk = kk.isAnonymous,
            uk = !(kk.email && wk.passwordHash) && !(null === Gk || void 0 === Gk ? void 0 : Gk.length),
            Kk = !!dk && uk,
            Qk = {
              uid: wk.localId,
              displayName: wk.displayName || null,
              photoURL: wk.photoUrl || null,
              email: wk.email || null,
              emailVerified: wk.emailVerified || !1,
              phoneNumber: wk.phoneNumber || null,
              tenantId: wk.tenantId || null,
              providerData: Gk,
              metadata: new Fk(wk.createdAt, wk.lastLoginAt),
              isAnonymous: Kk
            };
          Object.assign(kk, Qk)
        }
        async function ee(kk) {
          const ek = (0, Xk.E)(kk);
          await ke(ek), await ek.auth._persistUserIfCurrent(ek), ek.auth._notifyListenersIfCurrent(ek)
        }
        class Ce {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(kk) {
            nk(kk.idToken, "internal-error"), nk("undefined" !== typeof kk.idToken, "internal-error"), nk("undefined" !== typeof kk.refreshToken, "internal-error");
            const ek = "expiresIn" in kk && "undefined" !== typeof kk.expiresIn ? Number(kk.expiresIn) : function(kk) {
              const ek = gk(kk);
              return nk(ek, "internal-error"), nk("undefined" !== typeof ek.exp, "internal-error"), nk("undefined" !== typeof ek.iat, "internal-error"), Number(ek.exp) - Number(ek.iat)
            }(kk.idToken);
            this.updateTokensAndExpiration(kk.idToken, kk.refreshToken, ek)
          }
          async getToken(kk) {
            let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return nk(!this.accessToken || this.refreshToken, kk, "user-token-expired"), ek || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(kk, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(kk, ek) {
            const {
              accessToken: Ck,
              refreshToken: Sk,
              expiresIn: Tk
            } = await async function(kk, ek) {
              const Ck = await Ek(kk, {}, (async () => {
                const Ck = (0, Xk.X)({
                    grant_type: "refresh_token",
                    refresh_token: ek
                  }).slice(1),
                  {
                    tokenApiHost: Sk,
                    apiKey: Tk
                  } = kk.config,
                  wk = Ik(kk, Sk, "/v1/token", `key=${Tk}`),
                  ik = await kk._getAdditionalHeaders();
                return ik["Content-Type"] = "application/x-www-form-urlencoded", jk.fetch()(wk, {
                  method: "POST",
                  headers: ik,
                  body: Ck
                })
              }));
              return {
                accessToken: Ck.access_token,
                expiresIn: Ck.expires_in,
                refreshToken: Ck.refresh_token
              }
            }(kk, ek);
            this.updateTokensAndExpiration(Ck, Sk, Number(Tk))
          }
          updateTokensAndExpiration(kk, ek, Ck) {
            this.refreshToken = ek || null, this.accessToken = kk || null, this.expirationTime = Date.now() + 1e3 * Ck
          }
          static fromJSON(kk, ek) {
            const {
              refreshToken: Ck,
              accessToken: Xk,
              expirationTime: Sk
            } = ek, Tk = new Ce;
            return Ck && (nk("string" === typeof Ck, "internal-error", {
              appName: kk
            }), Tk.refreshToken = Ck), Xk && (nk("string" === typeof Xk, "internal-error", {
              appName: kk
            }), Tk.accessToken = Xk), Sk && (nk("number" === typeof Sk, "internal-error", {
              appName: kk
            }), Tk.expirationTime = Sk), Tk
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(kk) {
            this.accessToken = kk.accessToken, this.refreshToken = kk.refreshToken, this.expirationTime = kk.expirationTime
          }
          _clone() {
            return Object.assign(new Ce, this.toJSON())
          }
          _performRefresh() {
            return fk("not implemented")
          }
        }

        function Xe(kk, ek) {
          nk("string" === typeof kk || "undefined" === typeof kk, "internal-error", {
            appName: ek
          })
        }
        class Se {
          constructor(kk) {
            var {
              uid: ek,
              auth: Ck,
              stsTokenManager: Xk
            } = kk, Sk = Tk(kk, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new Bk(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = ek, this.auth = Ck, this.stsTokenManager = Xk, this.accessToken = Xk.accessToken, this.displayName = Sk.displayName || null, this.email = Sk.email || null, this.emailVerified = Sk.emailVerified || !1, this.phoneNumber = Sk.phoneNumber || null, this.photoURL = Sk.photoURL || null, this.isAnonymous = Sk.isAnonymous || !1, this.tenantId = Sk.tenantId || null, this.providerData = Sk.providerData ? [...Sk.providerData] : [], this.metadata = new Fk(Sk.createdAt || void 0, Sk.lastLoginAt || void 0)
          }
          async getIdToken(kk) {
            const ek = await Nk(this, this.stsTokenManager.getToken(this.auth, kk));
            return nk(ek, this.auth, "internal-error"), this.accessToken !== ek && (this.accessToken = ek, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), ek
          }
          getIdTokenResult(kk) {
            return mk(this, kk)
          }
          reload() {
            return ee(this)
          }
          _assign(kk) {
            this !== kk && (nk(this.uid === kk.uid, this.auth, "internal-error"), this.displayName = kk.displayName, this.photoURL = kk.photoURL, this.email = kk.email, this.emailVerified = kk.emailVerified, this.phoneNumber = kk.phoneNumber, this.isAnonymous = kk.isAnonymous, this.tenantId = kk.tenantId, this.providerData = kk.providerData.map((kk => Object.assign({}, kk))), this.metadata._copy(kk.metadata), this.stsTokenManager._assign(kk.stsTokenManager))
          }
          _clone(kk) {
            const ek = new Se(Object.assign(Object.assign({}, this), {
              auth: kk,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return ek.metadata._copy(this.metadata), ek
          }
          _onReload(kk) {
            nk(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = kk, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(kk) {
            this.reloadListener ? this.reloadListener(kk) : this.reloadUserInfo = kk
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(kk) {
            let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              Ck = !1;
            kk.idToken && kk.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(kk), Ck = !0), ek && await ke(this), await this.auth._persistUserIfCurrent(this), Ck && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const kk = await this.getIdToken();
            return await Nk(this, async function(kk, ek) {
              return Dk(kk, "POST", "/v1/accounts:delete", ek)
            }(this.auth, {
              idToken: kk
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
              providerData: this.providerData.map((kk => Object.assign({}, kk))),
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
          static _fromJSON(kk, ek) {
            var Ck, Xk, Sk, Tk, wk, ik, Gk, Vk;
            const Yk = null !== (Ck = ek.displayName) && void 0 !== Ck ? Ck : void 0,
              dk = null !== (Xk = ek.email) && void 0 !== Xk ? Xk : void 0,
              uk = null !== (Sk = ek.phoneNumber) && void 0 !== Sk ? Sk : void 0,
              Kk = null !== (Tk = ek.photoURL) && void 0 !== Tk ? Tk : void 0,
              Qk = null !== (wk = ek.tenantId) && void 0 !== wk ? wk : void 0,
              Jk = null !== (ik = ek._redirectEventId) && void 0 !== ik ? ik : void 0,
              Pk = null !== (Gk = ek.createdAt) && void 0 !== Gk ? Gk : void 0,
              xk = null !== (Vk = ek.lastLoginAt) && void 0 !== Vk ? Vk : void 0,
              {
                uid: ck,
                emailVerified: Ak,
                isAnonymous: yk,
                providerData: Uk,
                stsTokenManager: Rk
              } = ek;
            nk(ck && Rk, kk, "internal-error");
            const lk = Ce.fromJSON(this.name, Rk);
            nk("string" === typeof ck, kk, "internal-error"), Xe(Yk, kk.name), Xe(dk, kk.name), nk("boolean" === typeof Ak, kk, "internal-error"), nk("boolean" === typeof yk, kk, "internal-error"), Xe(uk, kk.name), Xe(Kk, kk.name), Xe(Qk, kk.name), Xe(Jk, kk.name), Xe(Pk, kk.name), Xe(xk, kk.name);
            const pk = new Se({
              uid: ck,
              auth: kk,
              email: dk,
              emailVerified: Ak,
              displayName: Yk,
              isAnonymous: yk,
              photoURL: Kk,
              phoneNumber: uk,
              tenantId: Qk,
              stsTokenManager: lk,
              createdAt: Pk,
              lastLoginAt: xk
            });
            return Uk && Array.isArray(Uk) && (pk.providerData = Uk.map((kk => Object.assign({}, kk)))), Jk && (pk._redirectEventId = Jk), pk
          }
          static async _fromIdTokenResponse(kk, ek) {
            let Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const Xk = new Ce;
            Xk.updateFromServerResponse(ek);
            const Sk = new Se({
              uid: ek.localId,
              auth: kk,
              stsTokenManager: Xk,
              isAnonymous: Ck
            });
            return await ke(Sk), Sk
          }
        }
        const oe = new Map;

        function Te(kk) {
          Zk(kk instanceof Function, "Expected a class definition");
          let ek = oe.get(kk);
          return ek ? (Zk(ek instanceof kk, "Instance stored in cache mismatched with class"), ek) : (ek = new kk, oe.set(kk, ek), ek)
        }
        class we {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(kk, ek) {
            this.storage[kk] = ek
          }
          async _get(kk) {
            const ek = this.storage[kk];
            return void 0 === ek ? null : ek
          }
          async _remove(kk) {
            delete this.storage[kk]
          }
          _addListener(kk, ek) {}
          _removeListener(kk, ek) {}
        }
        we.type = "NONE";
        const ie = we;

        function Ge(kk, ek, Ck) {
          return `firebase:${kk}:${ek}:${Ck}`
        }
        class Ve {
          constructor(kk, ek, Ck) {
            this.persistence = kk, this.auth = ek, this.userKey = Ck;
            const {
              config: Xk,
              name: Sk
            } = this.auth;
            this.fullUserKey = Ge(this.userKey, Xk.apiKey, Sk), this.fullPersistenceKey = Ge("persistence", Xk.apiKey, Sk), this.boundEventHandler = ek._onStorageEvent.bind(ek), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(kk) {
            return this.persistence._set(this.fullUserKey, kk.toJSON())
          }
          async getCurrentUser() {
            const kk = await this.persistence._get(this.fullUserKey);
            return kk ? Se._fromJSON(this.auth, kk) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(kk) {
            if (this.persistence === kk) return;
            const ek = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = kk, ek ? this.setCurrentUser(ek) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(kk, ek) {
            let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!ek.length) return new Ve(Te(ie), kk, Ck);
            const Xk = (await Promise.all(ek.map((async kk => {
              if (await kk._isAvailable()) return kk
            })))).filter((kk => kk));
            let Sk = Xk[0] || Te(ie);
            const Tk = Ge(Ck, kk.config.apiKey, kk.name);
            let wk = null;
            for (const Vk of ek) try {
              const ek = await Vk._get(Tk);
              if (ek) {
                const Ck = Se._fromJSON(kk, ek);
                Vk !== Sk && (wk = Ck), Sk = Vk;
                break
              }
            } catch (Gk) {}
            const ik = Xk.filter((kk => kk._shouldAllowMigration));
            return Sk._shouldAllowMigration && ik.length ? (Sk = ik[0], wk && await Sk._set(Tk, wk.toJSON()), await Promise.all(ek.map((async kk => {
              if (kk !== Sk) try {
                await kk._remove(Tk)
              } catch (Gk) {}
            }))), new Ve(Sk, kk, Ck)) : new Ve(Sk, kk, Ck)
          }
        }

        function Ye(kk) {
          const ek = kk.toLowerCase();
          if (ek.includes("opera/") || ek.includes("opr/") || ek.includes("opios/")) return "Opera";
          if (Qe(ek)) return "IEMobile";
          if (ek.includes("msie") || ek.includes("trident/")) return "IE";
          if (ek.includes("edge/")) return "Edge";
          if (de(ek)) return "Firefox";
          if (ek.includes("silk/")) return "Silk";
          if (Pe(ek)) return "Blackberry";
          if (xe(ek)) return "Webos";
          if (ue(ek)) return "Safari";
          if ((ek.includes("chrome/") || Ke(ek)) && !ek.includes("edge/")) return "Chrome";
          if (Je(ek)) return "Android";
          {
            const ek = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              Ck = kk.match(ek);
            if (2 === (null === Ck || void 0 === Ck ? void 0 : Ck.length)) return Ck[1]
          }
          return "Other"
        }

        function de() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Xk.H)();
          return /firefox\//i.test(kk)
        }

        function ue() {
          const kk = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Xk.H)()).toLowerCase();
          return kk.includes("safari/") && !kk.includes("chrome/") && !kk.includes("crios/") && !kk.includes("android")
        }

        function Ke() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Xk.H)();
          return /crios\//i.test(kk)
        }

        function Qe() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Xk.H)();
          return /iemobile/i.test(kk)
        }

        function Je() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Xk.H)();
          return /android/i.test(kk)
        }

        function Pe() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Xk.H)();
          return /blackberry/i.test(kk)
        }

        function xe() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Xk.H)();
          return /webos/i.test(kk)
        }

        function ce() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Xk.H)();
          return /iphone|ipad|ipod/i.test(kk) || /macintosh/i.test(kk) && /mobile/i.test(kk)
        }

        function Ae() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Xk.H)();
          return ce(kk) || Je(kk) || xe(kk) || Pe(kk) || /windows phone/i.test(kk) || Qe(kk)
        }

        function ye(kk) {
          let ek, Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (kk) {
            case "Browser":
              ek = Ye((0, Xk.H)());
              break;
            case "Worker":
              ek = `${Ye((0,Xk.H)())}-${kk}`;
              break;
            default:
              ek = kk
          }
          const Tk = Ck.length ? Ck.join(",") : "FirebaseCore-web";
          return `${ek}/JsCore/${Sk.h}/${Tk}`
        }
        async function Ue(kk, ek) {
          return Dk(kk, "GET", "/v2/recaptchaConfig", hk(kk, ek))
        }

        function Re(kk) {
          return void 0 !== kk && void 0 !== kk.getResponse
        }

        function le(kk) {
          return void 0 !== kk && void 0 !== kk.enterprise
        }
        class pe {
          constructor(kk) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === kk.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = kk.recaptchaKey.split("/")[3], this.emailPasswordEnabled = kk.recaptchaEnforcementState.some((kk => "EMAIL_PASSWORD_PROVIDER" === kk.provider && "OFF" !== kk.enforcementState))
          }
        }

        function ne(kk) {
          return new Promise(((ek, Ck) => {
            const Xk = document.createElement("script");
            Xk.setAttribute("src", kk), Xk.onload = ek, Xk.onerror = kk => {
                const ek = Uk("internal-error");
                ek.customData = kk, Ck(ek)
              }, Xk.type = "text/javascript", Xk.charset = "UTF-8",
              function() {
                var kk, ek;
                return null !== (ek = null === (kk = document.getElementsByTagName("head")) || void 0 === kk ? void 0 : kk[0]) && void 0 !== ek ? ek : document
              }().appendChild(Xk)
          }))
        }

        function fe(kk) {
          return `__${kk}${Math.floor(1e6*Math.random())}`
        }
        class Ze {
          constructor(kk) {
            this.type = "recaptcha-enterprise", this.auth = re(kk)
          }
          async verify() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function Ck(ek, Ck, Xk) {
              const Sk = window.grecaptcha;
              le(Sk) ? Sk.enterprise.ready((() => {
                Sk.enterprise.execute(ek, {
                  action: kk
                }).then((kk => {
                  Ck(kk)
                })).catch((() => {
                  Ck("NO_RECAPTCHA")
                }))
              })) : Xk(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((kk, Xk) => {
              (async function(kk) {
                if (!ek) {
                  if (null == kk.tenantId && null != kk._agentRecaptchaConfig) return kk._agentRecaptchaConfig.siteKey;
                  if (null != kk.tenantId && void 0 !== kk._tenantRecaptchaConfigs[kk.tenantId]) return kk._tenantRecaptchaConfigs[kk.tenantId].siteKey
                }
                return new Promise((async (ek, Ck) => {
                  Ue(kk, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((Xk => {
                    if (void 0 !== Xk.recaptchaKey) {
                      const Ck = new pe(Xk);
                      return null == kk.tenantId ? kk._agentRecaptchaConfig = Ck : kk._tenantRecaptchaConfigs[kk.tenantId] = Ck, ek(Ck.siteKey)
                    }
                    Ck(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((kk => {
                    Ck(kk)
                  }))
                }))
              })(this.auth).then((Sk => {
                if (!ek && le(window.grecaptcha)) Ck(Sk, kk, Xk);
                else {
                  if ("undefined" === typeof window) return void Xk(new Error("RecaptchaVerifier is only supported in browser"));
                  ne("https://www.google.com/recaptcha/enterprise.js?render=" + Sk).then((() => {
                    Ck(Sk, kk, Xk)
                  })).catch((kk => {
                    Xk(kk)
                  }))
                }
              })).catch((kk => {
                Xk(kk)
              }))
            }))
          }
        }
        async function ae(kk, ek, Ck) {
          let Xk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const Sk = new Ze(kk);
          let Tk;
          try {
            Tk = await Sk.verify(Ck)
          } catch (ik) {
            Tk = await Sk.verify(Ck, !0)
          }
          const wk = Object.assign({}, ek);
          return Xk ? Object.assign(wk, {
            captchaResp: Tk
          }) : Object.assign(wk, {
            captchaResponse: Tk
          }), Object.assign(wk, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(wk, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), wk
        }
        class qe {
          constructor(kk) {
            this.auth = kk, this.queue = []
          }
          pushCallback(kk, ek) {
            const Ck = ek => new Promise(((Ck, Xk) => {
              try {
                Ck(kk(ek))
              } catch (Sk) {
                Xk(Sk)
              }
            }));
            Ck.onAbort = ek, this.queue.push(Ck);
            const Xk = this.queue.length - 1;
            return () => {
              this.queue[Xk] = () => Promise.resolve()
            }
          }
          async runMiddleware(kk) {
            if (this.auth.currentUser === kk) return;
            const ek = [];
            try {
              for (const Ck of this.queue) await Ck(kk), Ck.onAbort && ek.push(Ck.onAbort)
            } catch (Ck) {
              ek.reverse();
              for (const kk of ek) try {
                kk()
              } catch (Xk) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === Ck || void 0 === Ck ? void 0 : Ck.message
              })
            }
          }
        }
        class be {
          constructor(kk, ek, Ck, Xk) {
            this.app = kk, this.heartbeatServiceProvider = ek, this.appCheckServiceProvider = Ck, this.config = Xk, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new Me(this), this.idTokenSubscription = new Me(this), this.beforeStateQueue = new qe(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = Pk, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = kk.name, this.clientVersion = Xk.sdkClientVersion
          }
          _initializeWithPersistence(kk, ek) {
            return ek && (this._popupRedirectResolver = Te(ek)), this._initializationPromise = this.queue((async () => {
              var Ck, Xk;
              if (!this._deleted && (this.persistenceManager = await Ve.create(this, kk), !this._deleted)) {
                if (null === (Ck = this._popupRedirectResolver) || void 0 === Ck ? void 0 : Ck._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (Sk) {}
                await this.initializeCurrentUser(ek), this.lastNotifiedUid = (null === (Xk = this.currentUser) || void 0 === Xk ? void 0 : Xk.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const kk = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || kk ? this.currentUser && kk && this.currentUser.uid === kk.uid ? (this._currentUser._assign(kk), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(kk, !0) : void 0
          }
          async initializeCurrentUser(kk) {
            var ek;
            const Ck = await this.assertedPersistence.getCurrentUser();
            let Xk = Ck,
              Sk = !1;
            if (kk && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const Ck = null === (ek = this.redirectUser) || void 0 === ek ? void 0 : ek._redirectEventId,
                Tk = null === Xk || void 0 === Xk ? void 0 : Xk._redirectEventId,
                wk = await this.tryRedirectSignIn(kk);
              Ck && Ck !== Tk || !(null === wk || void 0 === wk ? void 0 : wk.user) || (Xk = wk.user, Sk = !0)
            }
            if (!Xk) return this.directlySetCurrentUser(null);
            if (!Xk._redirectEventId) {
              if (Sk) try {
                await this.beforeStateQueue.runMiddleware(Xk)
              } catch (Tk) {
                Xk = Ck, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(Tk)))
              }
              return Xk ? this.reloadAndSetCurrentUserOrClear(Xk) : this.directlySetCurrentUser(null)
            }
            return nk(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === Xk._redirectEventId ? this.directlySetCurrentUser(Xk) : this.reloadAndSetCurrentUserOrClear(Xk)
          }
          async tryRedirectSignIn(kk) {
            let ek = null;
            try {
              ek = await this._popupRedirectResolver._completeRedirectFn(this, kk, !0)
            } catch (Ck) {
              await this._setRedirectUser(null)
            }
            return ek
          }
          async reloadAndSetCurrentUserOrClear(kk) {
            try {
              await ke(kk)
            } catch (ek) {
              if ("auth/network-request-failed" !== (null === ek || void 0 === ek ? void 0 : ek.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(kk)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const kk = navigator;
              return kk.languages && kk.languages[0] || kk.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(kk) {
            const ek = kk ? (0, Xk.E)(kk) : null;
            return ek && nk(ek.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(ek && ek._clone(this))
          }
          async _updateCurrentUser(kk) {
            let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return kk && nk(this.tenantId === kk.tenantId, this, "tenant-id-mismatch"), ek || await this.beforeStateQueue.runMiddleware(kk), this.queue((async () => {
              await this.directlySetCurrentUser(kk), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(kk) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(Te(kk))
            }))
          }
          async initializeRecaptchaConfig() {
            const kk = await Ue(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              ek = new pe(kk);
            if (null == this.tenantId ? this._agentRecaptchaConfig = ek : this._tenantRecaptchaConfigs[this.tenantId] = ek, ek.emailPasswordEnabled) {
              new Ze(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(kk) {
            this._errorFactory = new Xk.e("auth", "Firebase", kk())
          }
          onAuthStateChanged(kk, ek, Ck) {
            return this.registerStateListener(this.authStateSubscription, kk, ek, Ck)
          }
          beforeAuthStateChanged(kk, ek) {
            return this.beforeStateQueue.pushCallback(kk, ek)
          }
          onIdTokenChanged(kk, ek, Ck) {
            return this.registerStateListener(this.idTokenSubscription, kk, ek, Ck)
          }
          toJSON() {
            var kk;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (kk = this._currentUser) || void 0 === kk ? void 0 : kk.toJSON()
            }
          }
          async _setRedirectUser(kk, ek) {
            const Ck = await this.getOrInitRedirectPersistenceManager(ek);
            return null === kk ? Ck.removeCurrentUser() : Ck.setCurrentUser(kk)
          }
          async getOrInitRedirectPersistenceManager(kk) {
            if (!this.redirectPersistenceManager) {
              const ek = kk && Te(kk) || this._popupRedirectResolver;
              nk(ek, this, "argument-error"), this.redirectPersistenceManager = await Ve.create(this, [Te(ek._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(kk) {
            var ek, Ck;
            return this._isInitialized && await this.queue((async () => {})), (null === (ek = this._currentUser) || void 0 === ek ? void 0 : ek._redirectEventId) === kk ? this._currentUser : (null === (Ck = this.redirectUser) || void 0 === Ck ? void 0 : Ck._redirectEventId) === kk ? this.redirectUser : null
          }
          async _persistUserIfCurrent(kk) {
            if (kk === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(kk)))
          }
          _notifyListenersIfCurrent(kk) {
            kk === this.currentUser && this.notifyAuthListeners()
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
            var kk, ek;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const Ck = null !== (ek = null === (kk = this.currentUser) || void 0 === kk ? void 0 : kk.uid) && void 0 !== ek ? ek : null;
            this.lastNotifiedUid !== Ck && (this.lastNotifiedUid = Ck, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(kk, ek, Ck, Xk) {
            if (this._deleted) return () => {};
            const Sk = "function" === typeof ek ? ek : ek.next.bind(ek),
              Tk = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return nk(Tk, this, "internal-error"), Tk.then((() => Sk(this.currentUser))), "function" === typeof ek ? kk.addObserver(ek, Ck, Xk) : kk.addObserver(ek)
          }
          async directlySetCurrentUser(kk) {
            this.currentUser && this.currentUser !== kk && this._currentUser._stopProactiveRefresh(), kk && this.isProactiveRefreshEnabled && kk._startProactiveRefresh(), this.currentUser = kk, kk ? await this.assertedPersistence.setCurrentUser(kk) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(kk) {
            return this.operations = this.operations.then(kk, kk), this.operations
          }
          get assertedPersistence() {
            return nk(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(kk) {
            kk && !this.frameworks.includes(kk) && (this.frameworks.push(kk), this.frameworks.sort(), this.clientVersion = ye(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var kk;
            const ek = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (ek["X-Firebase-gmpid"] = this.app.options.appId);
            const Ck = await (null === (kk = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === kk ? void 0 : kk.getHeartbeatsHeader());
            Ck && (ek["X-Firebase-Client"] = Ck);
            const Xk = await this._getAppCheckToken();
            return Xk && (ek["X-Firebase-AppCheck"] = Xk), ek
          }
          async _getAppCheckToken() {
            var kk;
            const ek = await (null === (kk = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === kk ? void 0 : kk.getToken());
            return (null === ek || void 0 === ek ? void 0 : ek.error) && function(kk) {
              if (ck.logLevel <= wk.b.WARN) {
                for (var ek = arguments.length, Ck = new Array(ek > 1 ? ek - 1 : 0), Xk = 1; Xk < ek; Xk++) Ck[Xk - 1] = arguments[Xk];
                ck.warn(`Auth (${Sk.h}): ${kk}`, ...Ck)
              }
            }(`Error while retrieving App Check token: ${ek.error}`), null === ek || void 0 === ek ? void 0 : ek.token
          }
        }

        function re(kk) {
          return (0, Xk.E)(kk)
        }
        class Me {
          constructor(kk) {
            this.auth = kk, this.observer = null, this.addObserver = (0, Xk.q)((kk => this.observer = kk))
          }
          get next() {
            return nk(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function je(kk, ek) {
          const Ck = (0, Sk.D)(kk, "auth");
          if (Ck.isInitialized()) {
            const kk = Ck.getImmediate(),
              Sk = Ck.getOptions();
            if ((0, Xk.s)(Sk, null !== ek && void 0 !== ek ? ek : {})) return kk;
            yk(kk, "already-initialized")
          }
          return Ck.initialize({
            options: ek
          })
        }

        function Le(kk, ek, Ck) {
          const Xk = re(kk);
          nk(Xk._canInitEmulator, Xk, "emulator-config-failed"), nk(/^https?:\/\//.test(ek), Xk, "invalid-emulator-scheme");
          const Sk = !!(null === Ck || void 0 === Ck ? void 0 : Ck.disableWarnings),
            Tk = ze(ek),
            {
              host: wk,
              port: ik
            } = function(kk) {
              const ek = ze(kk),
                Ck = /(\/\/)?([^?#/]+)/.exec(kk.substr(ek.length));
              if (!Ck) return {
                host: "",
                port: null
              };
              const Xk = Ck[2].split("@").pop() || "",
                Sk = /^(\[[^\]]+\])(:|$)/.exec(Xk);
              if (Sk) {
                const kk = Sk[1];
                return {
                  host: kk,
                  port: he(Xk.substr(kk.length + 1))
                }
              } {
                const [kk, ek] = Xk.split(":");
                return {
                  host: kk,
                  port: he(ek)
                }
              }
            }(ek),
            Gk = null === ik ? "" : `:${ik}`;
          Xk.config.emulator = {
            url: `${Tk}//${wk}${Gk}/`
          }, Xk.settings.appVerificationDisabledForTesting = !0, Xk.emulatorConfig = Object.freeze({
            host: wk,
            port: ik,
            protocol: Tk.replace(":", ""),
            options: Object.freeze({
              disableWarnings: Sk
            })
          }), Sk || function() {
            function kk() {
              const kk = document.createElement("p"),
                ek = kk.style;
              kk.innerText = "Running in emulator mode. Do not use with production credentials.", ek.position = "fixed", ek.width = "100%", ek.backgroundColor = "#ffffff", ek.border = ".1em solid #000000", ek.color = "#b50000", ek.bottom = "0px", ek.left = "0px", ek.margin = "0px", ek.zIndex = "10000", ek.textAlign = "center", kk.classList.add("firebase-emulator-warning"), document.body.appendChild(kk)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", kk) : kk())
          }()
        }

        function ze(kk) {
          const ek = kk.indexOf(":");
          return ek < 0 ? "" : kk.substr(0, ek + 1)
        }

        function he(kk) {
          if (!kk) return null;
          const ek = Number(kk);
          return isNaN(ek) ? null : ek
        }
        class De {
          constructor(kk, ek) {
            this.providerId = kk, this.signInMethod = ek
          }
          toJSON() {
            return fk("not implemented")
          }
          _getIdTokenResponse(kk) {
            return fk("not implemented")
          }
          _linkToIdToken(kk, ek) {
            return fk("not implemented")
          }
          _getReauthenticationResolver(kk) {
            return fk("not implemented")
          }
        }
        async function Ee(kk, ek) {
          return Dk(kk, "POST", "/v1/accounts:resetPassword", hk(kk, ek))
        }
        async function se(kk, ek) {
          return Dk(kk, "POST", "/v1/accounts:update", ek)
        }
        async function Ie(kk, ek) {
          return sk(kk, "POST", "/v1/accounts:signInWithPassword", hk(kk, ek))
        }
        async function te(kk, ek) {
          return Dk(kk, "POST", "/v1/accounts:sendOobCode", hk(kk, ek))
        }
        async function We(kk, ek) {
          return te(kk, ek)
        }
        async function He(kk, ek) {
          return te(kk, ek)
        }
        class ve extends De {
          constructor(kk, ek, Ck) {
            let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", Ck), this._email = kk, this._password = ek, this._tenantId = Xk
          }
          static _fromEmailAndPassword(kk, ek) {
            return new ve(kk, ek, "password")
          }
          static _fromEmailAndCode(kk, ek) {
            return new ve(kk, ek, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(kk) {
            const ek = "string" === typeof kk ? JSON.parse(kk) : kk;
            if ((null === ek || void 0 === ek ? void 0 : ek.email) && (null === ek || void 0 === ek ? void 0 : ek.password)) {
              if ("password" === ek.signInMethod) return this._fromEmailAndPassword(ek.email, ek.password);
              if ("emailLink" === ek.signInMethod) return this._fromEmailAndCode(ek.email, ek.password, ek.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(kk) {
            var ek;
            switch (this.signInMethod) {
              case "password":
                const Ck = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (ek = kk._getRecaptchaConfig()) || void 0 === ek ? void 0 : ek.emailPasswordEnabled) {
                  const ek = await ae(kk, Ck, "signInWithPassword");
                  return Ie(kk, ek)
                }
                return Ie(kk, Ck).catch((async ek => {
                  if ("auth/missing-recaptcha-token" === ek.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const ek = await ae(kk, Ck, "signInWithPassword");
                    return Ie(kk, ek)
                  }
                  return Promise.reject(ek)
                }));
              case "emailLink":
                return async function(kk, ek) {
                  return sk(kk, "POST", "/v1/accounts:signInWithEmailLink", hk(kk, ek))
                }(kk, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                yk(kk, "internal-error")
            }
          }
          async _linkToIdToken(kk, ek) {
            switch (this.signInMethod) {
              case "password":
                return se(kk, {
                  idToken: ek,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(kk, ek) {
                  return sk(kk, "POST", "/v1/accounts:signInWithEmailLink", hk(kk, ek))
                }(kk, {
                  idToken: ek,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                yk(kk, "internal-error")
            }
          }
          _getReauthenticationResolver(kk) {
            return this._getIdTokenResponse(kk)
          }
        }
        async function me(kk, ek) {
          return sk(kk, "POST", "/v1/accounts:signInWithIdp", hk(kk, ek))
        }
        class Oe extends De {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(kk) {
            const ek = new Oe(kk.providerId, kk.signInMethod);
            return kk.idToken || kk.accessToken ? (kk.idToken && (ek.idToken = kk.idToken), kk.accessToken && (ek.accessToken = kk.accessToken), kk.nonce && !kk.pendingToken && (ek.nonce = kk.nonce), kk.pendingToken && (ek.pendingToken = kk.pendingToken)) : kk.oauthToken && kk.oauthTokenSecret ? (ek.accessToken = kk.oauthToken, ek.secret = kk.oauthTokenSecret) : yk("argument-error"), ek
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
          static fromJSON(kk) {
            const ek = "string" === typeof kk ? JSON.parse(kk) : kk,
              {
                providerId: Ck,
                signInMethod: Xk
              } = ek,
              Sk = Tk(ek, ["providerId", "signInMethod"]);
            if (!Ck || !Xk) return null;
            const wk = new Oe(Ck, Xk);
            return wk.idToken = Sk.idToken || void 0, wk.accessToken = Sk.accessToken || void 0, wk.secret = Sk.secret, wk.nonce = Sk.nonce, wk.pendingToken = Sk.pendingToken || null, wk
          }
          _getIdTokenResponse(kk) {
            return me(kk, this.buildRequest())
          }
          _linkToIdToken(kk, ek) {
            const Ck = this.buildRequest();
            return Ck.idToken = ek, me(kk, Ck)
          }
          _getReauthenticationResolver(kk) {
            const ek = this.buildRequest();
            return ek.autoCreate = !1, me(kk, ek)
          }
          buildRequest() {
            const kk = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) kk.pendingToken = this.pendingToken;
            else {
              const ek = {};
              this.idToken && (ek.id_token = this.idToken), this.accessToken && (ek.access_token = this.accessToken), this.secret && (ek.oauth_token_secret = this.secret), ek.providerId = this.providerId, this.nonce && !this.pendingToken && (ek.nonce = this.nonce), kk.postBody = (0, Xk.X)(ek)
            }
            return kk
          }
        }
        const ge = {
          USER_NOT_FOUND: "user-not-found"
        };
        class Ne extends De {
          constructor(kk) {
            super("phone", "phone"), this.params = kk
          }
          static _fromVerification(kk, ek) {
            return new Ne({
              verificationId: kk,
              verificationCode: ek
            })
          }
          static _fromTokenResponse(kk, ek) {
            return new Ne({
              phoneNumber: kk,
              temporaryProof: ek
            })
          }
          _getIdTokenResponse(kk) {
            return async function(kk, ek) {
              return sk(kk, "POST", "/v1/accounts:signInWithPhoneNumber", hk(kk, ek))
            }(kk, this._makeVerificationRequest())
          }
          _linkToIdToken(kk, ek) {
            return async function(kk, ek) {
              const Ck = await sk(kk, "POST", "/v1/accounts:signInWithPhoneNumber", hk(kk, ek));
              if (Ck.temporaryProof) throw Wk(kk, "account-exists-with-different-credential", Ck);
              return Ck
            }(kk, Object.assign({
              idToken: ek
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(kk) {
            return async function(kk, ek) {
              return sk(kk, "POST", "/v1/accounts:signInWithPhoneNumber", hk(kk, Object.assign(Object.assign({}, ek), {
                operation: "REAUTH"
              })), ge)
            }(kk, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: kk,
              phoneNumber: ek,
              verificationId: Ck,
              verificationCode: Xk
            } = this.params;
            return kk && ek ? {
              temporaryProof: kk,
              phoneNumber: ek
            } : {
              sessionInfo: Ck,
              code: Xk
            }
          }
          toJSON() {
            const kk = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (kk.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (kk.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (kk.verificationCode = this.params.verificationCode), this.params.verificationId && (kk.verificationId = this.params.verificationId), kk
          }
          static fromJSON(kk) {
            "string" === typeof kk && (kk = JSON.parse(kk));
            const {
              verificationId: ek,
              verificationCode: Ck,
              phoneNumber: Xk,
              temporaryProof: Sk
            } = kk;
            return Ck || ek || Xk || Sk ? new Ne({
              verificationId: ek,
              verificationCode: Ck,
              phoneNumber: Xk,
              temporaryProof: Sk
            }) : null
          }
        }
        class Be {
          constructor(kk) {
            var ek, Ck, Sk, Tk, wk, ik;
            const Gk = (0, Xk.V)((0, Xk.w)(kk)),
              Vk = null !== (ek = Gk.apiKey) && void 0 !== ek ? ek : null,
              Yk = null !== (Ck = Gk.oobCode) && void 0 !== Ck ? Ck : null,
              dk = function(kk) {
                switch (kk) {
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
              }(null !== (Sk = Gk.mode) && void 0 !== Sk ? Sk : null);
            nk(Vk && Yk && dk, "argument-error"), this.apiKey = Vk, this.operation = dk, this.code = Yk, this.continueUrl = null !== (Tk = Gk.continueUrl) && void 0 !== Tk ? Tk : null, this.languageCode = null !== (wk = Gk.languageCode) && void 0 !== wk ? wk : null, this.tenantId = null !== (ik = Gk.tenantId) && void 0 !== ik ? ik : null
          }
          static parseLink(kk) {
            const ek = function(kk) {
              const ek = (0, Xk.V)((0, Xk.w)(kk)).link,
                Ck = ek ? (0, Xk.V)((0, Xk.w)(ek)).deep_link_id : null,
                Sk = (0, Xk.V)((0, Xk.w)(kk)).deep_link_id;
              return (Sk ? (0, Xk.V)((0, Xk.w)(Sk)).link : null) || Sk || Ck || ek || kk
            }(kk);
            try {
              return new Be(ek)
            } catch (Ck) {
              return null
            }
          }
        }

        function Fe(kk) {
          return Be.parseLink(kk)
        }
        class kC {
          constructor() {
            this.providerId = kC.PROVIDER_ID
          }
          static credential(kk, ek) {
            return ve._fromEmailAndPassword(kk, ek)
          }
          static credentialWithLink(kk, ek) {
            const Ck = Be.parseLink(ek);
            return nk(Ck, "argument-error"), ve._fromEmailAndCode(kk, Ck.code, Ck.tenantId)
          }
        }
        kC.PROVIDER_ID = "password", kC.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", kC.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class eC {
          constructor(kk) {
            this.providerId = kk, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(kk) {
            this.defaultLanguageCode = kk
          }
          setCustomParameters(kk) {
            return this.customParameters = kk, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class CC extends eC {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(kk) {
            return this.scopes.includes(kk) || this.scopes.push(kk), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class XC extends CC {
          static credentialFromJSON(kk) {
            const ek = "string" === typeof kk ? JSON.parse(kk) : kk;
            return nk("providerId" in ek && "signInMethod" in ek, "argument-error"), Oe._fromParams(ek)
          }
          credential(kk) {
            return this._credential(Object.assign(Object.assign({}, kk), {
              nonce: kk.rawNonce
            }))
          }
          _credential(kk) {
            return nk(kk.idToken || kk.accessToken, "argument-error"), Oe._fromParams(Object.assign(Object.assign({}, kk), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(kk) {
            return XC.oauthCredentialFromTaggedObject(kk)
          }
          static credentialFromError(kk) {
            return XC.oauthCredentialFromTaggedObject(kk.customData || {})
          }
          static oauthCredentialFromTaggedObject(kk) {
            let {
              _tokenResponse: ek
            } = kk;
            if (!ek) return null;
            const {
              oauthIdToken: Ck,
              oauthAccessToken: Xk,
              oauthTokenSecret: Sk,
              pendingToken: Tk,
              nonce: wk,
              providerId: ik
            } = ek;
            if (!Xk && !Sk && !Ck && !Tk) return null;
            if (!ik) return null;
            try {
              return new XC(ik)._credential({
                idToken: Ck,
                accessToken: Xk,
                nonce: wk,
                pendingToken: Tk
              })
            } catch (Gk) {
              return null
            }
          }
        }
        class SC extends CC {
          constructor() {
            super("facebook.com")
          }
          static credential(kk) {
            return Oe._fromParams({
              providerId: SC.PROVIDER_ID,
              signInMethod: SC.FACEBOOK_SIGN_IN_METHOD,
              accessToken: kk
            })
          }
          static credentialFromResult(kk) {
            return SC.credentialFromTaggedObject(kk)
          }
          static credentialFromError(kk) {
            return SC.credentialFromTaggedObject(kk.customData || {})
          }
          static credentialFromTaggedObject(kk) {
            let {
              _tokenResponse: ek
            } = kk;
            if (!ek || !("oauthAccessToken" in ek)) return null;
            if (!ek.oauthAccessToken) return null;
            try {
              return SC.credential(ek.oauthAccessToken)
            } catch (Ck) {
              return null
            }
          }
        }
        SC.FACEBOOK_SIGN_IN_METHOD = "facebook.com", SC.PROVIDER_ID = "facebook.com";
        class oC extends CC {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(kk, ek) {
            return Oe._fromParams({
              providerId: oC.PROVIDER_ID,
              signInMethod: oC.GOOGLE_SIGN_IN_METHOD,
              idToken: kk,
              accessToken: ek
            })
          }
          static credentialFromResult(kk) {
            return oC.credentialFromTaggedObject(kk)
          }
          static credentialFromError(kk) {
            return oC.credentialFromTaggedObject(kk.customData || {})
          }
          static credentialFromTaggedObject(kk) {
            let {
              _tokenResponse: ek
            } = kk;
            if (!ek) return null;
            const {
              oauthIdToken: Ck,
              oauthAccessToken: Xk
            } = ek;
            if (!Ck && !Xk) return null;
            try {
              return oC.credential(Ck, Xk)
            } catch (Sk) {
              return null
            }
          }
        }
        oC.GOOGLE_SIGN_IN_METHOD = "google.com", oC.PROVIDER_ID = "google.com";
        class TC extends CC {
          constructor() {
            super("github.com")
          }
          static credential(kk) {
            return Oe._fromParams({
              providerId: TC.PROVIDER_ID,
              signInMethod: TC.GITHUB_SIGN_IN_METHOD,
              accessToken: kk
            })
          }
          static credentialFromResult(kk) {
            return TC.credentialFromTaggedObject(kk)
          }
          static credentialFromError(kk) {
            return TC.credentialFromTaggedObject(kk.customData || {})
          }
          static credentialFromTaggedObject(kk) {
            let {
              _tokenResponse: ek
            } = kk;
            if (!ek || !("oauthAccessToken" in ek)) return null;
            if (!ek.oauthAccessToken) return null;
            try {
              return TC.credential(ek.oauthAccessToken)
            } catch (Ck) {
              return null
            }
          }
        }
        TC.GITHUB_SIGN_IN_METHOD = "github.com", TC.PROVIDER_ID = "github.com";
        class wC extends De {
          constructor(kk, ek) {
            super(kk, kk), this.pendingToken = ek
          }
          _getIdTokenResponse(kk) {
            return me(kk, this.buildRequest())
          }
          _linkToIdToken(kk, ek) {
            const Ck = this.buildRequest();
            return Ck.idToken = ek, me(kk, Ck)
          }
          _getReauthenticationResolver(kk) {
            const ek = this.buildRequest();
            return ek.autoCreate = !1, me(kk, ek)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(kk) {
            const ek = "string" === typeof kk ? JSON.parse(kk) : kk,
              {
                providerId: Ck,
                signInMethod: Xk,
                pendingToken: Sk
              } = ek;
            return Ck && Xk && Sk && Ck === Xk ? new wC(Ck, Sk) : null
          }
          static _create(kk, ek) {
            return new wC(kk, ek)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class iC extends eC {
          constructor(kk) {
            nk(kk.startsWith("saml."), "argument-error"), super(kk)
          }
          static credentialFromResult(kk) {
            return iC.samlCredentialFromTaggedObject(kk)
          }
          static credentialFromError(kk) {
            return iC.samlCredentialFromTaggedObject(kk.customData || {})
          }
          static credentialFromJSON(kk) {
            const ek = wC.fromJSON(kk);
            return nk(ek, "argument-error"), ek
          }
          static samlCredentialFromTaggedObject(kk) {
            let {
              _tokenResponse: ek
            } = kk;
            if (!ek) return null;
            const {
              pendingToken: Ck,
              providerId: Xk
            } = ek;
            if (!Ck || !Xk) return null;
            try {
              return wC._create(Xk, Ck)
            } catch (Sk) {
              return null
            }
          }
        }
        class GC extends CC {
          constructor() {
            super("twitter.com")
          }
          static credential(kk, ek) {
            return Oe._fromParams({
              providerId: GC.PROVIDER_ID,
              signInMethod: GC.TWITTER_SIGN_IN_METHOD,
              oauthToken: kk,
              oauthTokenSecret: ek
            })
          }
          static credentialFromResult(kk) {
            return GC.credentialFromTaggedObject(kk)
          }
          static credentialFromError(kk) {
            return GC.credentialFromTaggedObject(kk.customData || {})
          }
          static credentialFromTaggedObject(kk) {
            let {
              _tokenResponse: ek
            } = kk;
            if (!ek) return null;
            const {
              oauthAccessToken: Ck,
              oauthTokenSecret: Xk
            } = ek;
            if (!Ck || !Xk) return null;
            try {
              return GC.credential(Ck, Xk)
            } catch (Sk) {
              return null
            }
          }
        }
        async function VC(kk, ek) {
          return sk(kk, "POST", "/v1/accounts:signUp", hk(kk, ek))
        }
        GC.TWITTER_SIGN_IN_METHOD = "twitter.com", GC.PROVIDER_ID = "twitter.com";
        class YC {
          constructor(kk) {
            this.user = kk.user, this.providerId = kk.providerId, this._tokenResponse = kk._tokenResponse, this.operationType = kk.operationType
          }
          static async _fromIdTokenResponse(kk, ek, Ck) {
            let Xk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const Sk = await Se._fromIdTokenResponse(kk, Ck, Xk),
              Tk = dC(Ck);
            return new YC({
              user: Sk,
              providerId: Tk,
              _tokenResponse: Ck,
              operationType: ek
            })
          }
          static async _forOperation(kk, ek, Ck) {
            await kk._updateTokensIfNecessary(Ck, !0);
            const Xk = dC(Ck);
            return new YC({
              user: kk,
              providerId: Xk,
              _tokenResponse: Ck,
              operationType: ek
            })
          }
        }

        function dC(kk) {
          return kk.providerId ? kk.providerId : "phoneNumber" in kk ? "phone" : null
        }
        async function uC(kk) {
          var ek;
          const Ck = re(kk);
          if (await Ck._initializationPromise, null === (ek = Ck.currentUser) || void 0 === ek ? void 0 : ek.isAnonymous) return new YC({
            user: Ck.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const Xk = await VC(Ck, {
              returnSecureToken: !0
            }),
            Sk = await YC._fromIdTokenResponse(Ck, "signIn", Xk, !0);
          return await Ck._updateCurrentUser(Sk.user), Sk
        }
        class KC extends Xk.h {
          constructor(kk, ek, Ck, Xk) {
            var Sk;
            super(ek.code, ek.message), this.operationType = Ck, this.user = Xk, Object.setPrototypeOf(this, KC.prototype), this.customData = {
              appName: kk.name,
              tenantId: null !== (Sk = kk.tenantId) && void 0 !== Sk ? Sk : void 0,
              _serverResponse: ek.customData._serverResponse,
              operationType: Ck
            }
          }
          static _fromErrorAndOperation(kk, ek, Ck, Xk) {
            return new KC(kk, ek, Ck, Xk)
          }
        }

        function QC(kk, ek, Ck, Xk) {
          return ("reauthenticate" === ek ? Ck._getReauthenticationResolver(kk) : Ck._getIdTokenResponse(kk)).catch((Ck => {
            if ("auth/multi-factor-auth-required" === Ck.code) throw KC._fromErrorAndOperation(kk, Ck, ek, Xk);
            throw Ck
          }))
        }

        function JC(kk) {
          return new Set(kk.map((kk => {
            let {
              providerId: ek
            } = kk;
            return ek
          })).filter((kk => !!kk)))
        }
        async function PC(kk, ek) {
          const Ck = (0, Xk.E)(kk);
          await cC(!0, Ck, ek);
          const {
            providerUserInfo: Sk
          } = await async function(kk, ek) {
            return Dk(kk, "POST", "/v1/accounts:update", ek)
          }(Ck.auth, {
            idToken: await Ck.getIdToken(),
            deleteProvider: [ek]
          }), Tk = JC(Sk || []);
          return Ck.providerData = Ck.providerData.filter((kk => Tk.has(kk.providerId))), Tk.has("phone") || (Ck.phoneNumber = null), await Ck.auth._persistUserIfCurrent(Ck), Ck
        }
        async function xC(kk, ek) {
          let Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const Xk = await Nk(kk, ek._linkToIdToken(kk.auth, await kk.getIdToken()), Ck);
          return YC._forOperation(kk, "link", Xk)
        }
        async function cC(kk, ek, Ck) {
          await ke(ek);
          const Xk = !1 === kk ? "provider-already-linked" : "no-such-provider";
          nk(JC(ek.providerData).has(Ck) === kk, ek.auth, Xk)
        }
        async function AC(kk, ek) {
          let Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: Xk
          } = kk, Sk = "reauthenticate";
          try {
            const Tk = await Nk(kk, QC(Xk, Sk, ek, kk), Ck);
            nk(Tk.idToken, Xk, "internal-error");
            const wk = gk(Tk.idToken);
            nk(wk, Xk, "internal-error");
            const {
              sub: ik
            } = wk;
            return nk(kk.uid === ik, Xk, "user-mismatch"), YC._forOperation(kk, Sk, Tk)
          } catch (Tk) {
            throw "auth/user-not-found" === (null === Tk || void 0 === Tk ? void 0 : Tk.code) && yk(Xk, "user-mismatch"), Tk
          }
        }
        async function yC(kk, ek) {
          let Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const Xk = "signIn",
            Sk = await QC(kk, Xk, ek),
            Tk = await YC._fromIdTokenResponse(kk, Xk, Sk);
          return Ck || await kk._updateCurrentUser(Tk.user), Tk
        }
        async function UC(kk, ek) {
          return yC(re(kk), ek)
        }
        async function RC(kk, ek) {
          const Ck = (0, Xk.E)(kk);
          return await cC(!1, Ck, ek.providerId), xC(Ck, ek)
        }
        async function lC(kk, ek) {
          return AC((0, Xk.E)(kk), ek)
        }
        async function pC(kk, ek) {
          const Ck = re(kk),
            Xk = await async function(kk, ek) {
              return sk(kk, "POST", "/v1/accounts:signInWithCustomToken", hk(kk, ek))
            }(Ck, {
              token: ek,
              returnSecureToken: !0
            }), Sk = await YC._fromIdTokenResponse(Ck, "signIn", Xk);
          return await Ck._updateCurrentUser(Sk.user), Sk
        }
        class nC {
          constructor(kk, ek) {
            this.factorId = kk, this.uid = ek.mfaEnrollmentId, this.enrollmentTime = new Date(ek.enrolledAt).toUTCString(), this.displayName = ek.displayName
          }
          static _fromServerResponse(kk, ek) {
            return "phoneInfo" in ek ? fC._fromServerResponse(kk, ek) : "totpInfo" in ek ? ZC._fromServerResponse(kk, ek) : yk(kk, "internal-error")
          }
        }
        class fC extends nC {
          constructor(kk) {
            super("phone", kk), this.phoneNumber = kk.phoneInfo
          }
          static _fromServerResponse(kk, ek) {
            return new fC(ek)
          }
        }
        class ZC extends nC {
          constructor(kk) {
            super("totp", kk)
          }
          static _fromServerResponse(kk, ek) {
            return new ZC(ek)
          }
        }

        function aC(kk, ek, Ck) {
          var Xk;
          nk((null === (Xk = Ck.url) || void 0 === Xk ? void 0 : Xk.length) > 0, kk, "invalid-continue-uri"), nk("undefined" === typeof Ck.dynamicLinkDomain || Ck.dynamicLinkDomain.length > 0, kk, "invalid-dynamic-link-domain"), ek.continueUrl = Ck.url, ek.dynamicLinkDomain = Ck.dynamicLinkDomain, ek.canHandleCodeInApp = Ck.handleCodeInApp, Ck.iOS && (nk(Ck.iOS.bundleId.length > 0, kk, "missing-ios-bundle-id"), ek.iOSBundleId = Ck.iOS.bundleId), Ck.android && (nk(Ck.android.packageName.length > 0, kk, "missing-android-pkg-name"), ek.androidInstallApp = Ck.android.installApp, ek.androidMinimumVersionCode = Ck.android.minimumVersion, ek.androidPackageName = Ck.android.packageName)
        }
        async function qC(kk, ek, Ck) {
          var Xk;
          const Sk = re(kk),
            Tk = {
              requestType: "PASSWORD_RESET",
              email: ek,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (Xk = Sk._getRecaptchaConfig()) || void 0 === Xk ? void 0 : Xk.emailPasswordEnabled) {
            const kk = await ae(Sk, Tk, "getOobCode", !0);
            Ck && aC(Sk, kk, Ck), await We(Sk, kk)
          } else Ck && aC(Sk, Tk, Ck), await We(Sk, Tk).catch((async kk => {
            if ("auth/missing-recaptcha-token" !== kk.code) return Promise.reject(kk);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const kk = await ae(Sk, Tk, "getOobCode", !0);
              Ck && aC(Sk, kk, Ck), await We(Sk, kk)
            }
          }))
        }
        async function bC(kk, ek, Ck) {
          await Ee((0, Xk.E)(kk), {
            oobCode: ek,
            newPassword: Ck
          })
        }
        async function rC(kk, ek) {
          await async function(kk, ek) {
            return Dk(kk, "POST", "/v1/accounts:update", hk(kk, ek))
          }((0, Xk.E)(kk), {
            oobCode: ek
          })
        }
        async function MC(kk, ek) {
          const Ck = (0, Xk.E)(kk),
            Sk = await Ee(Ck, {
              oobCode: ek
            }),
            Tk = Sk.requestType;
          switch (nk(Tk, Ck, "internal-error"), Tk) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              nk(Sk.newEmail, Ck, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              nk(Sk.mfaInfo, Ck, "internal-error");
            default:
              nk(Sk.email, Ck, "internal-error")
          }
          let wk = null;
          return Sk.mfaInfo && (wk = nC._fromServerResponse(re(Ck), Sk.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === Sk.requestType ? Sk.newEmail : Sk.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === Sk.requestType ? Sk.email : Sk.newEmail) || null,
              multiFactorInfo: wk
            },
            operation: Tk
          }
        }
        async function jC(kk, ek) {
          const {
            data: Ck
          } = await MC((0, Xk.E)(kk), ek);
          return Ck.email
        }
        async function LC(kk, ek, Ck) {
          var Xk;
          const Sk = re(kk),
            Tk = {
              returnSecureToken: !0,
              email: ek,
              password: Ck,
              clientType: "CLIENT_TYPE_WEB"
            };
          let wk;
          if (null === (Xk = Sk._getRecaptchaConfig()) || void 0 === Xk ? void 0 : Xk.emailPasswordEnabled) {
            const kk = await ae(Sk, Tk, "signUpPassword");
            wk = VC(Sk, kk)
          } else wk = VC(Sk, Tk).catch((async kk => {
            if ("auth/missing-recaptcha-token" === kk.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const kk = await ae(Sk, Tk, "signUpPassword");
              return VC(Sk, kk)
            }
            return Promise.reject(kk)
          }));
          const ik = await wk.catch((kk => Promise.reject(kk))),
            Gk = await YC._fromIdTokenResponse(Sk, "signIn", ik);
          return await Sk._updateCurrentUser(Gk.user), Gk
        }

        function zC(kk, ek, Ck) {
          return UC((0, Xk.E)(kk), kC.credential(ek, Ck))
        }
        async function hC(kk, ek, Ck) {
          var Xk;
          const Sk = re(kk),
            Tk = {
              requestType: "EMAIL_SIGNIN",
              email: ek,
              clientType: "CLIENT_TYPE_WEB"
            };

          function wk(kk, ek) {
            nk(ek.handleCodeInApp, Sk, "argument-error"), ek && aC(Sk, kk, ek)
          }
          if (null === (Xk = Sk._getRecaptchaConfig()) || void 0 === Xk ? void 0 : Xk.emailPasswordEnabled) {
            const kk = await ae(Sk, Tk, "getOobCode", !0);
            wk(kk, Ck), await He(Sk, kk)
          } else wk(Tk, Ck), await He(Sk, Tk).catch((async kk => {
            if ("auth/missing-recaptcha-token" !== kk.code) return Promise.reject(kk);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const kk = await ae(Sk, Tk, "getOobCode", !0);
              wk(kk, Ck), await He(Sk, kk)
            }
          }))
        }

        function DC(kk, ek) {
          const Ck = Be.parseLink(ek);
          return "EMAIL_SIGNIN" === (null === Ck || void 0 === Ck ? void 0 : Ck.operation)
        }
        async function EC(kk, ek, Ck) {
          const Sk = (0, Xk.E)(kk),
            Tk = kC.credentialWithLink(ek, Ck || ak());
          return nk(Tk._tenantId === (Sk.tenantId || null), Sk, "tenant-id-mismatch"), UC(Sk, Tk)
        }
        async function sC(kk, ek) {
          const Ck = {
              identifier: ek,
              continueUri: qk() ? ak() : "http://localhost"
            },
            {
              signinMethods: Sk
            } = await async function(kk, ek) {
              return Dk(kk, "POST", "/v1/accounts:createAuthUri", hk(kk, ek))
            }((0, Xk.E)(kk), Ck);
          return Sk || []
        }
        async function IC(kk, ek) {
          const Ck = (0, Xk.E)(kk),
            Sk = {
              requestType: "VERIFY_EMAIL",
              idToken: await kk.getIdToken()
            };
          ek && aC(Ck.auth, Sk, ek);
          const {
            email: Tk
          } = await async function(kk, ek) {
            return te(kk, ek)
          }(Ck.auth, Sk);
          Tk !== kk.email && await kk.reload()
        }
        async function tC(kk, ek, Ck) {
          const Sk = (0, Xk.E)(kk),
            Tk = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await kk.getIdToken(),
              newEmail: ek
            };
          Ck && aC(Sk.auth, Tk, Ck);
          const {
            email: wk
          } = await async function(kk, ek) {
            return te(kk, ek)
          }(Sk.auth, Tk);
          wk !== kk.email && await kk.reload()
        }
        async function WC(kk, ek) {
          let {
            displayName: Ck,
            photoURL: Sk
          } = ek;
          if (void 0 === Ck && void 0 === Sk) return;
          const Tk = (0, Xk.E)(kk),
            wk = {
              idToken: await Tk.getIdToken(),
              displayName: Ck,
              photoUrl: Sk,
              returnSecureToken: !0
            },
            ik = await Nk(Tk, async function(kk, ek) {
              return Dk(kk, "POST", "/v1/accounts:update", ek)
            }(Tk.auth, wk));
          Tk.displayName = ik.displayName || null, Tk.photoURL = ik.photoUrl || null;
          const Gk = Tk.providerData.find((kk => {
            let {
              providerId: ek
            } = kk;
            return "password" === ek
          }));
          Gk && (Gk.displayName = Tk.displayName, Gk.photoURL = Tk.photoURL), await Tk._updateTokensIfNecessary(ik)
        }

        function HC(kk, ek) {
          return mC((0, Xk.E)(kk), ek, null)
        }

        function vC(kk, ek) {
          return mC((0, Xk.E)(kk), null, ek)
        }
        async function mC(kk, ek, Ck) {
          const {
            auth: Xk
          } = kk, Sk = {
            idToken: await kk.getIdToken(),
            returnSecureToken: !0
          };
          ek && (Sk.email = ek), Ck && (Sk.password = Ck);
          const Tk = await Nk(kk, se(Xk, Sk));
          await kk._updateTokensIfNecessary(Tk, !0)
        }
        class OC {
          constructor(kk, ek) {
            let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = kk, this.providerId = ek, this.profile = Ck
          }
        }
        class gC extends OC {
          constructor(kk, ek, Ck, Xk) {
            super(kk, ek, Ck), this.username = Xk
          }
        }
        class NC extends OC {
          constructor(kk, ek) {
            super(kk, "facebook.com", ek)
          }
        }
        class BC extends gC {
          constructor(kk, ek) {
            super(kk, "github.com", ek, "string" === typeof(null === ek || void 0 === ek ? void 0 : ek.login) ? null === ek || void 0 === ek ? void 0 : ek.login : null)
          }
        }
        class FC extends OC {
          constructor(kk, ek) {
            super(kk, "google.com", ek)
          }
        }
        class kX extends gC {
          constructor(kk, ek, Ck) {
            super(kk, "twitter.com", ek, Ck)
          }
        }

        function eX(kk) {
          const {
            user: ek,
            _tokenResponse: Ck
          } = kk;
          return ek.isAnonymous && !Ck ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(kk) {
            var ek, Ck;
            if (!kk) return null;
            const {
              providerId: Xk
            } = kk, Sk = kk.rawUserInfo ? JSON.parse(kk.rawUserInfo) : {}, Tk = kk.isNewUser || "identitytoolkit#SignupNewUserResponse" === kk.kind;
            if (!Xk && (null === kk || void 0 === kk ? void 0 : kk.idToken)) {
              const Xk = null === (Ck = null === (ek = gk(kk.idToken)) || void 0 === ek ? void 0 : ek.firebase) || void 0 === Ck ? void 0 : Ck.sign_in_provider;
              if (Xk) return new OC(Tk, "anonymous" !== Xk && "custom" !== Xk ? Xk : null)
            }
            if (!Xk) return null;
            switch (Xk) {
              case "facebook.com":
                return new NC(Tk, Sk);
              case "github.com":
                return new BC(Tk, Sk);
              case "google.com":
                return new FC(Tk, Sk);
              case "twitter.com":
                return new kX(Tk, Sk, kk.screenName || null);
              case "custom":
              case "anonymous":
                return new OC(Tk, null);
              default:
                return new OC(Tk, Xk, Sk)
            }
          }(Ck)
        }

        function CX(kk, ek) {
          return (0, Xk.E)(kk).setPersistence(ek)
        }

        function XX(kk) {
          return re(kk).initializeRecaptchaConfig()
        }

        function SX(kk, ek, Ck, Sk) {
          return (0, Xk.E)(kk).onIdTokenChanged(ek, Ck, Sk)
        }

        function oX(kk, ek, Ck) {
          return (0, Xk.E)(kk).beforeAuthStateChanged(ek, Ck)
        }

        function TX(kk, ek, Ck, Sk) {
          return (0, Xk.E)(kk).onAuthStateChanged(ek, Ck, Sk)
        }

        function wX(kk) {
          (0, Xk.E)(kk).useDeviceLanguage()
        }

        function iX(kk, ek) {
          return (0, Xk.E)(kk).updateCurrentUser(ek)
        }

        function GX(kk) {
          return (0, Xk.E)(kk).signOut()
        }
        async function VX(kk) {
          return (0, Xk.E)(kk).delete()
        }
        class YX {
          constructor(kk, ek, Ck) {
            this.type = kk, this.credential = ek, this.auth = Ck
          }
          static _fromIdtoken(kk, ek) {
            return new YX("enroll", kk, ek)
          }
          static _fromMfaPendingCredential(kk) {
            return new YX("signin", kk)
          }
          toJSON() {
            const kk = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [kk]: this.credential
              }
            }
          }
          static fromJSON(kk) {
            var ek, Ck;
            if (null === kk || void 0 === kk ? void 0 : kk.multiFactorSession) {
              if (null === (ek = kk.multiFactorSession) || void 0 === ek ? void 0 : ek.pendingCredential) return YX._fromMfaPendingCredential(kk.multiFactorSession.pendingCredential);
              if (null === (Ck = kk.multiFactorSession) || void 0 === Ck ? void 0 : Ck.idToken) return YX._fromIdtoken(kk.multiFactorSession.idToken)
            }
            return null
          }
        }
        class dX {
          constructor(kk, ek, Ck) {
            this.session = kk, this.hints = ek, this.signInResolver = Ck
          }
          static _fromError(kk, ek) {
            const Ck = re(kk),
              Xk = ek.customData._serverResponse,
              Sk = (Xk.mfaInfo || []).map((kk => nC._fromServerResponse(Ck, kk)));
            nk(Xk.mfaPendingCredential, Ck, "internal-error");
            const Tk = YX._fromMfaPendingCredential(Xk.mfaPendingCredential);
            return new dX(Tk, Sk, (async kk => {
              const Sk = await kk._process(Ck, Tk);
              delete Xk.mfaInfo, delete Xk.mfaPendingCredential;
              const wk = Object.assign(Object.assign({}, Xk), {
                idToken: Sk.idToken,
                refreshToken: Sk.refreshToken
              });
              switch (ek.operationType) {
                case "signIn":
                  const kk = await YC._fromIdTokenResponse(Ck, ek.operationType, wk);
                  return await Ck._updateCurrentUser(kk.user), kk;
                case "reauthenticate":
                  return nk(ek.user, Ck, "internal-error"), YC._forOperation(ek.user, ek.operationType, wk);
                default:
                  yk(Ck, "internal-error")
              }
            }))
          }
          async resolveSignIn(kk) {
            const ek = kk;
            return this.signInResolver(ek)
          }
        }

        function uX(kk, ek) {
          var Ck;
          const Sk = (0, Xk.E)(kk),
            Tk = ek;
          return nk(ek.customData.operationType, Sk, "argument-error"), nk(null === (Ck = Tk.customData._serverResponse) || void 0 === Ck ? void 0 : Ck.mfaPendingCredential, Sk, "argument-error"), dX._fromError(Sk, Tk)
        }
        class KX {
          constructor(kk) {
            this.user = kk, this.enrolledFactors = [], kk._onReload((ek => {
              ek.mfaInfo && (this.enrolledFactors = ek.mfaInfo.map((ek => nC._fromServerResponse(kk.auth, ek))))
            }))
          }
          static _fromUser(kk) {
            return new KX(kk)
          }
          async getSession() {
            return YX._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(kk, ek) {
            const Ck = kk,
              Xk = await this.getSession(),
              Sk = await Nk(this.user, Ck._process(this.user.auth, Xk, ek));
            return await this.user._updateTokensIfNecessary(Sk), this.user.reload()
          }
          async unenroll(kk) {
            const ek = "string" === typeof kk ? kk : kk.uid,
              Ck = await this.user.getIdToken();
            try {
              const kk = await Nk(this.user, (Xk = this.user.auth, Sk = {
                idToken: Ck,
                mfaEnrollmentId: ek
              }, Dk(Xk, "POST", "/v2/accounts/mfaEnrollment:withdraw", hk(Xk, Sk))));
              this.enrolledFactors = this.enrolledFactors.filter((kk => {
                let {
                  uid: Ck
                } = kk;
                return Ck !== ek
              })), await this.user._updateTokensIfNecessary(kk), await this.user.reload()
            } catch (Tk) {
              throw Tk
            }
            var Xk, Sk
          }
        }
        const QX = new WeakMap;

        function JX(kk) {
          const ek = (0, Xk.E)(kk);
          return QX.has(ek) || QX.set(ek, KX._fromUser(ek)), QX.get(ek)
        }
        const PX = "__sak";
        class xX {
          constructor(kk, ek) {
            this.storageRetriever = kk, this.type = ek
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(PX, "1"), this.storage.removeItem(PX), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (kk) {
              return Promise.resolve(!1)
            }
          }
          _set(kk, ek) {
            return this.storage.setItem(kk, JSON.stringify(ek)), Promise.resolve()
          }
          _get(kk) {
            const ek = this.storage.getItem(kk);
            return Promise.resolve(ek ? JSON.parse(ek) : null)
          }
          _remove(kk) {
            return this.storage.removeItem(kk), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class cX extends xX {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (kk, ek) => this.onStorageEvent(kk, ek), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const kk = (0, Xk.H)();
              return ue(kk) || ce(kk)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (kk) {
                return !1
              }
            }(), this.fallbackToPolling = Ae(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(kk) {
            for (const ek of Object.keys(this.listeners)) {
              const Ck = this.storage.getItem(ek),
                Xk = this.localCache[ek];
              Ck !== Xk && kk(ek, Xk, Ck)
            }
          }
          onStorageEvent(kk) {
            let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!kk.key) return void this.forAllChangedKeys(((kk, ek, Ck) => {
              this.notifyListeners(kk, Ck)
            }));
            const Ck = kk.key;
            if (ek ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const Xk = this.storage.getItem(Ck);
              if (kk.newValue !== Xk) null !== kk.newValue ? this.storage.setItem(Ck, kk.newValue) : this.storage.removeItem(Ck);
              else if (this.localCache[Ck] === kk.newValue && !ek) return
            }
            const Sk = () => {
                const kk = this.storage.getItem(Ck);
                (ek || this.localCache[Ck] !== kk) && this.notifyListeners(Ck, kk)
              },
              Tk = this.storage.getItem(Ck);
            (0, Xk.M)() && 10 === document.documentMode && Tk !== kk.newValue && kk.newValue !== kk.oldValue ? setTimeout(Sk, 10) : Sk()
          }
          notifyListeners(kk, ek) {
            this.localCache[kk] = ek;
            const Ck = this.listeners[kk];
            if (Ck)
              for (const Xk of Array.from(Ck)) Xk(ek ? JSON.parse(ek) : ek)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((kk, ek, Ck) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: kk,
                  oldValue: ek,
                  newValue: Ck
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
          _addListener(kk, ek) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[kk] || (this.listeners[kk] = new Set, this.localCache[kk] = this.storage.getItem(kk)), this.listeners[kk].add(ek)
          }
          _removeListener(kk, ek) {
            this.listeners[kk] && (this.listeners[kk].delete(ek), 0 === this.listeners[kk].size && delete this.listeners[kk]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(kk, ek) {
            await super._set(kk, ek), this.localCache[kk] = JSON.stringify(ek)
          }
          async _get(kk) {
            const ek = await super._get(kk);
            return this.localCache[kk] = JSON.stringify(ek), ek
          }
          async _remove(kk) {
            await super._remove(kk), delete this.localCache[kk]
          }
        }
        cX.type = "LOCAL";
        const AX = cX;
        class yX extends xX {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(kk, ek) {}
          _removeListener(kk, ek) {}
        }
        yX.type = "SESSION";
        const UX = yX;
        class RX {
          constructor(kk) {
            this.eventTarget = kk, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(kk) {
            const ek = this.receivers.find((ek => ek.isListeningto(kk)));
            if (ek) return ek;
            const Ck = new RX(kk);
            return this.receivers.push(Ck), Ck
          }
          isListeningto(kk) {
            return this.eventTarget === kk
          }
          async handleEvent(kk) {
            const ek = kk,
              {
                eventId: Ck,
                eventType: Xk,
                data: Sk
              } = ek.data,
              Tk = this.handlersMap[Xk];
            if (!(null === Tk || void 0 === Tk ? void 0 : Tk.size)) return;
            ek.ports[0].postMessage({
              status: "ack",
              eventId: Ck,
              eventType: Xk
            });
            const wk = Array.from(Tk).map((async kk => kk(ek.origin, Sk))),
              ik = await
            function(kk) {
              return Promise.all(kk.map((async kk => {
                try {
                  return {
                    fulfilled: !0,
                    value: await kk
                  }
                } catch (ek) {
                  return {
                    fulfilled: !1,
                    reason: ek
                  }
                }
              })))
            }(wk);
            ek.ports[0].postMessage({
              status: "done",
              eventId: Ck,
              eventType: Xk,
              response: ik
            })
          }
          _subscribe(kk, ek) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[kk] || (this.handlersMap[kk] = new Set), this.handlersMap[kk].add(ek)
          }
          _unsubscribe(kk, ek) {
            this.handlersMap[kk] && ek && this.handlersMap[kk].delete(ek), ek && 0 !== this.handlersMap[kk].size || delete this.handlersMap[kk], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function lX() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            Ck = "";
          for (let Xk = 0; Xk < ek; Xk++) Ck += Math.floor(10 * Math.random());
          return kk + Ck
        }
        RX.receivers = [];
        class pX {
          constructor(kk) {
            this.target = kk, this.handlers = new Set
          }
          removeMessageHandler(kk) {
            kk.messageChannel && (kk.messageChannel.port1.removeEventListener("message", kk.jd), kk.messageChannel.port1.close()), this.handlers.delete(kk)
          }
          async _send(kk, ek) {
            let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const Xk = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!Xk) throw new Error("connection_unavailable");
            let Sk, Tk;
            return new Promise(((wk, ik) => {
              const Gk = lX("", 20);
              Xk.port1.start();
              const Vk = setTimeout((() => {
                ik(new Error("unsupported_event"))
              }), Ck);
              Tk = {
                messageChannel: Xk,
                jd(kk) {
                  const ek = kk;
                  if (ek.data.eventId === Gk) switch (ek.data.status) {
                    case "ack":
                      clearTimeout(Vk), Sk = setTimeout((() => {
                        ik(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(Sk), wk(ek.data.response);
                      break;
                    default:
                      clearTimeout(Vk), clearTimeout(Sk), ik(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(Tk), Xk.port1.addEventListener("message", Tk.jd), this.target.postMessage({
                eventType: kk,
                eventId: Gk,
                data: ek
              }, [Xk.port2])
            })).finally((() => {
              Tk && this.removeMessageHandler(Tk)
            }))
          }
        }

        function nX() {
          return window
        }

        function fX() {
          return "undefined" !== typeof nX().WorkerGlobalScope && "function" === typeof nX().importScripts
        }
        const ZX = "firebaseLocalStorageDb",
          aX = "firebaseLocalStorage",
          qX = "fbase_key";
        class bX {
          constructor(kk) {
            this.request = kk
          }
          toPromise() {
            return new Promise(((kk, ek) => {
              this.request.addEventListener("success", (() => {
                kk(this.request.result)
              })), this.request.addEventListener("error", (() => {
                ek(this.request.error)
              }))
            }))
          }
        }

        function rX(kk, ek) {
          return kk.transaction([aX], ek ? "readwrite" : "readonly").objectStore(aX)
        }

        function MX() {
          const kk = indexedDB.open(ZX, 1);
          return new Promise(((ek, Ck) => {
            kk.addEventListener("error", (() => {
              Ck(kk.error)
            })), kk.addEventListener("upgradeneeded", (() => {
              const ek = kk.result;
              try {
                ek.createObjectStore(aX, {
                  keyPath: qX
                })
              } catch (Xk) {
                Ck(Xk)
              }
            })), kk.addEventListener("success", (async () => {
              const Ck = kk.result;
              Ck.objectStoreNames.contains(aX) ? ek(Ck) : (Ck.close(), await
                function() {
                  const kk = indexedDB.deleteDatabase(ZX);
                  return new bX(kk).toPromise()
                }(), ek(await MX()))
            }))
          }))
        }
        async function jX(kk, ek, Ck) {
          const Xk = rX(kk, !0).put({
            [qX]: ek,
            value: Ck
          });
          return new bX(Xk).toPromise()
        }

        function LX(kk, ek) {
          const Ck = rX(kk, !0).delete(ek);
          return new bX(Ck).toPromise()
        }
        class zX {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await MX()), this.db
          }
          async _withRetries(kk) {
            let ek = 0;
            for (;;) try {
              const ek = await this._openDb();
              return await kk(ek)
            } catch (Ck) {
              if (ek++ > 3) throw Ck;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return fX() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = RX._getInstance(fX() ? self : null), this.receiver._subscribe("keyChanged", (async (kk, ek) => ({
              keyProcessed: (await this._poll()).includes(ek.key)
            }))), this.receiver._subscribe("ping", (async (kk, ek) => ["keyChanged"]))
          }
          async initializeSender() {
            var kk, ek;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (kk) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new pX(this.activeServiceWorker);
            const Ck = await this.sender._send("ping", {}, 800);
            Ck && (null === (kk = Ck[0]) || void 0 === kk ? void 0 : kk.fulfilled) && (null === (ek = Ck[0]) || void 0 === ek ? void 0 : ek.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(kk) {
            if (this.sender && this.activeServiceWorker && function() {
                var kk;
                return (null === (kk = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === kk ? void 0 : kk.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: kk
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (ek) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const kk = await MX();
              return await jX(kk, PX, "1"), await LX(kk, PX), !0
            } catch (kk) {}
            return !1
          }
          async _withPendingWrite(kk) {
            this.pendingWrites++;
            try {
              await kk()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(kk, ek) {
            return this._withPendingWrite((async () => (await this._withRetries((Ck => jX(Ck, kk, ek))), this.localCache[kk] = ek, this.notifyServiceWorker(kk))))
          }
          async _get(kk) {
            const ek = await this._withRetries((ek => async function(kk, ek) {
              const Ck = rX(kk, !1).get(ek),
                Xk = await new bX(Ck).toPromise();
              return void 0 === Xk ? null : Xk.value
            }(ek, kk)));
            return this.localCache[kk] = ek, ek
          }
          async _remove(kk) {
            return this._withPendingWrite((async () => (await this._withRetries((ek => LX(ek, kk))), delete this.localCache[kk], this.notifyServiceWorker(kk))))
          }
          async _poll() {
            const kk = await this._withRetries((kk => {
              const ek = rX(kk, !1).getAll();
              return new bX(ek).toPromise()
            }));
            if (!kk) return [];
            if (0 !== this.pendingWrites) return [];
            const ek = [],
              Ck = new Set;
            for (const {
                fbase_key: Xk,
                value: Sk
              }
              of kk) Ck.add(Xk), JSON.stringify(this.localCache[Xk]) !== JSON.stringify(Sk) && (this.notifyListeners(Xk, Sk), ek.push(Xk));
            for (const Xk of Object.keys(this.localCache)) this.localCache[Xk] && !Ck.has(Xk) && (this.notifyListeners(Xk, null), ek.push(Xk));
            return ek
          }
          notifyListeners(kk, ek) {
            this.localCache[kk] = ek;
            const Ck = this.listeners[kk];
            if (Ck)
              for (const Xk of Array.from(Ck)) Xk(ek)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(kk, ek) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[kk] || (this.listeners[kk] = new Set, this._get(kk)), this.listeners[kk].add(ek)
          }
          _removeListener(kk, ek) {
            this.listeners[kk] && (this.listeners[kk].delete(ek), 0 === this.listeners[kk].size && delete this.listeners[kk]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        zX.type = "LOCAL";
        const hX = zX;
        const DX = 1e12;
        class EX {
          constructor(kk) {
            this.auth = kk, this.counter = DX, this._widgets = new Map
          }
          render(kk, ek) {
            const Ck = this.counter;
            return this._widgets.set(Ck, new sX(kk, this.auth.name, ek || {})), this.counter++, Ck
          }
          reset(kk) {
            var ek;
            const Ck = kk || DX;
            null === (ek = this._widgets.get(Ck)) || void 0 === ek || ek.delete(), this._widgets.delete(Ck)
          }
          getResponse(kk) {
            var ek;
            const Ck = kk || DX;
            return (null === (ek = this._widgets.get(Ck)) || void 0 === ek ? void 0 : ek.getResponse()) || ""
          }
          async execute(kk) {
            var ek;
            const Ck = kk || DX;
            return null === (ek = this._widgets.get(Ck)) || void 0 === ek || ek.execute(), ""
          }
        }
        class sX {
          constructor(kk, ek, Ck) {
            this.params = Ck, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const Xk = "string" === typeof kk ? document.getElementById(kk) : kk;
            nk(Xk, "argument-error", {
              appName: ek
            }), this.container = Xk, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(kk) {
                const ek = [],
                  Ck = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let Xk = 0; Xk < kk; Xk++) ek.push(Ck.charAt(Math.floor(Math.random() * Ck.length)));
                return ek.join("")
              }(50);
              const {
                callback: kk,
                "expired-callback": ek
              } = this.params;
              if (kk) try {
                kk(this.responseToken)
              } catch (Ck) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, ek) try {
                  ek()
                } catch (Ck) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const IX = fe("rcb"),
          tX = new rk(3e4, 6e4);
        class WX {
          constructor() {
            var kk;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (kk = nX().grecaptcha) || void 0 === kk ? void 0 : kk.render)
          }
          load(kk) {
            let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return nk(function(kk) {
              return kk.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(kk)
            }(ek), kk, "argument-error"), this.shouldResolveImmediately(ek) && Re(nX().grecaptcha) ? Promise.resolve(nX().grecaptcha) : new Promise(((Ck, Sk) => {
              const Tk = nX().setTimeout((() => {
                Sk(Uk(kk, "network-request-failed"))
              }), tX.get());
              nX()[IX] = () => {
                nX().clearTimeout(Tk), delete nX()[IX];
                const Xk = nX().grecaptcha;
                if (!Xk || !Re(Xk)) return void Sk(Uk(kk, "internal-error"));
                const wk = Xk.render;
                Xk.render = (kk, ek) => {
                  const Ck = wk(kk, ek);
                  return this.counter++, Ck
                }, this.hostLanguage = ek, Ck(Xk)
              };
              ne(`https://www.google.com/recaptcha/api.js??${(0,Xk.X)({onload:IX,render:"explicit",hl:ek})}`).catch((() => {
                clearTimeout(Tk), Sk(Uk(kk, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(kk) {
            var ek;
            return !!(null === (ek = nX().grecaptcha) || void 0 === ek ? void 0 : ek.render) && (kk === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class HX {
          async load(kk) {
            return new EX(kk)
          }
          clearedOneInstance() {}
        }
        const vX = "recaptcha",
          mX = {
            theme: "light",
            type: "image"
          };
        class OX {
          constructor(kk) {
            let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, mX),
              Ck = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = ek, this.type = vX, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = re(Ck), this.isInvisible = "invisible" === this.parameters.size, nk("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const Xk = "string" === typeof kk ? document.getElementById(kk) : kk;
            nk(Xk, this.auth, "argument-error"), this.container = Xk, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new HX : new WX, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const kk = await this.render(),
              ek = this.getAssertedRecaptcha(),
              Ck = ek.getResponse(kk);
            return Ck || new Promise((Ck => {
              const Xk = kk => {
                kk && (this.tokenChangeListeners.delete(Xk), Ck(kk))
              };
              this.tokenChangeListeners.add(Xk), this.isInvisible && ek.execute(kk)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (kk) {
              return Promise.reject(kk)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((kk => {
              throw this.renderPromise = null, kk
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((kk => {
              this.container.removeChild(kk)
            }))
          }
          validateStartingState() {
            nk(!this.parameters.sitekey, this.auth, "argument-error"), nk(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), nk("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(kk) {
            return ek => {
              if (this.tokenChangeListeners.forEach((kk => kk(ek))), "function" === typeof kk) kk(ek);
              else if ("string" === typeof kk) {
                const Ck = nX()[kk];
                "function" === typeof Ck && Ck(ek)
              }
            }
          }
          assertNotDestroyed() {
            nk(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let kk = this.container;
              if (!this.isInvisible) {
                const ek = document.createElement("div");
                kk.appendChild(ek), kk = ek
              }
              this.widgetId = this.getAssertedRecaptcha().render(kk, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            nk(qk() && !fX(), this.auth, "internal-error"), await
            function() {
              let kk = null;
              return new Promise((ek => {
                "complete" !== document.readyState ? (kk = () => ek(), window.addEventListener("load", kk)) : ek()
              })).catch((ek => {
                throw kk && window.removeEventListener("load", kk), ek
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const kk = await async function(kk) {
              return (await Dk(kk, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            nk(kk, this.auth, "internal-error"), this.parameters.sitekey = kk
          }
          getAssertedRecaptcha() {
            return nk(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class gX {
          constructor(kk, ek) {
            this.verificationId = kk, this.onConfirmation = ek
          }
          confirm(kk) {
            const ek = Ne._fromVerification(this.verificationId, kk);
            return this.onConfirmation(ek)
          }
        }
        async function NX(kk, ek, Ck) {
          const Sk = re(kk),
            Tk = await kS(Sk, ek, (0, Xk.E)(Ck));
          return new gX(Tk, (kk => UC(Sk, kk)))
        }
        async function BX(kk, ek, Ck) {
          const Sk = (0, Xk.E)(kk);
          await cC(!1, Sk, "phone");
          const Tk = await kS(Sk.auth, ek, (0, Xk.E)(Ck));
          return new gX(Tk, (kk => RC(Sk, kk)))
        }
        async function FX(kk, ek, Ck) {
          const Sk = (0, Xk.E)(kk),
            Tk = await kS(Sk.auth, ek, (0, Xk.E)(Ck));
          return new gX(Tk, (kk => lC(Sk, kk)))
        }
        async function kS(kk, ek, Ck) {
          var Xk;
          const Sk = await Ck.verify();
          try {
            let Tk;
            if (nk("string" === typeof Sk, kk, "argument-error"), nk(Ck.type === vX, kk, "argument-error"), Tk = "string" === typeof ek ? {
                phoneNumber: ek
              } : ek, "session" in Tk) {
              const ek = Tk.session;
              if ("phoneNumber" in Tk) {
                nk("enroll" === ek.type, kk, "internal-error");
                const Ck = await
                function(kk, ek) {
                  return Dk(kk, "POST", "/v2/accounts/mfaEnrollment:start", hk(kk, ek))
                }(kk, {
                  idToken: ek.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: Tk.phoneNumber,
                    recaptchaToken: Sk
                  }
                });
                return Ck.phoneSessionInfo.sessionInfo
              } {
                nk("signin" === ek.type, kk, "internal-error");
                const Ck = (null === (Xk = Tk.multiFactorHint) || void 0 === Xk ? void 0 : Xk.uid) || Tk.multiFactorUid;
                nk(Ck, kk, "missing-multi-factor-info");
                const wk = await
                function(kk, ek) {
                  return Dk(kk, "POST", "/v2/accounts/mfaSignIn:start", hk(kk, ek))
                }(kk, {
                  mfaPendingCredential: ek.credential,
                  mfaEnrollmentId: Ck,
                  phoneSignInInfo: {
                    recaptchaToken: Sk
                  }
                });
                return wk.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: ek
              } = await async function(kk, ek) {
                return Dk(kk, "POST", "/v1/accounts:sendVerificationCode", hk(kk, ek))
              }(kk, {
                phoneNumber: Tk.phoneNumber,
                recaptchaToken: Sk
              });
              return ek
            }
          } finally {
            Ck._reset()
          }
        }
        async function eS(kk, ek) {
          await xC((0, Xk.E)(kk), ek)
        }
        class CS {
          constructor(kk) {
            this.providerId = CS.PROVIDER_ID, this.auth = re(kk)
          }
          verifyPhoneNumber(kk, ek) {
            return kS(this.auth, kk, (0, Xk.E)(ek))
          }
          static credential(kk, ek) {
            return Ne._fromVerification(kk, ek)
          }
          static credentialFromResult(kk) {
            const ek = kk;
            return CS.credentialFromTaggedObject(ek)
          }
          static credentialFromError(kk) {
            return CS.credentialFromTaggedObject(kk.customData || {})
          }
          static credentialFromTaggedObject(kk) {
            let {
              _tokenResponse: ek
            } = kk;
            if (!ek) return null;
            const {
              phoneNumber: Ck,
              temporaryProof: Xk
            } = ek;
            return Ck && Xk ? Ne._fromTokenResponse(Ck, Xk) : null
          }
        }

        function XS(kk, ek) {
          return ek ? Te(ek) : (nk(kk._popupRedirectResolver, kk, "argument-error"), kk._popupRedirectResolver)
        }
        CS.PROVIDER_ID = "phone", CS.PHONE_SIGN_IN_METHOD = "phone";
        class SS extends De {
          constructor(kk) {
            super("custom", "custom"), this.params = kk
          }
          _getIdTokenResponse(kk) {
            return me(kk, this._buildIdpRequest())
          }
          _linkToIdToken(kk, ek) {
            return me(kk, this._buildIdpRequest(ek))
          }
          _getReauthenticationResolver(kk) {
            return me(kk, this._buildIdpRequest())
          }
          _buildIdpRequest(kk) {
            const ek = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return kk && (ek.idToken = kk), ek
          }
        }

        function oS(kk) {
          return yC(kk.auth, new SS(kk), kk.bypassAuthState)
        }

        function TS(kk) {
          const {
            auth: ek,
            user: Ck
          } = kk;
          return nk(Ck, ek, "internal-error"), AC(Ck, new SS(kk), kk.bypassAuthState)
        }
        async function wS(kk) {
          const {
            auth: ek,
            user: Ck
          } = kk;
          return nk(Ck, ek, "internal-error"), xC(Ck, new SS(kk), kk.bypassAuthState)
        }
        class iS {
          constructor(kk, ek, Ck, Xk) {
            let Sk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = kk, this.resolver = Ck, this.user = Xk, this.bypassAuthState = Sk, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(ek) ? ek : [ek]
          }
          execute() {
            return new Promise((async (kk, ek) => {
              this.pendingPromise = {
                resolve: kk,
                reject: ek
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (Ck) {
                this.reject(Ck)
              }
            }))
          }
          async onAuthEvent(kk) {
            const {
              urlResponse: ek,
              sessionId: Ck,
              postBody: Xk,
              tenantId: Sk,
              error: Tk,
              type: wk
            } = kk;
            if (Tk) return void this.reject(Tk);
            const ik = {
              auth: this.auth,
              requestUri: ek,
              sessionId: Ck,
              tenantId: Sk || void 0,
              postBody: Xk || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(wk)(ik))
            } catch (Gk) {
              this.reject(Gk)
            }
          }
          onError(kk) {
            this.reject(kk)
          }
          getIdpTask(kk) {
            switch (kk) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return oS;
              case "linkViaPopup":
              case "linkViaRedirect":
                return wS;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return TS;
              default:
                yk(this.auth, "internal-error")
            }
          }
          resolve(kk) {
            Zk(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(kk), this.unregisterAndCleanUp()
          }
          reject(kk) {
            Zk(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(kk), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const GS = new rk(2e3, 1e4);
        async function VS(kk, ek, Ck) {
          const Xk = re(kk);
          lk(kk, ek, eC);
          const Sk = XS(Xk, Ck);
          return new uS(Xk, "signInViaPopup", ek, Sk).executeNotNull()
        }
        async function YS(kk, ek, Ck) {
          const Sk = (0, Xk.E)(kk);
          lk(Sk.auth, ek, eC);
          const Tk = XS(Sk.auth, Ck);
          return new uS(Sk.auth, "reauthViaPopup", ek, Tk, Sk).executeNotNull()
        }
        async function dS(kk, ek, Ck) {
          const Sk = (0, Xk.E)(kk);
          lk(Sk.auth, ek, eC);
          const Tk = XS(Sk.auth, Ck);
          return new uS(Sk.auth, "linkViaPopup", ek, Tk, Sk).executeNotNull()
        }
        class uS extends iS {
          constructor(kk, ek, Ck, Xk, Sk) {
            super(kk, ek, Xk, Sk), this.provider = Ck, this.authWindow = null, this.pollId = null, uS.currentPopupAction && uS.currentPopupAction.cancel(), uS.currentPopupAction = this
          }
          async executeNotNull() {
            const kk = await this.execute();
            return nk(kk, this.auth, "internal-error"), kk
          }
          async onExecution() {
            Zk(1 === this.filter.length, "Popup operations only handle one event");
            const kk = lX();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], kk), this.authWindow.associatedEvent = kk, this.resolver._originValidation(this.auth).catch((kk => {
              this.reject(kk)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (kk => {
              kk || this.reject(Uk(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var kk;
            return (null === (kk = this.authWindow) || void 0 === kk ? void 0 : kk.associatedEvent) || null
          }
          cancel() {
            this.reject(Uk(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, uS.currentPopupAction = null
          }
          pollUserCancellation() {
            const kk = () => {
              var ek, Ck;
              (null === (Ck = null === (ek = this.authWindow) || void 0 === ek ? void 0 : ek.window) || void 0 === Ck ? void 0 : Ck.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(Uk(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(kk, GS.get())
            };
            kk()
          }
        }
        uS.currentPopupAction = null;
        const KS = "pendingRedirect",
          QS = new Map;
        class JS extends iS {
          constructor(kk, ek) {
            super(kk, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], ek, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let kk = QS.get(this.auth._key());
            if (!kk) {
              try {
                const ek = await async function(kk, ek) {
                  const Ck = AS(ek),
                    Xk = cS(kk);
                  if (!await Xk._isAvailable()) return !1;
                  const Sk = "true" === await Xk._get(Ck);
                  return await Xk._remove(Ck), Sk
                }(this.resolver, this.auth) ? await super.execute() : null;
                kk = () => Promise.resolve(ek)
              } catch (ek) {
                kk = () => Promise.reject(ek)
              }
              QS.set(this.auth._key(), kk)
            }
            return this.bypassAuthState || QS.set(this.auth._key(), (() => Promise.resolve(null))), kk()
          }
          async onAuthEvent(kk) {
            if ("signInViaRedirect" === kk.type) return super.onAuthEvent(kk);
            if ("unknown" !== kk.type) {
              if (kk.eventId) {
                const ek = await this.auth._redirectUserForId(kk.eventId);
                if (ek) return this.user = ek, super.onAuthEvent(kk);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function PS(kk, ek) {
          return cS(kk)._set(AS(ek), "true")
        }

        function xS(kk, ek) {
          QS.set(kk._key(), ek)
        }

        function cS(kk) {
          return Te(kk._redirectPersistence)
        }

        function AS(kk) {
          return Ge(KS, kk.config.apiKey, kk.name)
        }

        function yS(kk, ek, Ck) {
          return async function(kk, ek, Ck) {
            const Xk = re(kk);
            lk(kk, ek, eC), await Xk._initializationPromise;
            const Sk = XS(Xk, Ck);
            return await PS(Sk, Xk), Sk._openRedirect(Xk, ek, "signInViaRedirect")
          }(kk, ek, Ck)
        }

        function US(kk, ek, Ck) {
          return async function(kk, ek, Ck) {
            const Sk = (0, Xk.E)(kk);
            lk(Sk.auth, ek, eC), await Sk.auth._initializationPromise;
            const Tk = XS(Sk.auth, Ck);
            await PS(Tk, Sk.auth);
            const wk = await nS(Sk);
            return Tk._openRedirect(Sk.auth, ek, "reauthViaRedirect", wk)
          }(kk, ek, Ck)
        }

        function RS(kk, ek, Ck) {
          return async function(kk, ek, Ck) {
            const Sk = (0, Xk.E)(kk);
            lk(Sk.auth, ek, eC), await Sk.auth._initializationPromise;
            const Tk = XS(Sk.auth, Ck);
            await cC(!1, Sk, ek.providerId), await PS(Tk, Sk.auth);
            const wk = await nS(Sk);
            return Tk._openRedirect(Sk.auth, ek, "linkViaRedirect", wk)
          }(kk, ek, Ck)
        }
        async function lS(kk, ek) {
          return await re(kk)._initializationPromise, pS(kk, ek, !1)
        }
        async function pS(kk, ek) {
          let Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const Xk = re(kk),
            Sk = XS(Xk, ek),
            Tk = new JS(Xk, Sk, Ck),
            wk = await Tk.execute();
          return wk && !Ck && (delete wk.user._redirectEventId, await Xk._persistUserIfCurrent(wk.user), await Xk._setRedirectUser(null, ek)), wk
        }
        async function nS(kk) {
          const ek = lX(`${kk.uid}:::`);
          return kk._redirectEventId = ek, await kk.auth._setRedirectUser(kk), await kk.auth._persistUserIfCurrent(kk), ek
        }
        class fS {
          constructor(kk) {
            this.auth = kk, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(kk) {
            this.consumers.add(kk), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, kk) && (this.sendToConsumer(this.queuedRedirectEvent, kk), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(kk) {
            this.consumers.delete(kk)
          }
          onEvent(kk) {
            if (this.hasEventBeenHandled(kk)) return !1;
            let ek = !1;
            return this.consumers.forEach((Ck => {
              this.isEventForConsumer(kk, Ck) && (ek = !0, this.sendToConsumer(kk, Ck), this.saveEventToCache(kk))
            })), this.hasHandledPotentialRedirect || ! function(kk) {
              switch (kk.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return aS(kk);
                default:
                  return !1
              }
            }(kk) || (this.hasHandledPotentialRedirect = !0, ek || (this.queuedRedirectEvent = kk, ek = !0)), ek
          }
          sendToConsumer(kk, ek) {
            var Ck;
            if (kk.error && !aS(kk)) {
              const Xk = (null === (Ck = kk.error.code) || void 0 === Ck ? void 0 : Ck.split("auth/")[1]) || "internal-error";
              ek.onError(Uk(this.auth, Xk))
            } else ek.onAuthEvent(kk)
          }
          isEventForConsumer(kk, ek) {
            const Ck = null === ek.eventId || !!kk.eventId && kk.eventId === ek.eventId;
            return ek.filter.includes(kk.type) && Ck
          }
          hasEventBeenHandled(kk) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(ZS(kk))
          }
          saveEventToCache(kk) {
            this.cachedEventUids.add(ZS(kk)), this.lastProcessedEventTime = Date.now()
          }
        }

        function ZS(kk) {
          return [kk.type, kk.eventId, kk.sessionId, kk.tenantId].filter((kk => kk)).join("-")
        }

        function aS(kk) {
          let {
            type: ek,
            error: Ck
          } = kk;
          return "unknown" === ek && "auth/no-auth-event" === (null === Ck || void 0 === Ck ? void 0 : Ck.code)
        }
        const qS = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          bS = /^https?/;
        async function rS(kk) {
          if (kk.config.emulator) return;
          const {
            authorizedDomains: ek
          } = await async function(kk) {
            return Dk(kk, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(kk);
          for (const Xk of ek) try {
            if (MS(Xk)) return
          } catch (Ck) {}
          yk(kk, "unauthorized-domain")
        }

        function MS(kk) {
          const ek = ak(),
            {
              protocol: Ck,
              hostname: Xk
            } = new URL(ek);
          if (kk.startsWith("chrome-extension://")) {
            const Sk = new URL(kk);
            return "" === Sk.hostname && "" === Xk ? "chrome-extension:" === Ck && kk.replace("chrome-extension://", "") === ek.replace("chrome-extension://", "") : "chrome-extension:" === Ck && Sk.hostname === Xk
          }
          if (!bS.test(Ck)) return !1;
          if (qS.test(kk)) return Xk === kk;
          const Sk = kk.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + Sk + "|" + Sk + ")$", "i").test(Xk)
        }
        const jS = new rk(3e4, 6e4);

        function LS() {
          const kk = nX().___jsl;
          if (null === kk || void 0 === kk ? void 0 : kk.H)
            for (const ek of Object.keys(kk.H))
              if (kk.H[ek].r = kk.H[ek].r || [], kk.H[ek].L = kk.H[ek].L || [], kk.H[ek].r = [...kk.H[ek].L], kk.CP)
                for (let Ck = 0; Ck < kk.CP.length; Ck++) kk.CP[Ck] = null
        }
        let zS = null;

        function hS(kk) {
          return zS = zS || function(kk) {
            return new Promise(((ek, Ck) => {
              var Xk, Sk, Tk;

              function wk() {
                LS(), gapi.load("gapi.iframes", {
                  callback: () => {
                    ek(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    LS(), Ck(Uk(kk, "network-request-failed"))
                  },
                  timeout: jS.get()
                })
              }
              if (null === (Sk = null === (Xk = nX().gapi) || void 0 === Xk ? void 0 : Xk.iframes) || void 0 === Sk ? void 0 : Sk.Iframe) ek(gapi.iframes.getContext());
              else {
                if (!(null === (Tk = nX().gapi) || void 0 === Tk ? void 0 : Tk.load)) {
                  const ek = fe("iframefcb");
                  return nX()[ek] = () => {
                    gapi.load ? wk() : Ck(Uk(kk, "network-request-failed"))
                  }, ne(`https://apis.google.com/js/api.js?onload=${ek}`).catch((kk => Ck(kk)))
                }
                wk()
              }
            })).catch((kk => {
              throw zS = null, kk
            }))
          }(kk), zS
        }
        const DS = new rk(5e3, 15e3),
          ES = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          sS = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function IS(kk) {
          const ek = kk.config;
          nk(ek.authDomain, kk, "auth-domain-config-required");
          const Ck = ek.emulator ? Mk(ek, "emulator/auth/iframe") : `https://${kk.config.authDomain}/__/auth/iframe`,
            Tk = {
              apiKey: ek.apiKey,
              appName: kk.name,
              v: Sk.h
            },
            wk = sS.get(kk.config.apiHost);
          wk && (Tk.eid = wk);
          const ik = kk._getFrameworks();
          return ik.length && (Tk.fw = ik.join(",")), `${Ck}?${(0,Xk.X)(Tk).slice(1)}`
        }
        const tS = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class WS {
          constructor(kk) {
            this.window = kk, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (kk) {}
          }
        }

        function HS(kk, ek, Ck) {
          let Sk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            Tk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const wk = Math.max((window.screen.availHeight - Tk) / 2, 0).toString(),
            ik = Math.max((window.screen.availWidth - Sk) / 2, 0).toString();
          let Gk = "";
          const Vk = Object.assign(Object.assign({}, tS), {
              width: Sk.toString(),
              height: Tk.toString(),
              top: wk,
              left: ik
            }),
            Yk = (0, Xk.H)().toLowerCase();
          Ck && (Gk = Ke(Yk) ? "_blank" : Ck), de(Yk) && (ek = ek || "http://localhost", Vk.scrollbars = "yes");
          const dk = Object.entries(Vk).reduce(((kk, ek) => {
            let [Ck, Xk] = ek;
            return `${kk}${Ck}=${Xk},`
          }), "");
          if (function() {
              var kk;
              return ce(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Xk.H)()) && !!(null === (kk = window.navigator) || void 0 === kk ? void 0 : kk.standalone)
            }(Yk) && "_self" !== Gk) return function(kk, ek) {
            const Ck = document.createElement("a");
            Ck.href = kk, Ck.target = ek;
            const Xk = document.createEvent("MouseEvent");
            Xk.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), Ck.dispatchEvent(Xk)
          }(ek || "", Gk), new WS(null);
          const uk = window.open(ek || "", Gk, dk);
          nk(uk, kk, "popup-blocked");
          try {
            uk.focus()
          } catch (Kk) {}
          return new WS(uk)
        }
        const vS = "__/auth/handler",
          mS = "emulator/auth/handler",
          OS = encodeURIComponent("fac");
        async function gS(kk, ek, Ck, Tk, wk, ik) {
            nk(kk.config.authDomain, kk, "auth-domain-config-required"), nk(kk.config.apiKey, kk, "invalid-api-key");
            const Gk = {
              apiKey: kk.config.apiKey,
              appName: kk.name,
              authType: Ck,
              redirectUrl: Tk,
              v: Sk.h,
              eventId: wk
            };
            if (ek instanceof eC) {
              ek.setDefaultLanguage(kk.languageCode), Gk.providerId = ek.providerId || "", (0, Xk.K)(ek.getCustomParameters()) || (Gk.customParameters = JSON.stringify(ek.getCustomParameters()));
              for (const [kk, ek] of Object.entries(ik || {})) Gk[kk] = ek
            }
            if (ek instanceof CC) {
              const kk = ek.getScopes().filter((kk => "" !== kk));
              kk.length > 0 && (Gk.scopes = kk.join(","))
            }
            kk.tenantId && (Gk.tid = kk.tenantId);
            const Vk = Gk;
            for (const Xk of Object.keys(Vk)) void 0 === Vk[Xk] && delete Vk[Xk];
            const Yk = await kk._getAppCheckToken(),
              dk = Yk ? `#${OS}=${encodeURIComponent(Yk)}` : "";
            return `${function(kk){let{config:ek}=kk;if(!ek.emulator)return`
            https: //${ek.authDomain}/${vS}`;return Mk(ek,mS)}(kk)}?${(0,Xk.X)(Vk).slice(1)}${dk}`}const NS="webStorageSupport";const BS=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=UX,this._completeRedirectFn=pS,this._overrideRedirectResult=xS}async _openPopup(kk,ek,Ck,Xk){var Sk;Zk(null===(Sk=this.eventManagers[kk._key()])||void 0===Sk?void 0:Sk.manager,"_initialize() not called before _openPopup()");return HS(kk,await gS(kk,ek,Ck,ak(),Xk),lX())}async _openRedirect(kk,ek,Ck,Xk){await this._originValidation(kk);return function(kk){nX().location.href=kk}(await gS(kk,ek,Ck,ak(),Xk)),new Promise((()=>{}))}_initialize(kk){const ek=kk._key();if(this.eventManagers[ek]){const{manager:kk,promise:Ck}=this.eventManagers[ek];return kk?Promise.resolve(kk):(Zk(Ck,"If manager is not set, promise should be"),Ck)}const Ck=this.initAndGetManager(kk);return this.eventManagers[ek]={promise:Ck},Ck.catch((()=>{delete this.eventManagers[ek]})),Ck}async initAndGetManager(kk){const ek=await async function(kk){const ek=await hS(kk),Ck=nX().gapi;return nk(Ck,kk,"internal-error"),ek.open({where:document.body,url:IS(kk),messageHandlersFilter:Ck.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:ES,dontclear:!0},(ek=>new Promise((async(Ck,Xk)=>{await ek.restyle({setHideOnLeave:!1});const Sk=Uk(kk,"network-request-failed"),Tk=nX().setTimeout((()=>{Xk(Sk)}),DS.get());function wk(){nX().clearTimeout(Tk),Ck(ek)}ek.ping(wk).then(wk,(()=>{Xk(Sk)}))}))))}(kk),Ck=new fS(kk);return ek.register("authEvent",(ek=>{nk(null===ek||void 0===ek?void 0:ek.authEvent,kk,"invalid-auth-event");return{status:Ck.onEvent(ek.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[kk._key()]={manager:Ck},this.iframes[kk._key()]=ek,Ck}_isIframeWebStorageSupported(kk,ek){this.iframes[kk._key()].send(NS,{type:NS},(Ck=>{var Xk;const Sk=null===(Xk=null===Ck||void 0===Ck?void 0:Ck[0])||void 0===Xk?void 0:Xk[NS];void 0!==Sk&&ek(!!Sk),yk(kk,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(kk){const ek=kk._key();return this.originValidationPromises[ek]||(this.originValidationPromises[ek]=rS(kk)),this.originValidationPromises[ek]}get _shouldInitProactively(){return Ae()||ue()||ce()}};class FS{constructor(kk){this.factorId=kk}_process(kk,ek,Ck){switch(ek.type){case"enroll":return this._finalizeEnroll(kk,ek.credential,Ck);case"signin":return this._finalizeSignIn(kk,ek.credential);default:return fk("unexpected MultiFactorSessionType")}}}class ko extends FS{constructor(kk){super("phone"),this.credential=kk}static _fromCredential(kk){return new ko(kk)}_finalizeEnroll(kk,ek,Ck){return function(kk,ek){return Dk(kk,"POST","/v2/accounts/mfaEnrollment:finalize",hk(kk,ek))}(kk,{idToken:ek,displayName:Ck,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(kk,ek){return function(kk,ek){return Dk(kk,"POST","/v2/accounts/mfaSignIn:finalize",hk(kk,ek))}(kk,{mfaPendingCredential:ek,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class eo{constructor(){}static assertion(kk){return ko._fromCredential(kk)}}eo.FACTOR_ID="phone";class Co{static assertionForEnrollment(kk,ek){return Xo._fromSecret(kk,ek)}static assertionForSignIn(kk,ek){return Xo._fromEnrollmentId(kk,ek)}static async generateSecret(kk){const ek=kk;nk("undefined"!==typeof ek.auth,"internal-error");const Ck=await(Xk=ek.auth,Sk={idToken:ek.credential,totpEnrollmentInfo:{}},Dk(Xk,"POST","/v2/accounts/mfaEnrollment:start",hk(Xk,Sk)));var Xk,Sk;return So._fromStartTotpMfaEnrollmentResponse(Ck,ek.auth)}}Co.FACTOR_ID="totp";class Xo extends FS{constructor(kk,ek,Ck){super("totp"),this.otp=kk,this.enrollmentId=ek,this.secret=Ck}static _fromSecret(kk,ek){return new Xo(ek,void 0,kk)}static _fromEnrollmentId(kk,ek){return new Xo(ek,kk)}async _finalizeEnroll(kk,ek,Ck){return nk("undefined"!==typeof this.secret,kk,"argument-error"),function(kk,ek){return Dk(kk,"POST","/v2/accounts/mfaEnrollment:finalize",hk(kk,ek))}(kk,{idToken:ek,displayName:Ck,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(kk,ek){nk(void 0!==this.enrollmentId&&void 0!==this.otp,kk,"argument-error");const Ck={verificationCode:this.otp};return function(kk,ek){return Dk(kk,"POST","/v2/accounts/mfaSignIn:finalize",hk(kk,ek))}(kk,{mfaPendingCredential:ek,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:Ck})}}class So{constructor(kk,ek,Ck,Xk,Sk,Tk,wk){this.sessionInfo=Tk,this.auth=wk,this.secretKey=kk,this.hashingAlgorithm=ek,this.codeLength=Ck,this.codeIntervalSeconds=Xk,this.enrollmentCompletionDeadline=Sk}static _fromStartTotpMfaEnrollmentResponse(kk,ek){return new So(kk.totpSessionInfo.sharedSecretKey,kk.totpSessionInfo.hashingAlgorithm,kk.totpSessionInfo.verificationCodeLength,kk.totpSessionInfo.periodSec,new Date(kk.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),kk.totpSessionInfo.sessionInfo,ek)}_makeTotpVerificationInfo(kk){return{sessionInfo:this.sessionInfo,verificationCode:kk}}generateQrCodeUrl(kk,ek){var Ck;let Xk=!1;return(oo(kk)||oo(ek))&&(Xk=!0),Xk&&(oo(kk)&&(kk=(null===(Ck=this.auth.currentUser)||void 0===Ck?void 0:Ck.email)||"unknownuser"),oo(ek)&&(ek=this.auth.name)),`otpauth://totp/${ek}:${kk}?secret=${this.secretKey}&issuer=${ek}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function oo(kk){return"undefined"===typeof kk||0===(null===kk||void 0===kk?void 0:kk.length)}var To="@firebase/auth",wo="0.23.2";class io{constructor(kk){this.auth=kk,this.internalListeners=new Map}getUid(){var kk;return this.assertAuthConfigured(),(null===(kk=this.auth.currentUser)||void 0===kk?void 0:kk.uid)||null}async getToken(kk){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(kk)}}addAuthTokenListener(kk){if(this.assertAuthConfigured(),this.internalListeners.has(kk))return;const ek=this.auth.onIdTokenChanged((ek=>{kk((null===ek||void 0===ek?void 0:ek.stsTokenManager.accessToken)||null)}));this.internalListeners.set(kk,ek),this.updateProactiveRefresh()}removeAuthTokenListener(kk){this.assertAuthConfigured();const ek=this.internalListeners.get(kk);ek&&(this.internalListeners.delete(kk),ek(),this.updateProactiveRefresh())}assertAuthConfigured(){nk(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const Go=(0,Xk.D)("authIdTokenMaxAge")||300;let Vo=null;const Yo=kk=>async ek=>{const Ck=ek&&await ek.getIdTokenResult(),Xk=Ck&&((new Date).getTime()-Date.parse(Ck.issuedAtTime))/1e3;if(Xk&&Xk>Go)return;const Sk=null===Ck||void 0===Ck?void 0:Ck.token;Vo!==Sk&&(Vo=Sk,await fetch(kk,{method:Sk?"POST":"DELETE",headers:Sk?{Authorization:`Bearer ${Sk}`}:{}}))};function uo(){let kk=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,Sk.M)();const ek=(0,Sk.D)(kk,"auth");if(ek.isInitialized())return ek.getImmediate();const Ck=je(kk,{popupRedirectResolver:BS,persistence:[hX,AX,UX]}),Tk=(0,Xk.D)("authTokenSyncURL");if(Tk){const kk=Yo(Tk);oX(Ck,kk,(()=>kk(Ck.currentUser))),SX(Ck,(ek=>kk(ek)))}const wk=(0,Xk.C)("auth");return wk&&Le(Ck,`http://${wk}`),Ck}var Ko;Ko="Browser",(0,Sk.E)(new ik.g("auth",((kk,ek)=>{let{options:Ck}=ek;const Xk=kk.getProvider("app").getImmediate(),Sk=kk.getProvider("heartbeat"),Tk=kk.getProvider("app-check-internal"),{apiKey:wk,authDomain:ik}=Xk.options;nk(wk&&!wk.includes(":"),"invalid-api-key",{appName:Xk.name});const Gk={apiKey:wk,authDomain:ik,clientPlatform:Ko,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:ye(Ko)},Vk=new be(Xk,Sk,Tk,Gk);return function(kk,ek){const Ck=(null===ek||void 0===ek?void 0:ek.persistence)||[],Xk=(Array.isArray(Ck)?Ck:[Ck]).map(Te);(null===ek||void 0===ek?void 0:ek.errorMap)&&kk._updateErrorMap(ek.errorMap),kk._initializeWithPersistence(Xk,null===ek||void 0===ek?void 0:ek.popupRedirectResolver)}(Vk,Ck),Vk}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((kk,ek,Ck)=>{kk.getProvider("auth-internal").initialize()}))),(0,Sk.E)(new ik.g("auth-internal",(kk=>(kk=>new io(kk))(re(kk.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,Sk.S)(To,wo,function(kk){switch(kk){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(Ko)),(0,Sk.S)(To,wo,"esm2017")}};Object.freeze(modules);for(const kk in modules)Object.freeze(modules[kk]);