/*! For license information please see 31brog.319.f6e53135.chunk.js.LICENSE.txt */
export const id = 319;
export const ids = [319];
export const modules = {
    43306: (rr, Lr, tr) => {
        tr.r(Lr), tr.d(Lr, {
          ActionCodeOperation: () => yr,
          ActionCodeURL: () => VL,
          AuthCredential: () => PL,
          AuthErrorCodes: () => Zr,
          EmailAuthCredential: () => ML,
          EmailAuthProvider: () => UL,
          FacebookAuthProvider: () => pt,
          FactorId: () => kr,
          GithubAuthProvider: () => Kt,
          GoogleAuthProvider: () => st,
          OAuthCredential: () => mL,
          OAuthProvider: () => tt,
          OperationType: () => Nr,
          PhoneAuthCredential: () => QL,
          PhoneAuthProvider: () => ps,
          PhoneMultiFactorGenerator: () => sK,
          ProviderId: () => Sr,
          RecaptchaVerifier: () => Qp,
          SAMLAuthProvider: () => bt,
          SignInMethod: () => Rr,
          TotpMultiFactorGenerator: () => KK,
          TotpSecret: () => bK,
          TwitterAuthProvider: () => kt,
          applyActionCode: () => nt,
          beforeAuthStateChanged: () => Kp,
          browserLocalPersistence: () => xp,
          browserPopupRedirectResolver: () => LK,
          browserSessionPersistence: () => gp,
          checkActionCode: () => Dt,
          confirmPasswordReset: () => it,
          connectAuthEmulator: () => TL,
          createUserWithEmailAndPassword: () => Jt,
          debugErrorMap: () => Br,
          deleteUser: () => Rp,
          fetchSignInMethodsForEmail: () => At,
          getAdditionalUserInfo: () => Lp,
          getAuth: () => aK,
          getIdToken: () => Mr,
          getIdTokenResult: () => hr,
          getMultiFactorResolver: () => qp,
          getRedirectResult: () => us,
          inMemoryPersistence: () => bL,
          indexedDBLocalPersistence: () => op,
          initializeAuth: () => DL,
          initializeRecaptchaConfig: () => pp,
          isSignInWithEmailLink: () => ot,
          linkWithCredential: () => ct,
          linkWithPhoneNumber: () => Up,
          linkWithPopup: () => qs,
          linkWithRedirect: () => fs,
          multiFactor: () => ep,
          onAuthStateChanged: () => Cp,
          onIdTokenChanged: () => sp,
          parseActionCodeURL: () => zL,
          prodErrorMap: () => ar,
          reauthenticateWithCredential: () => lt,
          reauthenticateWithPhoneNumber: () => rs,
          reauthenticateWithPopup: () => ys,
          reauthenticateWithRedirect: () => ls,
          reload: () => rL,
          sendEmailVerification: () => dt,
          sendPasswordResetEmail: () => Ft,
          sendSignInLinkToEmail: () => Pt,
          setPersistence: () => tp,
          signInAnonymously: () => yt,
          signInWithCredential: () => gt,
          signInWithCustomToken: () => ft,
          signInWithEmailAndPassword: () => Wt,
          signInWithEmailLink: () => Ot,
          signInWithPhoneNumber: () => zp,
          signInWithPopup: () => Ns,
          signInWithRedirect: () => cs,
          signOut: () => Sp,
          unlink: () => Zt,
          updateCurrentUser: () => kp,
          updateEmail: () => Mt,
          updatePassword: () => ht,
          updatePhoneNumber: () => ts,
          updateProfile: () => Xt,
          useDeviceLanguage: () => bp,
          verifyBeforeUpdateEmail: () => It,
          verifyPasswordResetCode: () => Tt
        });
        var pr = tr(43289),
          sr = tr(43282);

        function Kr(rr, Lr) {
          var tr = {};
          for (var pr in rr) Object.prototype.hasOwnProperty.call(rr, pr) && Lr.indexOf(pr) < 0 && (tr[pr] = rr[pr]);
          if (null != rr && "function" === typeof Object.getOwnPropertySymbols) {
            var sr = 0;
            for (pr = Object.getOwnPropertySymbols(rr); sr < pr.length; sr++) Lr.indexOf(pr[sr]) < 0 && Object.prototype.propertyIsEnumerable.call(rr, pr[sr]) && (tr[pr[sr]] = rr[pr[sr]])
          }
          return tr
        }
        Object.create;
        Object.create;
        "function" === typeof SuppressedError && SuppressedError;
        var Cr = tr(43292),
          br = tr(43286);
        const kr = {
            PHONE: "phone",
            TOTP: "totp"
          },
          Sr = {
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PASSWORD: "password",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          Rr = {
            EMAIL_LINK: "emailLink",
            EMAIL_PASSWORD: "password",
            FACEBOOK: "facebook.com",
            GITHUB: "github.com",
            GOOGLE: "google.com",
            PHONE: "phone",
            TWITTER: "twitter.com"
          },
          Nr = {
            LINK: "link",
            REAUTHENTICATE: "reauthenticate",
            SIGN_IN: "signIn"
          },
          yr = {
            EMAIL_SIGNIN: "EMAIL_SIGNIN",
            PASSWORD_RESET: "PASSWORD_RESET",
            RECOVER_EMAIL: "RECOVER_EMAIL",
            REVERT_SECOND_FACTOR_ADDITION: "REVERT_SECOND_FACTOR_ADDITION",
            VERIFY_AND_CHANGE_EMAIL: "VERIFY_AND_CHANGE_EMAIL",
            VERIFY_EMAIL: "VERIFY_EMAIL"
          };

        function qr() {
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
          ar = qr,
          er = new pr.h("auth", "Firebase", {
            "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."
          }),
          Zr = {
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
          vr = new Cr.c("@firebase/auth");

        function wr(rr) {
          if (vr.logLevel <= Cr.b.ERROR) {
            for (var Lr = arguments.length, tr = new Array(Lr > 1 ? Lr - 1 : 0), pr = 1; pr < Lr; pr++) tr[pr - 1] = arguments[pr];
            vr.error(`Auth (${sr.e}): ${rr}`, ...tr)
          }
        }

        function xr(rr) {
          for (var Lr = arguments.length, tr = new Array(Lr > 1 ? Lr - 1 : 0), pr = 1; pr < Lr; pr++) tr[pr - 1] = arguments[pr];
          throw lr(rr, ...tr)
        }

        function jr(rr) {
          for (var Lr = arguments.length, tr = new Array(Lr > 1 ? Lr - 1 : 0), pr = 1; pr < Lr; pr++) tr[pr - 1] = arguments[pr];
          return lr(rr, ...tr)
        }

        function gr(rr, Lr, tr) {
          const sr = Object.assign(Object.assign({}, ar()), {
            [Lr]: tr
          });
          return new pr.h("auth", "Firebase", sr).create(Lr, {
            appName: rr.name
          })
        }

        function cr(rr, Lr, tr) {
          if (!(Lr instanceof tr)) throw tr.name !== Lr.constructor.name && xr(rr, "argument-error"), gr(rr, "argument-error", `Type of ${Lr.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
        }

        function lr(rr) {
          for (var Lr = arguments.length, tr = new Array(Lr > 1 ? Lr - 1 : 0), pr = 1; pr < Lr; pr++) tr[pr - 1] = arguments[pr];
          if ("string" !== typeof rr) {
            const Lr = tr[0],
              pr = [...tr.slice(1)];
            return pr[0] && (pr[0].appName = rr.name), rr._errorFactory.create(Lr, ...pr)
          }
          return er.create(rr, ...tr)
        }

        function fr(rr, Lr) {
          if (!rr) {
            for (var tr = arguments.length, pr = new Array(tr > 2 ? tr - 2 : 0), sr = 2; sr < tr; sr++) pr[sr - 2] = arguments[sr];
            throw lr(Lr, ...pr)
          }
        }

        function ur(rr) {
          const Lr = "INTERNAL ASSERTION FAILED: " + rr;
          throw wr(Lr), new Error(Lr)
        }

        function Hr(rr, Lr) {
          rr || ur(Lr)
        }

        function Er() {
          var rr;
          return "undefined" !== typeof self && (null === (rr = self.location) || void 0 === rr ? void 0 : rr.href) || ""
        }

        function Yr() {
          return "http:" === Fr() || "https:" === Fr()
        }

        function Fr() {
          var rr;
          return "undefined" !== typeof self && (null === (rr = self.location) || void 0 === rr ? void 0 : rr.protocol) || null
        }
        class ir {
          constructor(rr, Lr) {
            this.shortDelay = rr, this.longDelay = Lr, Hr(Lr > rr, "Short delay should be less than long delay!"), this.isMobile = (0, pr.eb)() || (0, pr.ib)()
          }
          get() {
            return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (Yr() || (0, pr.S)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.shortDelay
          }
        }

        function nr(rr, Lr) {
          Hr(rr.emulator, "Emulator should always be set here");
          const {
            url: tr
          } = rr.emulator;
          return Lr ? `${tr}${Lr.startsWith("/")?Lr.slice(1):Lr}` : tr
        }
        class Dr {
          static initialize(rr, Lr, tr) {
            this.fetchImpl = rr, Lr && (this.headersImpl = Lr), tr && (this.responseImpl = tr)
          }
          static fetch() {
            return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void ur("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static headers() {
            return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void ur("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
          static response() {
            return this.responseImpl ? this.responseImpl : "undefined" !== typeof self && "Response" in self ? self.Response : void ur("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
          }
        }
        const Tr = {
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
          Jr = new ir(3e4, 6e4);

        function Wr(rr, Lr) {
          return rr.tenantId && !Lr.tenantId ? Object.assign(Object.assign({}, Lr), {
            tenantId: rr.tenantId
          }) : Lr
        }
        async function Pr(rr, Lr, tr, sr) {
          return or(rr, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, (async () => {
            let Kr = {},
              Cr = {};
            sr && ("GET" === Lr ? Cr = sr : Kr = {
              body: JSON.stringify(sr)
            });
            const br = (0, pr.mb)(Object.assign({
                key: rr.config.apiKey
              }, Cr)).slice(1),
              kr = await rr._getAdditionalHeaders();
            return kr["Content-Type"] = "application/json", rr.languageCode && (kr["X-Firebase-Locale"] = rr.languageCode), Dr.fetch()(Ar(rr, rr.config.apiHost, tr, br), Object.assign({
              method: Lr,
              headers: kr,
              referrerPolicy: "no-referrer"
            }, Kr))
          }))
        }
        async function or(rr, Lr, tr) {
          rr._canInitEmulator = !1;
          const sr = Object.assign(Object.assign({}, Tr), Lr);
          try {
            const Lr = new dr(rr),
              pr = await Promise.race([tr(), Lr.promise]);
            Lr.clearNetworkTimeout();
            const Kr = await pr.json();
            if ("needConfirmation" in Kr) throw Ir(rr, "account-exists-with-different-credential", Kr);
            if (pr.ok && !("errorMessage" in Kr)) return Kr;
            {
              const Lr = pr.ok ? Kr.errorMessage : Kr.error.message,
                [tr, Cr] = Lr.split(" : ");
              if ("FEDERATED_USER_ID_ALREADY_LINKED" === tr) throw Ir(rr, "credential-already-in-use", Kr);
              if ("EMAIL_EXISTS" === tr) throw Ir(rr, "email-already-in-use", Kr);
              if ("USER_DISABLED" === tr) throw Ir(rr, "user-disabled", Kr);
              const br = sr[tr] || tr.toLowerCase().replace(/[_\s]+/g, "-");
              if (Cr) throw gr(rr, br, Cr);
              xr(rr, br)
            }
          } catch (Kr) {
            if (Kr instanceof pr.j) throw Kr;
            xr(rr, "network-request-failed", {
              message: String(Kr)
            })
          }
        }
        async function Or(rr, Lr, tr, pr) {
          let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
          const Kr = await Pr(rr, Lr, tr, pr, sr);
          return "mfaPendingCredential" in Kr && xr(rr, "multi-factor-auth-required", {
            _serverResponse: Kr
          }), Kr
        }

        function Ar(rr, Lr, tr, pr) {
          const sr = `${Lr}${tr}?${pr}`;
          return rr.config.emulator ? nr(rr.config, sr) : `${rr.config.apiScheme}://${sr}`
        }
        class dr {
          constructor(rr) {
            this.auth = rr, this.timer = null, this.promise = new Promise(((rr, Lr) => {
              this.timer = setTimeout((() => Lr(jr(this.auth, "network-request-failed"))), Jr.get())
            }))
          }
          clearNetworkTimeout() {
            clearTimeout(this.timer)
          }
        }

        function Ir(rr, Lr, tr) {
          const pr = {
            appName: rr.name
          };
          tr.email && (pr.email = tr.email), tr.phoneNumber && (pr.phoneNumber = tr.phoneNumber);
          const sr = jr(rr, Lr, pr);
          return sr.customData._tokenResponse = tr, sr
        }

        function Xr(rr) {
          if (rr) try {
            const Lr = new Date(Number(rr));
            if (!isNaN(Lr.getTime())) return Lr.toUTCString()
          } catch (Lr) {}
        }

        function Mr(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          return (0, pr.N)(rr).getIdToken(Lr)
        }
        async function hr(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          const tr = (0, pr.N)(rr),
            sr = await tr.getIdToken(Lr),
            Kr = Gr(sr);
          fr(Kr && Kr.exp && Kr.auth_time && Kr.iat, tr.auth, "internal-error");
          const Cr = "object" === typeof Kr.firebase ? Kr.firebase : void 0,
            br = null === Cr || void 0 === Cr ? void 0 : Cr.sign_in_provider;
          return {
            claims: Kr,
            token: sr,
            authTime: Xr(mr(Kr.auth_time)),
            issuedAtTime: Xr(mr(Kr.iat)),
            expirationTime: Xr(mr(Kr.exp)),
            signInProvider: br || null,
            signInSecondFactor: (null === Cr || void 0 === Cr ? void 0 : Cr.sign_in_second_factor) || null
          }
        }

        function mr(rr) {
          return 1e3 * Number(rr)
        }

        function Gr(rr) {
          const [Lr, tr, sr] = rr.split(".");
          if (void 0 === Lr || void 0 === tr || void 0 === sr) return wr("JWT malformed, contained fewer than 3 sections"), null;
          try {
            const rr = (0, pr.n)(tr);
            return rr ? JSON.parse(rr) : (wr("Failed to decode base64 JWT payload"), null)
          } catch (Kr) {
            return wr("Caught error parsing JWT payload as JSON", null === Kr || void 0 === Kr ? void 0 : Kr.toString()), null
          }
        }
        async function Qr(rr, Lr) {
          if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return Lr;
          try {
            return await Lr
          } catch (tr) {
            throw tr instanceof pr.j && function(rr) {
              let {
                code: Lr
              } = rr;
              return "auth/user-disabled" === Lr || "auth/user-token-expired" === Lr
            }(tr) && rr.auth.currentUser === rr && await rr.auth.signOut(), tr
          }
        }
        class Vr {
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
            var Lr;
            if (rr) {
              const rr = this.errorBackoff;
              return this.errorBackoff = Math.min(2 * this.errorBackoff, 96e4), rr
            } {
              this.errorBackoff = 3e4;
              const rr = (null !== (Lr = this.user.stsTokenManager.expirationTime) && void 0 !== Lr ? Lr : 0) - Date.now() - 3e5;
              return Math.max(0, rr)
            }
          }
          schedule() {
            let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            if (!this.isRunning) return;
            const Lr = this.getInterval(rr);
            this.timerId = setTimeout((async () => {
              await this.iteration()
            }), Lr)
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
        class zr {
          constructor(rr, Lr) {
            this.createdAt = rr, this.lastLoginAt = Lr, this._initializeTime()
          }
          _initializeTime() {
            this.lastSignInTime = Xr(this.lastLoginAt), this.creationTime = Xr(this.createdAt)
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
        async function Ur(rr) {
          var Lr;
          const tr = rr.auth,
            pr = await rr.getIdToken(),
            sr = await Qr(rr, async function(rr, Lr) {
              return Pr(rr, "POST", "/v1/accounts:lookup", Lr)
            }(tr, {
              idToken: pr
            }));
          fr(null === sr || void 0 === sr ? void 0 : sr.users.length, tr, "internal-error");
          const Cr = sr.users[0];
          rr._notifyReloadListener(Cr);
          const br = (null === (Lr = Cr.providerUserInfo) || void 0 === Lr ? void 0 : Lr.length) ? Cr.providerUserInfo.map((rr => {
            var {
              providerId: Lr
            } = rr, tr = Kr(rr, ["providerId"]);
            return {
              providerId: Lr,
              uid: tr.rawId || "",
              displayName: tr.displayName || null,
              email: tr.email || null,
              phoneNumber: tr.phoneNumber || null,
              photoURL: tr.photoUrl || null
            }
          })) : [];
          const kr = (Sr = rr.providerData, Rr = br, [...Sr.filter((rr => !Rr.some((Lr => Lr.providerId === rr.providerId)))), ...Rr]);
          var Sr, Rr;
          const Nr = rr.isAnonymous,
            yr = !(rr.email && Cr.passwordHash) && !(null === kr || void 0 === kr ? void 0 : kr.length),
            qr = !!Nr && yr,
            Br = {
              uid: Cr.localId,
              displayName: Cr.displayName || null,
              photoURL: Cr.photoUrl || null,
              email: Cr.email || null,
              emailVerified: Cr.emailVerified || !1,
              phoneNumber: Cr.phoneNumber || null,
              tenantId: Cr.tenantId || null,
              providerData: kr,
              metadata: new zr(Cr.createdAt, Cr.lastLoginAt),
              isAnonymous: qr
            };
          Object.assign(rr, Br)
        }
        async function rL(rr) {
          const Lr = (0, pr.N)(rr);
          await Ur(Lr), await Lr.auth._persistUserIfCurrent(Lr), Lr.auth._notifyListenersIfCurrent(Lr)
        }
        class LL {
          constructor() {
            this.refreshToken = null, this.accessToken = null, this.expirationTime = null
          }
          get isExpired() {
            return !this.expirationTime || Date.now() > this.expirationTime - 3e4
          }
          updateFromServerResponse(rr) {
            fr(rr.idToken, "internal-error"), fr("undefined" !== typeof rr.idToken, "internal-error"), fr("undefined" !== typeof rr.refreshToken, "internal-error");
            const Lr = "expiresIn" in rr && "undefined" !== typeof rr.expiresIn ? Number(rr.expiresIn) : function(rr) {
              const Lr = Gr(rr);
              return fr(Lr, "internal-error"), fr("undefined" !== typeof Lr.exp, "internal-error"), fr("undefined" !== typeof Lr.iat, "internal-error"), Number(Lr.exp) - Number(Lr.iat)
            }(rr.idToken);
            this.updateTokensAndExpiration(rr.idToken, rr.refreshToken, Lr)
          }
          async getToken(rr) {
            let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            return fr(!this.accessToken || this.refreshToken, rr, "user-token-expired"), Lr || !this.accessToken || this.isExpired ? this.refreshToken ? (await this.refresh(rr, this.refreshToken), this.accessToken) : null : this.accessToken
          }
          clearRefreshToken() {
            this.refreshToken = null
          }
          async refresh(rr, Lr) {
            const {
              accessToken: tr,
              refreshToken: sr,
              expiresIn: Kr
            } = await async function(rr, Lr) {
              const tr = await or(rr, {}, (async () => {
                const tr = (0, pr.mb)({
                    grant_type: "refresh_token",
                    refresh_token: Lr
                  }).slice(1),
                  {
                    tokenApiHost: sr,
                    apiKey: Kr
                  } = rr.config,
                  Cr = Ar(rr, sr, "/v1/token", `key=${Kr}`),
                  br = await rr._getAdditionalHeaders();
                return br["Content-Type"] = "application/x-www-form-urlencoded", Dr.fetch()(Cr, {
                  method: "POST",
                  headers: br,
                  body: tr
                })
              }));
              return {
                accessToken: tr.access_token,
                expiresIn: tr.expires_in,
                refreshToken: tr.refresh_token
              }
            }(rr, Lr);
            this.updateTokensAndExpiration(tr, sr, Number(Kr))
          }
          updateTokensAndExpiration(rr, Lr, tr) {
            this.refreshToken = Lr || null, this.accessToken = rr || null, this.expirationTime = Date.now() + 1e3 * tr
          }
          static fromJSON(rr, Lr) {
            const {
              refreshToken: tr,
              accessToken: pr,
              expirationTime: sr
            } = Lr, Kr = new LL;
            return tr && (fr("string" === typeof tr, "internal-error", {
              appName: rr
            }), Kr.refreshToken = tr), pr && (fr("string" === typeof pr, "internal-error", {
              appName: rr
            }), Kr.accessToken = pr), sr && (fr("number" === typeof sr, "internal-error", {
              appName: rr
            }), Kr.expirationTime = sr), Kr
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
            return Object.assign(new LL, this.toJSON())
          }
          _performRefresh() {
            return ur("not implemented")
          }
        }

        function tL(rr, Lr) {
          fr("string" === typeof rr || "undefined" === typeof rr, "internal-error", {
            appName: Lr
          })
        }
        class pL {
          constructor(rr) {
            var {
              uid: Lr,
              auth: tr,
              stsTokenManager: pr
            } = rr, sr = Kr(rr, ["uid", "auth", "stsTokenManager"]);
            this.providerId = "firebase", this.proactiveRefresh = new Vr(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = Lr, this.auth = tr, this.stsTokenManager = pr, this.accessToken = pr.accessToken, this.displayName = sr.displayName || null, this.email = sr.email || null, this.emailVerified = sr.emailVerified || !1, this.phoneNumber = sr.phoneNumber || null, this.photoURL = sr.photoURL || null, this.isAnonymous = sr.isAnonymous || !1, this.tenantId = sr.tenantId || null, this.providerData = sr.providerData ? [...sr.providerData] : [], this.metadata = new zr(sr.createdAt || void 0, sr.lastLoginAt || void 0)
          }
          async getIdToken(rr) {
            const Lr = await Qr(this, this.stsTokenManager.getToken(this.auth, rr));
            return fr(Lr, this.auth, "internal-error"), this.accessToken !== Lr && (this.accessToken = Lr, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), Lr
          }
          getIdTokenResult(rr) {
            return hr(this, rr)
          }
          reload() {
            return rL(this)
          }
          _assign(rr) {
            this !== rr && (fr(this.uid === rr.uid, this.auth, "internal-error"), this.displayName = rr.displayName, this.photoURL = rr.photoURL, this.email = rr.email, this.emailVerified = rr.emailVerified, this.phoneNumber = rr.phoneNumber, this.isAnonymous = rr.isAnonymous, this.tenantId = rr.tenantId, this.providerData = rr.providerData.map((rr => Object.assign({}, rr))), this.metadata._copy(rr.metadata), this.stsTokenManager._assign(rr.stsTokenManager))
          }
          _clone(rr) {
            const Lr = new pL(Object.assign(Object.assign({}, this), {
              auth: rr,
              stsTokenManager: this.stsTokenManager._clone()
            }));
            return Lr.metadata._copy(this.metadata), Lr
          }
          _onReload(rr) {
            fr(!this.reloadListener, this.auth, "internal-error"), this.reloadListener = rr, this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), this.reloadUserInfo = null)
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
            let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              tr = !1;
            rr.idToken && rr.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(rr), tr = !0), Lr && await Ur(this), await this.auth._persistUserIfCurrent(this), tr && this.auth._notifyListenersIfCurrent(this)
          }
          async delete() {
            const rr = await this.getIdToken();
            return await Qr(this, async function(rr, Lr) {
              return Pr(rr, "POST", "/v1/accounts:delete", Lr)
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
          static _fromJSON(rr, Lr) {
            var tr, pr, sr, Kr, Cr, br, kr, Sr;
            const Rr = null !== (tr = Lr.displayName) && void 0 !== tr ? tr : void 0,
              Nr = null !== (pr = Lr.email) && void 0 !== pr ? pr : void 0,
              yr = null !== (sr = Lr.phoneNumber) && void 0 !== sr ? sr : void 0,
              qr = null !== (Kr = Lr.photoURL) && void 0 !== Kr ? Kr : void 0,
              Br = null !== (Cr = Lr.tenantId) && void 0 !== Cr ? Cr : void 0,
              ar = null !== (br = Lr._redirectEventId) && void 0 !== br ? br : void 0,
              er = null !== (kr = Lr.createdAt) && void 0 !== kr ? kr : void 0,
              Zr = null !== (Sr = Lr.lastLoginAt) && void 0 !== Sr ? Sr : void 0,
              {
                uid: vr,
                emailVerified: wr,
                isAnonymous: xr,
                providerData: jr,
                stsTokenManager: gr
              } = Lr;
            fr(vr && gr, rr, "internal-error");
            const cr = LL.fromJSON(this.name, gr);
            fr("string" === typeof vr, rr, "internal-error"), tL(Rr, rr.name), tL(Nr, rr.name), fr("boolean" === typeof wr, rr, "internal-error"), fr("boolean" === typeof xr, rr, "internal-error"), tL(yr, rr.name), tL(qr, rr.name), tL(Br, rr.name), tL(ar, rr.name), tL(er, rr.name), tL(Zr, rr.name);
            const lr = new pL({
              uid: vr,
              auth: rr,
              email: Nr,
              emailVerified: wr,
              displayName: Rr,
              isAnonymous: xr,
              photoURL: qr,
              phoneNumber: yr,
              tenantId: Br,
              stsTokenManager: cr,
              createdAt: er,
              lastLoginAt: Zr
            });
            return jr && Array.isArray(jr) && (lr.providerData = jr.map((rr => Object.assign({}, rr)))), ar && (lr._redirectEventId = ar), lr
          }
          static async _fromIdTokenResponse(rr, Lr) {
            let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const pr = new LL;
            pr.updateFromServerResponse(Lr);
            const sr = new pL({
              uid: Lr.localId,
              auth: rr,
              stsTokenManager: pr,
              isAnonymous: tr
            });
            return await Ur(sr), sr
          }
        }
        const sL = new Map;

        function KL(rr) {
          Hr(rr instanceof Function, "Expected a class definition");
          let Lr = sL.get(rr);
          return Lr ? (Hr(Lr instanceof rr, "Instance stored in cache mismatched with class"), Lr) : (Lr = new rr, sL.set(rr, Lr), Lr)
        }
        class CL {
          constructor() {
            this.type = "NONE", this.storage = {}
          }
          async _isAvailable() {
            return !0
          }
          async _set(rr, Lr) {
            this.storage[rr] = Lr
          }
          async _get(rr) {
            const Lr = this.storage[rr];
            return void 0 === Lr ? null : Lr
          }
          async _remove(rr) {
            delete this.storage[rr]
          }
          _addListener(rr, Lr) {}
          _removeListener(rr, Lr) {}
        }
        CL.type = "NONE";
        const bL = CL;

        function kL(rr, Lr, tr) {
          return `firebase:${rr}:${Lr}:${tr}`
        }
        class SL {
          constructor(rr, Lr, tr) {
            this.persistence = rr, this.auth = Lr, this.userKey = tr;
            const {
              config: pr,
              name: sr
            } = this.auth;
            this.fullUserKey = kL(this.userKey, pr.apiKey, sr), this.fullPersistenceKey = kL("persistence", pr.apiKey, sr), this.boundEventHandler = Lr._onStorageEvent.bind(Lr), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
          }
          setCurrentUser(rr) {
            return this.persistence._set(this.fullUserKey, rr.toJSON())
          }
          async getCurrentUser() {
            const rr = await this.persistence._get(this.fullUserKey);
            return rr ? pL._fromJSON(this.auth, rr) : null
          }
          removeCurrentUser() {
            return this.persistence._remove(this.fullUserKey)
          }
          savePersistenceForRedirect() {
            return this.persistence._set(this.fullPersistenceKey, this.persistence.type)
          }
          async setPersistence(rr) {
            if (this.persistence === rr) return;
            const Lr = await this.getCurrentUser();
            return await this.removeCurrentUser(), this.persistence = rr, Lr ? this.setCurrentUser(Lr) : void 0
          }
          delete() {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler)
          }
          static async create(rr, Lr) {
            let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "authUser";
            if (!Lr.length) return new SL(KL(bL), rr, tr);
            const pr = (await Promise.all(Lr.map((async rr => {
              if (await rr._isAvailable()) return rr
            })))).filter((rr => rr));
            let sr = pr[0] || KL(bL);
            const Kr = kL(tr, rr.config.apiKey, rr.name);
            let Cr = null;
            for (const Sr of Lr) try {
              const Lr = await Sr._get(Kr);
              if (Lr) {
                const tr = pL._fromJSON(rr, Lr);
                Sr !== sr && (Cr = tr), sr = Sr;
                break
              }
            } catch (kr) {}
            const br = pr.filter((rr => rr._shouldAllowMigration));
            return sr._shouldAllowMigration && br.length ? (sr = br[0], Cr && await sr._set(Kr, Cr.toJSON()), await Promise.all(Lr.map((async rr => {
              if (rr !== sr) try {
                await rr._remove(Kr)
              } catch (kr) {}
            }))), new SL(sr, rr, tr)) : new SL(sr, rr, tr)
          }
        }

        function RL(rr) {
          const Lr = rr.toLowerCase();
          if (Lr.includes("opera/") || Lr.includes("opr/") || Lr.includes("opios/")) return "Opera";
          if (BL(Lr)) return "IEMobile";
          if (Lr.includes("msie") || Lr.includes("trident/")) return "IE";
          if (Lr.includes("edge/")) return "Edge";
          if (NL(Lr)) return "Firefox";
          if (Lr.includes("silk/")) return "Silk";
          if (eL(Lr)) return "Blackberry";
          if (ZL(Lr)) return "Webos";
          if (yL(Lr)) return "Safari";
          if ((Lr.includes("chrome/") || qL(Lr)) && !Lr.includes("edge/")) return "Chrome";
          if (aL(Lr)) return "Android";
          {
            const Lr = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
              tr = rr.match(Lr);
            if (2 === (null === tr || void 0 === tr ? void 0 : tr.length)) return tr[1]
          }
          return "Other"
        }

        function NL() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, pr.P)();
          return /firefox\//i.test(rr)
        }

        function yL() {
          const rr = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, pr.P)()).toLowerCase();
          return rr.includes("safari/") && !rr.includes("chrome/") && !rr.includes("crios/") && !rr.includes("android")
        }

        function qL() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, pr.P)();
          return /crios\//i.test(rr)
        }

        function BL() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, pr.P)();
          return /iemobile/i.test(rr)
        }

        function aL() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, pr.P)();
          return /android/i.test(rr)
        }

        function eL() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, pr.P)();
          return /blackberry/i.test(rr)
        }

        function ZL() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, pr.P)();
          return /webos/i.test(rr)
        }

        function vL() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, pr.P)();
          return /iphone|ipad|ipod/i.test(rr) || /macintosh/i.test(rr) && /mobile/i.test(rr)
        }

        function wL() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, pr.P)();
          return vL(rr) || aL(rr) || ZL(rr) || eL(rr) || /windows phone/i.test(rr) || BL(rr)
        }

        function xL(rr) {
          let Lr, tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
          switch (rr) {
            case "Browser":
              Lr = RL((0, pr.P)());
              break;
            case "Worker":
              Lr = `${RL((0,pr.P)())}-${rr}`;
              break;
            default:
              Lr = rr
          }
          const Kr = tr.length ? tr.join(",") : "FirebaseCore-web";
          return `${Lr}/JsCore/${sr.e}/${Kr}`
        }
        async function jL(rr, Lr) {
          return Pr(rr, "GET", "/v2/recaptchaConfig", Wr(rr, Lr))
        }

        function gL(rr) {
          return void 0 !== rr && void 0 !== rr.getResponse
        }

        function cL(rr) {
          return void 0 !== rr && void 0 !== rr.enterprise
        }
        class lL {
          constructor(rr) {
            if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === rr.recaptchaKey) throw new Error("recaptchaKey undefined");
            this.siteKey = rr.recaptchaKey.split("/")[3], this.emailPasswordEnabled = rr.recaptchaEnforcementState.some((rr => "EMAIL_PASSWORD_PROVIDER" === rr.provider && "OFF" !== rr.enforcementState))
          }
        }

        function fL(rr) {
          return new Promise(((Lr, tr) => {
            const pr = document.createElement("script");
            pr.setAttribute("src", rr), pr.onload = Lr, pr.onerror = rr => {
                const Lr = jr("internal-error");
                Lr.customData = rr, tr(Lr)
              }, pr.type = "text/javascript", pr.charset = "UTF-8",
              function() {
                var rr, Lr;
                return null !== (Lr = null === (rr = document.getElementsByTagName("head")) || void 0 === rr ? void 0 : rr[0]) && void 0 !== Lr ? Lr : document
              }().appendChild(pr)
          }))
        }

        function uL(rr) {
          return `__${rr}${Math.floor(1e6*Math.random())}`
        }
        class HL {
          constructor(rr) {
            this.type = "recaptcha-enterprise", this.auth = iL(rr)
          }
          async verify() {
            let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
              Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];

            function tr(Lr, tr, pr) {
              const sr = window.grecaptcha;
              cL(sr) ? sr.enterprise.ready((() => {
                sr.enterprise.execute(Lr, {
                  action: rr
                }).then((rr => {
                  tr(rr)
                })).catch((() => {
                  tr("NO_RECAPTCHA")
                }))
              })) : pr(Error("No reCAPTCHA enterprise script loaded."))
            }
            return new Promise(((rr, pr) => {
              (async function(rr) {
                if (!Lr) {
                  if (null == rr.tenantId && null != rr._agentRecaptchaConfig) return rr._agentRecaptchaConfig.siteKey;
                  if (null != rr.tenantId && void 0 !== rr._tenantRecaptchaConfigs[rr.tenantId]) return rr._tenantRecaptchaConfigs[rr.tenantId].siteKey
                }
                return new Promise((async (Lr, tr) => {
                  jL(rr, {
                    clientType: "CLIENT_TYPE_WEB",
                    version: "RECAPTCHA_ENTERPRISE"
                  }).then((pr => {
                    if (void 0 !== pr.recaptchaKey) {
                      const tr = new lL(pr);
                      return null == rr.tenantId ? rr._agentRecaptchaConfig = tr : rr._tenantRecaptchaConfigs[rr.tenantId] = tr, Lr(tr.siteKey)
                    }
                    tr(new Error("recaptcha Enterprise site key undefined"))
                  })).catch((rr => {
                    tr(rr)
                  }))
                }))
              })(this.auth).then((sr => {
                if (!Lr && cL(window.grecaptcha)) tr(sr, rr, pr);
                else {
                  if ("undefined" === typeof window) return void pr(new Error("RecaptchaVerifier is only supported in browser"));
                  fL("https://www.google.com/recaptcha/enterprise.js?render=" + sr).then((() => {
                    tr(sr, rr, pr)
                  })).catch((rr => {
                    pr(rr)
                  }))
                }
              })).catch((rr => {
                pr(rr)
              }))
            }))
          }
        }
        async function EL(rr, Lr, tr) {
          let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          const sr = new HL(rr);
          let Kr;
          try {
            Kr = await sr.verify(tr)
          } catch (br) {
            Kr = await sr.verify(tr, !0)
          }
          const Cr = Object.assign({}, Lr);
          return pr ? Object.assign(Cr, {
            captchaResp: Kr
          }) : Object.assign(Cr, {
            captchaResponse: Kr
          }), Object.assign(Cr, {
            clientType: "CLIENT_TYPE_WEB"
          }), Object.assign(Cr, {
            recaptchaVersion: "RECAPTCHA_ENTERPRISE"
          }), Cr
        }
        class YL {
          constructor(rr) {
            this.auth = rr, this.queue = []
          }
          pushCallback(rr, Lr) {
            const tr = Lr => new Promise(((tr, pr) => {
              try {
                tr(rr(Lr))
              } catch (sr) {
                pr(sr)
              }
            }));
            tr.onAbort = Lr, this.queue.push(tr);
            const pr = this.queue.length - 1;
            return () => {
              this.queue[pr] = () => Promise.resolve()
            }
          }
          async runMiddleware(rr) {
            if (this.auth.currentUser === rr) return;
            const Lr = [];
            try {
              for (const tr of this.queue) await tr(rr), tr.onAbort && Lr.push(tr.onAbort)
            } catch (tr) {
              Lr.reverse();
              for (const rr of Lr) try {
                rr()
              } catch (pr) {}
              throw this.auth._errorFactory.create("login-blocked", {
                originalMessage: null === tr || void 0 === tr ? void 0 : tr.message
              })
            }
          }
        }
        class FL {
          constructor(rr, Lr, tr, pr) {
            this.app = rr, this.heartbeatServiceProvider = Lr, this.appCheckServiceProvider = tr, this.config = pr, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new nL(this), this.idTokenSubscription = new nL(this), this.beforeStateQueue = new YL(this), this.redirectUser = null, this.isProactiveRefreshEnabled = !1, this._canInitEmulator = !0, this._isInitialized = !1, this._deleted = !1, this._initializationPromise = null, this._popupRedirectResolver = null, this._errorFactory = er, this._agentRecaptchaConfig = null, this._tenantRecaptchaConfigs = {}, this.lastNotifiedUid = void 0, this.languageCode = null, this.tenantId = null, this.settings = {
              appVerificationDisabledForTesting: !1
            }, this.frameworks = [], this.name = rr.name, this.clientVersion = pr.sdkClientVersion
          }
          _initializeWithPersistence(rr, Lr) {
            return Lr && (this._popupRedirectResolver = KL(Lr)), this._initializationPromise = this.queue((async () => {
              var tr, pr;
              if (!this._deleted && (this.persistenceManager = await SL.create(this, rr), !this._deleted)) {
                if (null === (tr = this._popupRedirectResolver) || void 0 === tr ? void 0 : tr._shouldInitProactively) try {
                  await this._popupRedirectResolver._initialize(this)
                } catch (sr) {}
                await this.initializeCurrentUser(Lr), this.lastNotifiedUid = (null === (pr = this.currentUser) || void 0 === pr ? void 0 : pr.uid) || null, this._deleted || (this._isInitialized = !0)
              }
            })), this._initializationPromise
          }
          async _onStorageEvent() {
            if (this._deleted) return;
            const rr = await this.assertedPersistence.getCurrentUser();
            return this.currentUser || rr ? this.currentUser && rr && this.currentUser.uid === rr.uid ? (this._currentUser._assign(rr), void await this.currentUser.getIdToken()) : void await this._updateCurrentUser(rr, !0) : void 0
          }
          async initializeCurrentUser(rr) {
            var Lr;
            const tr = await this.assertedPersistence.getCurrentUser();
            let pr = tr,
              sr = !1;
            if (rr && this.config.authDomain) {
              await this.getOrInitRedirectPersistenceManager();
              const tr = null === (Lr = this.redirectUser) || void 0 === Lr ? void 0 : Lr._redirectEventId,
                Kr = null === pr || void 0 === pr ? void 0 : pr._redirectEventId,
                Cr = await this.tryRedirectSignIn(rr);
              tr && tr !== Kr || !(null === Cr || void 0 === Cr ? void 0 : Cr.user) || (pr = Cr.user, sr = !0)
            }
            if (!pr) return this.directlySetCurrentUser(null);
            if (!pr._redirectEventId) {
              if (sr) try {
                await this.beforeStateQueue.runMiddleware(pr)
              } catch (Kr) {
                pr = tr, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(Kr)))
              }
              return pr ? this.reloadAndSetCurrentUserOrClear(pr) : this.directlySetCurrentUser(null)
            }
            return fr(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === pr._redirectEventId ? this.directlySetCurrentUser(pr) : this.reloadAndSetCurrentUserOrClear(pr)
          }
          async tryRedirectSignIn(rr) {
            let Lr = null;
            try {
              Lr = await this._popupRedirectResolver._completeRedirectFn(this, rr, !0)
            } catch (tr) {
              await this._setRedirectUser(null)
            }
            return Lr
          }
          async reloadAndSetCurrentUserOrClear(rr) {
            try {
              await Ur(rr)
            } catch (Lr) {
              if ("auth/network-request-failed" !== (null === Lr || void 0 === Lr ? void 0 : Lr.code)) return this.directlySetCurrentUser(null)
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
            const Lr = rr ? (0, pr.N)(rr) : null;
            return Lr && fr(Lr.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(Lr && Lr._clone(this))
          }
          async _updateCurrentUser(rr) {
            let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!this._deleted) return rr && fr(this.tenantId === rr.tenantId, this, "tenant-id-mismatch"), Lr || await this.beforeStateQueue.runMiddleware(rr), this.queue((async () => {
              await this.directlySetCurrentUser(rr), this.notifyAuthListeners()
            }))
          }
          async signOut() {
            return await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && await this._setRedirectUser(null), this._updateCurrentUser(null, !0)
          }
          setPersistence(rr) {
            return this.queue((async () => {
              await this.assertedPersistence.setPersistence(KL(rr))
            }))
          }
          async initializeRecaptchaConfig() {
            const rr = await jL(this, {
                clientType: "CLIENT_TYPE_WEB",
                version: "RECAPTCHA_ENTERPRISE"
              }),
              Lr = new lL(rr);
            if (null == this.tenantId ? this._agentRecaptchaConfig = Lr : this._tenantRecaptchaConfigs[this.tenantId] = Lr, Lr.emailPasswordEnabled) {
              new HL(this).verify()
            }
          }
          _getRecaptchaConfig() {
            return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
          }
          _getPersistence() {
            return this.assertedPersistence.persistence.type
          }
          _updateErrorMap(rr) {
            this._errorFactory = new pr.h("auth", "Firebase", rr())
          }
          onAuthStateChanged(rr, Lr, tr) {
            return this.registerStateListener(this.authStateSubscription, rr, Lr, tr)
          }
          beforeAuthStateChanged(rr, Lr) {
            return this.beforeStateQueue.pushCallback(rr, Lr)
          }
          onIdTokenChanged(rr, Lr, tr) {
            return this.registerStateListener(this.idTokenSubscription, rr, Lr, tr)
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
          async _setRedirectUser(rr, Lr) {
            const tr = await this.getOrInitRedirectPersistenceManager(Lr);
            return null === rr ? tr.removeCurrentUser() : tr.setCurrentUser(rr)
          }
          async getOrInitRedirectPersistenceManager(rr) {
            if (!this.redirectPersistenceManager) {
              const Lr = rr && KL(rr) || this._popupRedirectResolver;
              fr(Lr, this, "argument-error"), this.redirectPersistenceManager = await SL.create(this, [KL(Lr._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
            }
            return this.redirectPersistenceManager
          }
          async _redirectUserForId(rr) {
            var Lr, tr;
            return this._isInitialized && await this.queue((async () => {})), (null === (Lr = this._currentUser) || void 0 === Lr ? void 0 : Lr._redirectEventId) === rr ? this._currentUser : (null === (tr = this.redirectUser) || void 0 === tr ? void 0 : tr._redirectEventId) === rr ? this.redirectUser : null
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
            var rr, Lr;
            if (!this._isInitialized) return;
            this.idTokenSubscription.next(this.currentUser);
            const tr = null !== (Lr = null === (rr = this.currentUser) || void 0 === rr ? void 0 : rr.uid) && void 0 !== Lr ? Lr : null;
            this.lastNotifiedUid !== tr && (this.lastNotifiedUid = tr, this.authStateSubscription.next(this.currentUser))
          }
          registerStateListener(rr, Lr, tr, pr) {
            if (this._deleted) return () => {};
            const sr = "function" === typeof Lr ? Lr : Lr.next.bind(Lr),
              Kr = this._isInitialized ? Promise.resolve() : this._initializationPromise;
            return fr(Kr, this, "internal-error"), Kr.then((() => sr(this.currentUser))), "function" === typeof Lr ? rr.addObserver(Lr, tr, pr) : rr.addObserver(Lr)
          }
          async directlySetCurrentUser(rr) {
            this.currentUser && this.currentUser !== rr && this._currentUser._stopProactiveRefresh(), rr && this.isProactiveRefreshEnabled && rr._startProactiveRefresh(), this.currentUser = rr, rr ? await this.assertedPersistence.setCurrentUser(rr) : await this.assertedPersistence.removeCurrentUser()
          }
          queue(rr) {
            return this.operations = this.operations.then(rr, rr), this.operations
          }
          get assertedPersistence() {
            return fr(this.persistenceManager, this, "internal-error"), this.persistenceManager
          }
          _logFramework(rr) {
            rr && !this.frameworks.includes(rr) && (this.frameworks.push(rr), this.frameworks.sort(), this.clientVersion = xL(this.config.clientPlatform, this._getFrameworks()))
          }
          _getFrameworks() {
            return this.frameworks
          }
          async _getAdditionalHeaders() {
            var rr;
            const Lr = {
              "X-Client-Version": this.clientVersion
            };
            this.app.options.appId && (Lr["X-Firebase-gmpid"] = this.app.options.appId);
            const tr = await (null === (rr = this.heartbeatServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === rr ? void 0 : rr.getHeartbeatsHeader());
            tr && (Lr["X-Firebase-Client"] = tr);
            const pr = await this._getAppCheckToken();
            return pr && (Lr["X-Firebase-AppCheck"] = pr), Lr
          }
          async _getAppCheckToken() {
            var rr;
            const Lr = await (null === (rr = this.appCheckServiceProvider.getImmediate({
              optional: !0
            })) || void 0 === rr ? void 0 : rr.getToken());
            return (null === Lr || void 0 === Lr ? void 0 : Lr.error) && function(rr) {
              if (vr.logLevel <= Cr.b.WARN) {
                for (var Lr = arguments.length, tr = new Array(Lr > 1 ? Lr - 1 : 0), pr = 1; pr < Lr; pr++) tr[pr - 1] = arguments[pr];
                vr.warn(`Auth (${sr.e}): ${rr}`, ...tr)
              }
            }(`Error while retrieving App Check token: ${Lr.error}`), null === Lr || void 0 === Lr ? void 0 : Lr.token
          }
        }

        function iL(rr) {
          return (0, pr.N)(rr)
        }
        class nL {
          constructor(rr) {
            this.auth = rr, this.observer = null, this.addObserver = (0, pr.y)((rr => this.observer = rr))
          }
          get next() {
            return fr(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer)
          }
        }

        function DL(rr, Lr) {
          const tr = (0, sr.z)(rr, "auth");
          if (tr.isInitialized()) {
            const rr = tr.getImmediate(),
              sr = tr.getOptions();
            if ((0, pr.C)(sr, null !== Lr && void 0 !== Lr ? Lr : {})) return rr;
            xr(rr, "already-initialized")
          }
          return tr.initialize({
            options: Lr
          })
        }

        function TL(rr, Lr, tr) {
          const pr = iL(rr);
          fr(pr._canInitEmulator, pr, "emulator-config-failed"), fr(/^https?:\/\//.test(Lr), pr, "invalid-emulator-scheme");
          const sr = !!(null === tr || void 0 === tr ? void 0 : tr.disableWarnings),
            Kr = JL(Lr),
            {
              host: Cr,
              port: br
            } = function(rr) {
              const Lr = JL(rr),
                tr = /(\/\/)?([^?#/]+)/.exec(rr.substr(Lr.length));
              if (!tr) return {
                host: "",
                port: null
              };
              const pr = tr[2].split("@").pop() || "",
                sr = /^(\[[^\]]+\])(:|$)/.exec(pr);
              if (sr) {
                const rr = sr[1];
                return {
                  host: rr,
                  port: WL(pr.substr(rr.length + 1))
                }
              } {
                const [rr, Lr] = pr.split(":");
                return {
                  host: rr,
                  port: WL(Lr)
                }
              }
            }(Lr),
            kr = null === br ? "" : `:${br}`;
          pr.config.emulator = {
            url: `${Kr}//${Cr}${kr}/`
          }, pr.settings.appVerificationDisabledForTesting = !0, pr.emulatorConfig = Object.freeze({
            host: Cr,
            port: br,
            protocol: Kr.replace(":", ""),
            options: Object.freeze({
              disableWarnings: sr
            })
          }), sr || function() {
            function rr() {
              const rr = document.createElement("p"),
                Lr = rr.style;
              rr.innerText = "Running in emulator mode. Do not use with production credentials.", Lr.position = "fixed", Lr.width = "100%", Lr.backgroundColor = "#ffffff", Lr.border = ".1em solid #000000", Lr.color = "#b50000", Lr.bottom = "0px", Lr.left = "0px", Lr.margin = "0px", Lr.zIndex = "10000", Lr.textAlign = "center", rr.classList.add("firebase-emulator-warning"), document.body.appendChild(rr)
            }
            "undefined" !== typeof console && "function" === typeof console.info && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");
            "undefined" !== typeof window && "undefined" !== typeof document && ("loading" === document.readyState ? window.addEventListener("DOMContentLoaded", rr) : rr())
          }()
        }

        function JL(rr) {
          const Lr = rr.indexOf(":");
          return Lr < 0 ? "" : rr.substr(0, Lr + 1)
        }

        function WL(rr) {
          if (!rr) return null;
          const Lr = Number(rr);
          return isNaN(Lr) ? null : Lr
        }
        class PL {
          constructor(rr, Lr) {
            this.providerId = rr, this.signInMethod = Lr
          }
          toJSON() {
            return ur("not implemented")
          }
          _getIdTokenResponse(rr) {
            return ur("not implemented")
          }
          _linkToIdToken(rr, Lr) {
            return ur("not implemented")
          }
          _getReauthenticationResolver(rr) {
            return ur("not implemented")
          }
        }
        async function oL(rr, Lr) {
          return Pr(rr, "POST", "/v1/accounts:resetPassword", Wr(rr, Lr))
        }
        async function OL(rr, Lr) {
          return Pr(rr, "POST", "/v1/accounts:update", Lr)
        }
        async function AL(rr, Lr) {
          return Or(rr, "POST", "/v1/accounts:signInWithPassword", Wr(rr, Lr))
        }
        async function dL(rr, Lr) {
          return Pr(rr, "POST", "/v1/accounts:sendOobCode", Wr(rr, Lr))
        }
        async function IL(rr, Lr) {
          return dL(rr, Lr)
        }
        async function XL(rr, Lr) {
          return dL(rr, Lr)
        }
        class ML extends PL {
          constructor(rr, Lr, tr) {
            let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
            super("password", tr), this._email = rr, this._password = Lr, this._tenantId = pr
          }
          static _fromEmailAndPassword(rr, Lr) {
            return new ML(rr, Lr, "password")
          }
          static _fromEmailAndCode(rr, Lr) {
            return new ML(rr, Lr, "emailLink", arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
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
            const Lr = "string" === typeof rr ? JSON.parse(rr) : rr;
            if ((null === Lr || void 0 === Lr ? void 0 : Lr.email) && (null === Lr || void 0 === Lr ? void 0 : Lr.password)) {
              if ("password" === Lr.signInMethod) return this._fromEmailAndPassword(Lr.email, Lr.password);
              if ("emailLink" === Lr.signInMethod) return this._fromEmailAndCode(Lr.email, Lr.password, Lr.tenantId)
            }
            return null
          }
          async _getIdTokenResponse(rr) {
            var Lr;
            switch (this.signInMethod) {
              case "password":
                const tr = {
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password,
                  clientType: "CLIENT_TYPE_WEB"
                };
                if (null === (Lr = rr._getRecaptchaConfig()) || void 0 === Lr ? void 0 : Lr.emailPasswordEnabled) {
                  const Lr = await EL(rr, tr, "signInWithPassword");
                  return AL(rr, Lr)
                }
                return AL(rr, tr).catch((async Lr => {
                  if ("auth/missing-recaptcha-token" === Lr.code) {
                    console.log("Sign-in with email address and password is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
                    const Lr = await EL(rr, tr, "signInWithPassword");
                    return AL(rr, Lr)
                  }
                  return Promise.reject(Lr)
                }));
              case "emailLink":
                return async function(rr, Lr) {
                  return Or(rr, "POST", "/v1/accounts:signInWithEmailLink", Wr(rr, Lr))
                }(rr, {
                  email: this._email,
                  oobCode: this._password
                });
              default:
                xr(rr, "internal-error")
            }
          }
          async _linkToIdToken(rr, Lr) {
            switch (this.signInMethod) {
              case "password":
                return OL(rr, {
                  idToken: Lr,
                  returnSecureToken: !0,
                  email: this._email,
                  password: this._password
                });
              case "emailLink":
                return async function(rr, Lr) {
                  return Or(rr, "POST", "/v1/accounts:signInWithEmailLink", Wr(rr, Lr))
                }(rr, {
                  idToken: Lr,
                  email: this._email,
                  oobCode: this._password
                });
              default:
                xr(rr, "internal-error")
            }
          }
          _getReauthenticationResolver(rr) {
            return this._getIdTokenResponse(rr)
          }
        }
        async function hL(rr, Lr) {
          return Or(rr, "POST", "/v1/accounts:signInWithIdp", Wr(rr, Lr))
        }
        class mL extends PL {
          constructor() {
            super(...arguments), this.pendingToken = null
          }
          static _fromParams(rr) {
            const Lr = new mL(rr.providerId, rr.signInMethod);
            return rr.idToken || rr.accessToken ? (rr.idToken && (Lr.idToken = rr.idToken), rr.accessToken && (Lr.accessToken = rr.accessToken), rr.nonce && !rr.pendingToken && (Lr.nonce = rr.nonce), rr.pendingToken && (Lr.pendingToken = rr.pendingToken)) : rr.oauthToken && rr.oauthTokenSecret ? (Lr.accessToken = rr.oauthToken, Lr.secret = rr.oauthTokenSecret) : xr("argument-error"), Lr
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
            const Lr = "string" === typeof rr ? JSON.parse(rr) : rr,
              {
                providerId: tr,
                signInMethod: pr
              } = Lr,
              sr = Kr(Lr, ["providerId", "signInMethod"]);
            if (!tr || !pr) return null;
            const Cr = new mL(tr, pr);
            return Cr.idToken = sr.idToken || void 0, Cr.accessToken = sr.accessToken || void 0, Cr.secret = sr.secret, Cr.nonce = sr.nonce, Cr.pendingToken = sr.pendingToken || null, Cr
          }
          _getIdTokenResponse(rr) {
            return hL(rr, this.buildRequest())
          }
          _linkToIdToken(rr, Lr) {
            const tr = this.buildRequest();
            return tr.idToken = Lr, hL(rr, tr)
          }
          _getReauthenticationResolver(rr) {
            const Lr = this.buildRequest();
            return Lr.autoCreate = !1, hL(rr, Lr)
          }
          buildRequest() {
            const rr = {
              requestUri: "http://localhost",
              returnSecureToken: !0
            };
            if (this.pendingToken) rr.pendingToken = this.pendingToken;
            else {
              const Lr = {};
              this.idToken && (Lr.id_token = this.idToken), this.accessToken && (Lr.access_token = this.accessToken), this.secret && (Lr.oauth_token_secret = this.secret), Lr.providerId = this.providerId, this.nonce && !this.pendingToken && (Lr.nonce = this.nonce), rr.postBody = (0, pr.mb)(Lr)
            }
            return rr
          }
        }
        const GL = {
          USER_NOT_FOUND: "user-not-found"
        };
        class QL extends PL {
          constructor(rr) {
            super("phone", "phone"), this.params = rr
          }
          static _fromVerification(rr, Lr) {
            return new QL({
              verificationId: rr,
              verificationCode: Lr
            })
          }
          static _fromTokenResponse(rr, Lr) {
            return new QL({
              phoneNumber: rr,
              temporaryProof: Lr
            })
          }
          _getIdTokenResponse(rr) {
            return async function(rr, Lr) {
              return Or(rr, "POST", "/v1/accounts:signInWithPhoneNumber", Wr(rr, Lr))
            }(rr, this._makeVerificationRequest())
          }
          _linkToIdToken(rr, Lr) {
            return async function(rr, Lr) {
              const tr = await Or(rr, "POST", "/v1/accounts:signInWithPhoneNumber", Wr(rr, Lr));
              if (tr.temporaryProof) throw Ir(rr, "account-exists-with-different-credential", tr);
              return tr
            }(rr, Object.assign({
              idToken: Lr
            }, this._makeVerificationRequest()))
          }
          _getReauthenticationResolver(rr) {
            return async function(rr, Lr) {
              return Or(rr, "POST", "/v1/accounts:signInWithPhoneNumber", Wr(rr, Object.assign(Object.assign({}, Lr), {
                operation: "REAUTH"
              })), GL)
            }(rr, this._makeVerificationRequest())
          }
          _makeVerificationRequest() {
            const {
              temporaryProof: rr,
              phoneNumber: Lr,
              verificationId: tr,
              verificationCode: pr
            } = this.params;
            return rr && Lr ? {
              temporaryProof: rr,
              phoneNumber: Lr
            } : {
              sessionInfo: tr,
              code: pr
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
              verificationId: Lr,
              verificationCode: tr,
              phoneNumber: pr,
              temporaryProof: sr
            } = rr;
            return tr || Lr || pr || sr ? new QL({
              verificationId: Lr,
              verificationCode: tr,
              phoneNumber: pr,
              temporaryProof: sr
            }) : null
          }
        }
        class VL {
          constructor(rr) {
            var Lr, tr, sr, Kr, Cr, br;
            const kr = (0, pr.kb)((0, pr.G)(rr)),
              Sr = null !== (Lr = kr.apiKey) && void 0 !== Lr ? Lr : null,
              Rr = null !== (tr = kr.oobCode) && void 0 !== tr ? tr : null,
              Nr = function(rr) {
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
              }(null !== (sr = kr.mode) && void 0 !== sr ? sr : null);
            fr(Sr && Rr && Nr, "argument-error"), this.apiKey = Sr, this.operation = Nr, this.code = Rr, this.continueUrl = null !== (Kr = kr.continueUrl) && void 0 !== Kr ? Kr : null, this.languageCode = null !== (Cr = kr.languageCode) && void 0 !== Cr ? Cr : null, this.tenantId = null !== (br = kr.tenantId) && void 0 !== br ? br : null
          }
          static parseLink(rr) {
            const Lr = function(rr) {
              const Lr = (0, pr.kb)((0, pr.G)(rr)).link,
                tr = Lr ? (0, pr.kb)((0, pr.G)(Lr)).deep_link_id : null,
                sr = (0, pr.kb)((0, pr.G)(rr)).deep_link_id;
              return (sr ? (0, pr.kb)((0, pr.G)(sr)).link : null) || sr || tr || Lr || rr
            }(rr);
            try {
              return new VL(Lr)
            } catch (tr) {
              return null
            }
          }
        }

        function zL(rr) {
          return VL.parseLink(rr)
        }
        class UL {
          constructor() {
            this.providerId = UL.PROVIDER_ID
          }
          static credential(rr, Lr) {
            return ML._fromEmailAndPassword(rr, Lr)
          }
          static credentialWithLink(rr, Lr) {
            const tr = VL.parseLink(Lr);
            return fr(tr, "argument-error"), ML._fromEmailAndCode(rr, tr.code, tr.tenantId)
          }
        }
        UL.PROVIDER_ID = "password", UL.EMAIL_PASSWORD_SIGN_IN_METHOD = "password", UL.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
        class rt {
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
        class Lt extends rt {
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
        class tt extends Lt {
          static credentialFromJSON(rr) {
            const Lr = "string" === typeof rr ? JSON.parse(rr) : rr;
            return fr("providerId" in Lr && "signInMethod" in Lr, "argument-error"), mL._fromParams(Lr)
          }
          credential(rr) {
            return this._credential(Object.assign(Object.assign({}, rr), {
              nonce: rr.rawNonce
            }))
          }
          _credential(rr) {
            return fr(rr.idToken || rr.accessToken, "argument-error"), mL._fromParams(Object.assign(Object.assign({}, rr), {
              providerId: this.providerId,
              signInMethod: this.providerId
            }))
          }
          static credentialFromResult(rr) {
            return tt.oauthCredentialFromTaggedObject(rr)
          }
          static credentialFromError(rr) {
            return tt.oauthCredentialFromTaggedObject(rr.customData || {})
          }
          static oauthCredentialFromTaggedObject(rr) {
            let {
              _tokenResponse: Lr
            } = rr;
            if (!Lr) return null;
            const {
              oauthIdToken: tr,
              oauthAccessToken: pr,
              oauthTokenSecret: sr,
              pendingToken: Kr,
              nonce: Cr,
              providerId: br
            } = Lr;
            if (!pr && !sr && !tr && !Kr) return null;
            if (!br) return null;
            try {
              return new tt(br)._credential({
                idToken: tr,
                accessToken: pr,
                nonce: Cr,
                pendingToken: Kr
              })
            } catch (kr) {
              return null
            }
          }
        }
        class pt extends Lt {
          constructor() {
            super("facebook.com")
          }
          static credential(rr) {
            return mL._fromParams({
              providerId: pt.PROVIDER_ID,
              signInMethod: pt.FACEBOOK_SIGN_IN_METHOD,
              accessToken: rr
            })
          }
          static credentialFromResult(rr) {
            return pt.credentialFromTaggedObject(rr)
          }
          static credentialFromError(rr) {
            return pt.credentialFromTaggedObject(rr.customData || {})
          }
          static credentialFromTaggedObject(rr) {
            let {
              _tokenResponse: Lr
            } = rr;
            if (!Lr || !("oauthAccessToken" in Lr)) return null;
            if (!Lr.oauthAccessToken) return null;
            try {
              return pt.credential(Lr.oauthAccessToken)
            } catch (tr) {
              return null
            }
          }
        }
        pt.FACEBOOK_SIGN_IN_METHOD = "facebook.com", pt.PROVIDER_ID = "facebook.com";
        class st extends Lt {
          constructor() {
            super("google.com"), this.addScope("profile")
          }
          static credential(rr, Lr) {
            return mL._fromParams({
              providerId: st.PROVIDER_ID,
              signInMethod: st.GOOGLE_SIGN_IN_METHOD,
              idToken: rr,
              accessToken: Lr
            })
          }
          static credentialFromResult(rr) {
            return st.credentialFromTaggedObject(rr)
          }
          static credentialFromError(rr) {
            return st.credentialFromTaggedObject(rr.customData || {})
          }
          static credentialFromTaggedObject(rr) {
            let {
              _tokenResponse: Lr
            } = rr;
            if (!Lr) return null;
            const {
              oauthIdToken: tr,
              oauthAccessToken: pr
            } = Lr;
            if (!tr && !pr) return null;
            try {
              return st.credential(tr, pr)
            } catch (sr) {
              return null
            }
          }
        }
        st.GOOGLE_SIGN_IN_METHOD = "google.com", st.PROVIDER_ID = "google.com";
        class Kt extends Lt {
          constructor() {
            super("github.com")
          }
          static credential(rr) {
            return mL._fromParams({
              providerId: Kt.PROVIDER_ID,
              signInMethod: Kt.GITHUB_SIGN_IN_METHOD,
              accessToken: rr
            })
          }
          static credentialFromResult(rr) {
            return Kt.credentialFromTaggedObject(rr)
          }
          static credentialFromError(rr) {
            return Kt.credentialFromTaggedObject(rr.customData || {})
          }
          static credentialFromTaggedObject(rr) {
            let {
              _tokenResponse: Lr
            } = rr;
            if (!Lr || !("oauthAccessToken" in Lr)) return null;
            if (!Lr.oauthAccessToken) return null;
            try {
              return Kt.credential(Lr.oauthAccessToken)
            } catch (tr) {
              return null
            }
          }
        }
        Kt.GITHUB_SIGN_IN_METHOD = "github.com", Kt.PROVIDER_ID = "github.com";
        class Ct extends PL {
          constructor(rr, Lr) {
            super(rr, rr), this.pendingToken = Lr
          }
          _getIdTokenResponse(rr) {
            return hL(rr, this.buildRequest())
          }
          _linkToIdToken(rr, Lr) {
            const tr = this.buildRequest();
            return tr.idToken = Lr, hL(rr, tr)
          }
          _getReauthenticationResolver(rr) {
            const Lr = this.buildRequest();
            return Lr.autoCreate = !1, hL(rr, Lr)
          }
          toJSON() {
            return {
              signInMethod: this.signInMethod,
              providerId: this.providerId,
              pendingToken: this.pendingToken
            }
          }
          static fromJSON(rr) {
            const Lr = "string" === typeof rr ? JSON.parse(rr) : rr,
              {
                providerId: tr,
                signInMethod: pr,
                pendingToken: sr
              } = Lr;
            return tr && pr && sr && tr === pr ? new Ct(tr, sr) : null
          }
          static _create(rr, Lr) {
            return new Ct(rr, Lr)
          }
          buildRequest() {
            return {
              requestUri: "http://localhost",
              returnSecureToken: !0,
              pendingToken: this.pendingToken
            }
          }
        }
        class bt extends rt {
          constructor(rr) {
            fr(rr.startsWith("saml."), "argument-error"), super(rr)
          }
          static credentialFromResult(rr) {
            return bt.samlCredentialFromTaggedObject(rr)
          }
          static credentialFromError(rr) {
            return bt.samlCredentialFromTaggedObject(rr.customData || {})
          }
          static credentialFromJSON(rr) {
            const Lr = Ct.fromJSON(rr);
            return fr(Lr, "argument-error"), Lr
          }
          static samlCredentialFromTaggedObject(rr) {
            let {
              _tokenResponse: Lr
            } = rr;
            if (!Lr) return null;
            const {
              pendingToken: tr,
              providerId: pr
            } = Lr;
            if (!tr || !pr) return null;
            try {
              return Ct._create(pr, tr)
            } catch (sr) {
              return null
            }
          }
        }
        class kt extends Lt {
          constructor() {
            super("twitter.com")
          }
          static credential(rr, Lr) {
            return mL._fromParams({
              providerId: kt.PROVIDER_ID,
              signInMethod: kt.TWITTER_SIGN_IN_METHOD,
              oauthToken: rr,
              oauthTokenSecret: Lr
            })
          }
          static credentialFromResult(rr) {
            return kt.credentialFromTaggedObject(rr)
          }
          static credentialFromError(rr) {
            return kt.credentialFromTaggedObject(rr.customData || {})
          }
          static credentialFromTaggedObject(rr) {
            let {
              _tokenResponse: Lr
            } = rr;
            if (!Lr) return null;
            const {
              oauthAccessToken: tr,
              oauthTokenSecret: pr
            } = Lr;
            if (!tr || !pr) return null;
            try {
              return kt.credential(tr, pr)
            } catch (sr) {
              return null
            }
          }
        }
        async function St(rr, Lr) {
          return Or(rr, "POST", "/v1/accounts:signUp", Wr(rr, Lr))
        }
        kt.TWITTER_SIGN_IN_METHOD = "twitter.com", kt.PROVIDER_ID = "twitter.com";
        class Rt {
          constructor(rr) {
            this.user = rr.user, this.providerId = rr.providerId, this._tokenResponse = rr._tokenResponse, this.operationType = rr.operationType
          }
          static async _fromIdTokenResponse(rr, Lr, tr) {
            let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            const sr = await pL._fromIdTokenResponse(rr, tr, pr),
              Kr = Nt(tr);
            return new Rt({
              user: sr,
              providerId: Kr,
              _tokenResponse: tr,
              operationType: Lr
            })
          }
          static async _forOperation(rr, Lr, tr) {
            await rr._updateTokensIfNecessary(tr, !0);
            const pr = Nt(tr);
            return new Rt({
              user: rr,
              providerId: pr,
              _tokenResponse: tr,
              operationType: Lr
            })
          }
        }

        function Nt(rr) {
          return rr.providerId ? rr.providerId : "phoneNumber" in rr ? "phone" : null
        }
        async function yt(rr) {
          var Lr;
          const tr = iL(rr);
          if (await tr._initializationPromise, null === (Lr = tr.currentUser) || void 0 === Lr ? void 0 : Lr.isAnonymous) return new Rt({
            user: tr.currentUser,
            providerId: null,
            operationType: "signIn"
          });
          const pr = await St(tr, {
              returnSecureToken: !0
            }),
            sr = await Rt._fromIdTokenResponse(tr, "signIn", pr, !0);
          return await tr._updateCurrentUser(sr.user), sr
        }
        class qt extends pr.j {
          constructor(rr, Lr, tr, pr) {
            var sr;
            super(Lr.code, Lr.message), this.operationType = tr, this.user = pr, Object.setPrototypeOf(this, qt.prototype), this.customData = {
              appName: rr.name,
              tenantId: null !== (sr = rr.tenantId) && void 0 !== sr ? sr : void 0,
              _serverResponse: Lr.customData._serverResponse,
              operationType: tr
            }
          }
          static _fromErrorAndOperation(rr, Lr, tr, pr) {
            return new qt(rr, Lr, tr, pr)
          }
        }

        function Bt(rr, Lr, tr, pr) {
          return ("reauthenticate" === Lr ? tr._getReauthenticationResolver(rr) : tr._getIdTokenResponse(rr)).catch((tr => {
            if ("auth/multi-factor-auth-required" === tr.code) throw qt._fromErrorAndOperation(rr, tr, Lr, pr);
            throw tr
          }))
        }

        function et(rr) {
          return new Set(rr.map((rr => {
            let {
              providerId: Lr
            } = rr;
            return Lr
          })).filter((rr => !!rr)))
        }
        async function Zt(rr, Lr) {
          const tr = (0, pr.N)(rr);
          await wt(!0, tr, Lr);
          const {
            providerUserInfo: sr
          } = await async function(rr, Lr) {
            return Pr(rr, "POST", "/v1/accounts:update", Lr)
          }(tr.auth, {
            idToken: await tr.getIdToken(),
            deleteProvider: [Lr]
          }), Kr = et(sr || []);
          return tr.providerData = tr.providerData.filter((rr => Kr.has(rr.providerId))), Kr.has("phone") || (tr.phoneNumber = null), await tr.auth._persistUserIfCurrent(tr), tr
        }
        async function vt(rr, Lr) {
          let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const pr = await Qr(rr, Lr._linkToIdToken(rr.auth, await rr.getIdToken()), tr);
          return Rt._forOperation(rr, "link", pr)
        }
        async function wt(rr, Lr, tr) {
          await Ur(Lr);
          const pr = !1 === rr ? "provider-already-linked" : "no-such-provider";
          fr(et(Lr.providerData).has(tr) === rr, Lr.auth, pr)
        }
        async function xt(rr, Lr) {
          let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            auth: pr
          } = rr, sr = "reauthenticate";
          try {
            const Kr = await Qr(rr, Bt(pr, sr, Lr, rr), tr);
            fr(Kr.idToken, pr, "internal-error");
            const Cr = Gr(Kr.idToken);
            fr(Cr, pr, "internal-error");
            const {
              sub: br
            } = Cr;
            return fr(rr.uid === br, pr, "user-mismatch"), Rt._forOperation(rr, sr, Kr)
          } catch (Kr) {
            throw "auth/user-not-found" === (null === Kr || void 0 === Kr ? void 0 : Kr.code) && xr(pr, "user-mismatch"), Kr
          }
        }
        async function jt(rr, Lr) {
          let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const pr = "signIn",
            sr = await Bt(rr, pr, Lr),
            Kr = await Rt._fromIdTokenResponse(rr, pr, sr);
          return tr || await rr._updateCurrentUser(Kr.user), Kr
        }
        async function gt(rr, Lr) {
          return jt(iL(rr), Lr)
        }
        async function ct(rr, Lr) {
          const tr = (0, pr.N)(rr);
          return await wt(!1, tr, Lr.providerId), vt(tr, Lr)
        }
        async function lt(rr, Lr) {
          return xt((0, pr.N)(rr), Lr)
        }
        async function ft(rr, Lr) {
          const tr = iL(rr),
            pr = await async function(rr, Lr) {
              return Or(rr, "POST", "/v1/accounts:signInWithCustomToken", Wr(rr, Lr))
            }(tr, {
              token: Lr,
              returnSecureToken: !0
            }), sr = await Rt._fromIdTokenResponse(tr, "signIn", pr);
          return await tr._updateCurrentUser(sr.user), sr
        }
        class ut {
          constructor(rr, Lr) {
            this.factorId = rr, this.uid = Lr.mfaEnrollmentId, this.enrollmentTime = new Date(Lr.enrolledAt).toUTCString(), this.displayName = Lr.displayName
          }
          static _fromServerResponse(rr, Lr) {
            return "phoneInfo" in Lr ? Ht._fromServerResponse(rr, Lr) : "totpInfo" in Lr ? Et._fromServerResponse(rr, Lr) : xr(rr, "internal-error")
          }
        }
        class Ht extends ut {
          constructor(rr) {
            super("phone", rr), this.phoneNumber = rr.phoneInfo
          }
          static _fromServerResponse(rr, Lr) {
            return new Ht(Lr)
          }
        }
        class Et extends ut {
          constructor(rr) {
            super("totp", rr)
          }
          static _fromServerResponse(rr, Lr) {
            return new Et(Lr)
          }
        }

        function Yt(rr, Lr, tr) {
          var pr;
          fr((null === (pr = tr.url) || void 0 === pr ? void 0 : pr.length) > 0, rr, "invalid-continue-uri"), fr("undefined" === typeof tr.dynamicLinkDomain || tr.dynamicLinkDomain.length > 0, rr, "invalid-dynamic-link-domain"), Lr.continueUrl = tr.url, Lr.dynamicLinkDomain = tr.dynamicLinkDomain, Lr.canHandleCodeInApp = tr.handleCodeInApp, tr.iOS && (fr(tr.iOS.bundleId.length > 0, rr, "missing-ios-bundle-id"), Lr.iOSBundleId = tr.iOS.bundleId), tr.android && (fr(tr.android.packageName.length > 0, rr, "missing-android-pkg-name"), Lr.androidInstallApp = tr.android.installApp, Lr.androidMinimumVersionCode = tr.android.minimumVersion, Lr.androidPackageName = tr.android.packageName)
        }
        async function Ft(rr, Lr, tr) {
          var pr;
          const sr = iL(rr),
            Kr = {
              requestType: "PASSWORD_RESET",
              email: Lr,
              clientType: "CLIENT_TYPE_WEB"
            };
          if (null === (pr = sr._getRecaptchaConfig()) || void 0 === pr ? void 0 : pr.emailPasswordEnabled) {
            const rr = await EL(sr, Kr, "getOobCode", !0);
            tr && Yt(sr, rr, tr), await IL(sr, rr)
          } else tr && Yt(sr, Kr, tr), await IL(sr, Kr).catch((async rr => {
            if ("auth/missing-recaptcha-token" !== rr.code) return Promise.reject(rr);
            {
              console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
              const rr = await EL(sr, Kr, "getOobCode", !0);
              tr && Yt(sr, rr, tr), await IL(sr, rr)
            }
          }))
        }
        async function it(rr, Lr, tr) {
          await oL((0, pr.N)(rr), {
            oobCode: Lr,
            newPassword: tr
          })
        }
        async function nt(rr, Lr) {
          await async function(rr, Lr) {
            return Pr(rr, "POST", "/v1/accounts:update", Wr(rr, Lr))
          }((0, pr.N)(rr), {
            oobCode: Lr
          })
        }
        async function Dt(rr, Lr) {
          const tr = (0, pr.N)(rr),
            sr = await oL(tr, {
              oobCode: Lr
            }),
            Kr = sr.requestType;
          switch (fr(Kr, tr, "internal-error"), Kr) {
            case "EMAIL_SIGNIN":
              break;
            case "VERIFY_AND_CHANGE_EMAIL":
              fr(sr.newEmail, tr, "internal-error");
              break;
            case "REVERT_SECOND_FACTOR_ADDITION":
              fr(sr.mfaInfo, tr, "internal-error");
            default:
              fr(sr.email, tr, "internal-error")
          }
          let Cr = null;
          return sr.mfaInfo && (Cr = ut._fromServerResponse(iL(tr), sr.mfaInfo)), {
            data: {
              email: ("VERIFY_AND_CHANGE_EMAIL" === sr.requestType ? sr.newEmail : sr.email) || null,
              previousEmail: ("VERIFY_AND_CHANGE_EMAIL" === sr.requestType ? sr.email : sr.newEmail) || null,
              multiFactorInfo: Cr
            },
            operation: Kr
          }
        }
        async function Tt(rr, Lr) {
          const {
            data: tr
          } = await Dt((0, pr.N)(rr), Lr);
          return tr.email
        }
        async function Jt(rr, Lr, tr) {
          var pr;
          const sr = iL(rr),
            Kr = {
              returnSecureToken: !0,
              email: Lr,
              password: tr,
              clientType: "CLIENT_TYPE_WEB"
            };
          let Cr;
          if (null === (pr = sr._getRecaptchaConfig()) || void 0 === pr ? void 0 : pr.emailPasswordEnabled) {
            const rr = await EL(sr, Kr, "signUpPassword");
            Cr = St(sr, rr)
          } else Cr = St(sr, Kr).catch((async rr => {
            if ("auth/missing-recaptcha-token" === rr.code) {
              console.log("Sign-up is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-up flow.");
              const rr = await EL(sr, Kr, "signUpPassword");
              return St(sr, rr)
            }
            return Promise.reject(rr)
          }));
          const br = await Cr.catch((rr => Promise.reject(rr))),
            kr = await Rt._fromIdTokenResponse(sr, "signIn", br);
          return await sr._updateCurrentUser(kr.user), kr
        }

        function Wt(rr, Lr, tr) {
          return gt((0, pr.N)(rr), UL.credential(Lr, tr))
        }
        async function Pt(rr, Lr, tr) {
          var pr;
          const sr = iL(rr),
            Kr = {
              requestType: "EMAIL_SIGNIN",
              email: Lr,
              clientType: "CLIENT_TYPE_WEB"
            };

          function Cr(rr, Lr) {
            fr(Lr.handleCodeInApp, sr, "argument-error"), Lr && Yt(sr, rr, Lr)
          }
          if (null === (pr = sr._getRecaptchaConfig()) || void 0 === pr ? void 0 : pr.emailPasswordEnabled) {
            const rr = await EL(sr, Kr, "getOobCode", !0);
            Cr(rr, tr), await XL(sr, rr)
          } else Cr(Kr, tr), await XL(sr, Kr).catch((async rr => {
            if ("auth/missing-recaptcha-token" !== rr.code) return Promise.reject(rr);
            {
              console.log("Email link sign-in is protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the sign-in flow.");
              const rr = await EL(sr, Kr, "getOobCode", !0);
              Cr(rr, tr), await XL(sr, rr)
            }
          }))
        }

        function ot(rr, Lr) {
          const tr = VL.parseLink(Lr);
          return "EMAIL_SIGNIN" === (null === tr || void 0 === tr ? void 0 : tr.operation)
        }
        async function Ot(rr, Lr, tr) {
          const sr = (0, pr.N)(rr),
            Kr = UL.credentialWithLink(Lr, tr || Er());
          return fr(Kr._tenantId === (sr.tenantId || null), sr, "tenant-id-mismatch"), gt(sr, Kr)
        }
        async function At(rr, Lr) {
          const tr = {
              identifier: Lr,
              continueUri: Yr() ? Er() : "http://localhost"
            },
            {
              signinMethods: sr
            } = await async function(rr, Lr) {
              return Pr(rr, "POST", "/v1/accounts:createAuthUri", Wr(rr, Lr))
            }((0, pr.N)(rr), tr);
          return sr || []
        }
        async function dt(rr, Lr) {
          const tr = (0, pr.N)(rr),
            sr = {
              requestType: "VERIFY_EMAIL",
              idToken: await rr.getIdToken()
            };
          Lr && Yt(tr.auth, sr, Lr);
          const {
            email: Kr
          } = await async function(rr, Lr) {
            return dL(rr, Lr)
          }(tr.auth, sr);
          Kr !== rr.email && await rr.reload()
        }
        async function It(rr, Lr, tr) {
          const sr = (0, pr.N)(rr),
            Kr = {
              requestType: "VERIFY_AND_CHANGE_EMAIL",
              idToken: await rr.getIdToken(),
              newEmail: Lr
            };
          tr && Yt(sr.auth, Kr, tr);
          const {
            email: Cr
          } = await async function(rr, Lr) {
            return dL(rr, Lr)
          }(sr.auth, Kr);
          Cr !== rr.email && await rr.reload()
        }
        async function Xt(rr, Lr) {
          let {
            displayName: tr,
            photoURL: sr
          } = Lr;
          if (void 0 === tr && void 0 === sr) return;
          const Kr = (0, pr.N)(rr),
            Cr = {
              idToken: await Kr.getIdToken(),
              displayName: tr,
              photoUrl: sr,
              returnSecureToken: !0
            },
            br = await Qr(Kr, async function(rr, Lr) {
              return Pr(rr, "POST", "/v1/accounts:update", Lr)
            }(Kr.auth, Cr));
          Kr.displayName = br.displayName || null, Kr.photoURL = br.photoUrl || null;
          const kr = Kr.providerData.find((rr => {
            let {
              providerId: Lr
            } = rr;
            return "password" === Lr
          }));
          kr && (kr.displayName = Kr.displayName, kr.photoURL = Kr.photoURL), await Kr._updateTokensIfNecessary(br)
        }

        function Mt(rr, Lr) {
          return mt((0, pr.N)(rr), Lr, null)
        }

        function ht(rr, Lr) {
          return mt((0, pr.N)(rr), null, Lr)
        }
        async function mt(rr, Lr, tr) {
          const {
            auth: pr
          } = rr, sr = {
            idToken: await rr.getIdToken(),
            returnSecureToken: !0
          };
          Lr && (sr.email = Lr), tr && (sr.password = tr);
          const Kr = await Qr(rr, OL(pr, sr));
          await rr._updateTokensIfNecessary(Kr, !0)
        }
        class Gt {
          constructor(rr, Lr) {
            let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            this.isNewUser = rr, this.providerId = Lr, this.profile = tr
          }
        }
        class Qt extends Gt {
          constructor(rr, Lr, tr, pr) {
            super(rr, Lr, tr), this.username = pr
          }
        }
        class Vt extends Gt {
          constructor(rr, Lr) {
            super(rr, "facebook.com", Lr)
          }
        }
        class zt extends Qt {
          constructor(rr, Lr) {
            super(rr, "github.com", Lr, "string" === typeof(null === Lr || void 0 === Lr ? void 0 : Lr.login) ? null === Lr || void 0 === Lr ? void 0 : Lr.login : null)
          }
        }
        class Ut extends Gt {
          constructor(rr, Lr) {
            super(rr, "google.com", Lr)
          }
        }
        class rp extends Qt {
          constructor(rr, Lr, tr) {
            super(rr, "twitter.com", Lr, tr)
          }
        }

        function Lp(rr) {
          const {
            user: Lr,
            _tokenResponse: tr
          } = rr;
          return Lr.isAnonymous && !tr ? {
            providerId: null,
            isNewUser: !1,
            profile: null
          } : function(rr) {
            var Lr, tr;
            if (!rr) return null;
            const {
              providerId: pr
            } = rr, sr = rr.rawUserInfo ? JSON.parse(rr.rawUserInfo) : {}, Kr = rr.isNewUser || "identitytoolkit#SignupNewUserResponse" === rr.kind;
            if (!pr && (null === rr || void 0 === rr ? void 0 : rr.idToken)) {
              const pr = null === (tr = null === (Lr = Gr(rr.idToken)) || void 0 === Lr ? void 0 : Lr.firebase) || void 0 === tr ? void 0 : tr.sign_in_provider;
              if (pr) return new Gt(Kr, "anonymous" !== pr && "custom" !== pr ? pr : null)
            }
            if (!pr) return null;
            switch (pr) {
              case "facebook.com":
                return new Vt(Kr, sr);
              case "github.com":
                return new zt(Kr, sr);
              case "google.com":
                return new Ut(Kr, sr);
              case "twitter.com":
                return new rp(Kr, sr, rr.screenName || null);
              case "custom":
              case "anonymous":
                return new Gt(Kr, null);
              default:
                return new Gt(Kr, pr, sr)
            }
          }(tr)
        }

        function tp(rr, Lr) {
          return (0, pr.N)(rr).setPersistence(Lr)
        }

        function pp(rr) {
          return iL(rr).initializeRecaptchaConfig()
        }

        function sp(rr, Lr, tr, sr) {
          return (0, pr.N)(rr).onIdTokenChanged(Lr, tr, sr)
        }

        function Kp(rr, Lr, tr) {
          return (0, pr.N)(rr).beforeAuthStateChanged(Lr, tr)
        }

        function Cp(rr, Lr, tr, sr) {
          return (0, pr.N)(rr).onAuthStateChanged(Lr, tr, sr)
        }

        function bp(rr) {
          (0, pr.N)(rr).useDeviceLanguage()
        }

        function kp(rr, Lr) {
          return (0, pr.N)(rr).updateCurrentUser(Lr)
        }

        function Sp(rr) {
          return (0, pr.N)(rr).signOut()
        }
        async function Rp(rr) {
          return (0, pr.N)(rr).delete()
        }
        class Np {
          constructor(rr, Lr, tr) {
            this.type = rr, this.credential = Lr, this.auth = tr
          }
          static _fromIdtoken(rr, Lr) {
            return new Np("enroll", rr, Lr)
          }
          static _fromMfaPendingCredential(rr) {
            return new Np("signin", rr)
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
            var Lr, tr;
            if (null === rr || void 0 === rr ? void 0 : rr.multiFactorSession) {
              if (null === (Lr = rr.multiFactorSession) || void 0 === Lr ? void 0 : Lr.pendingCredential) return Np._fromMfaPendingCredential(rr.multiFactorSession.pendingCredential);
              if (null === (tr = rr.multiFactorSession) || void 0 === tr ? void 0 : tr.idToken) return Np._fromIdtoken(rr.multiFactorSession.idToken)
            }
            return null
          }
        }
        class yp {
          constructor(rr, Lr, tr) {
            this.session = rr, this.hints = Lr, this.signInResolver = tr
          }
          static _fromError(rr, Lr) {
            const tr = iL(rr),
              pr = Lr.customData._serverResponse,
              sr = (pr.mfaInfo || []).map((rr => ut._fromServerResponse(tr, rr)));
            fr(pr.mfaPendingCredential, tr, "internal-error");
            const Kr = Np._fromMfaPendingCredential(pr.mfaPendingCredential);
            return new yp(Kr, sr, (async rr => {
              const sr = await rr._process(tr, Kr);
              delete pr.mfaInfo, delete pr.mfaPendingCredential;
              const Cr = Object.assign(Object.assign({}, pr), {
                idToken: sr.idToken,
                refreshToken: sr.refreshToken
              });
              switch (Lr.operationType) {
                case "signIn":
                  const rr = await Rt._fromIdTokenResponse(tr, Lr.operationType, Cr);
                  return await tr._updateCurrentUser(rr.user), rr;
                case "reauthenticate":
                  return fr(Lr.user, tr, "internal-error"), Rt._forOperation(Lr.user, Lr.operationType, Cr);
                default:
                  xr(tr, "internal-error")
              }
            }))
          }
          async resolveSignIn(rr) {
            const Lr = rr;
            return this.signInResolver(Lr)
          }
        }

        function qp(rr, Lr) {
          var tr;
          const sr = (0, pr.N)(rr),
            Kr = Lr;
          return fr(Lr.customData.operationType, sr, "argument-error"), fr(null === (tr = Kr.customData._serverResponse) || void 0 === tr ? void 0 : tr.mfaPendingCredential, sr, "argument-error"), yp._fromError(sr, Kr)
        }
        class Bp {
          constructor(rr) {
            this.user = rr, this.enrolledFactors = [], rr._onReload((Lr => {
              Lr.mfaInfo && (this.enrolledFactors = Lr.mfaInfo.map((Lr => ut._fromServerResponse(rr.auth, Lr))))
            }))
          }
          static _fromUser(rr) {
            return new Bp(rr)
          }
          async getSession() {
            return Np._fromIdtoken(await this.user.getIdToken(), this.user.auth)
          }
          async enroll(rr, Lr) {
            const tr = rr,
              pr = await this.getSession(),
              sr = await Qr(this.user, tr._process(this.user.auth, pr, Lr));
            return await this.user._updateTokensIfNecessary(sr), this.user.reload()
          }
          async unenroll(rr) {
            const Lr = "string" === typeof rr ? rr : rr.uid,
              tr = await this.user.getIdToken();
            try {
              const rr = await Qr(this.user, (pr = this.user.auth, sr = {
                idToken: tr,
                mfaEnrollmentId: Lr
              }, Pr(pr, "POST", "/v2/accounts/mfaEnrollment:withdraw", Wr(pr, sr))));
              this.enrolledFactors = this.enrolledFactors.filter((rr => {
                let {
                  uid: tr
                } = rr;
                return tr !== Lr
              })), await this.user._updateTokensIfNecessary(rr), await this.user.reload()
            } catch (Kr) {
              throw Kr
            }
            var pr, sr
          }
        }
        const ap = new WeakMap;

        function ep(rr) {
          const Lr = (0, pr.N)(rr);
          return ap.has(Lr) || ap.set(Lr, Bp._fromUser(Lr)), ap.get(Lr)
        }
        const Zp = "__sak";
        class vp {
          constructor(rr, Lr) {
            this.storageRetriever = rr, this.type = Lr
          }
          _isAvailable() {
            try {
              return this.storage ? (this.storage.setItem(Zp, "1"), this.storage.removeItem(Zp), Promise.resolve(!0)) : Promise.resolve(!1)
            } catch (rr) {
              return Promise.resolve(!1)
            }
          }
          _set(rr, Lr) {
            return this.storage.setItem(rr, JSON.stringify(Lr)), Promise.resolve()
          }
          _get(rr) {
            const Lr = this.storage.getItem(rr);
            return Promise.resolve(Lr ? JSON.parse(Lr) : null)
          }
          _remove(rr) {
            return this.storage.removeItem(rr), Promise.resolve()
          }
          get storage() {
            return this.storageRetriever()
          }
        }
        class wp extends vp {
          constructor() {
            super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (rr, Lr) => this.onStorageEvent(rr, Lr), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
              const rr = (0, pr.P)();
              return yL(rr) || vL(rr)
            }() && function() {
              try {
                return !(!window || window === window.top)
              } catch (rr) {
                return !1
              }
            }(), this.fallbackToPolling = wL(), this._shouldAllowMigration = !0
          }
          forAllChangedKeys(rr) {
            for (const Lr of Object.keys(this.listeners)) {
              const tr = this.storage.getItem(Lr),
                pr = this.localCache[Lr];
              tr !== pr && rr(Lr, pr, tr)
            }
          }
          onStorageEvent(rr) {
            let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (!rr.key) return void this.forAllChangedKeys(((rr, Lr, tr) => {
              this.notifyListeners(rr, tr)
            }));
            const tr = rr.key;
            if (Lr ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
              const pr = this.storage.getItem(tr);
              if (rr.newValue !== pr) null !== rr.newValue ? this.storage.setItem(tr, rr.newValue) : this.storage.removeItem(tr);
              else if (this.localCache[tr] === rr.newValue && !Lr) return
            }
            const sr = () => {
                const rr = this.storage.getItem(tr);
                (Lr || this.localCache[tr] !== rr) && this.notifyListeners(tr, rr)
              },
              Kr = this.storage.getItem(tr);
            (0, pr._)() && 10 === document.documentMode && Kr !== rr.newValue && rr.newValue !== rr.oldValue ? setTimeout(sr, 10) : sr()
          }
          notifyListeners(rr, Lr) {
            this.localCache[rr] = Lr;
            const tr = this.listeners[rr];
            if (tr)
              for (const pr of Array.from(tr)) pr(Lr ? JSON.parse(Lr) : Lr)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((() => {
              this.forAllChangedKeys(((rr, Lr, tr) => {
                this.onStorageEvent(new StorageEvent("storage", {
                  key: rr,
                  oldValue: Lr,
                  newValue: tr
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
          _addListener(rr, Lr) {
            0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[rr] || (this.listeners[rr] = new Set, this.localCache[rr] = this.storage.getItem(rr)), this.listeners[rr].add(Lr)
          }
          _removeListener(rr, Lr) {
            this.listeners[rr] && (this.listeners[rr].delete(Lr), 0 === this.listeners[rr].size && delete this.listeners[rr]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
          }
          async _set(rr, Lr) {
            await super._set(rr, Lr), this.localCache[rr] = JSON.stringify(Lr)
          }
          async _get(rr) {
            const Lr = await super._get(rr);
            return this.localCache[rr] = JSON.stringify(Lr), Lr
          }
          async _remove(rr) {
            await super._remove(rr), delete this.localCache[rr]
          }
        }
        wp.type = "LOCAL";
        const xp = wp;
        class jp extends vp {
          constructor() {
            super((() => window.sessionStorage), "SESSION")
          }
          _addListener(rr, Lr) {}
          _removeListener(rr, Lr) {}
        }
        jp.type = "SESSION";
        const gp = jp;
        class cp {
          constructor(rr) {
            this.eventTarget = rr, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
          }
          static _getInstance(rr) {
            const Lr = this.receivers.find((Lr => Lr.isListeningto(rr)));
            if (Lr) return Lr;
            const tr = new cp(rr);
            return this.receivers.push(tr), tr
          }
          isListeningto(rr) {
            return this.eventTarget === rr
          }
          async handleEvent(rr) {
            const Lr = rr,
              {
                eventId: tr,
                eventType: pr,
                data: sr
              } = Lr.data,
              Kr = this.handlersMap[pr];
            if (!(null === Kr || void 0 === Kr ? void 0 : Kr.size)) return;
            Lr.ports[0].postMessage({
              status: "ack",
              eventId: tr,
              eventType: pr
            });
            const Cr = Array.from(Kr).map((async rr => rr(Lr.origin, sr))),
              br = await
            function(rr) {
              return Promise.all(rr.map((async rr => {
                try {
                  return {
                    fulfilled: !0,
                    value: await rr
                  }
                } catch (Lr) {
                  return {
                    fulfilled: !1,
                    reason: Lr
                  }
                }
              })))
            }(Cr);
            Lr.ports[0].postMessage({
              status: "done",
              eventId: tr,
              eventType: pr,
              response: br
            })
          }
          _subscribe(rr, Lr) {
            0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[rr] || (this.handlersMap[rr] = new Set), this.handlersMap[rr].add(Lr)
          }
          _unsubscribe(rr, Lr) {
            this.handlersMap[rr] && Lr && this.handlersMap[rr].delete(Lr), Lr && 0 !== this.handlersMap[rr].size || delete this.handlersMap[rr], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
          }
        }

        function lp() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
            tr = "";
          for (let pr = 0; pr < Lr; pr++) tr += Math.floor(10 * Math.random());
          return rr + tr
        }
        cp.receivers = [];
        class fp {
          constructor(rr) {
            this.target = rr, this.handlers = new Set
          }
          removeMessageHandler(rr) {
            rr.messageChannel && (rr.messageChannel.port1.removeEventListener("message", rr.Ve), rr.messageChannel.port1.close()), this.handlers.delete(rr)
          }
          async _send(rr, Lr) {
            let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
            const pr = "undefined" !== typeof MessageChannel ? new MessageChannel : null;
            if (!pr) throw new Error("connection_unavailable");
            let sr, Kr;
            return new Promise(((Cr, br) => {
              const kr = lp("", 20);
              pr.port1.start();
              const Sr = setTimeout((() => {
                br(new Error("unsupported_event"))
              }), tr);
              Kr = {
                messageChannel: pr,
                Ve(rr) {
                  const Lr = rr;
                  if (Lr.data.eventId === kr) switch (Lr.data.status) {
                    case "ack":
                      clearTimeout(Sr), sr = setTimeout((() => {
                        br(new Error("timeout"))
                      }), 3e3);
                      break;
                    case "done":
                      clearTimeout(sr), Cr(Lr.data.response);
                      break;
                    default:
                      clearTimeout(Sr), clearTimeout(sr), br(new Error("invalid_response"))
                  }
                }
              }, this.handlers.add(Kr), pr.port1.addEventListener("message", Kr.Ve), this.target.postMessage({
                eventType: rr,
                eventId: kr,
                data: Lr
              }, [pr.port2])
            })).finally((() => {
              Kr && this.removeMessageHandler(Kr)
            }))
          }
        }

        function Hp() {
          return window
        }

        function Ep() {
          return "undefined" !== typeof Hp().WorkerGlobalScope && "function" === typeof Hp().importScripts
        }
        const Yp = "firebaseLocalStorageDb",
          Fp = "firebaseLocalStorage",
          ip = "fbase_key";
        class np {
          constructor(rr) {
            this.request = rr
          }
          toPromise() {
            return new Promise(((rr, Lr) => {
              this.request.addEventListener("success", (() => {
                rr(this.request.result)
              })), this.request.addEventListener("error", (() => {
                Lr(this.request.error)
              }))
            }))
          }
        }

        function Dp(rr, Lr) {
          return rr.transaction([Fp], Lr ? "readwrite" : "readonly").objectStore(Fp)
        }

        function Tp() {
          const rr = indexedDB.open(Yp, 1);
          return new Promise(((Lr, tr) => {
            rr.addEventListener("error", (() => {
              tr(rr.error)
            })), rr.addEventListener("upgradeneeded", (() => {
              const Lr = rr.result;
              try {
                Lr.createObjectStore(Fp, {
                  keyPath: ip
                })
              } catch (pr) {
                tr(pr)
              }
            })), rr.addEventListener("success", (async () => {
              const tr = rr.result;
              tr.objectStoreNames.contains(Fp) ? Lr(tr) : (tr.close(), await
                function() {
                  const rr = indexedDB.deleteDatabase(Yp);
                  return new np(rr).toPromise()
                }(), Lr(await Tp()))
            }))
          }))
        }
        async function Jp(rr, Lr, tr) {
          const pr = Dp(rr, !0).put({
            [ip]: Lr,
            value: tr
          });
          return new np(pr).toPromise()
        }

        function Wp(rr, Lr) {
          const tr = Dp(rr, !0).delete(Lr);
          return new np(tr).toPromise()
        }
        class Pp {
          constructor() {
            this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then((() => {}), (() => {}))
          }
          async _openDb() {
            return this.db || (this.db = await Tp()), this.db
          }
          async _withRetries(rr) {
            let Lr = 0;
            for (;;) try {
              const Lr = await this._openDb();
              return await rr(Lr)
            } catch (tr) {
              if (Lr++ > 3) throw tr;
              this.db && (this.db.close(), this.db = void 0)
            }
          }
          async initializeServiceWorkerMessaging() {
            return Ep() ? this.initializeReceiver() : this.initializeSender()
          }
          async initializeReceiver() {
            this.receiver = cp._getInstance(Ep() ? self : null), this.receiver._subscribe("keyChanged", (async (rr, Lr) => ({
              keyProcessed: (await this._poll()).includes(Lr.key)
            }))), this.receiver._subscribe("ping", (async (rr, Lr) => ["keyChanged"]))
          }
          async initializeSender() {
            var rr, Lr;
            if (this.activeServiceWorker = await async function() {
                if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
                try {
                  return (await navigator.serviceWorker.ready).active
                } catch (rr) {
                  return null
                }
              }(), !this.activeServiceWorker) return;
            this.sender = new fp(this.activeServiceWorker);
            const tr = await this.sender._send("ping", {}, 800);
            tr && (null === (rr = tr[0]) || void 0 === rr ? void 0 : rr.fulfilled) && (null === (Lr = tr[0]) || void 0 === Lr ? void 0 : Lr.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
          }
          async notifyServiceWorker(rr) {
            if (this.sender && this.activeServiceWorker && function() {
                var rr;
                return (null === (rr = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === rr ? void 0 : rr.controller) || null
              }() === this.activeServiceWorker) try {
              await this.sender._send("keyChanged", {
                key: rr
              }, this.serviceWorkerReceiverAvailable ? 800 : 50)
            } catch (Lr) {}
          }
          async _isAvailable() {
            try {
              if (!indexedDB) return !1;
              const rr = await Tp();
              return await Jp(rr, Zp, "1"), await Wp(rr, Zp), !0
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
          async _set(rr, Lr) {
            return this._withPendingWrite((async () => (await this._withRetries((tr => Jp(tr, rr, Lr))), this.localCache[rr] = Lr, this.notifyServiceWorker(rr))))
          }
          async _get(rr) {
            const Lr = await this._withRetries((Lr => async function(rr, Lr) {
              const tr = Dp(rr, !1).get(Lr),
                pr = await new np(tr).toPromise();
              return void 0 === pr ? null : pr.value
            }(Lr, rr)));
            return this.localCache[rr] = Lr, Lr
          }
          async _remove(rr) {
            return this._withPendingWrite((async () => (await this._withRetries((Lr => Wp(Lr, rr))), delete this.localCache[rr], this.notifyServiceWorker(rr))))
          }
          async _poll() {
            const rr = await this._withRetries((rr => {
              const Lr = Dp(rr, !1).getAll();
              return new np(Lr).toPromise()
            }));
            if (!rr) return [];
            if (0 !== this.pendingWrites) return [];
            const Lr = [],
              tr = new Set;
            for (const {
                fbase_key: pr,
                value: sr
              }
              of rr) tr.add(pr), JSON.stringify(this.localCache[pr]) !== JSON.stringify(sr) && (this.notifyListeners(pr, sr), Lr.push(pr));
            for (const pr of Object.keys(this.localCache)) this.localCache[pr] && !tr.has(pr) && (this.notifyListeners(pr, null), Lr.push(pr));
            return Lr
          }
          notifyListeners(rr, Lr) {
            this.localCache[rr] = Lr;
            const tr = this.listeners[rr];
            if (tr)
              for (const pr of Array.from(tr)) pr(Lr)
          }
          startPolling() {
            this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
          }
          stopPolling() {
            this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
          }
          _addListener(rr, Lr) {
            0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[rr] || (this.listeners[rr] = new Set, this._get(rr)), this.listeners[rr].add(Lr)
          }
          _removeListener(rr, Lr) {
            this.listeners[rr] && (this.listeners[rr].delete(Lr), 0 === this.listeners[rr].size && delete this.listeners[rr]), 0 === Object.keys(this.listeners).length && this.stopPolling()
          }
        }
        Pp.type = "LOCAL";
        const op = Pp;
        const Op = 1e12;
        class Ap {
          constructor(rr) {
            this.auth = rr, this.counter = Op, this._widgets = new Map
          }
          render(rr, Lr) {
            const tr = this.counter;
            return this._widgets.set(tr, new dp(rr, this.auth.name, Lr || {})), this.counter++, tr
          }
          reset(rr) {
            var Lr;
            const tr = rr || Op;
            null === (Lr = this._widgets.get(tr)) || void 0 === Lr || Lr.delete(), this._widgets.delete(tr)
          }
          getResponse(rr) {
            var Lr;
            const tr = rr || Op;
            return (null === (Lr = this._widgets.get(tr)) || void 0 === Lr ? void 0 : Lr.getResponse()) || ""
          }
          async execute(rr) {
            var Lr;
            const tr = rr || Op;
            return null === (Lr = this._widgets.get(tr)) || void 0 === Lr || Lr.execute(), ""
          }
        }
        class dp {
          constructor(rr, Lr, tr) {
            this.params = tr, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
              this.execute()
            };
            const pr = "string" === typeof rr ? document.getElementById(rr) : rr;
            fr(pr, "argument-error", {
              appName: Lr
            }), this.container = pr, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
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
                const Lr = [],
                  tr = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
                for (let pr = 0; pr < rr; pr++) Lr.push(tr.charAt(Math.floor(Math.random() * tr.length)));
                return Lr.join("")
              }(50);
              const {
                callback: rr,
                "expired-callback": Lr
              } = this.params;
              if (rr) try {
                rr(this.responseToken)
              } catch (tr) {}
              this.timerId = window.setTimeout((() => {
                if (this.timerId = null, this.responseToken = null, Lr) try {
                  Lr()
                } catch (tr) {}
                this.isVisible && this.execute()
              }), 6e4)
            }), 500))
          }
          checkIfDeleted() {
            if (this.deleted) throw new Error("reCAPTCHA mock was already deleted!")
          }
        }
        const Ip = uL("rcb"),
          Xp = new ir(3e4, 6e4);
        class Mp {
          constructor() {
            var rr;
            this.hostLanguage = "", this.counter = 0, this.librarySeparatelyLoaded = !!(null === (rr = Hp().grecaptcha) || void 0 === rr ? void 0 : rr.render)
          }
          load(rr) {
            let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
            return fr(function(rr) {
              return rr.length <= 6 && /^\s*[a-zA-Z0-9\-]*\s*$/.test(rr)
            }(Lr), rr, "argument-error"), this.shouldResolveImmediately(Lr) && gL(Hp().grecaptcha) ? Promise.resolve(Hp().grecaptcha) : new Promise(((tr, sr) => {
              const Kr = Hp().setTimeout((() => {
                sr(jr(rr, "network-request-failed"))
              }), Xp.get());
              Hp()[Ip] = () => {
                Hp().clearTimeout(Kr), delete Hp()[Ip];
                const pr = Hp().grecaptcha;
                if (!pr || !gL(pr)) return void sr(jr(rr, "internal-error"));
                const Cr = pr.render;
                pr.render = (rr, Lr) => {
                  const tr = Cr(rr, Lr);
                  return this.counter++, tr
                }, this.hostLanguage = Lr, tr(pr)
              };
              fL(`https://www.google.com/recaptcha/api.js??${(0,pr.mb)({onload:Ip,render:"explicit",hl:Lr})}`).catch((() => {
                clearTimeout(Kr), sr(jr(rr, "internal-error"))
              }))
            }))
          }
          clearedOneInstance() {
            this.counter--
          }
          shouldResolveImmediately(rr) {
            var Lr;
            return !!(null === (Lr = Hp().grecaptcha) || void 0 === Lr ? void 0 : Lr.render) && (rr === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
          }
        }
        class hp {
          async load(rr) {
            return new Ap(rr)
          }
          clearedOneInstance() {}
        }
        const mp = "recaptcha",
          Gp = {
            theme: "light",
            type: "image"
          };
        class Qp {
          constructor(rr) {
            let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Object.assign({}, Gp),
              tr = arguments.length > 2 ? arguments[2] : void 0;
            this.parameters = Lr, this.type = mp, this.destroyed = !1, this.widgetId = null, this.tokenChangeListeners = new Set, this.renderPromise = null, this.recaptcha = null, this.auth = iL(tr), this.isInvisible = "invisible" === this.parameters.size, fr("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment");
            const pr = "string" === typeof rr ? document.getElementById(rr) : rr;
            fr(pr, this.auth, "argument-error"), this.container = pr, this.parameters.callback = this.makeTokenCallback(this.parameters.callback), this._recaptchaLoader = this.auth.settings.appVerificationDisabledForTesting ? new hp : new Mp, this.validateStartingState()
          }
          async verify() {
            this.assertNotDestroyed();
            const rr = await this.render(),
              Lr = this.getAssertedRecaptcha(),
              tr = Lr.getResponse(rr);
            return tr || new Promise((tr => {
              const pr = rr => {
                rr && (this.tokenChangeListeners.delete(pr), tr(rr))
              };
              this.tokenChangeListeners.add(pr), this.isInvisible && Lr.execute(rr)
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
            fr(!this.parameters.sitekey, this.auth, "argument-error"), fr(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), fr("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
          }
          makeTokenCallback(rr) {
            return Lr => {
              if (this.tokenChangeListeners.forEach((rr => rr(Lr))), "function" === typeof rr) rr(Lr);
              else if ("string" === typeof rr) {
                const tr = Hp()[rr];
                "function" === typeof tr && tr(Lr)
              }
            }
          }
          assertNotDestroyed() {
            fr(!this.destroyed, this.auth, "internal-error")
          }
          async makeRenderPromise() {
            if (await this.init(), !this.widgetId) {
              let rr = this.container;
              if (!this.isInvisible) {
                const Lr = document.createElement("div");
                rr.appendChild(Lr), rr = Lr
              }
              this.widgetId = this.getAssertedRecaptcha().render(rr, this.parameters)
            }
            return this.widgetId
          }
          async init() {
            fr(Yr() && !Ep(), this.auth, "internal-error"), await
            function() {
              let rr = null;
              return new Promise((Lr => {
                "complete" !== document.readyState ? (rr = () => Lr(), window.addEventListener("load", rr)) : Lr()
              })).catch((Lr => {
                throw rr && window.removeEventListener("load", rr), Lr
              }))
            }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
            const rr = await async function(rr) {
              return (await Pr(rr, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
            }(this.auth);
            fr(rr, this.auth, "internal-error"), this.parameters.sitekey = rr
          }
          getAssertedRecaptcha() {
            return fr(this.recaptcha, this.auth, "internal-error"), this.recaptcha
          }
        }
        class Vp {
          constructor(rr, Lr) {
            this.verificationId = rr, this.onConfirmation = Lr
          }
          confirm(rr) {
            const Lr = QL._fromVerification(this.verificationId, rr);
            return this.onConfirmation(Lr)
          }
        }
        async function zp(rr, Lr, tr) {
          const sr = iL(rr),
            Kr = await Ls(sr, Lr, (0, pr.N)(tr));
          return new Vp(Kr, (rr => gt(sr, rr)))
        }
        async function Up(rr, Lr, tr) {
          const sr = (0, pr.N)(rr);
          await wt(!1, sr, "phone");
          const Kr = await Ls(sr.auth, Lr, (0, pr.N)(tr));
          return new Vp(Kr, (rr => ct(sr, rr)))
        }
        async function rs(rr, Lr, tr) {
          const sr = (0, pr.N)(rr),
            Kr = await Ls(sr.auth, Lr, (0, pr.N)(tr));
          return new Vp(Kr, (rr => lt(sr, rr)))
        }
        async function Ls(rr, Lr, tr) {
          var pr;
          const sr = await tr.verify();
          try {
            let Kr;
            if (fr("string" === typeof sr, rr, "argument-error"), fr(tr.type === mp, rr, "argument-error"), Kr = "string" === typeof Lr ? {
                phoneNumber: Lr
              } : Lr, "session" in Kr) {
              const Lr = Kr.session;
              if ("phoneNumber" in Kr) {
                fr("enroll" === Lr.type, rr, "internal-error");
                const tr = await
                function(rr, Lr) {
                  return Pr(rr, "POST", "/v2/accounts/mfaEnrollment:start", Wr(rr, Lr))
                }(rr, {
                  idToken: Lr.credential,
                  phoneEnrollmentInfo: {
                    phoneNumber: Kr.phoneNumber,
                    recaptchaToken: sr
                  }
                });
                return tr.phoneSessionInfo.sessionInfo
              } {
                fr("signin" === Lr.type, rr, "internal-error");
                const tr = (null === (pr = Kr.multiFactorHint) || void 0 === pr ? void 0 : pr.uid) || Kr.multiFactorUid;
                fr(tr, rr, "missing-multi-factor-info");
                const Cr = await
                function(rr, Lr) {
                  return Pr(rr, "POST", "/v2/accounts/mfaSignIn:start", Wr(rr, Lr))
                }(rr, {
                  mfaPendingCredential: Lr.credential,
                  mfaEnrollmentId: tr,
                  phoneSignInInfo: {
                    recaptchaToken: sr
                  }
                });
                return Cr.phoneResponseInfo.sessionInfo
              }
            } {
              const {
                sessionInfo: Lr
              } = await async function(rr, Lr) {
                return Pr(rr, "POST", "/v1/accounts:sendVerificationCode", Wr(rr, Lr))
              }(rr, {
                phoneNumber: Kr.phoneNumber,
                recaptchaToken: sr
              });
              return Lr
            }
          } finally {
            tr._reset()
          }
        }
        async function ts(rr, Lr) {
          await vt((0, pr.N)(rr), Lr)
        }
        class ps {
          constructor(rr) {
            this.providerId = ps.PROVIDER_ID, this.auth = iL(rr)
          }
          verifyPhoneNumber(rr, Lr) {
            return Ls(this.auth, rr, (0, pr.N)(Lr))
          }
          static credential(rr, Lr) {
            return QL._fromVerification(rr, Lr)
          }
          static credentialFromResult(rr) {
            const Lr = rr;
            return ps.credentialFromTaggedObject(Lr)
          }
          static credentialFromError(rr) {
            return ps.credentialFromTaggedObject(rr.customData || {})
          }
          static credentialFromTaggedObject(rr) {
            let {
              _tokenResponse: Lr
            } = rr;
            if (!Lr) return null;
            const {
              phoneNumber: tr,
              temporaryProof: pr
            } = Lr;
            return tr && pr ? QL._fromTokenResponse(tr, pr) : null
          }
        }

        function ss(rr, Lr) {
          return Lr ? KL(Lr) : (fr(rr._popupRedirectResolver, rr, "argument-error"), rr._popupRedirectResolver)
        }
        ps.PROVIDER_ID = "phone", ps.PHONE_SIGN_IN_METHOD = "phone";
        class Ks extends PL {
          constructor(rr) {
            super("custom", "custom"), this.params = rr
          }
          _getIdTokenResponse(rr) {
            return hL(rr, this._buildIdpRequest())
          }
          _linkToIdToken(rr, Lr) {
            return hL(rr, this._buildIdpRequest(Lr))
          }
          _getReauthenticationResolver(rr) {
            return hL(rr, this._buildIdpRequest())
          }
          _buildIdpRequest(rr) {
            const Lr = {
              requestUri: this.params.requestUri,
              sessionId: this.params.sessionId,
              postBody: this.params.postBody,
              tenantId: this.params.tenantId,
              pendingToken: this.params.pendingToken,
              returnSecureToken: !0,
              returnIdpCredential: !0
            };
            return rr && (Lr.idToken = rr), Lr
          }
        }

        function Cs(rr) {
          return jt(rr.auth, new Ks(rr), rr.bypassAuthState)
        }

        function bs(rr) {
          const {
            auth: Lr,
            user: tr
          } = rr;
          return fr(tr, Lr, "internal-error"), xt(tr, new Ks(rr), rr.bypassAuthState)
        }
        async function ks(rr) {
          const {
            auth: Lr,
            user: tr
          } = rr;
          return fr(tr, Lr, "internal-error"), vt(tr, new Ks(rr), rr.bypassAuthState)
        }
        class Ss {
          constructor(rr, Lr, tr, pr) {
            let sr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
            this.auth = rr, this.resolver = tr, this.user = pr, this.bypassAuthState = sr, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(Lr) ? Lr : [Lr]
          }
          execute() {
            return new Promise((async (rr, Lr) => {
              this.pendingPromise = {
                resolve: rr,
                reject: Lr
              };
              try {
                this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
              } catch (tr) {
                this.reject(tr)
              }
            }))
          }
          async onAuthEvent(rr) {
            const {
              urlResponse: Lr,
              sessionId: tr,
              postBody: pr,
              tenantId: sr,
              error: Kr,
              type: Cr
            } = rr;
            if (Kr) return void this.reject(Kr);
            const br = {
              auth: this.auth,
              requestUri: Lr,
              sessionId: tr,
              tenantId: sr || void 0,
              postBody: pr || void 0,
              user: this.user,
              bypassAuthState: this.bypassAuthState
            };
            try {
              this.resolve(await this.getIdpTask(Cr)(br))
            } catch (kr) {
              this.reject(kr)
            }
          }
          onError(rr) {
            this.reject(rr)
          }
          getIdpTask(rr) {
            switch (rr) {
              case "signInViaPopup":
              case "signInViaRedirect":
                return Cs;
              case "linkViaPopup":
              case "linkViaRedirect":
                return ks;
              case "reauthViaPopup":
              case "reauthViaRedirect":
                return bs;
              default:
                xr(this.auth, "internal-error")
            }
          }
          resolve(rr) {
            Hr(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(rr), this.unregisterAndCleanUp()
          }
          reject(rr) {
            Hr(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(rr), this.unregisterAndCleanUp()
          }
          unregisterAndCleanUp() {
            this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
          }
        }
        const Rs = new ir(2e3, 1e4);
        async function Ns(rr, Lr, tr) {
          const pr = iL(rr);
          cr(rr, Lr, rt);
          const sr = ss(pr, tr);
          return new Bs(pr, "signInViaPopup", Lr, sr).executeNotNull()
        }
        async function ys(rr, Lr, tr) {
          const sr = (0, pr.N)(rr);
          cr(sr.auth, Lr, rt);
          const Kr = ss(sr.auth, tr);
          return new Bs(sr.auth, "reauthViaPopup", Lr, Kr, sr).executeNotNull()
        }
        async function qs(rr, Lr, tr) {
          const sr = (0, pr.N)(rr);
          cr(sr.auth, Lr, rt);
          const Kr = ss(sr.auth, tr);
          return new Bs(sr.auth, "linkViaPopup", Lr, Kr, sr).executeNotNull()
        }
        class Bs extends Ss {
          constructor(rr, Lr, tr, pr, sr) {
            super(rr, Lr, pr, sr), this.provider = tr, this.authWindow = null, this.pollId = null, Bs.currentPopupAction && Bs.currentPopupAction.cancel(), Bs.currentPopupAction = this
          }
          async executeNotNull() {
            const rr = await this.execute();
            return fr(rr, this.auth, "internal-error"), rr
          }
          async onExecution() {
            Hr(1 === this.filter.length, "Popup operations only handle one event");
            const rr = lp();
            this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], rr), this.authWindow.associatedEvent = rr, this.resolver._originValidation(this.auth).catch((rr => {
              this.reject(rr)
            })), this.resolver._isIframeWebStorageSupported(this.auth, (rr => {
              rr || this.reject(jr(this.auth, "web-storage-unsupported"))
            })), this.pollUserCancellation()
          }
          get eventId() {
            var rr;
            return (null === (rr = this.authWindow) || void 0 === rr ? void 0 : rr.associatedEvent) || null
          }
          cancel() {
            this.reject(jr(this.auth, "cancelled-popup-request"))
          }
          cleanUp() {
            this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, Bs.currentPopupAction = null
          }
          pollUserCancellation() {
            const rr = () => {
              var Lr, tr;
              (null === (tr = null === (Lr = this.authWindow) || void 0 === Lr ? void 0 : Lr.window) || void 0 === tr ? void 0 : tr.closed) ? this.pollId = window.setTimeout((() => {
                this.pollId = null, this.reject(jr(this.auth, "popup-closed-by-user"))
              }), 8e3): this.pollId = window.setTimeout(rr, Rs.get())
            };
            rr()
          }
        }
        Bs.currentPopupAction = null;
        const as = "pendingRedirect",
          es = new Map;
        class Zs extends Ss {
          constructor(rr, Lr) {
            super(rr, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], Lr, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
          }
          async execute() {
            let rr = es.get(this.auth._key());
            if (!rr) {
              try {
                const Lr = await async function(rr, Lr) {
                  const tr = gs(Lr),
                    pr = xs(rr);
                  if (!await pr._isAvailable()) return !1;
                  const sr = "true" === await pr._get(tr);
                  return await pr._remove(tr), sr
                }(this.resolver, this.auth) ? await super.execute() : null;
                rr = () => Promise.resolve(Lr)
              } catch (Lr) {
                rr = () => Promise.reject(Lr)
              }
              es.set(this.auth._key(), rr)
            }
            return this.bypassAuthState || es.set(this.auth._key(), (() => Promise.resolve(null))), rr()
          }
          async onAuthEvent(rr) {
            if ("signInViaRedirect" === rr.type) return super.onAuthEvent(rr);
            if ("unknown" !== rr.type) {
              if (rr.eventId) {
                const Lr = await this.auth._redirectUserForId(rr.eventId);
                if (Lr) return this.user = Lr, super.onAuthEvent(rr);
                this.resolve(null)
              }
            } else this.resolve(null)
          }
          async onExecution() {}
          cleanUp() {}
        }
        async function vs(rr, Lr) {
          return xs(rr)._set(gs(Lr), "true")
        }

        function ws(rr, Lr) {
          es.set(rr._key(), Lr)
        }

        function xs(rr) {
          return KL(rr._redirectPersistence)
        }

        function gs(rr) {
          return kL(as, rr.config.apiKey, rr.name)
        }

        function cs(rr, Lr, tr) {
          return async function(rr, Lr, tr) {
            const pr = iL(rr);
            cr(rr, Lr, rt), await pr._initializationPromise;
            const sr = ss(pr, tr);
            return await vs(sr, pr), sr._openRedirect(pr, Lr, "signInViaRedirect")
          }(rr, Lr, tr)
        }

        function ls(rr, Lr, tr) {
          return async function(rr, Lr, tr) {
            const sr = (0, pr.N)(rr);
            cr(sr.auth, Lr, rt), await sr.auth._initializationPromise;
            const Kr = ss(sr.auth, tr);
            await vs(Kr, sr.auth);
            const Cr = await Es(sr);
            return Kr._openRedirect(sr.auth, Lr, "reauthViaRedirect", Cr)
          }(rr, Lr, tr)
        }

        function fs(rr, Lr, tr) {
          return async function(rr, Lr, tr) {
            const sr = (0, pr.N)(rr);
            cr(sr.auth, Lr, rt), await sr.auth._initializationPromise;
            const Kr = ss(sr.auth, tr);
            await wt(!1, sr, Lr.providerId), await vs(Kr, sr.auth);
            const Cr = await Es(sr);
            return Kr._openRedirect(sr.auth, Lr, "linkViaRedirect", Cr)
          }(rr, Lr, tr)
        }
        async function us(rr, Lr) {
          return await iL(rr)._initializationPromise, Hs(rr, Lr, !1)
        }
        async function Hs(rr, Lr) {
          let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const pr = iL(rr),
            sr = ss(pr, Lr),
            Kr = new Zs(pr, sr, tr),
            Cr = await Kr.execute();
          return Cr && !tr && (delete Cr.user._redirectEventId, await pr._persistUserIfCurrent(Cr.user), await pr._setRedirectUser(null, Lr)), Cr
        }
        async function Es(rr) {
          const Lr = lp(`${rr.uid}:::`);
          return rr._redirectEventId = Lr, await rr.auth._setRedirectUser(rr), await rr.auth._persistUserIfCurrent(rr), Lr
        }
        class Ys {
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
            let Lr = !1;
            return this.consumers.forEach((tr => {
              this.isEventForConsumer(rr, tr) && (Lr = !0, this.sendToConsumer(rr, tr), this.saveEventToCache(rr))
            })), this.hasHandledPotentialRedirect || ! function(rr) {
              switch (rr.type) {
                case "signInViaRedirect":
                case "linkViaRedirect":
                case "reauthViaRedirect":
                  return !0;
                case "unknown":
                  return is(rr);
                default:
                  return !1
              }
            }(rr) || (this.hasHandledPotentialRedirect = !0, Lr || (this.queuedRedirectEvent = rr, Lr = !0)), Lr
          }
          sendToConsumer(rr, Lr) {
            var tr;
            if (rr.error && !is(rr)) {
              const pr = (null === (tr = rr.error.code) || void 0 === tr ? void 0 : tr.split("auth/")[1]) || "internal-error";
              Lr.onError(jr(this.auth, pr))
            } else Lr.onAuthEvent(rr)
          }
          isEventForConsumer(rr, Lr) {
            const tr = null === Lr.eventId || !!rr.eventId && rr.eventId === Lr.eventId;
            return Lr.filter.includes(rr.type) && tr
          }
          hasEventBeenHandled(rr) {
            return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(Fs(rr))
          }
          saveEventToCache(rr) {
            this.cachedEventUids.add(Fs(rr)), this.lastProcessedEventTime = Date.now()
          }
        }

        function Fs(rr) {
          return [rr.type, rr.eventId, rr.sessionId, rr.tenantId].filter((rr => rr)).join("-")
        }

        function is(rr) {
          let {
            type: Lr,
            error: tr
          } = rr;
          return "unknown" === Lr && "auth/no-auth-event" === (null === tr || void 0 === tr ? void 0 : tr.code)
        }
        const ns = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
          Ds = /^https?/;
        async function Ts(rr) {
          if (rr.config.emulator) return;
          const {
            authorizedDomains: Lr
          } = await async function(rr) {
            return Pr(rr, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }(rr);
          for (const pr of Lr) try {
            if (Ws(pr)) return
          } catch (tr) {}
          xr(rr, "unauthorized-domain")
        }

        function Ws(rr) {
          const Lr = Er(),
            {
              protocol: tr,
              hostname: pr
            } = new URL(Lr);
          if (rr.startsWith("chrome-extension://")) {
            const sr = new URL(rr);
            return "" === sr.hostname && "" === pr ? "chrome-extension:" === tr && rr.replace("chrome-extension://", "") === Lr.replace("chrome-extension://", "") : "chrome-extension:" === tr && sr.hostname === pr
          }
          if (!Ds.test(tr)) return !1;
          if (ns.test(rr)) return pr === rr;
          const sr = rr.replace(/\./g, "\\.");
          return new RegExp("^(.+\\." + sr + "|" + sr + ")$", "i").test(pr)
        }
        const Ps = new ir(3e4, 6e4);

        function os() {
          const rr = Hp().___jsl;
          if (null === rr || void 0 === rr ? void 0 : rr.H)
            for (const Lr of Object.keys(rr.H))
              if (rr.H[Lr].r = rr.H[Lr].r || [], rr.H[Lr].L = rr.H[Lr].L || [], rr.H[Lr].r = [...rr.H[Lr].L], rr.CP)
                for (let tr = 0; tr < rr.CP.length; tr++) rr.CP[tr] = null
        }
        let Os = null;

        function As(rr) {
          return Os = Os || function(rr) {
            return new Promise(((Lr, tr) => {
              var pr, sr, Kr;

              function Cr() {
                os(), gapi.load("gapi.iframes", {
                  callback: () => {
                    Lr(gapi.iframes.getContext())
                  },
                  ontimeout: () => {
                    os(), tr(jr(rr, "network-request-failed"))
                  },
                  timeout: Ps.get()
                })
              }
              if (null === (sr = null === (pr = Hp().gapi) || void 0 === pr ? void 0 : pr.iframes) || void 0 === sr ? void 0 : sr.Iframe) Lr(gapi.iframes.getContext());
              else {
                if (!(null === (Kr = Hp().gapi) || void 0 === Kr ? void 0 : Kr.load)) {
                  const Lr = uL("iframefcb");
                  return Hp()[Lr] = () => {
                    gapi.load ? Cr() : tr(jr(rr, "network-request-failed"))
                  }, fL(`https://apis.google.com/js/api.js?onload=${Lr}`).catch((rr => tr(rr)))
                }
                Cr()
              }
            })).catch((rr => {
              throw Os = null, rr
            }))
          }(rr), Os
        }
        const ds = new ir(5e3, 15e3),
          Is = {
            style: {
              position: "absolute",
              top: "-100px",
              width: "1px",
              height: "1px"
            },
            "aria-hidden": "true",
            tabindex: "-1"
          },
          Xs = new Map([
            ["identitytoolkit.googleapis.com", "p"],
            ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
            ["test-identitytoolkit.sandbox.googleapis.com", "t"]
          ]);

        function Ms(rr) {
          const Lr = rr.config;
          fr(Lr.authDomain, rr, "auth-domain-config-required");
          const tr = Lr.emulator ? nr(Lr, "emulator/auth/iframe") : `https://${rr.config.authDomain}/__/auth/iframe`,
            Kr = {
              apiKey: Lr.apiKey,
              appName: rr.name,
              v: sr.e
            },
            Cr = Xs.get(rr.config.apiHost);
          Cr && (Kr.eid = Cr);
          const br = rr._getFrameworks();
          return br.length && (Kr.fw = br.join(",")), `${tr}?${(0,pr.mb)(Kr).slice(1)}`
        }
        const hs = {
          location: "yes",
          resizable: "yes",
          statusbar: "yes",
          toolbar: "no"
        };
        class ms {
          constructor(rr) {
            this.window = rr, this.associatedEvent = null
          }
          close() {
            if (this.window) try {
              this.window.close()
            } catch (rr) {}
          }
        }

        function Gs(rr, Lr, tr) {
          let sr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
            Kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
          const Cr = Math.max((window.screen.availHeight - Kr) / 2, 0).toString(),
            br = Math.max((window.screen.availWidth - sr) / 2, 0).toString();
          let kr = "";
          const Sr = Object.assign(Object.assign({}, hs), {
              width: sr.toString(),
              height: Kr.toString(),
              top: Cr,
              left: br
            }),
            Rr = (0, pr.P)().toLowerCase();
          tr && (kr = qL(Rr) ? "_blank" : tr), NL(Rr) && (Lr = Lr || "http://localhost", Sr.scrollbars = "yes");
          const Nr = Object.entries(Sr).reduce(((rr, Lr) => {
            let [tr, pr] = Lr;
            return `${rr}${tr}=${pr},`
          }), "");
          if (function() {
              var rr;
              return vL(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, pr.P)()) && !!(null === (rr = window.navigator) || void 0 === rr ? void 0 : rr.standalone)
            }(Rr) && "_self" !== kr) return function(rr, Lr) {
            const tr = document.createElement("a");
            tr.href = rr, tr.target = Lr;
            const pr = document.createEvent("MouseEvent");
            pr.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), tr.dispatchEvent(pr)
          }(Lr || "", kr), new ms(null);
          const yr = window.open(Lr || "", kr, Nr);
          fr(yr, rr, "popup-blocked");
          try {
            yr.focus()
          } catch (qr) {}
          return new ms(yr)
        }
        const Qs = "__/auth/handler",
          Vs = "emulator/auth/handler",
          zs = encodeURIComponent("fac");
        async function Us(rr, Lr, tr, Kr, Cr, br) {
            fr(rr.config.authDomain, rr, "auth-domain-config-required"), fr(rr.config.apiKey, rr, "invalid-api-key");
            const kr = {
              apiKey: rr.config.apiKey,
              appName: rr.name,
              authType: tr,
              redirectUrl: Kr,
              v: sr.e,
              eventId: Cr
            };
            if (Lr instanceof rt) {
              Lr.setDefaultLanguage(rr.languageCode), kr.providerId = Lr.providerId || "", (0, pr.W)(Lr.getCustomParameters()) || (kr.customParameters = JSON.stringify(Lr.getCustomParameters()));
              for (const [rr, Lr] of Object.entries(br || {})) kr[rr] = Lr
            }
            if (Lr instanceof Lt) {
              const rr = Lr.getScopes().filter((rr => "" !== rr));
              rr.length > 0 && (kr.scopes = rr.join(","))
            }
            rr.tenantId && (kr.tid = rr.tenantId);
            const Sr = kr;
            for (const pr of Object.keys(Sr)) void 0 === Sr[pr] && delete Sr[pr];
            const Rr = await rr._getAppCheckToken(),
              Nr = Rr ? `#${zs}=${encodeURIComponent(Rr)}` : "";
            return `${function(rr){let{config:Lr}=rr;if(!Lr.emulator)return`
            https: //${Lr.authDomain}/${Qs}`;return nr(Lr,Vs)}(rr)}?${(0,pr.mb)(Sr).slice(1)}${Nr}`}const rK="webStorageSupport";const LK=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=gp,this._completeRedirectFn=Hs,this._overrideRedirectResult=ws}async _openPopup(rr,Lr,tr,pr){var sr;Hr(null===(sr=this.eventManagers[rr._key()])||void 0===sr?void 0:sr.manager,"_initialize() not called before _openPopup()");return Gs(rr,await Us(rr,Lr,tr,Er(),pr),lp())}async _openRedirect(rr,Lr,tr,pr){await this._originValidation(rr);return function(rr){Hp().location.href=rr}(await Us(rr,Lr,tr,Er(),pr)),new Promise((()=>{}))}_initialize(rr){const Lr=rr._key();if(this.eventManagers[Lr]){const{manager:rr,promise:tr}=this.eventManagers[Lr];return rr?Promise.resolve(rr):(Hr(tr,"If manager is not set, promise should be"),tr)}const tr=this.initAndGetManager(rr);return this.eventManagers[Lr]={promise:tr},tr.catch((()=>{delete this.eventManagers[Lr]})),tr}async initAndGetManager(rr){const Lr=await async function(rr){const Lr=await As(rr),tr=Hp().gapi;return fr(tr,rr,"internal-error"),Lr.open({where:document.body,url:Ms(rr),messageHandlersFilter:tr.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Is,dontclear:!0},(Lr=>new Promise((async(tr,pr)=>{await Lr.restyle({setHideOnLeave:!1});const sr=jr(rr,"network-request-failed"),Kr=Hp().setTimeout((()=>{pr(sr)}),ds.get());function Cr(){Hp().clearTimeout(Kr),tr(Lr)}Lr.ping(Cr).then(Cr,(()=>{pr(sr)}))}))))}(rr),tr=new Ys(rr);return Lr.register("authEvent",(Lr=>{fr(null===Lr||void 0===Lr?void 0:Lr.authEvent,rr,"invalid-auth-event");return{status:tr.onEvent(Lr.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[rr._key()]={manager:tr},this.iframes[rr._key()]=Lr,tr}_isIframeWebStorageSupported(rr,Lr){this.iframes[rr._key()].send(rK,{type:rK},(tr=>{var pr;const sr=null===(pr=null===tr||void 0===tr?void 0:tr[0])||void 0===pr?void 0:pr[rK];void 0!==sr&&Lr(!!sr),xr(rr,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(rr){const Lr=rr._key();return this.originValidationPromises[Lr]||(this.originValidationPromises[Lr]=Ts(rr)),this.originValidationPromises[Lr]}get _shouldInitProactively(){return wL()||yL()||vL()}};class tK{constructor(rr){this.factorId=rr}_process(rr,Lr,tr){switch(Lr.type){case"enroll":return this._finalizeEnroll(rr,Lr.credential,tr);case"signin":return this._finalizeSignIn(rr,Lr.credential);default:return ur("unexpected MultiFactorSessionType")}}}class pK extends tK{constructor(rr){super("phone"),this.credential=rr}static _fromCredential(rr){return new pK(rr)}_finalizeEnroll(rr,Lr,tr){return function(rr,Lr){return Pr(rr,"POST","/v2/accounts/mfaEnrollment:finalize",Wr(rr,Lr))}(rr,{idToken:Lr,displayName:tr,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(rr,Lr){return function(rr,Lr){return Pr(rr,"POST","/v2/accounts/mfaSignIn:finalize",Wr(rr,Lr))}(rr,{mfaPendingCredential:Lr,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class sK{constructor(){}static assertion(rr){return pK._fromCredential(rr)}}sK.FACTOR_ID="phone";class KK{static assertionForEnrollment(rr,Lr){return CK._fromSecret(rr,Lr)}static assertionForSignIn(rr,Lr){return CK._fromEnrollmentId(rr,Lr)}static async generateSecret(rr){const Lr=rr;fr("undefined"!==typeof Lr.auth,"internal-error");const tr=await(pr=Lr.auth,sr={idToken:Lr.credential,totpEnrollmentInfo:{}},Pr(pr,"POST","/v2/accounts/mfaEnrollment:start",Wr(pr,sr)));var pr,sr;return bK._fromStartTotpMfaEnrollmentResponse(tr,Lr.auth)}}KK.FACTOR_ID="totp";class CK extends tK{constructor(rr,Lr,tr){super("totp"),this.otp=rr,this.enrollmentId=Lr,this.secret=tr}static _fromSecret(rr,Lr){return new CK(Lr,void 0,rr)}static _fromEnrollmentId(rr,Lr){return new CK(Lr,rr)}async _finalizeEnroll(rr,Lr,tr){return fr("undefined"!==typeof this.secret,rr,"argument-error"),function(rr,Lr){return Pr(rr,"POST","/v2/accounts/mfaEnrollment:finalize",Wr(rr,Lr))}(rr,{idToken:Lr,displayName:tr,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(rr,Lr){fr(void 0!==this.enrollmentId&&void 0!==this.otp,rr,"argument-error");const tr={verificationCode:this.otp};return function(rr,Lr){return Pr(rr,"POST","/v2/accounts/mfaSignIn:finalize",Wr(rr,Lr))}(rr,{mfaPendingCredential:Lr,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:tr})}}class bK{constructor(rr,Lr,tr,pr,sr,Kr,Cr){this.sessionInfo=Kr,this.auth=Cr,this.secretKey=rr,this.hashingAlgorithm=Lr,this.codeLength=tr,this.codeIntervalSeconds=pr,this.enrollmentCompletionDeadline=sr}static _fromStartTotpMfaEnrollmentResponse(rr,Lr){return new bK(rr.totpSessionInfo.sharedSecretKey,rr.totpSessionInfo.hashingAlgorithm,rr.totpSessionInfo.verificationCodeLength,rr.totpSessionInfo.periodSec,new Date(rr.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),rr.totpSessionInfo.sessionInfo,Lr)}_makeTotpVerificationInfo(rr){return{sessionInfo:this.sessionInfo,verificationCode:rr}}generateQrCodeUrl(rr,Lr){var tr;let pr=!1;return(kK(rr)||kK(Lr))&&(pr=!0),pr&&(kK(rr)&&(rr=(null===(tr=this.auth.currentUser)||void 0===tr?void 0:tr.email)||"unknownuser"),kK(Lr)&&(Lr=this.auth.name)),`otpauth://totp/${Lr}:${rr}?secret=${this.secretKey}&issuer=${Lr}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}}function kK(rr){return"undefined"===typeof rr||0===(null===rr||void 0===rr?void 0:rr.length)}var SK="@firebase/auth",RK="0.23.2";class NK{constructor(rr){this.auth=rr,this.internalListeners=new Map}getUid(){var rr;return this.assertAuthConfigured(),(null===(rr=this.auth.currentUser)||void 0===rr?void 0:rr.uid)||null}async getToken(rr){if(this.assertAuthConfigured(),await this.auth._initializationPromise,!this.auth.currentUser)return null;return{accessToken:await this.auth.currentUser.getIdToken(rr)}}addAuthTokenListener(rr){if(this.assertAuthConfigured(),this.internalListeners.has(rr))return;const Lr=this.auth.onIdTokenChanged((Lr=>{rr((null===Lr||void 0===Lr?void 0:Lr.stsTokenManager.accessToken)||null)}));this.internalListeners.set(rr,Lr),this.updateProactiveRefresh()}removeAuthTokenListener(rr){this.assertAuthConfigured();const Lr=this.internalListeners.get(rr);Lr&&(this.internalListeners.delete(rr),Lr(),this.updateProactiveRefresh())}assertAuthConfigured(){fr(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}const yK=(0,pr.L)("authIdTokenMaxAge")||300;let qK=null;const BK=rr=>async Lr=>{const tr=Lr&&await Lr.getIdTokenResult(),pr=tr&&((new Date).getTime()-Date.parse(tr.issuedAtTime))/1e3;if(pr&&pr>yK)return;const sr=null===tr||void 0===tr?void 0:tr.token;qK!==sr&&(qK=sr,await fetch(rr,{method:sr?"POST":"DELETE",headers:sr?{Authorization:`Bearer ${sr}`}:{}}))};function aK(){let rr=arguments.length>0&&void 0!==arguments[0]?arguments[0]:(0,sr.Q)();const Lr=(0,sr.z)(rr,"auth");if(Lr.isInitialized())return Lr.getImmediate();const tr=DL(rr,{popupRedirectResolver:LK,persistence:[op,xp,gp]}),Kr=(0,pr.L)("authTokenSyncURL");if(Kr){const rr=BK(Kr);Kp(tr,rr,(()=>rr(tr.currentUser))),sp(tr,(Lr=>rr(Lr)))}const Cr=(0,pr.K)("auth");return Cr&&TL(tr,`http://${Cr}`),tr}var eK;eK="Browser",(0,sr.D)(new br.g("auth",((rr,Lr)=>{let{options:tr}=Lr;const pr=rr.getProvider("app").getImmediate(),sr=rr.getProvider("heartbeat"),Kr=rr.getProvider("app-check-internal"),{apiKey:Cr,authDomain:br}=pr.options;fr(Cr&&!Cr.includes(":"),"invalid-api-key",{appName:pr.name});const kr={apiKey:Cr,authDomain:br,clientPlatform:eK,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:xL(eK)},Sr=new FL(pr,sr,Kr,kr);return function(rr,Lr){const tr=(null===Lr||void 0===Lr?void 0:Lr.persistence)||[],pr=(Array.isArray(tr)?tr:[tr]).map(KL);(null===Lr||void 0===Lr?void 0:Lr.errorMap)&&rr._updateErrorMap(Lr.errorMap),rr._initializeWithPersistence(pr,null===Lr||void 0===Lr?void 0:Lr.popupRedirectResolver)}(Sr,tr),Sr}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback(((rr,Lr,tr)=>{rr.getProvider("auth-internal").initialize()}))),(0,sr.D)(new br.g("auth-internal",(rr=>(rr=>new NK(rr))(iL(rr.getProvider("auth").getImmediate()))),"PRIVATE").setInstantiationMode("EXPLICIT")),(0,sr.X)(SK,RK,function(rr){switch(rr){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";default:return}}(eK)),(0,sr.X)(SK,RK,"esm2017")}};Object.freeze(modules);for(const rr in modules)Object.freeze(modules[rr]);