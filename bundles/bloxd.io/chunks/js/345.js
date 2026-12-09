/*! For license information please see 8wx45.345.77eb6926.chunk.js.LICENSE.txt */
export const id = 345;
export const ids = [345];
export const modules = {
    45386: (tt, pt, ht) => {
        ht.r(pt), ht.d(pt, {
          ActionCodeOperation: () => Tt,
          ActionCodeURL: () => Jp,
          AuthCredential: () => Zp,
          AuthErrorCodes: () => it,
          EmailAuthCredential: () => cp,
          EmailAuthProvider: () => ph,
          FacebookAuthProvider: () => Ah,
          FactorId: () => Gt,
          GithubAuthProvider: () => Uh,
          GoogleAuthProvider: () => bh,
          OAuthCredential: () => ap,
          OAuthProvider: () => Rh,
          OperationType: () => mt,
          PhoneAuthCredential: () => Sp,
          PhoneAuthProvider: () => LR,
          PhoneMultiFactorGenerator: () => hA,
          ProviderId: () => et,
          RecaptchaVerifier: () => aL,
          SAMLAuthProvider: () => eh,
          SignInMethod: () => kt,
          TotpMultiFactorGenerator: () => LA,
          TotpSecret: () => AA,
          TwitterAuthProvider: () => kh,
          applyActionCode: () => uh,
          beforeAuthStateChanged: () => bL,
          browserLocalPersistence: () => QL,
          browserPopupRedirectResolver: () => JR,
          browserSessionPersistence: () => BL,
          checkActionCode: () => Ph,
          confirmPasswordReset: () => Wh,
          connectAuthEmulator: () => Fp,
          createUserWithEmailAndPassword: () => Fh,
          debugErrorMap: () => rt,
          deleteUser: () => mL,
          fetchSignInMethodsForEmail: () => Nh,
          getAdditionalUserInfo: () => hL,
          getAuth: () => OA,
          getIdToken: () => Ht,
          getIdTokenResult: () => Vt,
          getMultiFactorResolver: () => rL,
          getRedirectResult: () => MR,
          inMemoryPersistence: () => Gp,
          indexedDBLocalPersistence: () => vL,
          initializeAuth: () => gp,
          initializeRecaptchaConfig: () => RL,
          isSignInWithEmailLink: () => Zh,
          linkWithCredential: () => Dh,
          linkWithPhoneNumber: () => JL,
          linkWithPopup: () => OR,
          linkWithRedirect: () => DR,
          multiFactor: () => iL,
          onAuthStateChanged: () => UL,
          onIdTokenChanged: () => AL,
          parseActionCodeURL: () => th,
          prodErrorMap: () => ft,
          reauthenticateWithCredential: () => Mh,
          reauthenticateWithPhoneNumber: () => tR,
          reauthenticateWithPopup: () => TR,
          reauthenticateWithRedirect: () => BR,
          reload: () => pp,
          sendEmailVerification: () => wh,
          sendPasswordResetEmail: () => dh,
          sendSignInLinkToEmail: () => vh,
          setPersistence: () => LL,
          signInAnonymously: () => rh,
          signInWithCredential: () => Bh,
          signInWithCustomToken: () => Ch,
          signInWithEmailAndPassword: () => nh,
          signInWithEmailLink: () => yh,
          signInWithPhoneNumber: () => SL,
          signInWithPopup: () => mR,
          signInWithRedirect: () => YR,
          signOut: () => kL,
          unlink: () => qh,
          updateCurrentUser: () => eL,
          updateEmail: () => Vh,
          updatePassword: () => ch,
          updatePhoneNumber: () => hR,
          updateProfile: () => Hh,
          useDeviceLanguage: () => GL,
          verifyBeforeUpdateEmail: () => xh,
          verifyPasswordResetCode: () => gh
        });
        var Lt = ht(45371),
          Rt = ht(45357);

        function At(tt, pt) {
          var ht = {};
          for (var Lt in tt) Object.prototype.hasOwnProperty.call(tt, Lt) && pt.indexOf(Lt) < 0 && (ht[Lt] = tt[Lt]);
          if (null != tt && "function" === typeof Object.getOwnPropertySymbols) {
            var Rt = 0;
            for (Lt = Object.getOwnPropertySymbols(tt); Rt < Lt.length; Rt++) pt.indexOf(Lt[Rt]) < 0 && Object.prototype.propertyIsEnumerable.call(tt, Lt[Rt]) && (ht[Lt[Rt]] = tt[Lt[Rt]])
          }
          return ht
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var bt = ht(45380),
          Ut = ht(45363);
        const Gt = {
            PHONE: "phone",
            TOTP: "totp"
          },
          et = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          kt = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          mt = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          Tt = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function Ot() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const rt = function() {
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
          ft = Ot,
          Kt = new Lt.g("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          it = {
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
          qt = new bt.f("@firebase/auth");

        function ot(tt) {
          if (qt.logLevel <= bt.d.ERROR) {
            for (var pt = arguments.length, ht = new Array(pt > 1 ? pt - 1 : 0), Lt = 1; Lt < pt; Lt++) ht[Lt - 1] = arguments[Lt];
            qt.error(`Auth (${Rt.d}): ${tt}`, ...ht)
          }
        }

        function It(tt) {
          for (var pt = arguments.length, ht = new Array(pt > 1 ? pt - 1 : 0), Lt = 1; Lt < pt; Lt++) ht[Lt - 1] = arguments[Lt];
          throw Dt(tt, ...ht)
        }

        function Qt(tt) {
          for (var pt = arguments.length, ht = new Array(pt > 1 ? pt - 1 : 0), Lt = 1; Lt < pt; Lt++) ht[Lt - 1] = arguments[Lt];
          return Dt(tt, ...ht)
        }

        function Yt(tt, pt, ht) {
          const Rt = Object.assign(Object.assign({}, ft()), {
            [pt]: ht
          });
          return new Lt.g("auth", "Firebase", Rt).create(pt, {
            appName: tt.name
          })
        }

        function Bt(tt, pt, ht) {
          if (!(pt instanceof ht)) throw ht.name !== pt.constructor.name && It(tt, "argument-error"), Yt(tt, "argument-error", `Type of ${pt.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function Dt(tt) {
          for (var pt = arguments.length, ht = new Array(pt > 1 ? pt - 1 : 0), Lt = 1; Lt < pt; Lt++) ht[Lt - 1] = arguments[Lt];
          if ("string" !== typeof tt) {
            const pt = ht[0],
              Lt = [...ht.slice(1)];
            return Lt[0] && (Lt[0].appName = tt.name), tt._errorFactory.create(pt, ...Lt)
          }
          return Kt.create(tt, ...ht)
        }

        function Mt(tt, pt) {
          if (!tt) {
            for (var ht = arguments.length, Lt = new Array(ht > 2 ? ht - 2 : 0), Rt = 2; Rt < ht; Rt++) Lt[Rt - 2] = arguments[Rt];
            throw Dt(pt, ...Lt)
          }
        }

        function Ct(tt) {
          const pt = "INTERNAL ASSERTION FAILED: " + tt;
          throw ot(pt), new Error(pt)
        }

        function jt(tt, pt) {
          tt || Ct(pt)
        }

        function lt() {
          var tt;
          return "undefined" !== typeof self && (null === (tt = self.location) || void 0 === tt ? void 0 : tt.href) || ""
        }

        function Xt() {
          return "http:" === st() || "https:" === st()
        }

        function st() {
          var tt;
          return "undefined" !== typeof self && (null === (tt = self.location) || void 0 === tt ? void 0 : tt.protocol) || null
        }
        class dt {
          constructor(tt, pt) {
            this.shortDelay = tt, this.longDelay = pt, jt(pt > tt, "Short delay should be less than long delay!"), this.isMobile = (0, Lt.T)() || (0, Lt.X)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (Xt() || (0, Lt.I)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function Wt(tt, pt) {
          jt(tt.emulator, "Emulator should always be set here");
          const {
            url: ht
          } = tt.emulator;
          return pt ? `${ht}${pt.startsWith("/")?pt.slice(1):pt}` : ht
        }
        class ut {
          static initialize(tt, pt, ht) {
            this.fetchImpl = tt, pt && (this.headersImpl = pt), ht && (this.responseImpl = ht)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void Ct("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void Ct("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void Ct("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const Pt = {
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
          gt = new dt(3e4, 6e4);

        function Ft(tt, pt) {
          return tt.tenantId && !pt.tenantId ? Object.assign(Object.assign({}, pt), {
            tenantId: tt.tenantId
          }) : pt
        }
        async function nt(tt, pt, ht, Rt) {
          return vt(tt, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let At = {},
              bt = {};
            Rt && ("GET" === pt ? bt = Rt : At = {
              body: JSON.stringify(Rt)
            });
            const Ut = (0, Lt._)(Object.assign({
                key: tt.config.apiKey
              }, bt)).slice(1),
              Gt = await tt._getAdditionalHeaders();
            return Gt["Content-Type"] = "application/json", tt.languageCode && (Gt["X-Firebase-Locale"] = tt.languageCode), ut.fetch()(yt(tt, tt.config.apiHost, ht, Ut), Object.assign({
              method: pt,
              headers: Gt,
              referrerPolicy: "no-referrer"
            }, At))
          }))
        }
        async function vt(tt, pt, ht) {
          tt._canInitEmulator = !1;
          const Rt = Object.assign(Object.assign({}, Pt), pt);
          try {
            const pt = new Nt(tt),
              Lt = await Promise.race([ht(), pt.promise]);
            pt.clearNetworkTimeout();
            const At = await Lt.json();
            if ("needConfirmation" in At) throw wt(tt, "account-exists-with-different-credential", At);
            if (Lt.ok && !("errorMessage" in At)) return At;
            {
              const pt = Lt.ok ? At.errorMessage : At.error.message,
                [ht, bt] = pt.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === ht) throw wt(tt, "credential-already-in-use", At);
              if ("EMAIL_EXISTS" === ht) throw wt(tt, "email-already-in-use", At);
              if ("USER_DISABLED" === ht) throw wt(tt, "user-disabled", At);
              const Ut = Rt[ht] || ht.toLowerCase().replace(/[_\s]+/g, "-");
              if (bt) throw Yt(tt, Ut, bt);
              It(tt, Ut)
            }
          } catch (At) {
            if (At instanceof Lt.h) throw At;
            It(tt, "network-request-failed", {
              message: String(At)
            })
          }
        }
        async function Zt(tt, pt, ht, Lt) {
          let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const At = await nt(tt, pt, ht, Lt, Rt);
          return "mfaPendingCredential" in At && It(tt, "multi-factor-auth-required", {
            _serverResponse: At
          }), At
        }

        function yt(tt, pt, ht, Lt) {
          const Rt = `${pt}${ht}?${Lt}`;
          return tt.config.emulator ? Wt(tt.config, Rt) : `${tt.config.apiScheme}://${Rt}`
        }
        class Nt {
          constructor(tt) {
            this.auth = tt, this.timer = null, this.promise = new Promise(((tt, pt) => {
              this.timer = setTimeout((() => pt(Qt(this.auth, "network-request-failed"))), gt.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function wt(tt, pt, ht) {
          const Lt = {
            appName: tt.name
          };
          ht.email && (Lt.email = ht.email), ht.phoneNumber && (Lt.phoneNumber = ht.phoneNumber);
          const Rt = Qt(tt, pt, Lt);
          return Rt.customData._tokenResponse = ht, Rt
        }

        function xt(tt) {
          if (tt) try {
            const pt = new Date(Number(tt));
            if (!isNaN(pt.getTime())) return pt.toUTCString()
          } catch (pt) {}
        }

        function Ht(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, Lt.F)(tt).getIdToken(pt)
        }
        async function Vt(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const ht = (0, Lt.F)(tt),
            Rt = await ht.getIdToken(pt),
            At = zt(Rt);
          Mt(At && At.exp && At.auth_time && At.iat, ht.auth, "internal-error");
          const bt = "object" === typeof At.firebase ? At.firebase : void 0,
            Ut = null === bt || void 0 === bt ? void 0 : bt.sign_in_provider;
          return {
            claims: At,
            token: Rt,
            authTime: xt(ct(At.auth_time)),
            issuedAtTime: xt(ct(At.iat)),
            expirationTime: xt(ct(At.exp)),
            signInProvider: Ut || null,
            signInSecondFactor: (null === bt || void 0 === bt ? void 0 : bt.sign_in_second_factor) || null
          }
        }

        function ct(tt) {
          return 1e3 * Number(tt)
        }

        function zt(tt) {
          const [pt, ht, Rt] = tt.split(".");
          if (void 0 === pt || void 0 === ht || void 0 === Rt) return ot("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const tt = (0, Lt.l)(ht);
            return tt ? JSON.parse(tt) : (ot("Failed to decode base64 JWT payload"), null)
          } catch (At) {
            return ot("Caught error parsing JWT payload as JSON", null === At || void 0 === At ? void 0 : At.toString()), null
          }
        }
        async function Et(tt, pt) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return pt;
          try {
            return await pt
          } catch (ht) {
            throw ht instanceof Lt.h && function(tt) {
              let {
                code: pt
              } = tt;
              return "auth/user-disabled" === pt || "auth/user-token-expired" === pt
            }(ht) && tt.auth.currentUser === tt && await tt.auth.signOut(), ht
          }
        }
        class St {
          constructor(tt) {
            this.user = tt, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(tt) {
            var pt;
            if (tt) {
              const tt = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), tt
            } {
              this.errorBackoff = 3e4;
              const tt = (null !== (pt = this.user.stsTokenManager.expirationTime) && void 0 !== pt ? pt : 0) - Date.now() - 3e5;
              return Math.max(0, tt)
            }
          }
          schedule() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const pt = this.getInterval(tt);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), pt)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (tt) {
              return void("auth/network-request-failed" === (null === tt || void 0 === tt ? void 0 : tt.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class Jt {
          constructor(tt, pt) {
            this.createdAt = tt, this.lastLoginAt = pt, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = xt(this.lastLoginAt), this.creationTime = xt(this.createdAt)
          }
          _copy(tt) {
            this.createdAt = tt.createdAt, this.lastLoginAt = tt.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function tp(tt) {
          var pt;
          const ht = tt.auth,
            Lt = await tt.getIdToken(),
            Rt = await Et(tt, async function(tt, pt) {
              return nt(tt, "POST", "/v1/accounts:lookup", pt)
            }(ht, {
              idToken: Lt
            }));
          Mt(null === Rt || void 0 === Rt ? void 0 : Rt.users.length, ht, "internal-error");
          const bt = Rt.users[0];
          tt._notifyReloadListener(bt);
          const Ut = (null === (pt = bt.providerUserInfo) || void 0 === pt ? void 0 : pt.length) ? bt.providerUserInfo.map((tt => {
            var {
              providerId: pt
            } = tt, ht = At(tt, ["providerId"]);
            return {
              providerId: pt,
              uid: ht.rawId || "",
              displayName: ht.displayName || null,
              email: ht.email || null,
              phoneNumber: ht.phoneNumber || null,
              photoURL: ht.photoUrl || null
            }
          })) : [];
          const Gt = (et = tt.providerData, kt = Ut, [...et.filter((tt => !kt.some((pt => pt.providerId === tt.providerId)))), ...kt]);
          var et, kt;
          const mt = tt.isAnonymous,
            Tt = !(tt.email && bt.passwordHash) && !(null === Gt || void 0 === Gt ? void 0 : Gt.length),
            Ot = !!mt && Tt,
            rt = {
              uid: bt.localId,
              displayName: bt.displayName || null,
              photoURL: bt.photoUrl || null,
              email: bt.email || null,
              emailVerified: bt.emailVerified || !1,
              phoneNumber: bt.phoneNumber || null,
              tenantId: bt.tenantId || null,
              providerData: Gt,
              metadata: new Jt(bt.createdAt, bt.lastLoginAt),
              isAnonymous: Ot
            };
          Object.assign(tt, rt)
        }
        async function pp(tt) {
          const pt = (0, Lt.F)(tt);
          await tp(pt), await pt.auth._persistUserIfCurrent(pt), pt.auth._notifyListenersIfCurrent(pt)
        }
        class hp {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(tt) {
            Mt(tt.idToken, "internal-error"), Mt("undefined" !== typeof tt.idToken, "internal-error"), Mt("undefined" !== typeof tt.refreshToken, "internal-error");
            const pt = "expiresIn" in tt && "undefined" !== typeof tt.expiresIn ? Number(tt.expiresIn) : function(tt) {
              const pt = zt(tt);
              return Mt(pt, "internal-error"), Mt("undefined" !== typeof pt.exp, "internal-error"), Mt("undefined" !== typeof pt.iat, "internal-error"), Number(pt.exp) - Number(pt.iat)
            }(tt.idToken);
            this.updateTokensAndExpiration(tt.idToken, tt.refreshToken, pt)
          }
          async getToken(tt) {
            let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return Mt(!this.accessToken || this.refreshToken, tt, "user-token-expired"), pt || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(tt, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(tt, pt) {
            const {
              accessToken: ht,
              refreshToken: Rt,
              expiresIn: At
            } = await async function(tt, pt) {
              const ht = await vt(tt, {}, (async () => {
                const ht = (0, Lt._)({
                    grant_type: "refresh_token",
                    refresh_token: pt
                  }).slice(1),
                  {
                    tokenApiHost: Rt,
                    apiKey: At
                  } = tt.config,
                  bt = yt(tt, Rt, "/v1/token", `key=${At}`),
                  Ut = await tt._getAdditionalHeaders();
                return Ut["Content-Type"] = "application/x-www-form-urlencoded", ut.fetch()(bt, {
                  method: "POST",
                  headers: Ut,
                  body: ht
                })
              }));
              return {
                accessToken: ht.access_token,
                expiresIn: ht.expires_in,
                refreshToken: ht.refresh_token
              }
            }(tt, pt);
            this.updateTokensAndExpiration(ht, Rt, Number(At))
          }
          updateTokensAndExpiration(tt, pt, ht) {
            this.refreshToken = pt || null, this.accessToken = tt || null, this.expirationTime = Date.now() + 1e3 * ht
          }
          static fromJSON(tt, pt) {
            const {
              refreshToken: ht,
              accessToken: Lt,
              expirationTime: Rt
            } = pt, At = new hp;
            return ht && (Mt("string" === typeof ht, "internal-error", {
              appName: tt
            }), At.refreshToken = ht), Lt && (Mt("string" === typeof Lt, "internal-error", {
              appName: tt
            }), At.accessToken = Lt), Rt && (Mt("number" === typeof Rt, "internal-error", {
              appName: tt
            }), At.expirationTime = Rt), At
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(tt) {
            this.accessToken = tt.accessToken, this.refreshToken = tt.refreshToken, this.expirationTime = tt.expirationTime
          }
          _clone() {
            return Object.assign(new hp, this.toJSON())
          }
          _performRefresh() {
            return Ct("not implemented")
          }
        }

        function Lp(tt, pt) {
          Mt("string" === typeof tt || "undefined" === typeof tt, "internal-error", {
            appName: pt
          })
        }
        class Rp {
          constructor(tt) {
            var {
              uid: pt,
              auth: ht,
              stsTokenManager: Lt
            } = tt, Rt = At(tt, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new St(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = pt, this.auth = ht, this.stsTokenManager = Lt, this.accessToken = Lt.accessToken, this.displayName = Rt.displayName || null, this.email = Rt.email || null, this.emailVerified = Rt.emailVerified || !1, this.phoneNumber = Rt.phoneNumber || null, this.photoURL = Rt.photoURL || null, this.isAnonymous = Rt.isAnonymous || !1, this.tenantId = Rt.tenantId || null, this.providerData = Rt.providerData ? [...Rt.providerData] : [], this.metadata = new Jt(Rt.createdAt || void 0, Rt.lastLoginAt || void 0)
          }
          async getIdToken(tt) {
            const pt = await Et(this, this.stsTokenManager.getToken(this.auth, tt));
            return Mt(pt, this.auth, "internal-error"), this.accessToken !== pt && (this.accessToken = pt, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), pt
          }
          getIdTokenResult(tt) {
            return Vt(this, tt)
          }
          reload() {
            return pp(this)
          }
          _assign(tt) {
            this !== tt && (Mt(this.uid === tt.uid, this.auth, "internal-error"), this.displayName = tt.displayName, this.photoURL = tt.photoURL, this.email = tt.email, this.emailVerified = tt.emailVerified, this.phoneNumber = tt.phoneNumber, this.isAnonymous = tt.isAnonymous, this.tenantId = tt.tenantId, this.providerData = tt.providerData.map((tt => Object.assign({}, tt))), this.metadata._copy(tt.metadata), this.stsTokenManager._assign(tt.stsTokenManager))
          }
          _clone(tt) {
            const pt = new Rp(Object.assign(Object.assign({}, this), {
              auth: tt,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return pt.metadata._copy(this.metadata), pt
          }
          _onReload(tt) {
            Mt(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = tt, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(tt) {
            this.reloadListener ? this.reloadListener(tt) : this.reloadUserInfo = tt
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(tt) {
            let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              ht = !1;
            tt.idToken && tt.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(tt), ht = !0), pt && await tp(this), await this.auth._persistUserIfCurrent(this), ht && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const tt = await this.getIdToken();
            return await Et(this, async function(tt, pt) {
              return nt(tt, "POST", "/v1/accounts:delete", pt)
            }(this.auth, {
              idToken: tt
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
              providerData: this.providerData.map((tt => Object.assign({}, tt))),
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
          static _fromJSON(tt, pt) {
            var ht, Lt, Rt, At, bt, Ut, Gt, et;
            const kt = null !== (ht = pt.displayName) && void 0 !== ht ? ht : void 0,
              mt = null !== (Lt = pt.email) && void 0 !== Lt ? Lt : void 0,
              Tt = null !== (Rt = pt.phoneNumber) && void 0 !== Rt ? Rt : void 0,
              Ot = null !== (At = pt.photoURL) && void 0 !== At ? At : void 0,
              rt = null !== (bt = pt.tenantId) && void 0 !== bt ? bt : void 0,
              ft = null !== (Ut = pt._redirectEventId) && void 0 !== Ut ? Ut : void 0,
              Kt = null !== (Gt = pt.createdAt) && void 0 !== Gt ? Gt : void 0,
              it = null !== (et = pt.lastLoginAt) && void 0 !== et ? et : void 0,
              {
                uid: qt,
                emailVerified: ot,
                isAnonymous: It,
                providerData: Qt,
                stsTokenManager: Yt
              } = pt;
            Mt(qt && Yt, tt, "internal-error");
            const Bt = hp.fromJSON(this.name, Yt);
            Mt("string" === typeof qt, tt, "internal-error"), Lp(kt, tt.name), Lp(mt, tt.name), Mt("boolean" === typeof ot, tt, "internal-error"), Mt("boolean" === typeof It, tt, "internal-error"), Lp(Tt, tt.name), Lp(Ot, tt.name), Lp(rt, tt.name), Lp(ft, tt.name), Lp(Kt, tt.name), Lp(it, tt.name);
            const Dt = new Rp({
              uid: qt,
              auth: tt,
              email: mt,
              emailVerified: ot,
              displayName: kt,
              isAnonymous: It,
              photoURL: Ot,
              phoneNumber: Tt,
              tenantId: rt,
              stsTokenManager: Bt,
              createdAt: Kt,
              lastLoginAt: it
            });
            return Qt && Array.isArray(Qt) && (Dt.providerData = Qt.map((tt => Object.assign({}, tt)))), ft && (Dt._redirectEventId = ft), Dt
          }
          static async _fromIdTokenResponse(tt, pt) {
            let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const Lt = new hp;
            Lt.updateFromServerResponse(pt);
            const Rt = new Rp({
              uid: pt.localId,
              auth: tt,
              stsTokenManager: Lt,
              isAnonymous: ht
            });
            return await tp(Rt), Rt
          }
        }
        const Ap = new Map;

        function bp(tt) {
          jt(tt instanceof Function, "Expected a class definition");
          let pt = Ap.get(tt);
          return pt ? (jt(pt instanceof tt, "Instance stored in cache mismatched with class"), pt) : (pt = new tt, Ap.set(tt, pt), pt)
        }
        class Up {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(tt, pt) {
            this.storage[tt] = pt
          }
          async _get(tt) {
            const pt = this.storage[tt];
            return void 0 === pt ? null : pt
          }
          async _remove(tt) {
            delete this.storage[tt]
          }
          _addListener(tt, pt) {}
          _removeListener(tt, pt) {}
        }
        Up.type = "NONE";
        const Gp = Up;

        function ep(tt, pt, ht) {
          return `firebase:${tt}:${pt}:${ht}`
        }
        class kp {
          constructor(tt, pt, ht) {
            this.persistence = tt, this.auth = pt, this.userKey = ht;
            const {
              config: Lt,
              name: Rt
            } = this.auth;
            this.fullUserKey = ep(this.userKey, Lt.apiKey, Rt), this.fullPersistenceKey = ep("persistence", Lt.apiKey, Rt), this.boundEventHandler = pt._onStorageEvent.bind(pt), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(tt) {
            return this.persistence._set(this.fullUserKey, tt.toJSON())
          }
          async getCurrentUser() {
            const tt = await this.persistence._get(this.fullUserKey);
            return tt ? Rp._fromJSON(this.auth, tt) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(tt) {
            if (this.persistence === tt) return;
            const pt = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = tt, pt ? this.setCurrentUser(pt) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(tt, pt) {
            let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!pt.length) return new kp(bp(Gp), tt, ht);
            const Lt = (await Promise.all(pt.map((async tt => {
              if (await tt._isAvailable()) return tt
            })))).filter((tt => tt));
            let Rt = Lt[0] || bp(Gp);
            const At = ep(ht, tt.config.apiKey, tt.name);
            let bt = null;
            for (const et of pt) try {
              const pt = await et._get(At);
              if (pt) {
                const ht = Rp._fromJSON(tt, pt);
                et !== Rt && (bt = ht), Rt = et;
                break
              }
            } catch (Gt) {}
            const Ut = Lt.filter((tt => tt._shouldAllowMigration));
            return Rt._shouldAllowMigration && Ut.length ? (Rt = Ut[0], bt && await Rt._set(At, bt.toJSON()), await Promise.all(pt.map((async tt => {
              if (tt !== Rt) try {
                await tt._remove(At)
              } catch (Gt) {}
            }))), new kp(Rt, tt, ht)) : new kp(Rt, tt, ht)
          }
        }

        function mp(tt) {
          const pt = tt.toLowerCase();
          if (pt.includes("opera/") || pt.includes("opr/") || pt.includes("opios/")) return "Opera";
          if (fp(pt)) return "IEMobile";
          if (pt.includes("msie") || pt.includes("trident/")) return "IE";
          if (pt.includes("edge/")) return "Edge";
          if (Tp(pt)) return "Firefox";
          if (pt.includes("silk/")) return "Silk";
          if (ip(pt)) return "Blackberry";
          if (qp(pt)) return "Webos";
          if (Op(pt)) return "Safari";
          if ((pt.includes("chrome/") || rp(pt)) && !pt.includes("edge/")) return "Chrome";
          if (Kp(pt)) return "Android";
          {
            const pt = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              ht = tt.match(pt);
            if (2 === (null === ht || void 0 === ht ? void 0 : ht.length)) return ht[1]
          }
          return "Other"
        }

        function Tp() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Lt.H)();
          return /firefox\//i.test(tt)
        }

        function Op() {
          const tt = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Lt.H)()).toLowerCase();
          return tt.includes("safari/") && !tt.includes("chrome/") && !tt.includes("crios/") && !tt.includes("android")
        }

        function rp() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Lt.H)();
          return /crios\//i.test(tt)
        }

        function fp() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Lt.H)();
          return /iemobile/i.test(tt)
        }

        function Kp() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Lt.H)();
          return /android/i.test(tt)
        }

        function ip() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Lt.H)();
          return /blackberry/i.test(tt)
        }

        function qp() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Lt.H)();
          return /webos/i.test(tt)
        }

        function op() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Lt.H)();
          return /iphone|ipad|ipod/i.test(tt) || /macintosh/i.test(tt) && /mobile/i.test(tt)
        }

        function Ip() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Lt.H)();
          return op(tt) || Kp(tt) || qp(tt) || ip(tt) || /windows phone/i.test(tt) || fp(tt)
        }

        function Qp(tt) {
          let pt, ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (tt) {
            case "Browser":
              pt = mp((0, Lt.H)());
              break;
            case "Worker":
              pt = `${mp((0,Lt.H)())}-${tt}`;
              break;
            default:
              pt = tt
          }
          const At = ht.length ? ht.join(",") : "FirebaseCore-web";
          return `${pt}/JsCore/${Rt.d}/${At}`
        }
        async function Yp(tt, pt) {
          return nt(tt, "GET", "/v2/recaptchaConfig", Ft(tt, pt))
        }

        function Bp(tt) {
          return void 0 !== tt && void 0 !== tt.getResponse
        }

        function Dp(tt) {
          return void 0 !== tt && void 0 !== tt.enterprise
        }
        class Mp {
          constructor(tt) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === tt.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = tt.recaptchaKey.split("/")[3], this.emailPasswordEnabled = tt.recaptchaEnforcementState.some((tt => "EMAIL_PASSWORD_PROVIDER" === tt.provider && "OFF" !== tt.enforcementState))
          }
        }

        function Cp(tt) {
          return new Promise(((pt, ht) => {
            const Lt = document.createElement("script");
            Lt.setAttribute("src", tt), Lt.onload = pt, Lt.onerror = tt => {
                const pt = Qt("internal-error");
                pt.customData = tt, ht(pt)
              }, Lt.type = "text/javascript", Lt.charset = "UTF-8",
              function() {
                var tt, pt;
                return null !== (pt = null === (tt = document.getElementsByTagName("head")) || void 0 === tt ? void 0 : tt[0]) && void 0 !== pt ? pt : document
              }().appendChild(Lt)
          }))
        }

        function jp(tt) {
          return `__${tt}${Math.floor(1e6*Math.random())}`
        }
        class lp {
          constructor(tt) {
            this.type = "recaptcha-enterprise", this.auth = Wp(tt)
          }
          async verify() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function ht(pt, ht, Lt) {
              const Rt = window.grecaptcha;
              Dp(Rt) ? Rt.enterprise.ready((() => {
                Rt.enterprise.execute(pt, {
                  action: tt
                }).then((tt => {
                  ht(tt)
                })).catch((() => {
                  ht("NO_RECAPTCHA")
                }))
              })) : Lt(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((tt, Lt) => {
              (async function(tt) {
                if (!pt) {
                  if (null == tt.tenantId && null != tt._agentRecaptchaConfig) return tt._agentRecaptchaConfig.siteKey;
                  if (null != tt.tenantId && void 0 !== tt._tenantRecaptchaConfigs[tt.tenantId]) return tt._tenantRecaptchaConfigs[tt.tenantId].siteKey
                }
                return new Promise((async (pt, ht) => {
                  Yp(tt, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((Lt => {
                    if (void 0 !== Lt.recaptchaKey) {
                      const ht = new Mp(Lt);
                      return null == tt.tenantId ? tt._agentRecaptchaConfig = ht : tt._tenantRecaptchaConfigs[tt.tenantId] = ht, pt(ht.siteKey)
                    }
                    ht(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((tt => {
                    ht(tt)
                  }))
                }))
              })(this.auth).then((Rt => {
                if (!pt && Dp(window.grecaptcha)) ht(Rt, tt, Lt);
                else {
                  if ("undefined" === typeof window) return void Lt(new Error("RecaptchaVerifier is only supported in browser"));
                  Cp("https://www.google.com/recaptcha/enterprise.js?render=" + Rt).then((() => {
                    ht(Rt, tt, Lt)
                  })).catch((tt => {
                    Lt(tt)
                  }))
                }
              })).catch((tt => {
                Lt(tt)
              }))
            }))
          }
        }
        async function Xp(tt, pt, ht) {
          let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const Rt = new lp(tt);
          let At;
          try {
            At = await Rt.verify(ht)
          } catch (Ut) {
            At = await Rt.verify(ht, !0)
          }
          const bt = Object.assign({}, pt);
          return Lt ? Object.assign(bt, {
            captchaResp: At
          }) : Object.assign(bt, {
            captchaResponse: At
          }), Object.assign(bt, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(bt, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), bt
        }
        class sp {
          constructor(tt) {
            this.auth = tt, this.queue = []
          }
          pushCallback(tt, pt) {
            const ht = pt => new Promise(((ht, Lt) => {
              try {
                ht(tt(pt))
              } catch (Rt) {
                Lt(Rt)
              }
            }));
            ht.onAbort = pt, this.queue.push(ht);
            const Lt = this.queue.length - 1;
            return () => {
              this.queue[Lt] = () => Promise.resolve()
            }
          }
          async runMiddleware(tt) {
            if (this.auth.currentUser === tt) return;
            const pt = [];
            try {
              for (const ht of this.queue) await ht(tt), ht.onAbort && pt.push(ht.onAbort)
            } catch (ht) {
              pt.reverse();
              for (const tt of pt) try {
                tt()
              } catch (Lt) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === ht || void 0 === ht ? void 0 : ht.message
              })
            }
          }
        }
        class dp {
          constructor(tt, pt, ht, Lt) {
            this.app = tt, this.heartbeatServiceProvider = pt, this.appCheckServiceProvider = ht, this.config = Lt, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new Pp(this), this.idTokenSubscription = new Pp(this), this.beforeStateQueue = new sp(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = Kt, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = tt.name, this.clientVersion = Lt.sdkClientVersion
          }
          _initializeWithPersistence(tt, pt) {
            return pt && (this._popupRedirectResolver = bp(pt)), this._initializationPromise = this.queue((async () => {
              var ht, Lt;
              if (!this._deleted && (this.persistenceManager = await kp.create(this, tt), !this._deleted)) {
                if (null === (ht = this._popupRedirectResolver) || void 0 === ht ? void 0 : ht._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (Rt) {}
                await this.initializeCurrentUser(pt), this.lastNotifiedUid = (null === (Lt = this.currentUser) || void 0 === Lt ? void 0 : Lt.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const tt = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || tt ? this.currentUser && tt && this.currentUser.uid === tt.uid ? (this._currentUser._assign(tt), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(tt, !0) : void 0
          }
          async initializeCurrentUser(tt) {
            var pt;
            const ht = await this.assertedPersistence.getCurrentUser();
            let Lt = ht,
              Rt = !1;
            if (tt && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const ht = null === (pt = this.redirectUser) || void 0 === pt ? void 0 : pt._redirectEventId,
                At = null === Lt || void 0 === Lt ? void 0 : Lt._redirectEventId,
                bt = await this.tryRedirectSignIn(tt);
              ht && ht !== At || !(null === bt || void 0 === bt ? void 0 : bt.user) || (Lt = bt.user, Rt = !0)
            }
            if (!Lt) return this.directlySetCurrentUser(null);
            if (!Lt._redirectEventId) {
              if (Rt) try {
                await this.beforeStateQueue.runMiddleware(Lt)
              } catch (At) {
                Lt = ht, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(At)))
              }
              return Lt ? this.reloadAndSetCurrentUserOrClear(Lt) : this.directlySetCurrentUser(null)
            }
            return Mt(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === Lt._redirectEventId ? this.directlySetCurrentUser(Lt) : this.reloadAndSetCurrentUserOrClear(Lt)
          }
          async tryRedirectSignIn(tt) {
            let pt = null;
            try {
              pt = await this._popupRedirectResolver._completeRedirectFn(this, tt, !0)
            } catch (ht) {
              await this._setRedirectUser(null)
            }
            return pt
          }
          async reloadAndSetCurrentUserOrClear(tt) {
            try {
              await tp(tt)
            } catch (pt) {
              if ("auth/network-request-failed" !== (null === pt || void 0 === pt ? void 0 : pt.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(tt)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const tt = navigator;
              return tt.languages && tt.languages[0] || tt.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(tt) {
            const pt = tt ? (0, Lt.F)(tt) : null;
            return pt && Mt(pt.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(pt && pt._clone(this))
          }
          async _updateCurrentUser(tt) {
            let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return tt && Mt(this.tenantId === tt.tenantId, this, "tenant-id-mismatch"), pt || await this.beforeStateQueue.runMiddleware(tt), this.queue((async () => {
              await this.directlySetCurrentUser(tt), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(tt) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(bp(tt))
            }))
          }
          async initializeRecaptchaConfig() {
            const tt = await Yp(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              pt = new Mp(tt);
            if (null == this.tenantId ? this._agentRecaptchaConfig = pt : this._tenantRecaptchaConfigs[this.tenantId] = pt, pt.emailPasswordEnabled) {
              new lp(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(tt) {
            this._errorFactory = new Lt.g("auth", "Firebase", tt())
          }
          onAuthStateChanged(tt, pt, ht) {
            return this.registerStateListener(this.authStateSubscription, tt, pt, ht)
          }
          beforeAuthStateChanged(tt, pt) {
            return this.beforeStateQueue.pushCallback(tt, pt)
          }
          onIdTokenChanged(tt, pt, ht) {
            return this.registerStateListener(this.idTokenSubscription, tt, pt, ht)
          }
          toJSON() {
            var tt;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (tt = this._currentUser) || void 0 === tt ? void 0 : tt.toJSON()
            }
          }
          async _setRedirectUser(tt, pt) {
            const ht = await this.getOrInitRedirectPersistenceManager(pt);
            return null === tt ? ht.removeCurrentUser() : ht.setCurrentUser(tt)
          }
          async getOrInitRedirectPersistenceManager(tt) {
            if (!this.redirectPersistenceManager) {
              const pt = tt && bp(tt) || this._popupRedirectResolver;
              Mt(pt, this, "argument-error"), this.redirectPersistenceManager = await kp.create(this, [bp(pt._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(tt) {
            var pt, ht;
            return this._isInitialized && await this.queue((async () => {})), (null === (pt = this._currentUser) || void 0 === pt ? void 0 : pt._redirectEventId) === tt ? this._currentUser : (null === (ht = this.redirectUser) || void 0 === ht ? void 0 : ht._redirectEventId) === tt ? this.redirectUser : null
          }
          async _persistUserIfCurrent(tt) {
            if (tt === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(tt)))
          }
          _notifyListenersIfCurrent(tt) {
            tt === this.currentUser && this.notifyAuthListeners()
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
            var tt, pt;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const ht = null !== (pt = null === (tt = this.currentUser) || void 0 === tt ? void 0 : tt.uid) && void 0 !== pt ? pt : null;
            this.lastNotifiedUid !== ht && (this.lastNotifiedUid = ht, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(tt, pt, ht, Lt) {
            if (this._deleted) return () => {};
            const Rt = "function" === typeof pt ? pt : pt.next.bind(pt),
              At = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return Mt(At, this, "internal-error"), At.then((() => Rt(this.currentUser))), "function" === typeof pt ? tt.addObserver(pt, ht, Lt) : tt.addObserver(pt)
          }
          async directlySetCurrentUser(tt) {
            this.currentUser && this.currentUser !== tt && this._currentUser._stopProactiveRefresh(), tt && this.isProactiveRefreshEnabled && tt._startProactiveRefresh(), this.currentUser = tt, tt ? await this.assertedPersistence.setCurrentUser(tt) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(tt) {
            return this.operations = this.operations.then(tt, tt), this.operations
          }
          get assertedPersistence() {
            return Mt(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(tt) {
            tt && !this.frameworks.includes(tt) && (this.frameworks.push(tt), this.frameworks.sort(), this.clientVersion = Qp(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var tt;
            const pt = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (pt["X-Firebase-gmpid"] = this.app.options.appId);
            const ht = await (null === (tt = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === tt ? void 0 : tt.getHeartbeatsHeader());
            ht && (pt["X-Firebase-Client"] = ht);
            const Lt = await this._getAppCheckToken();
            return Lt && (pt["X-Firebase-AppCheck"] = Lt), pt
          }
          async _getAppCheckToken() {
            var tt;
            const pt = await (null === (tt = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === tt ? void 0 : tt.getToken());
            return (null === pt || void 0 === pt ? void 0 : pt.error) && function(tt) {
              if (qt.logLevel <= bt.d.WARN) {
                for (var pt = arguments.length, ht = new Array(pt > 1 ? pt - 1 : 0), Lt = 1; Lt < pt; Lt++) ht[Lt - 1] = arguments[Lt];
                qt.warn(`Auth (${Rt.d}): ${tt}`, ...ht)
              }
            }(`Error while retrieving App Check token: ${pt.error}`), null === pt || void 0 === pt ? void 0 : pt.token
          }
        }

        function Wp(tt) {
          return (0, Lt.F)(tt)
        }
        class Pp {
          constructor(tt) {
            this.auth = tt, this.observer = null, this.addObserver = (0, Lt.s)((tt => this.observer = tt))
          }
          get next() {
            return Mt(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function gp(tt, pt) {
          const ht = (0, Rt.B)(tt, "auth");
          if (ht.isInitialized()) {
            const tt = ht.getImmediate(),
              Rt = ht.getOptions();
            if ((0, Lt.w)(Rt, null !== pt && void 0 !== pt ? pt : {})) return tt;
            It(tt, "already-initialized")
          }
          return ht.initialize({
            options: pt
          })
        }

        function Fp(tt, pt, ht) {
          const Lt = Wp(tt);
          Mt(Lt._canInitEmulator, Lt, "emulator-config-failed"), Mt(/^https?:\/\//.test(pt), Lt, "invalid-emulator-scheme");
          const Rt = !!(null === ht || void 0 === ht ? void 0 : ht.disableWarnings),
            At = np(pt),
            {
              host: bt,
              port: Ut
            } = function(tt) {
              const pt = np(tt),
                ht = /(\/\/)?([^?#/]+)/.exec(tt.substr(pt.length));
              if (!ht) return {
                host: "",
                port: null
              };
              const Lt = ht[2].split("@").pop() || "",
                Rt = /^(\[[^\]]+\])(:|$)/.exec(Lt);
              if (Rt) {
                const tt = Rt[1];
                return {
                  host: tt,
                  port: vp(Lt.substr(tt.length + 1))
                }
              } {
                const [tt, pt] = Lt.split(":");
                return {
                  host: tt,
                  port: vp(pt)
                }
              }
            }(pt),
            Gt = null === Ut ? "" : `:${Ut}`;
          Lt.config.emulator = {
            url: `${At}//${bt}${Gt}/`
          }, Lt.settings.appVerificationDisabledForTesting = !0, Lt.emulatorConfig = Object.freeze({
            host: bt,
            port: Ut,
            protocol: At.replace(":", ""),
            options: Object.freeze({
              disableWarnings: Rt
            })
          }), Rt || function() {
            function tt() {
              const tt = document.createElement("p"),
                pt = tt.style;
              tt.innerText = "Running in emulator mode. Do not use with production credentials.", pt.position = "fixed", pt.width = "100%", pt.backgroundColor = "#ffffff", pt.border = ".1em solid #000000", pt.color = "#b50000", pt.bottom = "0px", pt.left = "0px", pt.margin = "0px", pt.zIndex = "10000", pt.textAlign = "center", tt.classList.add("firebase-emulator-warning"), document.body.appendChild(tt)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", tt) : tt())
          }()
        }

        function np(tt) {
          const pt = tt.indexOf(":");
          return pt < 0 ? "" : tt.substr(0, pt + 1)
        }

        function vp(tt) {
          if (!tt) return null;
          const pt = Number(tt);
          return isNaN(pt) ? null : pt
        }
        class Zp {
          constructor(tt, pt) {
            this.providerId = tt, this.signInMethod = pt
          }
          toJSON() {
            return Ct("not implemented")
          }
          _getIdTokenResponse(tt) {
            return Ct("not implemented")
          }
          _linkToIdToken(tt, pt) {
            return Ct("not implemented")
          }
          _getReauthenticationResolver(tt) {
            return Ct("not implemented")
          }
        }
        async function yp(tt, pt) {
          return nt(tt, "POST", "/v1/accounts:resetPassword", Ft(tt, pt))
        }
        async function Np(tt, pt) {
          return nt(tt, "POST", "/v1/accounts:update", pt)
        }
        async function wp(tt, pt) {
          return Zt(tt, "POST", "/v1/accounts:signInWithPassword", Ft(tt, pt))
        }
        async function xp(tt, pt) {
          return nt(tt, "POST", "/v1/accounts:sendOobCode", Ft(tt, pt))
        }
        async function Hp(tt, pt) {
          return xp(tt, pt)
        }
        async function Vp(tt, pt) {
          return xp(tt, pt)
        }
        class cp extends Zp {
          constructor(tt, pt, ht) {
            let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", ht), this._email = tt, this._password = pt, this._tenantId = Lt
          }
          static _fromEmailAndPassword(tt, pt) {
            return new cp(tt, pt, "password")
          }
          static _fromEmailAndCode(tt, pt) {
            return new cp(tt, pt, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(tt) {
            const pt = "string" === typeof tt ? JSON.parse(tt) : tt;
            if ((null === pt || void 0 === pt ? void 0 : pt.email) && (null === pt || void 0 === pt ? void 0 : pt.password)) {
              if ("password" === pt.signInMethod) return this._fromEmailAndPassword(pt.email, pt.password);
              if ("emailLink" === pt.signInMethod) return this._fromEmailAndCode(pt.email, pt.password, pt.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(tt) {
            var pt;
            switch (this.signInMethod) {
              case "password":
                const ht = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (pt = tt._getRecaptchaConfig()) || void 0 === pt ? void 0 : pt.emailPasswordEnabled) {
                  const pt = await Xp(tt, ht, "signInWithPassword");
                  return wp(tt, pt)
                }
                return wp(tt, ht).catch((async pt => {
                  if ("auth/missing-recaptcha-token" === pt.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const pt = await Xp(tt, ht, "signInWithPassword");
                    return wp(tt, pt)
                  }
                  return Promise.reject(pt)
                }));
              case "emailLink":
                return async function(tt, pt) {
                  return Zt(tt, "POST", "/v1/accounts:signInWithEmailLink", Ft(tt, pt))
                }(tt, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                It(tt, "internal-error")
            }
          }
          async _linkToIdToken(tt, pt) {
            switch (this.signInMethod) {
              case "password":
                return Np(tt, {
                  idToken: pt,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(tt, pt) {
                  return Zt(tt, "POST", "/v1/accounts:signInWithEmailLink", Ft(tt, pt))
                }(tt, {
                  idToken: pt,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                It(tt, "internal-error")
            }
          }
          _getReauthenticationResolver(tt) {
            return this._getIdTokenResponse(tt)
          }
        }
        async function zp(tt, pt) {
          return Zt(tt, "POST", "/v1/accounts:signInWithIdp", Ft(tt, pt))
        }
        class ap extends Zp {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(tt) {
            const pt = new ap(tt.providerId, tt.signInMethod);
            return tt.idToken || tt.accessToken ? (tt.idToken && (pt.idToken = tt.idToken), tt.accessToken && (pt.accessToken = tt.accessToken), tt.nonce && !tt.pendingToken && (pt.nonce = tt.nonce), tt.pendingToken && (pt.pendingToken = tt.pendingToken)) : tt.oauthToken && tt.oauthTokenSecret ? (pt.accessToken = tt.oauthToken, pt.secret = tt.oauthTokenSecret) : It("argument-error"), pt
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
          static fromJSON(tt) {
            const pt = "string" === typeof tt ? JSON.parse(tt) : tt,
              {
                providerId: ht,
                signInMethod: Lt
              } = pt,
              Rt = At(pt, ["providerId", "signInMethod"]);
            if (!ht || !Lt) return null;
            const bt = new ap(ht, Lt);
            return bt.idToken = Rt.idToken || void 0, bt.accessToken = Rt.accessToken || void 0, bt.secret = Rt.secret, bt.nonce = Rt.nonce, bt.pendingToken = Rt.pendingToken || null, bt
          }
          _getIdTokenResponse(tt) {
            return zp(tt, this.buildRequest())
          }
          _linkToIdToken(tt, pt) {
            const ht = this.buildRequest();
            return ht.idToken = pt, zp(tt, ht)
          }
          _getReauthenticationResolver(tt) {
            const pt = this.buildRequest();
            return pt.autoCreate = !1, zp(tt, pt)
          }
          buildRequest() {
            const tt = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) tt.pendingToken = this.pendingToken;
            else {
              const pt = {};
              this.idToken && (pt.id_token = this.idToken), this.accessToken && (pt.access_token = this.accessToken), this.secret && (pt.oauth_token_secret = this.secret), pt.providerId = this.providerId, this.nonce && !this.pendingToken && (pt.nonce = this.nonce), tt.postBody = (0, Lt._)(pt)
            }
            return tt
          }
        }
        const Ep = {
          USER_NOT_FOUND: "user-not-found"
        };
        class Sp extends Zp {
          constructor(tt) {
            super("phone", "phone"), this.params = tt
          }
          static _fromVerification(tt, pt) {
            return new Sp({
              verificationId: tt,
              verificationCode: pt
            })
          }
          static _fromTokenResponse(tt, pt) {
            return new Sp({
              phoneNumber: tt,
              temporaryProof: pt
            })
          }
          _getIdTokenResponse(tt) {
            return async function(tt, pt) {
              return Zt(tt, "POST", "/v1/accounts:signInWithPhoneNumber", Ft(tt, pt))
            }(tt, this._makeVerificationRequest())
          }
          _linkToIdToken(tt, pt) {
            return async function(tt, pt) {
              const ht = await Zt(tt, "POST", "/v1/accounts:signInWithPhoneNumber", Ft(tt, pt));
              if (ht.temporaryProof) throw wt(tt, "account-exists-with-different-credential", ht);
              return ht
            }(tt, Object.assign({
              idToken: pt
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(tt) {
            return async function(tt, pt) {
              return Zt(tt, "POST", "/v1/accounts:signInWithPhoneNumber", Ft(tt, Object.assign(Object.assign({}, pt), {
                operation: "REAUTH"
              })), Ep)
            }(tt, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: tt,
              phoneNumber: pt,
              verificationId: ht,
              verificationCode: Lt
            } = this.params;
            return tt && pt ? {
              temporaryProof: tt,
              phoneNumber: pt
            } : {
              sessionInfo: ht,
              code: Lt
            }
          }
          toJSON() {
            const tt = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (tt.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (tt.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (tt.verificationCode = this.params.verificationCode), this.params.verificationId && (tt.verificationId = this.params.verificationId), tt
          }
          static fromJSON(tt) {
            "string" === typeof tt && (tt = JSON.parse(tt));
            const {
              verificationId: pt,
              verificationCode: ht,
              phoneNumber: Lt,
              temporaryProof: Rt
            } = tt;
            return ht || pt || Lt || Rt ? new Sp({
              verificationId: pt,
              verificationCode: ht,
              phoneNumber: Lt,
              temporaryProof: Rt
            }) : null
          }
        }
        class Jp {
          constructor(tt) {
            var pt, ht, Rt, At, bt, Ut;
            const Gt = (0, Lt.Z)((0, Lt.y)(tt)),
              et = null !== (pt = Gt.apiKey) && void 0 !== pt ? pt : null,
              kt = null !== (ht = Gt.oobCode) && void 0 !== ht ? ht : null,
              mt = function(tt) {
                switch (tt) {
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
              }(null !== (Rt = Gt.mode) && void 0 !== Rt ? Rt : null);
            Mt(et && kt && mt, "argument-error"), this.apiKey = et, this.operation = mt, this.code = kt, this.continueUrl = null !== (At = Gt.continueUrl) && void 0 !== At ? At : null, this.languageCode = null !== (bt = Gt.languageCode) && void 0 !== bt ? bt : null, this.tenantId = null !== (Ut = Gt.tenantId) && void 0 !== Ut ? Ut : null
          }
          static parseLink(tt) {
            const pt = function(tt) {
              const pt = (0, Lt.Z)((0, Lt.y)(tt)).link,
                ht = pt ? (0, Lt.Z)((0, Lt.y)(pt)).deep_link_id : null,
                Rt = (0, Lt.Z)((0, Lt.y)(tt)).deep_link_id;
              return (Rt ? (0, Lt.Z)((0, Lt.y)(Rt)).link : null) || Rt || ht || pt || tt
            }(tt);
            try {
              return new Jp(pt)
            } catch (ht) {
              return null
            }
          }
        }

        function th(tt) {
          return Jp.parseLink(tt)
        }
        class ph {
          constructor() {
            this.providerId = ph.PROVIDER_ID
          }
          static credential(tt, pt) {
            return cp._fromEmailAndPassword(tt, pt)
          }
          static credentialWithLink(tt, pt) {
            const ht = Jp.parseLink(pt);
            return Mt(ht, "argument-error"), cp._fromEmailAndCode(tt, ht.code, ht.tenantId)
          }
        }
        ph.PROVIDER_ID = "password", ph.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", ph.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class hh {
          constructor(tt) {
            this.providerId = tt, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(tt) {
            this.defaultLanguageCode = tt
          }
          setCustomParameters(tt) {
            return this.customParameters = tt, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class Lh extends hh {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(tt) {
            return this.scopes.includes(tt) || this.scopes.push(tt), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class Rh extends Lh {
          static credentialFromJSON(tt) {
            const pt = "string" === typeof tt ? JSON.parse(tt) : tt;
            return Mt("providerId" in pt && "signInMethod" in pt, "argument-error"), ap._fromParams(pt)
          }
          credential(tt) {
            return this._credential(Object.assign(Object.assign({}, tt), {
              nonce: tt.rawNonce
            }))
          }
          _credential(tt) {
            return Mt(tt.idToken || tt.accessToken, "argument-error"), ap._fromParams(Object.assign(Object.assign({}, tt), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(tt) {
            return Rh.oauthCredentialFromTaggedObject(tt)
          }
          static credentialFromError(tt) {
            return Rh.oauthCredentialFromTaggedObject(tt.customData || {})
          }
          static oauthCredentialFromTaggedObject(tt) {
            let {
              _tokenResponse: pt
            } = tt;
            if (!pt) return null;
            const {
              oauthIdToken: ht,
              oauthAccessToken: Lt,
              oauthTokenSecret: Rt,
              pendingToken: At,
              nonce: bt,
              providerId: Ut
            } = pt;
            if (!Lt && !Rt && !ht && !At) return null;
            if (!Ut) return null;
            try {
              return new Rh(Ut)._credential({
                idToken: ht,
                accessToken: Lt,
                nonce: bt,
                pendingToken: At
              })
            } catch (Gt) {
              return null
            }
          }
        }
        class Ah extends Lh {
          constructor() {
            super("facebook.com")
          }
          static credential(tt) {
            return ap._fromParams({
              providerId: Ah.PROVIDER_ID,
              signInMethod: Ah.FACEBOOK_SIGN_IN_METHOD,
              accessToken: tt
            })
          }
          static credentialFromResult(tt) {
            return Ah.credentialFromTaggedObject(tt)
          }
          static credentialFromError(tt) {
            return Ah.credentialFromTaggedObject(tt.customData || {})
          }
          static credentialFromTaggedObject(tt) {
            let {
              _tokenResponse: pt
            } = tt;
            if (!pt || !("oauthAccessToken" in pt)) return null;
            if (!pt.oauthAccessToken) return null;
            try {
              return Ah.credential(pt.oauthAccessToken)
            } catch (ht) {
              return null
            }
          }
        }
        Ah.FACEBOOK_SIGN_IN_METHOD = "facebook.com", Ah.PROVIDER_ID = "facebook.com";
        class bh extends Lh {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(tt, pt) {
            return ap._fromParams({
              providerId: bh.PROVIDER_ID,
              signInMethod: bh.GOOGLE_SIGN_IN_METHOD,
              idToken: tt,
              accessToken: pt
            })
          }
          static credentialFromResult(tt) {
            return bh.credentialFromTaggedObject(tt)
          }
          static credentialFromError(tt) {
            return bh.credentialFromTaggedObject(tt.customData || {})
          }
          static credentialFromTaggedObject(tt) {
            let {
              _tokenResponse: pt
            } = tt;
            if (!pt) return null;
            const {
              oauthIdToken: ht,
              oauthAccessToken: Lt
            } = pt;
            if (!ht && !Lt) return null;
            try {
              return bh.credential(ht, Lt)
            } catch (Rt) {
              return null
            }
          }
        }
        bh.GOOGLE_SIGN_IN_METHOD = "google.com", bh.PROVIDER_ID = "google.com";
        class Uh extends Lh {
          constructor() {
            super("github.com")
          }
          static credential(tt) {
            return ap._fromParams({
              providerId: Uh.PROVIDER_ID,
              signInMethod: Uh.GITHUB_SIGN_IN_METHOD,
              accessToken: tt
            })
          }
          static credentialFromResult(tt) {
            return Uh.credentialFromTaggedObject(tt)
          }
          static credentialFromError(tt) {
            return Uh.credentialFromTaggedObject(tt.customData || {})
          }
          static credentialFromTaggedObject(tt) {
            let {
              _tokenResponse: pt
            } = tt;
            if (!pt || !("oauthAccessToken" in pt)) return null;
            if (!pt.oauthAccessToken) return null;
            try {
              return Uh.credential(pt.oauthAccessToken)
            } catch (ht) {
              return null
            }
          }
        }
        Uh.GITHUB_SIGN_IN_METHOD = "github.com", Uh.PROVIDER_ID = "github.com";
        class Gh extends Zp {
          constructor(tt, pt) {
            super(tt, tt), this.pendingToken = pt
          }
          _getIdTokenResponse(tt) {
            return zp(tt, this.buildRequest())
          }
          _linkToIdToken(tt, pt) {
            const ht = this.buildRequest();
            return ht.idToken = pt, zp(tt, ht)
          }
          _getReauthenticationResolver(tt) {
            const pt = this.buildRequest();
            return pt.autoCreate = !1, zp(tt, pt)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(tt) {
            const pt = "string" === typeof tt ? JSON.parse(tt) : tt,
              {
                providerId: ht,
                signInMethod: Lt,
                pendingToken: Rt
              } = pt;
            return ht && Lt && Rt && ht === Lt ? new Gh(ht, Rt) : null
          }
          static _create(tt, pt) {
            return new Gh(tt, pt)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class eh extends hh {
          constructor(tt) {
            Mt(tt.startsWith("saml."), "argument-error"), super(tt)
          }
          static credentialFromResult(tt) {
            return eh.samlCredentialFromTaggedObject(tt)
          }
          static credentialFromError(tt) {
            return eh.samlCredentialFromTaggedObject(tt.customData || {})
          }
          static credentialFromJSON(tt) {
            const pt = Gh.fromJSON(tt);
            return Mt(pt, "argument-error"), pt
          }
          static samlCredentialFromTaggedObject(tt) {
            let {
              _tokenResponse: pt
            } = tt;
            if (!pt) return null;
            const {
              pendingToken: ht,
              providerId: Lt
            } = pt;
            if (!ht || !Lt) return null;
            try {
              return Gh._create(Lt, ht)
            } catch (Rt) {
              return null
            }
          }
        }
        class kh extends Lh {
          constructor() {
            super("twitter.com")
          }
          static credential(tt, pt) {
            return ap._fromParams({
              providerId: kh.PROVIDER_ID,
              signInMethod: kh.TWITTER_SIGN_IN_METHOD,
              oauthToken: tt,
              oauthTokenSecret: pt
            })
          }
          static credentialFromResult(tt) {
            return kh.credentialFromTaggedObject(tt)
          }
          static credentialFromError(tt) {
            return kh.credentialFromTaggedObject(tt.customData || {})
          }
          static credentialFromTaggedObject(tt) {
            let {
              _tokenResponse: pt
            } = tt;
            if (!pt) return null;
            const {
              oauthAccessToken: ht,
              oauthTokenSecret: Lt
            } = pt;
            if (!ht || !Lt) return null;
            try {
              return kh.credential(ht, Lt)
            } catch (Rt) {
              return null
            }
          }
        }
        async function mh(tt, pt) {
          return Zt(tt, "POST", "/v1/accounts:signUp", Ft(tt, pt))
        }
        kh.TWITTER_SIGN_IN_METHOD = "twitter.com", kh.PROVIDER_ID = "twitter.com";
        class Th {
          constructor(tt) {
            this.user = tt.user, this.providerId = tt.providerId, this._tokenResponse = tt._tokenResponse, this.operationType = tt.operationType
          }
          static async _fromIdTokenResponse(tt, pt, ht) {
            let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const Rt = await Rp._fromIdTokenResponse(tt, ht, Lt),
              At = Oh(ht);
            return new Th({
              user: Rt,
              providerId: At,
              _tokenResponse: ht,
              operationType: pt
            })
          }
          static async _forOperation(tt, pt, ht) {
            await tt._updateTokensIfNecessary(ht, !0);
            const Lt = Oh(ht);
            return new Th({
              user: tt,
              providerId: Lt,
              _tokenResponse: ht,
              operationType: pt
            })
          }
        }

        function Oh(tt) {
          return tt.providerId ? tt.providerId : "phoneNumber" in tt ? "phone" : null
        }
        async function rh(tt) {
          var pt;
          const ht = Wp(tt);
          if (await ht._initializationPromise, null === (pt = ht.currentUser) || void 0 === pt ? void 0 : pt.isAnonymous) return new Th({
            user: ht.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const Lt = await mh(ht, {
              returnSecureToken: !0
            }),
            Rt = await Th._fromIdTokenResponse(ht, "signIn", Lt, !0);
          return await ht._updateCurrentUser(Rt.user), Rt
        }
        class fh extends Lt.h {
          constructor(tt, pt, ht, Lt) {
            var Rt;
            super(pt.code, pt.message), this.operationType = ht, this.user = Lt, Object.setPrototypeOf(this, fh.prototype), this.customData = {
              appName: tt.name,
              tenantId: null !== (Rt = tt.tenantId) && void 0 !== Rt ? Rt : void 0,
              _serverResponse: pt.customData._serverResponse,
              operationType: ht
            }
          }
          static _fromErrorAndOperation(tt, pt, ht, Lt) {
            return new fh(tt, pt, ht, Lt)
          }
        }

        function Kh(tt, pt, ht, Lt) {
          return ("reauthenticate" === pt ? ht._getReauthenticationResolver(tt) : ht._getIdTokenResponse(tt)).catch((ht => {
            if ("auth/multi-factor-auth-required" === ht.code) throw fh._fromErrorAndOperation(tt, ht, pt, Lt);
            throw ht
          }))
        }

        function ih(tt) {
          return new Set(tt.map((tt => {
            let {
              providerId: pt
            } = tt;
            return pt
          })).filter((tt => !!tt)))
        }
        async function qh(tt, pt) {
          const ht = (0, Lt.F)(tt);
          await Ih(!0, ht, pt);
          const {
            providerUserInfo: Rt
          } = await async function(tt, pt) {
            return nt(tt, "POST", "/v1/accounts:update", pt)
          }(ht.auth, {
            idToken: await ht.getIdToken(),
            deleteProvider: [pt]
          }), At = ih(Rt || []);
          return ht.providerData = ht.providerData.filter((tt => At.has(tt.providerId))), At.has("phone") || (ht.phoneNumber = null), await ht.auth._persistUserIfCurrent(ht), ht
        }
        async function oh(tt, pt) {
          let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const Lt = await Et(tt, pt._linkToIdToken(tt.auth, await tt.getIdToken()), ht);
          return Th._forOperation(tt, "link", Lt)
        }
        async function Ih(tt, pt, ht) {
          await tp(pt);
          const Lt = !1 === tt ? "provider-already-linked" : "no-such-provider";
          Mt(ih(pt.providerData).has(ht) === tt, pt.auth, Lt)
        }
        async function Qh(tt, pt) {
          let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: Lt
          } = tt, Rt = "reauthenticate";
          try {
            const At = await Et(tt, Kh(Lt, Rt, pt, tt), ht);
            Mt(At.idToken, Lt, "internal-error");
            const bt = zt(At.idToken);
            Mt(bt, Lt, "internal-error");
            const {
              sub: Ut
            } = bt;
            return Mt(tt.uid === Ut, Lt, "user-mismatch"), Th._forOperation(tt, Rt, At)
          } catch (At) {
            throw "auth/user-not-found" === (null === At || void 0 === At ? void 0 : At.code) && It(Lt, "user-mismatch"), At
          }
        }
        async function Yh(tt, pt) {
          let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const Lt = "signIn",
            Rt = await Kh(tt, Lt, pt),
            At = await Th._fromIdTokenResponse(tt, Lt, Rt);
          return ht || await tt._updateCurrentUser(At.user), At
        }
        async function Bh(tt, pt) {
          return Yh(Wp(tt), pt)
        }
        async function Dh(tt, pt) {
          const ht = (0, Lt.F)(tt);
          return await Ih(!1, ht, pt.providerId), oh(ht, pt)
        }
        async function Mh(tt, pt) {
          return Qh((0, Lt.F)(tt), pt)
        }
        async function Ch(tt, pt) {
          const ht = Wp(tt),
            Lt = await async function(tt, pt) {
              return Zt(tt, "POST", "/v1/accounts:signInWithCustomToken", Ft(tt, pt))
            }(ht, {
              token: pt,
              returnSecureToken: !0
            }), Rt = await Th._fromIdTokenResponse(ht, "signIn", Lt);
          return await ht._updateCurrentUser(Rt.user), Rt
        }
        class jh {
          constructor(tt, pt) {
            this.factorId = tt, this.uid = pt.mfaEnrollmentId, this.enrollmentTime = new Date(pt.enrolledAt).toUTCString(), this.displayName = pt.displayName
          }
          static _fromServerResponse(tt, pt) {
            return "phoneInfo" in pt ? lh._fromServerResponse(tt, pt) : "totpInfo" in pt ? Xh._fromServerResponse(tt, pt) : It(tt, "internal-error")
          }
        }
        class lh extends jh {
          constructor(tt) {
            super("phone", tt), this.phoneNumber = tt.phoneInfo
          }
          static _fromServerResponse(tt, pt) {
            return new lh(pt)
          }
        }
        class Xh extends jh {
          constructor(tt) {
            super("totp", tt)
          }
          static _fromServerResponse(tt, pt) {
            return new Xh(pt)
          }
        }

        function sh(tt, pt, ht) {
          var Lt;
          Mt((null === (Lt = ht.url) || void 0 === Lt ? void 0 : Lt.length) > 0, tt, "invalid-continue-uri"), Mt("undefined" === typeof ht.dynamicLinkDomain || ht.dynamicLinkDomain.length > 0, tt, "invalid-dynamic-link-domain"), pt.continueUrl = ht.url, pt.dynamicLinkDomain = ht.dynamicLinkDomain, pt.canHandleCodeInApp = ht.handleCodeInApp, ht.iOS && (Mt(ht.iOS.bundleId.length > 0, tt, "missing-ios-bundle-id"), pt.iOSBundleId = ht.iOS.bundleId), ht.android && (Mt(ht.android.packageName.length > 0, tt, "missing-android-pkg-name"), pt.androidInstallApp = ht.android.installApp, pt.androidMinimumVersionCode = ht.android.minimumVersion, pt.androidPackageName = ht.android.packageName)
        }
        async function dh(tt, pt, ht) {
          var Lt;
          const Rt = Wp(tt),
            At = {
              requestType: "PASSWORD_RESET",
              email: pt,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (Lt = Rt._getRecaptchaConfig()) || void 0 === Lt ? void 0 : Lt.emailPasswordEnabled) {
            const tt = await Xp(Rt, At, "getOobCode", !0);
            ht && sh(Rt, tt, ht), await Hp(Rt, tt)
          } else ht && sh(Rt, At, ht), await Hp(Rt, At).catch((async tt => {
            if ("auth/missing-recaptcha-token" !== tt.code) return Promise.reject(tt);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const tt = await Xp(Rt, At, "getOobCode", !0);
              ht && sh(Rt, tt, ht), await Hp(Rt, tt)
            }
          }))
        }
        async function Wh(tt, pt, ht) {
          await yp((0, Lt.F)(tt), {
            oobCode: pt,
            newPassword: ht
          })
        }
        async function uh(tt, pt) {
          await async function(tt, pt) {
            return nt(tt, "POST", "/v1/accounts:update", Ft(tt, pt))
          }((0, Lt.F)(tt), {
            oobCode: pt
          })
        }
        async function Ph(tt, pt) {
          const ht = (0, Lt.F)(tt),
            Rt = await yp(ht, {
              oobCode: pt
            }),
            At = Rt.requestType;
          switch (Mt(At, ht, "internal-error"), At) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              Mt(Rt.newEmail, ht, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              Mt(Rt.mfaInfo, ht, "internal-error");
            default:
              Mt(Rt.email, ht, "internal-error")
          }
          let bt = null;
          return Rt.mfaInfo && (bt = jh._fromServerResponse(Wp(ht), Rt.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === Rt.requestType ? Rt.newEmail : Rt.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === Rt.requestType ? Rt.email : Rt.newEmail) || null,
              multiFactorInfo: bt
            },
            operation: At
          }
        }
        async function gh(tt, pt) {
          const {
            data: ht
          } = await Ph((0, Lt.F)(tt), pt);
          return ht.email
        }
        async function Fh(tt, pt, ht) {
          var Lt;
          const Rt = Wp(tt),
            At = {
              returnSecureToken: !0,
              email: pt,
              password: ht,
              clientType: "CLIENT_TYPE_WEB"
            };
          let bt;
          if (null === (Lt = Rt._getRecaptchaConfig()) || void 0 === Lt ? void 0 : Lt.emailPasswordEnabled) {
            const tt = await Xp(Rt, At, "signUpPassword");
            bt = mh(Rt, tt)
          } else bt = mh(Rt, At).catch((async tt => {
            if ("auth/missing-recaptcha-token" === tt.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const tt = await Xp(Rt, At, "signUpPassword");
              return mh(Rt, tt)
            }
            return Promise.reject(tt)
          }));
          const Ut = await bt.catch((tt => Promise.reject(tt))),
            Gt = await Th._fromIdTokenResponse(Rt, "signIn", Ut);
          return await Rt._updateCurrentUser(Gt.user), Gt
        }

        function nh(tt, pt, ht) {
          return Bh((0, Lt.F)(tt), ph.credential(pt, ht))
        }
        async function vh(tt, pt, ht) {
          var Lt;
          const Rt = Wp(tt),
            At = {
              requestType: "EMAIL_SIGNIN",
              email: pt,
              clientType: "CLIENT_TYPE_WEB"
            };

          function bt(tt, pt) {
            Mt(pt.handleCodeInApp, Rt, "argument-error"), pt && sh(Rt, tt, pt)
          }
          if (null === (Lt = Rt._getRecaptchaConfig()) || void 0 === Lt ? void 0 : Lt.emailPasswordEnabled) {
            const tt = await Xp(Rt, At, "getOobCode", !0);
            bt(tt, ht), await Vp(Rt, tt)
          } else bt(At, ht), await Vp(Rt, At).catch((async tt => {
            if ("auth/missing-recaptcha-token" !== tt.code) return Promise.reject(tt);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const tt = await Xp(Rt, At, "getOobCode", !0);
              bt(tt, ht), await Vp(Rt, tt)
            }
          }))
        }

        function Zh(tt, pt) {
          const ht = Jp.parseLink(pt);
          return "EMAIL_SIGNIN" === (null === ht || void 0 === ht ? void 0 : ht.operation)
        }
        async function yh(tt, pt, ht) {
          const Rt = (0, Lt.F)(tt),
            At = ph.credentialWithLink(pt, ht || lt());
          return Mt(At._tenantId === (Rt.tenantId || null), Rt, "tenant-id-mismatch"), Bh(Rt, At)
        }
        async function Nh(tt, pt) {
          const ht = {
              identifier: pt,
              continueUri: Xt() ? lt() : "http://localhost"
            },
            {
              signinMethods: Rt
            } = await async function(tt, pt) {
              return nt(tt, "POST", "/v1/accounts:createAuthUri", Ft(tt, pt))
            }((0, Lt.F)(tt), ht);
          return Rt || []
        }
        async function wh(tt, pt) {
          const ht = (0, Lt.F)(tt),
            Rt = {
              requestType: "VERIFY_EMAIL",
              idToken: await tt.getIdToken()
            };
          pt && sh(ht.auth, Rt, pt);
          const {
            email: At
          } = await async function(tt, pt) {
            return xp(tt, pt)
          }(ht.auth, Rt);
          At !== tt.email && await tt.reload()
        }
        async function xh(tt, pt, ht) {
          const Rt = (0, Lt.F)(tt),
            At = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await tt.getIdToken(),
              newEmail: pt
            };
          ht && sh(Rt.auth, At, ht);
          const {
            email: bt
          } = await async function(tt, pt) {
            return xp(tt, pt)
          }(Rt.auth, At);
          bt !== tt.email && await tt.reload()
        }
        async function Hh(tt, pt) {
          let {
            displayName: ht,
            photoURL: Rt
          } = pt;
          if (void 0 === ht && void 0 === Rt) return;
          const At = (0, Lt.F)(tt),
            bt = {
              idToken: await At.getIdToken(),
              displayName: ht,
              photoUrl: Rt,
              returnSecureToken: !0
            },
            Ut = await Et(At, async function(tt, pt) {
              return nt(tt, "POST", "/v1/accounts:update", pt)
            }(At.auth, bt));
          At.displayName = Ut.displayName || null, At.photoURL = Ut.photoUrl || null;
          const Gt = At.providerData.find((tt => {
            let {
              providerId: pt
            } = tt;
            return "password" === pt
          }));
          Gt && (Gt.displayName = At.displayName, Gt.photoURL = At.photoURL), await At._updateTokensIfNecessary(Ut)
        }

        function Vh(tt, pt) {
          return zh((0, Lt.F)(tt), pt, null)
        }

        function ch(tt, pt) {
          return zh((0, Lt.F)(tt), null, pt)
        }
        async function zh(tt, pt, ht) {
          const {
            auth: Lt
          } = tt, Rt = {
            idToken: await tt.getIdToken(),
            returnSecureToken: !0
          };
          pt && (Rt.email = pt), ht && (Rt.password = ht);
          const At = await Et(tt, Np(Lt, Rt));
          await tt._updateTokensIfNecessary(At, !0)
        }
        class ah {
          constructor(tt, pt) {
            let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = tt, this.providerId = pt, this.profile = ht
          }
        }
        class Eh extends ah {
          constructor(tt, pt, ht, Lt) {
            super(tt, pt, ht), this.username = Lt
          }
        }
        class Sh extends ah {
          constructor(tt, pt) {
            super(tt, "facebook.com", pt)
          }
        }
        class Jh extends Eh {
          constructor(tt, pt) {
            super(tt, "github.com", pt, "string" === typeof(null === pt || void 0 === pt ? void 0 : pt.login) ? null === pt || void 0 === pt ? void 0 : pt.login : null)
          }
        }
        class tL extends ah {
          constructor(tt, pt) {
            super(tt, "google.com", pt)
          }
        }
        class pL extends Eh {
          constructor(tt, pt, ht) {
            super(tt, "twitter.com", pt, ht)
          }
        }

        function hL(tt) {
          const {
            user: pt,
            _tokenResponse: ht
          } = tt;
          return pt.isAnonymous && !ht ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(tt) {
            var pt, ht;
            if (!tt) return null;
            const {
              providerId: Lt
            } = tt, Rt = tt.rawUserInfo ? JSON.parse(tt.rawUserInfo) : {}, At = tt.isNewUser || "identitytoolkit#SignupNewUserResponse" === tt.kind;
            if (!Lt && (null === tt || void 0 === tt ? void 0 : tt.idToken)) {
              const Lt = null === (ht = null === (pt = zt(tt.idToken)) || void 0 === pt ? void 0 : pt.firebase) || void 0 === ht ? void 0 : ht.sign_in_provider;
              if (Lt) return new ah(At, "anonymous" !== Lt && "custom" !== Lt ? Lt : null)
            }
            if (!Lt) return null;
            switch (Lt) {
              case "facebook.com":
                return new Sh(At, Rt);
              case "github.com":
                return new Jh(At, Rt);
              case "google.com":
                return new tL(At, Rt);
              case "twitter.com":
                return new pL(At, Rt, tt.screenName || null);
              case "custom":
              case "anonymous":
                return new ah(At, null);
              default:
                return new ah(At, Lt, Rt)
            }
          }(ht)
        }

        function LL(tt, pt) {
          return (0, Lt.F)(tt).setPersistence(pt)
        }

        function RL(tt) {
          return Wp(tt).initializeRecaptchaConfig()
        }

        function AL(tt, pt, ht, Rt) {
          return (0, Lt.F)(tt).onIdTokenChanged(pt, ht, Rt)
        }

        function bL(tt, pt, ht) {
          return (0, Lt.F)(tt).beforeAuthStateChanged(pt, ht)
        }

        function UL(tt, pt, ht, Rt) {
          return (0, Lt.F)(tt).onAuthStateChanged(pt, ht, Rt)
        }

        function GL(tt) {
          (0, Lt.F)(tt).useDeviceLanguage()
        }

        function eL(tt, pt) {
          return (0, Lt.F)(tt).updateCurrentUser(pt)
        }

        function kL(tt) {
          return (0, Lt.F)(tt).signOut()
        }
        async function mL(tt) {
          return (0, Lt.F)(tt).delete()
        }
        class TL {
          constructor(tt, pt, ht) {
            this.type = tt, this.credential = pt, this.auth = ht
          }
          static _fromIdtoken(tt, pt) {
            return new TL("enroll", tt, pt)
          }
          static _fromMfaPendingCredential(tt) {
            return new TL("signin", tt)
          }
          toJSON() {
            const tt = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [tt]: this.credential
              }
            }
          }
          static fromJSON(tt) {
            var pt, ht;
            if (null === tt || void 0 === tt ? void 0 : tt.multiFactorSession) {
              if (null === (pt = tt.multiFactorSession) || void 0 === pt ? void 0 : pt.pendingCredential) return TL._fromMfaPendingCredential(tt.multiFactorSession.pendingCredential);
              if (null === (ht = tt.multiFactorSession) || void 0 === ht ? void 0 : ht.idToken) return TL._fromIdtoken(tt.multiFactorSession.idToken)
            }
            return null
          }
        }
        class OL {
          constructor(tt, pt, ht) {
            this.session = tt, this.hints = pt, this.signInResolver = ht
          }
          static _fromError(tt, pt) {
            const ht = Wp(tt),
              Lt = pt.customData._serverResponse,
              Rt = (Lt.mfaInfo || []).map((tt => jh._fromServerResponse(ht, tt)));
            Mt(Lt.mfaPendingCredential, ht, "internal-error");
            const At = TL._fromMfaPendingCredential(Lt.mfaPendingCredential);
            return new OL(At, Rt, (async tt => {
              const Rt = await tt._process(ht, At);
              delete Lt.mfaInfo, delete Lt.mfaPendingCredential;
              const bt = Object.assign(Object.assign({}, Lt), {
                idToken: Rt.idToken,
                refreshToken: Rt.refreshToken
              });
              switch (pt.operationType) {
                case "signIn":
                  const tt = await Th._fromIdTokenResponse(ht, pt.operationType, bt);
                  return await ht._updateCurrentUser(tt.user), tt;
                case "reauthenticate":
                  return Mt(pt.user, ht, "internal-error"), Th._forOperation(pt.user, pt.operationType, bt);
                default:
                  It(ht, "internal-error")
              }
            }))
          }
          async resolveSignIn(tt) {
            const pt = tt;
            return this.signInResolver(pt)
          }
        }

        function rL(tt, pt) {
          var ht;
          const Rt = (0, Lt.F)(tt),
            At = pt;
          return Mt(pt.customData.operationType, Rt, "argument-error"), Mt(null === (ht = At.customData._serverResponse) || void 0 === ht ? void 0 : ht.mfaPendingCredential, Rt, "argument-error"), OL._fromError(Rt, At)
        }
        class fL {
          constructor(tt) {
            this.user = tt, this.enrolledFactors = [], tt._onReload((pt => {
              pt.mfaInfo && (this.enrolledFactors = pt.mfaInfo.map((pt => jh._fromServerResponse(tt.auth, pt))))
            }))
          }
          static _fromUser(tt) {
            return new fL(tt)
          }
          async getSession() {
            return TL._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(tt, pt) {
            const ht = tt,
              Lt = await this.getSession(),
              Rt = await Et(this.user, ht._process(this.user.auth, Lt, pt));
            return await this.user._updateTokensIfNecessary(Rt), this.user.reload()
          }
          async unenroll(tt) {
            const pt = "string" === typeof tt ? tt : tt.uid,
              ht = await this.user.getIdToken();
            try {
              const tt = await Et(this.user, (Lt = this.user.auth, Rt = {
                idToken: ht,
                mfaEnrollmentId: pt
              }, nt(Lt, "POST", "/v2/accounts/mfaEnrollment:withdraw", Ft(Lt, Rt))));
              this.enrolledFactors = this.enrolledFactors.filter((tt => {
                let {
                  uid: ht
                } = tt;
                return ht !== pt
              })), await this.user._updateTokensIfNecessary(tt), await this.user.reload()
            } catch (At) {
              throw At
            }
            var Lt, Rt
          }
        }
        const KL = new WeakMap;

        function iL(tt) {
          const pt = (0, Lt.F)(tt);
          return KL.has(pt) || KL.set(pt, fL._fromUser(pt)), KL.get(pt)
        }
        const qL = "__sak";
        class oL {
          constructor(tt, pt) {
            this.storageRetriever = tt, this.type = pt
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(qL, "1"), this.storage.removeItem(qL), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (tt) {
              return Promise.resolve(!1)
            }
          }
          _set(tt, pt) {
            return this.storage.setItem(tt, JSON.stringify(pt)), Promise.resolve()
          }
          _get(tt) {
            const pt = this.storage.getItem(tt);
            return Promise.resolve(pt ? JSON.parse(pt) : null)
          }
          _remove(tt) {
            return this.storage.removeItem(tt), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class IL extends oL {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (tt, pt) => this.onStorageEvent(tt, pt), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const tt = (0, Lt.H)();
              return Op(tt) || op(tt)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (tt) {
                return !1
              }
            }(), this.fallbackToPolling = Ip(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(tt) {
            for (const pt of Object.keys(this.listeners)) {
              const ht = this.storage.getItem(pt),
                Lt = this.localCache[pt];
              ht !== Lt && tt(pt, Lt, ht)
            }
          }
          onStorageEvent(tt) {
            let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!tt.key) return void this.forAllChangedKeys(((tt, pt, ht) => {
              this.notifyListeners(tt, ht)
            }));
            const ht = tt.key;
            if (pt ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const Lt = this.storage.getItem(ht);
              if (tt.newValue !== Lt) null !== tt.newValue ? this.storage.setItem(ht, tt.newValue) : this.storage.removeItem(ht);
              else if (this.localCache[ht] === tt.newValue && !pt) return
            }
            const Rt = () => {
                const tt = this.storage.getItem(ht);
                (pt || this.localCache[ht] !== tt) && this.notifyListeners(ht, tt)
              },
              At = this.storage.getItem(ht);
            (0, Lt.O)() && 10 === document.documentMode && At !== tt.newValue && tt.newValue !== tt.oldValue ? setTimeout(Rt, 10) : Rt()
          }
          notifyListeners(tt, pt) {
            this.localCache[tt] = pt;
            const ht = this.listeners[tt];
            if (ht)
              for (const Lt of Array.from(ht)) Lt(pt ? JSON.parse(pt) : pt)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((tt, pt, ht) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: tt,
                  oldValue: pt,
                  newValue: ht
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
          _addListener(tt, pt) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[tt] || (this.listeners[tt] = new Set, this.localCache[tt] = this.storage.getItem(tt)), this.listeners[tt].add(pt)
          }
          _removeListener(tt, pt) {
            this.listeners[tt] && (this.listeners[tt].delete(pt), 0 === this.listeners[tt].size && delete this.listeners[tt]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(tt, pt) {
            await super._set(tt, pt), this.localCache[tt] = JSON.stringify(pt)
          }
          async _get(tt) {
            const pt = await super._get(tt);
            return this.localCache[tt] = JSON.stringify(pt), pt
          }
          async _remove(tt) {
            await super._remove(tt), delete this.localCache[tt]
          }
        }
        IL.type = "LOCAL";
        const QL = IL;
        class YL extends oL {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(tt, pt) {}
          _removeListener(tt, pt) {}
        }
        YL.type = "SESSION";
        const BL = YL;
        class DL {
          constructor(tt) {
            this.eventTarget = tt, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(tt) {
            const pt = this.receivers.find((pt => pt.isListeningto(tt)));
            if (pt) return pt;
            const ht = new DL(tt);
            return this.receivers.push(ht), ht
          }
          isListeningto(tt) {
            return this.eventTarget === tt
          }
          async handleEvent(tt) {
            const pt = tt,
              {
                eventId: ht,
                eventType: Lt,
                data: Rt
              } = pt.data,
              At = this.handlersMap[Lt];
            if (!(null === At || void 0 === At ? void 0 : At.size)) return;
            pt.ports[0].postMessage({
              status: "ack",
              eventId: ht,
              eventType: Lt
            });
            const bt = Array.from(At).map((async tt => tt(pt.origin, Rt))),
              Ut = await
            function(tt) {
              return Promise.all(tt.map((async tt => {
                try {
                  return {
                    fulfilled: !0,
                    value: await tt
                  }
                } catch (pt) {
                  return {
                    fulfilled: !1,
                    reason: pt
                  }
                }
              })))
            }(bt);
            pt.ports[0].postMessage({
              status: "done",
              eventId: ht,
              eventType: Lt,
              response: Ut
            })
          }
          _subscribe(tt, pt) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[tt] || (this.handlersMap[tt] = new Set), this.handlersMap[tt].add(pt)
          }
          _unsubscribe(tt, pt) {
            this.handlersMap[tt] && pt && this.handlersMap[tt].delete(pt), pt && 0 !== this.handlersMap[tt].size || delete this.handlersMap[tt], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function ML() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            ht = "";
          for (let Lt = 0; Lt < pt; Lt++) ht += Math.floor(10 * Math.random());
          return tt + ht
        }
        DL.receivers = [];
        class CL {
          constructor(tt) {
            this.target = tt, this.handlers = new Set
          }
          removeMessageHandler(tt) {
            tt.messageChannel && (tt.messageChannel.port1.removeEventListener("message", tt.SK), tt.messageChannel.port1.close()), this.handlers.delete(tt)
          }
          async _send(tt, pt) {
            let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const Lt = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!Lt) throw new Error("connection_unavailable");
            let Rt, At;
            return new Promise(((bt, Ut) => {
              const Gt = ML("", 20);
              Lt.port1.start();
              const et = setTimeout((() => {
                Ut(new Error("unsupported_event"))
              }), ht);
              At = {
                messageChannel: Lt,
                SK(tt) {
                  const pt = tt;
                  if (pt.data.eventId === Gt) switch (pt.data.status) {
                    case "ack":
                      clearTimeout(et), Rt = setTimeout((() => {
                        Ut(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(Rt), bt(pt.data.response);
                      break;
                    default:
                      clearTimeout(et), clearTimeout(Rt), Ut(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(At), Lt.port1.addEventListener("message", At.SK), this.target.postMessage({
                eventType: tt,
                eventId: Gt,
                data: pt
              }, [Lt.port2])
            })).finally((() => {
              At && this.removeMessageHandler(At)
            }))
          }
        }

        function jL() {
          return window
        }

        function lL() {
          return "undefined" !== typeof jL().WorkerGlobalScope && "function" === typeof jL().importScripts
        }
        const XL = "firebaseLocalStorageDb",
          sL = "firebaseLocalStorage",
          dL = "fbase_key";
        class WL {
          constructor(tt) {
            this.request = tt
          }
          toPromise() {
            return new Promise(((tt, pt) => {
              this.request.addEventListener("success", (() => {
                tt(this.request.result)
              })), this.request.addEventListener("error", (() => {
                pt(this.request.error)
              }))
            }))
          }
        }

        function uL(tt, pt) {
          return tt.transaction([sL], pt ? "readwrite" : "readonly").objectStore(sL)
        }

        function PL() {
          const tt = indexedDB.open(XL, 1);
          return new Promise(((pt, ht) => {
            tt.addEventListener("error", (() => {
              ht(tt.error)
            })), tt.addEventListener("upgradeneeded", (() => {
              const pt = tt.result;
              try {
                pt.createObjectStore(sL, {
                  keyPath: dL
                })
              } catch (Lt) {
                ht(Lt)
              }
            })), tt.addEventListener("success", (async () => {
              const ht = tt.result;
              ht.objectStoreNames.contains(sL) ? pt(ht) : (ht.close(), await
                function() {
                  const tt = indexedDB.deleteDatabase(XL);
                  return new WL(tt).toPromise()
                }(), pt(await PL()))
            }))
          }))
        }
        async function gL(tt, pt, ht) {
          const Lt = uL(tt, !0).put({
            [dL]: pt,
            value: ht
          });
          return new WL(Lt).toPromise()
        }

        function FL(tt, pt) {
          const ht = uL(tt, !0).delete(pt);
          return new WL(ht).toPromise()
        }
        class nL {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await PL()), this.db
          }
          async _withRetries(tt) {
            let pt = 0;
            for (;;) try {
              const pt = await this._openDb();
              return await tt(pt)
            } catch (ht) {
              if (pt++ > 3) throw ht;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return lL() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = DL._getInstance(lL() ? self : null), this.receiver._subscribe("keyChanged", (async (tt, pt) => ({
              keyProcessed: (await this._poll()).includes(pt.key)
            }))), this.receiver._subscribe("ping", (async (tt, pt) => ["keyChanged"]))
          }
          async initializeSender() {
            var tt, pt;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (tt) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new CL(this.activeServiceWorker);
            const ht = await this.sender._send("ping", {}, 800);
            ht && (null === (tt = ht[0]) || void 0 === tt ? void 0 : tt.fulfilled) && (null === (pt = ht[0]) || void 0 === pt ? void 0 : pt.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(tt) {
            if (this.sender && this.activeServiceWorker && function() {
                var tt;
                return (null === (tt = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === tt ? void 0 : tt.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: tt
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (pt) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const tt = await PL();
              return await gL(tt, qL, "1"), await FL(tt, qL), !0
            } catch (tt) {}
            return !1
          }
          async _withPendingWrite(tt) {
            this.pendingWrites++;
            try {
              await tt()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(tt, pt) {
            return this._withPendingWrite((async () => (await this._withRetries((ht => gL(ht, tt, pt))), this.localCache[tt] = pt, this.notifyServiceWorker(tt))))
          }
          async _get(tt) {
            const pt = await this._withRetries((pt => async function(tt, pt) {
              const ht = uL(tt, !1).get(pt),
                Lt = await new WL(ht).toPromise();
              return void 0 === Lt ? null : Lt.value
            }(pt, tt)));
            return this.localCache[tt] = pt, pt
          }
          async _remove(tt) {
            return this._withPendingWrite((async () => (await this._withRetries((pt => FL(pt, tt))), delete this.localCache[tt], this.notifyServiceWorker(tt))))
          }
          async _poll() {
            const tt = await this._withRetries((tt => {
              const pt = uL(tt, !1).getAll();
              return new WL(pt).toPromise()
            }));
            if (!tt) return [];
            if (0 !== this.pendingWrites) return [];
            const pt = [],
              ht = new Set;
            for (const {
                fbase_key: Lt,
                value: Rt
              }
              of tt) ht.add(Lt), JSON.stringify(this.localCache[Lt]) !== JSON.stringify(Rt) && (this.notifyListeners(Lt, Rt), pt.push(Lt));
            for (const Lt of Object.keys(this.localCache)) this.localCache[Lt] && !ht.has(Lt) && (this.notifyListeners(Lt, null), pt.push(Lt));
            return pt
          }
          notifyListeners(tt, pt) {
            this.localCache[tt] = pt;
            const ht = this.listeners[tt];
            if (ht)
              for (const Lt of Array.from(ht)) Lt(pt)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(tt, pt) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[tt] || (this.listeners[tt] = new Set, this._get(tt)), this.listeners[tt].add(pt)
          }
          _removeListener(tt, pt) {
            this.listeners[tt] && (this.listeners[tt].delete(pt), 0 === this.listeners[tt].size && delete this.listeners[tt]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        nL.type = "LOCAL";
        const vL = nL;
        const ZL = 1e12;
        class yL {
          constructor(tt) {
            this.auth = tt, this.counter = ZL, this._widgets = new Map
          }
          render(tt, pt) {
            const ht = this.counter;
            return this._widgets.set(ht, new NL(tt, this.auth.name, pt || {})), this.counter++, ht
          }
          reset(tt) {
            var pt;
            const ht = tt || ZL;
            null === (pt = this._widgets.get(ht)) || void 0 === pt || pt.delete(), this._widgets.delete(ht)
          }
          getResponse(tt) {
            var pt;
            const ht = tt || ZL;
            return (null === (pt = this._widgets.get(ht)) || void 0 === pt ? void 0 : pt.getResponse()) || ""
          }
          async execute(tt) {
            var pt;
            const ht = tt || ZL;
            return null === (pt = this._widgets.get(ht)) || void 0 === pt || pt.execute(), ""
          }
        }
        class NL {
          constructor(tt, pt, ht) {
            this.params = ht, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const Lt = "string" === typeof tt ? document.getElementById(tt) : tt;
            Mt(Lt, "argument-error", {
              appName: pt
            }), this.container = Lt, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(tt) {
                const pt = [],
                  ht = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let Lt = 0; Lt < tt; Lt++) pt.push(ht.charAt(Math.floor(Math.random() * ht.length)));
                return pt.join("")
              }(50);
              const {
                callback: tt,
                "expired-callback": pt
              } = this.params;
              if (tt) try {
                tt(this.responseToken)
              } catch (ht) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, pt) try {
                  pt()
                } catch (ht) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const wL = jp("rcb"),
          xL = new dt(3e4, 6e4);
        class HL {
          constructor() {
            var tt;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (tt = jL().grecaptcha) || void 0 === tt ? void 0 : tt.render)
          }
          load(tt) {
            let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return Mt(function(tt) {
              return tt.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(tt)
            }(pt), tt, "argument-error"), this.shouldResolveImmediately(pt) && Bp(jL().grecaptcha) ? Promise.resolve(jL().grecaptcha) : new Promise(((ht, Rt) => {
              const At = jL().setTimeout((() => {
                Rt(Qt(tt, "network-request-failed"))
              }), xL.get());
              jL()[wL] = () => {
                jL().clearTimeout(At), delete jL()[wL];
                const Lt = jL().grecaptcha;
                if (!Lt || !Bp(Lt)) return void Rt(Qt(tt, "internal-error"));
                const bt = Lt.render;
                Lt.render = (tt, pt) => {
                  const ht = bt(tt, pt);
                  return this.counter++, ht
                }, this.hostLanguage = pt, ht(Lt)
              };
              Cp(`https://www.google.com/recaptcha/api.js??${(0,Lt._)({onload:wL,render:"explicit",hl:pt})}`).catch((() => {
                clearTimeout(At), Rt(Qt(tt, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(tt) {
            var pt;
            return !!(null === (pt = jL().grecaptcha) || void 0 === pt ? void 0 : pt.render) && (tt === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class VL {
          async load(tt) {
            return new yL(tt)
          }
          clearedOneInstance() {}
        }
        const cL = "recaptcha",
          zL = {
            theme: "light",
            type: "image"
          };
        class aL {
          constructor(tt) {
            let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, zL),
              ht = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = pt, this.type = cL, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = Wp(ht), this.isInvisible = "invisible" === this.parameters.size, Mt("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const Lt = "string" === typeof tt ? document.getElementById(tt) : tt;
            Mt(Lt, this.auth, "argument-error"), this.container = Lt, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new VL : new HL, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const tt = await this.render(),
              pt = this.getAssertedRecaptcha(),
              ht = pt.getResponse(tt);
            return ht || new Promise((ht => {
              const Lt = tt => {
                tt && (this.tokenChangeListeners.delete(Lt), ht(tt))
              };
              this.tokenChangeListeners.add(Lt), this.isInvisible && pt.execute(tt)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (tt) {
              return Promise.reject(tt)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((tt => {
              throw this.renderPromise = null, tt
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((tt => {
              this.container.removeChild(tt)
            }))
          }
          validateStartingState() {
            Mt(!this.parameters.sitekey, this.auth, "argument-error"), Mt(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), Mt("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(tt) {
            return pt => {
              if (this.tokenChangeListeners.forEach((tt => tt(pt))), "function" === typeof tt) tt(pt);
              else if ("string" === typeof tt) {
                const ht = jL()[tt];
                "function" === typeof ht && ht(pt)
              }
            }
          }
          assertNotDestroyed() {
            Mt(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let tt = this.container;
              if (!this.isInvisible) {
                const pt = document.createElement("div");
                tt.appendChild(pt), tt = pt
              }
              this.widgetId = this.getAssertedRecaptcha().render(tt, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            Mt(Xt() && !lL(), this.auth, "internal-error"), await
            function() {
              let tt = null;
              return new Promise((pt => {
                "complete" !== document.readyState ? (tt = () => pt(), window.addEventListener("load", tt)) : pt()
              })).catch((pt => {
                throw tt && window.removeEventListener("load", tt), pt
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const tt = await async function(tt) {
              return (await nt(tt, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            Mt(tt, this.auth, "internal-error"), this.parameters.sitekey = tt
          }
          getAssertedRecaptcha() {
            return Mt(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class EL {
          constructor(tt, pt) {
            this.verificationId = tt, this.onConfirmation = pt
          }
          confirm(tt) {
            const pt = Sp._fromVerification(this.verificationId, tt);
            return this.onConfirmation(pt)
          }
        }
        async function SL(tt, pt, ht) {
          const Rt = Wp(tt),
            At = await pR(Rt, pt, (0, Lt.F)(ht));
          return new EL(At, (tt => Bh(Rt, tt)))
        }
        async function JL(tt, pt, ht) {
          const Rt = (0, Lt.F)(tt);
          await Ih(!1, Rt, "phone");
          const At = await pR(Rt.auth, pt, (0, Lt.F)(ht));
          return new EL(At, (tt => Dh(Rt, tt)))
        }
        async function tR(tt, pt, ht) {
          const Rt = (0, Lt.F)(tt),
            At = await pR(Rt.auth, pt, (0, Lt.F)(ht));
          return new EL(At, (tt => Mh(Rt, tt)))
        }
        async function pR(tt, pt, ht) {
          var Lt;
          const Rt = await ht.verify();
          try {
            let At;
            if (Mt("string" === typeof Rt, tt, "argument-error"), Mt(ht.type === cL, tt, "argument-error"), At = "string" === typeof pt ? {
                phoneNumber: pt
              } : pt, "session" in At) {
              const pt = At.session;
              if ("phoneNumber" in At) {
                Mt("enroll" === pt.type, tt, "internal-error");
                const ht = await
                function(tt, pt) {
                  return nt(tt, "POST", "/v2/accounts/mfaEnrollment:start", Ft(tt, pt))
                }(tt, {
                  idToken: pt.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: At.phoneNumber,
                    recaptchaToken: Rt
                  }
                });
                return ht.phoneSessionInfo.sessionInfo
              } {
                Mt("signin" === pt.type, tt, "internal-error");
                const ht = (null === (Lt = At.multiFactorHint) || void 0 === Lt ? void 0 : Lt.uid) || At.multiFactorUid;
                Mt(ht, tt, "missing-multi-factor-info");
                const bt = await
                function(tt, pt) {
                  return nt(tt, "POST", "/v2/accounts/mfaSignIn:start", Ft(tt, pt))
                }(tt, {
                  mfaPendingCredential: pt.credential,
                  mfaEnrollmentId: ht,
                  phoneSignInInfo: {
                    recaptchaToken: Rt
                  }
                });
                return bt.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: pt
              } = await async function(tt, pt) {
                return nt(tt, "POST", "/v1/accounts:sendVerificationCode", Ft(tt, pt))
              }(tt, {
                phoneNumber: At.phoneNumber,
                recaptchaToken: Rt
              });
              return pt
            }
          } finally {
            ht._reset()
          }
        }
        async function hR(tt, pt) {
          await oh((0, Lt.F)(tt), pt)
        }
        class LR {
          constructor(tt) {
            this.providerId = LR.PROVIDER_ID, this.auth = Wp(tt)
          }
          verifyPhoneNumber(tt, pt) {
            return pR(this.auth, tt, (0, Lt.F)(pt))
          }
          static credential(tt, pt) {
            return Sp._fromVerification(tt, pt)
          }
          static credentialFromResult(tt) {
            const pt = tt;
            return LR.credentialFromTaggedObject(pt)
          }
          static credentialFromError(tt) {
            return LR.credentialFromTaggedObject(tt.customData || {})
          }
          static credentialFromTaggedObject(tt) {
            let {
              _tokenResponse: pt
            } = tt;
            if (!pt) return null;
            const {
              phoneNumber: ht,
              temporaryProof: Lt
            } = pt;
            return ht && Lt ? Sp._fromTokenResponse(ht, Lt) : null
          }
        }

        function RR(tt, pt) {
          return pt ? bp(pt) : (Mt(tt._popupRedirectResolver, tt, "argument-error"), tt._popupRedirectResolver)
        }
        LR.PROVIDER_ID = "phone", LR.PHONE_SIGN_IN_METHOD = "phone";
        class AR extends Zp {
          constructor(tt) {
            super("custom", "custom"), this.params = tt
          }
          _getIdTokenResponse(tt) {
            return zp(tt, this._buildIdpRequest())
          }
          _linkToIdToken(tt, pt) {
            return zp(tt, this._buildIdpRequest(pt))
          }
          _getReauthenticationResolver(tt) {
            return zp(tt, this._buildIdpRequest())
          }
          _buildIdpRequest(tt) {
            const pt = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return tt && (pt.idToken = tt), pt
          }
        }

        function bR(tt) {
          return Yh(tt.auth, new AR(tt), tt.bypassAuthState)
        }

        function UR(tt) {
          const {
            auth: pt,
            user: ht
          } = tt;
          return Mt(ht, pt, "internal-error"), Qh(ht, new AR(tt), tt.bypassAuthState)
        }
        async function GR(tt) {
          const {
            auth: pt,
            user: ht
          } = tt;
          return Mt(ht, pt, "internal-error"), oh(ht, new AR(tt), tt.bypassAuthState)
        }
        class eR {
          constructor(tt, pt, ht, Lt) {
            let Rt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = tt, this.resolver = ht, this.user = Lt, this.bypassAuthState = Rt, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(pt) ? pt : [pt]
          }
          execute() {
            return new Promise((async (tt, pt) => {
              this.pendingPromise = {
                resolve: tt,
                reject: pt
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (ht) {
                this.reject(ht)
              }
            }))
          }
          async onAuthEvent(tt) {
            const {
              urlResponse: pt,
              sessionId: ht,
              postBody: Lt,
              tenantId: Rt,
              error: At,
              type: bt
            } = tt;
            if (At) return void this.reject(At);
            const Ut = {
              auth: this.auth,
              requestUri: pt,
              sessionId: ht,
              tenantId: Rt || void 0,
              postBody: Lt || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(bt)(Ut))
            } catch (Gt) {
              this.reject(Gt)
            }
          }
          onError(tt) {
            this.reject(tt)
          }
          getIdpTask(tt) {
            switch (tt) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return bR;
              case "linkViaPopup":
              case "linkViaRedirect":
                return GR;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return UR;
              default:
                It(this.auth, "internal-error")
            }
          }
          resolve(tt) {
            jt(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(tt), this.unregisterAndCleanUp()
          }
          reject(tt) {
            jt(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(tt), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const kR = new dt(2e3, 1e4);
        async function mR(tt, pt, ht) {
          const Lt = Wp(tt);
          Bt(tt, pt, hh);
          const Rt = RR(Lt, ht);
          return new rR(Lt, "signInViaPopup", pt, Rt).executeNotNull()
        }
        async function TR(tt, pt, ht) {
          const Rt = (0, Lt.F)(tt);
          Bt(Rt.auth, pt, hh);
          const At = RR(Rt.auth, ht);
          return new rR(Rt.auth, "reauthViaPopup", pt, At, Rt).executeNotNull()
        }
        async function OR(tt, pt, ht) {
          const Rt = (0, Lt.F)(tt);
          Bt(Rt.auth, pt, hh);
          const At = RR(Rt.auth, ht);
          return new rR(Rt.auth, "linkViaPopup", pt, At, Rt).executeNotNull()
        }
        class rR extends eR {
          constructor(tt, pt, ht, Lt, Rt) {
            super(tt, pt, Lt, Rt), this.provider = ht, this.authWindow = null, this.pollId = null, rR.currentPopupAction && rR.currentPopupAction.cancel(), rR.currentPopupAction = this
          }
          async executeNotNull() {
            const tt = await this.execute();
            return Mt(tt, this.auth, "internal-error"), tt
          }
          async onExecution() {
            jt(1 === this.filter.length, "Popup operations only handle one event");
            const tt = ML();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], tt), this.authWindow.associatedEvent = tt, this.resolver._originValidation(this.auth).catch((tt => {
              this.reject(tt)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (tt => {
              tt || this.reject(Qt(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var tt;
            return (null === (tt = this.authWindow) || void 0 === tt ? void 0 : tt.associatedEvent) || null
          }
          cancel() {
            this.reject(Qt(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, rR.currentPopupAction = null
          }
          pollUserCancellation() {
            const tt = () => {
              var pt, ht;
              (null === (ht = null === (pt = this.authWindow) || void 0 === pt ? void 0 : pt.window) || void 0 === ht ? void 0 : ht.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(Qt(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(tt, kR.get())
            };
            tt()
          }
        }
        rR.currentPopupAction = null;
        const fR = "pendingRedirect",
          KR = new Map;
        class iR extends eR {
          constructor(tt, pt) {
            super(tt, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], pt, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let tt = KR.get(this.auth._key());
            if (!tt) {
              try {
                const pt = await async function(tt, pt) {
                  const ht = QR(pt),
                    Lt = IR(tt);
                  if (!await Lt._isAvailable()) return !1;
                  const Rt = "true" === await Lt._get(ht);
                  return await Lt._remove(ht), Rt
                }(this.resolver, this.auth) ? await super.execute() : null;
                tt = () => Promise.resolve(pt)
              } catch (pt) {
                tt = () => Promise.reject(pt)
              }
              KR.set(this.auth._key(), tt)
            }
            return this.bypassAuthState || KR.set(this.auth._key(), (() => Promise.resolve(null))), tt()
          }
          async onAuthEvent(tt) {
            if ("signInViaRedirect" === tt.type) return super.onAuthEvent(tt);
            if ("unknown" !== tt.type) {
              if (tt.eventId) {
                const pt = await this.auth._redirectUserForId(tt.eventId);
                if (pt) return this.user = pt, super.onAuthEvent(tt);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function qR(tt, pt) {
          return IR(tt)._set(QR(pt), "true")
        }

        function oR(tt, pt) {
          KR.set(tt._key(), pt)
        }

        function IR(tt) {
          return bp(tt._redirectPersistence)
        }

        function QR(tt) {
          return ep(fR, tt.config.apiKey, tt.name)
        }

        function YR(tt, pt, ht) {
          return async function(tt, pt, ht) {
            const Lt = Wp(tt);
            Bt(tt, pt, hh), await Lt._initializationPromise;
            const Rt = RR(Lt, ht);
            return await qR(Rt, Lt), Rt._openRedirect(Lt, pt, "signInViaRedirect")
          }(tt, pt, ht)
        }

        function BR(tt, pt, ht) {
          return async function(tt, pt, ht) {
            const Rt = (0, Lt.F)(tt);
            Bt(Rt.auth, pt, hh), await Rt.auth._initializationPromise;
            const At = RR(Rt.auth, ht);
            await qR(At, Rt.auth);
            const bt = await jR(Rt);
            return At._openRedirect(Rt.auth, pt, "reauthViaRedirect", bt)
          }(tt, pt, ht)
        }

        function DR(tt, pt, ht) {
          return async function(tt, pt, ht) {
            const Rt = (0, Lt.F)(tt);
            Bt(Rt.auth, pt, hh), await Rt.auth._initializationPromise;
            const At = RR(Rt.auth, ht);
            await Ih(!1, Rt, pt.providerId), await qR(At, Rt.auth);
            const bt = await jR(Rt);
            return At._openRedirect(Rt.auth, pt, "linkViaRedirect", bt)
          }(tt, pt, ht)
        }
        async function MR(tt, pt) {
          return await Wp(tt)._initializationPromise, CR(tt, pt, !1)
        }
        async function CR(tt, pt) {
          let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const Lt = Wp(tt),
            Rt = RR(Lt, pt),
            At = new iR(Lt, Rt, ht),
            bt = await At.execute();
          return bt && !ht && (delete bt.user._redirectEventId, await Lt._persistUserIfCurrent(bt.user), await Lt._setRedirectUser(null, pt)), bt
        }
        async function jR(tt) {
          const pt = ML(`${tt.uid}:::`);
          return tt._redirectEventId = pt, await tt.auth._setRedirectUser(tt), await tt.auth._persistUserIfCurrent(tt), pt
        }
        class lR {
          constructor(tt) {
            this.auth = tt, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(tt) {
            this.consumers.add(tt), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, tt) && (this.sendToConsumer(this.queuedRedirectEvent, tt), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(tt) {
            this.consumers.delete(tt)
          }
          onEvent(tt) {
            if (this.hasEventBeenHandled(tt)) return !1;
            let pt = !1;
            return this.consumers.forEach((ht => {
              this.isEventForConsumer(tt, ht) && (pt = !0, this.sendToConsumer(tt, ht), this.saveEventToCache(tt))
            })), this.hasHandledPotentialRedirect || ! function(tt) {
              switch (tt.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return sR(tt);
                default:
                  return !1
              }
            }(tt) || (this.hasHandledPotentialRedirect = !0, pt || (this.queuedRedirectEvent = tt, pt = !0)), pt
          }
          sendToConsumer(tt, pt) {
            var ht;
            if (tt.error && !sR(tt)) {
              const Lt = (null === (ht = tt.error.code) || void 0 === ht ? void 0 : ht.split("auth/")[1]) || "internal-error";
              pt.onError(Qt(this.auth, Lt))
            } else pt.onAuthEvent(tt)
          }
          isEventForConsumer(tt, pt) {
            const ht = null === pt.eventId || !!tt.eventId && tt.eventId === pt.eventId;
            return pt.filter.includes(tt.type) && ht
          }
          hasEventBeenHandled(tt) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(XR(tt))
          }
          saveEventToCache(tt) {
            this.cachedEventUids.add(XR(tt)), this.lastProcessedEventTime = Date.now()
          }
        }

        function XR(tt) {
          return [tt.type, tt.eventId, tt.sessionId, tt.tenantId].filter((tt => tt)).join("-")
        }

        function sR(tt) {
          let {
            type: pt,
            error: ht
          } = tt;
          return "unknown" === pt && "auth/no-auth-event" === (null === ht || void 0 === ht ? void 0 : ht.code)
        }
        const dR = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          WR = /^https?/;
        async function uR(tt) {
          if (tt.config.emulator) return;
          const {
            authorizedDomains: pt
          } = await async function(tt) {
            return nt(tt, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(tt);
          for (const Lt of pt) try {
            if (PR(Lt)) return
          } catch (ht) {}
          It(tt, "unauthorized-domain")
        }

        function PR(tt) {
          const pt = lt(),
            {
              protocol: ht,
              hostname: Lt
            } = new URL(pt);
          if (tt.startsWith("chrome-extension://")) {
            const Rt = new URL(tt);
            return "" === Rt.hostname && "" === Lt ? "chrome-extension:" === ht && tt.replace("chrome-extension://", "") === pt.replace("chrome-extension://", "") : "chrome-extension:" === ht && Rt.hostname === Lt
          }
          if (!WR.test(ht)) return !1;
          if (dR.test(tt)) return Lt === tt;
          const Rt = tt.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + Rt + "|" + Rt + ")$", "i").test(Lt)
        }
        const gR = new dt(3e4, 6e4);

        function FR() {
          const tt = jL().___jsl;
          if (null === tt || void 0 === tt ? void 0 : tt.H)
            for (const pt of Object.keys(tt.H))
              if (tt.H[pt].r = tt.H[pt].r || [], tt.H[pt].L = tt.H[pt].L || [], tt.H[pt].r = [...tt.H[pt].L], tt.CP)
                for (let ht = 0; ht < tt.CP.length; ht++) tt.CP[ht] = null
        }
        let nR = null;

        function vR(tt) {
          return nR = nR || function(tt) {
            return new Promise(((pt, ht) => {
              var Lt, Rt, At;

              function bt() {
                FR(), gapi.load("gapi.iframes", {
                  callback: () => {
                    pt(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    FR(), ht(Qt(tt, "network-request-failed"))
                  },
                  timeout: gR.get()
                })
              }
              if (null === (Rt = null === (Lt = jL().gapi) || void 0 === Lt ? void 0 : Lt.iframes) || void 0 === Rt ? void 0 : Rt.Iframe) pt(gapi.iframes.getContext());
              else {
                if (!(null === (At = jL().gapi) || void 0 === At ? void 0 : At.load)) {
                  const pt = jp("iframefcb");
                  return jL()[pt] = () => {
                    gapi.load ? bt() : ht(Qt(tt, "network-request-failed"))
                  }, Cp(`https://apis.google.com/js/api.js?onload=${pt}`).catch((tt => ht(tt)))
                }
                bt()
              }
            })).catch((tt => {
              throw nR = null, tt
            }))
          }(tt), nR
        }
        const ZR = new dt(5e3, 15e3),
          yR = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          NR = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function wR(tt) {
          const pt = tt.config;
          Mt(pt.authDomain, tt, "auth-domain-config-required");
          const ht = pt.emulator ? Wt(pt, "emulator/auth/iframe") : `https://${tt.config.authDomain}/__/auth/iframe`,
            At = {
              apiKey: pt.apiKey,
              appName: tt.name,
              v: Rt.d
            },
            bt = NR.get(tt.config.apiHost);
          bt && (At.eid = bt);
          const Ut = tt._getFrameworks();
          return Ut.length && (At.fw = Ut.join(",")), `${ht}?${(0,Lt._)(At).slice(1)}`
        }
        const xR = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class HR {
          constructor(tt) {
            this.window = tt, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (tt) {}
          }
        }

        function VR(tt, pt, ht) {
          let Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            At = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const bt = Math.max((window.screen.availHeight - At) / 2, 0).toString(),
            Ut = Math.max((window.screen.availWidth - Rt) / 2, 0).toString();
          let Gt = "";
          const et = Object.assign(Object.assign({}, xR), {
              width: Rt.toString(),
              height: At.toString(),
              top: bt,
              left: Ut
            }),
            kt = (0, Lt.H)().toLowerCase();
          ht && (Gt = rp(kt) ? "_blank" : ht), Tp(kt) && (pt = pt || "http://localhost", et.scrollbars = "yes");
          const mt = Object.entries(et).reduce(((tt, pt) => {
            let [ht, Lt] = pt;
            return `${tt}${ht}=${Lt},`
          }), "");
          if (function() {
              var tt;
              return op(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Lt.H)()) && !!(null === (tt = window.navigator) || void 0 === tt ? void 0 : tt.standalone)
            }(kt) && "_self" !== Gt) return function(tt, pt) {
            const ht = document.createElement("a");
            ht.href = tt, ht.target = pt;
            const Lt = document.createEvent("MouseEvent");
            Lt.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), ht.dispatchEvent(Lt)
          }(pt || "", Gt), new HR(null);
          const Tt = window.open(pt || "", Gt, mt);
          Mt(Tt, tt, "popup-blocked");
          try {
            Tt.focus()
          } catch (Ot) {}
          return new HR(Tt)
        }
        const cR = "__/auth/handler",
          zR = "emulator/auth/handler",
          aR = encodeURIComponent("fac");
        async function ER(tt, pt, ht, At, bt, Ut) {
            Mt(tt.config.authDomain, tt, "auth-domain-config-required"), Mt(tt.config.apiKey, tt, "invalid-api-key");
            const Gt = {
              apiKey: tt.config.apiKey,
              appName: tt.name,
              authType: ht,
              redirectUrl: At,
              v: Rt.d,
              eventId: bt
            };
            if (pt instanceof hh) {
              pt.setDefaultLanguage(tt.languageCode), Gt.providerId = pt.providerId || "", (0, Lt.K)(pt.getCustomParameters()) || (Gt.customParameters = JSON.stringify(pt.getCustomParameters()));
              for (const [tt, pt] of Object.entries(Ut || {})) Gt[tt] = pt
            }
            if (pt instanceof Lh) {
              const tt = pt.getScopes().filter((tt => "" !== tt));
              tt.length > 0 && (Gt.scopes = tt.join(","))
            }
            tt.tenantId && (Gt.tid = tt.tenantId);
            const et = Gt;
            for (const Lt of Object.keys(et)) void 0 === et[Lt] && delete et[Lt];
            const kt = await tt._getAppCheckToken(),
              mt = kt ? `#${aR}=${encodeURIComponent(kt)}` : "";
            return `${function(tt){let{config:pt}=tt;if(!pt.emulator)return`
            https: //${pt.authDomain}/${cR}`;return Wt(pt,zR)}(tt)}?${(0,Lt._)(et).slice(1)}${mt}`}const SR="webStorageSupport";const JR=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=BL,this._completeRedirectFn=CR,this._overrideRedirectResult=oR}async _openPopup(tt,pt,ht,Lt){var Rt;jt(null===(Rt=this.eventManagers[tt._key()])||void 0===Rt?void 0:Rt.manager,"_initialize() not called before _openPopup()");return VR(tt,await ER(tt,pt,ht,lt(),Lt),ML())}async _openRedirect(tt,pt,ht,Lt){await this._originValidation(tt);return function(tt){jL().location.href=tt}(await ER(tt,pt,ht,lt(),Lt)),new Promise((()=>{}))}_initialize(tt){const pt=tt._key();if(this.eventManagers[pt]){const{manager:tt,promise:ht}=this.eventManagers[pt];return tt?Promise.resolve(tt):(jt(ht,"If manager is not set, promise should be"),ht)}const ht=this.initAndGetManager(tt);return this.eventManagers[pt]={promise:ht},ht.catch((()=>{delete this.eventManagers[pt]})),ht}async initAndGetManager(tt){const pt=await async function(tt){const pt=await vR(tt),ht=jL().gapi;return Mt(ht,tt,"internal-error"),pt.open({where:document.body,url:wR(tt),messageHandlersFilter:ht.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:yR,dontclear:!0},(pt=>new Promise((async(ht,Lt)=>{await pt.restyle({setHideOnLeave:!1});const Rt=Qt(tt,"network-request-failed"),At=jL().setTimeout((()=>{Lt(Rt)}),ZR.get());function bt(){jL().clearTimeout(At),ht(pt)}pt.ping(bt).then(bt,(()=>{Lt(Rt)}))}))))}(tt),ht=new lR(tt);return pt.register("authEvent",(pt=>{Mt(null===pt||void 0===pt?void 0:pt.authEvent,tt,"invalid-auth-event");return{status:ht.onEvent(pt.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[tt._key()]={manager:ht},this.iframes[tt._key()]=pt,ht}_isIframeWebStorageSupported(tt,pt){this.iframes[tt._key()].send(SR,{type:SR},(ht=>{var Lt;const Rt=null===(Lt=null===ht||void 0===ht?void 0:ht[0])||void 0===Lt?void 0:Lt[SR];void 0!==Rt&&pt(!!Rt),It(tt,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(tt){const pt=tt._key();return this.originValidationPromises[pt]||(this.originValidationPromises[pt]=uR(tt)),this.originValidationPromises[pt]}get _shouldInitProactively(){return Ip()||Op()||op()}};class tA{constructor(tt){this.factorId=tt}_process(tt,pt,ht){switch(pt.type){case"enroll":return this._finalizeEnroll(tt,pt.credential,ht);case"signin":return this._finalizeSignIn(tt,pt.credential);default:return Ct("unexpected MultiFactorSessionType")}}}class pA extends tA{constructor(tt){super("phone"),this.credential=tt}static _fromCredential(tt){return new pA(tt)}_finalizeEnroll(tt,pt,ht){return function(tt,pt){return nt(tt,"POST","/v2/accounts/mfaEnrollment:finalize",Ft(tt,pt))}(tt,{idToken:pt,displayName:ht,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(tt,pt){return function(tt,pt){return nt(tt,"POST","/v2/accounts/mfaSignIn:finalize",Ft(tt,pt))}(tt,{mfaPendingCredential:pt,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class hA{constructor(){}static assertion(tt){return pA._fromCredential(tt)}}hA.FACTOR_ID="phone";class LA{static assertionForEnrollment(tt,pt){return RA._fromSecret(tt,pt)}static assertionForSignIn(tt,pt){return RA._fromEnrollmentId(tt,pt)}static async generateSecret(tt){const pt=tt;Mt("undefined"!==typeof pt.auth,"internal-error");const ht=await(Lt=pt.auth,Rt={idToken:pt.credential,totpEnrollmentInfo:{}},nt(Lt,"POST","/v2/accounts/mfaEnrollment:start",Ft(Lt,Rt)));var Lt,Rt;return AA._fromStartTotpMfaEnrollmentResponse(ht,pt.auth)}}LA.FACTOR_ID="totp";class RA extends tA{constructor(tt,pt,ht){super("totp"),this.otp=tt,this.enrollmentId=pt,this.secret=ht}static _fromSecret(tt,pt){return new RA(pt,void 0,tt)}static _fromEnrollmentId(tt,pt){return new RA(pt,tt)}async _finalizeEnroll(tt,pt,ht){return Mt("undefined"!==typeof this.secret,tt,"argument-error"),function(tt,pt){return nt(tt,"POST","/v2/accounts/mfaEnrollment:finalize",Ft(tt,pt))}(tt,{idToken:pt,displayName:ht,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(tt,pt){Mt(void 0!==this.enrollmentId&&void 0!==this.otp,tt,"argument-error");const ht={verificationCode:this.otp};return function(tt,pt){return nt(tt,"POST","/v2/accounts/mfaSignIn:finalize",Ft(tt,pt))}(tt,{mfaPendingCredential:pt,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:ht})}}class AA{constructor(tt,pt,ht,Lt,Rt,At,bt){this.sessionInfo=At,this.auth=bt,this.secretKey=tt,this.hashingAlgorithm=pt,this.codeLength=ht,this.codeIntervalSeconds=Lt,this.enrollmentCompletionDeadline=Rt}static _fromStartTotpMfaEnrollmentResponse(tt,pt){return new AA(tt.totpSessionInfo.sharedSecretKey,tt.totpSessionInfo.hashingAlgorithm,tt.totpSessionInfo.verificationCodeLength,tt.totpSessionInfo.periodSec,new Date(tt.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),tt.totpSessionInfo.sessionInfo,pt)}_makeTotpVerificationInfo(tt){return{sessionInfo:this.sessionInfo,verificationCode:tt}}generateQrCodeUrl(tt,pt){var ht;let Lt=!1;return(bA(tt)||bA(pt))&&(Lt=!0),Lt&&(bA(tt)&&(tt=(null===(ht=this.auth.currentUser)||void 0===ht?void 0:ht.email)||"unknownuser"),bA(pt)&&(pt=this.auth.name)),`otpauth://totp/${pt}:${tt}?secret=${this.secretKey}&issuer=${pt}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function bA(tt){return"undefined"===typeof tt||0===(null===tt||void 0===tt?void 0:tt.length)}var UA="@firebase/auth",GA="0.23.2";class eA{constructor(tt){this.auth=tt,this.internalListeners=new Map}getUid(){var tt;return this.assertAuthConfigured(),(null===(tt=this.auth.currentUser)||void 0===tt?void 0:tt.uid)||null}async getToken(tt){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(tt)}}addAuthTokenListener(tt){if(this.assertAuthConfigured(),this.internalListeners.has(tt))return;const pt=this.auth.onIdTokenChanged((pt=>{tt((null===pt||void 0===pt?void 0:pt.stsTokenManager.accessToken)||null)}));this.internalListeners.set(tt,pt),this.updateProactiveRefresh()}removeAuthTokenListener(tt){this.assertAuthConfigured();const pt=this.internalListeners.get(tt);pt&&(this.internalListeners.delete(tt),pt(),this.updateProactiveRefresh())}assertAuthConfigured(){Mt(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const kA=(0,Lt.E)("authIdTokenMaxAge")||300;let mA=null;const TA=tt=>async pt=>{const ht=pt&&await pt.getIdTokenResult(),Lt=ht&&((new Date).getTime()-Date.parse(ht.issuedAtTime))/1e3;if(Lt&&Lt>kA)return;const Rt=null===ht||void 0===ht?void 0:ht.token;mA!==Rt&&(mA=Rt,await fetch(tt,{method:Rt?"POST":"DELETE",headers:Rt?{Authorization:`Bearer ${Rt}`}:{}}))};function OA(){let tt=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,Rt.K)();const pt=(0,Rt.B)(tt,"auth");if(pt.isInitialized())return pt.getImmediate();const ht=gp(tt,{popupRedirectResolver:JR,persistence:[vL,QL,BL]}),At=(0,Lt.E)("authTokenSyncURL");if(At){const tt=TA(At);bL(ht,tt,(()=>tt(ht.currentUser))),AL(ht,(pt=>tt(pt)))}const bt=(0,Lt.D)("auth");return bt&&Fp(ht,`http://${bt}`),ht}var rA;rA="Browser",(0,Rt.C)(new Ut.f("auth",((tt,pt)=>{let{options:ht}=pt;const Lt=tt.getProvider("app").getImmediate(),Rt=tt.getProvider("heartbeat"),At=tt.getProvider("app-check-internal"),{apiKey:bt,authDomain:Ut}=Lt.options;Mt(bt&&!bt.includes(":"),"invalid-api-key",{appName:Lt.name});const Gt={apiKey:bt,authDomain:Ut,clientPlatform:rA,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Qp(rA)},et=new dp(Lt,Rt,At,Gt);return function(tt,pt){const ht=(null===pt||void 0===pt?void 0:pt.persistence)||[],Lt=(Array.isArray(ht)?ht:[ht]).map(bp);(null===pt||void 0===pt?void 0:pt.errorMap)&&tt._updateErrorMap(pt.errorMap),tt._initializeWithPersistence(Lt,null===pt||void 0===pt?void 0:pt.popupRedirectResolver)}(et,ht),et}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((tt,pt,ht)=>{tt.getProvider("auth-internal").initialize()}))),(0,Rt.C)(new Ut.f("auth-internal",(tt=>(tt=>new eA(tt))(Wp(tt.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,Rt.R)(UA,GA,function(tt){switch(tt){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(rA)),(0,Rt.R)(UA,GA,"esm2017")}};Object.freeze(modules);for(const tt in modules)Object.freeze(modules[tt]);