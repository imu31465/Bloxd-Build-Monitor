/*! For license information please see u1vbvt.312.56902e11.chunk.js.LICENSE.txt */
export const id = 312;
export const ids = [312];
export const modules = {
    43056: (CC, DC, lC) => {
        lC.r(DC), lC.d(DC, {
          ActionCodeOperation: () => hC,
          ActionCodeURL: () => YD,
          AuthCredential: () => tD,
          AuthErrorCodes: () => iC,
          EmailAuthCredential: () => mD,
          EmailAuthProvider: () => pD,
          FacebookAuthProvider: () => ol,
          FactorId: () => LC,
          GithubAuthProvider: () => Pl,
          GoogleAuthProvider: () => al,
          OAuthCredential: () => GD,
          OAuthProvider: () => ll,
          OperationType: () => cC,
          PhoneAuthCredential: () => zD,
          PhoneAuthProvider: () => oa,
          PhoneMultiFactorGenerator: () => lP,
          ProviderId: () => vC,
          RecaptchaVerifier: () => zo,
          SAMLAuthProvider: () => Kl,
          SignInMethod: () => bC,
          TotpMultiFactorGenerator: () => oP,
          TotpSecret: () => PP,
          TwitterAuthProvider: () => Ll,
          applyActionCode: () => Tl,
          beforeAuthStateChanged: () => Po,
          browserLocalPersistence: () => Eo,
          browserPopupRedirectResolver: () => pa,
          browserSessionPersistence: () => no,
          checkActionCode: () => dl,
          confirmPasswordReset: () => Ul,
          connectAuthEmulator: () => ID,
          createUserWithEmailAndPassword: () => Il,
          debugErrorMap: () => QC,
          deleteUser: () => bo,
          fetchSignInMethodsForEmail: () => Jl,
          getAdditionalUserInfo: () => Co,
          getAuth: () => kP,
          getIdToken: () => mC,
          getIdTokenResult: () => fC,
          getMultiFactorResolver: () => ko,
          getRedirectResult: () => ja,
          inMemoryPersistence: () => KD,
          indexedDBLocalPersistence: () => Fo,
          initializeAuth: () => MD,
          initializeRecaptchaConfig: () => oo,
          isSignInWithEmailLink: () => tl,
          linkWithCredential: () => nl,
          linkWithPhoneNumber: () => po,
          linkWithPopup: () => ka,
          linkWithRedirect: () => ua,
          multiFactor: () => yo,
          onAuthStateChanged: () => Ao,
          onIdTokenChanged: () => ao,
          parseActionCodeURL: () => ND,
          prodErrorMap: () => rC,
          reauthenticateWithCredential: () => wl,
          reauthenticateWithPhoneNumber: () => Ca,
          reauthenticateWithPopup: () => ha,
          reauthenticateWithRedirect: () => wa,
          reload: () => CD,
          sendEmailVerification: () => Ol,
          sendPasswordResetEmail: () => Zl,
          sendSignInLinkToEmail: () => ql,
          setPersistence: () => Do,
          signInAnonymously: () => hl,
          signInWithCredential: () => xl,
          signInWithCustomToken: () => ul,
          signInWithEmailAndPassword: () => el,
          signInWithEmailLink: () => Fl,
          signInWithPhoneNumber: () => No,
          signInWithPopup: () => ca,
          signInWithRedirect: () => na,
          signOut: () => vo,
          unlink: () => yl,
          updateCurrentUser: () => Lo,
          updateEmail: () => Wl,
          updatePassword: () => ml,
          updatePhoneNumber: () => la,
          updateProfile: () => Hl,
          useDeviceLanguage: () => Ko,
          verifyBeforeUpdateEmail: () => Vl,
          verifyPasswordResetCode: () => Ml
        });
        var oC = lC(43045),
          aC = lC(43035);

        function PC(CC, DC) {
          var lC = {};
          for (var oC in CC) Object.prototype.hasOwnProperty.call(CC, oC) && DC.indexOf(oC) < 0 && (lC[oC] = CC[oC]);
          if (null != CC && "function" === typeof Object.getOwnPropertySymbols) {
            var aC = 0;
            for (oC = Object.getOwnPropertySymbols(CC); aC < oC.length; aC++) DC.indexOf(oC[aC]) < 0 && Object.prototype.propertyIsEnumerable.call(CC, oC[aC]) && (lC[oC[aC]] = CC[oC[aC]])
          }
          return lC
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var AC = lC(43047),
          KC = lC(43043);
        const LC = {
            PHONE: "phone",
            TOTP: "totp"
          },
          vC = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          bC = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          cC = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          hC = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function kC() {
          return {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }
        }
        const QC = function() {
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
          rC = kC,
          yC = new oC.f("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          iC = {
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
          XC = new AC.f("@firebase/auth");

        function RC(CC) {
          if (XC.logLevel <= AC.b.ERROR) {
            for (var DC = arguments.length, lC = new Array(DC > 1 ? DC - 1 : 0), oC = 1; oC < DC; oC++) lC[oC - 1] = arguments[oC];
            XC.error(`Auth (${aC.c}): ${CC}`, ...lC)
          }
        }

        function EC(CC) {
          for (var DC = arguments.length, lC = new Array(DC > 1 ? DC - 1 : 0), oC = 1; oC < DC; oC++) lC[oC - 1] = arguments[oC];
          throw uC(CC, ...lC)
        }

        function xC(CC) {
          for (var DC = arguments.length, lC = new Array(DC > 1 ? DC - 1 : 0), oC = 1; oC < DC; oC++) lC[oC - 1] = arguments[oC];
          return uC(CC, ...lC)
        }

        function nC(CC, DC, lC) {
          const aC = Object.assign(Object.assign({}, rC()), {
            [DC]: lC
          });
          return new oC.f("auth", "Firebase", aC).create(DC, {
            appName: CC.name
          })
        }

        function wC(CC, DC, lC) {
          if (!(DC instanceof lC)) throw lC.name !== DC.constructor.name && EC(CC, "argument-error"), nC(CC, "argument-error", `Type of ${DC.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function uC(CC) {
          for (var DC = arguments.length, lC = new Array(DC > 1 ? DC - 1 : 0), oC = 1; oC < DC; oC++) lC[oC - 1] = arguments[oC];
          if ("string" !== typeof CC) {
            const DC = lC[0],
              oC = [...lC.slice(1)];
            return oC[0] && (oC[0].appName = CC.name), CC._errorFactory.create(DC, ...oC)
          }
          return yC.create(CC, ...lC)
        }

        function jC(CC, DC) {
          if (!CC) {
            for (var lC = arguments.length, oC = new Array(lC > 2 ? lC - 2 : 0), aC = 2; aC < lC; aC++) oC[aC - 2] = arguments[aC];
            throw uC(DC, ...oC)
          }
        }

        function SC(CC) {
          const DC = "INTERNAL ASSERTION FAILED: " + CC;
          throw RC(DC), new Error(DC)
        }

        function BC(CC, DC) {
          CC || SC(DC)
        }

        function sC() {
          var CC;
          return "undefined" !== typeof self && (null === (CC = self.location) || void 0 === CC ? void 0 : CC.href) || ""
        }

        function ZC() {
          return "http:" === UC() || "https:" === UC()
        }

        function UC() {
          var CC;
          return "undefined" !== typeof self && (null === (CC = self.location) || void 0 === CC ? void 0 : CC.protocol) || null
        }
        class TC {
          constructor(CC, DC) {
            this.shortDelay = CC, this.longDelay = DC, BC(DC > CC, "Short delay should be less than long delay!"), this.isMobile = (0, oC.$)() || (0, oC.cb)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (ZC() || (0, oC.R)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function dC(CC, DC) {
          BC(CC.emulator, "Emulator should always be set here");
          const {
            url: lC
          } = CC.emulator;
          return DC ? `${lC}${DC.startsWith("/")?DC.slice(1):DC}` : lC
        }
        class MC {
          static initialize(CC, DC, lC) {
            this.fetchImpl = CC, DC && (this.headersImpl = DC), lC && (this.responseImpl = lC)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void SC("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void SC("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void SC("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const IC = {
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
          eC = new TC(3e4, 6e4);

        function qC(CC, DC) {
          return CC.tenantId && !DC.tenantId ? Object.assign(Object.assign({}, DC), {
            tenantId: CC.tenantId
          }) : DC
        }
        async function tC(CC, DC, lC, aC) {
          return FC(CC, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let PC = {},
              AC = {};
            aC && ("GET" === DC ? AC = aC : PC = {
              body: JSON.stringify(aC)
            });
            const KC = (0, oC.jb)(Object.assign({
                key: CC.config.apiKey
              }, AC)).slice(1),
              LC = await CC._getAdditionalHeaders();
            return LC["Content-Type"] = "application/json", CC.languageCode && (LC["X-Firebase-Locale"] = CC.languageCode), MC.fetch()(OC(CC, CC.config.apiHost, lC, KC), Object.assign({
              method: DC,
              headers: LC,
              referrerPolicy: "no-referrer"
            }, PC))
          }))
        }
        async function FC(CC, DC, lC) {
          CC._canInitEmulator = !1;
          const aC = Object.assign(Object.assign({}, IC), DC);
          try {
            const DC = new VC(CC),
              oC = await Promise.race([lC(), DC.promise]);
            DC.clearNetworkTimeout();
            const PC = await oC.json();
            if ("needConfirmation" in PC) throw HC(CC, "account-exists-with-different-credential", PC);
            if (oC.ok && !("errorMessage" in PC)) return PC;
            {
              const DC = oC.ok ? PC.errorMessage : PC.error.message,
                [lC, AC] = DC.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === lC) throw HC(CC, "credential-already-in-use", PC);
              if ("EMAIL_EXISTS" === lC) throw HC(CC, "email-already-in-use", PC);
              if ("USER_DISABLED" === lC) throw HC(CC, "user-disabled", PC);
              const KC = aC[lC] || lC.toLowerCase().replace(/[_\s]+/g, "-");
              if (AC) throw nC(CC, KC, AC);
              EC(CC, KC)
            }
          } catch (PC) {
            if (PC instanceof oC.i) throw PC;
            EC(CC, "network-request-failed", {
              message: String(PC)
            })
          }
        }
        async function JC(CC, DC, lC, oC) {
          let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const PC = await tC(CC, DC, lC, oC, aC);
          return "mfaPendingCredential" in PC && EC(CC, "multi-factor-auth-required", {
            _serverResponse: PC
          }), PC
        }

        function OC(CC, DC, lC, oC) {
          const aC = `${DC}${lC}?${oC}`;
          return CC.config.emulator ? dC(CC.config, aC) : `${CC.config.apiScheme}://${aC}`
        }
        class VC {
          constructor(CC) {
            this.auth = CC, this.timer = null, this.promise = new Promise(((CC, DC) => {
              this.timer = setTimeout((() => DC(xC(this.auth, "network-request-failed"))), eC.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function HC(CC, DC, lC) {
          const oC = {
            appName: CC.name
          };
          lC.email && (oC.email = lC.email), lC.phoneNumber && (oC.phoneNumber = lC.phoneNumber);
          const aC = xC(CC, DC, oC);
          return aC.customData._tokenResponse = lC, aC
        }

        function WC(CC) {
          if (CC) try {
            const DC = new Date(Number(CC));
            if (!isNaN(DC.getTime())) return DC.toUTCString()
          } catch (DC) {}
        }

        function mC(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, oC.O)(CC).getIdToken(DC)
        }
        async function fC(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const lC = (0, oC.O)(CC),
            aC = await lC.getIdToken(DC),
            PC = gC(aC);
          jC(PC && PC.exp && PC.auth_time && PC.iat, lC.auth, "internal-error");
          const AC = "object" === typeof PC.firebase ? PC.firebase : void 0,
            KC = null === AC || void 0 === AC ? void 0 : AC.sign_in_provider;
          return {
            claims: PC,
            token: aC,
            authTime: WC(GC(PC.auth_time)),
            issuedAtTime: WC(GC(PC.iat)),
            expirationTime: WC(GC(PC.exp)),
            signInProvider: KC || null,
            signInSecondFactor: (null === AC || void 0 === AC ? void 0 : AC.sign_in_second_factor) || null
          }
        }

        function GC(CC) {
          return 1e3 * Number(CC)
        }

        function gC(CC) {
          const [DC, lC, aC] = CC.split(".");
          if (void 0 === DC || void 0 === lC || void 0 === aC) return RC("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const CC = (0, oC.p)(lC);
            return CC ? JSON.parse(CC) : (RC("Failed to decode base64 JWT payload"), null)
          } catch (PC) {
            return RC("Caught error parsing JWT payload as JSON", null === PC || void 0 === PC ? void 0 : PC.toString()), null
          }
        }
        async function zC(CC, DC) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return DC;
          try {
            return await DC
          } catch (lC) {
            throw lC instanceof oC.i && function(CC) {
              let {
                code: DC
              } = CC;
              return "auth/user-disabled" === DC || "auth/user-token-expired" === DC
            }(lC) && CC.auth.currentUser === CC && await CC.auth.signOut(), lC
          }
        }
        class YC {
          constructor(CC) {
            this.user = CC, this.isRunning = !1, this.timerId = null, this.errorBackoff = 3e4
          }
          _start() {
            this.isRunning || (this.isRunning = !0, this.schedule())
          }
          _stop() {
            this.isRunning && (this.isRunning = !1, null !== this.timerId && clearTimeout(this.timerId))
          }
          getInterval(CC) {
            var DC;
            if (CC) {
              const CC = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), CC
            } {
              this.errorBackoff = 3e4;
              const CC = (null !== (DC = this.user.stsTokenManager.expirationTime) && void 0 !== DC ? DC : 0) - Date.now() - 3e5;
              return Math.max(0, CC)
            }
          }
          schedule() {
            let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const DC = this.getInterval(CC);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), DC)
          }
          async iteration() {
            try {
              await this.user.getIdToken(!0)
            } catch (CC) {
              return void("auth/network-request-failed" === (null === CC || void 0 === CC ? void 0 : CC.code) && this.schedule(!0))
            }
            this.schedule()
          }
        }
        class NC {
          constructor(CC, DC) {
            this.createdAt = CC, this.lastLoginAt = DC, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = WC(this.lastLoginAt), this.creationTime = WC(this.createdAt)
          }
          _copy(CC) {
            this.createdAt = CC.createdAt, this.lastLoginAt = CC.lastLoginAt, this._initializeTime()
          }
          toJSON() {
            return {
              createdAt: this.createdAt,
              lastLoginAt: this.lastLoginAt
            }
          }
        }
        async function pC(CC) {
          var DC;
          const lC = CC.auth,
            oC = await CC.getIdToken(),
            aC = await zC(CC, async function(CC, DC) {
              return tC(CC, "POST", "/v1/accounts:lookup", DC)
            }(lC, {
              idToken: oC
            }));
          jC(null === aC || void 0 === aC ? void 0 : aC.users.length, lC, "internal-error");
          const AC = aC.users[0];
          CC._notifyReloadListener(AC);
          const KC = (null === (DC = AC.providerUserInfo) || void 0 === DC ? void 0 : DC.length) ? AC.providerUserInfo.map((CC => {
            var {
              providerId: DC
            } = CC, lC = PC(CC, ["providerId"]);
            return {
              providerId: DC,
              uid: lC.rawId || "",
              displayName: lC.displayName || null,
              email: lC.email || null,
              phoneNumber: lC.phoneNumber || null,
              photoURL: lC.photoUrl || null
            }
          })) : [];
          const LC = (vC = CC.providerData, bC = KC, [...vC.filter((CC => !bC.some((DC => DC.providerId === CC.providerId)))), ...bC]);
          var vC, bC;
          const cC = CC.isAnonymous,
            hC = !(CC.email && AC.passwordHash) && !(null === LC || void 0 === LC ? void 0 : LC.length),
            kC = !!cC && hC,
            QC = {
              uid: AC.localId,
              displayName: AC.displayName || null,
              photoURL: AC.photoUrl || null,
              email: AC.email || null,
              emailVerified: AC.emailVerified || !1,
              phoneNumber: AC.phoneNumber || null,
              tenantId: AC.tenantId || null,
              providerData: LC,
              metadata: new NC(AC.createdAt, AC.lastLoginAt),
              isAnonymous: kC
            };
          Object.assign(CC, QC)
        }
        async function CD(CC) {
          const DC = (0, oC.O)(CC);
          await pC(DC), await DC.auth._persistUserIfCurrent(DC), DC.auth._notifyListenersIfCurrent(DC)
        }
        class DD {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(CC) {
            jC(CC.idToken, "internal-error"), jC("undefined" !== typeof CC.idToken, "internal-error"), jC("undefined" !== typeof CC.refreshToken, "internal-error");
            const DC = "expiresIn" in CC && "undefined" !== typeof CC.expiresIn ? Number(CC.expiresIn) : function(CC) {
              const DC = gC(CC);
              return jC(DC, "internal-error"), jC("undefined" !== typeof DC.exp, "internal-error"), jC("undefined" !== typeof DC.iat, "internal-error"), Number(DC.exp) - Number(DC.iat)
            }(CC.idToken);
            this.updateTokensAndExpiration(CC.idToken, CC.refreshToken, DC)
          }
          async getToken(CC) {
            let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return jC(!this.accessToken || this.refreshToken, CC, "user-token-expired"), DC || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(CC, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(CC, DC) {
            const {
              accessToken: lC,
              refreshToken: aC,
              expiresIn: PC
            } = await async function(CC, DC) {
              const lC = await FC(CC, {}, (async () => {
                const lC = (0, oC.jb)({
                    grant_type: "refresh_token",
                    refresh_token: DC
                  }).slice(1),
                  {
                    tokenApiHost: aC,
                    apiKey: PC
                  } = CC.config,
                  AC = OC(CC, aC, "/v1/token", `key=${PC}`),
                  KC = await CC._getAdditionalHeaders();
                return KC["Content-Type"] = "application/x-www-form-urlencoded", MC.fetch()(AC, {
                  method: "POST",
                  headers: KC,
                  body: lC
                })
              }));
              return {
                accessToken: lC.access_token,
                expiresIn: lC.expires_in,
                refreshToken: lC.refresh_token
              }
            }(CC, DC);
            this.updateTokensAndExpiration(lC, aC, Number(PC))
          }
          updateTokensAndExpiration(CC, DC, lC) {
            this.refreshToken = DC || null, this.accessToken = CC || null, this.expirationTime = Date.now() + 1e3 * lC
          }
          static fromJSON(CC, DC) {
            const {
              refreshToken: lC,
              accessToken: oC,
              expirationTime: aC
            } = DC, PC = new DD;
            return lC && (jC("string" === typeof lC, "internal-error", {
              appName: CC
            }), PC.refreshToken = lC), oC && (jC("string" === typeof oC, "internal-error", {
              appName: CC
            }), PC.accessToken = oC), aC && (jC("number" === typeof aC, "internal-error", {
              appName: CC
            }), PC.expirationTime = aC), PC
          }
          toJSON() {
            return {
              refreshToken: this.refreshToken,
              accessToken: this.accessToken,
              expirationTime: this.expirationTime
            }
          }
          _assign(CC) {
            this.accessToken = CC.accessToken, this.refreshToken = CC.refreshToken, this.expirationTime = CC.expirationTime
          }
          _clone() {
            return Object.assign(new DD, this.toJSON())
          }
          _performRefresh() {
            return SC("not implemented")
          }
        }

        function lD(CC, DC) {
          jC("string" === typeof CC || "undefined" === typeof CC, "internal-error", {
            appName: DC
          })
        }
        class oD {
          constructor(CC) {
            var {
              uid: DC,
              auth: lC,
              stsTokenManager: oC
            } = CC, aC = PC(CC, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new YC(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = DC, this.auth = lC, this.stsTokenManager = oC, this.accessToken = oC.accessToken, this.displayName = aC.displayName || null, this.email = aC.email || null, this.emailVerified = aC.emailVerified || !1, this.phoneNumber = aC.phoneNumber || null, this.photoURL = aC.photoURL || null, this.isAnonymous = aC.isAnonymous || !1, this.tenantId = aC.tenantId || null, this.providerData = aC.providerData ? [...aC.providerData] : [], this.metadata = new NC(aC.createdAt || void 0, aC.lastLoginAt || void 0)
          }
          async getIdToken(CC) {
            const DC = await zC(this, this.stsTokenManager.getToken(this.auth, CC));
            return jC(DC, this.auth, "internal-error"), this.accessToken !== DC && (this.accessToken = DC, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), DC
          }
          getIdTokenResult(CC) {
            return fC(this, CC)
          }
          reload() {
            return CD(this)
          }
          _assign(CC) {
            this !== CC && (jC(this.uid === CC.uid, this.auth, "internal-error"), this.displayName = CC.displayName, this.photoURL = CC.photoURL, this.email = CC.email, this.emailVerified = CC.emailVerified, this.phoneNumber = CC.phoneNumber, this.isAnonymous = CC.isAnonymous, this.tenantId = CC.tenantId, this.providerData = CC.providerData.map((CC => Object.assign({}, CC))), this.metadata._copy(CC.metadata), this.stsTokenManager._assign(CC.stsTokenManager))
          }
          _clone(CC) {
            const DC = new oD(Object.assign(Object.assign({}, this), {
              auth: CC,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return DC.metadata._copy(this.metadata), DC
          }
          _onReload(CC) {
            jC(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = CC, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
          }
          _notifyReloadListener(CC) {
            this.reloadListener ? this.reloadListener(CC) : this.reloadUserInfo = CC
          }
          _startProactiveRefresh() {
            this.proactiveRefresh._start()
          }
          _stopProactiveRefresh() {
            this.proactiveRefresh._stop()
          }
          async _updateTokensIfNecessary(CC) {
            let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              lC = !1;
            CC.idToken && CC.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(CC), lC = !0), DC && await pC(this), await this.auth._persistUserIfCurrent(this), lC && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const CC = await this.getIdToken();
            return await zC(this, async function(CC, DC) {
              return tC(CC, "POST", "/v1/accounts:delete", DC)
            }(this.auth, {
              idToken: CC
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
              providerData: this.providerData.map((CC => Object.assign({}, CC))),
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
          static _fromJSON(CC, DC) {
            var lC, oC, aC, PC, AC, KC, LC, vC;
            const bC = null !== (lC = DC.displayName) && void 0 !== lC ? lC : void 0,
              cC = null !== (oC = DC.email) && void 0 !== oC ? oC : void 0,
              hC = null !== (aC = DC.phoneNumber) && void 0 !== aC ? aC : void 0,
              kC = null !== (PC = DC.photoURL) && void 0 !== PC ? PC : void 0,
              QC = null !== (AC = DC.tenantId) && void 0 !== AC ? AC : void 0,
              rC = null !== (KC = DC._redirectEventId) && void 0 !== KC ? KC : void 0,
              yC = null !== (LC = DC.createdAt) && void 0 !== LC ? LC : void 0,
              iC = null !== (vC = DC.lastLoginAt) && void 0 !== vC ? vC : void 0,
              {
                uid: XC,
                emailVerified: RC,
                isAnonymous: EC,
                providerData: xC,
                stsTokenManager: nC
              } = DC;
            jC(XC && nC, CC, "internal-error");
            const wC = DD.fromJSON(this.name, nC);
            jC("string" === typeof XC, CC, "internal-error"), lD(bC, CC.name), lD(cC, CC.name), jC("boolean" === typeof RC, CC, "internal-error"), jC("boolean" === typeof EC, CC, "internal-error"), lD(hC, CC.name), lD(kC, CC.name), lD(QC, CC.name), lD(rC, CC.name), lD(yC, CC.name), lD(iC, CC.name);
            const uC = new oD({
              uid: XC,
              auth: CC,
              email: cC,
              emailVerified: RC,
              displayName: bC,
              isAnonymous: EC,
              photoURL: kC,
              phoneNumber: hC,
              tenantId: QC,
              stsTokenManager: wC,
              createdAt: yC,
              lastLoginAt: iC
            });
            return xC && Array.isArray(xC) && (uC.providerData = xC.map((CC => Object.assign({}, CC)))), rC && (uC._redirectEventId = rC), uC
          }
          static async _fromIdTokenResponse(CC, DC) {
            let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const oC = new DD;
            oC.updateFromServerResponse(DC);
            const aC = new oD({
              uid: DC.localId,
              auth: CC,
              stsTokenManager: oC,
              isAnonymous: lC
            });
            return await pC(aC), aC
          }
        }
        const aD = new Map;

        function PD(CC) {
          BC(CC instanceof Function, "Expected a class definition");
          let DC = aD.get(CC);
          return DC ? (BC(DC instanceof CC, "Instance stored in cache mismatched with class"), DC) : (DC = new CC, aD.set(CC, DC), DC)
        }
        class AD {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(CC, DC) {
            this.storage[CC] = DC
          }
          async _get(CC) {
            const DC = this.storage[CC];
            return void 0 === DC ? null : DC
          }
          async _remove(CC) {
            delete this.storage[CC]
          }
          _addListener(CC, DC) {}
          _removeListener(CC, DC) {}
        }
        AD.type = "NONE";
        const KD = AD;

        function LD(CC, DC, lC) {
          return `firebase:${CC}:${DC}:${lC}`
        }
        class vD {
          constructor(CC, DC, lC) {
            this.persistence = CC, this.auth = DC, this.userKey = lC;
            const {
              config: oC,
              name: aC
            } = this.auth;
            this.fullUserKey = LD(this.userKey, oC.apiKey, aC), this.fullPersistenceKey = LD("persistence", oC.apiKey, aC), this.boundEventHandler = DC._onStorageEvent.bind(DC), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(CC) {
            return this.persistence._set(this.fullUserKey, CC.toJSON())
          }
          async getCurrentUser() {
            const CC = await this.persistence._get(this.fullUserKey);
            return CC ? oD._fromJSON(this.auth, CC) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(CC) {
            if (this.persistence === CC) return;
            const DC = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = CC, DC ? this.setCurrentUser(DC) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(CC, DC) {
            let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!DC.length) return new vD(PD(KD), CC, lC);
            const oC = (await Promise.all(DC.map((async CC => {
              if (await CC._isAvailable()) return CC
            })))).filter((CC => CC));
            let aC = oC[0] || PD(KD);
            const PC = LD(lC, CC.config.apiKey, CC.name);
            let AC = null;
            for (const vC of DC) try {
              const DC = await vC._get(PC);
              if (DC) {
                const lC = oD._fromJSON(CC, DC);
                vC !== aC && (AC = lC), aC = vC;
                break
              }
            } catch (LC) {}
            const KC = oC.filter((CC => CC._shouldAllowMigration));
            return aC._shouldAllowMigration && KC.length ? (aC = KC[0], AC && await aC._set(PC, AC.toJSON()), await Promise.all(DC.map((async CC => {
              if (CC !== aC) try {
                await CC._remove(PC)
              } catch (LC) {}
            }))), new vD(aC, CC, lC)) : new vD(aC, CC, lC)
          }
        }

        function bD(CC) {
          const DC = CC.toLowerCase();
          if (DC.includes("opera/") || DC.includes("opr/") || DC.includes("opios/")) return "Opera";
          if (QD(DC)) return "IEMobile";
          if (DC.includes("msie") || DC.includes("trident/")) return "IE";
          if (DC.includes("edge/")) return "Edge";
          if (cD(DC)) return "Firefox";
          if (DC.includes("silk/")) return "Silk";
          if (yD(DC)) return "Blackberry";
          if (iD(DC)) return "Webos";
          if (hD(DC)) return "Safari";
          if ((DC.includes("chrome/") || kD(DC)) && !DC.includes("edge/")) return "Chrome";
          if (rD(DC)) return "Android";
          {
            const DC = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              lC = CC.match(DC);
            if (2 === (null === lC || void 0 === lC ? void 0 : lC.length)) return lC[1]
          }
          return "Other"
        }

        function cD() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, oC.P)();
          return /firefox\//i.test(CC)
        }

        function hD() {
          const CC = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, oC.P)()).toLowerCase();
          return CC.includes("safari/") && !CC.includes("chrome/") && !CC.includes("crios/") && !CC.includes("android")
        }

        function kD() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, oC.P)();
          return /crios\//i.test(CC)
        }

        function QD() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, oC.P)();
          return /iemobile/i.test(CC)
        }

        function rD() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, oC.P)();
          return /android/i.test(CC)
        }

        function yD() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, oC.P)();
          return /blackberry/i.test(CC)
        }

        function iD() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, oC.P)();
          return /webos/i.test(CC)
        }

        function XD() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, oC.P)();
          return /iphone|ipad|ipod/i.test(CC) || /macintosh/i.test(CC) && /mobile/i.test(CC)
        }

        function RD() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, oC.P)();
          return XD(CC) || rD(CC) || iD(CC) || yD(CC) || /windows phone/i.test(CC) || QD(CC)
        }

        function ED(CC) {
          let DC, lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (CC) {
            case "Browser":
              DC = bD((0, oC.P)());
              break;
            case "Worker":
              DC = `${bD((0,oC.P)())}-${CC}`;
              break;
            default:
              DC = CC
          }
          const PC = lC.length ? lC.join(",") : "FirebaseCore-web";
          return `${DC}/JsCore/${aC.c}/${PC}`
        }
        async function xD(CC, DC) {
          return tC(CC, "GET", "/v2/recaptchaConfig", qC(CC, DC))
        }

        function nD(CC) {
          return void 0 !== CC && void 0 !== CC.getResponse
        }

        function wD(CC) {
          return void 0 !== CC && void 0 !== CC.enterprise
        }
        class uD {
          constructor(CC) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === CC.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = CC.recaptchaKey.split("/")[3], this.emailPasswordEnabled = CC.recaptchaEnforcementState.some((CC => "EMAIL_PASSWORD_PROVIDER" === CC.provider && "OFF" !== CC.enforcementState))
          }
        }

        function jD(CC) {
          return new Promise(((DC, lC) => {
            const oC = document.createElement("script");
            oC.setAttribute("src", CC), oC.onload = DC, oC.onerror = CC => {
                const DC = xC("internal-error");
                DC.customData = CC, lC(DC)
              }, oC.type = "text/javascript", oC.charset = "UTF-8",
              function() {
                var CC, DC;
                return null !== (DC = null === (CC = document.getElementsByTagName("head")) || void 0 === CC ? void 0 : CC[0]) && void 0 !== DC ? DC : document
              }().appendChild(oC)
          }))
        }

        function SD(CC) {
          return `__${CC}${Math.floor(1e6*Math.random())}`
        }
        class BD {
          constructor(CC) {
            this.type = "recaptcha-enterprise", this.auth = TD(CC)
          }
          async verify() {
            let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function lC(DC, lC, oC) {
              const aC = window.grecaptcha;
              wD(aC) ? aC.enterprise.ready((() => {
                aC.enterprise.execute(DC, {
                  action: CC
                }).then((CC => {
                  lC(CC)
                })).catch((() => {
                  lC("NO_RECAPTCHA")
                }))
              })) : oC(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((CC, oC) => {
              (async function(CC) {
                if (!DC) {
                  if (null == CC.tenantId && null != CC._agentRecaptchaConfig) return CC._agentRecaptchaConfig.siteKey;
                  if (null != CC.tenantId && void 0 !== CC._tenantRecaptchaConfigs[CC.tenantId]) return CC._tenantRecaptchaConfigs[CC.tenantId].siteKey
                }
                return new Promise((async (DC, lC) => {
                  xD(CC, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((oC => {
                    if (void 0 !== oC.recaptchaKey) {
                      const lC = new uD(oC);
                      return null == CC.tenantId ? CC._agentRecaptchaConfig = lC : CC._tenantRecaptchaConfigs[CC.tenantId] = lC, DC(lC.siteKey)
                    }
                    lC(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((CC => {
                    lC(CC)
                  }))
                }))
              })(this.auth).then((aC => {
                if (!DC && wD(window.grecaptcha)) lC(aC, CC, oC);
                else {
                  if ("undefined" === typeof window) return void oC(new Error("RecaptchaVerifier is only supported in browser"));
                  jD("https://www.google.com/recaptcha/enterprise.js?render=" + aC).then((() => {
                    lC(aC, CC, oC)
                  })).catch((CC => {
                    oC(CC)
                  }))
                }
              })).catch((CC => {
                oC(CC)
              }))
            }))
          }
        }
        async function sD(CC, DC, lC) {
          let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const aC = new BD(CC);
          let PC;
          try {
            PC = await aC.verify(lC)
          } catch (KC) {
            PC = await aC.verify(lC, !0)
          }
          const AC = Object.assign({}, DC);
          return oC ? Object.assign(AC, {
            captchaResp: PC
          }) : Object.assign(AC, {
            captchaResponse: PC
          }), Object.assign(AC, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(AC, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), AC
        }
        class ZD {
          constructor(CC) {
            this.auth = CC, this.queue = []
          }
          pushCallback(CC, DC) {
            const lC = DC => new Promise(((lC, oC) => {
              try {
                lC(CC(DC))
              } catch (aC) {
                oC(aC)
              }
            }));
            lC.onAbort = DC, this.queue.push(lC);
            const oC = this.queue.length - 1;
            return () => {
              this.queue[oC] = () => Promise.resolve()
            }
          }
          async runMiddleware(CC) {
            if (this.auth.currentUser === CC) return;
            const DC = [];
            try {
              for (const lC of this.queue) await lC(CC), lC.onAbort && DC.push(lC.onAbort)
            } catch (lC) {
              DC.reverse();
              for (const CC of DC) try {
                CC()
              } catch (oC) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === lC || void 0 === lC ? void 0 : lC.message
              })
            }
          }
        }
        class UD {
          constructor(CC, DC, lC, oC) {
            this.app = CC, this.heartbeatServiceProvider = DC, this.appCheckServiceProvider = lC, this.config = oC, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new dD(this), this.idTokenSubscription = new dD(this), this.beforeStateQueue = new ZD(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = yC, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = CC.name, this.clientVersion = oC.sdkClientVersion
          }
          _initializeWithPersistence(CC, DC) {
            return DC && (this._popupRedirectResolver = PD(DC)), this._initializationPromise = this.queue((async () => {
              var lC, oC;
              if (!this._deleted && (this.persistenceManager = await vD.create(this, CC), !this._deleted)) {
                if (null === (lC = this._popupRedirectResolver) || void 0 === lC ? void 0 : lC._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (aC) {}
                await this.initializeCurrentUser(DC), this.lastNotifiedUid = (null === (oC = this.currentUser) || void 0 === oC ? void 0 : oC.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const CC = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || CC ? this.currentUser && CC && this.currentUser.uid === CC.uid ? (this._currentUser._assign(CC), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(CC, !0) : void 0
          }
          async initializeCurrentUser(CC) {
            var DC;
            const lC = await this.assertedPersistence.getCurrentUser();
            let oC = lC,
              aC = !1;
            if (CC && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const lC = null === (DC = this.redirectUser) || void 0 === DC ? void 0 : DC._redirectEventId,
                PC = null === oC || void 0 === oC ? void 0 : oC._redirectEventId,
                AC = await this.tryRedirectSignIn(CC);
              lC && lC !== PC || !(null === AC || void 0 === AC ? void 0 : AC.user) || (oC = AC.user, aC = !0)
            }
            if (!oC) return this.directlySetCurrentUser(null);
            if (!oC._redirectEventId) {
              if (aC) try {
                await this.beforeStateQueue.runMiddleware(oC)
              } catch (PC) {
                oC = lC, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(PC)))
              }
              return oC ? this.reloadAndSetCurrentUserOrClear(oC) : this.directlySetCurrentUser(null)
            }
            return jC(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === oC._redirectEventId ? this.directlySetCurrentUser(oC) : this.reloadAndSetCurrentUserOrClear(oC)
          }
          async tryRedirectSignIn(CC) {
            let DC = null;
            try {
              DC = await this._popupRedirectResolver._completeRedirectFn(this, CC, !0)
            } catch (lC) {
              await this._setRedirectUser(null)
            }
            return DC
          }
          async reloadAndSetCurrentUserOrClear(CC) {
            try {
              await pC(CC)
            } catch (DC) {
              if ("auth/network-request-failed" !== (null === DC || void 0 === DC ? void 0 : DC.code)) return this.directlySetCurrentUser(null)
            }
            return this.directlySetCurrentUser(CC)
          }
          useDeviceLanguage() {
            this.languageCode = function() {
              if ("undefined" === typeof navigator) return null;
              const CC = navigator;
              return CC.languages && CC.languages[0] || CC.language || null
            }()
          }
          async _delete() {
            this._deleted = !0
          }
          async updateCurrentUser(CC) {
            const DC = CC ? (0, oC.O)(CC) : null;
            return DC && jC(DC.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(DC && DC._clone(this))
          }
          async _updateCurrentUser(CC) {
            let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return CC && jC(this.tenantId === CC.tenantId, this, "tenant-id-mismatch"), DC || await this.beforeStateQueue.runMiddleware(CC), this.queue((async () => {
              await this.directlySetCurrentUser(CC), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(CC) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(PD(CC))
            }))
          }
          async initializeRecaptchaConfig() {
            const CC = await xD(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              DC = new uD(CC);
            if (null == this.tenantId ? this._agentRecaptchaConfig = DC : this._tenantRecaptchaConfigs[this.tenantId] = DC, DC.emailPasswordEnabled) {
              new BD(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(CC) {
            this._errorFactory = new oC.f("auth", "Firebase", CC())
          }
          onAuthStateChanged(CC, DC, lC) {
            return this.registerStateListener(this.authStateSubscription, CC, DC, lC)
          }
          beforeAuthStateChanged(CC, DC) {
            return this.beforeStateQueue.pushCallback(CC, DC)
          }
          onIdTokenChanged(CC, DC, lC) {
            return this.registerStateListener(this.idTokenSubscription, CC, DC, lC)
          }
          toJSON() {
            var CC;
            return {
              apiKey: this.config.apiKey,
              authDomain: this.config.authDomain,
              appName: this.name,
              currentUser: null === (CC = this._currentUser) || void 0 === CC ? void 0 : CC.toJSON()
            }
          }
          async _setRedirectUser(CC, DC) {
            const lC = await this.getOrInitRedirectPersistenceManager(DC);
            return null === CC ? lC.removeCurrentUser() : lC.setCurrentUser(CC)
          }
          async getOrInitRedirectPersistenceManager(CC) {
            if (!this.redirectPersistenceManager) {
              const DC = CC && PD(CC) || this._popupRedirectResolver;
              jC(DC, this, "argument-error"), this.redirectPersistenceManager = await vD.create(this, [PD(DC._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(CC) {
            var DC, lC;
            return this._isInitialized && await this.queue((async () => {})), (null === (DC = this._currentUser) || void 0 === DC ? void 0 : DC._redirectEventId) === CC ? this._currentUser : (null === (lC = this.redirectUser) || void 0 === lC ? void 0 : lC._redirectEventId) === CC ? this.redirectUser : null
          }
          async _persistUserIfCurrent(CC) {
            if (CC === this.currentUser) return this.queue((async () => this.directlySetCurrentUser(CC)))
          }
          _notifyListenersIfCurrent(CC) {
            CC === this.currentUser && this.notifyAuthListeners()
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
            var CC, DC;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const lC = null !== (DC = null === (CC = this.currentUser) || void 0 === CC ? void 0 : CC.uid) && void 0 !== DC ? DC : null;
            this.lastNotifiedUid !== lC && (this.lastNotifiedUid = lC, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(CC, DC, lC, oC) {
            if (this._deleted) return () => {};
            const aC = "function" === typeof DC ? DC : DC.next.bind(DC),
              PC = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return jC(PC, this, "internal-error"), PC.then((() => aC(this.currentUser))), "function" === typeof DC ? CC.addObserver(DC, lC, oC) : CC.addObserver(DC)
          }
          async directlySetCurrentUser(CC) {
            this.currentUser && this.currentUser !== CC && this._currentUser._stopProactiveRefresh(), CC && this.isProactiveRefreshEnabled && CC._startProactiveRefresh(), this.currentUser = CC, CC ? await this.assertedPersistence.setCurrentUser(CC) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(CC) {
            return this.operations = this.operations.then(CC, CC), this.operations
          }
          get assertedPersistence() {
            return jC(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(CC) {
            CC && !this.frameworks.includes(CC) && (this.frameworks.push(CC), this.frameworks.sort(), this.clientVersion = ED(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var CC;
            const DC = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (DC["X-Firebase-gmpid"] = this.app.options.appId);
            const lC = await (null === (CC = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === CC ? void 0 : CC.getHeartbeatsHeader());
            lC && (DC["X-Firebase-Client"] = lC);
            const oC = await this._getAppCheckToken();
            return oC && (DC["X-Firebase-AppCheck"] = oC), DC
          }
          async _getAppCheckToken() {
            var CC;
            const DC = await (null === (CC = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === CC ? void 0 : CC.getToken());
            return (null === DC || void 0 === DC ? void 0 : DC.error) && function(CC) {
              if (XC.logLevel <= AC.b.WARN) {
                for (var DC = arguments.length, lC = new Array(DC > 1 ? DC - 1 : 0), oC = 1; oC < DC; oC++) lC[oC - 1] = arguments[oC];
                XC.warn(`Auth (${aC.c}): ${CC}`, ...lC)
              }
            }(`Error while retrieving App Check token: ${DC.error}`), null === DC || void 0 === DC ? void 0 : DC.token
          }
        }

        function TD(CC) {
          return (0, oC.O)(CC)
        }
        class dD {
          constructor(CC) {
            this.auth = CC, this.observer = null, this.addObserver = (0, oC.w)((CC => this.observer = CC))
          }
          get next() {
            return jC(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function MD(CC, DC) {
          const lC = (0, aC.p)(CC, "auth");
          if (lC.isInitialized()) {
            const CC = lC.getImmediate(),
              aC = lC.getOptions();
            if ((0, oC.A)(aC, null !== DC && void 0 !== DC ? DC : {})) return CC;
            EC(CC, "already-initialized")
          }
          return lC.initialize({
            options: DC
          })
        }

        function ID(CC, DC, lC) {
          const oC = TD(CC);
          jC(oC._canInitEmulator, oC, "emulator-config-failed"), jC(/^https?:\/\//.test(DC), oC, "invalid-emulator-scheme");
          const aC = !!(null === lC || void 0 === lC ? void 0 : lC.disableWarnings),
            PC = eD(DC),
            {
              host: AC,
              port: KC
            } = function(CC) {
              const DC = eD(CC),
                lC = /(\/\/)?([^?#/]+)/.exec(CC.substr(DC.length));
              if (!lC) return {
                host: "",
                port: null
              };
              const oC = lC[2].split("@").pop() || "",
                aC = /^(\[[^\]]+\])(:|$)/.exec(oC);
              if (aC) {
                const CC = aC[1];
                return {
                  host: CC,
                  port: qD(oC.substr(CC.length + 1))
                }
              } {
                const [CC, DC] = oC.split(":");
                return {
                  host: CC,
                  port: qD(DC)
                }
              }
            }(DC),
            LC = null === KC ? "" : `:${KC}`;
          oC.config.emulator = {
            url: `${PC}//${AC}${LC}/`
          }, oC.settings.appVerificationDisabledForTesting = !0, oC.emulatorConfig = Object.freeze({
            host: AC,
            port: KC,
            protocol: PC.replace(":", ""),
            options: Object.freeze({
              disableWarnings: aC
            })
          }), aC || function() {
            function CC() {
              const CC = document.createElement("p"),
                DC = CC.style;
              CC.innerText = "Running in emulator mode. Do not use with production credentials.", DC.position = "fixed", DC.width = "100%", DC.backgroundColor = "#ffffff", DC.border = ".1em solid #000000", DC.color = "#b50000", DC.bottom = "0px", DC.left = "0px", DC.margin = "0px", DC.zIndex = "10000", DC.textAlign = "center", CC.classList.add("firebase-emulator-warning"), document.body.appendChild(CC)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", CC) : CC())
          }()
        }

        function eD(CC) {
          const DC = CC.indexOf(":");
          return DC < 0 ? "" : CC.substr(0, DC + 1)
        }

        function qD(CC) {
          if (!CC) return null;
          const DC = Number(CC);
          return isNaN(DC) ? null : DC
        }
        class tD {
          constructor(CC, DC) {
            this.providerId = CC, this.signInMethod = DC
          }
          toJSON() {
            return SC("not implemented")
          }
          _getIdTokenResponse(CC) {
            return SC("not implemented")
          }
          _linkToIdToken(CC, DC) {
            return SC("not implemented")
          }
          _getReauthenticationResolver(CC) {
            return SC("not implemented")
          }
        }
        async function FD(CC, DC) {
          return tC(CC, "POST", "/v1/accounts:resetPassword", qC(CC, DC))
        }
        async function JD(CC, DC) {
          return tC(CC, "POST", "/v1/accounts:update", DC)
        }
        async function OD(CC, DC) {
          return JC(CC, "POST", "/v1/accounts:signInWithPassword", qC(CC, DC))
        }
        async function VD(CC, DC) {
          return tC(CC, "POST", "/v1/accounts:sendOobCode", qC(CC, DC))
        }
        async function HD(CC, DC) {
          return VD(CC, DC)
        }
        async function WD(CC, DC) {
          return VD(CC, DC)
        }
        class mD extends tD {
          constructor(CC, DC, lC) {
            let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", lC), this._email = CC, this._password = DC, this._tenantId = oC
          }
          static _fromEmailAndPassword(CC, DC) {
            return new mD(CC, DC, "password")
          }
          static _fromEmailAndCode(CC, DC) {
            return new mD(CC, DC, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
          }
          toJSON() {
            return {
              email: this._email,
              password: this._password,
              signInMethod: this.signInMethod,
              tenantId: this._tenantId
            }
          }
          static fromJSON(CC) {
            const DC = "string" === typeof CC ? JSON.parse(CC) : CC;
            if ((null === DC || void 0 === DC ? void 0 : DC.email) && (null === DC || void 0 === DC ? void 0 : DC.password)) {
              if ("password" === DC.signInMethod) return this._fromEmailAndPassword(DC.email, DC.password);
              if ("emailLink" === DC.signInMethod) return this._fromEmailAndCode(DC.email, DC.password, DC.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(CC) {
            var DC;
            switch (this.signInMethod) {
              case "password":
                const lC = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (DC = CC._getRecaptchaConfig()) || void 0 === DC ? void 0 : DC.emailPasswordEnabled) {
                  const DC = await sD(CC, lC, "signInWithPassword");
                  return OD(CC, DC)
                }
                return OD(CC, lC).catch((async DC => {
                  if ("auth/missing-recaptcha-token" === DC.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const DC = await sD(CC, lC, "signInWithPassword");
                    return OD(CC, DC)
                  }
                  return Promise.reject(DC)
                }));
              case "emailLink":
                return async function(CC, DC) {
                  return JC(CC, "POST", "/v1/accounts:signInWithEmailLink", qC(CC, DC))
                }(CC, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                EC(CC, "internal-error")
            }
          }
          async _linkToIdToken(CC, DC) {
            switch (this.signInMethod) {
              case "password":
                return JD(CC, {
                  idToken: DC,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(CC, DC) {
                  return JC(CC, "POST", "/v1/accounts:signInWithEmailLink", qC(CC, DC))
                }(CC, {
                  idToken: DC,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                EC(CC, "internal-error")
            }
          }
          _getReauthenticationResolver(CC) {
            return this._getIdTokenResponse(CC)
          }
        }
        async function fD(CC, DC) {
          return JC(CC, "POST", "/v1/accounts:signInWithIdp", qC(CC, DC))
        }
        class GD extends tD {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(CC) {
            const DC = new GD(CC.providerId, CC.signInMethod);
            return CC.idToken || CC.accessToken ? (CC.idToken && (DC.idToken = CC.idToken), CC.accessToken && (DC.accessToken = CC.accessToken), CC.nonce && !CC.pendingToken && (DC.nonce = CC.nonce), CC.pendingToken && (DC.pendingToken = CC.pendingToken)) : CC.oauthToken && CC.oauthTokenSecret ? (DC.accessToken = CC.oauthToken, DC.secret = CC.oauthTokenSecret) : EC("argument-error"), DC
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
          static fromJSON(CC) {
            const DC = "string" === typeof CC ? JSON.parse(CC) : CC,
              {
                providerId: lC,
                signInMethod: oC
              } = DC,
              aC = PC(DC, ["providerId", "signInMethod"]);
            if (!lC || !oC) return null;
            const AC = new GD(lC, oC);
            return AC.idToken = aC.idToken || void 0, AC.accessToken = aC.accessToken || void 0, AC.secret = aC.secret, AC.nonce = aC.nonce, AC.pendingToken = aC.pendingToken || null, AC
          }
          _getIdTokenResponse(CC) {
            return fD(CC, this.buildRequest())
          }
          _linkToIdToken(CC, DC) {
            const lC = this.buildRequest();
            return lC.idToken = DC, fD(CC, lC)
          }
          _getReauthenticationResolver(CC) {
            const DC = this.buildRequest();
            return DC.autoCreate = !1, fD(CC, DC)
          }
          buildRequest() {
            const CC = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) CC.pendingToken = this.pendingToken;
            else {
              const DC = {};
              this.idToken && (DC.id_token = this.idToken), this.accessToken && (DC.access_token = this.accessToken), this.secret && (DC.oauth_token_secret = this.secret), DC.providerId = this.providerId, this.nonce && !this.pendingToken && (DC.nonce = this.nonce), CC.postBody = (0, oC.jb)(DC)
            }
            return CC
          }
        }
        const gD = {
          USER_NOT_FOUND: "user-not-found"
        };
        class zD extends tD {
          constructor(CC) {
            super("phone", "phone"), this.params = CC
          }
          static _fromVerification(CC, DC) {
            return new zD({
              verificationId: CC,
              verificationCode: DC
            })
          }
          static _fromTokenResponse(CC, DC) {
            return new zD({
              phoneNumber: CC,
              temporaryProof: DC
            })
          }
          _getIdTokenResponse(CC) {
            return async function(CC, DC) {
              return JC(CC, "POST", "/v1/accounts:signInWithPhoneNumber", qC(CC, DC))
            }(CC, this._makeVerificationRequest())
          }
          _linkToIdToken(CC, DC) {
            return async function(CC, DC) {
              const lC = await JC(CC, "POST", "/v1/accounts:signInWithPhoneNumber", qC(CC, DC));
              if (lC.temporaryProof) throw HC(CC, "account-exists-with-different-credential", lC);
              return lC
            }(CC, Object.assign({
              idToken: DC
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(CC) {
            return async function(CC, DC) {
              return JC(CC, "POST", "/v1/accounts:signInWithPhoneNumber", qC(CC, Object.assign(Object.assign({}, DC), {
                operation: "REAUTH"
              })), gD)
            }(CC, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: CC,
              phoneNumber: DC,
              verificationId: lC,
              verificationCode: oC
            } = this.params;
            return CC && DC ? {
              temporaryProof: CC,
              phoneNumber: DC
            } : {
              sessionInfo: lC,
              code: oC
            }
          }
          toJSON() {
            const CC = {
              providerId: this.providerId
            };
            return this.params.phoneNumber && (CC.phoneNumber = this.params.phoneNumber), this.params.temporaryProof && (CC.temporaryProof = this.params.temporaryProof), this.params.verificationCode && (CC.verificationCode = this.params.verificationCode), this.params.verificationId && (CC.verificationId = this.params.verificationId), CC
          }
          static fromJSON(CC) {
            "string" === typeof CC && (CC = JSON.parse(CC));
            const {
              verificationId: DC,
              verificationCode: lC,
              phoneNumber: oC,
              temporaryProof: aC
            } = CC;
            return lC || DC || oC || aC ? new zD({
              verificationId: DC,
              verificationCode: lC,
              phoneNumber: oC,
              temporaryProof: aC
            }) : null
          }
        }
        class YD {
          constructor(CC) {
            var DC, lC, aC, PC, AC, KC;
            const LC = (0, oC.fb)((0, oC.D)(CC)),
              vC = null !== (DC = LC.apiKey) && void 0 !== DC ? DC : null,
              bC = null !== (lC = LC.oobCode) && void 0 !== lC ? lC : null,
              cC = function(CC) {
                switch (CC) {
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
              }(null !== (aC = LC.mode) && void 0 !== aC ? aC : null);
            jC(vC && bC && cC, "argument-error"), this.apiKey = vC, this.operation = cC, this.code = bC, this.continueUrl = null !== (PC = LC.continueUrl) && void 0 !== PC ? PC : null, this.languageCode = null !== (AC = LC.languageCode) && void 0 !== AC ? AC : null, this.tenantId = null !== (KC = LC.tenantId) && void 0 !== KC ? KC : null
          }
          static parseLink(CC) {
            const DC = function(CC) {
              const DC = (0, oC.fb)((0, oC.D)(CC)).link,
                lC = DC ? (0, oC.fb)((0, oC.D)(DC)).deep_link_id : null,
                aC = (0, oC.fb)((0, oC.D)(CC)).deep_link_id;
              return (aC ? (0, oC.fb)((0, oC.D)(aC)).link : null) || aC || lC || DC || CC
            }(CC);
            try {
              return new YD(DC)
            } catch (lC) {
              return null
            }
          }
        }

        function ND(CC) {
          return YD.parseLink(CC)
        }
        class pD {
          constructor() {
            this.providerId = pD.PROVIDER_ID
          }
          static credential(CC, DC) {
            return mD._fromEmailAndPassword(CC, DC)
          }
          static credentialWithLink(CC, DC) {
            const lC = YD.parseLink(DC);
            return jC(lC, "argument-error"), mD._fromEmailAndCode(CC, lC.code, lC.tenantId)
          }
        }
        pD.PROVIDER_ID = "password", pD.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", pD.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class Cl {
          constructor(CC) {
            this.providerId = CC, this.defaultLanguageCode = null, this.customParameters = {}
          }
          setDefaultLanguage(CC) {
            this.defaultLanguageCode = CC
          }
          setCustomParameters(CC) {
            return this.customParameters = CC, this
          }
          getCustomParameters() {
            return this.customParameters
          }
        }
        class Dl extends Cl {
          constructor() {
            super(...arguments), this.scopes = []
          }
          addScope(CC) {
            return this.scopes.includes(CC) || this.scopes.push(CC), this
          }
          getScopes() {
            return [...this.scopes]
          }
        }
        class ll extends Dl {
          static credentialFromJSON(CC) {
            const DC = "string" === typeof CC ? JSON.parse(CC) : CC;
            return jC("providerId" in DC && "signInMethod" in DC, "argument-error"), GD._fromParams(DC)
          }
          credential(CC) {
            return this._credential(Object.assign(Object.assign({}, CC), {
              nonce: CC.rawNonce
            }))
          }
          _credential(CC) {
            return jC(CC.idToken || CC.accessToken, "argument-error"), GD._fromParams(Object.assign(Object.assign({}, CC), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(CC) {
            return ll.oauthCredentialFromTaggedObject(CC)
          }
          static credentialFromError(CC) {
            return ll.oauthCredentialFromTaggedObject(CC.customData || {})
          }
          static oauthCredentialFromTaggedObject(CC) {
            let {
              _tokenResponse: DC
            } = CC;
            if (!DC) return null;
            const {
              oauthIdToken: lC,
              oauthAccessToken: oC,
              oauthTokenSecret: aC,
              pendingToken: PC,
              nonce: AC,
              providerId: KC
            } = DC;
            if (!oC && !aC && !lC && !PC) return null;
            if (!KC) return null;
            try {
              return new ll(KC)._credential({
                idToken: lC,
                accessToken: oC,
                nonce: AC,
                pendingToken: PC
              })
            } catch (LC) {
              return null
            }
          }
        }
        class ol extends Dl {
          constructor() {
            super("facebook.com")
          }
          static credential(CC) {
            return GD._fromParams({
              providerId: ol.PROVIDER_ID,
              signInMethod: ol.FACEBOOK_SIGN_IN_METHOD,
              accessToken: CC
            })
          }
          static credentialFromResult(CC) {
            return ol.credentialFromTaggedObject(CC)
          }
          static credentialFromError(CC) {
            return ol.credentialFromTaggedObject(CC.customData || {})
          }
          static credentialFromTaggedObject(CC) {
            let {
              _tokenResponse: DC
            } = CC;
            if (!DC || !("oauthAccessToken" in DC)) return null;
            if (!DC.oauthAccessToken) return null;
            try {
              return ol.credential(DC.oauthAccessToken)
            } catch (lC) {
              return null
            }
          }
        }
        ol.FACEBOOK_SIGN_IN_METHOD = "facebook.com", ol.PROVIDER_ID = "facebook.com";
        class al extends Dl {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(CC, DC) {
            return GD._fromParams({
              providerId: al.PROVIDER_ID,
              signInMethod: al.GOOGLE_SIGN_IN_METHOD,
              idToken: CC,
              accessToken: DC
            })
          }
          static credentialFromResult(CC) {
            return al.credentialFromTaggedObject(CC)
          }
          static credentialFromError(CC) {
            return al.credentialFromTaggedObject(CC.customData || {})
          }
          static credentialFromTaggedObject(CC) {
            let {
              _tokenResponse: DC
            } = CC;
            if (!DC) return null;
            const {
              oauthIdToken: lC,
              oauthAccessToken: oC
            } = DC;
            if (!lC && !oC) return null;
            try {
              return al.credential(lC, oC)
            } catch (aC) {
              return null
            }
          }
        }
        al.GOOGLE_SIGN_IN_METHOD = "google.com", al.PROVIDER_ID = "google.com";
        class Pl extends Dl {
          constructor() {
            super("github.com")
          }
          static credential(CC) {
            return GD._fromParams({
              providerId: Pl.PROVIDER_ID,
              signInMethod: Pl.GITHUB_SIGN_IN_METHOD,
              accessToken: CC
            })
          }
          static credentialFromResult(CC) {
            return Pl.credentialFromTaggedObject(CC)
          }
          static credentialFromError(CC) {
            return Pl.credentialFromTaggedObject(CC.customData || {})
          }
          static credentialFromTaggedObject(CC) {
            let {
              _tokenResponse: DC
            } = CC;
            if (!DC || !("oauthAccessToken" in DC)) return null;
            if (!DC.oauthAccessToken) return null;
            try {
              return Pl.credential(DC.oauthAccessToken)
            } catch (lC) {
              return null
            }
          }
        }
        Pl.GITHUB_SIGN_IN_METHOD = "github.com", Pl.PROVIDER_ID = "github.com";
        class Al extends tD {
          constructor(CC, DC) {
            super(CC, CC), this.pendingToken = DC
          }
          _getIdTokenResponse(CC) {
            return fD(CC, this.buildRequest())
          }
          _linkToIdToken(CC, DC) {
            const lC = this.buildRequest();
            return lC.idToken = DC, fD(CC, lC)
          }
          _getReauthenticationResolver(CC) {
            const DC = this.buildRequest();
            return DC.autoCreate = !1, fD(CC, DC)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(CC) {
            const DC = "string" === typeof CC ? JSON.parse(CC) : CC,
              {
                providerId: lC,
                signInMethod: oC,
                pendingToken: aC
              } = DC;
            return lC && oC && aC && lC === oC ? new Al(lC, aC) : null
          }
          static _create(CC, DC) {
            return new Al(CC, DC)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class Kl extends Cl {
          constructor(CC) {
            jC(CC.startsWith("saml."), "argument-error"), super(CC)
          }
          static credentialFromResult(CC) {
            return Kl.samlCredentialFromTaggedObject(CC)
          }
          static credentialFromError(CC) {
            return Kl.samlCredentialFromTaggedObject(CC.customData || {})
          }
          static credentialFromJSON(CC) {
            const DC = Al.fromJSON(CC);
            return jC(DC, "argument-error"), DC
          }
          static samlCredentialFromTaggedObject(CC) {
            let {
              _tokenResponse: DC
            } = CC;
            if (!DC) return null;
            const {
              pendingToken: lC,
              providerId: oC
            } = DC;
            if (!lC || !oC) return null;
            try {
              return Al._create(oC, lC)
            } catch (aC) {
              return null
            }
          }
        }
        class Ll extends Dl {
          constructor() {
            super("twitter.com")
          }
          static credential(CC, DC) {
            return GD._fromParams({
              providerId: Ll.PROVIDER_ID,
              signInMethod: Ll.TWITTER_SIGN_IN_METHOD,
              oauthToken: CC,
              oauthTokenSecret: DC
            })
          }
          static credentialFromResult(CC) {
            return Ll.credentialFromTaggedObject(CC)
          }
          static credentialFromError(CC) {
            return Ll.credentialFromTaggedObject(CC.customData || {})
          }
          static credentialFromTaggedObject(CC) {
            let {
              _tokenResponse: DC
            } = CC;
            if (!DC) return null;
            const {
              oauthAccessToken: lC,
              oauthTokenSecret: oC
            } = DC;
            if (!lC || !oC) return null;
            try {
              return Ll.credential(lC, oC)
            } catch (aC) {
              return null
            }
          }
        }
        async function vl(CC, DC) {
          return JC(CC, "POST", "/v1/accounts:signUp", qC(CC, DC))
        }
        Ll.TWITTER_SIGN_IN_METHOD = "twitter.com", Ll.PROVIDER_ID = "twitter.com";
        class bl {
          constructor(CC) {
            this.user = CC.user, this.providerId = CC.providerId, this._tokenResponse = CC._tokenResponse, this.operationType = CC.operationType
          }
          static async _fromIdTokenResponse(CC, DC, lC) {
            let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const aC = await oD._fromIdTokenResponse(CC, lC, oC),
              PC = cl(lC);
            return new bl({
              user: aC,
              providerId: PC,
              _tokenResponse: lC,
              operationType: DC
            })
          }
          static async _forOperation(CC, DC, lC) {
            await CC._updateTokensIfNecessary(lC, !0);
            const oC = cl(lC);
            return new bl({
              user: CC,
              providerId: oC,
              _tokenResponse: lC,
              operationType: DC
            })
          }
        }

        function cl(CC) {
          return CC.providerId ? CC.providerId : "phoneNumber" in CC ? "phone" : null
        }
        async function hl(CC) {
          var DC;
          const lC = TD(CC);
          if (await lC._initializationPromise, null === (DC = lC.currentUser) || void 0 === DC ? void 0 : DC.isAnonymous) return new bl({
            user: lC.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const oC = await vl(lC, {
              returnSecureToken: !0
            }),
            aC = await bl._fromIdTokenResponse(lC, "signIn", oC, !0);
          return await lC._updateCurrentUser(aC.user), aC
        }
        class kl extends oC.i {
          constructor(CC, DC, lC, oC) {
            var aC;
            super(DC.code, DC.message), this.operationType = lC, this.user = oC, Object.setPrototypeOf(this, kl.prototype), this.customData = {
              appName: CC.name,
              tenantId: null !== (aC = CC.tenantId) && void 0 !== aC ? aC : void 0,
              _serverResponse: DC.customData._serverResponse,
              operationType: lC
            }
          }
          static _fromErrorAndOperation(CC, DC, lC, oC) {
            return new kl(CC, DC, lC, oC)
          }
        }

        function Ql(CC, DC, lC, oC) {
          return ("reauthenticate" === DC ? lC._getReauthenticationResolver(CC) : lC._getIdTokenResponse(CC)).catch((lC => {
            if ("auth/multi-factor-auth-required" === lC.code) throw kl._fromErrorAndOperation(CC, lC, DC, oC);
            throw lC
          }))
        }

        function rl(CC) {
          return new Set(CC.map((CC => {
            let {
              providerId: DC
            } = CC;
            return DC
          })).filter((CC => !!CC)))
        }
        async function yl(CC, DC) {
          const lC = (0, oC.O)(CC);
          await Xl(!0, lC, DC);
          const {
            providerUserInfo: aC
          } = await async function(CC, DC) {
            return tC(CC, "POST", "/v1/accounts:update", DC)
          }(lC.auth, {
            idToken: await lC.getIdToken(),
            deleteProvider: [DC]
          }), PC = rl(aC || []);
          return lC.providerData = lC.providerData.filter((CC => PC.has(CC.providerId))), PC.has("phone") || (lC.phoneNumber = null), await lC.auth._persistUserIfCurrent(lC), lC
        }
        async function il(CC, DC) {
          let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const oC = await zC(CC, DC._linkToIdToken(CC.auth, await CC.getIdToken()), lC);
          return bl._forOperation(CC, "link", oC)
        }
        async function Xl(CC, DC, lC) {
          await pC(DC);
          const oC = !1 === CC ? "provider-already-linked" : "no-such-provider";
          jC(rl(DC.providerData).has(lC) === CC, DC.auth, oC)
        }
        async function Rl(CC, DC) {
          let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: oC
          } = CC, aC = "reauthenticate";
          try {
            const PC = await zC(CC, Ql(oC, aC, DC, CC), lC);
            jC(PC.idToken, oC, "internal-error");
            const AC = gC(PC.idToken);
            jC(AC, oC, "internal-error");
            const {
              sub: KC
            } = AC;
            return jC(CC.uid === KC, oC, "user-mismatch"), bl._forOperation(CC, aC, PC)
          } catch (PC) {
            throw "auth/user-not-found" === (null === PC || void 0 === PC ? void 0 : PC.code) && EC(oC, "user-mismatch"), PC
          }
        }
        async function El(CC, DC) {
          let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const oC = "signIn",
            aC = await Ql(CC, oC, DC),
            PC = await bl._fromIdTokenResponse(CC, oC, aC);
          return lC || await CC._updateCurrentUser(PC.user), PC
        }
        async function xl(CC, DC) {
          return El(TD(CC), DC)
        }
        async function nl(CC, DC) {
          const lC = (0, oC.O)(CC);
          return await Xl(!1, lC, DC.providerId), il(lC, DC)
        }
        async function wl(CC, DC) {
          return Rl((0, oC.O)(CC), DC)
        }
        async function ul(CC, DC) {
          const lC = TD(CC),
            oC = await async function(CC, DC) {
              return JC(CC, "POST", "/v1/accounts:signInWithCustomToken", qC(CC, DC))
            }(lC, {
              token: DC,
              returnSecureToken: !0
            }), aC = await bl._fromIdTokenResponse(lC, "signIn", oC);
          return await lC._updateCurrentUser(aC.user), aC
        }
        class jl {
          constructor(CC, DC) {
            this.factorId = CC, this.uid = DC.mfaEnrollmentId, this.enrollmentTime = new Date(DC.enrolledAt).toUTCString(), this.displayName = DC.displayName
          }
          static _fromServerResponse(CC, DC) {
            return "phoneInfo" in DC ? Sl._fromServerResponse(CC, DC) : "totpInfo" in DC ? Bl._fromServerResponse(CC, DC) : EC(CC, "internal-error")
          }
        }
        class Sl extends jl {
          constructor(CC) {
            super("phone", CC), this.phoneNumber = CC.phoneInfo
          }
          static _fromServerResponse(CC, DC) {
            return new Sl(DC)
          }
        }
        class Bl extends jl {
          constructor(CC) {
            super("totp", CC)
          }
          static _fromServerResponse(CC, DC) {
            return new Bl(DC)
          }
        }

        function sl(CC, DC, lC) {
          var oC;
          jC((null === (oC = lC.url) || void 0 === oC ? void 0 : oC.length) > 0, CC, "invalid-continue-uri"), jC("undefined" === typeof lC.dynamicLinkDomain || lC.dynamicLinkDomain.length > 0, CC, "invalid-dynamic-link-domain"), DC.continueUrl = lC.url, DC.dynamicLinkDomain = lC.dynamicLinkDomain, DC.canHandleCodeInApp = lC.handleCodeInApp, lC.iOS && (jC(lC.iOS.bundleId.length > 0, CC, "missing-ios-bundle-id"), DC.iOSBundleId = lC.iOS.bundleId), lC.android && (jC(lC.android.packageName.length > 0, CC, "missing-android-pkg-name"), DC.androidInstallApp = lC.android.installApp, DC.androidMinimumVersionCode = lC.android.minimumVersion, DC.androidPackageName = lC.android.packageName)
        }
        async function Zl(CC, DC, lC) {
          var oC;
          const aC = TD(CC),
            PC = {
              requestType: "PASSWORD_RESET",
              email: DC,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (oC = aC._getRecaptchaConfig()) || void 0 === oC ? void 0 : oC.emailPasswordEnabled) {
            const CC = await sD(aC, PC, "getOobCode", !0);
            lC && sl(aC, CC, lC), await HD(aC, CC)
          } else lC && sl(aC, PC, lC), await HD(aC, PC).catch((async CC => {
            if ("auth/missing-recaptcha-token" !== CC.code) return Promise.reject(CC);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const CC = await sD(aC, PC, "getOobCode", !0);
              lC && sl(aC, CC, lC), await HD(aC, CC)
            }
          }))
        }
        async function Ul(CC, DC, lC) {
          await FD((0, oC.O)(CC), {
            oobCode: DC,
            newPassword: lC
          })
        }
        async function Tl(CC, DC) {
          await async function(CC, DC) {
            return tC(CC, "POST", "/v1/accounts:update", qC(CC, DC))
          }((0, oC.O)(CC), {
            oobCode: DC
          })
        }
        async function dl(CC, DC) {
          const lC = (0, oC.O)(CC),
            aC = await FD(lC, {
              oobCode: DC
            }),
            PC = aC.requestType;
          switch (jC(PC, lC, "internal-error"), PC) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              jC(aC.newEmail, lC, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              jC(aC.mfaInfo, lC, "internal-error");
            default:
              jC(aC.email, lC, "internal-error")
          }
          let AC = null;
          return aC.mfaInfo && (AC = jl._fromServerResponse(TD(lC), aC.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === aC.requestType ? aC.newEmail : aC.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === aC.requestType ? aC.email : aC.newEmail) || null,
              multiFactorInfo: AC
            },
            operation: PC
          }
        }
        async function Ml(CC, DC) {
          const {
            data: lC
          } = await dl((0, oC.O)(CC), DC);
          return lC.email
        }
        async function Il(CC, DC, lC) {
          var oC;
          const aC = TD(CC),
            PC = {
              returnSecureToken: !0,
              email: DC,
              password: lC,
              clientType: "CLIENT_TYPE_WEB"
            };
          let AC;
          if (null === (oC = aC._getRecaptchaConfig()) || void 0 === oC ? void 0 : oC.emailPasswordEnabled) {
            const CC = await sD(aC, PC, "signUpPassword");
            AC = vl(aC, CC)
          } else AC = vl(aC, PC).catch((async CC => {
            if ("auth/missing-recaptcha-token" === CC.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const CC = await sD(aC, PC, "signUpPassword");
              return vl(aC, CC)
            }
            return Promise.reject(CC)
          }));
          const KC = await AC.catch((CC => Promise.reject(CC))),
            LC = await bl._fromIdTokenResponse(aC, "signIn", KC);
          return await aC._updateCurrentUser(LC.user), LC
        }

        function el(CC, DC, lC) {
          return xl((0, oC.O)(CC), pD.credential(DC, lC))
        }
        async function ql(CC, DC, lC) {
          var oC;
          const aC = TD(CC),
            PC = {
              requestType: "EMAIL_SIGNIN",
              email: DC,
              clientType: "CLIENT_TYPE_WEB"
            };

          function AC(CC, DC) {
            jC(DC.handleCodeInApp, aC, "argument-error"), DC && sl(aC, CC, DC)
          }
          if (null === (oC = aC._getRecaptchaConfig()) || void 0 === oC ? void 0 : oC.emailPasswordEnabled) {
            const CC = await sD(aC, PC, "getOobCode", !0);
            AC(CC, lC), await WD(aC, CC)
          } else AC(PC, lC), await WD(aC, PC).catch((async CC => {
            if ("auth/missing-recaptcha-token" !== CC.code) return Promise.reject(CC);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const CC = await sD(aC, PC, "getOobCode", !0);
              AC(CC, lC), await WD(aC, CC)
            }
          }))
        }

        function tl(CC, DC) {
          const lC = YD.parseLink(DC);
          return "EMAIL_SIGNIN" === (null === lC || void 0 === lC ? void 0 : lC.operation)
        }
        async function Fl(CC, DC, lC) {
          const aC = (0, oC.O)(CC),
            PC = pD.credentialWithLink(DC, lC || sC());
          return jC(PC._tenantId === (aC.tenantId || null), aC, "tenant-id-mismatch"), xl(aC, PC)
        }
        async function Jl(CC, DC) {
          const lC = {
              identifier: DC,
              continueUri: ZC() ? sC() : "http://localhost"
            },
            {
              signinMethods: aC
            } = await async function(CC, DC) {
              return tC(CC, "POST", "/v1/accounts:createAuthUri", qC(CC, DC))
            }((0, oC.O)(CC), lC);
          return aC || []
        }
        async function Ol(CC, DC) {
          const lC = (0, oC.O)(CC),
            aC = {
              requestType: "VERIFY_EMAIL",
              idToken: await CC.getIdToken()
            };
          DC && sl(lC.auth, aC, DC);
          const {
            email: PC
          } = await async function(CC, DC) {
            return VD(CC, DC)
          }(lC.auth, aC);
          PC !== CC.email && await CC.reload()
        }
        async function Vl(CC, DC, lC) {
          const aC = (0, oC.O)(CC),
            PC = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await CC.getIdToken(),
              newEmail: DC
            };
          lC && sl(aC.auth, PC, lC);
          const {
            email: AC
          } = await async function(CC, DC) {
            return VD(CC, DC)
          }(aC.auth, PC);
          AC !== CC.email && await CC.reload()
        }
        async function Hl(CC, DC) {
          let {
            displayName: lC,
            photoURL: aC
          } = DC;
          if (void 0 === lC && void 0 === aC) return;
          const PC = (0, oC.O)(CC),
            AC = {
              idToken: await PC.getIdToken(),
              displayName: lC,
              photoUrl: aC,
              returnSecureToken: !0
            },
            KC = await zC(PC, async function(CC, DC) {
              return tC(CC, "POST", "/v1/accounts:update", DC)
            }(PC.auth, AC));
          PC.displayName = KC.displayName || null, PC.photoURL = KC.photoUrl || null;
          const LC = PC.providerData.find((CC => {
            let {
              providerId: DC
            } = CC;
            return "password" === DC
          }));
          LC && (LC.displayName = PC.displayName, LC.photoURL = PC.photoURL), await PC._updateTokensIfNecessary(KC)
        }

        function Wl(CC, DC) {
          return fl((0, oC.O)(CC), DC, null)
        }

        function ml(CC, DC) {
          return fl((0, oC.O)(CC), null, DC)
        }
        async function fl(CC, DC, lC) {
          const {
            auth: oC
          } = CC, aC = {
            idToken: await CC.getIdToken(),
            returnSecureToken: !0
          };
          DC && (aC.email = DC), lC && (aC.password = lC);
          const PC = await zC(CC, JD(oC, aC));
          await CC._updateTokensIfNecessary(PC, !0)
        }
        class Gl {
          constructor(CC, DC) {
            let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = CC, this.providerId = DC, this.profile = lC
          }
        }
        class gl extends Gl {
          constructor(CC, DC, lC, oC) {
            super(CC, DC, lC), this.username = oC
          }
        }
        class zl extends Gl {
          constructor(CC, DC) {
            super(CC, "facebook.com", DC)
          }
        }
        class Yl extends gl {
          constructor(CC, DC) {
            super(CC, "github.com", DC, "string" === typeof(null === DC || void 0 === DC ? void 0 : DC.login) ? null === DC || void 0 === DC ? void 0 : DC.login : null)
          }
        }
        class Nl extends Gl {
          constructor(CC, DC) {
            super(CC, "google.com", DC)
          }
        }
        class pl extends gl {
          constructor(CC, DC, lC) {
            super(CC, "twitter.com", DC, lC)
          }
        }

        function Co(CC) {
          const {
            user: DC,
            _tokenResponse: lC
          } = CC;
          return DC.isAnonymous && !lC ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(CC) {
            var DC, lC;
            if (!CC) return null;
            const {
              providerId: oC
            } = CC, aC = CC.rawUserInfo ? JSON.parse(CC.rawUserInfo) : {}, PC = CC.isNewUser || "identitytoolkit#SignupNewUserResponse" === CC.kind;
            if (!oC && (null === CC || void 0 === CC ? void 0 : CC.idToken)) {
              const oC = null === (lC = null === (DC = gC(CC.idToken)) || void 0 === DC ? void 0 : DC.firebase) || void 0 === lC ? void 0 : lC.sign_in_provider;
              if (oC) return new Gl(PC, "anonymous" !== oC && "custom" !== oC ? oC : null)
            }
            if (!oC) return null;
            switch (oC) {
              case "facebook.com":
                return new zl(PC, aC);
              case "github.com":
                return new Yl(PC, aC);
              case "google.com":
                return new Nl(PC, aC);
              case "twitter.com":
                return new pl(PC, aC, CC.screenName || null);
              case "custom":
              case "anonymous":
                return new Gl(PC, null);
              default:
                return new Gl(PC, oC, aC)
            }
          }(lC)
        }

        function Do(CC, DC) {
          return (0, oC.O)(CC).setPersistence(DC)
        }

        function oo(CC) {
          return TD(CC).initializeRecaptchaConfig()
        }

        function ao(CC, DC, lC, aC) {
          return (0, oC.O)(CC).onIdTokenChanged(DC, lC, aC)
        }

        function Po(CC, DC, lC) {
          return (0, oC.O)(CC).beforeAuthStateChanged(DC, lC)
        }

        function Ao(CC, DC, lC, aC) {
          return (0, oC.O)(CC).onAuthStateChanged(DC, lC, aC)
        }

        function Ko(CC) {
          (0, oC.O)(CC).useDeviceLanguage()
        }

        function Lo(CC, DC) {
          return (0, oC.O)(CC).updateCurrentUser(DC)
        }

        function vo(CC) {
          return (0, oC.O)(CC).signOut()
        }
        async function bo(CC) {
          return (0, oC.O)(CC).delete()
        }
        class co {
          constructor(CC, DC, lC) {
            this.type = CC, this.credential = DC, this.auth = lC
          }
          static _fromIdtoken(CC, DC) {
            return new co("enroll", CC, DC)
          }
          static _fromMfaPendingCredential(CC) {
            return new co("signin", CC)
          }
          toJSON() {
            const CC = "enroll" === this.type ? "idToken" : "pendingCredential";
            return {
              multiFactorSession: {
                [CC]: this.credential
              }
            }
          }
          static fromJSON(CC) {
            var DC, lC;
            if (null === CC || void 0 === CC ? void 0 : CC.multiFactorSession) {
              if (null === (DC = CC.multiFactorSession) || void 0 === DC ? void 0 : DC.pendingCredential) return co._fromMfaPendingCredential(CC.multiFactorSession.pendingCredential);
              if (null === (lC = CC.multiFactorSession) || void 0 === lC ? void 0 : lC.idToken) return co._fromIdtoken(CC.multiFactorSession.idToken)
            }
            return null
          }
        }
        class ho {
          constructor(CC, DC, lC) {
            this.session = CC, this.hints = DC, this.signInResolver = lC
          }
          static _fromError(CC, DC) {
            const lC = TD(CC),
              oC = DC.customData._serverResponse,
              aC = (oC.mfaInfo || []).map((CC => jl._fromServerResponse(lC, CC)));
            jC(oC.mfaPendingCredential, lC, "internal-error");
            const PC = co._fromMfaPendingCredential(oC.mfaPendingCredential);
            return new ho(PC, aC, (async CC => {
              const aC = await CC._process(lC, PC);
              delete oC.mfaInfo, delete oC.mfaPendingCredential;
              const AC = Object.assign(Object.assign({}, oC), {
                idToken: aC.idToken,
                refreshToken: aC.refreshToken
              });
              switch (DC.operationType) {
                case "signIn":
                  const CC = await bl._fromIdTokenResponse(lC, DC.operationType, AC);
                  return await lC._updateCurrentUser(CC.user), CC;
                case "reauthenticate":
                  return jC(DC.user, lC, "internal-error"), bl._forOperation(DC.user, DC.operationType, AC);
                default:
                  EC(lC, "internal-error")
              }
            }))
          }
          async resolveSignIn(CC) {
            const DC = CC;
            return this.signInResolver(DC)
          }
        }

        function ko(CC, DC) {
          var lC;
          const aC = (0, oC.O)(CC),
            PC = DC;
          return jC(DC.customData.operationType, aC, "argument-error"), jC(null === (lC = PC.customData._serverResponse) || void 0 === lC ? void 0 : lC.mfaPendingCredential, aC, "argument-error"), ho._fromError(aC, PC)
        }
        class Qo {
          constructor(CC) {
            this.user = CC, this.enrolledFactors = [], CC._onReload((DC => {
              DC.mfaInfo && (this.enrolledFactors = DC.mfaInfo.map((DC => jl._fromServerResponse(CC.auth, DC))))
            }))
          }
          static _fromUser(CC) {
            return new Qo(CC)
          }
          async getSession() {
            return co._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(CC, DC) {
            const lC = CC,
              oC = await this.getSession(),
              aC = await zC(this.user, lC._process(this.user.auth, oC, DC));
            return await this.user._updateTokensIfNecessary(aC), this.user.reload()
          }
          async unenroll(CC) {
            const DC = "string" === typeof CC ? CC : CC.uid,
              lC = await this.user.getIdToken();
            try {
              const CC = await zC(this.user, (oC = this.user.auth, aC = {
                idToken: lC,
                mfaEnrollmentId: DC
              }, tC(oC, "POST", "/v2/accounts/mfaEnrollment:withdraw", qC(oC, aC))));
              this.enrolledFactors = this.enrolledFactors.filter((CC => {
                let {
                  uid: lC
                } = CC;
                return lC !== DC
              })), await this.user._updateTokensIfNecessary(CC), await this.user.reload()
            } catch (PC) {
              throw PC
            }
            var oC, aC
          }
        }
        const ro = new WeakMap;

        function yo(CC) {
          const DC = (0, oC.O)(CC);
          return ro.has(DC) || ro.set(DC, Qo._fromUser(DC)), ro.get(DC)
        }
        const io = "__sak";
        class Xo {
          constructor(CC, DC) {
            this.storageRetriever = CC, this.type = DC
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(io, "1"), this.storage.removeItem(io), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (CC) {
              return Promise.resolve(!1)
            }
          }
          _set(CC, DC) {
            return this.storage.setItem(CC, JSON.stringify(DC)), Promise.resolve()
          }
          _get(CC) {
            const DC = this.storage.getItem(CC);
            return Promise.resolve(DC ? JSON.parse(DC) : null)
          }
          _remove(CC) {
            return this.storage.removeItem(CC), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class Ro extends Xo {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (CC, DC) => this.onStorageEvent(CC, DC), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const CC = (0, oC.P)();
              return hD(CC) || XD(CC)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (CC) {
                return !1
              }
            }(), this.fallbackToPolling = RD(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(CC) {
            for (const DC of Object.keys(this.listeners)) {
              const lC = this.storage.getItem(DC),
                oC = this.localCache[DC];
              lC !== oC && CC(DC, oC, lC)
            }
          }
          onStorageEvent(CC) {
            let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!CC.key) return void this.forAllChangedKeys(((CC, DC, lC) => {
              this.notifyListeners(CC, lC)
            }));
            const lC = CC.key;
            if (DC ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const oC = this.storage.getItem(lC);
              if (CC.newValue !== oC) null !== CC.newValue ? this.storage.setItem(lC, CC.newValue) : this.storage.removeItem(lC);
              else if (this.localCache[lC] === CC.newValue && !DC) return
            }
            const aC = () => {
                const CC = this.storage.getItem(lC);
                (DC || this.localCache[lC] !== CC) && this.notifyListeners(lC, CC)
              },
              PC = this.storage.getItem(lC);
            (0, oC.Y)() && 10 === document.documentMode && PC !== CC.newValue && CC.newValue !== CC.oldValue ? setTimeout(aC, 10) : aC()
          }
          notifyListeners(CC, DC) {
            this.localCache[CC] = DC;
            const lC = this.listeners[CC];
            if (lC)
              for (const oC of Array.from(lC)) oC(DC ? JSON.parse(DC) : DC)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((CC, DC, lC) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: CC,
                  oldValue: DC,
                  newValue: lC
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
          _addListener(CC, DC) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[CC] || (this.listeners[CC] = new Set, this.localCache[CC] = this.storage.getItem(CC)), this.listeners[CC].add(DC)
          }
          _removeListener(CC, DC) {
            this.listeners[CC] && (this.listeners[CC].delete(DC), 0 === this.listeners[CC].size && delete this.listeners[CC]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(CC, DC) {
            await super._set(CC, DC), this.localCache[CC] = JSON.stringify(DC)
          }
          async _get(CC) {
            const DC = await super._get(CC);
            return this.localCache[CC] = JSON.stringify(DC), DC
          }
          async _remove(CC) {
            await super._remove(CC), delete this.localCache[CC]
          }
        }
        Ro.type = "LOCAL";
        const Eo = Ro;
        class xo extends Xo {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(CC, DC) {}
          _removeListener(CC, DC) {}
        }
        xo.type = "SESSION";
        const no = xo;
        class wo {
          constructor(CC) {
            this.eventTarget = CC, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(CC) {
            const DC = this.receivers.find((DC => DC.isListeningto(CC)));
            if (DC) return DC;
            const lC = new wo(CC);
            return this.receivers.push(lC), lC
          }
          isListeningto(CC) {
            return this.eventTarget === CC
          }
          async handleEvent(CC) {
            const DC = CC,
              {
                eventId: lC,
                eventType: oC,
                data: aC
              } = DC.data,
              PC = this.handlersMap[oC];
            if (!(null === PC || void 0 === PC ? void 0 : PC.size)) return;
            DC.ports[0].postMessage({
              status: "ack",
              eventId: lC,
              eventType: oC
            });
            const AC = Array.from(PC).map((async CC => CC(DC.origin, aC))),
              KC = await
            function(CC) {
              return Promise.all(CC.map((async CC => {
                try {
                  return {
                    fulfilled: !0,
                    value: await CC
                  }
                } catch (DC) {
                  return {
                    fulfilled: !1,
                    reason: DC
                  }
                }
              })))
            }(AC);
            DC.ports[0].postMessage({
              status: "done",
              eventId: lC,
              eventType: oC,
              response: KC
            })
          }
          _subscribe(CC, DC) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[CC] || (this.handlersMap[CC] = new Set), this.handlersMap[CC].add(DC)
          }
          _unsubscribe(CC, DC) {
            this.handlersMap[CC] && DC && this.handlersMap[CC].delete(DC), DC && 0 !== this.handlersMap[CC].size || delete this.handlersMap[CC], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function uo() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            lC = "";
          for (let oC = 0; oC < DC; oC++) lC += Math.floor(10 * Math.random());
          return CC + lC
        }
        wo.receivers = [];
        class jo {
          constructor(CC) {
            this.target = CC, this.handlers = new Set
          }
          removeMessageHandler(CC) {
            CC.messageChannel && (CC.messageChannel.port1.removeEventListener("message", CC.my), CC.messageChannel.port1.close()), this.handlers.delete(CC)
          }
          async _send(CC, DC) {
            let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const oC = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!oC) throw new Error("connection_unavailable");
            let aC, PC;
            return new Promise(((AC, KC) => {
              const LC = uo("", 20);
              oC.port1.start();
              const vC = setTimeout((() => {
                KC(new Error("unsupported_event"))
              }), lC);
              PC = {
                messageChannel: oC,
                my(CC) {
                  const DC = CC;
                  if (DC.data.eventId === LC) switch (DC.data.status) {
                    case "ack":
                      clearTimeout(vC), aC = setTimeout((() => {
                        KC(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(aC), AC(DC.data.response);
                      break;
                    default:
                      clearTimeout(vC), clearTimeout(aC), KC(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(PC), oC.port1.addEventListener("message", PC.my), this.target.postMessage({
                eventType: CC,
                eventId: LC,
                data: DC
              }, [oC.port2])
            })).finally((() => {
              PC && this.removeMessageHandler(PC)
            }))
          }
        }

        function So() {
          return window
        }

        function Bo() {
          return "undefined" !== typeof So().WorkerGlobalScope && "function" === typeof So().importScripts
        }
        const so = "firebaseLocalStorageDb",
          Zo = "firebaseLocalStorage",
          Uo = "fbase_key";
        class To {
          constructor(CC) {
            this.request = CC
          }
          toPromise() {
            return new Promise(((CC, DC) => {
              this.request.addEventListener("success", (() => {
                CC(this.request.result)
              })), this.request.addEventListener("error", (() => {
                DC(this.request.error)
              }))
            }))
          }
        }

        function Mo(CC, DC) {
          return CC.transaction([Zo], DC ? "readwrite" : "readonly").objectStore(Zo)
        }

        function Io() {
          const CC = indexedDB.open(so, 1);
          return new Promise(((DC, lC) => {
            CC.addEventListener("error", (() => {
              lC(CC.error)
            })), CC.addEventListener("upgradeneeded", (() => {
              const DC = CC.result;
              try {
                DC.createObjectStore(Zo, {
                  keyPath: Uo
                })
              } catch (oC) {
                lC(oC)
              }
            })), CC.addEventListener("success", (async () => {
              const lC = CC.result;
              lC.objectStoreNames.contains(Zo) ? DC(lC) : (lC.close(), await
                function() {
                  const CC = indexedDB.deleteDatabase(so);
                  return new To(CC).toPromise()
                }(), DC(await Io()))
            }))
          }))
        }
        async function eo(CC, DC, lC) {
          const oC = Mo(CC, !0).put({
            [Uo]: DC,
            value: lC
          });
          return new To(oC).toPromise()
        }

        function qo(CC, DC) {
          const lC = Mo(CC, !0).delete(DC);
          return new To(lC).toPromise()
        }
        class to {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await Io()), this.db
          }
          async _withRetries(CC) {
            let DC = 0;
            for (;;) try {
              const DC = await this._openDb();
              return await CC(DC)
            } catch (lC) {
              if (DC++ > 3) throw lC;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return Bo() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = wo._getInstance(Bo() ? self : null), this.receiver._subscribe("keyChanged", (async (CC, DC) => ({
              keyProcessed: (await this._poll()).includes(DC.key)
            }))), this.receiver._subscribe("ping", (async (CC, DC) => ["keyChanged"]))
          }
          async initializeSender() {
            var CC, DC;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (CC) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new jo(this.activeServiceWorker);
            const lC = await this.sender._send("ping", {}, 800);
            lC && (null === (CC = lC[0]) || void 0 === CC ? void 0 : CC.fulfilled) && (null === (DC = lC[0]) || void 0 === DC ? void 0 : DC.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(CC) {
            if (this.sender && this.activeServiceWorker && function() {
                var CC;
                return (null === (CC = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === CC ? void 0 : CC.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: CC
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (DC) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const CC = await Io();
              return await eo(CC, io, "1"), await qo(CC, io), !0
            } catch (CC) {}
            return !1
          }
          async _withPendingWrite(CC) {
            this.pendingWrites++;
            try {
              await CC()
            } finally {
              this.pendingWrites--
            }
          }
          async _set(CC, DC) {
            return this._withPendingWrite((async () => (await this._withRetries((lC => eo(lC, CC, DC))), this.localCache[CC] = DC, this.notifyServiceWorker(CC))))
          }
          async _get(CC) {
            const DC = await this._withRetries((DC => async function(CC, DC) {
              const lC = Mo(CC, !1).get(DC),
                oC = await new To(lC).toPromise();
              return void 0 === oC ? null : oC.value
            }(DC, CC)));
            return this.localCache[CC] = DC, DC
          }
          async _remove(CC) {
            return this._withPendingWrite((async () => (await this._withRetries((DC => qo(DC, CC))), delete this.localCache[CC], this.notifyServiceWorker(CC))))
          }
          async _poll() {
            const CC = await this._withRetries((CC => {
              const DC = Mo(CC, !1).getAll();
              return new To(DC).toPromise()
            }));
            if (!CC) return [];
            if (0 !== this.pendingWrites) return [];
            const DC = [],
              lC = new Set;
            for (const {
                fbase_key: oC,
                value: aC
              }
              of CC) lC.add(oC), JSON.stringify(this.localCache[oC]) !== JSON.stringify(aC) && (this.notifyListeners(oC, aC), DC.push(oC));
            for (const oC of Object.keys(this.localCache)) this.localCache[oC] && !lC.has(oC) && (this.notifyListeners(oC, null), DC.push(oC));
            return DC
          }
          notifyListeners(CC, DC) {
            this.localCache[CC] = DC;
            const lC = this.listeners[CC];
            if (lC)
              for (const oC of Array.from(lC)) oC(DC)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(CC, DC) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[CC] || (this.listeners[CC] = new Set, this._get(CC)), this.listeners[CC].add(DC)
          }
          _removeListener(CC, DC) {
            this.listeners[CC] && (this.listeners[CC].delete(DC), 0 === this.listeners[CC].size && delete this.listeners[CC]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        to.type = "LOCAL";
        const Fo = to;
        const Jo = 1e12;
        class Oo {
          constructor(CC) {
            this.auth = CC, this.counter = Jo, this._widgets = new Map
          }
          render(CC, DC) {
            const lC = this.counter;
            return this._widgets.set(lC, new Vo(CC, this.auth.name, DC || {})), this.counter++, lC
          }
          reset(CC) {
            var DC;
            const lC = CC || Jo;
            null === (DC = this._widgets.get(lC)) || void 0 === DC || DC.delete(), this._widgets.delete(lC)
          }
          getResponse(CC) {
            var DC;
            const lC = CC || Jo;
            return (null === (DC = this._widgets.get(lC)) || void 0 === DC ? void 0 : DC.getResponse()) || ""
          }
          async execute(CC) {
            var DC;
            const lC = CC || Jo;
            return null === (DC = this._widgets.get(lC)) || void 0 === DC || DC.execute(), ""
          }
        }
        class Vo {
          constructor(CC, DC, lC) {
            this.params = lC, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const oC = "string" === typeof CC ? document.getElementById(CC) : CC;
            jC(oC, "argument-error", {
              appName: DC
            }), this.container = oC, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
          }
          getResponse() {
            return this.checkIfDeleted(), this.responseToken
          }
          delete() {
            this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
          }
          execute() {
            this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
              this.responseToken = function(CC) {
                const DC = [],
                  lC = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let oC = 0; oC < CC; oC++) DC.push(lC.charAt(Math.floor(Math.random() * lC.length)));
                return DC.join("")
              }(50);
              const {
                callback: CC,
                "expired-callback": DC
              } = this.params;
              if (CC) try {
                CC(this.responseToken)
              } catch (lC) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, DC) try {
                  DC()
                } catch (lC) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const Ho = SD("rcb"),
          Wo = new TC(3e4, 6e4);
        class mo {
          constructor() {
            var CC;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (CC = So().grecaptcha) || void 0 === CC ? void 0 : CC.render)
          }
          load(CC) {
            let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return jC(function(CC) {
              return CC.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(CC)
            }(DC), CC, "argument-error"), this.shouldResolveImmediately(DC) && nD(So().grecaptcha) ? Promise.resolve(So().grecaptcha) : new Promise(((lC, aC) => {
              const PC = So().setTimeout((() => {
                aC(xC(CC, "network-request-failed"))
              }), Wo.get());
              So()[Ho] = () => {
                So().clearTimeout(PC), delete So()[Ho];
                const oC = So().grecaptcha;
                if (!oC || !nD(oC)) return void aC(xC(CC, "internal-error"));
                const AC = oC.render;
                oC.render = (CC, DC) => {
                  const lC = AC(CC, DC);
                  return this.counter++, lC
                }, this.hostLanguage = DC, lC(oC)
              };
              jD(`https://www.google.com/recaptcha/api.js??${(0,oC.jb)({onload:Ho,render:"explicit",hl:DC})}`).catch((() => {
                clearTimeout(PC), aC(xC(CC, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(CC) {
            var DC;
            return !!(null === (DC = So().grecaptcha) || void 0 === DC ? void 0 : DC.render) && (CC === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class fo {
          async load(CC) {
            return new Oo(CC)
          }
          clearedOneInstance() {}
        }
        const Go = "recaptcha",
          go = {
            theme: "light",
            type: "image"
          };
        class zo {
          constructor(CC) {
            let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, go),
              lC = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = DC, this.type = Go, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = TD(lC), this.isInvisible = "invisible" === this.parameters.size, jC("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const oC = "string" === typeof CC ? document.getElementById(CC) : CC;
            jC(oC, this.auth, "argument-error"), this.container = oC, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new fo : new mo, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const CC = await this.render(),
              DC = this.getAssertedRecaptcha(),
              lC = DC.getResponse(CC);
            return lC || new Promise((lC => {
              const oC = CC => {
                CC && (this.tokenChangeListeners.delete(oC), lC(CC))
              };
              this.tokenChangeListeners.add(oC), this.isInvisible && DC.execute(CC)
            }))
          }
          render() {
            try {
              this.assertNotDestroyed()
            } catch (CC) {
              return Promise.reject(CC)
            }
            return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((CC => {
              throw this.renderPromise = null, CC
            }))), this.renderPromise
          }
          _reset() {
            this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
          }
          clear() {
            this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((CC => {
              this.container.removeChild(CC)
            }))
          }
          validateStartingState() {
            jC(!this.parameters.sitekey, this.auth, "argument-error"), jC(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), jC("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(CC) {
            return DC => {
              if (this.tokenChangeListeners.forEach((CC => CC(DC))), "function" === typeof CC) CC(DC);
              else if ("string" === typeof CC) {
                const lC = So()[CC];
                "function" === typeof lC && lC(DC)
              }
            }
          }
          assertNotDestroyed() {
            jC(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let CC = this.container;
              if (!this.isInvisible) {
                const DC = document.createElement("div");
                CC.appendChild(DC), CC = DC
              }
              this.widgetId = this.getAssertedRecaptcha().render(CC, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            jC(ZC() && !Bo(), this.auth, "internal-error"), await
            function() {
              let CC = null;
              return new Promise((DC => {
                "complete" !== document.readyState ? (CC = () => DC(), window.addEventListener("load", CC)) : DC()
              })).catch((DC => {
                throw CC && window.removeEventListener("load", CC), DC
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const CC = await async function(CC) {
              return (await tC(CC, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            jC(CC, this.auth, "internal-error"), this.parameters.sitekey = CC
          }
          getAssertedRecaptcha() {
            return jC(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class Yo {
          constructor(CC, DC) {
            this.verificationId = CC, this.onConfirmation = DC
          }
          confirm(CC) {
            const DC = zD._fromVerification(this.verificationId, CC);
            return this.onConfirmation(DC)
          }
        }
        async function No(CC, DC, lC) {
          const aC = TD(CC),
            PC = await Da(aC, DC, (0, oC.O)(lC));
          return new Yo(PC, (CC => xl(aC, CC)))
        }
        async function po(CC, DC, lC) {
          const aC = (0, oC.O)(CC);
          await Xl(!1, aC, "phone");
          const PC = await Da(aC.auth, DC, (0, oC.O)(lC));
          return new Yo(PC, (CC => nl(aC, CC)))
        }
        async function Ca(CC, DC, lC) {
          const aC = (0, oC.O)(CC),
            PC = await Da(aC.auth, DC, (0, oC.O)(lC));
          return new Yo(PC, (CC => wl(aC, CC)))
        }
        async function Da(CC, DC, lC) {
          var oC;
          const aC = await lC.verify();
          try {
            let PC;
            if (jC("string" === typeof aC, CC, "argument-error"), jC(lC.type === Go, CC, "argument-error"), PC = "string" === typeof DC ? {
                phoneNumber: DC
              } : DC, "session" in PC) {
              const DC = PC.session;
              if ("phoneNumber" in PC) {
                jC("enroll" === DC.type, CC, "internal-error");
                const lC = await
                function(CC, DC) {
                  return tC(CC, "POST", "/v2/accounts/mfaEnrollment:start", qC(CC, DC))
                }(CC, {
                  idToken: DC.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: PC.phoneNumber,
                    recaptchaToken: aC
                  }
                });
                return lC.phoneSessionInfo.sessionInfo
              } {
                jC("signin" === DC.type, CC, "internal-error");
                const lC = (null === (oC = PC.multiFactorHint) || void 0 === oC ? void 0 : oC.uid) || PC.multiFactorUid;
                jC(lC, CC, "missing-multi-factor-info");
                const AC = await
                function(CC, DC) {
                  return tC(CC, "POST", "/v2/accounts/mfaSignIn:start", qC(CC, DC))
                }(CC, {
                  mfaPendingCredential: DC.credential,
                  mfaEnrollmentId: lC,
                  phoneSignInInfo: {
                    recaptchaToken: aC
                  }
                });
                return AC.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: DC
              } = await async function(CC, DC) {
                return tC(CC, "POST", "/v1/accounts:sendVerificationCode", qC(CC, DC))
              }(CC, {
                phoneNumber: PC.phoneNumber,
                recaptchaToken: aC
              });
              return DC
            }
          } finally {
            lC._reset()
          }
        }
        async function la(CC, DC) {
          await il((0, oC.O)(CC), DC)
        }
        class oa {
          constructor(CC) {
            this.providerId = oa.PROVIDER_ID, this.auth = TD(CC)
          }
          verifyPhoneNumber(CC, DC) {
            return Da(this.auth, CC, (0, oC.O)(DC))
          }
          static credential(CC, DC) {
            return zD._fromVerification(CC, DC)
          }
          static credentialFromResult(CC) {
            const DC = CC;
            return oa.credentialFromTaggedObject(DC)
          }
          static credentialFromError(CC) {
            return oa.credentialFromTaggedObject(CC.customData || {})
          }
          static credentialFromTaggedObject(CC) {
            let {
              _tokenResponse: DC
            } = CC;
            if (!DC) return null;
            const {
              phoneNumber: lC,
              temporaryProof: oC
            } = DC;
            return lC && oC ? zD._fromTokenResponse(lC, oC) : null
          }
        }

        function aa(CC, DC) {
          return DC ? PD(DC) : (jC(CC._popupRedirectResolver, CC, "argument-error"), CC._popupRedirectResolver)
        }
        oa.PROVIDER_ID = "phone", oa.PHONE_SIGN_IN_METHOD = "phone";
        class Pa extends tD {
          constructor(CC) {
            super("custom", "custom"), this.params = CC
          }
          _getIdTokenResponse(CC) {
            return fD(CC, this._buildIdpRequest())
          }
          _linkToIdToken(CC, DC) {
            return fD(CC, this._buildIdpRequest(DC))
          }
          _getReauthenticationResolver(CC) {
            return fD(CC, this._buildIdpRequest())
          }
          _buildIdpRequest(CC) {
            const DC = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return CC && (DC.idToken = CC), DC
          }
        }

        function Aa(CC) {
          return El(CC.auth, new Pa(CC), CC.bypassAuthState)
        }

        function Ka(CC) {
          const {
            auth: DC,
            user: lC
          } = CC;
          return jC(lC, DC, "internal-error"), Rl(lC, new Pa(CC), CC.bypassAuthState)
        }
        async function La(CC) {
          const {
            auth: DC,
            user: lC
          } = CC;
          return jC(lC, DC, "internal-error"), il(lC, new Pa(CC), CC.bypassAuthState)
        }
        class va {
          constructor(CC, DC, lC, oC) {
            let aC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = CC, this.resolver = lC, this.user = oC, this.bypassAuthState = aC, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(DC) ? DC : [DC]
          }
          execute() {
            return new Promise((async (CC, DC) => {
              this.pendingPromise = {
                resolve: CC,
                reject: DC
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (lC) {
                this.reject(lC)
              }
            }))
          }
          async onAuthEvent(CC) {
            const {
              urlResponse: DC,
              sessionId: lC,
              postBody: oC,
              tenantId: aC,
              error: PC,
              type: AC
            } = CC;
            if (PC) return void this.reject(PC);
            const KC = {
              auth: this.auth,
              requestUri: DC,
              sessionId: lC,
              tenantId: aC || void 0,
              postBody: oC || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(AC)(KC))
            } catch (LC) {
              this.reject(LC)
            }
          }
          onError(CC) {
            this.reject(CC)
          }
          getIdpTask(CC) {
            switch (CC) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return Aa;
              case "linkViaPopup":
              case "linkViaRedirect":
                return La;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return Ka;
              default:
                EC(this.auth, "internal-error")
            }
          }
          resolve(CC) {
            BC(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(CC), this.unregisterAndCleanUp()
          }
          reject(CC) {
            BC(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(CC), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const ba = new TC(2e3, 1e4);
        async function ca(CC, DC, lC) {
          const oC = TD(CC);
          wC(CC, DC, Cl);
          const aC = aa(oC, lC);
          return new Qa(oC, "signInViaPopup", DC, aC).executeNotNull()
        }
        async function ha(CC, DC, lC) {
          const aC = (0, oC.O)(CC);
          wC(aC.auth, DC, Cl);
          const PC = aa(aC.auth, lC);
          return new Qa(aC.auth, "reauthViaPopup", DC, PC, aC).executeNotNull()
        }
        async function ka(CC, DC, lC) {
          const aC = (0, oC.O)(CC);
          wC(aC.auth, DC, Cl);
          const PC = aa(aC.auth, lC);
          return new Qa(aC.auth, "linkViaPopup", DC, PC, aC).executeNotNull()
        }
        class Qa extends va {
          constructor(CC, DC, lC, oC, aC) {
            super(CC, DC, oC, aC), this.provider = lC, this.authWindow = null, this.pollId = null, Qa.currentPopupAction && Qa.currentPopupAction.cancel(), Qa.currentPopupAction = this
          }
          async executeNotNull() {
            const CC = await this.execute();
            return jC(CC, this.auth, "internal-error"), CC
          }
          async onExecution() {
            BC(1 === this.filter.length, "Popup operations only handle one event");
            const CC = uo();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], CC), this.authWindow.associatedEvent = CC, this.resolver._originValidation(this.auth).catch((CC => {
              this.reject(CC)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (CC => {
              CC || this.reject(xC(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var CC;
            return (null === (CC = this.authWindow) || void 0 === CC ? void 0 : CC.associatedEvent) || null
          }
          cancel() {
            this.reject(xC(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, Qa.currentPopupAction = null
          }
          pollUserCancellation() {
            const CC = () => {
              var DC, lC;
              (null === (lC = null === (DC = this.authWindow) || void 0 === DC ? void 0 : DC.window) || void 0 === lC ? void 0 : lC.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(xC(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(CC, ba.get())
            };
            CC()
          }
        }
        Qa.currentPopupAction = null;
        const ra = "pendingRedirect",
          ya = new Map;
        class ia extends va {
          constructor(CC, DC) {
            super(CC, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], DC, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let CC = ya.get(this.auth._key());
            if (!CC) {
              try {
                const DC = await async function(CC, DC) {
                  const lC = xa(DC),
                    oC = Ea(CC);
                  if (!await oC._isAvailable()) return !1;
                  const aC = "true" === await oC._get(lC);
                  return await oC._remove(lC), aC
                }(this.resolver, this.auth) ? await super.execute() : null;
                CC = () => Promise.resolve(DC)
              } catch (DC) {
                CC = () => Promise.reject(DC)
              }
              ya.set(this.auth._key(), CC)
            }
            return this.bypassAuthState || ya.set(this.auth._key(), (() => Promise.resolve(null))), CC()
          }
          async onAuthEvent(CC) {
            if ("signInViaRedirect" === CC.type) return super.onAuthEvent(CC);
            if ("unknown" !== CC.type) {
              if (CC.eventId) {
                const DC = await this.auth._redirectUserForId(CC.eventId);
                if (DC) return this.user = DC, super.onAuthEvent(CC);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function Xa(CC, DC) {
          return Ea(CC)._set(xa(DC), "true")
        }

        function Ra(CC, DC) {
          ya.set(CC._key(), DC)
        }

        function Ea(CC) {
          return PD(CC._redirectPersistence)
        }

        function xa(CC) {
          return LD(ra, CC.config.apiKey, CC.name)
        }

        function na(CC, DC, lC) {
          return async function(CC, DC, lC) {
            const oC = TD(CC);
            wC(CC, DC, Cl), await oC._initializationPromise;
            const aC = aa(oC, lC);
            return await Xa(aC, oC), aC._openRedirect(oC, DC, "signInViaRedirect")
          }(CC, DC, lC)
        }

        function wa(CC, DC, lC) {
          return async function(CC, DC, lC) {
            const aC = (0, oC.O)(CC);
            wC(aC.auth, DC, Cl), await aC.auth._initializationPromise;
            const PC = aa(aC.auth, lC);
            await Xa(PC, aC.auth);
            const AC = await Ba(aC);
            return PC._openRedirect(aC.auth, DC, "reauthViaRedirect", AC)
          }(CC, DC, lC)
        }

        function ua(CC, DC, lC) {
          return async function(CC, DC, lC) {
            const aC = (0, oC.O)(CC);
            wC(aC.auth, DC, Cl), await aC.auth._initializationPromise;
            const PC = aa(aC.auth, lC);
            await Xl(!1, aC, DC.providerId), await Xa(PC, aC.auth);
            const AC = await Ba(aC);
            return PC._openRedirect(aC.auth, DC, "linkViaRedirect", AC)
          }(CC, DC, lC)
        }
        async function ja(CC, DC) {
          return await TD(CC)._initializationPromise, Sa(CC, DC, !1)
        }
        async function Sa(CC, DC) {
          let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const oC = TD(CC),
            aC = aa(oC, DC),
            PC = new ia(oC, aC, lC),
            AC = await PC.execute();
          return AC && !lC && (delete AC.user._redirectEventId, await oC._persistUserIfCurrent(AC.user), await oC._setRedirectUser(null, DC)), AC
        }
        async function Ba(CC) {
          const DC = uo(`${CC.uid}:::`);
          return CC._redirectEventId = DC, await CC.auth._setRedirectUser(CC), await CC.auth._persistUserIfCurrent(CC), DC
        }
        class sa {
          constructor(CC) {
            this.auth = CC, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
          }
          registerConsumer(CC) {
            this.consumers.add(CC), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, CC) && (this.sendToConsumer(this.queuedRedirectEvent, CC), this.saveEventToCache(this.queuedRedirectEvent), this.queuedRedirectEvent = null)
          }
          unregisterConsumer(CC) {
            this.consumers.delete(CC)
          }
          onEvent(CC) {
            if (this.hasEventBeenHandled(CC)) return !1;
            let DC = !1;
            return this.consumers.forEach((lC => {
              this.isEventForConsumer(CC, lC) && (DC = !0, this.sendToConsumer(CC, lC), this.saveEventToCache(CC))
            })), this.hasHandledPotentialRedirect || ! function(CC) {
              switch (CC.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return Ua(CC);
                default:
                  return !1
              }
            }(CC) || (this.hasHandledPotentialRedirect = !0, DC || (this.queuedRedirectEvent = CC, DC = !0)), DC
          }
          sendToConsumer(CC, DC) {
            var lC;
            if (CC.error && !Ua(CC)) {
              const oC = (null === (lC = CC.error.code) || void 0 === lC ? void 0 : lC.split("auth/")[1]) || "internal-error";
              DC.onError(xC(this.auth, oC))
            } else DC.onAuthEvent(CC)
          }
          isEventForConsumer(CC, DC) {
            const lC = null === DC.eventId || !!CC.eventId && CC.eventId === DC.eventId;
            return DC.filter.includes(CC.type) && lC
          }
          hasEventBeenHandled(CC) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(Za(CC))
          }
          saveEventToCache(CC) {
            this.cachedEventUids.add(Za(CC)), this.lastProcessedEventTime = Date.now()
          }
        }

        function Za(CC) {
          return [CC.type, CC.eventId, CC.sessionId, CC.tenantId].filter((CC => CC)).join("-")
        }

        function Ua(CC) {
          let {
            type: DC,
            error: lC
          } = CC;
          return "unknown" === DC && "auth/no-auth-event" === (null === lC || void 0 === lC ? void 0 : lC.code)
        }
        const Ta = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          da = /^https?/;
        async function Ma(CC) {
          if (CC.config.emulator) return;
          const {
            authorizedDomains: DC
          } = await async function(CC) {
            return tC(CC, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(CC);
          for (const oC of DC) try {
            if (Ia(oC)) return
          } catch (lC) {}
          EC(CC, "unauthorized-domain")
        }

        function Ia(CC) {
          const DC = sC(),
            {
              protocol: lC,
              hostname: oC
            } = new URL(DC);
          if (CC.startsWith("chrome-extension://")) {
            const aC = new URL(CC);
            return "" === aC.hostname && "" === oC ? "chrome-extension:" === lC && CC.replace("chrome-extension://", "") === DC.replace("chrome-extension://", "") : "chrome-extension:" === lC && aC.hostname === oC
          }
          if (!da.test(lC)) return !1;
          if (Ta.test(CC)) return oC === CC;
          const aC = CC.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + aC + "|" + aC + ")$", "i").test(oC)
        }
        const ea = new TC(3e4, 6e4);

        function qa() {
          const CC = So().___jsl;
          if (null === CC || void 0 === CC ? void 0 : CC.H)
            for (const DC of Object.keys(CC.H))
              if (CC.H[DC].r = CC.H[DC].r || [], CC.H[DC].L = CC.H[DC].L || [], CC.H[DC].r = [...CC.H[DC].L], CC.CP)
                for (let lC = 0; lC < CC.CP.length; lC++) CC.CP[lC] = null
        }
        let ta = null;

        function Fa(CC) {
          return ta = ta || function(CC) {
            return new Promise(((DC, lC) => {
              var oC, aC, PC;

              function AC() {
                qa(), gapi.load("gapi.iframes", {
                  callback: () => {
                    DC(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    qa(), lC(xC(CC, "network-request-failed"))
                  },
                  timeout: ea.get()
                })
              }
              if (null === (aC = null === (oC = So().gapi) || void 0 === oC ? void 0 : oC.iframes) || void 0 === aC ? void 0 : aC.Iframe) DC(gapi.iframes.getContext());
              else {
                if (!(null === (PC = So().gapi) || void 0 === PC ? void 0 : PC.load)) {
                  const DC = SD("iframefcb");
                  return So()[DC] = () => {
                    gapi.load ? AC() : lC(xC(CC, "network-request-failed"))
                  }, jD(`https://apis.google.com/js/api.js?onload=${DC}`).catch((CC => lC(CC)))
                }
                AC()
              }
            })).catch((CC => {
              throw ta = null, CC
            }))
          }(CC), ta
        }
        const Ja = new TC(5e3, 15e3),
          Oa = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          Va = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function Ha(CC) {
          const DC = CC.config;
          jC(DC.authDomain, CC, "auth-domain-config-required");
          const lC = DC.emulator ? dC(DC, "emulator/auth/iframe") : `https://${CC.config.authDomain}/__/auth/iframe`,
            PC = {
              apiKey: DC.apiKey,
              appName: CC.name,
              v: aC.c
            },
            AC = Va.get(CC.config.apiHost);
          AC && (PC.eid = AC);
          const KC = CC._getFrameworks();
          return KC.length && (PC.fw = KC.join(",")), `${lC}?${(0,oC.jb)(PC).slice(1)}`
        }
        const Wa = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class ma {
          constructor(CC) {
            this.window = CC, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (CC) {}
          }
        }

        function fa(CC, DC, lC) {
          let aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            PC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const AC = Math.max((window.screen.availHeight - PC) / 2, 0).toString(),
            KC = Math.max((window.screen.availWidth - aC) / 2, 0).toString();
          let LC = "";
          const vC = Object.assign(Object.assign({}, Wa), {
              width: aC.toString(),
              height: PC.toString(),
              top: AC,
              left: KC
            }),
            bC = (0, oC.P)().toLowerCase();
          lC && (LC = kD(bC) ? "_blank" : lC), cD(bC) && (DC = DC || "http://localhost", vC.scrollbars = "yes");
          const cC = Object.entries(vC).reduce(((CC, DC) => {
            let [lC, oC] = DC;
            return `${CC}${lC}=${oC},`
          }), "");
          if (function() {
              var CC;
              return XD(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, oC.P)()) && !!(null === (CC = window.navigator) || void 0 === CC ? void 0 : CC.standalone)
            }(bC) && "_self" !== LC) return function(CC, DC) {
            const lC = document.createElement("a");
            lC.href = CC, lC.target = DC;
            const oC = document.createEvent("MouseEvent");
            oC.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), lC.dispatchEvent(oC)
          }(DC || "", LC), new ma(null);
          const hC = window.open(DC || "", LC, cC);
          jC(hC, CC, "popup-blocked");
          try {
            hC.focus()
          } catch (kC) {}
          return new ma(hC)
        }
        const Ga = "__/auth/handler",
          ga = "emulator/auth/handler",
          za = encodeURIComponent("fac");
        async function Ya(CC, DC, lC, PC, AC, KC) {
            jC(CC.config.authDomain, CC, "auth-domain-config-required"), jC(CC.config.apiKey, CC, "invalid-api-key");
            const LC = {
              apiKey: CC.config.apiKey,
              appName: CC.name,
              authType: lC,
              redirectUrl: PC,
              v: aC.c,
              eventId: AC
            };
            if (DC instanceof Cl) {
              DC.setDefaultLanguage(CC.languageCode), LC.providerId = DC.providerId || "", (0, oC.U)(DC.getCustomParameters()) || (LC.customParameters = JSON.stringify(DC.getCustomParameters()));
              for (const [CC, DC] of Object.entries(KC || {})) LC[CC] = DC
            }
            if (DC instanceof Dl) {
              const CC = DC.getScopes().filter((CC => "" !== CC));
              CC.length > 0 && (LC.scopes = CC.join(","))
            }
            CC.tenantId && (LC.tid = CC.tenantId);
            const vC = LC;
            for (const oC of Object.keys(vC)) void 0 === vC[oC] && delete vC[oC];
            const bC = await CC._getAppCheckToken(),
              cC = bC ? `#${za}=${encodeURIComponent(bC)}` : "";
            return `${function(CC){let{config:DC}=CC;if(!DC.emulator)return`
            https: //${DC.authDomain}/${Ga}`;return dC(DC,ga)}(CC)}?${(0,oC.jb)(vC).slice(1)}${cC}`}const Na="webStorageSupport";const pa=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=no,this._completeRedirectFn=Sa,this._overrideRedirectResult=Ra}async _openPopup(CC,DC,lC,oC){var aC;BC(null===(aC=this.eventManagers[CC._key()])||void 0===aC?void 0:aC.manager,"_initialize() not called before _openPopup()");return fa(CC,await Ya(CC,DC,lC,sC(),oC),uo())}async _openRedirect(CC,DC,lC,oC){await this._originValidation(CC);return function(CC){So().location.href=CC}(await Ya(CC,DC,lC,sC(),oC)),new Promise((()=>{}))}_initialize(CC){const DC=CC._key();if(this.eventManagers[DC]){const{manager:CC,promise:lC}=this.eventManagers[DC];return CC?Promise.resolve(CC):(BC(lC,"If manager is not set, promise should be"),lC)}const lC=this.initAndGetManager(CC);return this.eventManagers[DC]={promise:lC},lC.catch((()=>{delete this.eventManagers[DC]})),lC}async initAndGetManager(CC){const DC=await async function(CC){const DC=await Fa(CC),lC=So().gapi;return jC(lC,CC,"internal-error"),DC.open({where:document.body,url:Ha(CC),messageHandlersFilter:lC.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Oa,dontclear:!0},(DC=>new Promise((async(lC,oC)=>{await DC.restyle({setHideOnLeave:!1});const aC=xC(CC,"network-request-failed"),PC=So().setTimeout((()=>{oC(aC)}),Ja.get());function AC(){So().clearTimeout(PC),lC(DC)}DC.ping(AC).then(AC,(()=>{oC(aC)}))}))))}(CC),lC=new sa(CC);return DC.register("authEvent",(DC=>{jC(null===DC||void 0===DC?void 0:DC.authEvent,CC,"invalid-auth-event");return{status:lC.onEvent(DC.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[CC._key()]={manager:lC},this.iframes[CC._key()]=DC,lC}_isIframeWebStorageSupported(CC,DC){this.iframes[CC._key()].send(Na,{type:Na},(lC=>{var oC;const aC=null===(oC=null===lC||void 0===lC?void 0:lC[0])||void 0===oC?void 0:oC[Na];void 0!==aC&&DC(!!aC),EC(CC,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(CC){const DC=CC._key();return this.originValidationPromises[DC]||(this.originValidationPromises[DC]=Ma(CC)),this.originValidationPromises[DC]}get _shouldInitProactively(){return RD()||hD()||XD()}};class CP{constructor(CC){this.factorId=CC}_process(CC,DC,lC){switch(DC.type){case"enroll":return this._finalizeEnroll(CC,DC.credential,lC);case"signin":return this._finalizeSignIn(CC,DC.credential);default:return SC("unexpected MultiFactorSessionType")}}}class DP extends CP{constructor(CC){super("phone"),this.credential=CC}static _fromCredential(CC){return new DP(CC)}_finalizeEnroll(CC,DC,lC){return function(CC,DC){return tC(CC,"POST","/v2/accounts/mfaEnrollment:finalize",qC(CC,DC))}(CC,{idToken:DC,displayName:lC,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(CC,DC){return function(CC,DC){return tC(CC,"POST","/v2/accounts/mfaSignIn:finalize",qC(CC,DC))}(CC,{mfaPendingCredential:DC,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class lP{constructor(){}static assertion(CC){return DP._fromCredential(CC)}}lP.FACTOR_ID="phone";class oP{static assertionForEnrollment(CC,DC){return aP._fromSecret(CC,DC)}static assertionForSignIn(CC,DC){return aP._fromEnrollmentId(CC,DC)}static async generateSecret(CC){const DC=CC;jC("undefined"!==typeof DC.auth,"internal-error");const lC=await(oC=DC.auth,aC={idToken:DC.credential,totpEnrollmentInfo:{}},tC(oC,"POST","/v2/accounts/mfaEnrollment:start",qC(oC,aC)));var oC,aC;return PP._fromStartTotpMfaEnrollmentResponse(lC,DC.auth)}}oP.FACTOR_ID="totp";class aP extends CP{constructor(CC,DC,lC){super("totp"),this.otp=CC,this.enrollmentId=DC,this.secret=lC}static _fromSecret(CC,DC){return new aP(DC,void 0,CC)}static _fromEnrollmentId(CC,DC){return new aP(DC,CC)}async _finalizeEnroll(CC,DC,lC){return jC("undefined"!==typeof this.secret,CC,"argument-error"),function(CC,DC){return tC(CC,"POST","/v2/accounts/mfaEnrollment:finalize",qC(CC,DC))}(CC,{idToken:DC,displayName:lC,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(CC,DC){jC(void 0!==this.enrollmentId&&void 0!==this.otp,CC,"argument-error");const lC={verificationCode:this.otp};return function(CC,DC){return tC(CC,"POST","/v2/accounts/mfaSignIn:finalize",qC(CC,DC))}(CC,{mfaPendingCredential:DC,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:lC})}}class PP{constructor(CC,DC,lC,oC,aC,PC,AC){this.sessionInfo=PC,this.auth=AC,this.secretKey=CC,this.hashingAlgorithm=DC,this.codeLength=lC,this.codeIntervalSeconds=oC,this.enrollmentCompletionDeadline=aC}static _fromStartTotpMfaEnrollmentResponse(CC,DC){return new PP(CC.totpSessionInfo.sharedSecretKey,CC.totpSessionInfo.hashingAlgorithm,CC.totpSessionInfo.verificationCodeLength,CC.totpSessionInfo.periodSec,new Date(CC.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),CC.totpSessionInfo.sessionInfo,DC)}_makeTotpVerificationInfo(CC){return{sessionInfo:this.sessionInfo,verificationCode:CC}}generateQrCodeUrl(CC,DC){var lC;let oC=!1;return(AP(CC)||AP(DC))&&(oC=!0),oC&&(AP(CC)&&(CC=(null===(lC=this.auth.currentUser)||void 0===lC?void 0:lC.email)||"unknownuser"),AP(DC)&&(DC=this.auth.name)),`otpauth://totp/${DC}:${CC}?secret=${this.secretKey}&issuer=${DC}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function AP(CC){return"undefined"===typeof CC||0===(null===CC||void 0===CC?void 0:CC.length)}var KP="@firebase/auth",LP="0.23.2";class vP{constructor(CC){this.auth=CC,this.internalListeners=new Map}getUid(){var CC;return this.assertAuthConfigured(),(null===(CC=this.auth.currentUser)||void 0===CC?void 0:CC.uid)||null}async getToken(CC){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(CC)}}addAuthTokenListener(CC){if(this.assertAuthConfigured(),this.internalListeners.has(CC))return;const DC=this.auth.onIdTokenChanged((DC=>{CC((null===DC||void 0===DC?void 0:DC.stsTokenManager.accessToken)||null)}));this.internalListeners.set(CC,DC),this.updateProactiveRefresh()}removeAuthTokenListener(CC){this.assertAuthConfigured();const DC=this.internalListeners.get(CC);DC&&(this.internalListeners.delete(CC),DC(),this.updateProactiveRefresh())}assertAuthConfigured(){jC(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const bP=(0,oC.L)("authIdTokenMaxAge")||300;let cP=null;const hP=CC=>async DC=>{const lC=DC&&await DC.getIdTokenResult(),oC=lC&&((new Date).getTime()-Date.parse(lC.issuedAtTime))/1e3;if(oC&&oC>bP)return;const aC=null===lC||void 0===lC?void 0:lC.token;cP!==aC&&(cP=aC,await fetch(CC,{method:aC?"POST":"DELETE",headers:aC?{Authorization:`Bearer ${aC}`}:{}}))};function kP(){let CC=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,aC.x)();const DC=(0,aC.p)(CC,"auth");if(DC.isInitialized())return DC.getImmediate();const lC=MD(CC,{popupRedirectResolver:pa,persistence:[Fo,Eo,no]}),PC=(0,oC.L)("authTokenSyncURL");if(PC){const CC=hP(PC);Po(lC,CC,(()=>CC(lC.currentUser))),ao(lC,(DC=>CC(DC)))}const AC=(0,oC.I)("auth");return AC&&ID(lC,`http://${AC}`),lC}var QP;QP="Browser",(0,aC.q)(new KC.e("auth",((CC,DC)=>{let{options:lC}=DC;const oC=CC.getProvider("app").getImmediate(),aC=CC.getProvider("heartbeat"),PC=CC.getProvider("app-check-internal"),{apiKey:AC,authDomain:KC}=oC.options;jC(AC&&!AC.includes(":"),"invalid-api-key",{appName:oC.name});const LC={apiKey:AC,authDomain:KC,clientPlatform:QP,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:ED(QP)},vC=new UD(oC,aC,PC,LC);return function(CC,DC){const lC=(null===DC||void 0===DC?void 0:DC.persistence)||[],oC=(Array.isArray(lC)?lC:[lC]).map(PD);(null===DC||void 0===DC?void 0:DC.errorMap)&&CC._updateErrorMap(DC.errorMap),CC._initializeWithPersistence(oC,null===DC||void 0===DC?void 0:DC.popupRedirectResolver)}(vC,lC),vC}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((CC,DC,lC)=>{CC.getProvider("auth-internal").initialize()}))),(0,aC.q)(new KC.e("auth-internal",(CC=>(CC=>new vP(CC))(TD(CC.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,aC.I)(KP,LP,function(CC){switch(CC){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(QP)),(0,aC.I)(KP,LP,"esm2017")}};Object.freeze(modules);for(const CC in modules)Object.freeze(modules[CC]);