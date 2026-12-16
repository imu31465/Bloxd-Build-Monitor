export const id = 348;
export const ids = [348];
export const modules = {
  43656: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      VenatusHashedEmailId: () => tw,
      hashEmailForVenatus: () => Kw,
      normaliseEmailForVenatus: () => Lw,
      startVenatusHashedEmailId: () => ew
    });
    var Fw = Uw(1107),
      Dw = Uw(1209),
      uw = Uw(1768),
      jw = Uw(6114),
      pw = Uw(25),
      ow = Uw(1462);

    function Lw(ww) {
      const Pw = ww.trim().toLowerCase(),
        Uw = Pw.lastIndexOf("@");
      return "gmail.com" !== Pw.slice(Uw + 1) ? Pw : `${Pw.slice(0,Uw).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
    }
    async function Kw(ww) {
      const Pw = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(Lw(ww)));
      return (0, jw.i)(new Uint8Array(Pw))
    }
    class tw {
      constructor(ww, Pw, Uw) {
        this.firebaseSdk = ww, this.setHashedEmail = Pw, this.clearHashedEmail = Uw, this.sentHash = null, this.latestUpdate = 0
      }
      async onLogin(ww) {
        const Pw = ++this.latestUpdate,
          Uw = (0, Fw.h)(Dw.n, ww) ? await this.emailOf(ww) : null,
          uw = null === Uw ? null : await Kw(Uw);
        Pw === this.latestUpdate && uw !== this.sentHash && (this.sentHash = uw, null === uw ? this.clearHashedEmail() : this.setHashedEmail(uw))
      }
      async emailOf(ww) {
        var Pw, Uw;
        const Fw = null !== (Pw = await (null === (Uw = await this.firebaseSdk()) || void 0 === Uw ? void 0 : Uw.getCurrentUserEmail(ww))) && void 0 !== Pw ? Pw : null;
        return null === Fw && console.warn(`AD: The ${ww} login has no email to hash for Venatus`), Fw
      }
    }

    function ew() {
      const ww = new tw((() => uw.bloxdSdkManager.firebase()), (ww => {
          window.__VM.push(((Pw, Uw) => {
            Uw.Instances.userIdentityManager.setUserHashedUserEmail(ww), console.log("AD: Gave Venatus the hashed email ID", ww)
          }))
        }), (() => {
          window.__VM.push(((ww, Pw) => {
            Pw.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
          }))
        })),
        Pw = Pw => {
          ww.onLogin(Pw.type).catch((ww => {
            console.error("AD: Failed to give Venatus the hashed email ID:", ww)
          }))
        },
        Uw = ow.userContextManager.peekCurrentUserContext();
      null !== Uw && Pw(Uw), pw.l.subscribe("userContextUpdated", Pw)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);