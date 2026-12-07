/*! For license information please see c6caxy.339.96bcce12.chunk.js.LICENSE.txt */
export const id = 339;
export const ids = [339];
export const modules = {
    44728: (bb, Lb, Qb) => {
        Qb.r(Lb), Qb.d(Lb, {
          ActionCodeOperation: () => wb,
          ActionCodeURL: () => vL,
          AuthCredential: () => hL,
          AuthErrorCodes: () => ib,
          EmailAuthCredential: () => WL,
          EmailAuthProvider: () => dL,
          FacebookAuthProvider: () => YQ,
          FactorId: () => fb,
          GithubAuthProvider: () => HQ,
          GoogleAuthProvider: () => VQ,
          OAuthCredential: () => UL,
          OAuthProvider: () => QQ,
          OperationType: () => Fb,
          PhoneAuthCredential: () => nL,
          PhoneAuthProvider: () => LV,
          PhoneMultiFactorGenerator: () => bH,
          ProviderId: () => mb,
          RecaptchaVerifier: () => UY,
          SAMLAuthProvider: () => rQ,
          SignInMethod: () => Ab,
          TotpMultiFactorGenerator: () => LH,
          TotpSecret: () => YH,
          TwitterAuthProvider: () => fQ,
          applyActionCode: () => oQ,
          beforeAuthStateChanged: () => VY,
          browserLocalPersistence: () => lY,
          browserPopupRedirectResolver: () => vV,
          browserSessionPersistence: () => sY,
          checkActionCode: () => jQ,
          confirmPasswordReset: () => MQ,
          connectAuthEmulator: () => EL,
          createUserWithEmailAndPassword: () => EQ,
          debugErrorMap: () => Gb,
          deleteUser: () => mY,
          fetchSignInMethodsForEmail: () => CQ,
          getAdditionalUserInfo: () => bY,
          getAuth: () => FH,
          getIdToken: () => Wb,
          getIdTokenResult: () => Db,
          getMultiFactorResolver: () => wY,
          getRedirectResult: () => zV,
          inMemoryPersistence: () => rL,
          indexedDBLocalPersistence: () => BY,
          initializeAuth: () => IL,
          initializeRecaptchaConfig: () => QY,
          isSignInWithEmailLink: () => hQ,
          linkWithCredential: () => xQ,
          linkWithPhoneNumber: () => vY,
          linkWithPopup: () => FV,
          linkWithRedirect: () => xV,
          multiFactor: () => TY,
          onAuthStateChanged: () => HY,
          onIdTokenChanged: () => YY,
          parseActionCodeURL: () => RL,
          prodErrorMap: () => Tb,
          reauthenticateWithCredential: () => zQ,
          reauthenticateWithPhoneNumber: () => RY,
          reauthenticateWithPopup: () => AV,
          reauthenticateWithRedirect: () => sV,
          reload: () => bL,
          sendEmailVerification: () => qQ,
          sendPasswordResetEmail: () => pQ,
          sendSignInLinkToEmail: () => BQ,
          setPersistence: () => LY,
          signInAnonymously: () => wQ,
          signInWithCredential: () => sQ,
          signInWithCustomToken: () => PQ,
          signInWithEmailAndPassword: () => OQ,
          signInWithEmailLink: () => tQ,
          signInWithPhoneNumber: () => nY,
          signInWithPopup: () => mV,
          signInWithRedirect: () => NV,
          signOut: () => fY,
          unlink: () => kQ,
          updateCurrentUser: () => rY,
          updateEmail: () => yQ,
          updatePassword: () => WQ,
          updatePhoneNumber: () => bV,
          updateProfile: () => cQ,
          useDeviceLanguage: () => SY,
          verifyBeforeUpdateEmail: () => uQ,
          verifyPasswordResetCode: () => IQ
        });
        var Yb = Qb(44707),
          Vb = Qb(44695);

        function Hb(bb, Lb) {
          var Qb = {};
          for (var Yb in bb) Object.prototype.hasOwnProperty.call(bb, Yb) && Lb.indexOf(Yb) < 0 && (Qb[Yb] = bb[Yb]);
          if (null != bb && "function" === typeof Object.getOwnPropertySymbols) {
            var Vb = 0;
            for (Yb = Object.getOwnPropertySymbols(bb); Vb < Yb.length; Vb++) Lb.indexOf(Yb[Vb]) < 0 && Object.prototype.propertyIsEnumerable.call(bb, Yb[Vb]) && (Qb[Yb[Vb]] = bb[Yb[Vb]])
          }
          return Qb
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var Sb = Qb(44713),
          rb = Qb(44702);
        const fb = {
            PHONE: "phone",
            TOTP: "totp"
          },
          mb = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          Ab = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          Fb = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          wb = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function Xb() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const Gb = function() {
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
          Tb = Xb,
          kb = new Yb.h("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          ib = {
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
          ab = new Sb.f("@firebase/auth");

        function lb(bb) {
          if (ab.logLevel <= Sb.b.ERROR) {
            for (var Lb = arguments.length, Qb = new Array(Lb > 1 ? Lb - 1 : 0), Yb = 1; Yb < Lb; Yb++) Qb[Yb - 1] = arguments[Yb];
            ab.error(`Auth (${Vb.d}): ${bb}`, ...Qb)
          }
        }

        function Nb(bb) {
          for (var Lb = arguments.length, Qb = new Array(Lb > 1 ? Lb - 1 : 0), Yb = 1; Yb < Lb; Yb++) Qb[Yb - 1] = arguments[Yb];
          throw Pb(bb, ...Qb)
        }

        function sb(bb) {
          for (var Lb = arguments.length, Qb = new Array(Lb > 1 ? Lb - 1 : 0), Yb = 1; Yb < Lb; Yb++) Qb[Yb - 1] = arguments[Yb];
          return Pb(bb, ...Qb)
        }

        function xb(bb, Lb, Qb) {
          const Vb = Object.assign(Object.assign({}, Tb()), {
            [Lb]: Qb
          });
          return new Yb.h("auth", "Firebase", Vb).create(Lb, {
            appName: bb.name
          })
        }

        function zb(bb, Lb, Qb) {
          if (!(Lb instanceof Qb)) throw Qb.name !== Lb.constructor.name && Nb(bb, "argument-error"), xb(bb, "argument-error", `Type of ${Lb.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function Pb(bb) {
          for (var Lb = arguments.length, Qb = new Array(Lb > 1 ? Lb - 1 : 0), Yb = 1; Yb < Lb; Yb++) Qb[Yb - 1] = arguments[Yb];
          if ("string" !== typeof bb) {
            const Lb = Qb[0],
              Yb = [...Qb.slice(1)];
            return Yb[0] && (Yb[0].appName = bb.name), bb._errorFactory.create(Lb, ...Yb)
          }
          return kb.create(bb, ...Qb)
        }

        function gb(bb, Lb) {
          if (!bb) {
            for (var Qb = arguments.length, Yb = new Array(Qb > 2 ? Qb - 2 : 0), Vb = 2; Vb < Qb; Vb++) Yb[Vb - 2] = arguments[Vb];
            throw Pb(Lb, ...Yb)
          }
        }

        function Jb(bb) {
          const Lb = "INTERNAL ASSERTION FAILED: " + bb;
          throw lb(Lb), new Error(Lb)
        }

        function eb(bb, Lb) {
          bb || Jb(Lb)
        }

        function Kb() {
          var bb;
          return "undefined" !== typeof self && (null === (bb = self.location) || void 0 === bb ? void 0 : bb.href) || ""
        }

        function pb() {
          return "http:" === Mb() || "https:" === Mb()
        }

        function Mb() {
          var bb;
          return "undefined" !== typeof self && (null === (bb = self.location) || void 0 === bb ? void 0 : bb.protocol) || null
        }
        class ob {
          constructor(bb, Lb) {
            this.shortDelay = bb, this.longDelay = Lb, eb(Lb > bb, "Short delay should be less than long delay!"), this.isMobile = (0, Yb.Z)() || (0, Yb.$)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (pb() || (0, Yb.P)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function jb(bb, Lb) {
          eb(bb.emulator, "Emulator should always be set here");
          const {
            url: Qb
          } = bb.emulator;
          return Lb ? `${Qb}${Lb.startsWith("/")?Lb.slice(1):Lb}` : Qb
        }
        class Ib {
          static initialize(bb, Lb, Qb) {
            this.fetchImpl = bb, Lb && (this.headersImpl = Lb), Qb && (this.responseImpl = Qb)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void Jb("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void Jb("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void Jb("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const Eb = {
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
          Ob = new ob(3e4, 6e4);

        function Bb(bb, Lb) {
          return bb.tenantId && !Lb.tenantId ? Object.assign(Object.assign({}, Lb), {
            tenantId: bb.tenantId
          }) : Lb
        }
        async function hb(bb, Lb, Qb, Vb) {
          return tb(bb, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let Hb = {},
              Sb = {};
            Vb && ("GET" === Lb ? Sb = Vb : Hb = {
              body: JSON.stringify(Vb)
            });
            const rb = (0, Yb.cb)(Object.assign({
                key: bb.config.apiKey
              }, Sb)).slice(1),
              fb = await bb._getAdditionalHeaders();
            return fb["Content-Type"] = "application/json", bb.languageCode && (fb["X-Firebase-Locale"] = bb.languageCode), Ib.fetch()(qb(bb, bb.config.apiHost, Qb, rb), Object.assign({
              method: Lb,
              headers: fb,
              referrerPolicy: "no-referrer"
            }, Hb))
          }))
        }
        async function tb(bb, Lb, Qb) {
          bb._canInitEmulator = !1;
          const Vb = Object.assign(Object.assign({}, Eb), Lb);
          try {
            const Lb = new ub(bb),
              Yb = await Promise.race([Qb(), Lb.promise]);
            Lb.clearNetworkTimeout();
            const Hb = await Yb.json();
            if ("needConfirmation" in Hb) throw cb(bb, "account-exists-with-different-credential", Hb);
            if (Yb.ok && !("errorMessage" in Hb)) return Hb;
            {
              const Lb = Yb.ok ? Hb.errorMessage : Hb.error.message,
                [Qb, Sb] = Lb.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === Qb) throw cb(bb, "credential-already-in-use", Hb);
              if ("EMAIL_EXISTS" === Qb) throw cb(bb, "email-already-in-use", Hb);
              if ("USER_DISABLED" === Qb) throw cb(bb, "user-disabled", Hb);
              const rb = Vb[Qb] || Qb.toLowerCase().replace(/[_\s]+/g, "-");
              if (Sb) throw xb(bb, rb, Sb);
              Nb(bb, rb)
            }
          } catch (Hb) {
            if (Hb instanceof Yb.i) throw Hb;
            Nb(bb, "network-request-failed", {
              message: String(Hb)
            })
          }
        }
        async function Cb(bb, Lb, Qb, Yb) {
          let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const Hb = await hb(bb, Lb, Qb, Yb, Vb);
          return "mfaPendingCredential" in Hb && Nb(bb, "multi-factor-auth-required", {
            _serverResponse: Hb
          }), Hb
        }

        function qb(bb, Lb, Qb, Yb) {
          const Vb = `${Lb}${Qb}?${Yb}`;
          return bb.config.emulator ? jb(bb.config, Vb) : `${bb.config.apiScheme}://${Vb}`
        }
        class ub {
          constructor(bb) {
            this.auth = bb, this.timer = null, this.promise = new Promise(((bb, Lb) => {
              this.timer = setTimeout((() => Lb(sb(this.auth, "network-request-failed"))), Ob.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function cb(bb, Lb, Qb) {
          const Yb = {
            appName: bb.name
          };
          Qb.email && (Yb.email = Qb.email), Qb.phoneNumber && (Yb.phoneNumber = Qb.phoneNumber);
          const Vb = sb(bb, Lb, Yb);
          return Vb.customData._tokenResponse = Qb, Vb
        }

        function yb(bb) {
          if (bb) try {
            const Lb = new Date(Number(bb));
            if (!isNaN(Lb.getTime())) return Lb.toUTCString()
          } catch (Lb) {}
        }

        function Wb(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, Yb.H)(bb).getIdToken(Lb)
        }
        async function Db(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const Qb = (0, Yb.H)(bb),
            Vb = await Qb.getIdToken(Lb),
            Hb = Zb(Vb);
          gb(Hb && Hb.exp && Hb.auth_time && Hb.iat, Qb.auth, "internal-error");
          const Sb = "object" === typeof Hb.firebase ? Hb.firebase : void 0,
            rb = null === Sb || void 0 === Sb ? void 0 : Sb.sign_in_provider;
          return {
            claims: Hb,
            token: Vb,
            authTime: yb(Ub(Hb.auth_time)),
            issuedAtTime: yb(Ub(Hb.iat)),
            expirationTime: yb(Ub(Hb.exp)),
            signInProvider: rb || null,
            signInSecondFactor: (null === Sb || void 0 === Sb ? void 0 : Sb.sign_in_second_factor) || null
          }
        }

        function Ub(bb) {
          return 1e3 * Number(bb)
        }

        function Zb(bb) {
          const [Lb, Qb, Vb] = bb.split(".");
          if (void 0 === Lb || void 0 === Qb || void 0 === Vb) return lb("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const bb = (0, Yb.p)(Qb);
            return bb ? JSON.parse(bb) : (lb("Failed to decode base64 JWT payload"), null)
          } catch (Hb) {
            return lb("Caught error parsing JWT payload as JSON", null === Hb || void 0 === Hb ? void 0 : Hb.toString()), null
          }
        }
        async function nb(bb, Lb) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return Lb;
          try {
            return await Lb
          } catch (Qb) {
            throw Qb instanceof Yb.i && function(bb) {
              let {
                code: Lb
              } = bb;
              return "auth/user-disabled" === Lb || "auth/user-token-expired" === Lb
            }(Qb) && bb.auth.currentUser === bb && await bb.auth.signOut(), Qb
          }
        }
        class vb {
          constructor(bb) {
            this.user = bb, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(bb) {
            var Lb;
            if (bb) {
              const bb = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), bb
            } {
              this.errorBackoff = 3e4;
              const bb = (null !== (Lb = this.user.stsTokenManager.expirationTime) && void 0 !== Lb ? Lb : 0) - Date.now() - 3e5;
              return Math.max(0, bb)
            }
          }
          schedule() {
            let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const Lb = this.getInterval(bb);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), Lb)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (bb) {
              return void("auth/network-request-failed" === (null === bb || void 0 === bb ? void 0 : bb.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class Rb {
          constructor(bb, Lb) {
            this.createdAt = bb, this.lastLoginAt = Lb, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = yb(this.lastLoginAt), this.creationTime = yb(this.createdAt)
          }
          _copy(bb) {
            this.createdAt = bb.createdAt, this.lastLoginAt = bb.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function db(bb) {
          var Lb;
          const Qb = bb.auth,
            Yb = await bb.getIdToken(),
            Vb = await nb(bb, async function(bb, Lb) {
              return hb(bb, "POST", "/v1/accounts:lookup", Lb)
            }(Qb, {
              idToken: Yb
            }));
          gb(null === Vb || void 0 === Vb ? void 0 : Vb.users.length, Qb, "internal-error");
          const Sb = Vb.users[0];
          bb._notifyReloadListener(Sb);
          const rb = (null === (Lb = Sb.providerUserInfo) || void 0 === Lb ? void 0 : Lb.length) ? Sb.providerUserInfo.map((bb => {
            var {
              providerId: Lb
            } = bb, Qb = Hb(bb, ["providerId"]);
            return {
              providerId: Lb,
              uid: Qb.rawId || "",
              displayName: Qb.displayName || null,
              email: Qb.email || null,
              phoneNumber: Qb.phoneNumber || null,
              photoURL: Qb.photoUrl || null
            }
          })) : [];
          const fb = (mb = bb.providerData, Ab = rb, [...mb.filter((bb => !Ab.some((Lb => Lb.providerId === bb.providerId)))), ...Ab]);
          var mb, Ab;
          const Fb = bb.isAnonymous,
            wb = !(bb.email && Sb.passwordHash) && !(null === fb || void 0 === fb ? void 0 : fb.length),
            Xb = !!Fb && wb,
            Gb = {
              uid: Sb.localId,
              displayName: Sb.displayName || null,
              photoURL: Sb.photoUrl || null,
              email: Sb.email || null,
              emailVerified: Sb.emailVerified || !1,
              phoneNumber: Sb.phoneNumber || null,
              tenantId: Sb.tenantId || null,
              providerData: fb,
              metadata: new Rb(Sb.createdAt, Sb.lastLoginAt),
              isAnonymous: Xb
            };
          Object.assign(bb, Gb)
        }
        async function bL(bb) {
          const Lb = (0, Yb.H)(bb);
          await db(Lb), await Lb.auth._persistUserIfCurrent(Lb), Lb.auth._notifyListenersIfCurrent(Lb)
        }
        class LL {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(bb) {
            gb(bb.idToken, "internal-error"), gb("undefined" !== typeof bb.idToken, "internal-error"), gb("undefined" !== typeof bb.refreshToken, "internal-error");
            const Lb = "expiresIn" in bb && "undefined" !== typeof bb.expiresIn ? Number(bb.expiresIn) : function(bb) {
              const Lb = Zb(bb);
              return gb(Lb, "internal-error"), gb("undefined" !== typeof Lb.exp, "internal-error"), gb("undefined" !== typeof Lb.iat, "internal-error"), Number(Lb.exp) - Number(Lb.iat)
            }(bb.idToken);
            this.updateTokensAndExpiration(bb.idToken, bb.refreshToken, Lb)
          }
          async getToken(bb) {
            let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return gb(!this.accessToken || this.refreshToken, bb, "user-token-expired"), Lb || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(bb, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(bb, Lb) {
            const {
              accessToken: Qb,
              refreshToken: Vb,
              expiresIn: Hb
            } = await async function(bb, Lb) {
              const Qb = await tb(bb, {}, (async () => {
                const Qb = (0, Yb.cb)({
                    grant_type: "refresh_token",
                    refresh_token: Lb
                  }).slice(1),
                  {
                    tokenApiHost: Vb,
                    apiKey: Hb
                  } = bb.config,
                  Sb = qb(bb, Vb, "/v1/token", `key=${Hb}`),
                  rb = await bb._getAdditionalHeaders();
                return rb["Content-Type"] = "application/x-www-form-urlencoded", Ib.fetch()(Sb, {
                  method: "POST",
                  headers: rb,
                  body: Qb
                })
              }));
              return {
                accessToken: Qb.access_token,
                expiresIn: Qb.expires_in,
                refreshToken: Qb.refresh_token
              }
            }(bb, Lb);
            this.updateTokensAndExpiration(Qb, Vb, Number(Hb))
          }
          updateTokensAndExpiration(bb, Lb, Qb) {
            this.refreshToken = Lb || null, this.accessToken = bb || null, this.expirationTime = Date.now() + 1e3 * Qb
          }
          static fromJSON(bb, Lb) {
            const {
              refreshToken: Qb,
              accessToken: Yb,
              expirationTime: Vb
            } = Lb, Hb = new LL;
            return Qb && (gb("string" === typeof Qb, "internal-error", {
              appName: bb
            }), Hb.refreshToken = Qb), Yb && (gb("string" === typeof Yb, "internal-error", {
              appName: bb
            }), Hb.accessToken = Yb), Vb && (gb("number" === typeof Vb, "internal-error", {
              appName: bb
            }), Hb.expirationTime = Vb), Hb
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(bb) {
            this.accessToken = bb.accessToken, this.refreshToken = bb.refreshToken, this.expirationTime = bb.expirationTime
          }
          _clone() {
            return Object.assign(new LL, this.toJSON())
          }
          _performRefresh() {
            return Jb("not implemented")
          }
        }

        function QL(bb, Lb) {
          gb("string" === typeof bb || "undefined" === typeof bb, "internal-error", {
            appName: Lb
          })
        }
        class YL {
          constructor(bb) {
            var {
              uid: Lb,
              auth: Qb,
              stsTokenManager: Yb
            } = bb, Vb = Hb(bb, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new vb(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = Lb, this.auth = Qb, this.stsTokenManager = Yb, this.accessToken = Yb.accessToken, this.displayName = Vb.displayName || null, this.email = Vb.email || null, this.emailVerified = Vb.emailVerified || !1, this.phoneNumber = Vb.phoneNumber || null, this.photoURL = Vb.photoURL || null, this.isAnonymous = Vb.isAnonymous || !1, this.tenantId = Vb.tenantId || null, this.providerData = Vb.providerData ? [...Vb.providerData] : [], this.metadata = new Rb(Vb.createdAt || void 0, Vb.lastLoginAt || void 0)
          }
          async getIdToken(bb) {
            const Lb = await nb(this, this.stsTokenManager.getToken(this.auth, bb));
            return gb(Lb, this.auth, "internal-error"), this.accessToken !== Lb && (this.accessToken = Lb, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), Lb
          }
          getIdTokenResult(bb) {
            return Db(this, bb)
          }
          reload() {
            return bL(this)
          }
          _assign(bb) {
            this !== bb && (gb(this.uid === bb.uid, this.auth, "internal-error"), this.displayName = bb.displayName, this.photoURL = bb.photoURL, this.email = bb.email, this.emailVerified = bb.emailVerified, this.phoneNumber = bb.phoneNumber, this.isAnonymous = bb.isAnonymous, this.tenantId = bb.tenantId, this.providerData = bb.providerData.map((bb => Object.assign({}, bb))), this.metadata._copy(bb.metadata), this.stsTokenManager._assign(bb.stsTokenManager))
          }
          _clone(bb) {
            const Lb = new YL(Object.assign(Object.assign({}, this), {
              auth: bb,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return Lb.metadata._copy(this.metadata), Lb
          }
          _onReload(bb) {
            gb(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = bb, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(bb) {
            this.reloadListener ? this.reloadListener(bb) : this.reloadUserInfo = bb
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(bb) {
            let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              Qb = !1;
            bb.idToken && bb.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(bb), Qb = !0), Lb && await db(this), await this.auth._persistUserIfCurrent(this), Qb && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const bb = await this.getIdToken();
            return await nb(this, async function(bb, Lb) {
              return hb(bb, "POST", "/v1/accounts:delete", Lb)
            }(this.auth, {
              idToken: bb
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
              providerData: this.providerData.map((bb => Object.assign({}, bb))),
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
          static _fromJSON(bb, Lb) {
            var Qb, Yb, Vb, Hb, Sb, rb, fb, mb;
            const Ab = null !== (Qb = Lb.displayName) && void 0 !== Qb ? Qb : void 0,
              Fb = null !== (Yb = Lb.email) && void 0 !== Yb ? Yb : void 0,
              wb = null !== (Vb = Lb.phoneNumber) && void 0 !== Vb ? Vb : void 0,
              Xb = null !== (Hb = Lb.photoURL) && void 0 !== Hb ? Hb : void 0,
              Gb = null !== (Sb = Lb.tenantId) && void 0 !== Sb ? Sb : void 0,
              Tb = null !== (rb = Lb._redirectEventId) && void 0 !== rb ? rb : void 0,
              kb = null !== (fb = Lb.createdAt) && void 0 !== fb ? fb : void 0,
              ib = null !== (mb = Lb.lastLoginAt) && void 0 !== mb ? mb : void 0,
              {
                uid: ab,
                emailVerified: lb,
                isAnonymous: Nb,
                providerData: sb,
                stsTokenManager: xb
              } = Lb;
            gb(ab && xb, bb, "internal-error");
            const zb = LL.fromJSON(this.name, xb);
            gb("string" === typeof ab, bb, "internal-error"), QL(Ab, bb.name), QL(Fb, bb.name), gb("boolean" === typeof lb, bb, "internal-error"), gb("boolean" === typeof Nb, bb, "internal-error"), QL(wb, bb.name), QL(Xb, bb.name), QL(Gb, bb.name), QL(Tb, bb.name), QL(kb, bb.name), QL(ib, bb.name);
            const Pb = new YL({
              uid: ab,
              auth: bb,
              email: Fb,
              emailVerified: lb,
              displayName: Ab,
              isAnonymous: Nb,
              photoURL: Xb,
              phoneNumber: wb,
              tenantId: Gb,
              stsTokenManager: zb,
              createdAt: kb,
              lastLoginAt: ib
            });
            return sb && Array.isArray(sb) && (Pb.providerData = sb.map((bb => Object.assign({}, bb)))), Tb && (Pb._redirectEventId = Tb), Pb
          }
          static async _fromIdTokenResponse(bb, Lb) {
            let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const Yb = new LL;
            Yb.updateFromServerResponse(Lb);
            const Vb = new YL({
              uid: Lb.localId,
              auth: bb,
              stsTokenManager: Yb,
              isAnonymous: Qb
            });
            return await db(Vb), Vb
          }
        }
        const VL = new Map;

        function HL(bb) {
          eb(bb instanceof Function, "Expected a class definition");
          let Lb = VL.get(bb);
          return Lb ? (eb(Lb instanceof bb, "Instance stored in cache mismatched with class"), Lb) : (Lb = new bb, VL.set(bb, Lb), Lb)
        }
        class SL {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(bb, Lb) {
            this.storage[bb] = Lb
          }
          async _get(bb) {
            const Lb = this.storage[bb];
            return void 0 === Lb ? null : Lb
          }
          async _remove(bb) {
            delete this.storage[bb]
          }
          _addListener(bb, Lb) {}
          _removeListener(bb, Lb) {}
        }
        SL.type = "NONE";
        const rL = SL;

        function fL(bb, Lb, Qb) {
          return `firebase:${bb}:${Lb}:${Qb}`
        }
        class mL {
          constructor(bb, Lb, Qb) {
            this.persistence = bb, this.auth = Lb, this.userKey = Qb;
            const {
              config: Yb,
              name: Vb
            } = this.auth;
            this.fullUserKey = fL(this.userKey, Yb.apiKey, Vb), this.fullPersistenceKey = fL("persistence", Yb.apiKey, Vb), this.boundEventHandler = Lb._onStorageEvent.bind(Lb), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(bb) {
            return this.persistence._set(this.fullUserKey, bb.toJSON())
          }
          async getCurrentUser() {
            const bb = await this.persistence._get(this.fullUserKey);
            return bb ? YL._fromJSON(this.auth, bb) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(bb) {
            if (this.persistence === bb) return;
            const Lb = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = bb, Lb ? this.setCurrentUser(Lb) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(bb, Lb) {
            let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!Lb.length) return new mL(HL(rL), bb, Qb);
            const Yb = (await Promise.all(Lb.map((async bb => {
              if (await bb._isAvailable()) return bb
            })))).filter((bb => bb));
            let Vb = Yb[0] || HL(rL);
            const Hb = fL(Qb, bb.config.apiKey, bb.name);
            let Sb = null;
            for (const mb of Lb) try {
              const Lb = await mb._get(Hb);
              if (Lb) {
                const Qb = YL._fromJSON(bb, Lb);
                mb !== Vb && (Sb = Qb), Vb = mb;
                break
              }
            } catch (fb) {}
            const rb = Yb.filter((bb => bb._shouldAllowMigration));
            return Vb._shouldAllowMigration && rb.length ? (Vb = rb[0], Sb && await Vb._set(Hb, Sb.toJSON()), await Promise.all(Lb.map((async bb => {
              if (bb !== Vb) try {
                await bb._remove(Hb)
              } catch (fb) {}
            }))), new mL(Vb, bb, Qb)) : new mL(Vb, bb, Qb)
          }
        }

        function AL(bb) {
          const Lb = bb.toLowerCase();
          if (Lb.includes("opera/") || Lb.includes("opr/") || Lb.includes("opios/")) return "Opera";
          if (GL(Lb)) return "IEMobile";
          if (Lb.includes("msie") || Lb.includes("trident/")) return "IE";
          if (Lb.includes("edge/")) return "Edge";
          if (FL(Lb)) return "Firefox";
          if (Lb.includes("silk/")) return "Silk";
          if (kL(Lb)) return "Blackberry";
          if (iL(Lb)) return "Webos";
          if (wL(Lb)) return "Safari";
          if ((Lb.includes("chrome/") || XL(Lb)) && !Lb.includes("edge/")) return "Chrome";
          if (TL(Lb)) return "Android";
          {
            const Lb = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              Qb = bb.match(Lb);
            if (2 === (null === Qb || void 0 === Qb ? void 0 : Qb.length)) return Qb[1]
          }
          return "Other"
        }

        function FL() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Yb.L)();
          return /firefox\//i.test(bb)
        }

        function wL() {
          const bb = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Yb.L)()).toLowerCase();
          return bb.includes("safari/") && !bb.includes("chrome/") && !bb.includes("crios/") && !bb.includes("android")
        }

        function XL() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Yb.L)();
          return /crios\//i.test(bb)
        }

        function GL() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Yb.L)();
          return /iemobile/i.test(bb)
        }

        function TL() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Yb.L)();
          return /android/i.test(bb)
        }

        function kL() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Yb.L)();
          return /blackberry/i.test(bb)
        }

        function iL() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Yb.L)();
          return /webos/i.test(bb)
        }

        function aL() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Yb.L)();
          return /iphone|ipad|ipod/i.test(bb) || /macintosh/i.test(bb) && /mobile/i.test(bb)
        }

        function lL() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Yb.L)();
          return aL(bb) || TL(bb) || iL(bb) || kL(bb) || /windows phone/i.test(bb) || GL(bb)
        }

        function NL(bb) {
          let Lb, Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (bb) {
            case "Browser":
              Lb = AL((0, Yb.L)());
              break;
            case "Worker":
              Lb = `${AL((0,Yb.L)())}-${bb}`;
              break;
            default:
              Lb = bb
          }
          const Hb = Qb.length ? Qb.join(",") : "FirebaseCore-web";
          return `${Lb}/JsCore/${Vb.d}/${Hb}`
        }
        async function sL(bb, Lb) {
          return hb(bb, "GET", "/v2/recaptchaConfig", Bb(bb, Lb))
        }

        function xL(bb) {
          return void 0 !== bb && void 0 !== bb.getResponse
        }

        function zL(bb) {
          return void 0 !== bb && void 0 !== bb.enterprise
        }
        class PL {
          constructor(bb) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === bb.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = bb.recaptchaKey.split("/")[3], this.emailPasswordEnabled = bb.recaptchaEnforcementState.some((bb => "EMAIL_PASSWORD_PROVIDER" === bb.provider && "OFF" !== bb.enforcementState))
          }
        }

        function gL(bb) {
          return new Promise(((Lb, Qb) => {
            const Yb = document.createElement("script");
            Yb.setAttribute("src", bb), Yb.onload = Lb, Yb.onerror = bb => {
                const Lb = sb("internal-error");
                Lb.customData = bb, Qb(Lb)
              }, Yb.type = "text/javascript", Yb.charset = "UTF-8",
              function() {
                var bb, Lb;
                return null !== (Lb = null === (bb = document.getElementsByTagName("head")) || void 0 === bb ? void 0 : bb[0]) && void 0 !== Lb ? Lb : document
              }().appendChild(Yb)
          }))
        }

        function JL(bb) {
          return `__${bb}${Math.floor(1e6*Math.random())}`
        }
        class eL {
          constructor(bb) {
            this.type = "recaptcha-enterprise", this.auth = oL(bb)
          }
          async verify() {
            let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function Qb(Lb, Qb, Yb) {
              const Vb = window.grecaptcha;
              zL(Vb) ? Vb.enterprise.ready((() => {
                Vb.enterprise.execute(Lb, {
                  action: bb
                }).then((bb => {
                  Qb(bb)
                })).catch((() => {
                  Qb("NO_RECAPTCHA")
                }))
              })) : Yb(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((bb, Yb) => {
              (async function(bb) {
                if (!Lb) {
                  if (null == bb.tenantId && null != bb._agentRecaptchaConfig) return bb._agentRecaptchaConfig.siteKey;
                  if (null != bb.tenantId && void 0 !== bb._tenantRecaptchaConfigs[bb.tenantId]) return bb._tenantRecaptchaConfigs[bb.tenantId].siteKey
                }
                return new Promise((async (Lb, Qb) => {
                  sL(bb, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((Yb => {
                    if (void 0 !== Yb.recaptchaKey) {
                      const Qb = new PL(Yb);
                      return null == bb.tenantId ? bb._agentRecaptchaConfig = Qb : bb._tenantRecaptchaConfigs[bb.tenantId] = Qb, Lb(Qb.siteKey)
                    }
                    Qb(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((bb => {
                    Qb(bb)
                  }))
                }))
              })(this.auth).then((Vb => {
                if (!Lb && zL(window.grecaptcha)) Qb(Vb, bb, Yb);
                else {
                  if ("undefined" === typeof window) return void Yb(new Error("RecaptchaVerifier is only supported in browser"));
                  gL("https://www.google.com/recaptcha/enterprise.js?render=" + Vb).then((() => {
                    Qb(Vb, bb, Yb)
                  })).catch((bb => {
                    Yb(bb)
                  }))
                }
              })).catch((bb => {
                Yb(bb)
              }))
            }))
          }
        }
        async function KL(bb, Lb, Qb) {
          let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const Vb = new eL(bb);
          let Hb;
          try {
            Hb = await Vb.verify(Qb)
          } catch (rb) {
            Hb = await Vb.verify(Qb, !0)
          }
          const Sb = Object.assign({}, Lb);
          return Yb ? Object.assign(Sb, {
            captchaResp: Hb
          }) : Object.assign(Sb, {
            captchaResponse: Hb
          }), Object.assign(Sb, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(Sb, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), Sb
        }
        class pL {
          constructor(bb) {
            this.auth = bb, this.queue = []
          }
          pushCallback(bb, Lb) {
            const Qb = Lb => new Promise(((Qb, Yb) => {
              try {
                Qb(bb(Lb))
              } catch (Vb) {
                Yb(Vb)
              }
            }));
            Qb.onAbort = Lb, this.queue.push(Qb);
            const Yb = this.queue.length - 1;
            return () => {
              this.queue[Yb] = () => Promise.resolve()
            }
          }
          async runMiddleware(bb) {
            if (this.auth.currentUser === bb) return;
            const Lb = [];
            try {
              for (const Qb of this.queue) await Qb(bb), Qb.onAbort && Lb.push(Qb.onAbort)
            } catch (Qb) {
              Lb.reverse();
              for (const bb of Lb) try {
                bb()
              } catch (Yb) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === Qb || void 0 === Qb ? void 0 : Qb.message
              })
            }
          }
        }
        class ML {
          constructor(bb, Lb, Qb, Yb) {
            this.app = bb, this.heartbeatServiceProvider = Lb, this.appCheckServiceProvider = Qb, this.config = Yb, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new jL(this), this.idTokenSubscription = new jL(this), this.beforeStateQueue = new pL(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = kb, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = bb.name, this.clientVersion = Yb.sdkClientVersion
          }
          _initializeWithPersistence(bb, Lb) {
            return Lb && (this._popupRedirectResolver = HL(Lb)), this._initializationPromise = this.queue((async () => {
              var Qb, Yb;
              if (!this._deleted && (this.persistenceManager = await mL.create(this, bb), !this._deleted)) {
                if (null === (Qb = this._popupRedirectResolver) || void 0 === Qb ? void 0 : Qb._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (Vb) {}
                await this.initializeCurrentUser(Lb), this.lastNotifiedUid = (null === (Yb = this.currentUser) || void 0 === Yb ? void 0 : Yb.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const bb = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || bb ? this.currentUser && bb && this.currentUser.uid === bb.uid ? (this._currentUser._assign(bb), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(bb, !0) : void 0
          }
          async initializeCurrentUser(bb) {
            var Lb;
            const Qb = await this.assertedPersistence.getCurrentUser();
            let Yb = Qb,
              Vb = !1;
            if (bb && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const Qb = null === (Lb = this.redirectUser) || void 0 === Lb ? void 0 : Lb._redirectEventId,
                Hb = null === Yb || void 0 === Yb ? void 0 : Yb._redirectEventId,
                Sb = await this.tryRedirectSignIn(bb);
              Qb && Qb !== Hb || !(null === Sb || void 0 === Sb ? void 0 : Sb.user) || (Yb = Sb.user, Vb = !0)
            }
            if (!Yb) return this.directlySetCurrentUser(null);
            if (!Yb._redirectEventId) {
              if (Vb) try {
                await this.beforeStateQueue.runMiddleware(Yb)
              } catch (Hb) {
                Yb = Qb, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(Hb)))
              }
              return Yb ? this.reloadAndSetCurrentUserOrClear(Yb) : this.directlySetCurrentUser(null)
            }
            return gb(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === Yb._redirectEventId ? this.directlySetCurrentUser(Yb) : this.reloadAndSetCurrentUserOrClear(Yb)
          }
          async tryRedirectSignIn(bb) {
            let Lb = null;
            try {
              Lb = await this._popupRedirectResolver._completeRedirectFn(this, bb, !0)
            } catch (Qb) {
              await this._setRedirectUser(null)
            }
            return Lb
          }
          async reloadAndSetCurrentUserOrClear(bb) {
            try {
              await db(bb)
            } catch (Lb) {
              if ("auth/network-request-failed" !== (null === Lb || void 0 === Lb ? void 0 : Lb.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(bb)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const bb = navigator;
              return bb.languages && bb.languages[0] || bb.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(bb) {
            const Lb = bb ? (0, Yb.H)(bb) : null;
            return Lb && gb(Lb.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(Lb && Lb._clone(this))
          }
          async _updateCurrentUser(bb) {
            let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return bb && gb(this.tenantId === bb.tenantId, this, "tenant-id-mismatch"), Lb || await this.beforeStateQueue.runMiddleware(bb), this.queue((async () => {
              await this.directlySetCurrentUser(bb), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(bb) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(HL(bb))
            }))
          }
          async initializeRecaptchaConfig() {
            const bb = await sL(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              Lb = new PL(bb);
            if (null == this.tenantId ? this._agentRecaptchaConfig = Lb : this._tenantRecaptchaConfigs[this.tenantId] = Lb, Lb.emailPasswordEnabled) {
              new eL(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(bb) {
            this._errorFactory = new Yb.h("auth", "Firebase", bb())
          }
          onAuthStateChanged(bb, Lb, Qb) {
            return this.registerStateListener(this.authStateSubscription, bb, Lb, Qb)
          }
          beforeAuthStateChanged(bb, Lb) {
            return this.beforeStateQueue.pushCallback(bb, Lb)
          }
          onIdTokenChanged(bb, Lb, Qb) {
            return this.registerStateListener(this.idTokenSubscription, bb, Lb, Qb)
          }
          toJSON() {
            var bb;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (bb = this._currentUser) || void 0 === bb ? void 0 : bb.toJSON()
            }
          }
          async _setRedirectUser(bb, Lb) {
            const Qb = await this.getOrInitRedirectPersistenceManager(Lb);
            return null === bb ? Qb.removeCurrentUser() : Qb.setCurrentUser(bb)
          }
          async getOrInitRedirectPersistenceManager(bb) {
            if (!this.redirectPersistenceManager) {
              const Lb = bb && HL(bb) || this._popupRedirectResolver;
              gb(Lb, this, "argument-error"), this.redirectPersistenceManager = await mL.create(this, [HL(Lb._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(bb) {
            var Lb, Qb;
            return this._isInitialized && await this.queue((async () => {})), (null === (Lb = this._currentUser) || void 0 === Lb ? void 0 : Lb._redirectEventId) === bb ? this._currentUser : (null === (Qb = this.redirectUser) || void 0 === Qb ? void 0 : Qb._redirectEventId) === bb ? this.redirectUser : null
          }
          async _persistUserIfCurrent(bb) {
            if (bb === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(bb)))
          }
          _notifyListenersIfCurrent(bb) {
            bb === this.currentUser && this.notifyAuthListeners()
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
            var bb, Lb;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const Qb = null !== (Lb = null === (bb = this.currentUser) || void 0 === bb ? void 0 : bb.uid) && void 0 !== Lb ? Lb : null;
            this.lastNotifiedUid !== Qb && (this.lastNotifiedUid = Qb, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(bb, Lb, Qb, Yb) {
            if (this._deleted) return () => {};
            const Vb = "function" === typeof Lb ? Lb : Lb.next.bind(Lb),
              Hb = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return gb(Hb, this, "internal-error"), Hb.then((() => Vb(this.currentUser))), "function" === typeof Lb ? bb.addObserver(Lb, Qb, Yb) : bb.addObserver(Lb)
          }
          async directlySetCurrentUser(bb) {
            this.currentUser && this.currentUser !== bb && this._currentUser._stopProactiveRefresh(), bb && this.isProactiveRefreshEnabled && bb._startProactiveRefresh(), this.currentUser = bb, bb ? await this.assertedPersistence.setCurrentUser(bb) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(bb) {
            return this.operations = this.operations.then(bb, bb), this.operations
          }
          get assertedPersistence() {
            return gb(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(bb) {
            bb && !this.frameworks.includes(bb) && (this.frameworks.push(bb), this.frameworks.sort(), this.clientVersion = NL(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var bb;
            const Lb = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (Lb["X-Firebase-gmpid"] = this.app.options.appId);
            const Qb = await (null === (bb = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === bb ? void 0 : bb.getHeartbeatsHeader());
            Qb && (Lb["X-Firebase-Client"] = Qb);
            const Yb = await this._getAppCheckToken();
            return Yb && (Lb["X-Firebase-AppCheck"] = Yb), Lb
          }
          async _getAppCheckToken() {
            var bb;
            const Lb = await (null === (bb = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === bb ? void 0 : bb.getToken());
            return (null === Lb || void 0 === Lb ? void 0 : Lb.error) && function(bb) {
              if (ab.logLevel <= Sb.b.WARN) {
                for (var Lb = arguments.length, Qb = new Array(Lb > 1 ? Lb - 1 : 0), Yb = 1; Yb < Lb; Yb++) Qb[Yb - 1] = arguments[Yb];
                ab.warn(`Auth (${Vb.d}): ${bb}`, ...Qb)
              }
            }(`Error while retrieving App Check token: ${Lb.error}`), null === Lb || void 0 === Lb ? void 0 : Lb.token
          }
        }

        function oL(bb) {
          return (0, Yb.H)(bb)
        }
        class jL {
          constructor(bb) {
            this.auth = bb, this.observer = null, this.addObserver = (0, Yb.w)((bb => this.observer = bb))
          }
          get next() {
            return gb(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function IL(bb, Lb) {
          const Qb = (0, Vb.w)(bb, "auth");
          if (Qb.isInitialized()) {
            const bb = Qb.getImmediate(),
              Vb = Qb.getOptions();
            if ((0, Yb.x)(Vb, null !== Lb && void 0 !== Lb ? Lb : {})) return bb;
            Nb(bb, "already-initialized")
          }
          return Qb.initialize({
            options: Lb
          })
        }

        function EL(bb, Lb, Qb) {
          const Yb = oL(bb);
          gb(Yb._canInitEmulator, Yb, "emulator-config-failed"), gb(/^https?:\/\//.test(Lb), Yb, "invalid-emulator-scheme");
          const Vb = !!(null === Qb || void 0 === Qb ? void 0 : Qb.disableWarnings),
            Hb = OL(Lb),
            {
              host: Sb,
              port: rb
            } = function(bb) {
              const Lb = OL(bb),
                Qb = /(\/\/)?([^?#/]+)/.exec(bb.substr(Lb.length));
              if (!Qb) return {
                host: "",
                port: null
              };
              const Yb = Qb[2].split("@").pop() || "",
                Vb = /^(\[[^\]]+\])(:|$)/.exec(Yb);
              if (Vb) {
                const bb = Vb[1];
                return {
                  host: bb,
                  port: BL(Yb.substr(bb.length + 1))
                }
              } {
                const [bb, Lb] = Yb.split(":");
                return {
                  host: bb,
                  port: BL(Lb)
                }
              }
            }(Lb),
            fb = null === rb ? "" : `:${rb}`;
          Yb.config.emulator = {
            url: `${Hb}//${Sb}${fb}/`
          }, Yb.settings.appVerificationDisabledForTesting = !0, Yb.emulatorConfig = Object.freeze({
            host: Sb,
            port: rb,
            protocol: Hb.replace(":", ""),
            options: Object.freeze({
              disableWarnings: Vb
            })
          }), Vb || function() {
            function bb() {
              const bb = document.createElement("p"),
                Lb = bb.style;
              bb.innerText = "Running in emulator mode. Do not use with production credentials.", Lb.position = "fixed", Lb.width = "100%", Lb.backgroundColor = "#ffffff", Lb.border = ".1em solid #000000", Lb.color = "#b50000", Lb.bottom = "0px", Lb.left = "0px", Lb.margin = "0px", Lb.zIndex = "10000", Lb.textAlign = "center", bb.classList.add("firebase-emulator-warning"), document.body.appendChild(bb)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", bb) : bb())
          }()
        }

        function OL(bb) {
          const Lb = bb.indexOf(":");
          return Lb < 0 ? "" : bb.substr(0, Lb + 1)
        }

        function BL(bb) {
          if (!bb) return null;
          const Lb = Number(bb);
          return isNaN(Lb) ? null : Lb
        }
        class hL {
          constructor(bb, Lb) {
            this.providerId = bb, this.signInMethod = Lb
          }
          toJSON() {
            return Jb("not implemented")
          }
          _getIdTokenResponse(bb) {
            return Jb("not implemented")
          }
          _linkToIdToken(bb, Lb) {
            return Jb("not implemented")
          }
          _getReauthenticationResolver(bb) {
            return Jb("not implemented")
          }
        }
        async function tL(bb, Lb) {
          return hb(bb, "POST", "/v1/accounts:resetPassword", Bb(bb, Lb))
        }
        async function CL(bb, Lb) {
          return hb(bb, "POST", "/v1/accounts:update", Lb)
        }
        async function qL(bb, Lb) {
          return Cb(bb, "POST", "/v1/accounts:signInWithPassword", Bb(bb, Lb))
        }
        async function uL(bb, Lb) {
          return hb(bb, "POST", "/v1/accounts:sendOobCode", Bb(bb, Lb))
        }
        async function cL(bb, Lb) {
          return uL(bb, Lb)
        }
        async function yL(bb, Lb) {
          return uL(bb, Lb)
        }
        class WL extends hL {
          constructor(bb, Lb, Qb) {
            let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", Qb), this._email = bb, this._password = Lb, this._tenantId = Yb
          }
          static _fromEmailAndPassword(bb, Lb) {
            return new WL(bb, Lb, "password")
          }
          static _fromEmailAndCode(bb, Lb) {
            return new WL(bb, Lb, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(bb) {
            const Lb = "string" === typeof bb ? JSON.parse(bb) : bb;
            if ((null === Lb || void 0 === Lb ? void 0 : Lb.email) && (null === Lb || void 0 === Lb ? void 0 : Lb.password)) {
              if ("password" === Lb.signInMethod) return this._fromEmailAndPassword(Lb.email, Lb.password);
              if ("emailLink" === Lb.signInMethod) return this._fromEmailAndCode(Lb.email, Lb.password, Lb.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(bb) {
            var Lb;
            switch (this.signInMethod) {
              case "password":
                const Qb = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (Lb = bb._getRecaptchaConfig()) || void 0 === Lb ? void 0 : Lb.emailPasswordEnabled) {
                  const Lb = await KL(bb, Qb, "signInWithPassword");
                  return qL(bb, Lb)
                }
                return qL(bb, Qb).catch((async Lb => {
                  if ("auth/missing-recaptcha-token" === Lb.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const Lb = await KL(bb, Qb, "signInWithPassword");
                    return qL(bb, Lb)
                  }
                  return Promise.reject(Lb)
                }));
              case "emailLink":
                return async function(bb, Lb) {
                  return Cb(bb, "POST", "/v1/accounts:signInWithEmailLink", Bb(bb, Lb))
                }(bb, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                Nb(bb, "internal-error")
            }
          }
          async _linkToIdToken(bb, Lb) {
            switch (this.signInMethod) {
              case "password":
                return CL(bb, {
                  idToken: Lb,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(bb, Lb) {
                  return Cb(bb, "POST", "/v1/accounts:signInWithEmailLink", Bb(bb, Lb))
                }(bb, {
                  idToken: Lb,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                Nb(bb, "internal-error")
            }
          }
          _getReauthenticationResolver(bb) {
            return this._getIdTokenResponse(bb)
          }
        }
        async function DL(bb, Lb) {
          return Cb(bb, "POST", "/v1/accounts:signInWithIdp", Bb(bb, Lb))
        }
        class UL extends hL {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(bb) {
            const Lb = new UL(bb.providerId, bb.signInMethod);
            return bb.idToken || bb.accessToken ? (bb.idToken && (Lb.idToken = bb.idToken), bb.accessToken && (Lb.accessToken = bb.accessToken), bb.nonce && !bb.pendingToken && (Lb.nonce = bb.nonce), bb.pendingToken && (Lb.pendingToken = bb.pendingToken)) : bb.oauthToken && bb.oauthTokenSecret ? (Lb.accessToken = bb.oauthToken, Lb.secret = bb.oauthTokenSecret) : Nb("argument-error"), Lb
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
          static fromJSON(bb) {
            const Lb = "string" === typeof bb ? JSON.parse(bb) : bb,
              {
                providerId: Qb,
                signInMethod: Yb
              } = Lb,
              Vb = Hb(Lb, ["providerId", "signInMethod"]);
            if (!Qb || !Yb) return null;
            const Sb = new UL(Qb, Yb);
            return Sb.idToken = Vb.idToken || void 0, Sb.accessToken = Vb.accessToken || void 0, Sb.secret = Vb.secret, Sb.nonce = Vb.nonce, Sb.pendingToken = Vb.pendingToken || null, Sb
          }
          _getIdTokenResponse(bb) {
            return DL(bb, this.buildRequest())
          }
          _linkToIdToken(bb, Lb) {
            const Qb = this.buildRequest();
            return Qb.idToken = Lb, DL(bb, Qb)
          }
          _getReauthenticationResolver(bb) {
            const Lb = this.buildRequest();
            return Lb.autoCreate = !1, DL(bb, Lb)
          }
          buildRequest() {
            const bb = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) bb.pendingToken = this.pendingToken;
            else {
              const Lb = {};
              this.idToken && (Lb.id_token = this.idToken), this.accessToken && (Lb.access_token = this.accessToken), this.secret && (Lb.oauth_token_secret = this.secret), Lb.providerId = this.providerId, this.nonce && !this.pendingToken && (Lb.nonce = this.nonce), bb.postBody = (0, Yb.cb)(Lb)
            }
            return bb
          }
        }
        const ZL = {
          USER_NOT_FOUND: "user-not-found"
        };
        class nL extends hL {
          constructor(bb) {
            super("phone", "phone"), this.params = bb
          }
          static _fromVerification(bb, Lb) {
            return new nL({
              verificationId: bb,
              verificationCode: Lb
            })
          }
          static _fromTokenResponse(bb, Lb) {
            return new nL({
              phoneNumber: bb,
              temporaryProof: Lb
            })
          }
          _getIdTokenResponse(bb) {
            return async function(bb, Lb) {
              return Cb(bb, "POST", "/v1/accounts:signInWithPhoneNumber", Bb(bb, Lb))
            }(bb, this._makeVerificationRequest())
          }
          _linkToIdToken(bb, Lb) {
            return async function(bb, Lb) {
              const Qb = await Cb(bb, "POST", "/v1/accounts:signInWithPhoneNumber", Bb(bb, Lb));
              if (Qb.temporaryProof) throw cb(bb, "account-exists-with-different-credential", Qb);
              return Qb
            }(bb, Object.assign({
              idToken: Lb
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(bb) {
            return async function(bb, Lb) {
              return Cb(bb, "POST", "/v1/accounts:signInWithPhoneNumber", Bb(bb, Object.assign(Object.assign({}, Lb), {
                operation: "REAUTH"
              })), ZL)
            }(bb, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: bb,
              phoneNumber: Lb,
              verificationId: Qb,
              verificationCode: Yb
            } = this.params;
            return bb && Lb ? {
              temporaryProof: bb,
              phoneNumber: Lb
            } : {
              sessionInfo: Qb,
              code: Yb
            }
          }
          toJSON() {
            const bb = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (bb.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (bb.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (bb.verificationCode = this.params.verificationCode), this.params.verificationId && (bb.verificationId = this.params.verificationId), bb
          }
          static fromJSON(bb) {
            "string" === typeof bb && (bb = JSON.parse(bb));
            const {
              verificationId: Lb,
              verificationCode: Qb,
              phoneNumber: Yb,
              temporaryProof: Vb
            } = bb;
            return Qb || Lb || Yb || Vb ? new nL({
              verificationId: Lb,
              verificationCode: Qb,
              phoneNumber: Yb,
              temporaryProof: Vb
            }) : null
          }
        }
        class vL {
          constructor(bb) {
            var Lb, Qb, Vb, Hb, Sb, rb;
            const fb = (0, Yb.bb)((0, Yb.z)(bb)),
              mb = null !== (Lb = fb.apiKey) && void 0 !== Lb ? Lb : null,
              Ab = null !== (Qb = fb.oobCode) && void 0 !== Qb ? Qb : null,
              Fb = function(bb) {
                switch (bb) {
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
              }(null !== (Vb = fb.mode) && void 0 !== Vb ? Vb : null);
            gb(mb && Ab && Fb, "argument-error"), this.apiKey = mb, this.operation = Fb, this.code = Ab, this.continueUrl = null !== (Hb = fb.continueUrl) && void 0 !== Hb ? Hb : null, this.languageCode = null !== (Sb = fb.languageCode) && void 0 !== Sb ? Sb : null, this.tenantId = null !== (rb = fb.tenantId) && void 0 !== rb ? rb : null
          }
          static parseLink(bb) {
            const Lb = function(bb) {
              const Lb = (0, Yb.bb)((0, Yb.z)(bb)).link,
                Qb = Lb ? (0, Yb.bb)((0, Yb.z)(Lb)).deep_link_id : null,
                Vb = (0, Yb.bb)((0, Yb.z)(bb)).deep_link_id;
              return (Vb ? (0, Yb.bb)((0, Yb.z)(Vb)).link : null) || Vb || Qb || Lb || bb
            }(bb);
            try {
              return new vL(Lb)
            } catch (Qb) {
              return null
            }
          }
        }

        function RL(bb) {
          return vL.parseLink(bb)
        }
        class dL {
          constructor() {
            this.providerId = dL.PROVIDER_ID
          }
          static credential(bb, Lb) {
            return WL._fromEmailAndPassword(bb, Lb)
          }
          static credentialWithLink(bb, Lb) {
            const Qb = vL.parseLink(Lb);
            return gb(Qb, "argument-error"), WL._fromEmailAndCode(bb, Qb.code, Qb.tenantId)
          }
        }
        dL.PROVIDER_ID = "password", dL.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", dL.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class bQ {
          constructor(bb) {
            this.providerId = bb, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(bb) {
            this.defaultLanguageCode = bb
          }
          setCustomParameters(bb) {
            return this.customParameters = bb, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class LQ extends bQ {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(bb) {
            return this.scopes.includes(bb) || this.scopes.push(bb), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class QQ extends LQ {
          static credentialFromJSON(bb) {
            const Lb = "string" === typeof bb ? JSON.parse(bb) : bb;
            return gb("providerId" in Lb && "signInMethod" in Lb, "argument-error"), UL._fromParams(Lb)
          }
          credential(bb) {
            return this._credential(Object.assign(Object.assign({}, bb), {
              nonce: bb.rawNonce
            }))
          }
          _credential(bb) {
            return gb(bb.idToken || bb.accessToken, "argument-error"), UL._fromParams(Object.assign(Object.assign({}, bb), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(bb) {
            return QQ.oauthCredentialFromTaggedObject(bb)
          }
          static credentialFromError(bb) {
            return QQ.oauthCredentialFromTaggedObject(bb.customData || {})
          }
          static oauthCredentialFromTaggedObject(bb) {
            let {
              _tokenResponse: Lb
            } = bb;
            if (!Lb) return null;
            const {
              oauthIdToken: Qb,
              oauthAccessToken: Yb,
              oauthTokenSecret: Vb,
              pendingToken: Hb,
              nonce: Sb,
              providerId: rb
            } = Lb;
            if (!Yb && !Vb && !Qb && !Hb) return null;
            if (!rb) return null;
            try {
              return new QQ(rb)._credential({
                idToken: Qb,
                accessToken: Yb,
                nonce: Sb,
                pendingToken: Hb
              })
            } catch (fb) {
              return null
            }
          }
        }
        class YQ extends LQ {
          constructor() {
            super("facebook.com")
          }
          static credential(bb) {
            return UL._fromParams({
              providerId: YQ.PROVIDER_ID,
              signInMethod: YQ.FACEBOOK_SIGN_IN_METHOD,
              accessToken: bb
            })
          }
          static credentialFromResult(bb) {
            return YQ.credentialFromTaggedObject(bb)
          }
          static credentialFromError(bb) {
            return YQ.credentialFromTaggedObject(bb.customData || {})
          }
          static credentialFromTaggedObject(bb) {
            let {
              _tokenResponse: Lb
            } = bb;
            if (!Lb || !("oauthAccessToken" in Lb)) return null;
            if (!Lb.oauthAccessToken) return null;
            try {
              return YQ.credential(Lb.oauthAccessToken)
            } catch (Qb) {
              return null
            }
          }
        }
        YQ.FACEBOOK_SIGN_IN_METHOD = "facebook.com", YQ.PROVIDER_ID = "facebook.com";
        class VQ extends LQ {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(bb, Lb) {
            return UL._fromParams({
              providerId: VQ.PROVIDER_ID,
              signInMethod: VQ.GOOGLE_SIGN_IN_METHOD,
              idToken: bb,
              accessToken: Lb
            })
          }
          static credentialFromResult(bb) {
            return VQ.credentialFromTaggedObject(bb)
          }
          static credentialFromError(bb) {
            return VQ.credentialFromTaggedObject(bb.customData || {})
          }
          static credentialFromTaggedObject(bb) {
            let {
              _tokenResponse: Lb
            } = bb;
            if (!Lb) return null;
            const {
              oauthIdToken: Qb,
              oauthAccessToken: Yb
            } = Lb;
            if (!Qb && !Yb) return null;
            try {
              return VQ.credential(Qb, Yb)
            } catch (Vb) {
              return null
            }
          }
        }
        VQ.GOOGLE_SIGN_IN_METHOD = "google.com", VQ.PROVIDER_ID = "google.com";
        class HQ extends LQ {
          constructor() {
            super("github.com")
          }
          static credential(bb) {
            return UL._fromParams({
              providerId: HQ.PROVIDER_ID,
              signInMethod: HQ.GITHUB_SIGN_IN_METHOD,
              accessToken: bb
            })
          }
          static credentialFromResult(bb) {
            return HQ.credentialFromTaggedObject(bb)
          }
          static credentialFromError(bb) {
            return HQ.credentialFromTaggedObject(bb.customData || {})
          }
          static credentialFromTaggedObject(bb) {
            let {
              _tokenResponse: Lb
            } = bb;
            if (!Lb || !("oauthAccessToken" in Lb)) return null;
            if (!Lb.oauthAccessToken) return null;
            try {
              return HQ.credential(Lb.oauthAccessToken)
            } catch (Qb) {
              return null
            }
          }
        }
        HQ.GITHUB_SIGN_IN_METHOD = "github.com", HQ.PROVIDER_ID = "github.com";
        class SQ extends hL {
          constructor(bb, Lb) {
            super(bb, bb), this.pendingToken = Lb
          }
          _getIdTokenResponse(bb) {
            return DL(bb, this.buildRequest())
          }
          _linkToIdToken(bb, Lb) {
            const Qb = this.buildRequest();
            return Qb.idToken = Lb, DL(bb, Qb)
          }
          _getReauthenticationResolver(bb) {
            const Lb = this.buildRequest();
            return Lb.autoCreate = !1, DL(bb, Lb)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(bb) {
            const Lb = "string" === typeof bb ? JSON.parse(bb) : bb,
              {
                providerId: Qb,
                signInMethod: Yb,
                pendingToken: Vb
              } = Lb;
            return Qb && Yb && Vb && Qb === Yb ? new SQ(Qb, Vb) : null
          }
          static _create(bb, Lb) {
            return new SQ(bb, Lb)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class rQ extends bQ {
          constructor(bb) {
            gb(bb.startsWith("saml."), "argument-error"), super(bb)
          }
          static credentialFromResult(bb) {
            return rQ.samlCredentialFromTaggedObject(bb)
          }
          static credentialFromError(bb) {
            return rQ.samlCredentialFromTaggedObject(bb.customData || {})
          }
          static credentialFromJSON(bb) {
            const Lb = SQ.fromJSON(bb);
            return gb(Lb, "argument-error"), Lb
          }
          static samlCredentialFromTaggedObject(bb) {
            let {
              _tokenResponse: Lb
            } = bb;
            if (!Lb) return null;
            const {
              pendingToken: Qb,
              providerId: Yb
            } = Lb;
            if (!Qb || !Yb) return null;
            try {
              return SQ._create(Yb, Qb)
            } catch (Vb) {
              return null
            }
          }
        }
        class fQ extends LQ {
          constructor() {
            super("twitter.com")
          }
          static credential(bb, Lb) {
            return UL._fromParams({
              providerId: fQ.PROVIDER_ID,
              signInMethod: fQ.TWITTER_SIGN_IN_METHOD,
              oauthToken: bb,
              oauthTokenSecret: Lb
            })
          }
          static credentialFromResult(bb) {
            return fQ.credentialFromTaggedObject(bb)
          }
          static credentialFromError(bb) {
            return fQ.credentialFromTaggedObject(bb.customData || {})
          }
          static credentialFromTaggedObject(bb) {
            let {
              _tokenResponse: Lb
            } = bb;
            if (!Lb) return null;
            const {
              oauthAccessToken: Qb,
              oauthTokenSecret: Yb
            } = Lb;
            if (!Qb || !Yb) return null;
            try {
              return fQ.credential(Qb, Yb)
            } catch (Vb) {
              return null
            }
          }
        }
        async function mQ(bb, Lb) {
          return Cb(bb, "POST", "/v1/accounts:signUp", Bb(bb, Lb))
        }
        fQ.TWITTER_SIGN_IN_METHOD = "twitter.com", fQ.PROVIDER_ID = "twitter.com";
        class AQ {
          constructor(bb) {
            this.user = bb.user, this.providerId = bb.providerId, this._tokenResponse = bb._tokenResponse, this.operationType = bb.operationType
          }
          static async _fromIdTokenResponse(bb, Lb, Qb) {
            let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const Vb = await YL._fromIdTokenResponse(bb, Qb, Yb),
              Hb = FQ(Qb);
            return new AQ({
              user: Vb,
              providerId: Hb,
              _tokenResponse: Qb,
              operationType: Lb
            })
          }
          static async _forOperation(bb, Lb, Qb) {
            await bb._updateTokensIfNecessary(Qb, !0);
            const Yb = FQ(Qb);
            return new AQ({
              user: bb,
              providerId: Yb,
              _tokenResponse: Qb,
              operationType: Lb
            })
          }
        }

        function FQ(bb) {
          return bb.providerId ? bb.providerId : "phoneNumber" in bb ? "phone" : null
        }
        async function wQ(bb) {
          var Lb;
          const Qb = oL(bb);
          if (await Qb._initializationPromise, null === (Lb = Qb.currentUser) || void 0 === Lb ? void 0 : Lb.isAnonymous) return new AQ({
            user: Qb.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const Yb = await mQ(Qb, {
              returnSecureToken: !0
            }),
            Vb = await AQ._fromIdTokenResponse(Qb, "signIn", Yb, !0);
          return await Qb._updateCurrentUser(Vb.user), Vb
        }
        class XQ extends Yb.i {
          constructor(bb, Lb, Qb, Yb) {
            var Vb;
            super(Lb.code, Lb.message), this.operationType = Qb, this.user = Yb, Object.setPrototypeOf(this, XQ.prototype), this.customData = {
              appName: bb.name,
              tenantId: null !== (Vb = bb.tenantId) && void 0 !== Vb ? Vb : void 0,
              _serverResponse: Lb.customData._serverResponse,
              operationType: Qb
            }
          }
          static _fromErrorAndOperation(bb, Lb, Qb, Yb) {
            return new XQ(bb, Lb, Qb, Yb)
          }
        }

        function GQ(bb, Lb, Qb, Yb) {
          return ("reauthenticate" === Lb ? Qb._getReauthenticationResolver(bb) : Qb._getIdTokenResponse(bb)).catch((Qb => {
            if ("auth/multi-factor-auth-required" === Qb.code) throw XQ._fromErrorAndOperation(bb, Qb, Lb, Yb);
            throw Qb
          }))
        }

        function TQ(bb) {
          return new Set(bb.map((bb => {
            let {
              providerId: Lb
            } = bb;
            return Lb
          })).filter((bb => !!bb)))
        }
        async function kQ(bb, Lb) {
          const Qb = (0, Yb.H)(bb);
          await aQ(!0, Qb, Lb);
          const {
            providerUserInfo: Vb
          } = await async function(bb, Lb) {
            return hb(bb, "POST", "/v1/accounts:update", Lb)
          }(Qb.auth, {
            idToken: await Qb.getIdToken(),
            deleteProvider: [Lb]
          }), Hb = TQ(Vb || []);
          return Qb.providerData = Qb.providerData.filter((bb => Hb.has(bb.providerId))), Hb.has("phone") || (Qb.phoneNumber = null), await Qb.auth._persistUserIfCurrent(Qb), Qb
        }
        async function iQ(bb, Lb) {
          let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const Yb = await nb(bb, Lb._linkToIdToken(bb.auth, await bb.getIdToken()), Qb);
          return AQ._forOperation(bb, "link", Yb)
        }
        async function aQ(bb, Lb, Qb) {
          await db(Lb);
          const Yb = !1 === bb ? "provider-already-linked" : "no-such-provider";
          gb(TQ(Lb.providerData).has(Qb) === bb, Lb.auth, Yb)
        }
        async function lQ(bb, Lb) {
          let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: Yb
          } = bb, Vb = "reauthenticate";
          try {
            const Hb = await nb(bb, GQ(Yb, Vb, Lb, bb), Qb);
            gb(Hb.idToken, Yb, "internal-error");
            const Sb = Zb(Hb.idToken);
            gb(Sb, Yb, "internal-error");
            const {
              sub: rb
            } = Sb;
            return gb(bb.uid === rb, Yb, "user-mismatch"), AQ._forOperation(bb, Vb, Hb)
          } catch (Hb) {
            throw "auth/user-not-found" === (null === Hb || void 0 === Hb ? void 0 : Hb.code) && Nb(Yb, "user-mismatch"), Hb
          }
        }
        async function NQ(bb, Lb) {
          let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const Yb = "signIn",
            Vb = await GQ(bb, Yb, Lb),
            Hb = await AQ._fromIdTokenResponse(bb, Yb, Vb);
          return Qb || await bb._updateCurrentUser(Hb.user), Hb
        }
        async function sQ(bb, Lb) {
          return NQ(oL(bb), Lb)
        }
        async function xQ(bb, Lb) {
          const Qb = (0, Yb.H)(bb);
          return await aQ(!1, Qb, Lb.providerId), iQ(Qb, Lb)
        }
        async function zQ(bb, Lb) {
          return lQ((0, Yb.H)(bb), Lb)
        }
        async function PQ(bb, Lb) {
          const Qb = oL(bb),
            Yb = await async function(bb, Lb) {
              return Cb(bb, "POST", "/v1/accounts:signInWithCustomToken", Bb(bb, Lb))
            }(Qb, {
              token: Lb,
              returnSecureToken: !0
            }), Vb = await AQ._fromIdTokenResponse(Qb, "signIn", Yb);
          return await Qb._updateCurrentUser(Vb.user), Vb
        }
        class gQ {
          constructor(bb, Lb) {
            this.factorId = bb, this.uid = Lb.mfaEnrollmentId, this.enrollmentTime = new Date(Lb.enrolledAt).toUTCString(), this.displayName = Lb.displayName
          }
          static _fromServerResponse(bb, Lb) {
            return "phoneInfo" in Lb ? JQ._fromServerResponse(bb, Lb) : "totpInfo" in Lb ? eQ._fromServerResponse(bb, Lb) : Nb(bb, "internal-error")
          }
        }
        class JQ extends gQ {
          constructor(bb) {
            super("phone", bb), this.phoneNumber = bb.phoneInfo
          }
          static _fromServerResponse(bb, Lb) {
            return new JQ(Lb)
          }
        }
        class eQ extends gQ {
          constructor(bb) {
            super("totp", bb)
          }
          static _fromServerResponse(bb, Lb) {
            return new eQ(Lb)
          }
        }

        function KQ(bb, Lb, Qb) {
          var Yb;
          gb((null === (Yb = Qb.url) || void 0 === Yb ? void 0 : Yb.length) > 0, bb, "invalid-continue-uri"), gb("undefined" === typeof Qb.dynamicLinkDomain || Qb.dynamicLinkDomain.length > 0, bb, "invalid-dynamic-link-domain"), Lb.continueUrl = Qb.url, Lb.dynamicLinkDomain = Qb.dynamicLinkDomain, Lb.canHandleCodeInApp = Qb.handleCodeInApp, Qb.iOS && (gb(Qb.iOS.bundleId.length > 0, bb, "missing-ios-bundle-id"), Lb.iOSBundleId = Qb.iOS.bundleId), Qb.android && (gb(Qb.android.packageName.length > 0, bb, "missing-android-pkg-name"), Lb.androidInstallApp = Qb.android.installApp, Lb.androidMinimumVersionCode = Qb.android.minimumVersion, Lb.androidPackageName = Qb.android.packageName)
        }
        async function pQ(bb, Lb, Qb) {
          var Yb;
          const Vb = oL(bb),
            Hb = {
              requestType: "PASSWORD_RESET",
              email: Lb,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (Yb = Vb._getRecaptchaConfig()) || void 0 === Yb ? void 0 : Yb.emailPasswordEnabled) {
            const bb = await KL(Vb, Hb, "getOobCode", !0);
            Qb && KQ(Vb, bb, Qb), await cL(Vb, bb)
          } else Qb && KQ(Vb, Hb, Qb), await cL(Vb, Hb).catch((async bb => {
            if ("auth/missing-recaptcha-token" !== bb.code) return Promise.reject(bb);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const bb = await KL(Vb, Hb, "getOobCode", !0);
              Qb && KQ(Vb, bb, Qb), await cL(Vb, bb)
            }
          }))
        }
        async function MQ(bb, Lb, Qb) {
          await tL((0, Yb.H)(bb), {
            oobCode: Lb,
            newPassword: Qb
          })
        }
        async function oQ(bb, Lb) {
          await async function(bb, Lb) {
            return hb(bb, "POST", "/v1/accounts:update", Bb(bb, Lb))
          }((0, Yb.H)(bb), {
            oobCode: Lb
          })
        }
        async function jQ(bb, Lb) {
          const Qb = (0, Yb.H)(bb),
            Vb = await tL(Qb, {
              oobCode: Lb
            }),
            Hb = Vb.requestType;
          switch (gb(Hb, Qb, "internal-error"), Hb) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              gb(Vb.newEmail, Qb, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              gb(Vb.mfaInfo, Qb, "internal-error");
            default:
              gb(Vb.email, Qb, "internal-error")
          }
          let Sb = null;
          return Vb.mfaInfo && (Sb = gQ._fromServerResponse(oL(Qb), Vb.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === Vb.requestType ? Vb.newEmail : Vb.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === Vb.requestType ? Vb.email : Vb.newEmail) || null,
              multiFactorInfo: Sb
            },
            operation: Hb
          }
        }
        async function IQ(bb, Lb) {
          const {
            data: Qb
          } = await jQ((0, Yb.H)(bb), Lb);
          return Qb.email
        }
        async function EQ(bb, Lb, Qb) {
          var Yb;
          const Vb = oL(bb),
            Hb = {
              returnSecureToken: !0,
              email: Lb,
              password: Qb,
              clientType: "CLIENT_TYPE_WEB"
            };
          let Sb;
          if (null === (Yb = Vb._getRecaptchaConfig()) || void 0 === Yb ? void 0 : Yb.emailPasswordEnabled) {
            const bb = await KL(Vb, Hb, "signUpPassword");
            Sb = mQ(Vb, bb)
          } else Sb = mQ(Vb, Hb).catch((async bb => {
            if ("auth/missing-recaptcha-token" === bb.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const bb = await KL(Vb, Hb, "signUpPassword");
              return mQ(Vb, bb)
            }
            return Promise.reject(bb)
          }));
          const rb = await Sb.catch((bb => Promise.reject(bb))),
            fb = await AQ._fromIdTokenResponse(Vb, "signIn", rb);
          return await Vb._updateCurrentUser(fb.user), fb
        }

        function OQ(bb, Lb, Qb) {
          return sQ((0, Yb.H)(bb), dL.credential(Lb, Qb))
        }
        async function BQ(bb, Lb, Qb) {
          var Yb;
          const Vb = oL(bb),
            Hb = {
              requestType: "EMAIL_SIGNIN",
              email: Lb,
              clientType: "CLIENT_TYPE_WEB"
            };

          function Sb(bb, Lb) {
            gb(Lb.handleCodeInApp, Vb, "argument-error"), Lb && KQ(Vb, bb, Lb)
          }
          if (null === (Yb = Vb._getRecaptchaConfig()) || void 0 === Yb ? void 0 : Yb.emailPasswordEnabled) {
            const bb = await KL(Vb, Hb, "getOobCode", !0);
            Sb(bb, Qb), await yL(Vb, bb)
          } else Sb(Hb, Qb), await yL(Vb, Hb).catch((async bb => {
            if ("auth/missing-recaptcha-token" !== bb.code) return Promise.reject(bb);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const bb = await KL(Vb, Hb, "getOobCode", !0);
              Sb(bb, Qb), await yL(Vb, bb)
            }
          }))
        }

        function hQ(bb, Lb) {
          const Qb = vL.parseLink(Lb);
          return "EMAIL_SIGNIN" === (null === Qb || void 0 === Qb ? void 0 : Qb.operation)
        }
        async function tQ(bb, Lb, Qb) {
          const Vb = (0, Yb.H)(bb),
            Hb = dL.credentialWithLink(Lb, Qb || Kb());
          return gb(Hb._tenantId === (Vb.tenantId || null), Vb, "tenant-id-mismatch"), sQ(Vb, Hb)
        }
        async function CQ(bb, Lb) {
          const Qb = {
              identifier: Lb,
              continueUri: pb() ? Kb() : "http://localhost"
            },
            {
              signinMethods: Vb
            } = await async function(bb, Lb) {
              return hb(bb, "POST", "/v1/accounts:createAuthUri", Bb(bb, Lb))
            }((0, Yb.H)(bb), Qb);
          return Vb || []
        }
        async function qQ(bb, Lb) {
          const Qb = (0, Yb.H)(bb),
            Vb = {
              requestType: "VERIFY_EMAIL",
              idToken: await bb.getIdToken()
            };
          Lb && KQ(Qb.auth, Vb, Lb);
          const {
            email: Hb
          } = await async function(bb, Lb) {
            return uL(bb, Lb)
          }(Qb.auth, Vb);
          Hb !== bb.email && await bb.reload()
        }
        async function uQ(bb, Lb, Qb) {
          const Vb = (0, Yb.H)(bb),
            Hb = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await bb.getIdToken(),
              newEmail: Lb
            };
          Qb && KQ(Vb.auth, Hb, Qb);
          const {
            email: Sb
          } = await async function(bb, Lb) {
            return uL(bb, Lb)
          }(Vb.auth, Hb);
          Sb !== bb.email && await bb.reload()
        }
        async function cQ(bb, Lb) {
          let {
            displayName: Qb,
            photoURL: Vb
          } = Lb;
          if (void 0 === Qb && void 0 === Vb) return;
          const Hb = (0, Yb.H)(bb),
            Sb = {
              idToken: await Hb.getIdToken(),
              displayName: Qb,
              photoUrl: Vb,
              returnSecureToken: !0
            },
            rb = await nb(Hb, async function(bb, Lb) {
              return hb(bb, "POST", "/v1/accounts:update", Lb)
            }(Hb.auth, Sb));
          Hb.displayName = rb.displayName || null, Hb.photoURL = rb.photoUrl || null;
          const fb = Hb.providerData.find((bb => {
            let {
              providerId: Lb
            } = bb;
            return "password" === Lb
          }));
          fb && (fb.displayName = Hb.displayName, fb.photoURL = Hb.photoURL), await Hb._updateTokensIfNecessary(rb)
        }

        function yQ(bb, Lb) {
          return DQ((0, Yb.H)(bb), Lb, null)
        }

        function WQ(bb, Lb) {
          return DQ((0, Yb.H)(bb), null, Lb)
        }
        async function DQ(bb, Lb, Qb) {
          const {
            auth: Yb
          } = bb, Vb = {
            idToken: await bb.getIdToken(),
            returnSecureToken: !0
          };
          Lb && (Vb.email = Lb), Qb && (Vb.password = Qb);
          const Hb = await nb(bb, CL(Yb, Vb));
          await bb._updateTokensIfNecessary(Hb, !0)
        }
        class UQ {
          constructor(bb, Lb) {
            let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = bb, this.providerId = Lb, this.profile = Qb
          }
        }
        class ZQ extends UQ {
          constructor(bb, Lb, Qb, Yb) {
            super(bb, Lb, Qb), this.username = Yb
          }
        }
        class nQ extends UQ {
          constructor(bb, Lb) {
            super(bb, "facebook.com", Lb)
          }
        }
        class vQ extends ZQ {
          constructor(bb, Lb) {
            super(bb, "github.com", Lb, "string" === typeof(null === Lb || void 0 === Lb ? void 0 : Lb.login) ? null === Lb || void 0 === Lb ? void 0 : Lb.login : null)
          }
        }
        class RQ extends UQ {
          constructor(bb, Lb) {
            super(bb, "google.com", Lb)
          }
        }
        class dQ extends ZQ {
          constructor(bb, Lb, Qb) {
            super(bb, "twitter.com", Lb, Qb)
          }
        }

        function bY(bb) {
          const {
            user: Lb,
            _tokenResponse: Qb
          } = bb;
          return Lb.isAnonymous && !Qb ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(bb) {
            var Lb, Qb;
            if (!bb) return null;
            const {
              providerId: Yb
            } = bb, Vb = bb.rawUserInfo ? JSON.parse(bb.rawUserInfo) : {}, Hb = bb.isNewUser || "identitytoolkit#SignupNewUserResponse" === bb.kind;
            if (!Yb && (null === bb || void 0 === bb ? void 0 : bb.idToken)) {
              const Yb = null === (Qb = null === (Lb = Zb(bb.idToken)) || void 0 === Lb ? void 0 : Lb.firebase) || void 0 === Qb ? void 0 : Qb.sign_in_provider;
              if (Yb) return new UQ(Hb, "anonymous" !== Yb && "custom" !== Yb ? Yb : null)
            }
            if (!Yb) return null;
            switch (Yb) {
              case "facebook.com":
                return new nQ(Hb, Vb);
              case "github.com":
                return new vQ(Hb, Vb);
              case "google.com":
                return new RQ(Hb, Vb);
              case "twitter.com":
                return new dQ(Hb, Vb, bb.screenName || null);
              case "custom":
              case "anonymous":
                return new UQ(Hb, null);
              default:
                return new UQ(Hb, Yb, Vb)
            }
          }(Qb)
        }

        function LY(bb, Lb) {
          return (0, Yb.H)(bb).setPersistence(Lb)
        }

        function QY(bb) {
          return oL(bb).initializeRecaptchaConfig()
        }

        function YY(bb, Lb, Qb, Vb) {
          return (0, Yb.H)(bb).onIdTokenChanged(Lb, Qb, Vb)
        }

        function VY(bb, Lb, Qb) {
          return (0, Yb.H)(bb).beforeAuthStateChanged(Lb, Qb)
        }

        function HY(bb, Lb, Qb, Vb) {
          return (0, Yb.H)(bb).onAuthStateChanged(Lb, Qb, Vb)
        }

        function SY(bb) {
          (0, Yb.H)(bb).useDeviceLanguage()
        }

        function rY(bb, Lb) {
          return (0, Yb.H)(bb).updateCurrentUser(Lb)
        }

        function fY(bb) {
          return (0, Yb.H)(bb).signOut()
        }
        async function mY(bb) {
          return (0, Yb.H)(bb).delete()
        }
        class AY {
          constructor(bb, Lb, Qb) {
            this.type = bb, this.credential = Lb, this.auth = Qb
          }
          static _fromIdtoken(bb, Lb) {
            return new AY("enroll", bb, Lb)
          }
          static _fromMfaPendingCredential(bb) {
            return new AY("signin", bb)
          }
          toJSON() {
            const bb = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [bb]: this.credential
              }
            }
          }
          static fromJSON(bb) {
            var Lb, Qb;
            if (null === bb || void 0 === bb ? void 0 : bb.multiFactorSession) {
              if (null === (Lb = bb.multiFactorSession) || void 0 === Lb ? void 0 : Lb.pendingCredential) return AY._fromMfaPendingCredential(bb.multiFactorSession.pendingCredential);
              if (null === (Qb = bb.multiFactorSession) || void 0 === Qb ? void 0 : Qb.idToken) return AY._fromIdtoken(bb.multiFactorSession.idToken)
            }
            return null
          }
        }
        class FY {
          constructor(bb, Lb, Qb) {
            this.session = bb, this.hints = Lb, this.signInResolver = Qb
          }
          static _fromError(bb, Lb) {
            const Qb = oL(bb),
              Yb = Lb.customData._serverResponse,
              Vb = (Yb.mfaInfo || []).map((bb => gQ._fromServerResponse(Qb, bb)));
            gb(Yb.mfaPendingCredential, Qb, "internal-error");
            const Hb = AY._fromMfaPendingCredential(Yb.mfaPendingCredential);
            return new FY(Hb, Vb, (async bb => {
              const Vb = await bb._process(Qb, Hb);
              delete Yb.mfaInfo, delete Yb.mfaPendingCredential;
              const Sb = Object.assign(Object.assign({}, Yb), {
                idToken: Vb.idToken,
                refreshToken: Vb.refreshToken
              });
              switch (Lb.operationType) {
                case "signIn":
                  const bb = await AQ._fromIdTokenResponse(Qb, Lb.operationType, Sb);
                  return await Qb._updateCurrentUser(bb.user), bb;
                case "reauthenticate":
                  return gb(Lb.user, Qb, "internal-error"), AQ._forOperation(Lb.user, Lb.operationType, Sb);
                default:
                  Nb(Qb, "internal-error")
              }
            }))
          }
          async resolveSignIn(bb) {
            const Lb = bb;
            return this.signInResolver(Lb)
          }
        }

        function wY(bb, Lb) {
          var Qb;
          const Vb = (0, Yb.H)(bb),
            Hb = Lb;
          return gb(Lb.customData.operationType, Vb, "argument-error"), gb(null === (Qb = Hb.customData._serverResponse) || void 0 === Qb ? void 0 : Qb.mfaPendingCredential, Vb, "argument-error"), FY._fromError(Vb, Hb)
        }
        class XY {
          constructor(bb) {
            this.user = bb, this.enrolledFactors = [], bb._onReload((Lb => {
              Lb.mfaInfo && (this.enrolledFactors = Lb.mfaInfo.map((Lb => gQ._fromServerResponse(bb.auth, Lb))))
            }))
          }
          static _fromUser(bb) {
            return new XY(bb)
          }
          async getSession() {
            return AY._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(bb, Lb) {
            const Qb = bb,
              Yb = await this.getSession(),
              Vb = await nb(this.user, Qb._process(this.user.auth, Yb, Lb));
            return await this.user._updateTokensIfNecessary(Vb), this.user.reload()
          }
          async unenroll(bb) {
            const Lb = "string" === typeof bb ? bb : bb.uid,
              Qb = await this.user.getIdToken();
            try {
              const bb = await nb(this.user, (Yb = this.user.auth, Vb = {
                idToken: Qb,
                mfaEnrollmentId: Lb
              }, hb(Yb, "POST", "/v2/accounts/mfaEnrollment:withdraw", Bb(Yb, Vb))));
              this.enrolledFactors = this.enrolledFactors.filter((bb => {
                let {
                  uid: Qb
                } = bb;
                return Qb !== Lb
              })), await this.user._updateTokensIfNecessary(bb), await this.user.reload()
            } catch (Hb) {
              throw Hb
            }
            var Yb, Vb
          }
        }
        const GY = new WeakMap;

        function TY(bb) {
          const Lb = (0, Yb.H)(bb);
          return GY.has(Lb) || GY.set(Lb, XY._fromUser(Lb)), GY.get(Lb)
        }
        const kY = "__sak";
        class iY {
          constructor(bb, Lb) {
            this.storageRetriever = bb, this.type = Lb
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(kY, "1"), this.storage.removeItem(kY), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (bb) {
              return Promise.resolve(!1)
            }
          }
          _set(bb, Lb) {
            return this.storage.setItem(bb, JSON.stringify(Lb)), Promise.resolve()
          }
          _get(bb) {
            const Lb = this.storage.getItem(bb);
            return Promise.resolve(Lb ? JSON.parse(Lb) : null)
          }
          _remove(bb) {
            return this.storage.removeItem(bb), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class aY extends iY {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (bb, Lb) => this.onStorageEvent(bb, Lb), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const bb = (0, Yb.L)();
              return wL(bb) || aL(bb)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (bb) {
                return !1
              }
            }(), this.fallbackToPolling = lL(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(bb) {
            for (const Lb of Object.keys(this.listeners)) {
              const Qb = this.storage.getItem(Lb),
                Yb = this.localCache[Lb];
              Qb !== Yb && bb(Lb, Yb, Qb)
            }
          }
          onStorageEvent(bb) {
            let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!bb.key) return void this.forAllChangedKeys(((bb, Lb, Qb) => {
              this.notifyListeners(bb, Qb)
            }));
            const Qb = bb.key;
            if (Lb ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const Yb = this.storage.getItem(Qb);
              if (bb.newValue !== Yb) null !== bb.newValue ? this.storage.setItem(Qb, bb.newValue) : this.storage.removeItem(Qb);
              else if (this.localCache[Qb] === bb.newValue && !Lb) return
            }
            const Vb = () => {
                const bb = this.storage.getItem(Qb);
                (Lb || this.localCache[Qb] !== bb) && this.notifyListeners(Qb, bb)
              },
              Hb = this.storage.getItem(Qb);
            (0, Yb.X)() && 10 === document.documentMode && Hb !== bb.newValue && bb.newValue !== bb.oldValue ? setTimeout(Vb, 10) : Vb()
          }
          notifyListeners(bb, Lb) {
            this.localCache[bb] = Lb;
            const Qb = this.listeners[bb];
            if (Qb)
              for (const Yb of Array.from(Qb)) Yb(Lb ? JSON.parse(Lb) : Lb)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((bb, Lb, Qb) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: bb,
                  oldValue: Lb,
                  newValue: Qb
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
          _addListener(bb, Lb) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[bb] || (this.listeners[bb] = new Set, this.localCache[bb] = this.storage.getItem(bb)), this.listeners[bb].add(Lb)
          }
          _removeListener(bb, Lb) {
            this.listeners[bb] && (this.listeners[bb].delete(Lb), 0 === this.listeners[bb].size && delete this.listeners[bb]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(bb, Lb) {
            await super._set(bb, Lb), this.localCache[bb] = JSON.stringify(Lb)
          }
          async _get(bb) {
            const Lb = await super._get(bb);
            return this.localCache[bb] = JSON.stringify(Lb), Lb
          }
          async _remove(bb) {
            await super._remove(bb), delete this.localCache[bb]
          }
        }
        aY.type = "LOCAL";
        const lY = aY;
        class NY extends iY {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(bb, Lb) {}
          _removeListener(bb, Lb) {}
        }
        NY.type = "SESSION";
        const sY = NY;
        class xY {
          constructor(bb) {
            this.eventTarget = bb, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(bb) {
            const Lb = this.receivers.find((Lb => Lb.isListeningto(bb)));
            if (Lb) return Lb;
            const Qb = new xY(bb);
            return this.receivers.push(Qb), Qb
          }
          isListeningto(bb) {
            return this.eventTarget === bb
          }
          async handleEvent(bb) {
            const Lb = bb,
              {
                eventId: Qb,
                eventType: Yb,
                data: Vb
              } = Lb.data,
              Hb = this.handlersMap[Yb];
            if (!(null === Hb || void 0 === Hb ? void 0 : Hb.size)) return;
            Lb.ports[0].postMessage({
              status: "ack",
              eventId: Qb,
              eventType: Yb
            });
            const Sb = Array.from(Hb).map((async bb => bb(Lb.origin, Vb))),
              rb = await
            function(bb) {
              return Promise.all(bb.map((async bb => {
                try {
                  return {
                    fulfilled: !0,
                    value: await bb
                  }
                } catch (Lb) {
                  return {
                    fulfilled: !1,
                    reason: Lb
                  }
                }
              })))
            }(Sb);
            Lb.ports[0].postMessage({
              status: "done",
              eventId: Qb,
              eventType: Yb,
              response: rb
            })
          }
          _subscribe(bb, Lb) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[bb] || (this.handlersMap[bb] = new Set), this.handlersMap[bb].add(Lb)
          }
          _unsubscribe(bb, Lb) {
            this.handlersMap[bb] && Lb && this.handlersMap[bb].delete(Lb), Lb && 0 !== this.handlersMap[bb].size || delete this.handlersMap[bb], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function zY() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            Qb = "";
          for (let Yb = 0; Yb < Lb; Yb++) Qb += Math.floor(10 * Math.random());
          return bb + Qb
        }
        xY.receivers = [];
        class PY {
          constructor(bb) {
            this.target = bb, this.handlers = new Set
          }
          removeMessageHandler(bb) {
            bb.messageChannel && (bb.messageChannel.port1.removeEventListener("message", bb.ck), bb.messageChannel.port1.close()), this.handlers.delete(bb)
          }
          async _send(bb, Lb) {
            let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const Yb = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!Yb) throw new Error("connection_unavailable");
            let Vb, Hb;
            return new Promise(((Sb, rb) => {
              const fb = zY("", 20);
              Yb.port1.start();
              const mb = setTimeout((() => {
                rb(new Error("unsupported_event"))
              }), Qb);
              Hb = {
                messageChannel: Yb,
                ck(bb) {
                  const Lb = bb;
                  if (Lb.data.eventId === fb) switch (Lb.data.status) {
                    case "ack":
                      clearTimeout(mb), Vb = setTimeout((() => {
                        rb(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(Vb), Sb(Lb.data.response);
                      break;
                    default:
                      clearTimeout(mb), clearTimeout(Vb), rb(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(Hb), Yb.port1.addEventListener("message", Hb.ck), this.target.postMessage({
                eventType: bb,
                eventId: fb,
                data: Lb
              }, [Yb.port2])
            })).finally((() => {
              Hb && this.removeMessageHandler(Hb)
            }))
          }
        }

        function gY() {
          return window
        }

        function JY() {
          return "undefined" !== typeof gY().WorkerGlobalScope && "function" === typeof gY().importScripts
        }
        const eY = "firebaseLocalStorageDb",
          KY = "firebaseLocalStorage",
          pY = "fbase_key";
        class MY {
          constructor(bb) {
            this.request = bb
          }
          toPromise() {
            return new Promise(((bb, Lb) => {
              this.request.addEventListener("success", (() => {
                bb(this.request.result)
              })), this.request.addEventListener("error", (() => {
                Lb(this.request.error)
              }))
            }))
          }
        }

        function oY(bb, Lb) {
          return bb.transaction([KY], Lb ? "readwrite" : "readonly").objectStore(KY)
        }

        function jY() {
          const bb = indexedDB.open(eY, 1);
          return new Promise(((Lb, Qb) => {
            bb.addEventListener("error", (() => {
              Qb(bb.error)
            })), bb.addEventListener("upgradeneeded", (() => {
              const Lb = bb.result;
              try {
                Lb.createObjectStore(KY, {
                  keyPath: pY
                })
              } catch (Yb) {
                Qb(Yb)
              }
            })), bb.addEventListener("success", (async () => {
              const Qb = bb.result;
              Qb.objectStoreNames.contains(KY) ? Lb(Qb) : (Qb.close(), await
                function() {
                  const bb = indexedDB.deleteDatabase(eY);
                  return new MY(bb).toPromise()
                }(), Lb(await jY()))
            }))
          }))
        }
        async function IY(bb, Lb, Qb) {
          const Yb = oY(bb, !0).put({
            [pY]: Lb,
            value: Qb
          });
          return new MY(Yb).toPromise()
        }

        function EY(bb, Lb) {
          const Qb = oY(bb, !0).delete(Lb);
          return new MY(Qb).toPromise()
        }
        class OY {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await jY()), this.db
          }
          async _withRetries(bb) {
            let Lb = 0;
            for (;;) try {
              const Lb = await this._openDb();
              return await bb(Lb)
            } catch (Qb) {
              if (Lb++ > 3) throw Qb;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return JY() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = xY._getInstance(JY() ? self : null), this.receiver._subscribe("keyChanged", (async (bb, Lb) => ({
              keyProcessed: (await this._poll()).includes(Lb.key)
            }))), this.receiver._subscribe("ping", (async (bb, Lb) => ["keyChanged"]))
          }
          async initializeSender() {
            var bb, Lb;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (bb) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new PY(this.activeServiceWorker);
            const Qb = await this.sender._send("ping", {}, 800);
            Qb && (null === (bb = Qb[0]) || void 0 === bb ? void 0 : bb.fulfilled) && (null === (Lb = Qb[0]) || void 0 === Lb ? void 0 : Lb.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(bb) {
            if (this.sender && this.activeServiceWorker && function() {
                var bb;
                return (null === (bb = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === bb ? void 0 : bb.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: bb
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (Lb) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const bb = await jY();
              return await IY(bb, kY, "1"), await EY(bb, kY), !0
            } catch (bb) {}
            return !1
          }
          async _withPendingWrite(bb) {
            this.pendingWrites++;
            try {
              await bb()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(bb, Lb) {
            return this._withPendingWrite((async () => (await this._withRetries((Qb => IY(Qb, bb, Lb))), this.localCache[bb] = Lb, this.notifyServiceWorker(bb))))
          }
          async _get(bb) {
            const Lb = await this._withRetries((Lb => async function(bb, Lb) {
              const Qb = oY(bb, !1).get(Lb),
                Yb = await new MY(Qb).toPromise();
              return void 0 === Yb ? null : Yb.value
            }(Lb, bb)));
            return this.localCache[bb] = Lb, Lb
          }
          async _remove(bb) {
            return this._withPendingWrite((async () => (await this._withRetries((Lb => EY(Lb, bb))), delete this.localCache[bb], this.notifyServiceWorker(bb))))
          }
          async _poll() {
            const bb = await this._withRetries((bb => {
              const Lb = oY(bb, !1).getAll();
              return new MY(Lb).toPromise()
            }));
            if (!bb) return [];
            if (0 !== this.pendingWrites) return [];
            const Lb = [],
              Qb = new Set;
            for (const {
                fbase_key: Yb,
                value: Vb
              }
              of bb) Qb.add(Yb), JSON.stringify(this.localCache[Yb]) !== JSON.stringify(Vb) && (this.notifyListeners(Yb, Vb), Lb.push(Yb));
            for (const Yb of Object.keys(this.localCache)) this.localCache[Yb] && !Qb.has(Yb) && (this.notifyListeners(Yb, null), Lb.push(Yb));
            return Lb
          }
          notifyListeners(bb, Lb) {
            this.localCache[bb] = Lb;
            const Qb = this.listeners[bb];
            if (Qb)
              for (const Yb of Array.from(Qb)) Yb(Lb)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(bb, Lb) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[bb] || (this.listeners[bb] = new Set, this._get(bb)), this.listeners[bb].add(Lb)
          }
          _removeListener(bb, Lb) {
            this.listeners[bb] && (this.listeners[bb].delete(Lb), 0 === this.listeners[bb].size && delete this.listeners[bb]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        OY.type = "LOCAL";
        const BY = OY;
        const hY = 1e12;
        class tY {
          constructor(bb) {
            this.auth = bb, this.counter = hY, this._widgets = new Map
          }
          render(bb, Lb) {
            const Qb = this.counter;
            return this._widgets.set(Qb, new CY(bb, this.auth.name, Lb || {})), this.counter++, Qb
          }
          reset(bb) {
            var Lb;
            const Qb = bb || hY;
            null === (Lb = this._widgets.get(Qb)) || void 0 === Lb || Lb.delete(), this._widgets.delete(Qb)
          }
          getResponse(bb) {
            var Lb;
            const Qb = bb || hY;
            return (null === (Lb = this._widgets.get(Qb)) || void 0 === Lb ? void 0 : Lb.getResponse()) || ""
          }
          async execute(bb) {
            var Lb;
            const Qb = bb || hY;
            return null === (Lb = this._widgets.get(Qb)) || void 0 === Lb || Lb.execute(), ""
          }
        }
        class CY {
          constructor(bb, Lb, Qb) {
            this.params = Qb, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const Yb = "string" === typeof bb ? document.getElementById(bb) : bb;
            gb(Yb, "argument-error", {
              appName: Lb
            }), this.container = Yb, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(bb) {
                const Lb = [],
                  Qb = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let Yb = 0; Yb < bb; Yb++) Lb.push(Qb.charAt(Math.floor(Math.random() * Qb.length)));
                return Lb.join("")
              }(50);
              const {
                callback: bb,
                "expired-callback": Lb
              } = this.params;
              if (bb) try {
                bb(this.responseToken)
              } catch (Qb) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, Lb) try {
                  Lb()
                } catch (Qb) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const qY = JL("rcb"),
          uY = new ob(3e4, 6e4);
        class cY {
          constructor() {
            var bb;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (bb = gY().grecaptcha) || void 0 === bb ? void 0 : bb.render)
          }
          load(bb) {
            let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return gb(function(bb) {
              return bb.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(bb)
            }(Lb), bb, "argument-error"), this.shouldResolveImmediately(Lb) && xL(gY().grecaptcha) ? Promise.resolve(gY().grecaptcha) : new Promise(((Qb, Vb) => {
              const Hb = gY().setTimeout((() => {
                Vb(sb(bb, "network-request-failed"))
              }), uY.get());
              gY()[qY] = () => {
                gY().clearTimeout(Hb), delete gY()[qY];
                const Yb = gY().grecaptcha;
                if (!Yb || !xL(Yb)) return void Vb(sb(bb, "internal-error"));
                const Sb = Yb.render;
                Yb.render = (bb, Lb) => {
                  const Qb = Sb(bb, Lb);
                  return this.counter++, Qb
                }, this.hostLanguage = Lb, Qb(Yb)
              };
              gL(`https://www.google.com/recaptcha/api.js??${(0,Yb.cb)({onload:qY,render:"explicit",hl:Lb})}`).catch((() => {
                clearTimeout(Hb), Vb(sb(bb, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(bb) {
            var Lb;
            return !!(null === (Lb = gY().grecaptcha) || void 0 === Lb ? void 0 : Lb.render) && (bb === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class yY {
          async load(bb) {
            return new tY(bb)
          }
          clearedOneInstance() {}
        }
        const WY = "recaptcha",
          DY = {
            theme: "light",
            type: "image"
          };
        class UY {
          constructor(bb) {
            let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, DY),
              Qb = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = Lb, this.type = WY, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = oL(Qb), this.isInvisible = "invisible" === this.parameters.size, gb("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const Yb = "string" === typeof bb ? document.getElementById(bb) : bb;
            gb(Yb, this.auth, "argument-error"), this.container = Yb, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new yY : new cY, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const bb = await this.render(),
              Lb = this.getAssertedRecaptcha(),
              Qb = Lb.getResponse(bb);
            return Qb || new Promise((Qb => {
              const Yb = bb => {
                bb && (this.tokenChangeListeners.delete(Yb), Qb(bb))
              };
              this.tokenChangeListeners.add(Yb), this.isInvisible && Lb.execute(bb)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (bb) {
              return Promise.reject(bb)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((bb => {
              throw this.renderPromise = null, bb
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((bb => {
              this.container.removeChild(bb)
            }))
          }
          validateStartingState() {
            gb(!this.parameters.sitekey, this.auth, "argument-error"), gb(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), gb("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(bb) {
            return Lb => {
              if (this.tokenChangeListeners.forEach((bb => bb(Lb))), "function" === typeof bb) bb(Lb);
              else if ("string" === typeof bb) {
                const Qb = gY()[bb];
                "function" === typeof Qb && Qb(Lb)
              }
            }
          }
          assertNotDestroyed() {
            gb(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let bb = this.container;
              if (!this.isInvisible) {
                const Lb = document.createElement("div");
                bb.appendChild(Lb), bb = Lb
              }
              this.widgetId = this.getAssertedRecaptcha().render(bb, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            gb(pb() && !JY(), this.auth, "internal-error"), await
            function() {
              let bb = null;
              return new Promise((Lb => {
                "complete" !== document.readyState ? (bb = () => Lb(), window.addEventListener("load", bb)) : Lb()
              })).catch((Lb => {
                throw bb && window.removeEventListener("load", bb), Lb
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const bb = await async function(bb) {
              return (await hb(bb, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            gb(bb, this.auth, "internal-error"), this.parameters.sitekey = bb
          }
          getAssertedRecaptcha() {
            return gb(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class ZY {
          constructor(bb, Lb) {
            this.verificationId = bb, this.onConfirmation = Lb
          }
          confirm(bb) {
            const Lb = nL._fromVerification(this.verificationId, bb);
            return this.onConfirmation(Lb)
          }
        }
        async function nY(bb, Lb, Qb) {
          const Vb = oL(bb),
            Hb = await dY(Vb, Lb, (0, Yb.H)(Qb));
          return new ZY(Hb, (bb => sQ(Vb, bb)))
        }
        async function vY(bb, Lb, Qb) {
          const Vb = (0, Yb.H)(bb);
          await aQ(!1, Vb, "phone");
          const Hb = await dY(Vb.auth, Lb, (0, Yb.H)(Qb));
          return new ZY(Hb, (bb => xQ(Vb, bb)))
        }
        async function RY(bb, Lb, Qb) {
          const Vb = (0, Yb.H)(bb),
            Hb = await dY(Vb.auth, Lb, (0, Yb.H)(Qb));
          return new ZY(Hb, (bb => zQ(Vb, bb)))
        }
        async function dY(bb, Lb, Qb) {
          var Yb;
          const Vb = await Qb.verify();
          try {
            let Hb;
            if (gb("string" === typeof Vb, bb, "argument-error"), gb(Qb.type === WY, bb, "argument-error"), Hb = "string" === typeof Lb ? {
                phoneNumber: Lb
              } : Lb, "session" in Hb) {
              const Lb = Hb.session;
              if ("phoneNumber" in Hb) {
                gb("enroll" === Lb.type, bb, "internal-error");
                const Qb = await
                function(bb, Lb) {
                  return hb(bb, "POST", "/v2/accounts/mfaEnrollment:start", Bb(bb, Lb))
                }(bb, {
                  idToken: Lb.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: Hb.phoneNumber,
                    recaptchaToken: Vb
                  }
                });
                return Qb.phoneSessionInfo.sessionInfo
              } {
                gb("signin" === Lb.type, bb, "internal-error");
                const Qb = (null === (Yb = Hb.multiFactorHint) || void 0 === Yb ? void 0 : Yb.uid) || Hb.multiFactorUid;
                gb(Qb, bb, "missing-multi-factor-info");
                const Sb = await
                function(bb, Lb) {
                  return hb(bb, "POST", "/v2/accounts/mfaSignIn:start", Bb(bb, Lb))
                }(bb, {
                  mfaPendingCredential: Lb.credential,
                  mfaEnrollmentId: Qb,
                  phoneSignInInfo: {
                    recaptchaToken: Vb
                  }
                });
                return Sb.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: Lb
              } = await async function(bb, Lb) {
                return hb(bb, "POST", "/v1/accounts:sendVerificationCode", Bb(bb, Lb))
              }(bb, {
                phoneNumber: Hb.phoneNumber,
                recaptchaToken: Vb
              });
              return Lb
            }
          } finally {
            Qb._reset()
          }
        }
        async function bV(bb, Lb) {
          await iQ((0, Yb.H)(bb), Lb)
        }
        class LV {
          constructor(bb) {
            this.providerId = LV.PROVIDER_ID, this.auth = oL(bb)
          }
          verifyPhoneNumber(bb, Lb) {
            return dY(this.auth, bb, (0, Yb.H)(Lb))
          }
          static credential(bb, Lb) {
            return nL._fromVerification(bb, Lb)
          }
          static credentialFromResult(bb) {
            const Lb = bb;
            return LV.credentialFromTaggedObject(Lb)
          }
          static credentialFromError(bb) {
            return LV.credentialFromTaggedObject(bb.customData || {})
          }
          static credentialFromTaggedObject(bb) {
            let {
              _tokenResponse: Lb
            } = bb;
            if (!Lb) return null;
            const {
              phoneNumber: Qb,
              temporaryProof: Yb
            } = Lb;
            return Qb && Yb ? nL._fromTokenResponse(Qb, Yb) : null
          }
        }

        function QV(bb, Lb) {
          return Lb ? HL(Lb) : (gb(bb._popupRedirectResolver, bb, "argument-error"), bb._popupRedirectResolver)
        }
        LV.PROVIDER_ID = "phone", LV.PHONE_SIGN_IN_METHOD = "phone";
        class YV extends hL {
          constructor(bb) {
            super("custom", "custom"), this.params = bb
          }
          _getIdTokenResponse(bb) {
            return DL(bb, this._buildIdpRequest())
          }
          _linkToIdToken(bb, Lb) {
            return DL(bb, this._buildIdpRequest(Lb))
          }
          _getReauthenticationResolver(bb) {
            return DL(bb, this._buildIdpRequest())
          }
          _buildIdpRequest(bb) {
            const Lb = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return bb && (Lb.idToken = bb), Lb
          }
        }

        function VV(bb) {
          return NQ(bb.auth, new YV(bb), bb.bypassAuthState)
        }

        function HV(bb) {
          const {
            auth: Lb,
            user: Qb
          } = bb;
          return gb(Qb, Lb, "internal-error"), lQ(Qb, new YV(bb), bb.bypassAuthState)
        }
        async function SV(bb) {
          const {
            auth: Lb,
            user: Qb
          } = bb;
          return gb(Qb, Lb, "internal-error"), iQ(Qb, new YV(bb), bb.bypassAuthState)
        }
        class rV {
          constructor(bb, Lb, Qb, Yb) {
            let Vb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = bb, this.resolver = Qb, this.user = Yb, this.bypassAuthState = Vb, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(Lb) ? Lb : [Lb]
          }
          execute() {
            return new Promise((async (bb, Lb) => {
              this.pendingPromise = {
                resolve: bb,
                reject: Lb
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (Qb) {
                this.reject(Qb)
              }
            }))
          }
          async onAuthEvent(bb) {
            const {
              urlResponse: Lb,
              sessionId: Qb,
              postBody: Yb,
              tenantId: Vb,
              error: Hb,
              type: Sb
            } = bb;
            if (Hb) return void this.reject(Hb);
            const rb = {
              auth: this.auth,
              requestUri: Lb,
              sessionId: Qb,
              tenantId: Vb || void 0,
              postBody: Yb || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(Sb)(rb))
            } catch (fb) {
              this.reject(fb)
            }
          }
          onError(bb) {
            this.reject(bb)
          }
          getIdpTask(bb) {
            switch (bb) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return VV;
              case "linkViaPopup":
              case "linkViaRedirect":
                return SV;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return HV;
              default:
                Nb(this.auth, "internal-error")
            }
          }
          resolve(bb) {
            eb(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(bb), this.unregisterAndCleanUp()
          }
          reject(bb) {
            eb(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(bb), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const fV = new ob(2e3, 1e4);
        async function mV(bb, Lb, Qb) {
          const Yb = oL(bb);
          zb(bb, Lb, bQ);
          const Vb = QV(Yb, Qb);
          return new wV(Yb, "signInViaPopup", Lb, Vb).executeNotNull()
        }
        async function AV(bb, Lb, Qb) {
          const Vb = (0, Yb.H)(bb);
          zb(Vb.auth, Lb, bQ);
          const Hb = QV(Vb.auth, Qb);
          return new wV(Vb.auth, "reauthViaPopup", Lb, Hb, Vb).executeNotNull()
        }
        async function FV(bb, Lb, Qb) {
          const Vb = (0, Yb.H)(bb);
          zb(Vb.auth, Lb, bQ);
          const Hb = QV(Vb.auth, Qb);
          return new wV(Vb.auth, "linkViaPopup", Lb, Hb, Vb).executeNotNull()
        }
        class wV extends rV {
          constructor(bb, Lb, Qb, Yb, Vb) {
            super(bb, Lb, Yb, Vb), this.provider = Qb, this.authWindow = null, this.pollId = null, wV.currentPopupAction && wV.currentPopupAction.cancel(), wV.currentPopupAction = this
          }
          async executeNotNull() {
            const bb = await this.execute();
            return gb(bb, this.auth, "internal-error"), bb
          }
          async onExecution() {
            eb(1 === this.filter.length, "Popup operations only handle one event");
            const bb = zY();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], bb), this.authWindow.associatedEvent = bb, this.resolver._originValidation(this.auth).catch((bb => {
              this.reject(bb)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (bb => {
              bb || this.reject(sb(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var bb;
            return (null === (bb = this.authWindow) || void 0 === bb ? void 0 : bb.associatedEvent) || null
          }
          cancel() {
            this.reject(sb(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, wV.currentPopupAction = null
          }
          pollUserCancellation() {
            const bb = () => {
              var Lb, Qb;
              (null === (Qb = null === (Lb = this.authWindow) || void 0 === Lb ? void 0 : Lb.window) || void 0 === Qb ? void 0 : Qb.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(sb(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(bb, fV.get())
            };
            bb()
          }
        }
        wV.currentPopupAction = null;
        const XV = "pendingRedirect",
          GV = new Map;
        class TV extends rV {
          constructor(bb, Lb) {
            super(bb, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], Lb, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let bb = GV.get(this.auth._key());
            if (!bb) {
              try {
                const Lb = await async function(bb, Lb) {
                  const Qb = lV(Lb),
                    Yb = aV(bb);
                  if (!await Yb._isAvailable()) return !1;
                  const Vb = "true" === await Yb._get(Qb);
                  return await Yb._remove(Qb), Vb
                }(this.resolver, this.auth) ? await super.execute() : null;
                bb = () => Promise.resolve(Lb)
              } catch (Lb) {
                bb = () => Promise.reject(Lb)
              }
              GV.set(this.auth._key(), bb)
            }
            return this.bypassAuthState || GV.set(this.auth._key(), (() => Promise.resolve(null))), bb()
          }
          async onAuthEvent(bb) {
            if ("signInViaRedirect" === bb.type) return super.onAuthEvent(bb);
            if ("unknown" !== bb.type) {
              if (bb.eventId) {
                const Lb = await this.auth._redirectUserForId(bb.eventId);
                if (Lb) return this.user = Lb, super.onAuthEvent(bb);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function kV(bb, Lb) {
          return aV(bb)._set(lV(Lb), "true")
        }

        function iV(bb, Lb) {
          GV.set(bb._key(), Lb)
        }

        function aV(bb) {
          return HL(bb._redirectPersistence)
        }

        function lV(bb) {
          return fL(XV, bb.config.apiKey, bb.name)
        }

        function NV(bb, Lb, Qb) {
          return async function(bb, Lb, Qb) {
            const Yb = oL(bb);
            zb(bb, Lb, bQ), await Yb._initializationPromise;
            const Vb = QV(Yb, Qb);
            return await kV(Vb, Yb), Vb._openRedirect(Yb, Lb, "signInViaRedirect")
          }(bb, Lb, Qb)
        }

        function sV(bb, Lb, Qb) {
          return async function(bb, Lb, Qb) {
            const Vb = (0, Yb.H)(bb);
            zb(Vb.auth, Lb, bQ), await Vb.auth._initializationPromise;
            const Hb = QV(Vb.auth, Qb);
            await kV(Hb, Vb.auth);
            const Sb = await gV(Vb);
            return Hb._openRedirect(Vb.auth, Lb, "reauthViaRedirect", Sb)
          }(bb, Lb, Qb)
        }

        function xV(bb, Lb, Qb) {
          return async function(bb, Lb, Qb) {
            const Vb = (0, Yb.H)(bb);
            zb(Vb.auth, Lb, bQ), await Vb.auth._initializationPromise;
            const Hb = QV(Vb.auth, Qb);
            await aQ(!1, Vb, Lb.providerId), await kV(Hb, Vb.auth);
            const Sb = await gV(Vb);
            return Hb._openRedirect(Vb.auth, Lb, "linkViaRedirect", Sb)
          }(bb, Lb, Qb)
        }
        async function zV(bb, Lb) {
          return await oL(bb)._initializationPromise, PV(bb, Lb, !1)
        }
        async function PV(bb, Lb) {
          let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const Yb = oL(bb),
            Vb = QV(Yb, Lb),
            Hb = new TV(Yb, Vb, Qb),
            Sb = await Hb.execute();
          return Sb && !Qb && (delete Sb.user._redirectEventId, await Yb._persistUserIfCurrent(Sb.user), await Yb._setRedirectUser(null, Lb)), Sb
        }
        async function gV(bb) {
          const Lb = zY(`${bb.uid}:::`);
          return bb._redirectEventId = Lb, await bb.auth._setRedirectUser(bb), await bb.auth._persistUserIfCurrent(bb), Lb
        }
        class JV {
          constructor(bb) {
            this.auth = bb, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(bb) {
            this.consumers.add(bb), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, bb) && (this.sendToConsumer(this.queuedRedirectEvent, bb), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(bb) {
            this.consumers.delete(bb)
          }
          onEvent(bb) {
            if (this.hasEventBeenHandled(bb)) return !1;
            let Lb = !1;
            return this.consumers.forEach((Qb => {
              this.isEventForConsumer(bb, Qb) && (Lb = !0, this.sendToConsumer(bb, Qb), this.saveEventToCache(bb))
            })), this.hasHandledPotentialRedirect || ! function(bb) {
              switch (bb.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return KV(bb);
                default:
                  return !1
              }
            }(bb) || (this.hasHandledPotentialRedirect = !0, Lb || (this.queuedRedirectEvent = bb, Lb = !0)), Lb
          }
          sendToConsumer(bb, Lb) {
            var Qb;
            if (bb.error && !KV(bb)) {
              const Yb = (null === (Qb = bb.error.code) || void 0 === Qb ? void 0 : Qb.split("auth/")[1]) || "internal-error";
              Lb.onError(sb(this.auth, Yb))
            } else Lb.onAuthEvent(bb)
          }
          isEventForConsumer(bb, Lb) {
            const Qb = null === Lb.eventId || !!bb.eventId && bb.eventId === Lb.eventId;
            return Lb.filter.includes(bb.type) && Qb
          }
          hasEventBeenHandled(bb) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(eV(bb))
          }
          saveEventToCache(bb) {
            this.cachedEventUids.add(eV(bb)), this.lastProcessedEventTime = Date.now()
          }
        }

        function eV(bb) {
          return [bb.type, bb.eventId, bb.sessionId, bb.tenantId].filter((bb => bb)).join("-")
        }

        function KV(bb) {
          let {
            type: Lb,
            error: Qb
          } = bb;
          return "unknown" === Lb && "auth/no-auth-event" === (null === Qb || void 0 === Qb ? void 0 : Qb.code)
        }
        const pV = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          MV = /^https?/;
        async function oV(bb) {
          if (bb.config.emulator) return;
          const {
            authorizedDomains: Lb
          } = await async function(bb) {
            return hb(bb, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(bb);
          for (const Yb of Lb) try {
            if (jV(Yb)) return
          } catch (Qb) {}
          Nb(bb, "unauthorized-domain")
        }

        function jV(bb) {
          const Lb = Kb(),
            {
              protocol: Qb,
              hostname: Yb
            } = new URL(Lb);
          if (bb.startsWith("chrome-extension://")) {
            const Vb = new URL(bb);
            return "" === Vb.hostname && "" === Yb ? "chrome-extension:" === Qb && bb.replace("chrome-extension://", "") === Lb.replace("chrome-extension://", "") : "chrome-extension:" === Qb && Vb.hostname === Yb
          }
          if (!MV.test(Qb)) return !1;
          if (pV.test(bb)) return Yb === bb;
          const Vb = bb.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + Vb + "|" + Vb + ")$", "i").test(Yb)
        }
        const IV = new ob(3e4, 6e4);

        function EV() {
          const bb = gY().___jsl;
          if (null === bb || void 0 === bb ? void 0 : bb.H)
            for (const Lb of Object.keys(bb.H))
              if (bb.H[Lb].r = bb.H[Lb].r || [], bb.H[Lb].L = bb.H[Lb].L || [], bb.H[Lb].r = [...bb.H[Lb].L], bb.CP)
                for (let Qb = 0; Qb < bb.CP.length; Qb++) bb.CP[Qb] = null
        }
        let OV = null;

        function BV(bb) {
          return OV = OV || function(bb) {
            return new Promise(((Lb, Qb) => {
              var Yb, Vb, Hb;

              function Sb() {
                EV(), gapi.load("gapi.iframes", {
                  callback: () => {
                    Lb(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    EV(), Qb(sb(bb, "network-request-failed"))
                  },
                  timeout: IV.get()
                })
              }
              if (null === (Vb = null === (Yb = gY().gapi) || void 0 === Yb ? void 0 : Yb.iframes) || void 0 === Vb ? void 0 : Vb.Iframe) Lb(gapi.iframes.getContext());
              else {
                if (!(null === (Hb = gY().gapi) || void 0 === Hb ? void 0 : Hb.load)) {
                  const Lb = JL("iframefcb");
                  return gY()[Lb] = () => {
                    gapi.load ? Sb() : Qb(sb(bb, "network-request-failed"))
                  }, gL(`https://apis.google.com/js/api.js?onload=${Lb}`).catch((bb => Qb(bb)))
                }
                Sb()
              }
            })).catch((bb => {
              throw OV = null, bb
            }))
          }(bb), OV
        }
        const hV = new ob(5e3, 15e3),
          tV = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          CV = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function qV(bb) {
          const Lb = bb.config;
          gb(Lb.authDomain, bb, "auth-domain-config-required");
          const Qb = Lb.emulator ? jb(Lb, "emulator/auth/iframe") : `https://${bb.config.authDomain}/__/auth/iframe`,
            Hb = {
              apiKey: Lb.apiKey,
              appName: bb.name,
              v: Vb.d
            },
            Sb = CV.get(bb.config.apiHost);
          Sb && (Hb.eid = Sb);
          const rb = bb._getFrameworks();
          return rb.length && (Hb.fw = rb.join(",")), `${Qb}?${(0,Yb.cb)(Hb).slice(1)}`
        }
        const uV = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class cV {
          constructor(bb) {
            this.window = bb, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (bb) {}
          }
        }

        function yV(bb, Lb, Qb) {
          let Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            Hb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const Sb = Math.max((window.screen.availHeight - Hb) / 2, 0).toString(),
            rb = Math.max((window.screen.availWidth - Vb) / 2, 0).toString();
          let fb = "";
          const mb = Object.assign(Object.assign({}, uV), {
              width: Vb.toString(),
              height: Hb.toString(),
              top: Sb,
              left: rb
            }),
            Ab = (0, Yb.L)().toLowerCase();
          Qb && (fb = XL(Ab) ? "_blank" : Qb), FL(Ab) && (Lb = Lb || "http://localhost", mb.scrollbars = "yes");
          const Fb = Object.entries(mb).reduce(((bb, Lb) => {
            let [Qb, Yb] = Lb;
            return `${bb}${Qb}=${Yb},`
          }), "");
          if (function() {
              var bb;
              return aL(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Yb.L)()) && !!(null === (bb = window.navigator) || void 0 === bb ? void 0 : bb.standalone)
            }(Ab) && "_self" !== fb) return function(bb, Lb) {
            const Qb = document.createElement("a");
            Qb.href = bb, Qb.target = Lb;
            const Yb = document.createEvent("MouseEvent");
            Yb.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), Qb.dispatchEvent(Yb)
          }(Lb || "", fb), new cV(null);
          const wb = window.open(Lb || "", fb, Fb);
          gb(wb, bb, "popup-blocked");
          try {
            wb.focus()
          } catch (Xb) {}
          return new cV(wb)
        }
        const WV = "__/auth/handler",
          DV = "emulator/auth/handler",
          UV = encodeURIComponent("fac");
        async function ZV(bb, Lb, Qb, Hb, Sb, rb) {
            gb(bb.config.authDomain, bb, "auth-domain-config-required"), gb(bb.config.apiKey, bb, "invalid-api-key");
            const fb = {
              apiKey: bb.config.apiKey,
              appName: bb.name,
              authType: Qb,
              redirectUrl: Hb,
              v: Vb.d,
              eventId: Sb
            };
            if (Lb instanceof bQ) {
              Lb.setDefaultLanguage(bb.languageCode), fb.providerId = Lb.providerId || "", (0, Yb.T)(Lb.getCustomParameters()) || (fb.customParameters = JSON.stringify(Lb.getCustomParameters()));
              for (const [bb, Lb] of Object.entries(rb || {})) fb[bb] = Lb
            }
            if (Lb instanceof LQ) {
              const bb = Lb.getScopes().filter((bb => "" !== bb));
              bb.length > 0 && (fb.scopes = bb.join(","))
            }
            bb.tenantId && (fb.tid = bb.tenantId);
            const mb = fb;
            for (const Yb of Object.keys(mb)) void 0 === mb[Yb] && delete mb[Yb];
            const Ab = await bb._getAppCheckToken(),
              Fb = Ab ? `#${UV}=${encodeURIComponent(Ab)}` : "";
            return `${function(bb){let{config:Lb}=bb;if(!Lb.emulator)return`
            https: //${Lb.authDomain}/${WV}`;return jb(Lb,DV)}(bb)}?${(0,Yb.cb)(mb).slice(1)}${Fb}`}const nV="webStorageSupport";const vV=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=sY,this._completeRedirectFn=PV,this._overrideRedirectResult=iV}async _openPopup(bb,Lb,Qb,Yb){var Vb;eb(null===(Vb=this.eventManagers[bb._key()])||void 0===Vb?void 0:Vb.manager,"_initialize() not called before _openPopup()");return yV(bb,await ZV(bb,Lb,Qb,Kb(),Yb),zY())}async _openRedirect(bb,Lb,Qb,Yb){await this._originValidation(bb);return function(bb){gY().location.href=bb}(await ZV(bb,Lb,Qb,Kb(),Yb)),new Promise((()=>{}))}_initialize(bb){const Lb=bb._key();if(this.eventManagers[Lb]){const{manager:bb,promise:Qb}=this.eventManagers[Lb];return bb?Promise.resolve(bb):(eb(Qb,"If manager is not set, promise should be"),Qb)}const Qb=this.initAndGetManager(bb);return this.eventManagers[Lb]={promise:Qb},Qb.catch((()=>{delete this.eventManagers[Lb]})),Qb}async initAndGetManager(bb){const Lb=await async function(bb){const Lb=await BV(bb),Qb=gY().gapi;return gb(Qb,bb,"internal-error"),Lb.open({where:document.body,url:qV(bb),messageHandlersFilter:Qb.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:tV,dontclear:!0},(Lb=>new Promise((async(Qb,Yb)=>{await Lb.restyle({setHideOnLeave:!1});const Vb=sb(bb,"network-request-failed"),Hb=gY().setTimeout((()=>{Yb(Vb)}),hV.get());function Sb(){gY().clearTimeout(Hb),Qb(Lb)}Lb.ping(Sb).then(Sb,(()=>{Yb(Vb)}))}))))}(bb),Qb=new JV(bb);return Lb.register("authEvent",(Lb=>{gb(null===Lb||void 0===Lb?void 0:Lb.authEvent,bb,"invalid-auth-event");return{status:Qb.onEvent(Lb.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[bb._key()]={manager:Qb},this.iframes[bb._key()]=Lb,Qb}_isIframeWebStorageSupported(bb,Lb){this.iframes[bb._key()].send(nV,{type:nV},(Qb=>{var Yb;const Vb=null===(Yb=null===Qb||void 0===Qb?void 0:Qb[0])||void 0===Yb?void 0:Yb[nV];void 0!==Vb&&Lb(!!Vb),Nb(bb,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(bb){const Lb=bb._key();return this.originValidationPromises[Lb]||(this.originValidationPromises[Lb]=oV(bb)),this.originValidationPromises[Lb]}get _shouldInitProactively(){return lL()||wL()||aL()}};class RV{constructor(bb){this.factorId=bb}_process(bb,Lb,Qb){switch(Lb.type){case"enroll":return this._finalizeEnroll(bb,Lb.credential,Qb);case"signin":return this._finalizeSignIn(bb,Lb.credential);default:return Jb("unexpected MultiFactorSessionType")}}}class dV extends RV{constructor(bb){super("phone"),this.credential=bb}static _fromCredential(bb){return new dV(bb)}_finalizeEnroll(bb,Lb,Qb){return function(bb,Lb){return hb(bb,"POST","/v2/accounts/mfaEnrollment:finalize",Bb(bb,Lb))}(bb,{idToken:Lb,displayName:Qb,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(bb,Lb){return function(bb,Lb){return hb(bb,"POST","/v2/accounts/mfaSignIn:finalize",Bb(bb,Lb))}(bb,{mfaPendingCredential:Lb,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class bH{constructor(){}static assertion(bb){return dV._fromCredential(bb)}}bH.FACTOR_ID="phone";class LH{static assertionForEnrollment(bb,Lb){return QH._fromSecret(bb,Lb)}static assertionForSignIn(bb,Lb){return QH._fromEnrollmentId(bb,Lb)}static async generateSecret(bb){const Lb=bb;gb("undefined"!==typeof Lb.auth,"internal-error");const Qb=await(Yb=Lb.auth,Vb={idToken:Lb.credential,totpEnrollmentInfo:{}},hb(Yb,"POST","/v2/accounts/mfaEnrollment:start",Bb(Yb,Vb)));var Yb,Vb;return YH._fromStartTotpMfaEnrollmentResponse(Qb,Lb.auth)}}LH.FACTOR_ID="totp";class QH extends RV{constructor(bb,Lb,Qb){super("totp"),this.otp=bb,this.enrollmentId=Lb,this.secret=Qb}static _fromSecret(bb,Lb){return new QH(Lb,void 0,bb)}static _fromEnrollmentId(bb,Lb){return new QH(Lb,bb)}async _finalizeEnroll(bb,Lb,Qb){return gb("undefined"!==typeof this.secret,bb,"argument-error"),function(bb,Lb){return hb(bb,"POST","/v2/accounts/mfaEnrollment:finalize",Bb(bb,Lb))}(bb,{idToken:Lb,displayName:Qb,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(bb,Lb){gb(void 0!==this.enrollmentId&&void 0!==this.otp,bb,"argument-error");const Qb={verificationCode:this.otp};return function(bb,Lb){return hb(bb,"POST","/v2/accounts/mfaSignIn:finalize",Bb(bb,Lb))}(bb,{mfaPendingCredential:Lb,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:Qb})}}class YH{constructor(bb,Lb,Qb,Yb,Vb,Hb,Sb){this.sessionInfo=Hb,this.auth=Sb,this.secretKey=bb,this.hashingAlgorithm=Lb,this.codeLength=Qb,this.codeIntervalSeconds=Yb,this.enrollmentCompletionDeadline=Vb}static _fromStartTotpMfaEnrollmentResponse(bb,Lb){return new YH(bb.totpSessionInfo.sharedSecretKey,bb.totpSessionInfo.hashingAlgorithm,bb.totpSessionInfo.verificationCodeLength,bb.totpSessionInfo.periodSec,new Date(bb.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),bb.totpSessionInfo.sessionInfo,Lb)}_makeTotpVerificationInfo(bb){return{sessionInfo:this.sessionInfo,verificationCode:bb}}generateQrCodeUrl(bb,Lb){var Qb;let Yb=!1;return(VH(bb)||VH(Lb))&&(Yb=!0),Yb&&(VH(bb)&&(bb=(null===(Qb=this.auth.currentUser)||void 0===Qb?void 0:Qb.email)||"unknownuser"),VH(Lb)&&(Lb=this.auth.name)),`otpauth://totp/${Lb}:${bb}?secret=${this.secretKey}&issuer=${Lb}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function VH(bb){return"undefined"===typeof bb||0===(null===bb||void 0===bb?void 0:bb.length)}var HH="@firebase/auth",SH="0.23.2";class rH{constructor(bb){this.auth=bb,this.internalListeners=new Map}getUid(){var bb;return this.assertAuthConfigured(),(null===(bb=this.auth.currentUser)||void 0===bb?void 0:bb.uid)||null}async getToken(bb){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(bb)}}addAuthTokenListener(bb){if(this.assertAuthConfigured(),this.internalListeners.has(bb))return;const Lb=this.auth.onIdTokenChanged((Lb=>{bb((null===Lb||void 0===Lb?void 0:Lb.stsTokenManager.accessToken)||null)}));this.internalListeners.set(bb,Lb),this.updateProactiveRefresh()}removeAuthTokenListener(bb){this.assertAuthConfigured();const Lb=this.internalListeners.get(bb);Lb&&(this.internalListeners.delete(bb),Lb(),this.updateProactiveRefresh())}assertAuthConfigured(){gb(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const fH=(0,Yb.F)("authIdTokenMaxAge")||300;let mH=null;const AH=bb=>async Lb=>{const Qb=Lb&&await Lb.getIdTokenResult(),Yb=Qb&&((new Date).getTime()-Date.parse(Qb.issuedAtTime))/1e3;if(Yb&&Yb>fH)return;const Vb=null===Qb||void 0===Qb?void 0:Qb.token;mH!==Vb&&(mH=Vb,await fetch(bb,{method:Vb?"POST":"DELETE",headers:Vb?{Authorization:`Bearer ${Vb}`}:{}}))};function FH(){let bb=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,Vb.J)();const Lb=(0,Vb.w)(bb,"auth");if(Lb.isInitialized())return Lb.getImmediate();const Qb=IL(bb,{popupRedirectResolver:vV,persistence:[BY,lY,sY]}),Hb=(0,Yb.F)("authTokenSyncURL");if(Hb){const bb=AH(Hb);VY(Qb,bb,(()=>bb(Qb.currentUser))),YY(Qb,(Lb=>bb(Lb)))}const Sb=(0,Yb.D)("auth");return Sb&&EL(Qb,`http://${Sb}`),Qb}var wH;wH="Browser",(0,Vb.A)(new rb.f("auth",((bb,Lb)=>{let{options:Qb}=Lb;const Yb=bb.getProvider("app").getImmediate(),Vb=bb.getProvider("heartbeat"),Hb=bb.getProvider("app-check-internal"),{apiKey:Sb,authDomain:rb}=Yb.options;gb(Sb&&!Sb.includes(":"),"invalid-api-key",{appName:Yb.name});const fb={apiKey:Sb,authDomain:rb,clientPlatform:wH,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:NL(wH)},mb=new ML(Yb,Vb,Hb,fb);return function(bb,Lb){const Qb=(null===Lb||void 0===Lb?void 0:Lb.persistence)||[],Yb=(Array.isArray(Qb)?Qb:[Qb]).map(HL);(null===Lb||void 0===Lb?void 0:Lb.errorMap)&&bb._updateErrorMap(Lb.errorMap),bb._initializeWithPersistence(Yb,null===Lb||void 0===Lb?void 0:Lb.popupRedirectResolver)}(mb,Qb),mb}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((bb,Lb,Qb)=>{bb.getProvider("auth-internal").initialize()}))),(0,Vb.A)(new rb.f("auth-internal",(bb=>(bb=>new rH(bb))(oL(bb.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,Vb.U)(HH,SH,function(bb){switch(bb){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(wH)),(0,Vb.U)(HH,SH,"esm2017")}};Object.freeze(modules);for(const bb in modules)Object.freeze(modules[bb]);