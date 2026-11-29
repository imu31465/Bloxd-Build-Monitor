export const id = 60;
export const ids = [60];
export const modules = {
  40251: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      SkyblockEntityFacing: () => oX,
      needsSkyblockEntityFacing: () => AX
    });
    var fX = CX(677),
      aX = CX(3047),
      nX = CX(40259);

    function AX(XX, RX) {
      if (XX.metaInfo === fX.b || "Iron Guardian" === XX.type || "Gold Guardian" === XX.type) return !0;
      if ("Pig" === XX.type) return "sitting" === XX.pose;
      if ("Person" !== XX.meshKind || void 0 === XX.meshOpts) return !1;
      let CX = null === RX || void 0 === RX ? void 0 : RX.get(XX.meshOpts);
      if (void 0 === CX) {
        var nX, AX;
        const fX = (0, aX.i)(XX);
        CX = !1, "pig_napoleon" === (null === fX || void 0 === fX || null === (nX = fX.opts.textures) || void 0 === nX ? void 0 : nX.head) ? CX = !0 : "npc_pig_head" === (null === fX || void 0 === fX || null === (AX = fX.opts.textures) || void 0 === AX ? void 0 : AX.head) && (CX = "sitting" === fX.opts.pose || "sitting"), RX && (RX.size >= 256 && RX.clear(), RX.set(XX.meshOpts, CX))
      }
      return "sitting" === CX ? "sitting" === XX.pose : CX
    }(0, nX.h)("skyblock", ((XX, RX) => {
      RX.setFacingTolerance(AX(XX) ? 0 : null)
    }));
    class oX {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = XX, this.alsoVisit = RX, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = XX => {
          var RX;
          const CX = this.api.getEntityInfo(XX);
          CX && (AX(CX, this.meshFacingCache) && (this.api.setFacingTolerance(XX, 0), this.nextFacing.add(XX)), null === (RX = this.alsoVisit) || void 0 === RX || RX.call(this, XX, CX))
        }
      }
      Id() {
        const {
          api: XX
        } = this, RX = this.nextFacing;
        XX.forEachEntity(this.visit);
        for (const CX of this.facing) RX.has(CX) || XX.setFacingTolerance(CX, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = RX
      }
      dispose() {
        for (const XX of this.facing) this.api.setFacingTolerance(XX, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);