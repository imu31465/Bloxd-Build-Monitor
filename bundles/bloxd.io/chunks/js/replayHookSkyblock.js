export const id = 63;
export const ids = [63];
export const modules = {
  41006: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      SkyblockEntityFacing: () => br,
      needsSkyblockEntityFacing: () => Cr
    });
    var pr = tr(667),
      sr = tr(3190),
      Kr = tr(41008);

    function Cr(rr, Lr) {
      if (rr.metaInfo === pr.e || "Iron Guardian" === rr.type || "Gold Guardian" === rr.type) return !0;
      if ("Pig" === rr.type) return "sitting" === rr.pose;
      if ("Person" !== rr.meshKind || void 0 === rr.meshOpts) return !1;
      let tr = null === Lr || void 0 === Lr ? void 0 : Lr.get(rr.meshOpts);
      if (void 0 === tr) {
        var Kr, Cr;
        const pr = (0, sr.h)(rr);
        tr = !1, "pig_napoleon" === (null === pr || void 0 === pr || null === (Kr = pr.opts.textures) || void 0 === Kr ? void 0 : Kr.head) ? tr = !0 : "npc_pig_head" === (null === pr || void 0 === pr || null === (Cr = pr.opts.textures) || void 0 === Cr ? void 0 : Cr.head) && (tr = "sitting" === pr.opts.pose || "sitting"), Lr && (Lr.size >= 256 && Lr.clear(), Lr.set(rr.meshOpts, tr))
      }
      return "sitting" === tr ? "sitting" === rr.pose : tr
    }(0, Kr.g)("skyblock", ((rr, Lr) => {
      Lr.setFacingTolerance(Cr(rr) ? 0 : null)
    }));
    class br {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = rr, this.alsoVisit = Lr, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = rr => {
          var Lr;
          const tr = this.api.getEntityInfo(rr);
          tr && (Cr(tr, this.meshFacingCache) && (this.api.setFacingTolerance(rr, 0), this.nextFacing.add(rr)), null === (Lr = this.alsoVisit) || void 0 === Lr || Lr.call(this, rr, tr))
        }
      }
      ON() {
        const {
          api: rr
        } = this, Lr = this.nextFacing;
        rr.forEachEntity(this.visit);
        for (const tr of this.facing) Lr.has(tr) || rr.setFacingTolerance(tr, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = Lr
      }
      dispose() {
        for (const rr of this.facing) this.api.setFacingTolerance(rr, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);