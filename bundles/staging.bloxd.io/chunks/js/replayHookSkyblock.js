export const id = 67;
export const ids = [67];
export const modules = {
  65608: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      SkyblockEntityFacing: () => BY,
      needsSkyblockEntityFacing: () => qY
    });
    var lY = bY(731),
      HY = bY(3848),
      vY = bY(54398);

    function qY(YY, QY) {
      if (YY.metaInfo === lY.e || "Iron Guardian" === YY.type || "Gold Guardian" === YY.type) return !0;
      if ("Pig" === YY.type) return "sitting" === YY.pose;
      if ("Person" !== YY.meshKind || void 0 === YY.meshOpts) return !1;
      let bY = null === QY || void 0 === QY ? void 0 : QY.get(YY.meshOpts);
      if (void 0 === bY) {
        var vY, qY;
        const lY = (0, HY.k)(YY);
        bY = !1, "pig_napoleon" === (null === lY || void 0 === lY || null === (vY = lY.opts.textures) || void 0 === vY ? void 0 : vY.head) ? bY = !0 : "npc_pig_head" === (null === lY || void 0 === lY || null === (qY = lY.opts.textures) || void 0 === qY ? void 0 : qY.head) && (bY = "sitting" === lY.opts.pose || "sitting"), QY && (QY.size >= 256 && QY.clear(), QY.set(YY.meshOpts, bY))
      }
      return "sitting" === bY ? "sitting" === YY.pose : bY
    }(0, vY.h)("skyblock", ((YY, QY) => {
      QY.setFacingTolerance(qY(YY) ? 0 : null)
    }));
    class BY {
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = YY, this.alsoVisit = QY, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = YY => {
          var QY;
          const bY = this.api.getEntityInfo(YY);
          bY && (qY(bY, this.meshFacingCache) && (this.api.setFacingTolerance(YY, 0), this.nextFacing.add(YY)), null === (QY = this.alsoVisit) || void 0 === QY || QY.call(this, YY, bY))
        }
      }
      AZ() {
        const {
          api: YY
        } = this, QY = this.nextFacing;
        YY.forEachEntity(this.visit);
        for (const bY of this.facing) QY.has(bY) || YY.setFacingTolerance(bY, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = QY
      }
      dispose() {
        for (const YY of this.facing) this.api.setFacingTolerance(YY, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);