/*! For license information please see i61msn.341.786d9951.chunk.js.LICENSE.txt */
export const id = 341;
export const ids = [341];
export const modules = {
    45080: (PP, JP, RP) => {
        RP.r(JP), RP.d(JP, {
          ActionCodeOperation: () => jP,
          ActionCodeURL: () => VJ,
          AuthCredential: () => kJ,
          AuthErrorCodes: () => xP,
          EmailAuthCredential: () => CJ,
          EmailAuthProvider: () => uJ,
          FacebookAuthProvider: () => AR,
          FactorId: () => lP,
          GithubAuthProvider: () => sR,
          GoogleAuthProvider: () => fR,
          OAuthCredential: () => UJ,
          OAuthProvider: () => RR,
          OperationType: () => gP,
          PhoneAuthCredential: () => bJ,
          PhoneAuthProvider: () => Jf,
          PhoneMultiFactorGenerator: () => As,
          ProviderId: () => wP,
          RecaptchaVerifier: () => UA,
          SAMLAuthProvider: () => GR,
          SignInMethod: () => IP,
          TotpMultiFactorGenerator: () => fs,
          TotpSecret: () => Ss,
          TwitterAuthProvider: () => lR,
          applyActionCode: () => rR,
          beforeAuthStateChanged: () => fA,
          browserLocalPersistence: () => HA,
          browserPopupRedirectResolver: () => uf,
          browserSessionPersistence: () => nA,
          checkActionCode: () => XR,
          confirmPasswordReset: () => OR,
          connectAuthEmulator: () => NJ,
          createUserWithEmailAndPassword: () => NR,
          debugErrorMap: () => yP,
          deleteUser: () => wA,
          fetchSignInMethodsForEmail: () => eR,
          getAdditionalUserInfo: () => PA,
          getAuth: () => zs,
          getIdToken: () => CP,
          getIdTokenResult: () => MP,
          getMultiFactorResolver: () => jA,
          getRedirectResult: () => Tf,
          inMemoryPersistence: () => GJ,
          indexedDBLocalPersistence: () => FA,
          initializeAuth: () => oJ,
          initializeRecaptchaConfig: () => RA,
          isSignInWithEmailLink: () => kR,
          linkWithCredential: () => DR,
          linkWithPhoneNumber: () => VA,
          linkWithPopup: () => gf,
          linkWithRedirect: () => Df,
          multiFactor: () => zA,
          onAuthStateChanged: () => sA,
          onIdTokenChanged: () => AA,
          parseActionCodeURL: () => EJ,
          prodErrorMap: () => zP,
          reauthenticateWithCredential: () => TR,
          reauthenticateWithPhoneNumber: () => EA,
          reauthenticateWithPopup: () => If,
          reauthenticateWithRedirect: () => nf,
          reload: () => PJ,
          sendEmailVerification: () => dR,
          sendPasswordResetEmail: () => mR,
          sendSignInLinkToEmail: () => FR,
          setPersistence: () => JA,
          signInAnonymously: () => jR,
          signInWithCredential: () => nR,
          signInWithCustomToken: () => hR,
          signInWithEmailAndPassword: () => cR,
          signInWithEmailLink: () => qR,
          signInWithPhoneNumber: () => bA,
          signInWithPopup: () => wf,
          signInWithRedirect: () => Zf,
          signOut: () => lA,
          unlink: () => pR,
          updateCurrentUser: () => GA,
          updateEmail: () => QR,
          updatePassword: () => CR,
          updatePhoneNumber: () => Pf,
          updateProfile: () => BR,
          useDeviceLanguage: () => SA,
          verifyBeforeUpdateEmail: () => KR,
          verifyPasswordResetCode: () => oR
        });
        var AP = RP(45064),
          fP = RP(45053);

        function sP(PP, JP) {
          var RP = {};
          for (var AP in PP) Object.prototype.hasOwnProperty.call(PP, AP) && JP.indexOf(AP) < 0 && (RP[AP] = PP[AP]);
          if (null != PP && "function" === typeof Object.getOwnPropertySymbols) {
            var fP = 0;
            for (AP = Object.getOwnPropertySymbols(PP); fP < AP.length; fP++) JP.indexOf(AP[fP]) < 0 && Object.prototype.propertyIsEnumerable.call(PP, AP[fP]) && (RP[AP[fP]] = PP[AP[fP]])
          }
          return RP
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var SP = RP(45071),
          GP = RP(45062);
        const lP = {
            PHONE: "phone",
            TOTP: "totp"
          },
          wP = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          IP = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          gP = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          jP = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function vP() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const yP = function() {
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
          zP = vP,
          pP = new AP.f("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          xP = {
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
          LP = new SP.e("@firebase/auth");

        function HP(PP) {
          if (LP.logLevel <= SP.c.ERROR) {
            for (var JP = arguments.length, RP = new Array(JP > 1 ? JP - 1 : 0), AP = 1; AP < JP; AP++) RP[AP - 1] = arguments[AP];
            LP.error(`Auth (${fP.g}): ${PP}`, ...RP)
          }
        }

        function ZP(PP) {
          for (var JP = arguments.length, RP = new Array(JP > 1 ? JP - 1 : 0), AP = 1; AP < JP; AP++) RP[AP - 1] = arguments[AP];
          throw hP(PP, ...RP)
        }

        function nP(PP) {
          for (var JP = arguments.length, RP = new Array(JP > 1 ? JP - 1 : 0), AP = 1; AP < JP; AP++) RP[AP - 1] = arguments[AP];
          return hP(PP, ...RP)
        }

        function DP(PP, JP, RP) {
          const fP = Object.assign(Object.assign({}, zP()), {
            [JP]: RP
          });
          return new AP.f("auth", "Firebase", fP).create(JP, {
            appName: PP.name
          })
        }

        function TP(PP, JP, RP) {
          if (!(JP instanceof RP)) throw RP.name !== JP.constructor.name && ZP(PP, "argument-error"), DP(PP, "argument-error", `Type of ${JP.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function hP(PP) {
          for (var JP = arguments.length, RP = new Array(JP > 1 ? JP - 1 : 0), AP = 1; AP < JP; AP++) RP[AP - 1] = arguments[AP];
          if ("string" !== typeof PP) {
            const JP = RP[0],
              AP = [...RP.slice(1)];
            return AP[0] && (AP[0].appName = PP.name), PP._errorFactory.create(JP, ...AP)
          }
          return pP.create(PP, ...RP)
        }

        function aP(PP, JP) {
          if (!PP) {
            for (var RP = arguments.length, AP = new Array(RP > 2 ? RP - 2 : 0), fP = 2; fP < RP; fP++) AP[fP - 2] = arguments[fP];
            throw hP(JP, ...AP)
          }
        }

        function YP(PP) {
          const JP = "INTERNAL ASSERTION FAILED: " + PP;
          throw HP(JP), new Error(JP)
        }

        function iP(PP, JP) {
          PP || YP(JP)
        }

        function WP() {
          var PP;
          return "undefined" !== typeof self && (null === (PP = self.location) || void 0 === PP ? void 0 : PP.href) || ""
        }

        function mP() {
          return "http:" === OP() || "https:" === OP()
        }

        function OP() {
          var PP;
          return "undefined" !== typeof self && (null === (PP = self.location) || void 0 === PP ? void 0 : PP.protocol) || null
        }
        class rP {
          constructor(PP, JP) {
            this.shortDelay = PP, this.longDelay = JP, iP(JP > PP, "Short delay should be less than long delay!"), this.isMobile = (0, AP.$)() || (0, AP.ab)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (mP() || (0, AP.O)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function XP(PP, JP) {
          iP(PP.emulator, "Emulator should always be set here");
          const {
            url: RP
          } = PP.emulator;
          return JP ? `${RP}${JP.startsWith("/")?JP.slice(1):JP}` : RP
        }
        class oP {
          static initialize(PP, JP, RP) {
            this.fetchImpl = PP, JP && (this.headersImpl = JP), RP && (this.responseImpl = RP)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void YP("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void YP("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void YP("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const NP = {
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
          cP = new rP(3e4, 6e4);

        function FP(PP, JP) {
          return PP.tenantId && !JP.tenantId ? Object.assign(Object.assign({}, JP), {
            tenantId: PP.tenantId
          }) : JP
        }
        async function kP(PP, JP, RP, fP) {
          return qP(PP, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let sP = {},
              SP = {};
            fP && ("GET" === JP ? SP = fP : sP = {
              body: JSON.stringify(fP)
            });
            const GP = (0, AP.cb)(Object.assign({
                key: PP.config.apiKey
              }, SP)).slice(1),
              lP = await PP._getAdditionalHeaders();
            return lP["Content-Type"] = "application/json", PP.languageCode && (lP["X-Firebase-Locale"] = PP.languageCode), oP.fetch()(dP(PP, PP.config.apiHost, RP, GP), Object.assign({
              method: JP,
              headers: lP,
              referrerPolicy: "no-referrer"
            }, sP))
          }))
        }
        async function qP(PP, JP, RP) {
          PP._canInitEmulator = !1;
          const fP = Object.assign(Object.assign({}, NP), JP);
          try {
            const JP = new KP(PP),
              AP = await Promise.race([RP(), JP.promise]);
            JP.clearNetworkTimeout();
            const sP = await AP.json();
            if ("needConfirmation" in sP) throw BP(PP, "account-exists-with-different-credential", sP);
            if (AP.ok && !("errorMessage" in sP)) return sP;
            {
              const JP = AP.ok ? sP.errorMessage : sP.error.message,
                [RP, SP] = JP.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === RP) throw BP(PP, "credential-already-in-use", sP);
              if ("EMAIL_EXISTS" === RP) throw BP(PP, "email-already-in-use", sP);
              if ("USER_DISABLED" === RP) throw BP(PP, "user-disabled", sP);
              const GP = fP[RP] || RP.toLowerCase().replace(/[_\s]+/g, "-");
              if (SP) throw DP(PP, GP, SP);
              ZP(PP, GP)
            }
          } catch (sP) {
            if (sP instanceof AP.j) throw sP;
            ZP(PP, "network-request-failed", {
              message: String(sP)
            })
          }
        }
        async function eP(PP, JP, RP, AP) {
          let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const sP = await kP(PP, JP, RP, AP, fP);
          return "mfaPendingCredential" in sP && ZP(PP, "multi-factor-auth-required", {
            _serverResponse: sP
          }), sP
        }

        function dP(PP, JP, RP, AP) {
          const fP = `${JP}${RP}?${AP}`;
          return PP.config.emulator ? XP(PP.config, fP) : `${PP.config.apiScheme}://${fP}`
        }
        class KP {
          constructor(PP) {
            this.auth = PP, this.timer = null, this.promise = new Promise(((PP, JP) => {
              this.timer = setTimeout((() => JP(nP(this.auth, "network-request-failed"))), cP.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function BP(PP, JP, RP) {
          const AP = {
            appName: PP.name
          };
          RP.email && (AP.email = RP.email), RP.phoneNumber && (AP.phoneNumber = RP.phoneNumber);
          const fP = nP(PP, JP, AP);
          return fP.customData._tokenResponse = RP, fP
        }

        function QP(PP) {
          if (PP) try {
            const JP = new Date(Number(PP));
            if (!isNaN(JP.getTime())) return JP.toUTCString()
          } catch (JP) {}
        }

        function CP(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, AP.L)(PP).getIdToken(JP)
        }
        async function MP(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const RP = (0, AP.L)(PP),
            fP = await RP.getIdToken(JP),
            sP = tP(fP);
          aP(sP && sP.exp && sP.auth_time && sP.iat, RP.auth, "internal-error");
          const SP = "object" === typeof sP.firebase ? sP.firebase : void 0,
            GP = null === SP || void 0 === SP ? void 0 : SP.sign_in_provider;
          return {
            claims: sP,
            token: fP,
            authTime: QP(UP(sP.auth_time)),
            issuedAtTime: QP(UP(sP.iat)),
            expirationTime: QP(UP(sP.exp)),
            signInProvider: GP || null,
            signInSecondFactor: (null === SP || void 0 === SP ? void 0 : SP.sign_in_second_factor) || null
          }
        }

        function UP(PP) {
          return 1e3 * Number(PP)
        }

        function tP(PP) {
          const [JP, RP, fP] = PP.split(".");
          if (void 0 === JP || void 0 === RP || void 0 === fP) return HP("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const PP = (0, AP.q)(RP);
            return PP ? JSON.parse(PP) : (HP("Failed to decode base64 JWT payload"), null)
          } catch (sP) {
            return HP("Caught error parsing JWT payload as JSON", null === sP || void 0 === sP ? void 0 : sP.toString()), null
          }
        }
        async function bP(PP, JP) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return JP;
          try {
            return await JP
          } catch (RP) {
            throw RP instanceof AP.j && function(PP) {
              let {
                code: JP
              } = PP;
              return "auth/user-disabled" === JP || "auth/user-token-expired" === JP
            }(RP) && PP.auth.currentUser === PP && await PP.auth.signOut(), RP
          }
        }
        class VP {
          constructor(PP) {
            this.user = PP, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(PP) {
            var JP;
            if (PP) {
              const PP = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), PP
            } {
              this.errorBackoff = 3e4;
              const PP = (null !== (JP = this.user.stsTokenManager.expirationTime) && void 0 !== JP ? JP : 0) - Date.now() - 3e5;
              return Math.max(0, PP)
            }
          }
          schedule() {
            let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const JP = this.getInterval(PP);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), JP)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (PP) {
              return void("auth/network-request-failed" === (null === PP || void 0 === PP ? void 0 : PP.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class EP {
          constructor(PP, JP) {
            this.createdAt = PP, this.lastLoginAt = JP, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = QP(this.lastLoginAt), this.creationTime = QP(this.createdAt)
          }
          _copy(PP) {
            this.createdAt = PP.createdAt, this.lastLoginAt = PP.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function uP(PP) {
          var JP;
          const RP = PP.auth,
            AP = await PP.getIdToken(),
            fP = await bP(PP, async function(PP, JP) {
              return kP(PP, "POST", "/v1/accounts:lookup", JP)
            }(RP, {
              idToken: AP
            }));
          aP(null === fP || void 0 === fP ? void 0 : fP.users.length, RP, "internal-error");
          const SP = fP.users[0];
          PP._notifyReloadListener(SP);
          const GP = (null === (JP = SP.providerUserInfo) || void 0 === JP ? void 0 : JP.length) ? SP.providerUserInfo.map((PP => {
            var {
              providerId: JP
            } = PP, RP = sP(PP, ["providerId"]);
            return {
              providerId: JP,
              uid: RP.rawId || "",
              displayName: RP.displayName || null,
              email: RP.email || null,
              phoneNumber: RP.phoneNumber || null,
              photoURL: RP.photoUrl || null
            }
          })) : [];
          const lP = (wP = PP.providerData, IP = GP, [...wP.filter((PP => !IP.some((JP => JP.providerId === PP.providerId)))), ...IP]);
          var wP, IP;
          const gP = PP.isAnonymous,
            jP = !(PP.email && SP.passwordHash) && !(null === lP || void 0 === lP ? void 0 : lP.length),
            vP = !!gP && jP,
            yP = {
              uid: SP.localId,
              displayName: SP.displayName || null,
              photoURL: SP.photoUrl || null,
              email: SP.email || null,
              emailVerified: SP.emailVerified || !1,
              phoneNumber: SP.phoneNumber || null,
              tenantId: SP.tenantId || null,
              providerData: lP,
              metadata: new EP(SP.createdAt, SP.lastLoginAt),
              isAnonymous: vP
            };
          Object.assign(PP, yP)
        }
        async function PJ(PP) {
          const JP = (0, AP.L)(PP);
          await uP(JP), await JP.auth._persistUserIfCurrent(JP), JP.auth._notifyListenersIfCurrent(JP)
        }
        class JJ {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(PP) {
            aP(PP.idToken, "internal-error"), aP("undefined" !== typeof PP.idToken, "internal-error"), aP("undefined" !== typeof PP.refreshToken, "internal-error");
            const JP = "expiresIn" in PP && "undefined" !== typeof PP.expiresIn ? Number(PP.expiresIn) : function(PP) {
              const JP = tP(PP);
              return aP(JP, "internal-error"), aP("undefined" !== typeof JP.exp, "internal-error"), aP("undefined" !== typeof JP.iat, "internal-error"), Number(JP.exp) - Number(JP.iat)
            }(PP.idToken);
            this.updateTokensAndExpiration(PP.idToken, PP.refreshToken, JP)
          }
          async getToken(PP) {
            let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return aP(!this.accessToken || this.refreshToken, PP, "user-token-expired"), JP || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(PP, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(PP, JP) {
            const {
              accessToken: RP,
              refreshToken: fP,
              expiresIn: sP
            } = await async function(PP, JP) {
              const RP = await qP(PP, {}, (async () => {
                const RP = (0, AP.cb)({
                    grant_type: "refresh_token",
                    refresh_token: JP
                  }).slice(1),
                  {
                    tokenApiHost: fP,
                    apiKey: sP
                  } = PP.config,
                  SP = dP(PP, fP, "/v1/token", `key=${sP}`),
                  GP = await PP._getAdditionalHeaders();
                return GP["Content-Type"] = "application/x-www-form-urlencoded", oP.fetch()(SP, {
                  method: "POST",
                  headers: GP,
                  body: RP
                })
              }));
              return {
                accessToken: RP.access_token,
                expiresIn: RP.expires_in,
                refreshToken: RP.refresh_token
              }
            }(PP, JP);
            this.updateTokensAndExpiration(RP, fP, Number(sP))
          }
          updateTokensAndExpiration(PP, JP, RP) {
            this.refreshToken = JP || null, this.accessToken = PP || null, this.expirationTime = Date.now() + 1e3 * RP
          }
          static fromJSON(PP, JP) {
            const {
              refreshToken: RP,
              accessToken: AP,
              expirationTime: fP
            } = JP, sP = new JJ;
            return RP && (aP("string" === typeof RP, "internal-error", {
              appName: PP
            }), sP.refreshToken = RP), AP && (aP("string" === typeof AP, "internal-error", {
              appName: PP
            }), sP.accessToken = AP), fP && (aP("number" === typeof fP, "internal-error", {
              appName: PP
            }), sP.expirationTime = fP), sP
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(PP) {
            this.accessToken = PP.accessToken, this.refreshToken = PP.refreshToken, this.expirationTime = PP.expirationTime
          }
          _clone() {
            return Object.assign(new JJ, this.toJSON())
          }
          _performRefresh() {
            return YP("not implemented")
          }
        }

        function RJ(PP, JP) {
          aP("string" === typeof PP || "undefined" === typeof PP, "internal-error", {
            appName: JP
          })
        }
        class AJ {
          constructor(PP) {
            var {
              uid: JP,
              auth: RP,
              stsTokenManager: AP
            } = PP, fP = sP(PP, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new VP(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = JP, this.auth = RP, this.stsTokenManager = AP, this.accessToken = AP.accessToken, this.displayName = fP.displayName || null, this.email = fP.email || null, this.emailVerified = fP.emailVerified || !1, this.phoneNumber = fP.phoneNumber || null, this.photoURL = fP.photoURL || null, this.isAnonymous = fP.isAnonymous || !1, this.tenantId = fP.tenantId || null, this.providerData = fP.providerData ? [...fP.providerData] : [], this.metadata = new EP(fP.createdAt || void 0, fP.lastLoginAt || void 0)
          }
          async getIdToken(PP) {
            const JP = await bP(this, this.stsTokenManager.getToken(this.auth, PP));
            return aP(JP, this.auth, "internal-error"), this.accessToken !== JP && (this.accessToken = JP, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), JP
          }
          getIdTokenResult(PP) {
            return MP(this, PP)
          }
          reload() {
            return PJ(this)
          }
          _assign(PP) {
            this !== PP && (aP(this.uid === PP.uid, this.auth, "internal-error"), this.displayName = PP.displayName, this.photoURL = PP.photoURL, this.email = PP.email, this.emailVerified = PP.emailVerified, this.phoneNumber = PP.phoneNumber, this.isAnonymous = PP.isAnonymous, this.tenantId = PP.tenantId, this.providerData = PP.providerData.map((PP => Object.assign({}, PP))), this.metadata._copy(PP.metadata), this.stsTokenManager._assign(PP.stsTokenManager))
          }
          _clone(PP) {
            const JP = new AJ(Object.assign(Object.assign({}, this), {
              auth: PP,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return JP.metadata._copy(this.metadata), JP
          }
          _onReload(PP) {
            aP(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = PP, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(PP) {
            this.reloadListener ? this.reloadListener(PP) : this.reloadUserInfo = PP
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(PP) {
            let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              RP = !1;
            PP.idToken && PP.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(PP), RP = !0), JP && await uP(this), await this.auth._persistUserIfCurrent(this), RP && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const PP = await this.getIdToken();
            return await bP(this, async function(PP, JP) {
              return kP(PP, "POST", "/v1/accounts:delete", JP)
            }(this.auth, {
              idToken: PP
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
              providerData: this.providerData.map((PP => Object.assign({}, PP))),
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
          static _fromJSON(PP, JP) {
            var RP, AP, fP, sP, SP, GP, lP, wP;
            const IP = null !== (RP = JP.displayName) && void 0 !== RP ? RP : void 0,
              gP = null !== (AP = JP.email) && void 0 !== AP ? AP : void 0,
              jP = null !== (fP = JP.phoneNumber) && void 0 !== fP ? fP : void 0,
              vP = null !== (sP = JP.photoURL) && void 0 !== sP ? sP : void 0,
              yP = null !== (SP = JP.tenantId) && void 0 !== SP ? SP : void 0,
              zP = null !== (GP = JP._redirectEventId) && void 0 !== GP ? GP : void 0,
              pP = null !== (lP = JP.createdAt) && void 0 !== lP ? lP : void 0,
              xP = null !== (wP = JP.lastLoginAt) && void 0 !== wP ? wP : void 0,
              {
                uid: LP,
                emailVerified: HP,
                isAnonymous: ZP,
                providerData: nP,
                stsTokenManager: DP
              } = JP;
            aP(LP && DP, PP, "internal-error");
            const TP = JJ.fromJSON(this.name, DP);
            aP("string" === typeof LP, PP, "internal-error"), RJ(IP, PP.name), RJ(gP, PP.name), aP("boolean" === typeof HP, PP, "internal-error"), aP("boolean" === typeof ZP, PP, "internal-error"), RJ(jP, PP.name), RJ(vP, PP.name), RJ(yP, PP.name), RJ(zP, PP.name), RJ(pP, PP.name), RJ(xP, PP.name);
            const hP = new AJ({
              uid: LP,
              auth: PP,
              email: gP,
              emailVerified: HP,
              displayName: IP,
              isAnonymous: ZP,
              photoURL: vP,
              phoneNumber: jP,
              tenantId: yP,
              stsTokenManager: TP,
              createdAt: pP,
              lastLoginAt: xP
            });
            return nP && Array.isArray(nP) && (hP.providerData = nP.map((PP => Object.assign({}, PP)))), zP && (hP._redirectEventId = zP), hP
          }
          static async _fromIdTokenResponse(PP, JP) {
            let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const AP = new JJ;
            AP.updateFromServerResponse(JP);
            const fP = new AJ({
              uid: JP.localId,
              auth: PP,
              stsTokenManager: AP,
              isAnonymous: RP
            });
            return await uP(fP), fP
          }
        }
        const fJ = new Map;

        function sJ(PP) {
          iP(PP instanceof Function, "Expected a class definition");
          let JP = fJ.get(PP);
          return JP ? (iP(JP instanceof PP, "Instance stored in cache mismatched with class"), JP) : (JP = new PP, fJ.set(PP, JP), JP)
        }
        class SJ {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(PP, JP) {
            this.storage[PP] = JP
          }
          async _get(PP) {
            const JP = this.storage[PP];
            return void 0 === JP ? null : JP
          }
          async _remove(PP) {
            delete this.storage[PP]
          }
          _addListener(PP, JP) {}
          _removeListener(PP, JP) {}
        }
        SJ.type = "NONE";
        const GJ = SJ;

        function lJ(PP, JP, RP) {
          return `firebase:${PP}:${JP}:${RP}`
        }
        class wJ {
          constructor(PP, JP, RP) {
            this.persistence = PP, this.auth = JP, this.userKey = RP;
            const {
              config: AP,
              name: fP
            } = this.auth;
            this.fullUserKey = lJ(this.userKey, AP.apiKey, fP), this.fullPersistenceKey = lJ("persistence", AP.apiKey, fP), this.boundEventHandler = JP._onStorageEvent.bind(JP), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(PP) {
            return this.persistence._set(this.fullUserKey, PP.toJSON())
          }
          async getCurrentUser() {
            const PP = await this.persistence._get(this.fullUserKey);
            return PP ? AJ._fromJSON(this.auth, PP) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(PP) {
            if (this.persistence === PP) return;
            const JP = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = PP, JP ? this.setCurrentUser(JP) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(PP, JP) {
            let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!JP.length) return new wJ(sJ(GJ), PP, RP);
            const AP = (await Promise.all(JP.map((async PP => {
              if (await PP._isAvailable()) return PP
            })))).filter((PP => PP));
            let fP = AP[0] || sJ(GJ);
            const sP = lJ(RP, PP.config.apiKey, PP.name);
            let SP = null;
            for (const wP of JP) try {
              const JP = await wP._get(sP);
              if (JP) {
                const RP = AJ._fromJSON(PP, JP);
                wP !== fP && (SP = RP), fP = wP;
                break
              }
            } catch (lP) {}
            const GP = AP.filter((PP => PP._shouldAllowMigration));
            return fP._shouldAllowMigration && GP.length ? (fP = GP[0], SP && await fP._set(sP, SP.toJSON()), await Promise.all(JP.map((async PP => {
              if (PP !== fP) try {
                await PP._remove(sP)
              } catch (lP) {}
            }))), new wJ(fP, PP, RP)) : new wJ(fP, PP, RP)
          }
        }

        function IJ(PP) {
          const JP = PP.toLowerCase();
          if (JP.includes("opera/") || JP.includes("opr/") || JP.includes("opios/")) return "Opera";
          if (yJ(JP)) return "IEMobile";
          if (JP.includes("msie") || JP.includes("trident/")) return "IE";
          if (JP.includes("edge/")) return "Edge";
          if (gJ(JP)) return "Firefox";
          if (JP.includes("silk/")) return "Silk";
          if (pJ(JP)) return "Blackberry";
          if (xJ(JP)) return "Webos";
          if (jJ(JP)) return "Safari";
          if ((JP.includes("chrome/") || vJ(JP)) && !JP.includes("edge/")) return "Chrome";
          if (zJ(JP)) return "Android";
          {
            const JP = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              RP = PP.match(JP);
            if (2 === (null === RP || void 0 === RP ? void 0 : RP.length)) return RP[1]
          }
          return "Other"
        }

        function gJ() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, AP.M)();
          return /firefox\//i.test(PP)
        }

        function jJ() {
          const PP = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, AP.M)()).toLowerCase();
          return PP.includes("safari/") && !PP.includes("chrome/") && !PP.includes("crios/") && !PP.includes("android")
        }

        function vJ() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, AP.M)();
          return /crios\//i.test(PP)
        }

        function yJ() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, AP.M)();
          return /iemobile/i.test(PP)
        }

        function zJ() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, AP.M)();
          return /android/i.test(PP)
        }

        function pJ() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, AP.M)();
          return /blackberry/i.test(PP)
        }

        function xJ() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, AP.M)();
          return /webos/i.test(PP)
        }

        function LJ() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, AP.M)();
          return /iphone|ipad|ipod/i.test(PP) || /macintosh/i.test(PP) && /mobile/i.test(PP)
        }

        function HJ() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, AP.M)();
          return LJ(PP) || zJ(PP) || xJ(PP) || pJ(PP) || /windows phone/i.test(PP) || yJ(PP)
        }

        function ZJ(PP) {
          let JP, RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (PP) {
            case "Browser":
              JP = IJ((0, AP.M)());
              break;
            case "Worker":
              JP = `${IJ((0,AP.M)())}-${PP}`;
              break;
            default:
              JP = PP
          }
          const sP = RP.length ? RP.join(",") : "FirebaseCore-web";
          return `${JP}/JsCore/${fP.g}/${sP}`
        }
        async function nJ(PP, JP) {
          return kP(PP, "GET", "/v2/recaptchaConfig", FP(PP, JP))
        }

        function DJ(PP) {
          return void 0 !== PP && void 0 !== PP.getResponse
        }

        function TJ(PP) {
          return void 0 !== PP && void 0 !== PP.enterprise
        }
        class hJ {
          constructor(PP) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === PP.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = PP.recaptchaKey.split("/")[3], this.emailPasswordEnabled = PP.recaptchaEnforcementState.some((PP => "EMAIL_PASSWORD_PROVIDER" === PP.provider && "OFF" !== PP.enforcementState))
          }
        }

        function aJ(PP) {
          return new Promise(((JP, RP) => {
            const AP = document.createElement("script");
            AP.setAttribute("src", PP), AP.onload = JP, AP.onerror = PP => {
                const JP = nP("internal-error");
                JP.customData = PP, RP(JP)
              }, AP.type = "text/javascript", AP.charset = "UTF-8",
              function() {
                var PP, JP;
                return null !== (JP = null === (PP = document.getElementsByTagName("head")) || void 0 === PP ? void 0 : PP[0]) && void 0 !== JP ? JP : document
              }().appendChild(AP)
          }))
        }

        function YJ(PP) {
          return `__${PP}${Math.floor(1e6*Math.random())}`
        }
        class iJ {
          constructor(PP) {
            this.type = "recaptcha-enterprise", this.auth = rJ(PP)
          }
          async verify() {
            let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function RP(JP, RP, AP) {
              const fP = window.grecaptcha;
              TJ(fP) ? fP.enterprise.ready((() => {
                fP.enterprise.execute(JP, {
                  action: PP
                }).then((PP => {
                  RP(PP)
                })).catch((() => {
                  RP("NO_RECAPTCHA")
                }))
              })) : AP(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((PP, AP) => {
              (async function(PP) {
                if (!JP) {
                  if (null == PP.tenantId && null != PP._agentRecaptchaConfig) return PP._agentRecaptchaConfig.siteKey;
                  if (null != PP.tenantId && void 0 !== PP._tenantRecaptchaConfigs[PP.tenantId]) return PP._tenantRecaptchaConfigs[PP.tenantId].siteKey
                }
                return new Promise((async (JP, RP) => {
                  nJ(PP, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((AP => {
                    if (void 0 !== AP.recaptchaKey) {
                      const RP = new hJ(AP);
                      return null == PP.tenantId ? PP._agentRecaptchaConfig = RP : PP._tenantRecaptchaConfigs[PP.tenantId] = RP, JP(RP.siteKey)
                    }
                    RP(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((PP => {
                    RP(PP)
                  }))
                }))
              })(this.auth).then((fP => {
                if (!JP && TJ(window.grecaptcha)) RP(fP, PP, AP);
                else {
                  if ("undefined" === typeof window) return void AP(new Error("RecaptchaVerifier is only supported in browser"));
                  aJ("https://www.google.com/recaptcha/enterprise.js?render=" + fP).then((() => {
                    RP(fP, PP, AP)
                  })).catch((PP => {
                    AP(PP)
                  }))
                }
              })).catch((PP => {
                AP(PP)
              }))
            }))
          }
        }
        async function WJ(PP, JP, RP) {
          let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const fP = new iJ(PP);
          let sP;
          try {
            sP = await fP.verify(RP)
          } catch (GP) {
            sP = await fP.verify(RP, !0)
          }
          const SP = Object.assign({}, JP);
          return AP ? Object.assign(SP, {
            captchaResp: sP
          }) : Object.assign(SP, {
            captchaResponse: sP
          }), Object.assign(SP, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(SP, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), SP
        }
        class mJ {
          constructor(PP) {
            this.auth = PP, this.queue = []
          }
          pushCallback(PP, JP) {
            const RP = JP => new Promise(((RP, AP) => {
              try {
                RP(PP(JP))
              } catch (fP) {
                AP(fP)
              }
            }));
            RP.onAbort = JP, this.queue.push(RP);
            const AP = this.queue.length - 1;
            return () => {
              this.queue[AP] = () => Promise.resolve()
            }
          }
          async runMiddleware(PP) {
            if (this.auth.currentUser === PP) return;
            const JP = [];
            try {
              for (const RP of this.queue) await RP(PP), RP.onAbort && JP.push(RP.onAbort)
            } catch (RP) {
              JP.reverse();
              for (const PP of JP) try {
                PP()
              } catch (AP) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === RP || void 0 === RP ? void 0 : RP.message
              })
            }
          }
        }
        class OJ {
          constructor(PP, JP, RP, AP) {
            this.app = PP, this.heartbeatServiceProvider = JP, this.appCheckServiceProvider = RP, this.config = AP, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new XJ(this), this.idTokenSubscription = new XJ(this), this.beforeStateQueue = new mJ(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = pP, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = PP.name, this.clientVersion = AP.sdkClientVersion
          }
          _initializeWithPersistence(PP, JP) {
            return JP && (this._popupRedirectResolver = sJ(JP)), this._initializationPromise = this.queue((async () => {
              var RP, AP;
              if (!this._deleted && (this.persistenceManager = await wJ.create(this, PP), !this._deleted)) {
                if (null === (RP = this._popupRedirectResolver) || void 0 === RP ? void 0 : RP._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (fP) {}
                await this.initializeCurrentUser(JP), this.lastNotifiedUid = (null === (AP = this.currentUser) || void 0 === AP ? void 0 : AP.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const PP = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || PP ? this.currentUser && PP && this.currentUser.uid === PP.uid ? (this._currentUser._assign(PP), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(PP, !0) : void 0
          }
          async initializeCurrentUser(PP) {
            var JP;
            const RP = await this.assertedPersistence.getCurrentUser();
            let AP = RP,
              fP = !1;
            if (PP && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const RP = null === (JP = this.redirectUser) || void 0 === JP ? void 0 : JP._redirectEventId,
                sP = null === AP || void 0 === AP ? void 0 : AP._redirectEventId,
                SP = await this.tryRedirectSignIn(PP);
              RP && RP !== sP || !(null === SP || void 0 === SP ? void 0 : SP.user) || (AP = SP.user, fP = !0)
            }
            if (!AP) return this.directlySetCurrentUser(null);
            if (!AP._redirectEventId) {
              if (fP) try {
                await this.beforeStateQueue.runMiddleware(AP)
              } catch (sP) {
                AP = RP, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(sP)))
              }
              return AP ? this.reloadAndSetCurrentUserOrClear(AP) : this.directlySetCurrentUser(null)
            }
            return aP(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === AP._redirectEventId ? this.directlySetCurrentUser(AP) : this.reloadAndSetCurrentUserOrClear(AP)
          }
          async tryRedirectSignIn(PP) {
            let JP = null;
            try {
              JP = await this._popupRedirectResolver._completeRedirectFn(this, PP, !0)
            } catch (RP) {
              await this._setRedirectUser(null)
            }
            return JP
          }
          async reloadAndSetCurrentUserOrClear(PP) {
            try {
              await uP(PP)
            } catch (JP) {
              if ("auth/network-request-failed" !== (null === JP || void 0 === JP ? void 0 : JP.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(PP)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const PP = navigator;
              return PP.languages && PP.languages[0] || PP.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(PP) {
            const JP = PP ? (0, AP.L)(PP) : null;
            return JP && aP(JP.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(JP && JP._clone(this))
          }
          async _updateCurrentUser(PP) {
            let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return PP && aP(this.tenantId === PP.tenantId, this, "tenant-id-mismatch"), JP || await this.beforeStateQueue.runMiddleware(PP), this.queue((async () => {
              await this.directlySetCurrentUser(PP), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(PP) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(sJ(PP))
            }))
          }
          async initializeRecaptchaConfig() {
            const PP = await nJ(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              JP = new hJ(PP);
            if (null == this.tenantId ? this._agentRecaptchaConfig = JP : this._tenantRecaptchaConfigs[this.tenantId] = JP, JP.emailPasswordEnabled) {
              new iJ(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(PP) {
            this._errorFactory = new AP.f("auth", "Firebase", PP())
          }
          onAuthStateChanged(PP, JP, RP) {
            return this.registerStateListener(this.authStateSubscription, PP, JP, RP)
          }
          beforeAuthStateChanged(PP, JP) {
            return this.beforeStateQueue.pushCallback(PP, JP)
          }
          onIdTokenChanged(PP, JP, RP) {
            return this.registerStateListener(this.idTokenSubscription, PP, JP, RP)
          }
          toJSON() {
            var PP;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (PP = this._currentUser) || void 0 === PP ? void 0 : PP.toJSON()
            }
          }
          async _setRedirectUser(PP, JP) {
            const RP = await this.getOrInitRedirectPersistenceManager(JP);
            return null === PP ? RP.removeCurrentUser() : RP.setCurrentUser(PP)
          }
          async getOrInitRedirectPersistenceManager(PP) {
            if (!this.redirectPersistenceManager) {
              const JP = PP && sJ(PP) || this._popupRedirectResolver;
              aP(JP, this, "argument-error"), this.redirectPersistenceManager = await wJ.create(this, [sJ(JP._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(PP) {
            var JP, RP;
            return this._isInitialized && await this.queue((async () => {})), (null === (JP = this._currentUser) || void 0 === JP ? void 0 : JP._redirectEventId) === PP ? this._currentUser : (null === (RP = this.redirectUser) || void 0 === RP ? void 0 : RP._redirectEventId) === PP ? this.redirectUser : null
          }
          async _persistUserIfCurrent(PP) {
            if (PP === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(PP)))
          }
          _notifyListenersIfCurrent(PP) {
            PP === this.currentUser && this.notifyAuthListeners()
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
            var PP, JP;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const RP = null !== (JP = null === (PP = this.currentUser) || void 0 === PP ? void 0 : PP.uid) && void 0 !== JP ? JP : null;
            this.lastNotifiedUid !== RP && (this.lastNotifiedUid = RP, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(PP, JP, RP, AP) {
            if (this._deleted) return () => {};
            const fP = "function" === typeof JP ? JP : JP.next.bind(JP),
              sP = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return aP(sP, this, "internal-error"), sP.then((() => fP(this.currentUser))), "function" === typeof JP ? PP.addObserver(JP, RP, AP) : PP.addObserver(JP)
          }
          async directlySetCurrentUser(PP) {
            this.currentUser && this.currentUser !== PP && this._currentUser._stopProactiveRefresh(), PP && this.isProactiveRefreshEnabled && PP._startProactiveRefresh(), this.currentUser = PP, PP ? await this.assertedPersistence.setCurrentUser(PP) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(PP) {
            return this.operations = this.operations.then(PP, PP), this.operations
          }
          get assertedPersistence() {
            return aP(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(PP) {
            PP && !this.frameworks.includes(PP) && (this.frameworks.push(PP), this.frameworks.sort(), this.clientVersion = ZJ(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var PP;
            const JP = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (JP["X-Firebase-gmpid"] = this.app.options.appId);
            const RP = await (null === (PP = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === PP ? void 0 : PP.getHeartbeatsHeader());
            RP && (JP["X-Firebase-Client"] = RP);
            const AP = await this._getAppCheckToken();
            return AP && (JP["X-Firebase-AppCheck"] = AP), JP
          }
          async _getAppCheckToken() {
            var PP;
            const JP = await (null === (PP = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === PP ? void 0 : PP.getToken());
            return (null === JP || void 0 === JP ? void 0 : JP.error) && function(PP) {
              if (LP.logLevel <= SP.c.WARN) {
                for (var JP = arguments.length, RP = new Array(JP > 1 ? JP - 1 : 0), AP = 1; AP < JP; AP++) RP[AP - 1] = arguments[AP];
                LP.warn(`Auth (${fP.g}): ${PP}`, ...RP)
              }
            }(`Error while retrieving App Check token: ${JP.error}`), null === JP || void 0 === JP ? void 0 : JP.token
          }
        }

        function rJ(PP) {
          return (0, AP.L)(PP)
        }
        class XJ {
          constructor(PP) {
            this.auth = PP, this.observer = null, this.addObserver = (0, AP.x)((PP => this.observer = PP))
          }
          get next() {
            return aP(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function oJ(PP, JP) {
          const RP = (0, fP.u)(PP, "auth");
          if (RP.isInitialized()) {
            const PP = RP.getImmediate(),
              fP = RP.getOptions();
            if ((0, AP.y)(fP, null !== JP && void 0 !== JP ? JP : {})) return PP;
            ZP(PP, "already-initialized")
          }
          return RP.initialize({
            options: JP
          })
        }

        function NJ(PP, JP, RP) {
          const AP = rJ(PP);
          aP(AP._canInitEmulator, AP, "emulator-config-failed"), aP(/^https?:\/\//.test(JP), AP, "invalid-emulator-scheme");
          const fP = !!(null === RP || void 0 === RP ? void 0 : RP.disableWarnings),
            sP = cJ(JP),
            {
              host: SP,
              port: GP
            } = function(PP) {
              const JP = cJ(PP),
                RP = /(\/\/)?([^?#/]+)/.exec(PP.substr(JP.length));
              if (!RP) return {
                host: "",
                port: null
              };
              const AP = RP[2].split("@").pop() || "",
                fP = /^(\[[^\]]+\])(:|$)/.exec(AP);
              if (fP) {
                const PP = fP[1];
                return {
                  host: PP,
                  port: FJ(AP.substr(PP.length + 1))
                }
              } {
                const [PP, JP] = AP.split(":");
                return {
                  host: PP,
                  port: FJ(JP)
                }
              }
            }(JP),
            lP = null === GP ? "" : `:${GP}`;
          AP.config.emulator = {
            url: `${sP}//${SP}${lP}/`
          }, AP.settings.appVerificationDisabledForTesting = !0, AP.emulatorConfig = Object.freeze({
            host: SP,
            port: GP,
            protocol: sP.replace(":", ""),
            options: Object.freeze({
              disableWarnings: fP
            })
          }), fP || function() {
            function PP() {
              const PP = document.createElement("p"),
                JP = PP.style;
              PP.innerText = "Running in emulator mode. Do not use with production credentials.", JP.position = "fixed", JP.width = "100%", JP.backgroundColor = "#ffffff", JP.border = ".1em solid #000000", JP.color = "#b50000", JP.bottom = "0px", JP.left = "0px", JP.margin = "0px", JP.zIndex = "10000", JP.textAlign = "center", PP.classList.add("firebase-emulator-warning"), document.body.appendChild(PP)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", PP) : PP())
          }()
        }

        function cJ(PP) {
          const JP = PP.indexOf(":");
          return JP < 0 ? "" : PP.substr(0, JP + 1)
        }

        function FJ(PP) {
          if (!PP) return null;
          const JP = Number(PP);
          return isNaN(JP) ? null : JP
        }
        class kJ {
          constructor(PP, JP) {
            this.providerId = PP, this.signInMethod = JP
          }
          toJSON() {
            return YP("not implemented")
          }
          _getIdTokenResponse(PP) {
            return YP("not implemented")
          }
          _linkToIdToken(PP, JP) {
            return YP("not implemented")
          }
          _getReauthenticationResolver(PP) {
            return YP("not implemented")
          }
        }
        async function qJ(PP, JP) {
          return kP(PP, "POST", "/v1/accounts:resetPassword", FP(PP, JP))
        }
        async function eJ(PP, JP) {
          return kP(PP, "POST", "/v1/accounts:update", JP)
        }
        async function dJ(PP, JP) {
          return eP(PP, "POST", "/v1/accounts:signInWithPassword", FP(PP, JP))
        }
        async function KJ(PP, JP) {
          return kP(PP, "POST", "/v1/accounts:sendOobCode", FP(PP, JP))
        }
        async function BJ(PP, JP) {
          return KJ(PP, JP)
        }
        async function QJ(PP, JP) {
          return KJ(PP, JP)
        }
        class CJ extends kJ {
          constructor(PP, JP, RP) {
            let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", RP), this._email = PP, this._password = JP, this._tenantId = AP
          }
          static _fromEmailAndPassword(PP, JP) {
            return new CJ(PP, JP, "password")
          }
          static _fromEmailAndCode(PP, JP) {
            return new CJ(PP, JP, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(PP) {
            const JP = "string" === typeof PP ? JSON.parse(PP) : PP;
            if ((null === JP || void 0 === JP ? void 0 : JP.email) && (null === JP || void 0 === JP ? void 0 : JP.password)) {
              if ("password" === JP.signInMethod) return this._fromEmailAndPassword(JP.email, JP.password);
              if ("emailLink" === JP.signInMethod) return this._fromEmailAndCode(JP.email, JP.password, JP.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(PP) {
            var JP;
            switch (this.signInMethod) {
              case "password":
                const RP = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (JP = PP._getRecaptchaConfig()) || void 0 === JP ? void 0 : JP.emailPasswordEnabled) {
                  const JP = await WJ(PP, RP, "signInWithPassword");
                  return dJ(PP, JP)
                }
                return dJ(PP, RP).catch((async JP => {
                  if ("auth/missing-recaptcha-token" === JP.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const JP = await WJ(PP, RP, "signInWithPassword");
                    return dJ(PP, JP)
                  }
                  return Promise.reject(JP)
                }));
              case "emailLink":
                return async function(PP, JP) {
                  return eP(PP, "POST", "/v1/accounts:signInWithEmailLink", FP(PP, JP))
                }(PP, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                ZP(PP, "internal-error")
            }
          }
          async _linkToIdToken(PP, JP) {
            switch (this.signInMethod) {
              case "password":
                return eJ(PP, {
                  idToken: JP,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(PP, JP) {
                  return eP(PP, "POST", "/v1/accounts:signInWithEmailLink", FP(PP, JP))
                }(PP, {
                  idToken: JP,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                ZP(PP, "internal-error")
            }
          }
          _getReauthenticationResolver(PP) {
            return this._getIdTokenResponse(PP)
          }
        }
        async function MJ(PP, JP) {
          return eP(PP, "POST", "/v1/accounts:signInWithIdp", FP(PP, JP))
        }
        class UJ extends kJ {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(PP) {
            const JP = new UJ(PP.providerId, PP.signInMethod);
            return PP.idToken || PP.accessToken ? (PP.idToken && (JP.idToken = PP.idToken), PP.accessToken && (JP.accessToken = PP.accessToken), PP.nonce && !PP.pendingToken && (JP.nonce = PP.nonce), PP.pendingToken && (JP.pendingToken = PP.pendingToken)) : PP.oauthToken && PP.oauthTokenSecret ? (JP.accessToken = PP.oauthToken, JP.secret = PP.oauthTokenSecret) : ZP("argument-error"), JP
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
          static fromJSON(PP) {
            const JP = "string" === typeof PP ? JSON.parse(PP) : PP,
              {
                providerId: RP,
                signInMethod: AP
              } = JP,
              fP = sP(JP, ["providerId", "signInMethod"]);
            if (!RP || !AP) return null;
            const SP = new UJ(RP, AP);
            return SP.idToken = fP.idToken || void 0, SP.accessToken = fP.accessToken || void 0, SP.secret = fP.secret, SP.nonce = fP.nonce, SP.pendingToken = fP.pendingToken || null, SP
          }
          _getIdTokenResponse(PP) {
            return MJ(PP, this.buildRequest())
          }
          _linkToIdToken(PP, JP) {
            const RP = this.buildRequest();
            return RP.idToken = JP, MJ(PP, RP)
          }
          _getReauthenticationResolver(PP) {
            const JP = this.buildRequest();
            return JP.autoCreate = !1, MJ(PP, JP)
          }
          buildRequest() {
            const PP = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) PP.pendingToken = this.pendingToken;
            else {
              const JP = {};
              this.idToken && (JP.id_token = this.idToken), this.accessToken && (JP.access_token = this.accessToken), this.secret && (JP.oauth_token_secret = this.secret), JP.providerId = this.providerId, this.nonce && !this.pendingToken && (JP.nonce = this.nonce), PP.postBody = (0, AP.cb)(JP)
            }
            return PP
          }
        }
        const tJ = {
          USER_NOT_FOUND: "user-not-found"
        };
        class bJ extends kJ {
          constructor(PP) {
            super("phone", "phone"), this.params = PP
          }
          static _fromVerification(PP, JP) {
            return new bJ({
              verificationId: PP,
              verificationCode: JP
            })
          }
          static _fromTokenResponse(PP, JP) {
            return new bJ({
              phoneNumber: PP,
              temporaryProof: JP
            })
          }
          _getIdTokenResponse(PP) {
            return async function(PP, JP) {
              return eP(PP, "POST", "/v1/accounts:signInWithPhoneNumber", FP(PP, JP))
            }(PP, this._makeVerificationRequest())
          }
          _linkToIdToken(PP, JP) {
            return async function(PP, JP) {
              const RP = await eP(PP, "POST", "/v1/accounts:signInWithPhoneNumber", FP(PP, JP));
              if (RP.temporaryProof) throw BP(PP, "account-exists-with-different-credential", RP);
              return RP
            }(PP, Object.assign({
              idToken: JP
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(PP) {
            return async function(PP, JP) {
              return eP(PP, "POST", "/v1/accounts:signInWithPhoneNumber", FP(PP, Object.assign(Object.assign({}, JP), {
                operation: "REAUTH"
              })), tJ)
            }(PP, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: PP,
              phoneNumber: JP,
              verificationId: RP,
              verificationCode: AP
            } = this.params;
            return PP && JP ? {
              temporaryProof: PP,
              phoneNumber: JP
            } : {
              sessionInfo: RP,
              code: AP
            }
          }
          toJSON() {
            const PP = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (PP.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (PP.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (PP.verificationCode = this.params.verificationCode), this.params.verificationId && (PP.verificationId = this.params.verificationId), PP
          }
          static fromJSON(PP) {
            "string" === typeof PP && (PP = JSON.parse(PP));
            const {
              verificationId: JP,
              verificationCode: RP,
              phoneNumber: AP,
              temporaryProof: fP
            } = PP;
            return RP || JP || AP || fP ? new bJ({
              verificationId: JP,
              verificationCode: RP,
              phoneNumber: AP,
              temporaryProof: fP
            }) : null
          }
        }
        class VJ {
          constructor(PP) {
            var JP, RP, fP, sP, SP, GP;
            const lP = (0, AP.bb)((0, AP.z)(PP)),
              wP = null !== (JP = lP.apiKey) && void 0 !== JP ? JP : null,
              IP = null !== (RP = lP.oobCode) && void 0 !== RP ? RP : null,
              gP = function(PP) {
                switch (PP) {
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
              }(null !== (fP = lP.mode) && void 0 !== fP ? fP : null);
            aP(wP && IP && gP, "argument-error"), this.apiKey = wP, this.operation = gP, this.code = IP, this.continueUrl = null !== (sP = lP.continueUrl) && void 0 !== sP ? sP : null, this.languageCode = null !== (SP = lP.languageCode) && void 0 !== SP ? SP : null, this.tenantId = null !== (GP = lP.tenantId) && void 0 !== GP ? GP : null
          }
          static parseLink(PP) {
            const JP = function(PP) {
              const JP = (0, AP.bb)((0, AP.z)(PP)).link,
                RP = JP ? (0, AP.bb)((0, AP.z)(JP)).deep_link_id : null,
                fP = (0, AP.bb)((0, AP.z)(PP)).deep_link_id;
              return (fP ? (0, AP.bb)((0, AP.z)(fP)).link : null) || fP || RP || JP || PP
            }(PP);
            try {
              return new VJ(JP)
            } catch (RP) {
              return null
            }
          }
        }

        function EJ(PP) {
          return VJ.parseLink(PP)
        }
        class uJ {
          constructor() {
            this.providerId = uJ.PROVIDER_ID
          }
          static credential(PP, JP) {
            return CJ._fromEmailAndPassword(PP, JP)
          }
          static credentialWithLink(PP, JP) {
            const RP = VJ.parseLink(JP);
            return aP(RP, "argument-error"), CJ._fromEmailAndCode(PP, RP.code, RP.tenantId)
          }
        }
        uJ.PROVIDER_ID = "password", uJ.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", uJ.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class PR {
          constructor(PP) {
            this.providerId = PP, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(PP) {
            this.defaultLanguageCode = PP
          }
          setCustomParameters(PP) {
            return this.customParameters = PP, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class JR extends PR {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(PP) {
            return this.scopes.includes(PP) || this.scopes.push(PP), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class RR extends JR {
          static credentialFromJSON(PP) {
            const JP = "string" === typeof PP ? JSON.parse(PP) : PP;
            return aP("providerId" in JP && "signInMethod" in JP, "argument-error"), UJ._fromParams(JP)
          }
          credential(PP) {
            return this._credential(Object.assign(Object.assign({}, PP), {
              nonce: PP.rawNonce
            }))
          }
          _credential(PP) {
            return aP(PP.idToken || PP.accessToken, "argument-error"), UJ._fromParams(Object.assign(Object.assign({}, PP), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(PP) {
            return RR.oauthCredentialFromTaggedObject(PP)
          }
          static credentialFromError(PP) {
            return RR.oauthCredentialFromTaggedObject(PP.customData || {})
          }
          static oauthCredentialFromTaggedObject(PP) {
            let {
              _tokenResponse: JP
            } = PP;
            if (!JP) return null;
            const {
              oauthIdToken: RP,
              oauthAccessToken: AP,
              oauthTokenSecret: fP,
              pendingToken: sP,
              nonce: SP,
              providerId: GP
            } = JP;
            if (!AP && !fP && !RP && !sP) return null;
            if (!GP) return null;
            try {
              return new RR(GP)._credential({
                idToken: RP,
                accessToken: AP,
                nonce: SP,
                pendingToken: sP
              })
            } catch (lP) {
              return null
            }
          }
        }
        class AR extends JR {
          constructor() {
            super("facebook.com")
          }
          static credential(PP) {
            return UJ._fromParams({
              providerId: AR.PROVIDER_ID,
              signInMethod: AR.FACEBOOK_SIGN_IN_METHOD,
              accessToken: PP
            })
          }
          static credentialFromResult(PP) {
            return AR.credentialFromTaggedObject(PP)
          }
          static credentialFromError(PP) {
            return AR.credentialFromTaggedObject(PP.customData || {})
          }
          static credentialFromTaggedObject(PP) {
            let {
              _tokenResponse: JP
            } = PP;
            if (!JP || !("oauthAccessToken" in JP)) return null;
            if (!JP.oauthAccessToken) return null;
            try {
              return AR.credential(JP.oauthAccessToken)
            } catch (RP) {
              return null
            }
          }
        }
        AR.FACEBOOK_SIGN_IN_METHOD = "facebook.com", AR.PROVIDER_ID = "facebook.com";
        class fR extends JR {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(PP, JP) {
            return UJ._fromParams({
              providerId: fR.PROVIDER_ID,
              signInMethod: fR.GOOGLE_SIGN_IN_METHOD,
              idToken: PP,
              accessToken: JP
            })
          }
          static credentialFromResult(PP) {
            return fR.credentialFromTaggedObject(PP)
          }
          static credentialFromError(PP) {
            return fR.credentialFromTaggedObject(PP.customData || {})
          }
          static credentialFromTaggedObject(PP) {
            let {
              _tokenResponse: JP
            } = PP;
            if (!JP) return null;
            const {
              oauthIdToken: RP,
              oauthAccessToken: AP
            } = JP;
            if (!RP && !AP) return null;
            try {
              return fR.credential(RP, AP)
            } catch (fP) {
              return null
            }
          }
        }
        fR.GOOGLE_SIGN_IN_METHOD = "google.com", fR.PROVIDER_ID = "google.com";
        class sR extends JR {
          constructor() {
            super("github.com")
          }
          static credential(PP) {
            return UJ._fromParams({
              providerId: sR.PROVIDER_ID,
              signInMethod: sR.GITHUB_SIGN_IN_METHOD,
              accessToken: PP
            })
          }
          static credentialFromResult(PP) {
            return sR.credentialFromTaggedObject(PP)
          }
          static credentialFromError(PP) {
            return sR.credentialFromTaggedObject(PP.customData || {})
          }
          static credentialFromTaggedObject(PP) {
            let {
              _tokenResponse: JP
            } = PP;
            if (!JP || !("oauthAccessToken" in JP)) return null;
            if (!JP.oauthAccessToken) return null;
            try {
              return sR.credential(JP.oauthAccessToken)
            } catch (RP) {
              return null
            }
          }
        }
        sR.GITHUB_SIGN_IN_METHOD = "github.com", sR.PROVIDER_ID = "github.com";
        class SR extends kJ {
          constructor(PP, JP) {
            super(PP, PP), this.pendingToken = JP
          }
          _getIdTokenResponse(PP) {
            return MJ(PP, this.buildRequest())
          }
          _linkToIdToken(PP, JP) {
            const RP = this.buildRequest();
            return RP.idToken = JP, MJ(PP, RP)
          }
          _getReauthenticationResolver(PP) {
            const JP = this.buildRequest();
            return JP.autoCreate = !1, MJ(PP, JP)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(PP) {
            const JP = "string" === typeof PP ? JSON.parse(PP) : PP,
              {
                providerId: RP,
                signInMethod: AP,
                pendingToken: fP
              } = JP;
            return RP && AP && fP && RP === AP ? new SR(RP, fP) : null
          }
          static _create(PP, JP) {
            return new SR(PP, JP)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class GR extends PR {
          constructor(PP) {
            aP(PP.startsWith("saml."), "argument-error"), super(PP)
          }
          static credentialFromResult(PP) {
            return GR.samlCredentialFromTaggedObject(PP)
          }
          static credentialFromError(PP) {
            return GR.samlCredentialFromTaggedObject(PP.customData || {})
          }
          static credentialFromJSON(PP) {
            const JP = SR.fromJSON(PP);
            return aP(JP, "argument-error"), JP
          }
          static samlCredentialFromTaggedObject(PP) {
            let {
              _tokenResponse: JP
            } = PP;
            if (!JP) return null;
            const {
              pendingToken: RP,
              providerId: AP
            } = JP;
            if (!RP || !AP) return null;
            try {
              return SR._create(AP, RP)
            } catch (fP) {
              return null
            }
          }
        }
        class lR extends JR {
          constructor() {
            super("twitter.com")
          }
          static credential(PP, JP) {
            return UJ._fromParams({
              providerId: lR.PROVIDER_ID,
              signInMethod: lR.TWITTER_SIGN_IN_METHOD,
              oauthToken: PP,
              oauthTokenSecret: JP
            })
          }
          static credentialFromResult(PP) {
            return lR.credentialFromTaggedObject(PP)
          }
          static credentialFromError(PP) {
            return lR.credentialFromTaggedObject(PP.customData || {})
          }
          static credentialFromTaggedObject(PP) {
            let {
              _tokenResponse: JP
            } = PP;
            if (!JP) return null;
            const {
              oauthAccessToken: RP,
              oauthTokenSecret: AP
            } = JP;
            if (!RP || !AP) return null;
            try {
              return lR.credential(RP, AP)
            } catch (fP) {
              return null
            }
          }
        }
        async function wR(PP, JP) {
          return eP(PP, "POST", "/v1/accounts:signUp", FP(PP, JP))
        }
        lR.TWITTER_SIGN_IN_METHOD = "twitter.com", lR.PROVIDER_ID = "twitter.com";
        class IR {
          constructor(PP) {
            this.user = PP.user, this.providerId = PP.providerId, this._tokenResponse = PP._tokenResponse, this.operationType = PP.operationType
          }
          static async _fromIdTokenResponse(PP, JP, RP) {
            let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const fP = await AJ._fromIdTokenResponse(PP, RP, AP),
              sP = gR(RP);
            return new IR({
              user: fP,
              providerId: sP,
              _tokenResponse: RP,
              operationType: JP
            })
          }
          static async _forOperation(PP, JP, RP) {
            await PP._updateTokensIfNecessary(RP, !0);
            const AP = gR(RP);
            return new IR({
              user: PP,
              providerId: AP,
              _tokenResponse: RP,
              operationType: JP
            })
          }
        }

        function gR(PP) {
          return PP.providerId ? PP.providerId : "phoneNumber" in PP ? "phone" : null
        }
        async function jR(PP) {
          var JP;
          const RP = rJ(PP);
          if (await RP._initializationPromise, null === (JP = RP.currentUser) || void 0 === JP ? void 0 : JP.isAnonymous) return new IR({
            user: RP.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const AP = await wR(RP, {
              returnSecureToken: !0
            }),
            fP = await IR._fromIdTokenResponse(RP, "signIn", AP, !0);
          return await RP._updateCurrentUser(fP.user), fP
        }
        class vR extends AP.j {
          constructor(PP, JP, RP, AP) {
            var fP;
            super(JP.code, JP.message), this.operationType = RP, this.user = AP, Object.setPrototypeOf(this, vR.prototype), this.customData = {
              appName: PP.name,
              tenantId: null !== (fP = PP.tenantId) && void 0 !== fP ? fP : void 0,
              _serverResponse: JP.customData._serverResponse,
              operationType: RP
            }
          }
          static _fromErrorAndOperation(PP, JP, RP, AP) {
            return new vR(PP, JP, RP, AP)
          }
        }

        function yR(PP, JP, RP, AP) {
          return ("reauthenticate" === JP ? RP._getReauthenticationResolver(PP) : RP._getIdTokenResponse(PP)).catch((RP => {
            if ("auth/multi-factor-auth-required" === RP.code) throw vR._fromErrorAndOperation(PP, RP, JP, AP);
            throw RP
          }))
        }

        function zR(PP) {
          return new Set(PP.map((PP => {
            let {
              providerId: JP
            } = PP;
            return JP
          })).filter((PP => !!PP)))
        }
        async function pR(PP, JP) {
          const RP = (0, AP.L)(PP);
          await LR(!0, RP, JP);
          const {
            providerUserInfo: fP
          } = await async function(PP, JP) {
            return kP(PP, "POST", "/v1/accounts:update", JP)
          }(RP.auth, {
            idToken: await RP.getIdToken(),
            deleteProvider: [JP]
          }), sP = zR(fP || []);
          return RP.providerData = RP.providerData.filter((PP => sP.has(PP.providerId))), sP.has("phone") || (RP.phoneNumber = null), await RP.auth._persistUserIfCurrent(RP), RP
        }
        async function xR(PP, JP) {
          let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const AP = await bP(PP, JP._linkToIdToken(PP.auth, await PP.getIdToken()), RP);
          return IR._forOperation(PP, "link", AP)
        }
        async function LR(PP, JP, RP) {
          await uP(JP);
          const AP = !1 === PP ? "provider-already-linked" : "no-such-provider";
          aP(zR(JP.providerData).has(RP) === PP, JP.auth, AP)
        }
        async function HR(PP, JP) {
          let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: AP
          } = PP, fP = "reauthenticate";
          try {
            const sP = await bP(PP, yR(AP, fP, JP, PP), RP);
            aP(sP.idToken, AP, "internal-error");
            const SP = tP(sP.idToken);
            aP(SP, AP, "internal-error");
            const {
              sub: GP
            } = SP;
            return aP(PP.uid === GP, AP, "user-mismatch"), IR._forOperation(PP, fP, sP)
          } catch (sP) {
            throw "auth/user-not-found" === (null === sP || void 0 === sP ? void 0 : sP.code) && ZP(AP, "user-mismatch"), sP
          }
        }
        async function ZR(PP, JP) {
          let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const AP = "signIn",
            fP = await yR(PP, AP, JP),
            sP = await IR._fromIdTokenResponse(PP, AP, fP);
          return RP || await PP._updateCurrentUser(sP.user), sP
        }
        async function nR(PP, JP) {
          return ZR(rJ(PP), JP)
        }
        async function DR(PP, JP) {
          const RP = (0, AP.L)(PP);
          return await LR(!1, RP, JP.providerId), xR(RP, JP)
        }
        async function TR(PP, JP) {
          return HR((0, AP.L)(PP), JP)
        }
        async function hR(PP, JP) {
          const RP = rJ(PP),
            AP = await async function(PP, JP) {
              return eP(PP, "POST", "/v1/accounts:signInWithCustomToken", FP(PP, JP))
            }(RP, {
              token: JP,
              returnSecureToken: !0
            }), fP = await IR._fromIdTokenResponse(RP, "signIn", AP);
          return await RP._updateCurrentUser(fP.user), fP
        }
        class aR {
          constructor(PP, JP) {
            this.factorId = PP, this.uid = JP.mfaEnrollmentId, this.enrollmentTime = new Date(JP.enrolledAt).toUTCString(), this.displayName = JP.displayName
          }
          static _fromServerResponse(PP, JP) {
            return "phoneInfo" in JP ? YR._fromServerResponse(PP, JP) : "totpInfo" in JP ? iR._fromServerResponse(PP, JP) : ZP(PP, "internal-error")
          }
        }
        class YR extends aR {
          constructor(PP) {
            super("phone", PP), this.phoneNumber = PP.phoneInfo
          }
          static _fromServerResponse(PP, JP) {
            return new YR(JP)
          }
        }
        class iR extends aR {
          constructor(PP) {
            super("totp", PP)
          }
          static _fromServerResponse(PP, JP) {
            return new iR(JP)
          }
        }

        function WR(PP, JP, RP) {
          var AP;
          aP((null === (AP = RP.url) || void 0 === AP ? void 0 : AP.length) > 0, PP, "invalid-continue-uri"), aP("undefined" === typeof RP.dynamicLinkDomain || RP.dynamicLinkDomain.length > 0, PP, "invalid-dynamic-link-domain"), JP.continueUrl = RP.url, JP.dynamicLinkDomain = RP.dynamicLinkDomain, JP.canHandleCodeInApp = RP.handleCodeInApp, RP.iOS && (aP(RP.iOS.bundleId.length > 0, PP, "missing-ios-bundle-id"), JP.iOSBundleId = RP.iOS.bundleId), RP.android && (aP(RP.android.packageName.length > 0, PP, "missing-android-pkg-name"), JP.androidInstallApp = RP.android.installApp, JP.androidMinimumVersionCode = RP.android.minimumVersion, JP.androidPackageName = RP.android.packageName)
        }
        async function mR(PP, JP, RP) {
          var AP;
          const fP = rJ(PP),
            sP = {
              requestType: "PASSWORD_RESET",
              email: JP,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (AP = fP._getRecaptchaConfig()) || void 0 === AP ? void 0 : AP.emailPasswordEnabled) {
            const PP = await WJ(fP, sP, "getOobCode", !0);
            RP && WR(fP, PP, RP), await BJ(fP, PP)
          } else RP && WR(fP, sP, RP), await BJ(fP, sP).catch((async PP => {
            if ("auth/missing-recaptcha-token" !== PP.code) return Promise.reject(PP);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const PP = await WJ(fP, sP, "getOobCode", !0);
              RP && WR(fP, PP, RP), await BJ(fP, PP)
            }
          }))
        }
        async function OR(PP, JP, RP) {
          await qJ((0, AP.L)(PP), {
            oobCode: JP,
            newPassword: RP
          })
        }
        async function rR(PP, JP) {
          await async function(PP, JP) {
            return kP(PP, "POST", "/v1/accounts:update", FP(PP, JP))
          }((0, AP.L)(PP), {
            oobCode: JP
          })
        }
        async function XR(PP, JP) {
          const RP = (0, AP.L)(PP),
            fP = await qJ(RP, {
              oobCode: JP
            }),
            sP = fP.requestType;
          switch (aP(sP, RP, "internal-error"), sP) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              aP(fP.newEmail, RP, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              aP(fP.mfaInfo, RP, "internal-error");
            default:
              aP(fP.email, RP, "internal-error")
          }
          let SP = null;
          return fP.mfaInfo && (SP = aR._fromServerResponse(rJ(RP), fP.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === fP.requestType ? fP.newEmail : fP.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === fP.requestType ? fP.email : fP.newEmail) || null,
              multiFactorInfo: SP
            },
            operation: sP
          }
        }
        async function oR(PP, JP) {
          const {
            data: RP
          } = await XR((0, AP.L)(PP), JP);
          return RP.email
        }
        async function NR(PP, JP, RP) {
          var AP;
          const fP = rJ(PP),
            sP = {
              returnSecureToken: !0,
              email: JP,
              password: RP,
              clientType: "CLIENT_TYPE_WEB"
            };
          let SP;
          if (null === (AP = fP._getRecaptchaConfig()) || void 0 === AP ? void 0 : AP.emailPasswordEnabled) {
            const PP = await WJ(fP, sP, "signUpPassword");
            SP = wR(fP, PP)
          } else SP = wR(fP, sP).catch((async PP => {
            if ("auth/missing-recaptcha-token" === PP.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const PP = await WJ(fP, sP, "signUpPassword");
              return wR(fP, PP)
            }
            return Promise.reject(PP)
          }));
          const GP = await SP.catch((PP => Promise.reject(PP))),
            lP = await IR._fromIdTokenResponse(fP, "signIn", GP);
          return await fP._updateCurrentUser(lP.user), lP
        }

        function cR(PP, JP, RP) {
          return nR((0, AP.L)(PP), uJ.credential(JP, RP))
        }
        async function FR(PP, JP, RP) {
          var AP;
          const fP = rJ(PP),
            sP = {
              requestType: "EMAIL_SIGNIN",
              email: JP,
              clientType: "CLIENT_TYPE_WEB"
            };

          function SP(PP, JP) {
            aP(JP.handleCodeInApp, fP, "argument-error"), JP && WR(fP, PP, JP)
          }
          if (null === (AP = fP._getRecaptchaConfig()) || void 0 === AP ? void 0 : AP.emailPasswordEnabled) {
            const PP = await WJ(fP, sP, "getOobCode", !0);
            SP(PP, RP), await QJ(fP, PP)
          } else SP(sP, RP), await QJ(fP, sP).catch((async PP => {
            if ("auth/missing-recaptcha-token" !== PP.code) return Promise.reject(PP);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const PP = await WJ(fP, sP, "getOobCode", !0);
              SP(PP, RP), await QJ(fP, PP)
            }
          }))
        }

        function kR(PP, JP) {
          const RP = VJ.parseLink(JP);
          return "EMAIL_SIGNIN" === (null === RP || void 0 === RP ? void 0 : RP.operation)
        }
        async function qR(PP, JP, RP) {
          const fP = (0, AP.L)(PP),
            sP = uJ.credentialWithLink(JP, RP || WP());
          return aP(sP._tenantId === (fP.tenantId || null), fP, "tenant-id-mismatch"), nR(fP, sP)
        }
        async function eR(PP, JP) {
          const RP = {
              identifier: JP,
              continueUri: mP() ? WP() : "http://localhost"
            },
            {
              signinMethods: fP
            } = await async function(PP, JP) {
              return kP(PP, "POST", "/v1/accounts:createAuthUri", FP(PP, JP))
            }((0, AP.L)(PP), RP);
          return fP || []
        }
        async function dR(PP, JP) {
          const RP = (0, AP.L)(PP),
            fP = {
              requestType: "VERIFY_EMAIL",
              idToken: await PP.getIdToken()
            };
          JP && WR(RP.auth, fP, JP);
          const {
            email: sP
          } = await async function(PP, JP) {
            return KJ(PP, JP)
          }(RP.auth, fP);
          sP !== PP.email && await PP.reload()
        }
        async function KR(PP, JP, RP) {
          const fP = (0, AP.L)(PP),
            sP = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await PP.getIdToken(),
              newEmail: JP
            };
          RP && WR(fP.auth, sP, RP);
          const {
            email: SP
          } = await async function(PP, JP) {
            return KJ(PP, JP)
          }(fP.auth, sP);
          SP !== PP.email && await PP.reload()
        }
        async function BR(PP, JP) {
          let {
            displayName: RP,
            photoURL: fP
          } = JP;
          if (void 0 === RP && void 0 === fP) return;
          const sP = (0, AP.L)(PP),
            SP = {
              idToken: await sP.getIdToken(),
              displayName: RP,
              photoUrl: fP,
              returnSecureToken: !0
            },
            GP = await bP(sP, async function(PP, JP) {
              return kP(PP, "POST", "/v1/accounts:update", JP)
            }(sP.auth, SP));
          sP.displayName = GP.displayName || null, sP.photoURL = GP.photoUrl || null;
          const lP = sP.providerData.find((PP => {
            let {
              providerId: JP
            } = PP;
            return "password" === JP
          }));
          lP && (lP.displayName = sP.displayName, lP.photoURL = sP.photoURL), await sP._updateTokensIfNecessary(GP)
        }

        function QR(PP, JP) {
          return MR((0, AP.L)(PP), JP, null)
        }

        function CR(PP, JP) {
          return MR((0, AP.L)(PP), null, JP)
        }
        async function MR(PP, JP, RP) {
          const {
            auth: AP
          } = PP, fP = {
            idToken: await PP.getIdToken(),
            returnSecureToken: !0
          };
          JP && (fP.email = JP), RP && (fP.password = RP);
          const sP = await bP(PP, eJ(AP, fP));
          await PP._updateTokensIfNecessary(sP, !0)
        }
        class UR {
          constructor(PP, JP) {
            let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = PP, this.providerId = JP, this.profile = RP
          }
        }
        class tR extends UR {
          constructor(PP, JP, RP, AP) {
            super(PP, JP, RP), this.username = AP
          }
        }
        class bR extends UR {
          constructor(PP, JP) {
            super(PP, "facebook.com", JP)
          }
        }
        class VR extends tR {
          constructor(PP, JP) {
            super(PP, "github.com", JP, "string" === typeof(null === JP || void 0 === JP ? void 0 : JP.login) ? null === JP || void 0 === JP ? void 0 : JP.login : null)
          }
        }
        class ER extends UR {
          constructor(PP, JP) {
            super(PP, "google.com", JP)
          }
        }
        class uR extends tR {
          constructor(PP, JP, RP) {
            super(PP, "twitter.com", JP, RP)
          }
        }

        function PA(PP) {
          const {
            user: JP,
            _tokenResponse: RP
          } = PP;
          return JP.isAnonymous && !RP ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(PP) {
            var JP, RP;
            if (!PP) return null;
            const {
              providerId: AP
            } = PP, fP = PP.rawUserInfo ? JSON.parse(PP.rawUserInfo) : {}, sP = PP.isNewUser || "identitytoolkit#SignupNewUserResponse" === PP.kind;
            if (!AP && (null === PP || void 0 === PP ? void 0 : PP.idToken)) {
              const AP = null === (RP = null === (JP = tP(PP.idToken)) || void 0 === JP ? void 0 : JP.firebase) || void 0 === RP ? void 0 : RP.sign_in_provider;
              if (AP) return new UR(sP, "anonymous" !== AP && "custom" !== AP ? AP : null)
            }
            if (!AP) return null;
            switch (AP) {
              case "facebook.com":
                return new bR(sP, fP);
              case "github.com":
                return new VR(sP, fP);
              case "google.com":
                return new ER(sP, fP);
              case "twitter.com":
                return new uR(sP, fP, PP.screenName || null);
              case "custom":
              case "anonymous":
                return new UR(sP, null);
              default:
                return new UR(sP, AP, fP)
            }
          }(RP)
        }

        function JA(PP, JP) {
          return (0, AP.L)(PP).setPersistence(JP)
        }

        function RA(PP) {
          return rJ(PP).initializeRecaptchaConfig()
        }

        function AA(PP, JP, RP, fP) {
          return (0, AP.L)(PP).onIdTokenChanged(JP, RP, fP)
        }

        function fA(PP, JP, RP) {
          return (0, AP.L)(PP).beforeAuthStateChanged(JP, RP)
        }

        function sA(PP, JP, RP, fP) {
          return (0, AP.L)(PP).onAuthStateChanged(JP, RP, fP)
        }

        function SA(PP) {
          (0, AP.L)(PP).useDeviceLanguage()
        }

        function GA(PP, JP) {
          return (0, AP.L)(PP).updateCurrentUser(JP)
        }

        function lA(PP) {
          return (0, AP.L)(PP).signOut()
        }
        async function wA(PP) {
          return (0, AP.L)(PP).delete()
        }
        class IA {
          constructor(PP, JP, RP) {
            this.type = PP, this.credential = JP, this.auth = RP
          }
          static _fromIdtoken(PP, JP) {
            return new IA("enroll", PP, JP)
          }
          static _fromMfaPendingCredential(PP) {
            return new IA("signin", PP)
          }
          toJSON() {
            const PP = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [PP]: this.credential
              }
            }
          }
          static fromJSON(PP) {
            var JP, RP;
            if (null === PP || void 0 === PP ? void 0 : PP.multiFactorSession) {
              if (null === (JP = PP.multiFactorSession) || void 0 === JP ? void 0 : JP.pendingCredential) return IA._fromMfaPendingCredential(PP.multiFactorSession.pendingCredential);
              if (null === (RP = PP.multiFactorSession) || void 0 === RP ? void 0 : RP.idToken) return IA._fromIdtoken(PP.multiFactorSession.idToken)
            }
            return null
          }
        }
        class gA {
          constructor(PP, JP, RP) {
            this.session = PP, this.hints = JP, this.signInResolver = RP
          }
          static _fromError(PP, JP) {
            const RP = rJ(PP),
              AP = JP.customData._serverResponse,
              fP = (AP.mfaInfo || []).map((PP => aR._fromServerResponse(RP, PP)));
            aP(AP.mfaPendingCredential, RP, "internal-error");
            const sP = IA._fromMfaPendingCredential(AP.mfaPendingCredential);
            return new gA(sP, fP, (async PP => {
              const fP = await PP._process(RP, sP);
              delete AP.mfaInfo, delete AP.mfaPendingCredential;
              const SP = Object.assign(Object.assign({}, AP), {
                idToken: fP.idToken,
                refreshToken: fP.refreshToken
              });
              switch (JP.operationType) {
                case "signIn":
                  const PP = await IR._fromIdTokenResponse(RP, JP.operationType, SP);
                  return await RP._updateCurrentUser(PP.user), PP;
                case "reauthenticate":
                  return aP(JP.user, RP, "internal-error"), IR._forOperation(JP.user, JP.operationType, SP);
                default:
                  ZP(RP, "internal-error")
              }
            }))
          }
          async resolveSignIn(PP) {
            const JP = PP;
            return this.signInResolver(JP)
          }
        }

        function jA(PP, JP) {
          var RP;
          const fP = (0, AP.L)(PP),
            sP = JP;
          return aP(JP.customData.operationType, fP, "argument-error"), aP(null === (RP = sP.customData._serverResponse) || void 0 === RP ? void 0 : RP.mfaPendingCredential, fP, "argument-error"), gA._fromError(fP, sP)
        }
        class vA {
          constructor(PP) {
            this.user = PP, this.enrolledFactors = [], PP._onReload((JP => {
              JP.mfaInfo && (this.enrolledFactors = JP.mfaInfo.map((JP => aR._fromServerResponse(PP.auth, JP))))
            }))
          }
          static _fromUser(PP) {
            return new vA(PP)
          }
          async getSession() {
            return IA._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(PP, JP) {
            const RP = PP,
              AP = await this.getSession(),
              fP = await bP(this.user, RP._process(this.user.auth, AP, JP));
            return await this.user._updateTokensIfNecessary(fP), this.user.reload()
          }
          async unenroll(PP) {
            const JP = "string" === typeof PP ? PP : PP.uid,
              RP = await this.user.getIdToken();
            try {
              const PP = await bP(this.user, (AP = this.user.auth, fP = {
                idToken: RP,
                mfaEnrollmentId: JP
              }, kP(AP, "POST", "/v2/accounts/mfaEnrollment:withdraw", FP(AP, fP))));
              this.enrolledFactors = this.enrolledFactors.filter((PP => {
                let {
                  uid: RP
                } = PP;
                return RP !== JP
              })), await this.user._updateTokensIfNecessary(PP), await this.user.reload()
            } catch (sP) {
              throw sP
            }
            var AP, fP
          }
        }
        const yA = new WeakMap;

        function zA(PP) {
          const JP = (0, AP.L)(PP);
          return yA.has(JP) || yA.set(JP, vA._fromUser(JP)), yA.get(JP)
        }
        const pA = "__sak";
        class xA {
          constructor(PP, JP) {
            this.storageRetriever = PP, this.type = JP
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(pA, "1"), this.storage.removeItem(pA), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (PP) {
              return Promise.resolve(!1)
            }
          }
          _set(PP, JP) {
            return this.storage.setItem(PP, JSON.stringify(JP)), Promise.resolve()
          }
          _get(PP) {
            const JP = this.storage.getItem(PP);
            return Promise.resolve(JP ? JSON.parse(JP) : null)
          }
          _remove(PP) {
            return this.storage.removeItem(PP), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class LA extends xA {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (PP, JP) => this.onStorageEvent(PP, JP), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const PP = (0, AP.M)();
              return jJ(PP) || LJ(PP)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (PP) {
                return !1
              }
            }(), this.fallbackToPolling = HJ(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(PP) {
            for (const JP of Object.keys(this.listeners)) {
              const RP = this.storage.getItem(JP),
                AP = this.localCache[JP];
              RP !== AP && PP(JP, AP, RP)
            }
          }
          onStorageEvent(PP) {
            let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!PP.key) return void this.forAllChangedKeys(((PP, JP, RP) => {
              this.notifyListeners(PP, RP)
            }));
            const RP = PP.key;
            if (JP ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const AP = this.storage.getItem(RP);
              if (PP.newValue !== AP) null !== PP.newValue ? this.storage.setItem(RP, PP.newValue) : this.storage.removeItem(RP);
              else if (this.localCache[RP] === PP.newValue && !JP) return
            }
            const fP = () => {
                const PP = this.storage.getItem(RP);
                (JP || this.localCache[RP] !== PP) && this.notifyListeners(RP, PP)
              },
              sP = this.storage.getItem(RP);
            (0, AP.T)() && 10 === document.documentMode && sP !== PP.newValue && PP.newValue !== PP.oldValue ? setTimeout(fP, 10) : fP()
          }
          notifyListeners(PP, JP) {
            this.localCache[PP] = JP;
            const RP = this.listeners[PP];
            if (RP)
              for (const AP of Array.from(RP)) AP(JP ? JSON.parse(JP) : JP)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((PP, JP, RP) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: PP,
                  oldValue: JP,
                  newValue: RP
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
          _addListener(PP, JP) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[PP] || (this.listeners[PP] = new Set, this.localCache[PP] = this.storage.getItem(PP)), this.listeners[PP].add(JP)
          }
          _removeListener(PP, JP) {
            this.listeners[PP] && (this.listeners[PP].delete(JP), 0 === this.listeners[PP].size && delete this.listeners[PP]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(PP, JP) {
            await super._set(PP, JP), this.localCache[PP] = JSON.stringify(JP)
          }
          async _get(PP) {
            const JP = await super._get(PP);
            return this.localCache[PP] = JSON.stringify(JP), JP
          }
          async _remove(PP) {
            await super._remove(PP), delete this.localCache[PP]
          }
        }
        LA.type = "LOCAL";
        const HA = LA;
        class ZA extends xA {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(PP, JP) {}
          _removeListener(PP, JP) {}
        }
        ZA.type = "SESSION";
        const nA = ZA;
        class DA {
          constructor(PP) {
            this.eventTarget = PP, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(PP) {
            const JP = this.receivers.find((JP => JP.isListeningto(PP)));
            if (JP) return JP;
            const RP = new DA(PP);
            return this.receivers.push(RP), RP
          }
          isListeningto(PP) {
            return this.eventTarget === PP
          }
          async handleEvent(PP) {
            const JP = PP,
              {
                eventId: RP,
                eventType: AP,
                data: fP
              } = JP.data,
              sP = this.handlersMap[AP];
            if (!(null === sP || void 0 === sP ? void 0 : sP.size)) return;
            JP.ports[0].postMessage({
              status: "ack",
              eventId: RP,
              eventType: AP
            });
            const SP = Array.from(sP).map((async PP => PP(JP.origin, fP))),
              GP = await
            function(PP) {
              return Promise.all(PP.map((async PP => {
                try {
                  return {
                    fulfilled: !0,
                    value: await PP
                  }
                } catch (JP) {
                  return {
                    fulfilled: !1,
                    reason: JP
                  }
                }
              })))
            }(SP);
            JP.ports[0].postMessage({
              status: "done",
              eventId: RP,
              eventType: AP,
              response: GP
            })
          }
          _subscribe(PP, JP) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[PP] || (this.handlersMap[PP] = new Set), this.handlersMap[PP].add(JP)
          }
          _unsubscribe(PP, JP) {
            this.handlersMap[PP] && JP && this.handlersMap[PP].delete(JP), JP && 0 !== this.handlersMap[PP].size || delete this.handlersMap[PP], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function TA() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            RP = "";
          for (let AP = 0; AP < JP; AP++) RP += Math.floor(10 * Math.random());
          return PP + RP
        }
        DA.receivers = [];
        class hA {
          constructor(PP) {
            this.target = PP, this.handlers = new Set
          }
          removeMessageHandler(PP) {
            PP.messageChannel && (PP.messageChannel.port1.removeEventListener("message", PP.Up), PP.messageChannel.port1.close()), this.handlers.delete(PP)
          }
          async _send(PP, JP) {
            let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const AP = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!AP) throw new Error("connection_unavailable");
            let fP, sP;
            return new Promise(((SP, GP) => {
              const lP = TA("", 20);
              AP.port1.start();
              const wP = setTimeout((() => {
                GP(new Error("unsupported_event"))
              }), RP);
              sP = {
                messageChannel: AP,
                Up(PP) {
                  const JP = PP;
                  if (JP.data.eventId === lP) switch (JP.data.status) {
                    case "ack":
                      clearTimeout(wP), fP = setTimeout((() => {
                        GP(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(fP), SP(JP.data.response);
                      break;
                    default:
                      clearTimeout(wP), clearTimeout(fP), GP(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(sP), AP.port1.addEventListener("message", sP.Up), this.target.postMessage({
                eventType: PP,
                eventId: lP,
                data: JP
              }, [AP.port2])
            })).finally((() => {
              sP && this.removeMessageHandler(sP)
            }))
          }
        }

        function aA() {
          return window
        }

        function YA() {
          return "undefined" !== typeof aA().WorkerGlobalScope && "function" === typeof aA().importScripts
        }
        const iA = "firebaseLocalStorageDb",
          WA = "firebaseLocalStorage",
          mA = "fbase_key";
        class OA {
          constructor(PP) {
            this.request = PP
          }
          toPromise() {
            return new Promise(((PP, JP) => {
              this.request.addEventListener("success", (() => {
                PP(this.request.result)
              })), this.request.addEventListener("error", (() => {
                JP(this.request.error)
              }))
            }))
          }
        }

        function rA(PP, JP) {
          return PP.transaction([WA], JP ? "readwrite" : "readonly").objectStore(WA)
        }

        function XA() {
          const PP = indexedDB.open(iA, 1);
          return new Promise(((JP, RP) => {
            PP.addEventListener("error", (() => {
              RP(PP.error)
            })), PP.addEventListener("upgradeneeded", (() => {
              const JP = PP.result;
              try {
                JP.createObjectStore(WA, {
                  keyPath: mA
                })
              } catch (AP) {
                RP(AP)
              }
            })), PP.addEventListener("success", (async () => {
              const RP = PP.result;
              RP.objectStoreNames.contains(WA) ? JP(RP) : (RP.close(), await
                function() {
                  const PP = indexedDB.deleteDatabase(iA);
                  return new OA(PP).toPromise()
                }(), JP(await XA()))
            }))
          }))
        }
        async function oA(PP, JP, RP) {
          const AP = rA(PP, !0).put({
            [mA]: JP,
            value: RP
          });
          return new OA(AP).toPromise()
        }

        function NA(PP, JP) {
          const RP = rA(PP, !0).delete(JP);
          return new OA(RP).toPromise()
        }
        class cA {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await XA()), this.db
          }
          async _withRetries(PP) {
            let JP = 0;
            for (;;) try {
              const JP = await this._openDb();
              return await PP(JP)
            } catch (RP) {
              if (JP++ > 3) throw RP;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return YA() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = DA._getInstance(YA() ? self : null), this.receiver._subscribe("keyChanged", (async (PP, JP) => ({
              keyProcessed: (await this._poll()).includes(JP.key)
            }))), this.receiver._subscribe("ping", (async (PP, JP) => ["keyChanged"]))
          }
          async initializeSender() {
            var PP, JP;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (PP) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new hA(this.activeServiceWorker);
            const RP = await this.sender._send("ping", {}, 800);
            RP && (null === (PP = RP[0]) || void 0 === PP ? void 0 : PP.fulfilled) && (null === (JP = RP[0]) || void 0 === JP ? void 0 : JP.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(PP) {
            if (this.sender && this.activeServiceWorker && function() {
                var PP;
                return (null === (PP = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === PP ? void 0 : PP.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: PP
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (JP) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const PP = await XA();
              return await oA(PP, pA, "1"), await NA(PP, pA), !0
            } catch (PP) {}
            return !1
          }
          async _withPendingWrite(PP) {
            this.pendingWrites++;
            try {
              await PP()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(PP, JP) {
            return this._withPendingWrite((async () => (await this._withRetries((RP => oA(RP, PP, JP))), this.localCache[PP] = JP, this.notifyServiceWorker(PP))))
          }
          async _get(PP) {
            const JP = await this._withRetries((JP => async function(PP, JP) {
              const RP = rA(PP, !1).get(JP),
                AP = await new OA(RP).toPromise();
              return void 0 === AP ? null : AP.value
            }(JP, PP)));
            return this.localCache[PP] = JP, JP
          }
          async _remove(PP) {
            return this._withPendingWrite((async () => (await this._withRetries((JP => NA(JP, PP))), delete this.localCache[PP], this.notifyServiceWorker(PP))))
          }
          async _poll() {
            const PP = await this._withRetries((PP => {
              const JP = rA(PP, !1).getAll();
              return new OA(JP).toPromise()
            }));
            if (!PP) return [];
            if (0 !== this.pendingWrites) return [];
            const JP = [],
              RP = new Set;
            for (const {
                fbase_key: AP,
                value: fP
              }
              of PP) RP.add(AP), JSON.stringify(this.localCache[AP]) !== JSON.stringify(fP) && (this.notifyListeners(AP, fP), JP.push(AP));
            for (const AP of Object.keys(this.localCache)) this.localCache[AP] && !RP.has(AP) && (this.notifyListeners(AP, null), JP.push(AP));
            return JP
          }
          notifyListeners(PP, JP) {
            this.localCache[PP] = JP;
            const RP = this.listeners[PP];
            if (RP)
              for (const AP of Array.from(RP)) AP(JP)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(PP, JP) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[PP] || (this.listeners[PP] = new Set, this._get(PP)), this.listeners[PP].add(JP)
          }
          _removeListener(PP, JP) {
            this.listeners[PP] && (this.listeners[PP].delete(JP), 0 === this.listeners[PP].size && delete this.listeners[PP]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        cA.type = "LOCAL";
        const FA = cA;
        const kA = 1e12;
        class qA {
          constructor(PP) {
            this.auth = PP, this.counter = kA, this._widgets = new Map
          }
          render(PP, JP) {
            const RP = this.counter;
            return this._widgets.set(RP, new eA(PP, this.auth.name, JP || {})), this.counter++, RP
          }
          reset(PP) {
            var JP;
            const RP = PP || kA;
            null === (JP = this._widgets.get(RP)) || void 0 === JP || JP.delete(), this._widgets.delete(RP)
          }
          getResponse(PP) {
            var JP;
            const RP = PP || kA;
            return (null === (JP = this._widgets.get(RP)) || void 0 === JP ? void 0 : JP.getResponse()) || ""
          }
          async execute(PP) {
            var JP;
            const RP = PP || kA;
            return null === (JP = this._widgets.get(RP)) || void 0 === JP || JP.execute(), ""
          }
        }
        class eA {
          constructor(PP, JP, RP) {
            this.params = RP, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const AP = "string" === typeof PP ? document.getElementById(PP) : PP;
            aP(AP, "argument-error", {
              appName: JP
            }), this.container = AP, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(PP) {
                const JP = [],
                  RP = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let AP = 0; AP < PP; AP++) JP.push(RP.charAt(Math.floor(Math.random() * RP.length)));
                return JP.join("")
              }(50);
              const {
                callback: PP,
                "expired-callback": JP
              } = this.params;
              if (PP) try {
                PP(this.responseToken)
              } catch (RP) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, JP) try {
                  JP()
                } catch (RP) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const dA = YJ("rcb"),
          KA = new rP(3e4, 6e4);
        class BA {
          constructor() {
            var PP;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (PP = aA().grecaptcha) || void 0 === PP ? void 0 : PP.render)
          }
          load(PP) {
            let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return aP(function(PP) {
              return PP.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(PP)
            }(JP), PP, "argument-error"), this.shouldResolveImmediately(JP) && DJ(aA().grecaptcha) ? Promise.resolve(aA().grecaptcha) : new Promise(((RP, fP) => {
              const sP = aA().setTimeout((() => {
                fP(nP(PP, "network-request-failed"))
              }), KA.get());
              aA()[dA] = () => {
                aA().clearTimeout(sP), delete aA()[dA];
                const AP = aA().grecaptcha;
                if (!AP || !DJ(AP)) return void fP(nP(PP, "internal-error"));
                const SP = AP.render;
                AP.render = (PP, JP) => {
                  const RP = SP(PP, JP);
                  return this.counter++, RP
                }, this.hostLanguage = JP, RP(AP)
              };
              aJ(`https://www.google.com/recaptcha/api.js??${(0,AP.cb)({onload:dA,render:"explicit",hl:JP})}`).catch((() => {
                clearTimeout(sP), fP(nP(PP, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(PP) {
            var JP;
            return !!(null === (JP = aA().grecaptcha) || void 0 === JP ? void 0 : JP.render) && (PP === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class QA {
          async load(PP) {
            return new qA(PP)
          }
          clearedOneInstance() {}
        }
        const CA = "recaptcha",
          MA = {
            theme: "light",
            type: "image"
          };
        class UA {
          constructor(PP) {
            let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, MA),
              RP = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = JP, this.type = CA, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = rJ(RP), this.isInvisible = "invisible" === this.parameters.size, aP("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const AP = "string" === typeof PP ? document.getElementById(PP) : PP;
            aP(AP, this.auth, "argument-error"), this.container = AP, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new QA : new BA, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const PP = await this.render(),
              JP = this.getAssertedRecaptcha(),
              RP = JP.getResponse(PP);
            return RP || new Promise((RP => {
              const AP = PP => {
                PP && (this.tokenChangeListeners.delete(AP), RP(PP))
              };
              this.tokenChangeListeners.add(AP), this.isInvisible && JP.execute(PP)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (PP) {
              return Promise.reject(PP)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((PP => {
              throw this.renderPromise = null, PP
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((PP => {
              this.container.removeChild(PP)
            }))
          }
          validateStartingState() {
            aP(!this.parameters.sitekey, this.auth, "argument-error"), aP(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), aP("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(PP) {
            return JP => {
              if (this.tokenChangeListeners.forEach((PP => PP(JP))), "function" === typeof PP) PP(JP);
              else if ("string" === typeof PP) {
                const RP = aA()[PP];
                "function" === typeof RP && RP(JP)
              }
            }
          }
          assertNotDestroyed() {
            aP(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let PP = this.container;
              if (!this.isInvisible) {
                const JP = document.createElement("div");
                PP.appendChild(JP), PP = JP
              }
              this.widgetId = this.getAssertedRecaptcha().render(PP, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            aP(mP() && !YA(), this.auth, "internal-error"), await
            function() {
              let PP = null;
              return new Promise((JP => {
                "complete" !== document.readyState ? (PP = () => JP(), window.addEventListener("load", PP)) : JP()
              })).catch((JP => {
                throw PP && window.removeEventListener("load", PP), JP
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const PP = await async function(PP) {
              return (await kP(PP, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            aP(PP, this.auth, "internal-error"), this.parameters.sitekey = PP
          }
          getAssertedRecaptcha() {
            return aP(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class tA {
          constructor(PP, JP) {
            this.verificationId = PP, this.onConfirmation = JP
          }
          confirm(PP) {
            const JP = bJ._fromVerification(this.verificationId, PP);
            return this.onConfirmation(JP)
          }
        }
        async function bA(PP, JP, RP) {
          const fP = rJ(PP),
            sP = await uA(fP, JP, (0, AP.L)(RP));
          return new tA(sP, (PP => nR(fP, PP)))
        }
        async function VA(PP, JP, RP) {
          const fP = (0, AP.L)(PP);
          await LR(!1, fP, "phone");
          const sP = await uA(fP.auth, JP, (0, AP.L)(RP));
          return new tA(sP, (PP => DR(fP, PP)))
        }
        async function EA(PP, JP, RP) {
          const fP = (0, AP.L)(PP),
            sP = await uA(fP.auth, JP, (0, AP.L)(RP));
          return new tA(sP, (PP => TR(fP, PP)))
        }
        async function uA(PP, JP, RP) {
          var AP;
          const fP = await RP.verify();
          try {
            let sP;
            if (aP("string" === typeof fP, PP, "argument-error"), aP(RP.type === CA, PP, "argument-error"), sP = "string" === typeof JP ? {
                phoneNumber: JP
              } : JP, "session" in sP) {
              const JP = sP.session;
              if ("phoneNumber" in sP) {
                aP("enroll" === JP.type, PP, "internal-error");
                const RP = await
                function(PP, JP) {
                  return kP(PP, "POST", "/v2/accounts/mfaEnrollment:start", FP(PP, JP))
                }(PP, {
                  idToken: JP.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: sP.phoneNumber,
                    recaptchaToken: fP
                  }
                });
                return RP.phoneSessionInfo.sessionInfo
              } {
                aP("signin" === JP.type, PP, "internal-error");
                const RP = (null === (AP = sP.multiFactorHint) || void 0 === AP ? void 0 : AP.uid) || sP.multiFactorUid;
                aP(RP, PP, "missing-multi-factor-info");
                const SP = await
                function(PP, JP) {
                  return kP(PP, "POST", "/v2/accounts/mfaSignIn:start", FP(PP, JP))
                }(PP, {
                  mfaPendingCredential: JP.credential,
                  mfaEnrollmentId: RP,
                  phoneSignInInfo: {
                    recaptchaToken: fP
                  }
                });
                return SP.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: JP
              } = await async function(PP, JP) {
                return kP(PP, "POST", "/v1/accounts:sendVerificationCode", FP(PP, JP))
              }(PP, {
                phoneNumber: sP.phoneNumber,
                recaptchaToken: fP
              });
              return JP
            }
          } finally {
            RP._reset()
          }
        }
        async function Pf(PP, JP) {
          await xR((0, AP.L)(PP), JP)
        }
        class Jf {
          constructor(PP) {
            this.providerId = Jf.PROVIDER_ID, this.auth = rJ(PP)
          }
          verifyPhoneNumber(PP, JP) {
            return uA(this.auth, PP, (0, AP.L)(JP))
          }
          static credential(PP, JP) {
            return bJ._fromVerification(PP, JP)
          }
          static credentialFromResult(PP) {
            const JP = PP;
            return Jf.credentialFromTaggedObject(JP)
          }
          static credentialFromError(PP) {
            return Jf.credentialFromTaggedObject(PP.customData || {})
          }
          static credentialFromTaggedObject(PP) {
            let {
              _tokenResponse: JP
            } = PP;
            if (!JP) return null;
            const {
              phoneNumber: RP,
              temporaryProof: AP
            } = JP;
            return RP && AP ? bJ._fromTokenResponse(RP, AP) : null
          }
        }

        function Rf(PP, JP) {
          return JP ? sJ(JP) : (aP(PP._popupRedirectResolver, PP, "argument-error"), PP._popupRedirectResolver)
        }
        Jf.PROVIDER_ID = "phone", Jf.PHONE_SIGN_IN_METHOD = "phone";
        class Af extends kJ {
          constructor(PP) {
            super("custom", "custom"), this.params = PP
          }
          _getIdTokenResponse(PP) {
            return MJ(PP, this._buildIdpRequest())
          }
          _linkToIdToken(PP, JP) {
            return MJ(PP, this._buildIdpRequest(JP))
          }
          _getReauthenticationResolver(PP) {
            return MJ(PP, this._buildIdpRequest())
          }
          _buildIdpRequest(PP) {
            const JP = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return PP && (JP.idToken = PP), JP
          }
        }

        function ff(PP) {
          return ZR(PP.auth, new Af(PP), PP.bypassAuthState)
        }

        function sf(PP) {
          const {
            auth: JP,
            user: RP
          } = PP;
          return aP(RP, JP, "internal-error"), HR(RP, new Af(PP), PP.bypassAuthState)
        }
        async function Sf(PP) {
          const {
            auth: JP,
            user: RP
          } = PP;
          return aP(RP, JP, "internal-error"), xR(RP, new Af(PP), PP.bypassAuthState)
        }
        class Gf {
          constructor(PP, JP, RP, AP) {
            let fP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = PP, this.resolver = RP, this.user = AP, this.bypassAuthState = fP, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(JP) ? JP : [JP]
          }
          execute() {
            return new Promise((async (PP, JP) => {
              this.pendingPromise = {
                resolve: PP,
                reject: JP
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (RP) {
                this.reject(RP)
              }
            }))
          }
          async onAuthEvent(PP) {
            const {
              urlResponse: JP,
              sessionId: RP,
              postBody: AP,
              tenantId: fP,
              error: sP,
              type: SP
            } = PP;
            if (sP) return void this.reject(sP);
            const GP = {
              auth: this.auth,
              requestUri: JP,
              sessionId: RP,
              tenantId: fP || void 0,
              postBody: AP || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(SP)(GP))
            } catch (lP) {
              this.reject(lP)
            }
          }
          onError(PP) {
            this.reject(PP)
          }
          getIdpTask(PP) {
            switch (PP) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return ff;
              case "linkViaPopup":
              case "linkViaRedirect":
                return Sf;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return sf;
              default:
                ZP(this.auth, "internal-error")
            }
          }
          resolve(PP) {
            iP(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(PP), this.unregisterAndCleanUp()
          }
          reject(PP) {
            iP(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(PP), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const lf = new rP(2e3, 1e4);
        async function wf(PP, JP, RP) {
          const AP = rJ(PP);
          TP(PP, JP, PR);
          const fP = Rf(AP, RP);
          return new jf(AP, "signInViaPopup", JP, fP).executeNotNull()
        }
        async function If(PP, JP, RP) {
          const fP = (0, AP.L)(PP);
          TP(fP.auth, JP, PR);
          const sP = Rf(fP.auth, RP);
          return new jf(fP.auth, "reauthViaPopup", JP, sP, fP).executeNotNull()
        }
        async function gf(PP, JP, RP) {
          const fP = (0, AP.L)(PP);
          TP(fP.auth, JP, PR);
          const sP = Rf(fP.auth, RP);
          return new jf(fP.auth, "linkViaPopup", JP, sP, fP).executeNotNull()
        }
        class jf extends Gf {
          constructor(PP, JP, RP, AP, fP) {
            super(PP, JP, AP, fP), this.provider = RP, this.authWindow = null, this.pollId = null, jf.currentPopupAction && jf.currentPopupAction.cancel(), jf.currentPopupAction = this
          }
          async executeNotNull() {
            const PP = await this.execute();
            return aP(PP, this.auth, "internal-error"), PP
          }
          async onExecution() {
            iP(1 === this.filter.length, "Popup operations only handle one event");
            const PP = TA();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], PP), this.authWindow.associatedEvent = PP, this.resolver._originValidation(this.auth).catch((PP => {
              this.reject(PP)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (PP => {
              PP || this.reject(nP(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var PP;
            return (null === (PP = this.authWindow) || void 0 === PP ? void 0 : PP.associatedEvent) || null
          }
          cancel() {
            this.reject(nP(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, jf.currentPopupAction = null
          }
          pollUserCancellation() {
            const PP = () => {
              var JP, RP;
              (null === (RP = null === (JP = this.authWindow) || void 0 === JP ? void 0 : JP.window) || void 0 === RP ? void 0 : RP.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(nP(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(PP, lf.get())
            };
            PP()
          }
        }
        jf.currentPopupAction = null;
        const vf = "pendingRedirect",
          yf = new Map;
        class zf extends Gf {
          constructor(PP, JP) {
            super(PP, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], JP, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let PP = yf.get(this.auth._key());
            if (!PP) {
              try {
                const JP = await async function(PP, JP) {
                  const RP = Hf(JP),
                    AP = Lf(PP);
                  if (!await AP._isAvailable()) return !1;
                  const fP = "true" === await AP._get(RP);
                  return await AP._remove(RP), fP
                }(this.resolver, this.auth) ? await super.execute() : null;
                PP = () => Promise.resolve(JP)
              } catch (JP) {
                PP = () => Promise.reject(JP)
              }
              yf.set(this.auth._key(), PP)
            }
            return this.bypassAuthState || yf.set(this.auth._key(), (() => Promise.resolve(null))), PP()
          }
          async onAuthEvent(PP) {
            if ("signInViaRedirect" === PP.type) return super.onAuthEvent(PP);
            if ("unknown" !== PP.type) {
              if (PP.eventId) {
                const JP = await this.auth._redirectUserForId(PP.eventId);
                if (JP) return this.user = JP, super.onAuthEvent(PP);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function pf(PP, JP) {
          return Lf(PP)._set(Hf(JP), "true")
        }

        function xf(PP, JP) {
          yf.set(PP._key(), JP)
        }

        function Lf(PP) {
          return sJ(PP._redirectPersistence)
        }

        function Hf(PP) {
          return lJ(vf, PP.config.apiKey, PP.name)
        }

        function Zf(PP, JP, RP) {
          return async function(PP, JP, RP) {
            const AP = rJ(PP);
            TP(PP, JP, PR), await AP._initializationPromise;
            const fP = Rf(AP, RP);
            return await pf(fP, AP), fP._openRedirect(AP, JP, "signInViaRedirect")
          }(PP, JP, RP)
        }

        function nf(PP, JP, RP) {
          return async function(PP, JP, RP) {
            const fP = (0, AP.L)(PP);
            TP(fP.auth, JP, PR), await fP.auth._initializationPromise;
            const sP = Rf(fP.auth, RP);
            await pf(sP, fP.auth);
            const SP = await af(fP);
            return sP._openRedirect(fP.auth, JP, "reauthViaRedirect", SP)
          }(PP, JP, RP)
        }

        function Df(PP, JP, RP) {
          return async function(PP, JP, RP) {
            const fP = (0, AP.L)(PP);
            TP(fP.auth, JP, PR), await fP.auth._initializationPromise;
            const sP = Rf(fP.auth, RP);
            await LR(!1, fP, JP.providerId), await pf(sP, fP.auth);
            const SP = await af(fP);
            return sP._openRedirect(fP.auth, JP, "linkViaRedirect", SP)
          }(PP, JP, RP)
        }
        async function Tf(PP, JP) {
          return await rJ(PP)._initializationPromise, hf(PP, JP, !1)
        }
        async function hf(PP, JP) {
          let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const AP = rJ(PP),
            fP = Rf(AP, JP),
            sP = new zf(AP, fP, RP),
            SP = await sP.execute();
          return SP && !RP && (delete SP.user._redirectEventId, await AP._persistUserIfCurrent(SP.user), await AP._setRedirectUser(null, JP)), SP
        }
        async function af(PP) {
          const JP = TA(`${PP.uid}:::`);
          return PP._redirectEventId = JP, await PP.auth._setRedirectUser(PP), await PP.auth._persistUserIfCurrent(PP), JP
        }
        class Yf {
          constructor(PP) {
            this.auth = PP, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(PP) {
            this.consumers.add(PP), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, PP) && (this.sendToConsumer(this.queuedRedirectEvent, PP), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(PP) {
            this.consumers.delete(PP)
          }
          onEvent(PP) {
            if (this.hasEventBeenHandled(PP)) return !1;
            let JP = !1;
            return this.consumers.forEach((RP => {
              this.isEventForConsumer(PP, RP) && (JP = !0, this.sendToConsumer(PP, RP), this.saveEventToCache(PP))
            })), this.hasHandledPotentialRedirect || ! function(PP) {
              switch (PP.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return mf(PP);
                default:
                  return !1
              }
            }(PP) || (this.hasHandledPotentialRedirect = !0, JP || (this.queuedRedirectEvent = PP, JP = !0)), JP
          }
          sendToConsumer(PP, JP) {
            var RP;
            if (PP.error && !mf(PP)) {
              const AP = (null === (RP = PP.error.code) || void 0 === RP ? void 0 : RP.split("auth/")[1]) || "internal-error";
              JP.onError(nP(this.auth, AP))
            } else JP.onAuthEvent(PP)
          }
          isEventForConsumer(PP, JP) {
            const RP = null === JP.eventId || !!PP.eventId && PP.eventId === JP.eventId;
            return JP.filter.includes(PP.type) && RP
          }
          hasEventBeenHandled(PP) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(Wf(PP))
          }
          saveEventToCache(PP) {
            this.cachedEventUids.add(Wf(PP)), this.lastProcessedEventTime = Date.now()
          }
        }

        function Wf(PP) {
          return [PP.type, PP.eventId, PP.sessionId, PP.tenantId].filter((PP => PP)).join("-")
        }

        function mf(PP) {
          let {
            type: JP,
            error: RP
          } = PP;
          return "unknown" === JP && "auth/no-auth-event" === (null === RP || void 0 === RP ? void 0 : RP.code)
        }
        const Of = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          rf = /^https?/;
        async function Xf(PP) {
          if (PP.config.emulator) return;
          const {
            authorizedDomains: JP
          } = await async function(PP) {
            return kP(PP, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(PP);
          for (const AP of JP) try {
            if (of(AP)) return
          } catch (RP) {}
          ZP(PP, "unauthorized-domain")
        }

        function of(PP) {
          const JP = WP(),
            {
              protocol: RP,
              hostname: AP
            } = new URL(JP);
          if (PP.startsWith("chrome-extension://")) {
            const fP = new URL(PP);
            return "" === fP.hostname && "" === AP ? "chrome-extension:" === RP && PP.replace("chrome-extension://", "") === JP.replace("chrome-extension://", "") : "chrome-extension:" === RP && fP.hostname === AP
          }
          if (!rf.test(RP)) return !1;
          if (Of.test(PP)) return AP === PP;
          const fP = PP.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + fP + "|" + fP + ")$", "i").test(AP)
        }
        const Nf = new rP(3e4, 6e4);

        function Ff() {
          const PP = aA().___jsl;
          if (null === PP || void 0 === PP ? void 0 : PP.H)
            for (const JP of Object.keys(PP.H))
              if (PP.H[JP].r = PP.H[JP].r || [], PP.H[JP].L = PP.H[JP].L || [], PP.H[JP].r = [...PP.H[JP].L], PP.CP)
                for (let RP = 0; RP < PP.CP.length; RP++) PP.CP[RP] = null
        }
        let kf = null;

        function qf(PP) {
          return kf = kf || function(PP) {
            return new Promise(((JP, RP) => {
              var AP, fP, sP;

              function SP() {
                Ff(), gapi.load("gapi.iframes", {
                  callback: () => {
                    JP(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    Ff(), RP(nP(PP, "network-request-failed"))
                  },
                  timeout: Nf.get()
                })
              }
              if (null === (fP = null === (AP = aA().gapi) || void 0 === AP ? void 0 : AP.iframes) || void 0 === fP ? void 0 : fP.Iframe) JP(gapi.iframes.getContext());
              else {
                if (!(null === (sP = aA().gapi) || void 0 === sP ? void 0 : sP.load)) {
                  const JP = YJ("iframefcb");
                  return aA()[JP] = () => {
                    gapi.load ? SP() : RP(nP(PP, "network-request-failed"))
                  }, aJ(`https://apis.google.com/js/api.js?onload=${JP}`).catch((PP => RP(PP)))
                }
                SP()
              }
            })).catch((PP => {
              throw kf = null, PP
            }))
          }(PP), kf
        }
        const ef = new rP(5e3, 15e3),
          df = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          Kf = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function Bf(PP) {
          const JP = PP.config;
          aP(JP.authDomain, PP, "auth-domain-config-required");
          const RP = JP.emulator ? XP(JP, "emulator/auth/iframe") : `https://${PP.config.authDomain}/__/auth/iframe`,
            sP = {
              apiKey: JP.apiKey,
              appName: PP.name,
              v: fP.g
            },
            SP = Kf.get(PP.config.apiHost);
          SP && (sP.eid = SP);
          const GP = PP._getFrameworks();
          return GP.length && (sP.fw = GP.join(",")), `${RP}?${(0,AP.cb)(sP).slice(1)}`
        }
        const Qf = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class Cf {
          constructor(PP) {
            this.window = PP, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (PP) {}
          }
        }

        function Mf(PP, JP, RP) {
          let fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            sP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const SP = Math.max((window.screen.availHeight - sP) / 2, 0).toString(),
            GP = Math.max((window.screen.availWidth - fP) / 2, 0).toString();
          let lP = "";
          const wP = Object.assign(Object.assign({}, Qf), {
              width: fP.toString(),
              height: sP.toString(),
              top: SP,
              left: GP
            }),
            IP = (0, AP.M)().toLowerCase();
          RP && (lP = vJ(IP) ? "_blank" : RP), gJ(IP) && (JP = JP || "http://localhost", wP.scrollbars = "yes");
          const gP = Object.entries(wP).reduce(((PP, JP) => {
            let [RP, AP] = JP;
            return `${PP}${RP}=${AP},`
          }), "");
          if (function() {
              var PP;
              return LJ(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, AP.M)()) && !!(null === (PP = window.navigator) || void 0 === PP ? void 0 : PP.standalone)
            }(IP) && "_self" !== lP) return function(PP, JP) {
            const RP = document.createElement("a");
            RP.href = PP, RP.target = JP;
            const AP = document.createEvent("MouseEvent");
            AP.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), RP.dispatchEvent(AP)
          }(JP || "", lP), new Cf(null);
          const jP = window.open(JP || "", lP, gP);
          aP(jP, PP, "popup-blocked");
          try {
            jP.focus()
          } catch (vP) {}
          return new Cf(jP)
        }
        const Uf = "__/auth/handler",
          tf = "emulator/auth/handler",
          bf = encodeURIComponent("fac");
        async function Vf(PP, JP, RP, sP, SP, GP) {
            aP(PP.config.authDomain, PP, "auth-domain-config-required"), aP(PP.config.apiKey, PP, "invalid-api-key");
            const lP = {
              apiKey: PP.config.apiKey,
              appName: PP.name,
              authType: RP,
              redirectUrl: sP,
              v: fP.g,
              eventId: SP
            };
            if (JP instanceof PR) {
              JP.setDefaultLanguage(PP.languageCode), lP.providerId = JP.providerId || "", (0, AP.Q)(JP.getCustomParameters()) || (lP.customParameters = JSON.stringify(JP.getCustomParameters()));
              for (const [PP, JP] of Object.entries(GP || {})) lP[PP] = JP
            }
            if (JP instanceof JR) {
              const PP = JP.getScopes().filter((PP => "" !== PP));
              PP.length > 0 && (lP.scopes = PP.join(","))
            }
            PP.tenantId && (lP.tid = PP.tenantId);
            const wP = lP;
            for (const AP of Object.keys(wP)) void 0 === wP[AP] && delete wP[AP];
            const IP = await PP._getAppCheckToken(),
              gP = IP ? `#${bf}=${encodeURIComponent(IP)}` : "";
            return `${function(PP){let{config:JP}=PP;if(!JP.emulator)return`
            https: //${JP.authDomain}/${Uf}`;return XP(JP,tf)}(PP)}?${(0,AP.cb)(wP).slice(1)}${gP}`}const Ef="webStorageSupport";const uf=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=nA,this._completeRedirectFn=hf,this._overrideRedirectResult=xf}async _openPopup(PP,JP,RP,AP){var fP;iP(null===(fP=this.eventManagers[PP._key()])||void 0===fP?void 0:fP.manager,"_initialize() not called before _openPopup()");return Mf(PP,await Vf(PP,JP,RP,WP(),AP),TA())}async _openRedirect(PP,JP,RP,AP){await this._originValidation(PP);return function(PP){aA().location.href=PP}(await Vf(PP,JP,RP,WP(),AP)),new Promise((()=>{}))}_initialize(PP){const JP=PP._key();if(this.eventManagers[JP]){const{manager:PP,promise:RP}=this.eventManagers[JP];return PP?Promise.resolve(PP):(iP(RP,"If manager is not set, promise should be"),RP)}const RP=this.initAndGetManager(PP);return this.eventManagers[JP]={promise:RP},RP.catch((()=>{delete this.eventManagers[JP]})),RP}async initAndGetManager(PP){const JP=await async function(PP){const JP=await qf(PP),RP=aA().gapi;return aP(RP,PP,"internal-error"),JP.open({where:document.body,url:Bf(PP),messageHandlersFilter:RP.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:df,dontclear:!0},(JP=>new Promise((async(RP,AP)=>{await JP.restyle({setHideOnLeave:!1});const fP=nP(PP,"network-request-failed"),sP=aA().setTimeout((()=>{AP(fP)}),ef.get());function SP(){aA().clearTimeout(sP),RP(JP)}JP.ping(SP).then(SP,(()=>{AP(fP)}))}))))}(PP),RP=new Yf(PP);return JP.register("authEvent",(JP=>{aP(null===JP||void 0===JP?void 0:JP.authEvent,PP,"invalid-auth-event");return{status:RP.onEvent(JP.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[PP._key()]={manager:RP},this.iframes[PP._key()]=JP,RP}_isIframeWebStorageSupported(PP,JP){this.iframes[PP._key()].send(Ef,{type:Ef},(RP=>{var AP;const fP=null===(AP=null===RP||void 0===RP?void 0:RP[0])||void 0===AP?void 0:AP[Ef];void 0!==fP&&JP(!!fP),ZP(PP,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(PP){const JP=PP._key();return this.originValidationPromises[JP]||(this.originValidationPromises[JP]=Xf(PP)),this.originValidationPromises[JP]}get _shouldInitProactively(){return HJ()||jJ()||LJ()}};class Ps{constructor(PP){this.factorId=PP}_process(PP,JP,RP){switch(JP.type){case"enroll":return this._finalizeEnroll(PP,JP.credential,RP);case"signin":return this._finalizeSignIn(PP,JP.credential);default:return YP("unexpected MultiFactorSessionType")}}}class Rs extends Ps{constructor(PP){super("phone"),this.credential=PP}static _fromCredential(PP){return new Rs(PP)}_finalizeEnroll(PP,JP,RP){return function(PP,JP){return kP(PP,"POST","/v2/accounts/mfaEnrollment:finalize",FP(PP,JP))}(PP,{idToken:JP,displayName:RP,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(PP,JP){return function(PP,JP){return kP(PP,"POST","/v2/accounts/mfaSignIn:finalize",FP(PP,JP))}(PP,{mfaPendingCredential:JP,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class As{constructor(){}static assertion(PP){return Rs._fromCredential(PP)}}As.FACTOR_ID="phone";class fs{static assertionForEnrollment(PP,JP){return ss._fromSecret(PP,JP)}static assertionForSignIn(PP,JP){return ss._fromEnrollmentId(PP,JP)}static async generateSecret(PP){const JP=PP;aP("undefined"!==typeof JP.auth,"internal-error");const RP=await(AP=JP.auth,fP={idToken:JP.credential,totpEnrollmentInfo:{}},kP(AP,"POST","/v2/accounts/mfaEnrollment:start",FP(AP,fP)));var AP,fP;return Ss._fromStartTotpMfaEnrollmentResponse(RP,JP.auth)}}fs.FACTOR_ID="totp";class ss extends Ps{constructor(PP,JP,RP){super("totp"),this.otp=PP,this.enrollmentId=JP,this.secret=RP}static _fromSecret(PP,JP){return new ss(JP,void 0,PP)}static _fromEnrollmentId(PP,JP){return new ss(JP,PP)}async _finalizeEnroll(PP,JP,RP){return aP("undefined"!==typeof this.secret,PP,"argument-error"),function(PP,JP){return kP(PP,"POST","/v2/accounts/mfaEnrollment:finalize",FP(PP,JP))}(PP,{idToken:JP,displayName:RP,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(PP,JP){aP(void 0!==this.enrollmentId&&void 0!==this.otp,PP,"argument-error");const RP={verificationCode:this.otp};return function(PP,JP){return kP(PP,"POST","/v2/accounts/mfaSignIn:finalize",FP(PP,JP))}(PP,{mfaPendingCredential:JP,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:RP})}}class Ss{constructor(PP,JP,RP,AP,fP,sP,SP){this.sessionInfo=sP,this.auth=SP,this.secretKey=PP,this.hashingAlgorithm=JP,this.codeLength=RP,this.codeIntervalSeconds=AP,this.enrollmentCompletionDeadline=fP}static _fromStartTotpMfaEnrollmentResponse(PP,JP){return new Ss(PP.totpSessionInfo.sharedSecretKey,PP.totpSessionInfo.hashingAlgorithm,PP.totpSessionInfo.verificationCodeLength,PP.totpSessionInfo.periodSec,new Date(PP.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),PP.totpSessionInfo.sessionInfo,JP)}_makeTotpVerificationInfo(PP){return{sessionInfo:this.sessionInfo,verificationCode:PP}}generateQrCodeUrl(PP,JP){var RP;let AP=!1;return(Gs(PP)||Gs(JP))&&(AP=!0),AP&&(Gs(PP)&&(PP=(null===(RP=this.auth.currentUser)||void 0===RP?void 0:RP.email)||"unknownuser"),Gs(JP)&&(JP=this.auth.name)),`otpauth://totp/${JP}:${PP}?secret=${this.secretKey}&issuer=${JP}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function Gs(PP){return"undefined"===typeof PP||0===(null===PP||void 0===PP?void 0:PP.length)}var ls="@firebase/auth",ws="0.23.2";class Is{constructor(PP){this.auth=PP,this.internalListeners=new Map}getUid(){var PP;return this.assertAuthConfigured(),(null===(PP=this.auth.currentUser)||void 0===PP?void 0:PP.uid)||null}async getToken(PP){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(PP)}}addAuthTokenListener(PP){if(this.assertAuthConfigured(),this.internalListeners.has(PP))return;const JP=this.auth.onIdTokenChanged((JP=>{PP((null===JP||void 0===JP?void 0:JP.stsTokenManager.accessToken)||null)}));this.internalListeners.set(PP,JP),this.updateProactiveRefresh()}removeAuthTokenListener(PP){this.assertAuthConfigured();const JP=this.internalListeners.get(PP);JP&&(this.internalListeners.delete(PP),JP(),this.updateProactiveRefresh())}assertAuthConfigured(){aP(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const gs=(0,AP.H)("authIdTokenMaxAge")||300;let vs=null;const ys=PP=>async JP=>{const RP=JP&&await JP.getIdTokenResult(),AP=RP&&((new Date).getTime()-Date.parse(RP.issuedAtTime))/1e3;if(AP&&AP>gs)return;const fP=null===RP||void 0===RP?void 0:RP.token;vs!==fP&&(vs=fP,await fetch(PP,{method:fP?"POST":"DELETE",headers:fP?{Authorization:`Bearer ${fP}`}:{}}))};function zs(){let PP=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,fP.I)();const JP=(0,fP.u)(PP,"auth");if(JP.isInitialized())return JP.getImmediate();const RP=oJ(PP,{popupRedirectResolver:uf,persistence:[FA,HA,nA]}),sP=(0,AP.H)("authTokenSyncURL");if(sP){const PP=ys(sP);fA(RP,PP,(()=>PP(RP.currentUser))),AA(RP,(JP=>PP(JP)))}const SP=(0,AP.D)("auth");return SP&&NJ(RP,`http://${SP}`),RP}var ps;ps="Browser",(0,fP.w)(new GP.h("auth",((PP,JP)=>{let{options:RP}=JP;const AP=PP.getProvider("app").getImmediate(),fP=PP.getProvider("heartbeat"),sP=PP.getProvider("app-check-internal"),{apiKey:SP,authDomain:GP}=AP.options;aP(SP&&!SP.includes(":"),"invalid-api-key",{appName:AP.name});const lP={apiKey:SP,authDomain:GP,clientPlatform:ps,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:ZJ(ps)},wP=new OJ(AP,fP,sP,lP);return function(PP,JP){const RP=(null===JP||void 0===JP?void 0:JP.persistence)||[],AP=(Array.isArray(RP)?RP:[RP]).map(sJ);(null===JP||void 0===JP?void 0:JP.errorMap)&&PP._updateErrorMap(JP.errorMap),PP._initializeWithPersistence(AP,null===JP||void 0===JP?void 0:JP.popupRedirectResolver)}(wP,RP),wP}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((PP,JP,RP)=>{PP.getProvider("auth-internal").initialize()}))),(0,fP.w)(new GP.h("auth-internal",(PP=>(PP=>new Is(PP))(rJ(PP.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,fP.Q)(ls,ws,function(PP){switch(PP){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(ps)),(0,fP.Q)(ls,ws,"esm2017")}};Object.freeze(modules);for(const PP in modules)Object.freeze(modules[PP]);