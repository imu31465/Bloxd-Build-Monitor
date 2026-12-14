export const id = 328;
export const ids = [328];
export const modules = {
  42866: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      VenatusHashedEmailId: () => lp,
      hashEmailForVenatus: () => Ip,
      normaliseEmailForVenatus: () => Bp,
      startVenatusHashedEmailId: () => bp
    });
    var Zp = gp(1135),
      Tp = gp(1235),
      zp = gp(1803),
      Op = gp(5979),
      Dp = gp(20),
      ap = gp(1446);

    function Bp(pp) {
      const op = pp.trim().toLowerCase(),
        gp = op.lastIndexOf("@");
      return "gmail.com" !== op.slice(gp + 1) ? op : `${op.slice(0,gp).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
    }
    async function Ip(pp) {
      const op = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(Bp(pp)));
      return (0, Op.d)(new Uint8Array(op))
    }
    class lp {
      constructor(pp, op, gp) {
        this.firebaseSdk = pp, this.setHashedEmail = op, this.clearHashedEmail = gp, this.sentHash = null, this.latestUpdate = 0
      }
      async onLogin(pp) {
        const op = ++this.latestUpdate,
          gp = (0, Zp.e)(Tp.n, pp) ? await this.emailOf(pp) : null,
          zp = null === gp ? null : await Ip(gp);
        op === this.latestUpdate && zp !== this.sentHash && (this.sentHash = zp, null === zp ? this.clearHashedEmail() : this.setHashedEmail(zp))
      }
      async emailOf(pp) {
        var op, gp;
        const Zp = null !== (op = await (null === (gp = await this.firebaseSdk()) || void 0 === gp ? void 0 : gp.getCurrentUserEmail(pp))) && void 0 !== op ? op : null;
        return null === Zp && console.warn(`AD: The ${pp} login has no email to hash for Venatus`), Zp
      }
    }

    function bp() {
      const pp = new lp((() => zp.bloxdSdkManager.firebase()), (pp => {
          window.__VM.push(((op, gp) => {
            gp.Instances.userIdentityManager.setUserHashedUserEmail(pp), console.log("AD: Gave Venatus the hashed email ID", pp)
          }))
        }), (() => {
          window.__VM.push(((pp, op) => {
            op.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
          }))
        })),
        op = op => {
          pp.onLogin(op.type).catch((pp => {
            console.error("AD: Failed to give Venatus the hashed email ID:", pp)
          }))
        },
        gp = ap.userContextManager.peekCurrentUserContext();
      null !== gp && op(gp), Dp.e.subscribe("userContextUpdated", op)
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);