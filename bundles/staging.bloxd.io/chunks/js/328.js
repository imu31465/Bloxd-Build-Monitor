export const id = 328;
export const ids = [328];
export const modules = {
  43137: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      VenatusHashedEmailId: () => ZY,
      hashEmailForVenatus: () => pY,
      normaliseEmailForVenatus: () => yY,
      startVenatusHashedEmailId: () => fY
    });
    var lY = bY(1110),
      HY = bY(1233),
      vY = bY(1760),
      qY = bY(5849),
      BY = bY(18),
      VY = bY(1447);

    function yY(YY) {
      const QY = YY.trim().toLowerCase(),
        bY = QY.lastIndexOf("@");
      return "gmail.com" !== QY.slice(bY + 1) ? QY : `${QY.slice(0,bY).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
    }
    async function pY(YY) {
      const QY = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(yY(YY)));
      return (0, qY.j)(new Uint8Array(QY))
    }
    class ZY {
      constructor(YY, QY, bY) {
        this.firebaseSdk = YY, this.setHashedEmail = QY, this.clearHashedEmail = bY, this.sentHash = null, this.latestUpdate = 0
      }
      async onLogin(YY) {
        const QY = ++this.latestUpdate,
          bY = (0, lY.j)(HY.j, YY) ? await this.emailOf(YY) : null,
          vY = null === bY ? null : await pY(bY);
        QY === this.latestUpdate && vY !== this.sentHash && (this.sentHash = vY, null === vY ? this.clearHashedEmail() : this.setHashedEmail(vY))
      }
      async emailOf(YY) {
        var QY, bY;
        const lY = null !== (QY = await (null === (bY = await this.firebaseSdk()) || void 0 === bY ? void 0 : bY.getCurrentUserEmail(YY))) && void 0 !== QY ? QY : null;
        return null === lY && console.warn(`AD: The ${YY} login has no email to hash for Venatus`), lY
      }
    }

    function fY() {
      const YY = new ZY((() => vY.bloxdSdkManager.firebase()), (YY => {
          window.__VM.push(((QY, bY) => {
            bY.Instances.userIdentityManager.setUserHashedUserEmail(YY), console.log("AD: Gave Venatus the hashed email ID", YY)
          }))
        }), (() => {
          window.__VM.push(((YY, QY) => {
            QY.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
          }))
        })),
        QY = QY => {
          YY.onLogin(QY.type).catch((YY => {
            console.error("AD: Failed to give Venatus the hashed email ID:", YY)
          }))
        },
        bY = VY.userContextManager.peekCurrentUserContext();
      null !== bY && QY(bY), BY.n.subscribe("userContextUpdated", QY)
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);