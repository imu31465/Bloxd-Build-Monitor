export const id = 189;
export const ids = [189];
export const modules = {
  42462: (UU, uU, FU) => {
    function tU(UU) {
      return !(!UU.lobbyLeaderboardInfo && !UU.lobbyManage)
    }
    FU.d(uU, {
      d: () => tU
    })
  },
  42397: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => gU
    });
    var tU = FU(25),
      aU = FU(2430);

    function gU(UU) {
      let {
        taskId: uU,
        progress: FU
      } = UU;
      const tU = aU.d.get("_tasks");
      null !== tU && void 0 !== tU && tU[uU] && aU.d.apply({
        _tasks: {
          ...tU,
          [uU]: {
            ...tU[uU],
            progress: FU
          }
        }
      })
    }
    tU.h.subscribe("clientTaskProgress", (UU => {
      gU(UU)
    }))
  },
  42342: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => tF,
      c: () => uF,
      d: () => FF
    });
    var tU = FU(2823),
      aU = FU(177),
      gU = FU(221),
      pU = FU(726),
      nU = FU(34),
      NU = FU(2841),
      dU = FU(2944),
      AU = FU(2899),
      oU = FU(1471);
    const WU = new WeakMap;
    class KU {
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
          sWU: !0
        };
        this.callbacks = uU, this.options = FU, this.bgU = void 0, this.sessionId = void 0, this.mG = [], this.GWU = !1, this.Rx = !1, this.PWU = void 0, this.rG = 0, this.qNU = 0, this.hWU = (UU, uU) => {
          if (this.Rx) return;
          const FU = Number(UU);
          this.GWU ? this.EWU(FU, uU) : this.mG.push({
            id: FU,
            payload: uU
          })
        }, this.dispose = () => {
          this.Rx || (this.Rx = !0, WU.delete(this), this.mG.length = 0, this.PWU())
        }, this.bgU = UU, this.sessionId = UU.sessionId, WU.set(this, []), this.PWU = this.yWU()
      }
      cWU(UU) {
        this.PWU(), this.bgU = UU, this.sessionId = UU.sessionId, this.rG = 0, this.qNU = 0, this.PWU = this.yWU()
      }
      get JG() {
        return this.qNU
      }
      yWU() {
        const UU = this.bgU.ub("*", this.hWU);
        return this.options.sWU && this.bgU.pG(this.dispose), UU
      }
      EWU(UU, uU) {
        try {
          (0, dU.vc)(UU) && (uU = (0, dU.c)(UU, AU.po.from(uU)));
          const FU = WU.get(this)[UU];
          if ("function" !== typeof FU) {
            if (this.callbacks.zWU) return void this.callbacks.zWU(UU, uU);
            throw new Error(`No onMessage handler registered for message id ${UU}`)
          }
          FU(uU)
        } catch (FU) {
          this.callbacks.JWU(`Error in onMessage ${UU} with payload ${JSON.stringify(uU)}`, FU)
        } finally {
          this.rG++
        }
      }
      SWU() {
        for (const {
            id: UU,
            payload: uU
          }
          of this.mG) {
          if (this.Rx) break;
          this.EWU(UU, uU)
        }
        this.mG.length = 0
      }
      uZ() {
        return this.Rx
      }
      ZWU() {
        if (this.GWU || this.Rx) throw new Error("Trying to getOnMessageRegistrationHandler after registration finished");
        return {
          ub: (UU, uU) => {
            if (this.GWU || this.Rx) throw new Error("Trying to call onMessage after registration finished");
            this.ub(UU, uU)
          },
          finishRegistration: () => {
            if (this.Rx) throw new Error("Cannot finish message registration after disposal");
            this.GWU = !0, this.SWU()
          }
        }
      }
      ub(UU, uU) {
        var FU, tU;
        null === (FU = (tU = this.callbacks).jWU) || void 0 === FU || FU.call(tU);
        const aU = WU.get(this);
        for (; UU > aU.length;) aU[aU.length] = null;
        aU[UU] = uU
      }
      send(UU, uU) {
        this.QWU(), (0, oU.x)(uU) ? this.bgU.qE(UU, uU) : this.bgU.send(UU, uU)
      }
      QWU() {
        var UU, uU;
        (this.qNU++, 5 === xU++) && (!1 !== (null === (UU = (uU = this.callbacks).jWU) || void 0 === UU ? void 0 : UU.call(uU)) && (xU = 0))
      }
      Fb() {
        this.dispose(), this.bgU.Fb()
      }
      leave() {
        this.dispose(), this.bgU.leave()
      }
    }
    let xU = 0;
    var LU = FU(2849);
    class eU extends KU {
      constructor(UU) {
        super(UU, {
          jWU: () => ((0, nU.n)(!0) && (0, tU.vG)(), !nU.k),
          JWU: (UU, uU) => {
            var FU;
            null === (FU = (0, NU.i)()) || void 0 === FU || FU.lL(UU, uU)
          }
        }, {
          sWU: !1
        }), (0, LU.f)(UU)
      }
      YG(UU, uU) {
        return !!(0, LU.k)((0, LU.b)(), this.bgU, UU, uU) && (this.QWU(), !0)
      }
      cWU(UU) {
        this.rWU(), super.cWU(UU), (0, LU.f)(UU)
      }
      Fb() {
        super.Fb(), this.rWU()
      }
      rWU() {
        this.bgU.uC.qo.YH = void 0
      }
    }
    var bU = FU(25),
      qU = FU(2430),
      CU = FU(2155),
      vU = FU(39786),
      iU = FU(42348),
      sU = FU(41379),
      GU = FU(41137),
      PU = FU(721),
      hU = FU(41725);

    function EU(UU, uU, FU) {
      const tU = function(UU) {
          const uU = new Int32Array(UU.length * hU.h);
          return UU.forEach(((UU, FU) => {
            const tU = FU * hU.h;
            if (4 === UU.length) {
              const [FU, aU, gU, pU] = UU;
              uU.set([FU, aU, gU, FU, aU, gU, pU], tU)
            } else {
              const [FU, aU, gU, pU, nU, NU, dU] = UU;
              uU.set([FU, gU, nU, aU, pU, NU, dU], tU)
            }
          })), uU
        }(FU),
        aU = (uU, FU, tU, aU) => {
          UU.setBlockNoMulti(uU, FU, tU, aU, !0)
        };
      UU.client.gameRecorder.isCapturing() ? (0, hU.eb)(tU, (0, hU.ab)(tU), aU) : UU.XW.fo.mI(tU, {
        i4: aU,
        isHookId: uU => UU.blockChangeHasHooks(uU),
        watched: () => function(UU, uU, FU) {
          const tU = [],
            aU = (UU, uU, FU) => {
              tU.push(UU, uU, FU)
            },
            gU = new Set;
          for (let pU = 0; pU < FU.length; pU += hU.h)
            for (let uU = (0, PU.Z)(FU[pU]); uU <= (0, PU.Z)(FU[pU + 3]); uU++)
              for (let tU = (0, PU.Z)(FU[pU + 1]); tU <= (0, PU.Z)(FU[pU + 4]); tU++)
                for (let nU = (0, PU.Z)(FU[pU + 2]); nU <= (0, PU.Z)(FU[pU + 5]); nU++) {
                  const FU = `${uU}|${tU}|${nU}`;
                  gU.has(FU) || (gU.add(FU), UU.blockDataOwner.forEachDataCell(uU, tU, nU, aU))
                }
          return uU.forEachCell(aU), Int32Array.from(tU)
        }(UU, uU, tU)
      }), UU.XW.vtU()
    }

    function yU(UU) {
      UU.ngU = new Set, UU.AgU = new Set, UU.NgU = new Set, UU.ogU = new Set, UU.dgU = [], UU.WgU = [], UU.E1 = new Set, UU.Wg = [], UU.N7 = []
    }
    class cU {
      constructor(UU) {
        this.XW = UU
      }
      register(UU) {
        const uU = this.XW,
          FU = (0, NU.e)();
        UU.ub(dU.V, (UU => {
          uU.fo.ngU.add(UU), uU.fo.AgU.delete(UU)
        })), UU.ub(dU.db, (UU => {
          uU.fo.AgU.add(UU), uU.fo.ngU.delete(UU)
        })), UU.ub(dU.we, (UU => {
          uU.fo.AgU.delete(UU), uU.fo.ngU.delete(UU)
        })), UU.ub(dU.$, (UU => {
          uU.fo.NgU.add(UU), uU.fo.ogU.delete(UU)
        })), UU.ub(dU.hb, (UU => {
          uU.fo.ogU.add(UU), uU.fo.NgU.delete(UU)
        })), UU.ub(dU.Ae, (UU => {
          uU.fo.ogU.delete(UU), uU.fo.NgU.delete(UU)
        })), UU.ub(dU.Y, (UU => {
          (0, oU.jb)(UU, uU.fo.WgU), (0, oU.jb)(UU, uU.fo.dgU), uU.fo.dgU.push(UU)
        })), UU.ub(dU.gb, (UU => {
          (0, oU.jb)(UU, uU.fo.dgU), (0, oU.jb)(UU, uU.fo.WgU), uU.fo.WgU.push(UU)
        })), UU.ub(dU.ze, (UU => {
          (0, oU.jb)(UU, uU.fo.dgU), (0, oU.jb)(UU, uU.fo.WgU)
        })), UU.ub(dU.Vf, (UU => {
          let {
            fF: FU,
            lF: tU
          } = UU;
          tU ? uU.fo.E1.delete(FU) : uU.fo.E1.add(FU)
        })), UU.ub(dU.Rf, (UU => {
          let {
            Wg: tU,
            Kg: aU
          } = UU;
          FU.updateWalkThroughRect(uU.pY, tU, aU)
        })), (0, tU.onGameResetOnce)((() => {
          yU(uU.fo)
        })), UU.ub(dU.qc, (UU => {
          sU.d.applyServerUpdate(UU)
        })), UU.ub(dU.kb, (UU => {
          FU.applyServerBlocks((() => {
            ! function(UU, uU) {
              for (const {
                  nt: FU,
                  Nt: tU
                }
                of uU) {
                const uU = GU.e[tU];
                if (uU) {
                  const {
                    compX: tU,
                    compY: aU,
                    compZ: gU,
                    mainMultiblock: pU
                  } = uU;
                  UU.gb(FU[0] - tU, FU[1] - aU, FU[2] - gU, pU)
                }
              }
              for (const {
                  nt: FU,
                  Nt: tU,
                  dt: aU
                }
                of uU) UU.setBlockNoMulti(FU[0], FU[1], FU[2], tU, !0), UU.blockDataOwner.setBlockData(FU[0], FU[1], FU[2], null === aU ? void 0 : JSON.parse(aU)), UU.blockAdded(FU[0], FU[1], FU[2], tU)
            }(FU, UU)
          })), bU.h.ao("changeBlockFail", UU), bU.h.ao("blockChangeRefused"), FU.client.triggerGameCallback("onChangeBlockFail", UU), bU.h.ao("EditBoard", {
            pos: null
          }), bU.h.ao("EditCodeBlock", {
            pos: null,
            canChangePos: null
          })
        }));
        const aU = UU => {
          FU.applyServerBlocks((() => {
            EU(FU, sU.d, UU)
          }))
        };
        UU.ub(dU.Eb, aU), UU.ub(dU.cc, aU), UU.ub(dU.Jf, (UU => {
          let {
            zu: uU,
            Ju: tU
          } = UU;
          if (FU.nUU(uU[0], uU[1], uU[2])) {
            const UU = (0, NU.e)().ZC(uU[0], uU[1], uU[2]);
            (0, NU.e)().updateMailboxContents(uU[0], uU[1], uU[2], UU, tU)
          }
        })), UU.ub(dU.Ve, (UU => {
          let {
            pos: uU,
            data: tU
          } = UU;
          FU.blockDataOwner.setBlockData(uU[0], uU[1], uU[2], tU), FU.blockAdded(uU[0], uU[1], uU[2], FU.ZC(uU[0], uU[1], uU[2]))
        }))
      }
    }
    var zU = FU(40461),
      JU = FU(39668),
      SU = FU(41410),
      ZU = FU(41245),
      jU = FU(41431);
    class QU {
      constructor(UU, uU) {
        this.XW = UU, this.setUpQueuedEntity = uU
      }
      register(UU) {
        const uU = this.XW,
          FU = (0, NU.e)();
        UU.ub(dU.U, (UU => {
          let {
            xg: uU,
            Lg: FU
          } = UU;
          this.setUpQueuedEntity(uU), uU = (0, JU.d)(uU), (0, NU.e)().client.gameRecorder.recordBulletShot(uU, FU), bU.h.ao(`bulletShot|${uU}`, {
            bulletDirections: FU
          })
        })), UU.ub(dU.tc, (UU => {
          let {
            wu: uU,
            Yu: FU
          } = UU;
          bU.h.ao("damagedByOtherPlayer", {
            wu: uU,
            direction: FU
          }, !0)
        })), UU.ub(dU.Zd, (UU => {
          bU.h.ao("playerKilled", UU, !0), (0, JU.i)(UU.killerEId) && !(0, JU.i)(UU.deadEId) && bU.h.ao("sessionReplayPlayerKill", {
            killstreak: UU.killstreak
          }), (0, NU.e)().client.gameRecorder.recordPlayerKilled(UU.deadEId, UU.killerEId, UU.withItem, UU.killstreak)
        })), UU.ub(dU.Ob, (UU => {
          bU.h.ao("customKillfeed", UU, !0), (0, NU.e)().client.gameRecorder.recordCustomKillfeed(UU.killer, UU.victim, UU.withItem)
        })), UU.ub(dU.fe, (UU => {
          let {
            nu: FU,
            du: tU
          } = UU;
          this.setUpQueuedEntity(FU);
          const aU = uU.Gy.kaU(FU);
          null !== aU && void 0 !== aU && aU.isGun() && aU.reload(Date.now(), tU)
        })), UU.ub(dU.Re, (UU => {
          let {
            Hu: FU,
            uu: tU
          } = UU;
          const aU = tU ? (0, jU.d)(uU, tU) : void 0;
          bU.h.ao("sendHitmarker", {
            Hu: FU,
            screenPos: aU
          }, !0)
        })), UU.ub(dU.bd, (UU => {
          let {
            VU: tU,
            DU: aU,
            Fu: gU,
            tu: pU,
            au: nU,
            gu: NU,
            pu: dU
          } = UU;
          this.setUpQueuedEntity(tU), tU = (0, JU.d)(tU);
          const AU = uU.Gy.JaU(tU);
          if (AU && (AU.lastHurtTime = performance.now()), (0, SU.playRigHurt)(uU, tU, NU), bU.h.ao("lifeformHurt", {
              eId: tU,
              pu: dU
            }), aU) {
            const UU = (0, jU.d)(uU, aU.uu);
            bU.h.ao("yourAttackHit", {
              Hu: pU,
              screenPos: UU,
              hitSelf: tU === uU.pY
            })
          }
          tU === uU.pY && (FU.shakePlayerCamera(tU, nU / 40, 200), bU.h.ao("closeShopOnDamaged", null), bU.h.ao("damagedByOtherPlayer", {
            wu: null,
            direction: NU,
            au: nU
          }, !0));
          const oU = uU.Gy.mC(tU);
          if (oU && (gU || pU)) {
            const UU = [oU[0], oU[1] + 1, oU[2]];
            gU && (0, ZU.n)(uU, ZU.E, UU, 15), pU && (0, ZU.n)(uU, ZU.s, UU, 10)
          }
        })), UU.ub(dU.ad, (UU => {
          let {
            dg: FU,
            Ag: tU,
            og: aU
          } = UU;
          (0, zU.d)(uU).setHealthFrac((0, JU.d)(FU), aU), bU.h.ao("lifeformHealthChanged", {
            eId: (0, JU.d)(FU),
            Ag: tU,
            og: aU
          })
        })), UU.ub(dU.O, (UU => {
          let {
            wU: FU,
            YU: tU
          } = UU;
          (0, NU.e)().playerAttacked(uU.pY, FU, tU)
        })), UU.ub(dU.pb, (() => {
          const UU = uU.Gy.kaU(uU.pY);
          null !== UU && void 0 !== UU && UU.isChargeable() && UU.finishCharging(!1, Date.now())
        })), UU.ub(dU.Wb, (UU => {
          let {
            Xu: uU,
            Ru: FU,
            fu: tU,
            lu: aU,
            Ou: gU,
            Tu: pU
          } = UU;
          uU = (0, JU.d)(uU), (0, NU.e)().client.updateEffect(uU, FU, {
            displayName: tU,
            icon: aU,
            duration: gU,
            level: pU
          })
        })), UU.ub(dU.he, (UU => {
          let {
            Xu: uU,
            Ru: FU
          } = UU;
          uU = (0, JU.d)(uU), (0, NU.e)().client.removeEffect(uU, FU)
        })), UU.ub(dU.Ef, (UU => {
          bU.h.ao("ttbEffectMultiplier", UU)
        }))
      }
    }
    var rU = FU(42363),
      IU = FU(40453),
      kU = FU(3412),
      BU = FU(41442),
      MU = FU(39648),
      XU = FU(39651),
      RU = FU(40377),
      fU = FU(40488),
      lU = FU(41445),
      OU = FU(42365);
    class TU {
      constructor(UU, uU) {
        this.XW = UU, this.setUpQueuedEntity = uU
      }
      register(UU) {
        const uU = this.XW,
          FU = (0, NU.e)();
        UU.ub(dU.pd, (UU => {
          let {
            eId: FU,
            settings: tU
          } = UU;
          (0, fU.h)(FU);
          for (const uU in tU)(0, fU.e)(FU, uU, tU[uU]);
          if ("canSee" in tU && uU.Gy.ZtU(FU, "hidingMeshManager")) {
            const UU = uU.Gy.getState(FU, "hidingMeshManager");
            UU.canSee = (0, lU.b)("canSee", tU.canSee), UU._forceUpdate = !0
          }
        })), UU.ub(dU.G, (UU => {
          let {
            yU: FU,
            cU: tU,
            animationScript: aU,
            zU: gU,
            JU: pU,
            SU: nU,
            ZU: dU
          } = UU;
          FU = (0, JU.d)(FU);
          const AU = null === aU && null !== nU ? (0, rU.e)(nU, dU) : aU;
          (0, NU.e)().client.gameRecorder.recordAnimateEntity(FU, tU, AU, gU, pU), (0, zU.d)(uU).animations.animateEntity(FU, tU, aU, gU, pU, nU, dU), null !== aU || FU === uU.pY && tU === IU.d.Emote && (0, NU.e)().client.cameraController.endTemporaryThirdPerson()
        })), UU.ub(dU.Ne, (UU => {
          (0, OU.d)(UU)
        })), UU.ub(dU.Xd, (UU => {
          for (const uU of UU)(0, BU.F)(uU);
          bU.h.ao("playerCosmeticsUpdated", UU, !0)
        })), UU.ub(dU.K, (UU => {
          for (const FU of UU)(0, RU.c)(uU, FU)
        })), UU.ub(dU.td, (UU => {
          (0, ZU.r)(uU, (0, oU.p)(UU))
        })), UU.ub(dU.ud, (UU => {
          kU.i[UU.Gt] ? (0, ZU.r)(uU, {
            ...kU.i[UU.Gt],
            pos1: UU.pos1,
            pos2: UU.pos2
          }) : console.error(`Unknown preset id: ${UU.Gt}`)
        })), UU.ub(dU.Td, (UU => {
          var uU, FU;
          let {
            Mg: tU,
            Xg: aU,
            Rg: gU,
            fg: pU
          } = UU, {
            Og: nU,
            Tg: dU
          } = null !== pU && void 0 !== pU ? pU : {};
          const {
            lg: AU
          } = null !== pU && void 0 !== pU ? pU : {};
          nU = null !== (uU = nU) && void 0 !== uU ? uU : void 0, dU = null !== (FU = dU) && void 0 !== FU ? FU : void 0, "string" === typeof AU && this.setUpQueuedEntity(AU), (0, NU.e)().client.gameRecorder.recordPlaySound(tU, aU, gU, pU), MU.d.play((0, XU.f)(tU), aU, AU, nU, dU).rate(gU)
        })), UU.ub(dU.Nf, (UU => {
          for (const uU in UU) {
            const tU = UU[uU];
            for (const UU in tU) FU.client.meshCreator.handleParticleSystemUpdate(uU, UU, tU[UU])
          }
        }))
      }
    }
    var HU = FU(41111),
      mU = FU(41068);
    class wU {
      constructor(UU) {
        this.XW = UU
      }
      register(UU) {
        const uU = this.XW,
          FU = (0, NU.e)();

        function tU() {
          return uU.Gy.baU(uU.pY)
        }
        UU.ub(dU.Kc, (UU => {
          let {
            wF: FU,
            YF: tU,
            VF: aU,
            DF: gU,
            Ut: pU,
            ut: nU,
            Ft: NU,
            tt: dU,
            gt: AU
          } = UU;
          if (!uU.Gy.ZtU(FU, "itemState")) return void(0, HU.i)(uU, FU, [pU, nU, NU], tU, {
            amount: aU,
            attributes: JSON.parse(gU),
            tt: dU,
            size: AU
          });
          const oU = uU.Gy.getState(FU, "itemState");
          oU.amount = aU, oU.tt = dU, oU.creationTime = Date.now(), (0, mU.setServerPosition)(uU.Gy.getState(FU, "smoothToServerPos"), pU, nU, NU)
        })), UU.ub(dU.jb, (UU => {
          (0, zU.d)(uU).setCantPickUp(UU, !0), uU.Gy.ZtU(UU, "itemState") && (uU.Gy.getState(UU, "itemState").tt = !0)
        })), UU.ub(dU.ue, (UU => {
          (0, zU.d)(uU).setCantPickUp(UU, !1), uU.Gy.ZtU(UU, "itemState") && (uU.Gy.getState(UU, "itemState").tt = !1)
        })), UU.ub(dU.Md, (UU => {
          let {
            pickUpItems: uU,
            pickUpAckSeq: FU
          } = UU;
          for (const {
              name: aU,
              amount: gU,
              attributes: pU
            }
            of uU) tU().pickUpItem({
            name: aU,
            amount: gU,
            typeObj: HU.u[aU],
            attributes: pU
          });
          (0, NU.e)().client.inventoryPrediction.serverChangeApplied(FU)
        })), UU.ub(dU.gf, (UU => {
          let {
            index: FU,
            name: tU,
            amount: aU,
            attributes: gU,
            setSlotAckSeq: pU
          } = UU;
          const nU = uU.Gy.qaU(uU.pY);
          (FU < nU.playerInventory.numSlots || nU.zg || nU.inCreative) && nU.setItemSlot(FU, tU, aU, gU), (0, NU.e)().client.inventoryPrediction.serverChangeApplied(pU)
        })), UU.ub(dU.Gc, (UU => {
          (0, NU.e)().client.inventoryPrediction.acknowledge(UU)
        })), UU.ub(dU.C, (UU => {
          let {
            hu: uU,
            Eu: FU,
            yu: tU,
            cu: aU
          } = UU;
          (0, NU.e)().client.itemDropPrediction.onActionItemDrops(uU, FU, tU, aU)
        })), UU.ub(dU.Ab, (UU => {
          tU().clearInventory(), (0, NU.e)().client.inventoryPrediction.serverChangeApplied(UU)
        })), UU.ub(dU.if, (UU => {
          bU.h.ao("setSelectedInventorySlotI", UU, !0)
        })), UU.ub(dU.tb, (UU => {
          let {
            bg: FU,
            qg: tU,
            Cg: aU,
            vg: gU,
            ig: pU,
            sg: nU,
            Gg: dU,
            Pg: AU
          } = UU;
          const oU = uU.Gy.qaU(uU.pY);
          if (nU) {
            const {
              Eg: UU,
              yg: uU
            } = AU;
            return (0, NU.e)().client.inventoryPrediction.fFU(uU, (() => {
              oU.chestRefreshed(tU, aU, gU, dU, UU)
            })) && bU.h.ao("chestToggleFromServer", !1, !0), void bU.h.ao("chestRefreshedFromServer")
          }(FU || oU.zg) && (FU ? (oU.chestOpened(tU, aU, gU, pU, dU), null !== pU && (0, NU.e)().client.ironChestPasskeyCache.onChestOpened(gU, pU)) : oU.chestClosed(), bU.h.ao("chestToggleFromServer", FU, !0))
        })), UU.ub(dU.Sb, (UU => {
          let {
            craftingRecipeItemName: tU,
            recipesForItem: aU
          } = UU;
          tU ? FU.craftingManager.editRecipesForPlayer(uU.pY, tU, aU) : FU.craftingManager.resetAllPlayerRecipes(uU.pY), bU.h.ao("craftingRecipesEdited", {
            itemName: tU,
            recipesForItem: aU
          })
        })), UU.ub(dU.me, (UU => {
          let {
            TF: uU,
            HF: FU,
            mF: aU
          } = UU;
          tU().removeItemName(uU, FU), (0, NU.e)().client.inventoryPrediction.serverChangeApplied(aU)
        })), UU.ub(dU.le, (UU => {
          let {
            Au: tU
          } = UU;
          FU.craftingManager.removeRecipes(uU.pY, tU), bU.h.ao("craftingRecipesEdited", {
            itemName: tU,
            recipesForItem: []
          })
        }))
      }
    }
    var YU = FU(8141),
      VU = FU(40937),
      DU = FU(402),
      Uu = FU.n(DU),
      uu = FU(6039),
      Fu = FU(41008),
      tu = FU(41584),
      au = FU(40931);
    class gu {
      constructor(UU, uU) {
        this.XW = UU, this.setUpQueuedEntity = uU
      }
      register(UU) {
        const uU = this.XW,
          FU = (0, NU.e)();
        UU.ub(dU.xf, (UU => {
          let {
            LU: FU,
            eU: aU,
            bU: gU,
            qU: pU
          } = UU;
          const nU = [aU, gU, pU];
          uU.Gy.setPosition(uU.pY, nU), (0, tU.sendColyMessage)(dU.fh, {
            zN: FU,
            JN: uu.c
          }), bU.h.ao("localPlayerTeleported", {
            pos: nU,
            isCorrection: !1
          })
        })), UU.ub(dU.Gd, (UU => {
          let {
            ot: uU,
            Wt: FU,
            Kt: tU,
            xt: aU
          } = UU;
          this.setUpQueuedEntity(uU);
          const gU = [FU, tU, aU];
          bU.h.ao(`otherPlayerTeleported|${uU}`, {
            pos: gU
          })
        })), UU.ub(dU._d, (UU => {
          let {
            zt: FU,
            Jt: aU,
            St: gU,
            Zt: pU,
            jt: nU,
            Qt: NU,
            rt: AU,
            Bt: oU,
            kt: WU,
            Rt: KU
          } = UU;
          const xU = [aU, gU, pU];
          uU.Gy.setPosition(uU.pY, xU);
          const LU = uU.Gy.mtU(uU.pY),
            eU = uU.Gy.I6(uU.pY);
          Uu().set(eU.l_, 0, 0, 0), Uu().set(eU.T_, 0, 0, 0), Uu().set(eU.Re, nU, NU, AU), eU.m_(), LU._flying = null !== KU, KU ? (LU.flyAccel.ft = KU.ft, LU.flyAccel.lt = KU.lt) : LU.flyAccel.reset(), oU && LU.movementType === YU.l.GLIDING && (LU.Mt = oU.Mt, Uu().copy(LU.Xt, oU.Xt)), (0, tU.sendColyMessage)(dU.fh, {
            zN: FU,
            JN: uu.c
          }), bU.h.ao("localPlayerTeleported", {
            pos: xU,
            isCorrection: !0
          })
        })), UU.ub(dU.lf, (UU => {
          let {
            vehicleEId: uU,
            overrides: FU
          } = UU;
          (0, NU.e)().applyRiddenVehicleSettingOverrides(uU, FU)
        })), UU.ub(dU.Qf, (UU => {
          let {
            TU: FU,
            HU: tU,
            mU: aU
          } = UU;
          const gU = uU.Gy.mtU(uU.pY).physicsState.type === YU.o.SLEEPING && FU === YU.o.DEFAULT;
          (0, NU.e)().updatePositionAndPhysics(uU.pY, {
            type: FU,
            tier: tU
          }, !0, aU), gU && (0, NU.e)().updateHeldVehicleStatus()
        })), UU.ub(dU.mb, (UU => {
          let {
            Ia: FU,
            ka: tU
          } = UU;
          uU.Gy.LaU(uU.pY).setPose(FU, tU)
        })), UU.ub(dU.Xe, (UU => {
          const {
            Ko: FU,
            maU: tU
          } = (0, VU.e)([UU[0], UU[1], UU[2]]);
          au.d.setLookDirection(uU, FU, tU), (0, Fu.t)(FU, tU);
          const aU = uU.Gy.LaU(uU.pY);
          aU && (aU.heading = FU)
        })), UU.ub(dU.Ze, (UU => {
          FU.client.cameraController.setCameraZoom(UU)
        })), UU.ub(dU.qf, (UU => {
          let {
            Ja: tU,
            Sa: aU
          } = UU;
          FU.shakePlayerCamera(uU.pY, tU, aU)
        })), UU.ub(dU.Qc, (UU => {
          uU.Gy.LaU(uU.pY).jumpMultiplier.setMultiplierType("jumpEffectAmount", UU)
        })), (0, tU.onGameResetOnce)((() => {
          uU.Gy.LaU(uU.pY).jumpMultiplier.setMultiplierType("jumpEffectAmount", 1)
        })), UU.ub(dU.I, (UU => {
          uU.Gy.I6(uU.pY).applyImpulse(UU)
        })), UU.ub(dU.pf, (UU => {
          const FU = uU.Gy.I6(uU.pY);
          Uu().set(FU.l_, 0, 0, 0), Uu().set(FU.T_, 0, 0, 0), Uu().copy(FU.Re, UU), FU.m_()
        })), (0, tU.onGameResetOnce)((() => {
          (0, tu.setFloatingYValue)(uU.Gy.getState(uU.pY, "physics"), uU.Gy.sUU(uU.pY), null)
        })), UU.ub(dU._b, (UU => {
          let {
            Hg: FU,
            mg: tU,
            Yg: aU
          } = UU;
          const gU = (0, JU.d)(FU);
          if (gU === uU.pY) {
            const UU = uU.Gy.sUU(uU.pY).position;
            aU ??= Math.floor(UU[1]) - 1, (0, tu.setFloatingYValue)(uU.Gy.getState(uU.pY, "physics"), uU.Gy.sUU(uU.pY), tU ? aU : null)
          }(0, zU.d)(uU).setFloating(gU, tU, aU);
          const pU = uU.Gy.getState(gU, "floating");
          pU && (pU.isFloating = tU, pU.Yg = tU ? aU : null)
        }))
      }
    }

    function pu(UU, uU, FU, tU, aU) {
      let gU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!UU.Gy.eaU(UU.pY)) return console.log("Got resync inven but don't have inven component"), void uU.acknowledge(tU);
      gU && console.error("Had to sync inven"), uU.fFU(tU, aU) && FU.ao("chestToggleFromServer", !1, !0), FU.ao("syncedInvenFromServer")
    }
    var nu = FU(42378),
      Nu = FU(10942),
      du = FU(42386),
      Au = FU(2436);
    var ou = FU(6016);

    function Wu(UU) {
      const uU = UU.fo;
      let FU = 0,
        aU = -1,
        pU = -1 / 0,
        nU = null,
        NU = !0;
      const AU = () => {
        if (++FU % 10 !== 0) return;
        const AU = (0, tU.getLastReceivedPacketId)();
        if (AU <= aU) return;
        const [oU, WU, KU] = UU.Gy.mC(UU.pY), xU = ! function(UU) {
          var uU;
          let FU = null === (uU = UU.Gy.DaU(UU.pY)) || void 0 === uU ? void 0 : uU.Qx;
          if (void 0 === FU) return !1;
          const tU = new Set;
          for (; void 0 !== FU && !tU.has(FU);) {
            var aU;
            tU.add(FU);
            const uU = UU.Gy.getState(FU, "smoothToServerPos"),
              gU = Array.isArray(uU) ? null : null === uU || void 0 === uU ? void 0 : uU.serverPosition;
            if (gU) {
              const uU = UU.Gy.mC(FU);
              if (Math.abs(uU[0] - gU[0]) > 10 || Math.abs(uU[1] - gU[1]) > 10 || Math.abs(uU[2] - gU[2]) > 10) return !0
            }
            FU = null === (aU = UU.Gy.DaU(FU)) || void 0 === aU ? void 0 : aU.Qx
          }
          return !1
        }(UU) && function(UU, uU, FU, tU) {
          const aU = gU.e.Eo;
          for (let gU = 0; gU < UU.length; gU++) {
            const pU = UU[gU];
            if (!(0, ou.h)(uU, FU, tU, pU[0] * aU, pU[1] * aU, pU[2] * aU)) return !1
          }
          return !0
        }(uU.ie.xo, oU, WU, KU), LU = null === nU || Math.abs(oU - nU[0]) > 8 || Math.abs(WU - nU[1]) > 8 || Math.abs(KU - nU[2]) > 8, eU = !NU || LU || performance.now() - pU >= 1e4;
        NU = xU, xU && eU && (aU = AU, pU = performance.now(), nU = [oU, WU, KU], (0, tU.sendColyMessage)(dU.Qg, {
          xd: AU
        }))
      };
      return UU.on("Bo", AU), () => {
        UU.off("Bo", AU)
      }
    }
    var Ku = FU(42395),
      xu = FU(1862),
      Lu = FU(4542),
      eu = FU(2255),
      bu = FU(4753),
      qu = FU(6415);
    class Cu {
      constructor(UU, uU, FU) {
        this.XW = UU, this.gameNameWithVariation = uU, this.connectionResume = FU, this.stopChunkReports = () => {}, this.replayResume = null
      }
      clearUiRequestsAndQTEs() {
        qu.b.reset(), (0, nu.c)()
      }
      startChunkReports() {
        const UU = function(UU) {
            let uU = null,
              FU = -1 / 0,
              aU = null;
            const gU = () => {
                aU = null;
                const gU = Math.ceil(UU.oR[0]),
                  pU = Math.ceil(UU.oR[1]);
                uU && uU[0] === gU && uU[1] === pU || (uU = [gU, pU], FU = performance.now(), (0, tU.sendColyMessage)(dU.Mg, {
                  Gd: gU,
                  Pd: pU
                }))
              },
              pU = () => {
                null === aU && (aU = setTimeout(gU, Math.max(0, FU + 250 - performance.now())))
              };
            return gU(), UU.on("addRemoveDistanceChanged", pU), () => {
              UU.off("addRemoveDistanceChanged", pU), null !== aU && (clearTimeout(aU), aU = null)
            }
          }(this.XW.fo),
          uU = Wu(this.XW);
        this.stopChunkReports = () => {
          UU(), uU()
        }
      }
      restartChunkStreaming() {
        (0, Fu.k)(this.XW, (0, NU.e)().recentChunkEdits.chunksEditedSince(this.connectionResume.getDroppedAt() - Ku.b)), this.startChunkReports()
      }
      register(UU) {
        const uU = this.XW,
          FU = (0, NU.e)();
        UU.ub(dU.ld, (UU => {
          qU.d.applyNewClientOptions(UU)
        })), UU.ub(dU.Pd, (UU => {
          Lu.b.onReceiveColyseusPing(UU)
        })), UU.ub(dU.$e, (UU => {
          let {
            key: uU,
            value: FU
          } = UU;
          (0, CU.setCookie)(this.gameNameWithVariation, uU, FU)
        })), UU.ub(dU.ef, (UU => {
          bU.h.ao("setDiscordReportKey", UU)
        })), (0, tU.onGameResetOnce)((() => {
          this.stopChunkReports()
        })), UU.ub(dU.zc, (aU => {
          const {
            UU: gU,
            uU: pU
          } = aU;
          if ((0, tU.setAdjustment)(pU), this.connectionResume.onInitialInfo(aU.FU, aU.tU), tU.offlineInputReplay.QG(aU.aU), this.connectionResume.isResuming()) {
            console.log("Resumed the connection as eId", gU);
            try {
              null === aU.gU && (0, NU.e)().client.inventoryPrediction.dropPending(), this.stopChunkReports(), yU(uU.fo), qU.d.apply({
                shopInfo: null,
                _shopVersion: Au.e
              });
              const FU = uU.Gy.qaU(uU.pY);
              FU.zg && (FU.chestClosed(), bU.h.ao("chestToggleFromServer", !1, !0)), this.clearUiRequestsAndQTEs(), bU.h.ao("initInfoReceived", UU)
            } finally {
              const UU = null === aU.gU ? null : {
                sync: null,
                endSeq: null
              };
              this.replayResume = UU, this.connectionResume.onResumeInitialInfo(aU.gU, (() => {
                UU.endSeq = (0, NU.e)().client.inventoryPrediction.lastActionSeq
              })), null === UU && this.restartChunkStreaming()
            }
          } else console.log("Local client is eId", gU), bU.h.ao("sessionReplayJoinTicket", aU.dU), eu.b.markAdmitted(), (0, Fu.m)(uU), bU.h.ao("loadingScreenState", "loadingPage:loadingWorld"), uU.FY = gU, uU.Gy.ZtU(uU.pY, uU.Gy.names.entityName) && uU.Gy.JV(uU.pY, uU.Gy.names.entityName), (0, NU.e)().setEntityName(uU.FY, (0, NU.e)().getRawEntityName(uU.pY)), uU.tb[uU.FY] = {}, uU.Gy.cV(uU.pY, uU.Gy.names.entityName), bU.h.ao("initInfoReceived", UU), this.startChunkReports(), FU.client.onServerConnectionFinalised()
        })), UU.ub(dU.Me, (() => {
          this.connectionResume.isResuming() ? this.connectionResume.onResumed((() => {
            const UU = this.replayResume;
            if (this.replayResume = null, !UU) return;
            this.restartChunkStreaming();
            const {
              inventoryPrediction: FU
            } = (0, NU.e)().client, {
              sync: aU
            } = UU, gU = new Set(tU.offlineInputReplay.takeDroppedActions());
            if (aU) {
              var pU;
              const tU = null !== (pU = UU.endSeq) && void 0 !== pU ? pU : FU.lastActionSeq;
              FU.forget((UU => UU > aU.yg && UU <= tU || gU.has(UU))), pu(uU, FU, bU.h, aU.yg, aU.load)
            } else FU.dropPending(), FU.askForSnapshot()
          })) : console.warn("ResumeComplete arrived without a resume")
        })), UU.ub(dU.sf, (UU => {
          let {
            cg: FU,
            jg: tU,
            yg: aU
          } = UU;
          const {
            inventoryPrediction: gU
          } = (0, NU.e)().client, pU = () => {
            uU.Gy.qaU(uU.pY).loadFromString(FU)
          };
          this.replayResume && (this.replayResume.sync = {
            yg: aU,
            load: pU
          }), pu(uU, gU, bU.h, aU, pU, tU)
        })), UU.ub(dU.de, (UU => {
          let {
            type: uU,
            location1: FU,
            location2: tU,
            location3: aU,
            score: gU
          } = UU;
          (0, bu.logProgressionEvent)({
            type: uU,
            location1: FU,
            location2: tU,
            location3: aU,
            score: gU
          })
        })), UU.ub(dU.Ie, (UU => {
          let {
            type: uU,
            resourceType: FU,
            amount: tU,
            category: aU,
            itemName: gU
          } = UU;
          (0, bu.logResourceEvent)({
            type: uU,
            resourceType: FU,
            amount: tU,
            category: aU,
            itemName: gU
          })
        })), UU.ub(dU.Zc, (UU => {
          let {
            leaveEventType: uU,
            category: FU,
            subCategory: tU,
            value: aU
          } = UU;
          (0, bu.updateLeaveValue)({
            leaveEventType: uU,
            category: FU,
            subCategory: tU,
            value: aU
          })
        })), UU.ub(dU.Mb, (UU => {
          let {
            cat1: uU,
            cat2: FU,
            cat3: tU,
            value: aU
          } = UU;
          (0, bu.logCustomAnalyticsEvent)({
            cat1: uU,
            cat2: FU,
            cat3: tU,
            value: aU
          })
        })), UU.ub(dU.Sc, (UU => {
          (0, NU.e)().client.leaveGameUnwanted({
            reason: (0, Nu.e)(UU),
            requiresRefresh: !1,
            canReconnect: !1,
            automaticallyReconnect: !1
          }), (0, xu.navigatePreserveSearch)("/")
        })), UU.ub(dU.Te, (UU => {
          bU.h.ao("serverUpdating", Date.now() + UU, !0)
        })), UU.ub(dU.jd, du.d), UU.ub(dU.ed, (UU => {
          console.error(`[logErrorToConsole]: ${UU}`)
        }))
      }
    }
    var vu = FU(42397),
      iu = FU(42403),
      su = FU(1299),
      Gu = FU(40131),
      Pu = FU(3875),
      hu = FU(5655);
    class Eu {
      constructor(UU, uU) {
        this.XW = UU, this.clientApi = uU
      }
      register(UU) {
        const uU = this.XW,
          FU = (0, NU.e)();
        UU.ub(dU.sb, (UU => {
          let {
            chatMsgId: uU,
            worldCodeLineId: FU,
            content: tU,
            chatterEId: aU,
            chatterObjectsToReplay: gU
          } = UU;
          bU.h.ao("chat", {
            serverChatMsgId: uU,
            worldCodeLineId: FU,
            content: tU,
            chatterEId: aU,
            chatterObjectsToReplay: gU
          }, !0)
        })), UU.ub(dU.qb, (UU => {
          let {
            chatMsgId: uU
          } = UU;
          bU.h.ao("chatRemoved", uU, !0)
        })), UU.ub(dU.Af, (UU => {
          bU.h.ao("TopRightHelper", UU, !0)
        })), UU.ub(dU.vf, (UU => {
          (0, vu.c)(UU)
        })), UU.ub(dU.Wc, (UU => {
          let {
            category: uU,
            timeframe: FU,
            data: tU
          } = UU;
          bU.h.ao("leaderboardResponse", {
            category: uU,
            timeframe: FU,
            data: tU
          })
        })), UU.ub(dU.rf, (() => {
          bU.h.ao("showShopTutorial", null, !0)
        })), UU.ub(dU.be, (UU => {
          bU.h.ao("progressBarUpdate", UU, !0)
        })), UU.ub(dU.Cc, (UU => {
          bU.h.ao("middleScreenBarInitiate", {
            duration: UU.Et,
            yt: UU.yt,
            horizBarRemOffset: UU.ct
          }, !0)
        })), UU.ub(dU.oe, (() => {
          bU.h.ao("middleScreenBarRemove", !0)
        })), UU.ub(dU.cf, (UU => {
          let {
            id: uU,
            position: FU,
            style: tU,
            Vg: aU,
            Up: gU
          } = UU;
          bU.h.ao("setDirectionArrow", {
            id: uU,
            position: FU,
            style: tU,
            text: (0, dU.q)(aU),
            Up: gU
          }, !0)
        })), UU.ub(dU.yb, (UU => {
          let {
            id: uU
          } = UU;
          bU.h.ao("clearDirectionArrow", {
            id: uU
          }, !0)
        })), UU.ub(dU.Ib, (UU => {
          (0, hu.onCosmeticPackGranted)(UU)
        })), UU.ub(dU.yd, (UU => {
          let {
            id: uU,
            Ot: FU
          } = UU;
          const {
            type: aU,
            params: gU
          } = (0, iu.f)(FU), pU = {
            ...gU
          };
          for (const tU of iu.e) tU in pU && pU[tU] && (pU[tU] = (0, dU.q)(pU[tU]));
          qu.b.queueQTE(uU, aU, pU).getResult().then((UU => {
            "boolean" === typeof UU && (0, tU.sendColyMessage)(dU.Oi, {
              qteId: uU,
              qteResponse: UU
            })
          }))
        })), UU.ub(dU.qe, (UU => {
          qu.b.cancelQTE(UU)
        })), (0, tU.onGameResetOnce)((() => {
          qu.b.reset()
        })), UU.ub(dU.Cd, (UU => {
          let {
            id: uU,
            clientParameters: FU
          } = UU;
          (0, nu.e)(uU, FU)
        })), UU.ub(dU.te, (UU => {
          (0, nu.g)(UU)
        })), UU.ub(dU.Hf, (UU => {
          let {
            text: uU,
            id: FU,
            destructive: aU
          } = UU;
          (0, nu.h)(FU, uU, aU, (UU => {
            (0, tU.sendColyMessage)(dU.jk, {
              rA: FU,
              IA: UU,
              kA: 5
            })
          }))
        })), UU.ub(dU.Kd, (UU => {
          let {
            info: uU
          } = UU;
          bU.h.ao("overShopInfo", uU, !0)
        })), UU.ub(dU.jc, (UU => {
          let {
            Pt: FU,
            ht: tU
          } = UU;
          this.clientApi.openShop(uU.pY, FU, tU)
        })), UU.ub(dU.fc, (UU => {
          let {
            ja: uU,
            Qa: FU,
            ra: tU
          } = UU;
          bU.h.ao("flyingMiddleMessage", {
            content: (0, dU.q)(uU),
            Qa: FU,
            ra: tU
          }, !0)
        })), UU.ub(dU.Wf, (UU => {
          const uU = UU === su.c ? null : {
            message: `Currently loaded as variation: ${UU}`,
            type: "Warning"
          };
          bU.h.ao("showPermanentBottomMessage", uU, !0)
        })), UU.ub(dU.mc, (UU => {
          let {
            messageType: uU,
            data: tU
          } = UU;
          (0, Gu.d)(uU) ? (0, Gu.b)(uU, tU) : ("freeCamPerms" === uU && FU.client.freeCameraController.setPerms(tU.key, tU.value), FU.client.triggerGameCallback("onReceivedMessageFromServer", uU, tU))
        })), UU.ub(dU.Db, Pu.m)
      }
    }
    class yu {
      constructor(UU, uU, FU, tU) {
        this.gameNameWithVariation = UU, this.XW = FU, this.connectionResume = tU, this.stateReplicationHandler = void 0, this.stateReplicationHandler = new iU.e(uU, this.XW)
      }
      setupStateReplicationHandlers() {
        this.stateReplicationHandler.setup(), (0, tU.onGameResetOnce)((() => {
          this.stateReplicationHandler.dispose()
        }))
      }
      cWU(UU) {
        this.stateReplicationHandler.dispose(), this.stateReplicationHandler = new iU.e(UU, this.XW), this.stateReplicationHandler.setup()
      }
      setupOnMessageListeners(UU, uU) {
        const FU = this.XW,
          tU = UU => {
            this.stateReplicationHandler.setUpIfQueued(UU)
          };
        new Cu(FU, this.gameNameWithVariation, this.connectionResume).register(UU), new cU(FU).register(UU), new wU(FU).register(UU), new QU(FU, tU).register(UU), new TU(FU, tU).register(UU), new Eu(FU, uU).register(UU), new gu(FU, tU).register(UU)
      }
    }
    window.addEventListener("beforeunload", (() => {}));
    var cu = FU(42409),
      zu = FU(42413),
      Ju = FU(763),
      Su = FU(2204);
    class Zu {
      constructor(UU, uU, FU, tU) {
        this.msgHandler = FU, this.listener = tU, this.session = void 0, this.attachedRoom = null, this.detachRoomListeners = null, this.suspended = !1, this.droppedAt = 0, this.session = new cu.e({
          reconnect: UU,
          isLive: () => tU.isLive(),
          onReconnected: UU => {
            this.resumeOnRoom(UU)
          },
          onGaveUp: (UU, uU) => {
            tU.onGaveUp(UU, uU)
          },
          freeze: uU,
          releaseSeat: uU => {
            UU(uU).then((UU => {
              UU.leave(!0)
            }), (UU => {
              console.warn("Couldn't release the held seat of a game left while reconnecting", UU)
            }))
          }
        })
      }
      onInitialInfo(UU, uU) {
        this.session.onInitialInfo(UU, uU)
      }
      isResuming() {
        return this.session.isResuming()
      }
      getDroppedAt() {
        return this.droppedAt
      }
      onResumeInitialInfo(UU, uU) {
        if (this.session.onResuming(), null === UU) {
          try {
            (0, NU.e)().client.itemDropPrediction.reset()
          } catch (FU) {
            console.error("Error dropping the item drop predictions on resuming", FU)
          }
          return tU.offlineInputReplay.discard(), void this.setSuspended(!1)
        }(0, NU.e)().client.itemDropPrediction.onResumeReplayOffered(), tU.offlineInputReplay.replayFrom(UU.nU, uU)
      }
      onResumed(UU) {
        this.setSuspended(!1), (0, tU.resendBeacons)();
        try {
          UU()
        } catch (uU) {
          console.error("Error completing the resume", uU)
        } finally {
          this.session.onResumed()
        }
      }
      attachRoom(UU) {
        const uU = (0, Ju.onVisitSessionGameServerConnected)((() => UU.connection.isOpen));
        UU.pG(uU);
        const FU = new zu.b((() => {
          this.session.canHoldSeat() && this.listener.isLive() && (console.warn("The game server went silent, reconnecting"), this.onConnectionDropped(UU, "silent"), UU.leave(!1))
        }));
        UU.onStateChange((() => {
          FU.heard()
        }));
        const tU = uU => {
          uU.persisted || UU.leave(!0)
        };
        window.addEventListener("pagehide", tU), UU.pG(((uU, FU) => {
          if (UU === this.attachedRoom && this.listener.isLive()) return (0, gU.g)(uU) && this.session.canHoldSeat() ? (console.warn(`Connection to the game server dropped with code ${uU}, reconnecting`), this.listener.onDropped(uU, FU), void this.onConnectionDropped(UU, String(uU))) : void this.listener.onRoomLeft(uU, FU)
        })), this.attachedRoom = UU, this.detachRoomListeners = () => {
          uU(), FU.dispose(), window.removeEventListener("pagehide", tU)
        }
      }
      dispose() {
        this.detachRoom(), this.session.leave(), this.setSuspended(!1)
      }
      setSuspended(UU) {
        UU !== this.suspended && (this.suspended = UU, (0, tU.setConnectionSuspended)(UU), (0, NU.e)().client.itemDropPrediction.setSuspended(UU))
      }
      detachRoom() {
        var UU;
        null === (UU = this.detachRoomListeners) || void 0 === UU || UU.call(this), this.detachRoomListeners = null, this.attachedRoom = null
      }
      onConnectionDropped(UU, uU) {
        (0, Su.reportClientError)("disconnect", "Left room", uU), this.isResuming() || (this.droppedAt = Date.now()), this.detachRoom(), tU.offlineInputReplay.onConnectionLost(), this.setSuspended(!0), this.session.onConnectionLost(UU.reconnectionToken)
      }
      resumeOnRoom(UU) {
        if (!this.listener.isLive()) return console.warn("Left the game while reconnecting, leaving the resumed room"), UU.leave(!0), void this.dispose();
        console.log("Reconnected to the game server, waiting for the game to resume"), (0, OU.m)(), tU.offlineInputReplay.onConnectionReplaced(), this.msgHandler.cWU(UU), this.listener.onReconnected(UU), this.attachRoom(UU)
      }
    }
    var ju = FU(2922),
      Qu = FU(2930),
      ru = FU(1646),
      Iu = FU(1576),
      ku = FU(6259),
      Bu = FU(5144),
      Mu = FU(1583),
      Xu = FU(41037),
      Ru = FU(42415),
      fu = FU(10951),
      lu = FU(42417),
      Ou = FU(1448),
      Tu = FU(8166),
      Hu = FU(39391),
      mu = FU(2129),
      wu = FU(4544),
      Yu = FU(1648),
      Vu = FU(1849);

    function Du(UU) {
      var uU, FU;
      if ("object" !== typeof UU || null === UU) return {
        errType: typeof UU
      };
      const tU = UU;
      return {
        errType: null !== (uU = null === (FU = UU.constructor) || void 0 === FU ? void 0 : FU.name) && void 0 !== uU ? uU : "",
        errName: "string" === typeof tU.name ? tU.name : "",
        eventType: "string" === typeof tU.type ? tU.type : "",
        errStack: "string" === typeof tU.stack ? tU.stack.split("\n").slice(1).join(" | ") : ""
      }
    }

    function UF(UU) {
      if ("undefined" !== typeof ProgressEvent && UU instanceof ProgressEvent) return !0;
      if (!(UU instanceof Error)) return !1;
      const uU = UU.code;
      return "ServerError" === UU.name && void 0 === uU || "AbortError" === UU.name || "seat reservation expired." === UU.message || "early_leave" === UU.message
    }(0, LU.m)((UU => {
      (0, Su.reportClientError)("wasm_net", UU)
    }));
    let uF = !0;

    function FF() {
      uF = !1
    }
    class tF {
      constructor(UU) {
        this.gameNameWithVariation = void 0, this.lobbyName = void 0, this.colyClient = void 0, this.userContext = void 0, this.joinedAt = null, this.joinAdHold = !1, this.checkSendPath = () => {}, this.XW = void 0, this.connectionResume = void 0, this.incomingMsgInitialisor = void 0, this.gameNameWithVariation = UU.gameNameWithVariation, this.lobbyName = UU.lobbyName, this.colyClient = UU.colyClient, this.userContext = UU.userContext
      }
      async connectToServer(UU, uU, FU) {
        qU.d.reset(), UU.tb = {
          [UU.pY]: {}
        }, UU.FY = void 0, (0, OU.m)(), (0, NU.e)().removeAllEntityNames(), (0, NU.e)().setEntityName(UU.pY, this.userContext.getPlayerName()), (0, ru.n)({
          lobbyName: this.lobbyName
        }), console.log("Waiting for clientConnection passed promise to resolve"), this.joinAdHold = (0, mu.e)(), console.log("joining server with game", this.gameNameWithVariation, "lobbyName", this.lobbyName);
        const pU = performance.now();
        FU.aborted || (0, Iu.x)("wasm_core_ready", pU);
        const nU = (0, lu.f)(this.userContext, (() => {
          const {
            roomName: tU,
            joinOptions: aU
          } = (0, vU.c)(this.userContext, this.gameNameWithVariation, this.lobbyName, uU, (UU => Bu.e.isUsingCustomGameTexturePack(UU)));
          return aU.joinAdHold = this.joinAdHold, aU.renderBackend = (0, wu.b)(UU.Io), (0, Yu.j)((() => (0, wu.b)(UU.Io))), (0, Ru.e)((() => this.colyClient.joinOrCreateUntil(FU, tU, aU)), FU)
        }));
        return bU.h.ao("loadingScreenState", "loadingPage:joiningLobby"), await nU.then((uU => {
          if (this.joinedAt = performance.now(), (0, Iu.x)("wasm_joined", this.joinedAt), this.XW = UU, this.joinAdHold) {
            const UU = (0, mu.n)((() => {
              uU.send(aU.d), (0, Iu.t)(), eu.b.markJoinAdEnded()
            }));
            uU.pG(UU), (0, tU.onGameResetOnce)(UU)
          }
          const FU = new eU(uU);
          this.connectionResume = new Zu((UU => this.colyClient.reconnect(UU)), (uU => {
            UU.pR(uU)
          }), FU, {
            isLive: () => (0, NU.e)().client.getMsgHandler() === FU,
            onDropped: (UU, uU) => {
              (0, Qu.i)(UU) || this.logUnrecognisedConnectionLoss(UU, void 0, {
                site: "drop",
                closeReason: null !== uU && void 0 !== uU ? uU : "",
                sinceJoined: this.sinceJoined()
              })
            },
            onRoomLeft: (UU, uU) => {
              this.onRoomLeft(UU, uU)
            },
            onReconnected: UU => {
              this.incomingMsgInitialisor.cWU(UU), this.checkSendPath = (0, Xu.g)(FU, UU, LU.o)
            },
            onGaveUp: (UU, uU) => {
              this.onResumeGaveUp(UU, uU)
            }
          }), this.connectionResume.attachRoom(uU), (0, tU.onGameResetOnce)((() => {
            this.connectionResume.dispose()
          }));
          const gU = FU.send,
            pU = FU.ub,
            nU = FU.bgU.send,
            dU = FU.bgU.ub,
            AU = FU.EWU;
          this.checkSendPath = (0, Xu.g)(FU, uU, LU.o);
          const oU = setInterval((() => {
            gU === FU.send && pU === FU.ub && nU === FU.bgU.send && dU === FU.bgU.ub && AU === FU.EWU || FF(), this.checkSendPath()
          }), 1e4);
          return (0, tU.onGameResetOnce)((() => {
            clearInterval(oU)
          })), {
            success: !0,
            successDetails: FU
          }
        })).catch((uU => {
          if (FU.aborted && uU === (0, Ou.g)(FU)) return {
            success: !1,
            failDetails: {
              reason: "Left the game while it loaded",
              requiresRefresh: !1,
              canReconnect: !1
            }
          };
          if (uU instanceof Tu.h) return console.warn("Seat request timed out", this.lobbyName, this.gameNameWithVariation), {
            success: !1,
            failDetails: {
              reason: uU.message,
              requiresRefresh: !1,
              canReconnect: !1,
              gameServerUnreachable: "timedOut",
              joinFailure: (0, Hu.d)(uU, uU.leg)
            }
          };
          UU.lL(`Failed to connect to bloxd room, check your internet connection. lobbyName: ${this.lobbyName}, gameNameWithVariation: ${this.gameNameWithVariation} code: ${uU.code}\n`, uU);
          const tU = uU.code;
          return tU === gU.d.serverUpdating.code ? (this.goToUpdateWaiting(), {
            success: !1,
            failDetails: {
              reason: gU.d.serverUpdating.text,
              requiresRefresh: !1,
              canReconnect: !0,
              goesToUpdateWaiting: !0
            }
          }) : {
            success: !1,
            failDetails: {
              ...this.onConnectionToServerLost(tU, uU.message, {
                site: "join",
                sinceJoinStart: (0, Qu.d)(performance.now() - pU),
                ...Du(uU)
              }, UF(uU)),
              rematch: (0, Ru.b)(uU),
              gameRefused: (0, fu.c)(uU),
              joinFailure: (0, Hu.d)(uU, this.colyClient.legReached())
            }
          }
        }))
      }
      setupServerListeners(UU, uU, FU) {
        bU.h.ao("loadingScreenState", "loadingPage:loadingPlayerInfo"), this.incomingMsgInitialisor = new yu(this.gameNameWithVariation, uU.bgU, UU, this.connectionResume), this.incomingMsgInitialisor.setupStateReplicationHandlers();
        const aU = uU.ZWU();
        this.incomingMsgInitialisor.setupOnMessageListeners(aU, FU), (0, tU.onConnectionToServerReady)(aU, uU), this.joinAdHold && eu.b.markAdmissionAwaited(), aU.finishRegistration()
      }
      dispose() {
        this.connectionResume.dispose()
      }
      onResumeGaveUp(UU, uU) {
        (0, Mu.OL)(new Error("Reconnect failed"), {
          ...(0, ju.s)(uU),
          game: this.gameNameWithVariation
        }), (0, Su.reportClientError)("disconnect", "Reconnect failed", uU.reason), (0, NU.e)().client.leaveGameUnwanted({
          reason: {
            translationKey: "general:lostConnection"
          },
          canReconnect: !UU,
          canPlayAgain: UU,
          requiresRefresh: !1,
          automaticallyReconnect: !1
        }), (0, xu.navigatePreserveSearch)("/")
      }
      sinceJoined() {
        return null === this.joinedAt ? "" : (0, Qu.d)(performance.now() - this.joinedAt)
      }
      onRoomLeft(UU, uU) {
        var FU;
        if (UU === gU.d.gameOrPluginKick.code) return;
        if (console.log(`Left room with code ${UU}`), UU === gU.d.serverUpdating.code) return (0, Su.reportClientError)("disconnect", "Left room", "serverUpdating"), (0, NU.e)().client.leaveGame(this.getUpdateWaitingUrl()), void this.goToUpdateWaiting();
        this.XW.lL(`Kicked from server with code ${UU}`, new Error);
        const tU = Object.keys(gU.d).find((uU => gU.d[uU].code === UU));
        (0, Su.reportClientError)("disconnect", "Left room", null !== tU && void 0 !== tU ? tU : String(UU)), Vu.e.leftGame(this.gameNameWithVariation, UU);
        const aU = this.onConnectionToServerLost(UU, void 0, {
          site: "leave",
          closeReason: null !== uU && void 0 !== uU ? uU : "",
          sinceJoined: this.sinceJoined()
        });
        (0, NU.e)().client.leaveGameUnwanted({
          reason: `You have disconnected from the server.\n${aU.reason}`,
          canReconnect: aU.canReconnect,
          requiresRefresh: aU.requiresRefresh,
          automaticallyReconnect: null !== (FU = aU.automaticallyReconnect) && void 0 !== FU && FU
        }), (0, xu.navigatePreserveSearch)("/")
      }
      getUpdateWaitingUrl() {
        return (0, ku.K)(this.gameNameWithVariation, this.lobbyName)
      }
      goToUpdateWaiting() {
        (0, xu.navigatePreserveSearch)(this.getUpdateWaitingUrl())
      }
      onConnectionToServerLost(UU, uU, FU) {
        var tU;
        let aU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null !== (tU = uU) && void 0 !== tU && tU.endsWith(gU.j) && (this.userContext.invalidateTrafficCode(), uU = uU.replace(gU.j, "")), UU === gU.d.outdatedVersion.code) return console.error("Outdated client with version ", pU.c, ", refreshing page"), (0, CU.reloadBloxd)(), {
          reason: "Outdated client",
          requiresRefresh: !0,
          canReconnect: !1
        };
        if (UU === gU.d.loadRecaptchaError.code) return console.error("Load recaptcha error, refreshing page"), (0, CU.reloadBloxd)(), {
          reason: "Failed to load recaptcha",
          requiresRefresh: !0,
          canReconnect: !1
        };
        for (const pU in gU.d) {
          const {
            code: FU,
            text: tU,
            canReconnect: aU
          } = gU.d[pU];
          if (FU === UU) {
            console.log("matched known error", UU, "leaving game");
            return {
              reason: "" !== tU ? tU : uU || `Code: ${UU}`,
              requiresRefresh: !1,
              canReconnect: aU,
              automaticallyReconnect: FU === gU.d.customGameUpdated.code || FU === gU.d.duplicateLobbyNameError.code
            }
          }
        }
        return console.log("Didn't match known error, leaving game"), (0, Qu.f)(UU) || aU ? console.warn("Connection lost", UU, uU) : this.logUnrecognisedConnectionLoss(UU, uU, FU), {
          reason: `Either your internet isn't working or this is a bug.\nCode: ${UU}`,
          requiresRefresh: !1,
          canReconnect: !1,
          gameServerUnreachable: aU ? "failed" : void 0
        }
      }
      logUnrecognisedConnectionLoss(UU, uU, FU) {
        (0, Mu.OL)(new Error("Unrecognised connection loss"), {
          code: String(UU),
          cause: null !== uU && void 0 !== uU ? uU : "",
          ...FU,
          game: this.gameNameWithVariation,
          ...(0, Qu.k)()
        })
      }
    }
  },
  42348: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => TF,
      h: () => DF
    });
    var tU, aU, gU, pU, nU, NU, dU, AU, oU, WU, KU, xU, LU, eU, bU, qU, CU, vU, iU, sU, GU, PU, hU, EU, yU, cU, zU, JU, SU, ZU, jU, QU, rU, IU, kU, BU, MU, XU, RU, fU, lU, OU, TU, HU, mU, wU, YU, VU, DU, Uu, uu, Fu, tu, au, gu, pu, nu, Nu, du, Au, ou, Wu, Ku, xu, Lu, eu, bu, qu, Cu, vu, iu, su, Gu, Pu, hu, Eu, yu, cu, zu, Ju, Su, Zu, ju, Qu, ru, Iu, ku, Bu, Mu, Xu, Ru, fu, lu, Ou, Tu, Hu, mu, wu, Yu, Vu = FU(25),
      Du = FU(40461),
      UF = FU(42353),
      uF = FU(42361),
      FF = FU(11179),
      tF = FU(717),
      aF = FU(708),
      gF = FU(39715);
    let pF = (tU = (0, FF.type)("number"), aU = (0, FF.type)("number"), gU = (0, FF.type)("number"), pU = (0, FF.type)("number"), nU = (0, FF.type)("number"), NU = (0, FF.type)("number"), dU = (0, FF.type)("string"), AU = class extends FF.Schema {
        constructor() {
          super(...arguments), (0, UF.d)(this, "id", oU, this), (0, UF.d)(this, "amount", WU, this), (0, UF.d)(this, "x", KU, this), (0, UF.d)(this, "y", xU, this), (0, UF.d)(this, "z", LU, this), (0, UF.d)(this, "size", eU, this), (0, UF.d)(this, "attributes", bU, this)
        }
      }, oU = (0, uF.b)(AU.prototype, "id", [tU], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), WU = (0, uF.b)(AU.prototype, "amount", [aU], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), KU = (0, uF.b)(AU.prototype, "x", [gU], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), xU = (0, uF.b)(AU.prototype, "y", [pU], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), LU = (0, uF.b)(AU.prototype, "z", [nU], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), eU = (0, uF.b)(AU.prototype, "size", [NU], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), bU = (0, uF.b)(AU.prototype, "attributes", [dU], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "{}"
        }
      }), AU),
      nF = (qU = (0, FF.type)("string"), CU = (0, FF.type)("string"), vU = class extends FF.Schema {
        constructor() {
          super(...arguments), (0, UF.d)(this, "itemName", iU, this), (0, UF.d)(this, "enchantmentTier", sU, this)
        }
      }, iU = (0, uF.b)(vU.prototype, "itemName", [qU], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), sU = (0, uF.b)(vU.prototype, "enchantmentTier", [CU], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), vU),
      NF = (GU = (0, FF.type)("string"), PU = (0, FF.type)("string"), hU = (0, FF.type)("number"), EU = (0, FF.type)("number"), yU = (0, FF.type)("number"), cU = (0, FF.type)("float32"), zU = (0, FF.type)("float32"), JU = (0, FF.type)("float32"), SU = (0, FF.type)("string"), ZU = (0, FF.type)(["number"]), jU = (0, FF.type)("boolean"), QU = class extends FF.Schema {
        constructor() {
          super(...arguments), (0, UF.d)(this, "type", rU, this), (0, UF.d)(this, "name", IU, this), (0, UF.d)(this, "x", kU, this), (0, UF.d)(this, "y", BU, this), (0, UF.d)(this, "z", MU, this), (0, UF.d)(this, "xRotation", XU, this), (0, UF.d)(this, "yRotation", RU, this), (0, UF.d)(this, "zRotation", fU, this), (0, UF.d)(this, "followingEId", lU, this), (0, UF.d)(this, "followingOffset", OU, this), (0, UF.d)(this, "shouldMatchFollowingEntityRotation", TU, this)
        }
      }, rU = (0, uF.b)(QU.prototype, "type", [GU], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), IU = (0, uF.b)(QU.prototype, "name", [PU], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), kU = (0, uF.b)(QU.prototype, "x", [hU], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), BU = (0, uF.b)(QU.prototype, "y", [EU], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), MU = (0, uF.b)(QU.prototype, "z", [yU], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), XU = (0, uF.b)(QU.prototype, "xRotation", [cU], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), RU = (0, uF.b)(QU.prototype, "yRotation", [zU], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), fU = (0, uF.b)(QU.prototype, "zRotation", [JU], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), lU = (0, uF.b)(QU.prototype, "followingEId", [SU], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), OU = (0, uF.b)(QU.prototype, "followingOffset", [ZU], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new FF.ArraySchema(0, 0, 0)
        }
      }), TU = (0, uF.b)(QU.prototype, "shouldMatchFollowingEntityRotation", [jU], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !0
        }
      }), QU),
      dF = (HU = (0, FF.type)("float32"), mU = (0, FF.type)("float32"), wU = (0, FF.type)("boolean"), YU = (0, FF.type)("boolean"), VU = (0, FF.type)("float32"), DU = (0, FF.type)("boolean"), Uu = (0, FF.type)("string"), uu = (0, FF.type)("string"), Fu = (0, FF.type)("string"), tu = (0, FF.type)("string"), au = (0, FF.type)(["number"]), gu = (0, FF.type)("number"), pu = (0, FF.type)({
        map: nF
      }), nu = class extends NF {
        constructor() {
          super(...arguments), (0, UF.d)(this, "scale", Nu, this), (0, UF.d)(this, "speed", du, this), (0, UF.d)(this, "jumping", Au, this), (0, UF.d)(this, "crouching", ou, this), (0, UF.d)(this, "cameraPitch", Wu, this), (0, UF.d)(this, "armSwinging", Ku, this), (0, UF.d)(this, "heldItemName", xu, this), (0, UF.d)(this, "heldItemEnchantmentTier", Lu, this), (0, UF.d)(this, "pose", eu, this), (0, UF.d)(this, "ridingVehicleEId", bu, this), (0, UF.d)(this, "meshOffset", qu, this), (0, UF.d)(this, "baseRenderHeading", Cu, this), (0, UF.d)(this, "armour", vu, this)
        }
      }, Nu = (0, uF.b)(nu.prototype, "scale", [HU], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), du = (0, uF.b)(nu.prototype, "speed", [mU], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Au = (0, uF.b)(nu.prototype, "jumping", [wU], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), ou = (0, uF.b)(nu.prototype, "crouching", [YU], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), Wu = (0, uF.b)(nu.prototype, "cameraPitch", [VU], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Ku = (0, uF.b)(nu.prototype, "armSwinging", [DU], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), xu = (0, uF.b)(nu.prototype, "heldItemName", [Uu], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), Lu = (0, uF.b)(nu.prototype, "heldItemEnchantmentTier", [uu], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), eu = (0, uF.b)(nu.prototype, "pose", [Fu], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "standing"
        }
      }), bu = (0, uF.b)(nu.prototype, "ridingVehicleEId", [tu], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), qu = (0, uF.b)(nu.prototype, "meshOffset", [au], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new FF.ArraySchema(0, 0, 0)
        }
      }), Cu = (0, uF.b)(nu.prototype, "baseRenderHeading", [gu], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), vu = (0, uF.b)(nu.prototype, "armour", [pu], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new FF.MapSchema
        }
      }), nu),
      AF = (iu = (0, FF.type)("string"), su = (0, FF.type)("string"), Gu = (0, FF.type)("string"), Pu = (0, FF.type)("uint8"), hu = class extends dF {
        constructor() {
          super(...arguments), (0, UF.d)(this, "variation", Eu, this), (0, UF.d)(this, "ownerDbId", yu, this), (0, UF.d)(this, "metaInfo", cu, this), (0, UF.d)(this, "aiState", zu, this)
        }
      }, Eu = (0, uF.b)(hu.prototype, "variation", [iu], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "default"
        }
      }), yu = (0, uF.b)(hu.prototype, "ownerDbId", [su], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), cu = (0, uF.b)(hu.prototype, "metaInfo", [Gu], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), zu = (0, uF.b)(hu.prototype, "aiState", [Pu], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), hu);
    Ju = (0, FF.type)("string"), Su = (0, FF.type)("string"), Zu = (0, FF.type)("string"), ju = (0, FF.type)("string"), Qu = class extends NF {
      constructor() {
        super(...arguments), (0, UF.d)(this, "meshKind", ru, this), (0, UF.d)(this, "meshOpts", Iu, this), (0, UF.d)(this, "pose", ku, this), (0, UF.d)(this, "leaderboardTop", Bu, this)
      }
    }, ru = (0, uF.b)(Qu.prototype, "meshKind", [Ju], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), Iu = (0, uF.b)(Qu.prototype, "meshOpts", [Su], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), ku = (0, uF.b)(Qu.prototype, "pose", [Zu], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), Bu = (0, uF.b)(Qu.prototype, "leaderboardTop", [ju], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    });

    function oF(UU) {
      return Object.keys(FF.Metadata.getFields(UU))
    }
    const WF = oF(AF);
    for (const Ut of tF.t)
      if (!WF.includes(Ut)) throw new Error(`Mob Schema is missing a networked property: "${Ut}"`);
    const KF = oF((Mu = (0, FF.type)("string"), Xu = (0, FF.type)("float32"), Ru = (0, FF.type)("float32"), fu = (0, FF.type)("float32"), lu = (0, FF.type)("float32"), Ou = class extends NF {
      constructor() {
        super(...arguments), (0, UF.d)(this, "soundName", Tu, this), (0, UF.d)(this, "volume", Hu, this), (0, UF.d)(this, "refDistance", mu, this), (0, UF.d)(this, "maxHearDist", wu, this), (0, UF.d)(this, "rate", Yu, this)
      }
    }, Tu = (0, uF.b)(Ou.prototype, "soundName", [Mu], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return ""
      }
    }), Hu = (0, uF.b)(Ou.prototype, "volume", [Xu], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), mu = (0, uF.b)(Ou.prototype, "refDistance", [Ru], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return gF.g
      }
    }), wu = (0, uF.b)(Ou.prototype, "maxHearDist", [fu], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return gF.c
      }
    }), Yu = (0, uF.b)(Ou.prototype, "rate", [lu], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), Ou));
    for (const Ut of aF.j)
      if (!KF.includes(Ut)) throw new Error(`AudioEntity Schema is missing a replicated property: "${Ut}"`);
    var xF = FU(41756),
      LF = FU(1487),
      eF = FU(721),
      bF = FU(41553),
      qF = FU(3436),
      CF = FU(384),
      vF = FU(40512),
      iF = FU(41442),
      sF = FU(3516),
      GF = FU(40488),
      PF = FU(41780),
      hF = FU(40920),
      EF = FU(402),
      yF = FU.n(EF),
      cF = FU(41267),
      zF = FU(40379),
      JF = FU(41419),
      SF = FU(41460);
    class ZF {
      constructor(UU, uU) {
        this.bloxd = UU, this.eId = uU, this.XW = void 0, this.colyseusEntity = void 0, this.canSeeSub = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.overlayColourSub = void 0, this.opacitySub = void 0, this.zIndexSub = void 0, this.multilineTextBoxSub = void 0, this.previousHidingMeshManagerState = void 0, this.meshKind = void 0, this.meshOpts = void 0, this.leaderboardTop = void 0, this.meshRebuildQueued = !1, this.Rx = !1, this.XW = UU.XW
      }
      initClient(UU) {
        var uU, FU, tU;
        this.colyseusEntity = UU, this.meshKind = UU.meshKind, this.meshOpts = UU.meshOpts, this.leaderboardTop = UU.leaderboardTop, this.XW.Gy.add([UU.x, UU.y, UU.z], 1, 1, null, null, !1, !1, this.eId), this.XW.Gy.cV(this.eId, "smoothToServerPos");
        const aU = "Person" === this.meshKind;
        this.XW.Gy.cV(this.eId, "meshRotation", {
          isServerControlled: !0,
          ...aU ? {
            defaultRotationsPerSecond: .5
          } : {},
          childrenNodeParams: aU ? [{
            nodeName: "HeadMesh",
            softTolerance: PF.g,
            hardTolerance: null
          }] : []
        }), this.updateHidingMeshMgr(), this.canSeeSub = Vu.h.subscribe(`otherEntitySettings|${this.eId}|canSee`, (UU => {
          this.updateHidingMeshMgr()
        }));
        const gU = () => {
          const UU = this.XW.Gy.daU(this.eId);
          if (!UU) return;
          const uU = (0, hF.f)(this.eId);
          if ("number" === typeof UU.rY) {
            var FU, tU, aU, gU;
            const pU = null === (FU = (0, sF.i)("head", null === (aU = this.getSpec()) || void 0 === aU || null === (gU = aU.opts.textures) || void 0 === gU ? void 0 : gU.head)) || void 0 === FU || null === (tU = FU.personModel) || void 0 === tU ? void 0 : tU.fullBody;
            return this.XW.Io.ZY.setPickable(UU.rY, uU && !pU), void(0, zF.updatePersonAttachmentPickability)(this.XW, this.eId, uU)
          }
          const pU = UU.mesh;
          if (pU)
            for (const nU of [pU, ...pU.getChildMeshes(!1)]) "oe" in nU && !nU.name.startsWith("Cape|") && (nU.oe = uU)
        };
        this.canAttackSub = Vu.h.subscribe(`otherEntitySettings|${this.eId}|canAttack`, gU), this.interactableSub = Vu.h.subscribe(`otherEntitySettings|${this.eId}|interactable`, gU), this.overlayColourSub = Vu.h.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|overlayColour`, (UU => {
          this.updateOverlayColour(UU)
        })), this.opacitySub = Vu.h.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|opacity`, (UU => {
          this.updateOpacity(UU)
        })), this.zIndexSub = Vu.h.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|zIndex`, (UU => {
          this.updateZIndex(UU)
        }));
        const pU = this.XW.tb[this.XW.pY][this.eId];
        this.updateOverlayColour(null !== (uU = null === pU || void 0 === pU ? void 0 : pU.overlayColour) && void 0 !== uU ? uU : null), this.updateOpacity(null !== (FU = null === pU || void 0 === pU ? void 0 : pU.opacity) && void 0 !== FU ? FU : 1), this.updateZIndex(null !== (tU = null === pU || void 0 === pU ? void 0 : pU.zIndex) && void 0 !== tU ? tU : 0), this.multilineTextBoxSub = (0, GF.u)(this.XW, this.eId)
      }
      onChangeClient(UU, uU) {
        if ("xRotation" === UU || "yRotation" === UU || "zRotation" === UU)(0, GF.v)(this.XW, this.eId, UU, uU);
        else if ("pose" === UU) {
          const UU = this.XW.Gy.LaU(this.eId);
          UU && (UU.pose = uU || "standing")
        } else "meshKind" === UU || "meshOpts" === UU ? (this[UU] = uU, this.queueMeshRebuild()) : "name" === UU && "" !== uU ? this.updateHidingMeshMgr() : "leaderboardTop" === UU && (this.leaderboardTop = uU, Vu.h.ao(`leaderboardTop|${this.eId}`, uU))
      }
      disposeClient() {
        this.Rx = !0, this.XW.Gy.deleteEntity(this.eId), Vu.h.unsubscribe(this.canSeeSub), Vu.h.unsubscribe(this.canAttackSub), Vu.h.unsubscribe(this.interactableSub), Vu.h.unsubscribe(this.overlayColourSub), Vu.h.unsubscribe(this.opacitySub), Vu.h.unsubscribe(this.zIndexSub), Vu.h.unsubscribe(this.multilineTextBoxSub)
      }
      getCurrentHidingMeshMgrState() {
        var UU, uU;
        return {
          canSee: null !== (UU = null === (uU = this.XW.tb[this.XW.pY][this.eId]) || void 0 === uU ? void 0 : uU.canSee) && void 0 !== UU && UU,
          name: this.colyseusEntity.name,
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        }
      }
      updateHidingMeshMgr() {
        var UU, uU, FU;
        const {
          XW: tU
        } = this, {
          Gy: aU
        } = tU, gU = this.getCurrentHidingMeshMgrState();
        if ((0, CF.oe)(this.previousHidingMeshManagerState, gU)) return;
        if (this.previousHidingMeshManagerState = gU, aU.JV(this.eId, "hidingMeshManager"), null === (UU = tU.tb[tU.pY][this.eId]) || void 0 === UU || !UU.canSee) return;
        const pU = this.getSpec();
        if (!pU) return;
        const {
          type: nU,
          opts: NU
        } = pU;
        "Person" === nU && (NU.textures = (0, sF.p)(NU.textures)), NU.eId = this.eId, aU.cV(this.eId, "hidingMeshManager", {
          addMeshComponent: () => {
            var UU, uU, FU;
            "Leaderboard" === nU && (NU.leaderboardTop = this.leaderboardTop);
            const gU = this.bloxd.client.meshCreator.getEntityMesh(nU, NU, (UU => {
              var uU, FU;
              if ("number" === typeof UU) {
                var aU, gU, pU;
                const uU = tU.Io.ZY;
                uU.setEntityId(UU, this.eId);
                const FU = "Person" === nU && (null === (aU = (0, sF.i)("head", null === (pU = NU.textures) || void 0 === pU ? void 0 : pU.head)) || void 0 === aU || null === (gU = aU.personModel) || void 0 === gU ? void 0 : gU.fullBody);
                return void uU.setPickable(UU, (0, hF.f)(this.eId) && !FU)
              }
              const dU = UU;
              for (const nU of [dU, ...dU.getChildMeshes(!1)]) void 0 === nU.oe || nU.name.startsWith("Cape|") || (nU.oe = (0, hF.f)(this.eId), nU.metadata ??= new tU.Io.Ke, nU.metadata.eId = this.eId);
              this.updateOpacity(null !== (uU = null === (FU = tU.tb[tU.pY][this.eId]) || void 0 === FU ? void 0 : FU.opacity) && void 0 !== uU ? uU : 1)
            }));
            if (!gU) return;
            const {
              rY: pU,
              mesh: dU,
              meshOffset: AU,
              nameYOffset: oU,
              modelLoaded: WU
            } = gU;
            null === WU || void 0 === WU || WU.then((() => {
              var UU;
              (null === (UU = aU.daU(this.eId)) || void 0 === UU ? void 0 : UU.mesh) === dU && (this.previousHidingMeshManagerState = null, this.updateHidingMeshMgr())
            }));
            const KU = null === pU ? null : tU.Io.ZY.rgU(pU, 0);
            if (aU.cV(this.eId, aU.names.mesh, {
                rY: pU,
                sgU: KU,
                mesh: dU,
                tAU: !1,
                aAU: "Leaderboard" !== nU,
                offset: AU.slice(),
                FAU: "ParticleEmitter" === nU && NU.followTargetMeshOffset ? UU => {
                  var uU;
                  yF().copy(UU, AU);
                  const FU = null === (uU = aU.DaU(this.eId)) || void 0 === uU ? void 0 : uU.Qx,
                    tU = void 0 === FU ? null : aU.LaU(FU);
                  if (tU) {
                    var gU, pU;
                    const uU = this.bloxd.getEntityHeading(null !== (gU = tU.ridingVehicleEId) && void 0 !== gU ? gU : FU, !0),
                      aU = Math.sin(uU),
                      nU = Math.cos(uU);
                    UU[0] += tU.meshOffset[0] * nU + tU.meshOffset[2] * aU, UU[1] += tU.meshOffset[1], UU[2] += tU.meshOffset[2] * nU - tU.meshOffset[0] * aU;
                    const NU = null !== (pU = tU.ridingVehicleEId) && void 0 !== pU ? pU : null;
                    null !== NU && (0, SF.d)(this.XW, NU, UU)
                  }
                } : null
              }), "Person" === nU) {
              var xU, LU, eU, bU;
              aU.cV(this.eId, aU.names.meshAttachments, {
                personFullBody: null !== (xU = null === (LU = (0, sF.i)("head", null === (bU = NU.textures) || void 0 === bU ? void 0 : bU.head)) || void 0 === LU || null === (eU = LU.personModel) || void 0 === eU ? void 0 : eU.fullBody) && void 0 !== xU && xU
              });
              for (const UU of LF.r) {
                var qU, CU, vU;
                const uU = null === (qU = NU.textures) || void 0 === qU ? void 0 : qU[UU];
                uU && null !== (CU = (0, sF.i)(UU, uU)) && void 0 !== CU && null !== (vU = CU.attachments) && void 0 !== vU && vU.length && iF.e.Player.meshApi.updatePlayerCosmetic(this.eId, pU, UU, uU)
              }
              aU.cV(this.eId, aU.names.moveState), aU.cV(this.eId, "updateWalkingState", {
                rY: pU,
                sgU: KU,
                walkingLegSwingDuration: PF.n
              }), aU.cV(this.eId, "humanoidMesh", {
                rY: pU,
                sgU: KU,
                heldItemPositionParams: {},
                maxWalkingAngleOverride: null
              }), aU.cV(this.eId, "animator", {
                rY: pU,
                sgU: KU,
                modelLifeformType: "Player"
              }), JF.g.hasAnimation("Person") && aU.cV(this.eId, "rigAnimation", {
                target: "Person",
                rY: pU
              }), aU.LaU(this.eId).pose = this.colyseusEntity.pose || "standing"
            } else if ("BloxdBlock" === nU && null !== pU) {
              aU.cV(this.eId, "animator", {
                rY: pU,
                sgU: KU,
                modelLifeformType: null
              });
              const UU = (0, bF.r)(NU.blockName);
              null !== UU && aU.cV(this.eId, "rigAnimation", {
                target: UU,
                rY: pU
              })
            }
            aU.hAU(this.eId, "entityName", {
              name: this.colyseusEntity.name,
              nameYOffset: oU
            }), this.bloxd.setEntityName(this.eId, this.colyseusEntity.name), !0 === NU.autoRotate && (aU.JV(this.eId, "meshRotation"), aU.cV(this.eId, "autoRotate"));
            const {
              lineToEId: iU
            } = NU;
            (0, eF.Q)(iU) || aU.cV(this.eId, "lineToEntity", {
              lineToEId: iU
            });
            const sU = tU.tb[tU.pY][this.eId];
            this.updateOverlayColour(null !== (UU = null === sU || void 0 === sU ? void 0 : sU.overlayColour) && void 0 !== UU ? UU : null), this.updateOpacity(null !== (uU = null === sU || void 0 === sU ? void 0 : sU.opacity) && void 0 !== uU ? uU : 1), this.updateZIndex(null !== (FU = null === sU || void 0 === sU ? void 0 : sU.zIndex) && void 0 !== FU ? FU : 0)
          },
          removeMeshComponent: () => {
            "Person" !== nU && "BloxdBlock" !== nU || aU.JV(this.eId, "rigAnimation"), aU.JV(this.eId, aU.names.mesh), aU.ZtU(this.eId, aU.names.meshAttachments) && aU.JV(this.eId, aU.names.meshAttachments), aU.JV(this.eId, "entityName"), aU.JV(this.eId, "autoRotate"), aU.JV(this.eId, "lineToEntity"), "Person" === nU ? (aU.JV(this.eId, aU.names.moveState), aU.JV(this.eId, "updateWalkingState"), aU.JV(this.eId, "humanoidMesh"), aU.JV(this.eId, "animator")) : "BloxdBlock" === nU && aU.JV(this.eId, "animator")
          },
          hideDist: null !== (uU = NU.hideDist) && void 0 !== uU ? uU : 80,
          movingHideDist: null !== (FU = NU.hideDist) && void 0 !== FU ? FU : 120,
          displayOutsideLoadedChunk: NU.hideDist > 100,
          immediatelyUpdate: !0,
          GA: "BloxdBlock" === nU ? NU.blockName : nU
        })
      }
      queueMeshRebuild() {
        this.meshRebuildQueued || (this.meshRebuildQueued = !0, queueMicrotask((() => {
          this.meshRebuildQueued = !1, this.Rx || this.updateHidingMeshMgr()
        })))
      }
      getSpec() {
        return (0, qF.j)({
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        })
      }
      updateOverlayColour(UU) {
        var uU, FU;
        if ("Person" !== this.meshKind) return;
        let tU = new vF.d(0, 0, 0, 0);
        if (null !== UU) {
          const uU = (0, CF.T)(UU);
          tU = new vF.d(uU[0] / 255, uU[1] / 255, uU[2] / 255, .5)
        }
        const aU = null !== (uU = null === (FU = this.XW.Gy.daU(this.eId)) || void 0 === FU ? void 0 : FU.rY) && void 0 !== uU ? uU : null;
        null !== aU && iF.e.Player.meshApi.updateMeshOverlayColour(aU, tU)
      }
      updateZIndex(UU) {
        var uU;
        if ("Person" !== this.meshKind) return;
        const FU = null === (uU = this.XW.Gy.daU(this.eId)) || void 0 === uU ? void 0 : uU.rY;
        "number" === typeof FU && this.XW.Io.ZY.setRenderingGroupId(FU, UU)
      }
      updateOpacity(UU) {
        const uU = this.XW.Gy.daU(this.eId);
        uU && ("number" !== typeof uU.rY ? uU.mesh && "ParticleEmitter" !== this.meshKind && (0, cF.h)(uU.mesh, UU) : iF.e.Player.meshApi.updateMeshOpacity(uU.rY, UU))
      }
    }
    var jF = FU(42350);
    class QF {
      constructor(UU, uU) {
        this.eId = uU, this.XW = void 0, this.schema = void 0, this.XW = UU.XW
      }
      initClient(UU) {
        this.schema = UU, this.XW.Gy.add([UU.x, UU.y, UU.z], .1, .1, null, null, !1, !1, this.eId), this.XW.Gy.cV(this.eId, "smoothToServerPos"), jF.b.add(this.eId, this.copyOpts())
      }
      onChangeClient(UU) {
        aF.j.includes(UU) && jF.b.update(this.eId, this.copyOpts())
      }
      disposeClient() {
        jF.b.remove(this.eId), this.XW.Gy.deleteEntity(this.eId)
      }
      copyOpts() {
        const {
          soundName: UU,
          volume: uU,
          refDistance: FU,
          maxHearDist: tU,
          rate: aU
        } = this.schema;
        return {
          soundName: UU,
          volume: uU,
          refDistance: FU,
          maxHearDist: tU,
          rate: aU
        }
      }
    }
    var rF = FU(2823),
      IF = FU(39668),
      kF = FU(8141),
      BF = FU(41111),
      MF = FU(2841),
      XF = FU(41491),
      RF = FU(11139),
      fF = FU(41786),
      lF = FU(41068),
      OF = FU(2204);
    class TF {
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
          tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now();
        this.bgU = UU, this.XW = uU, this.setupBudgetMs = FU, this.now = tU, this.createStateCallbacks = void 0, this.roomStateCallbacks = void 0, this.allItems = {}, this.detachers = new Map, this.deferredSetups = new Map, this.queuedSetups = new Map, this.promotedSetups = new Set, this.setupBudgetLeftMs = void 0, this.lastRefillMs = void 0, this.roomState = void 0, this.Rx = !1, this.onFrame = () => {
          this.setUpQueuedEntities(!0)
        }, this.rC = () => {
          this.setUpQueuedEntities(this.now() - this.lastRefillMs > 100)
        }, this.setUpPromoted = () => {
          for (const UU of this.promotedSetups) {
            this.promotedSetups.delete(UU);
            const uU = this.queuedSetups.get(UU);
            uU && (this.queuedSetups.delete(UU), this.timedSetup(uU, UU))
          }
        }, this.createStateCallbacks = (0, RF.getStateCallbacks)(UU), this.roomStateCallbacks = this.createStateCallbacks(UU.state), this.roomState = UU.state, this.setupBudgetLeftMs = FU, this.lastRefillMs = tU()
      }
      setup() {
        this.setupEntityHandlers(), this.setupItemHandlers(), this.bgU.onStateChange(this.setUpPromoted), this.XW.on("beforeInputs", this.onFrame), this.XW.on("Bo", this.rC)
      }
      setUpQueuedEntities(UU) {
        var uU;
        if ((null === (uU = (0, MF.e)().client.getMsgHandler()) || void 0 === uU ? void 0 : uU.bgU) !== this.bgU) return this.XW.off("beforeInputs", this.onFrame), this.XW.off("Bo", this.rC), this.queuedSetups.clear(), void this.promotedSetups.clear();
        if (UU && (this.setupBudgetLeftMs = this.setupBudgetMs, this.lastRefillMs = this.now()), this.setUpPromoted(), 0 !== this.queuedSetups.size)
          for (yF().copy(HF, this.XW.Gy.mC(this.XW.pY)); this.setupBudgetLeftMs > 0;) {
            const UU = this.nearestQueued(HF);
            if (null === UU) return;
            this.setUpIfQueued(UU), this.setUpPromoted()
          }
      }
      nearestQueued(UU) {
        let uU = null,
          FU = 1 / 0;
        return this.queuedSetups.forEach(((tU, aU) => {
          const gU = function(UU, uU) {
            return (uU.x - UU[0]) ** 2 + (uU.y - UU[1]) ** 2 + (uU.z - UU[2]) ** 2
          }(UU, tU);
          (null === uU || gU < FU) && (uU = aU, FU = gU)
        })), uU
      }
      setUpOrQueue(UU, uU) {
        0 === this.queuedSetups.size && this.setupBudgetLeftMs > 0 || this.mustSetUpNow(UU, uU) ? this.timedSetup(UU, uU) : this.queuedSetups.set(uU, UU)
      }
      mustSetUpNow(UU, uU) {
        const FU = this.XW.FY;
        if (uU === FU) return !0;
        const tU = this.roomState.entities.get(FU);
        return !(!tU || tU.ridingVehicleEId !== uU && tU.followingEId !== uU) || (mF(UU.type) === xF.c || (0, MF.e)().getFollowingEntities(uU).length > 0)
      }
      setUpIfQueued(UU) {
        const uU = this.queuedSetups.get(UU);
        uU && (this.queuedSetups.delete(UU), this.timedSetup(uU, UU))
      }
      promoteIfQueued(UU) {
        null !== UU && this.queuedSetups.has(UU) && this.promotedSetups.add(UU)
      }
      timedSetup(UU, uU) {
        const FU = this.now();
        this.setupEntity(UU, uU), this.setupBudgetLeftMs -= this.now() - FU
      }
      setupEntityHandlers() {
        this.roomStateCallbacks.entities.vy(((UU, uU) => {
          this.XW.FY ? this.setUpOrQueue(UU, uU) : this.deferEntitySetupUntilInitInfo(UU, uU)
        })), this.roomStateCallbacks.entities.qT(((UU, uU) => {
          const FU = this.deferredSetups.get(uU);
          FU && (Vu.h.unsubscribe(FU), this.deferredSetups.delete(uU)), this.queuedSetups.delete(uU), this.detach(uU), (0, MF.e)().client.disposeEntity(uU)
        }))
      }
      deferEntitySetupUntilInitInfo(UU, uU) {
        const FU = Vu.h.Mq("initInfoReceived", (() => {
          this.deferredSetups.delete(uU), this.setUpOrQueue(UU, uU)
        }));
        this.deferredSetups.set(uU, FU), (0, rF.onGameResetOnce)((() => {
          this.deferredSetups.get(uU) === FU && (Vu.h.unsubscribe(FU), this.deferredSetups.delete(uU)), (0, MF.e)().updatePositionAndPhysics(this.XW.pY, {
            type: kF.o.DEFAULT,
            tier: null
          }, !0), (0, MF.e)().takeHeldPlayerBodySize(this.XW.pY);
          const UU = this.XW.Gy.mtU(this.XW.pY);
          UU && (UU.movementType = kF.l.NORMAL)
        }))
      }
      setupEntity(UU, uU) {
        const FU = uU === this.XW.FY;
        if (FU)(0, MF.e)().client.iUU(this.XW.pY, null, null);
        else {
          const {
            type: FU
          } = UU, tU = mF(FU);
          if (void 0 === tU) return void
          function(UU, uU) {
            const FU = String(UU);
            if (wF.has(FU)) return;
            wF.add(FU);
            const tU = FU.length > 80 ? `${FU.slice(0,80)}...` : FU,
              aU = `No client handler for entity type ${JSON.stringify(tU)}, so entity ${uU} is not set up`;
            console.warn(aU), (0, OF.reportClientError)("uncaught", aU, "unknown_entity_type")
          }(FU, uU);
          (0, MF.e)().client.iUU(uU, UU, new tU((0, MF.e)(), uU, FU))
        }
        const tU = this.createStateCallbacks(UU);
        if (FU) return this.setupMapSchemaCallbacks(uU, UU, tU, "armour"), this.setupScalarField(uU, UU, tU, "scale"), this.setupScalarField(uU, UU, tU, "ridingVehicleEId"), this.setupScalarField(uU, UU, tU, "followingEId"), this.setupScalarField(uU, UU, tU, "followingOffset"), void this.setupScalarField(uU, UU, tU, "shouldMatchFollowingEntityRotation");
        for (const aU of oF(UU.constructor)) UU[aU] instanceof FF.MapSchema ? this.setupMapSchemaCallbacks(uU, UU, tU, aU) : this.setupScalarField(uU, UU, tU, aU)
      }
      setupMapSchemaCallbacks(UU, uU, FU, tU) {
        const aU = FU[tU],
          gU = new Map;
        aU.vy(((FU, aU) => {
          if (this.onEntityFieldChange(UU, uU, tU, {
              key: aU,
              value: FU
            }), !(FU instanceof FF.Schema)) return;
          const pU = this.createStateCallbacks(FU),
            nU = [];
          for (const gU of oF(FU.constructor)) nU.push(this.listenForFutureChanges(pU, gU, (() => {
            this.onEntityFieldChange(UU, uU, tU, {
              key: aU,
              value: FU
            })
          })));
          gU.set(aU, (() => {
            for (const UU of nU) UU()
          }))
        })), aU.qT(((FU, aU) => {
          var pU;
          null === (pU = gU.get(aU)) || void 0 === pU || pU(), gU.delete(aU), this.onEntityFieldChange(UU, uU, tU, {
            key: aU,
            value: null
          })
        })), this.addDetacher(UU, (() => {
          for (const UU of gU.values()) UU();
          gU.clear()
        }))
      }
      setupScalarField(UU, uU, FU, tU) {
        this.onEntityFieldChange(UU, uU, tU, uU[tU]);
        const aU = this.listenForFutureChanges(FU, tU, (FU => {
          this.onEntityFieldChange(UU, uU, tU, FU)
        }));
        this.addDetacher(UU, aU)
      }
      addDetacher(UU, uU) {
        let FU = this.detachers.get(UU);
        FU || (FU = [], this.detachers.set(UU, FU)), FU.push(uU)
      }
      detach(UU) {
        for (const FU of null !== (uU = this.detachers.get(UU)) && void 0 !== uU ? uU : []) {
          var uU;
          FU()
        }
        this.detachers.delete(UU)
      }
      listenForFutureChanges(UU, uU, FU) {
        return UU.listen(uU, FU, !1)
      }
      onEntityFieldChange(UU, uU, FU, tU) {
        switch (FU) {
          case "ridingVehicleEId": {
            this.promoteIfQueued(tU);
            const uU = this.XW.Gy.LaU((0, IF.d)(UU));
            uU && (uU.ridingVehicleEId = tU);
            break
          }
          case "armour":
            this.handleArmourChange(UU, tU);
            break;
          case "followingEId":
            this.promoteIfQueued(tU), this.handleFollowingEIdChange(UU, uU, tU);
            break;
          case "xRotation":
          case "yRotation":
          case "zRotation":
            this.handleRotationChange(UU, FU, tU);
            break;
          case "scale":
            this.handleScaleChange(UU, tU);
            break;
          case "baseRenderHeading":
            this.handleBaseRenderHeadingChange(UU, tU);
            break;
          case "followingOffset":
            this.handleFollowingOffsetChange(UU, tU);
            break;
          case "shouldMatchFollowingEntityRotation":
            this.handleShouldMatchFollowingEntityRotationChange(UU, tU);
            break;
          case "x":
          case "y":
          case "z":
            return void this.handlePositionChange(UU, FU, tU)
        }(0, MF.e)().client.updateEntityField(UU, FU, tU)
      }
      handleArmourChange(UU, uU) {
        var FU, tU;
        const {
          key: aU,
          value: gU
        } = uU;
        (0, iF.B)(UU, aU, null !== (FU = null === gU || void 0 === gU ? void 0 : gU.itemName) && void 0 !== FU ? FU : null, null !== (tU = null === gU || void 0 === gU ? void 0 : gU.enchantmentTier) && void 0 !== tU ? tU : null)
      }
      handleFollowingEIdChange(UU, uU, FU) {
        const tU = (0, IF.d)(UU),
          aU = tU === this.XW.pY;
        if (this.XW.Gy.JV(tU, this.XW.Gy.names.Wy), FU) this.XW.Gy.JV(tU, "smoothToServerPos"), this.XW.Gy.cV(tU, this.XW.Gy.names.Wy, {
          Qx: (0, IF.d)(FU),
          offset: Array.from(uU.followingOffset),
          UgU: uU.shouldMatchFollowingEntityRotation,
          agU: !0,
          ggU: (UU, tU) => {
            if (yF().copy(UU, uU.followingOffset), uU.ridingVehicleEId === FU) {
              const uU = (0, IF.d)(FU),
                aU = (0, MF.e)().getEntityHeading(uU, tU);
              yF().ye(UU, UU, yF().ZERO, aU)
            }
          }
        });
        else if (!aU) {
          this.XW.Gy.ZtU(tU, "smoothToServerPos") || this.XW.Gy.cV(tU, "smoothToServerPos");
          const UU = this.XW.Gy.getState(tU, "smoothToServerPos"),
            uU = this.XW.Gy.sUU(tU).position;
          (0, lF.setServerPosition)(UU, uU[0], uU[1], uU[2])
        }
      }
      handleRotationChange(UU, uU, FU) {
        const tU = "xRotation" === uU ? 0 : "yRotation" === uU ? 1 : 2;
        for (const aU of (0, MF.e)().getFollowingEntities(UU)) {
          const UU = this.XW.Gy.getState(aU, "meshRotation"),
            uU = this.XW.Gy.DaU(aU);
          UU && uU.UgU && (UU.serverSetRotation[tU] = FU)
        }
      }
      handleScaleChange(UU, uU) {
        const FU = (0, IF.d)(UU);
        if (Vu.h.ao(`entityScale|${FU}`, uU), FU === this.XW.pY) {
          var tU;
          (0, MF.e)().removeFromEyeHeightCache(FU);
          const UU = this.XW.Gy.mtU(this.XW.pY),
            uU = null !== (tU = null === UU || void 0 === UU ? void 0 : UU.physicsState) && void 0 !== tU ? tU : {
              type: kF.o.DEFAULT,
              tier: null
            };
          return void(0, MF.e)().updatePositionAndPhysics(this.XW.pY, uU, !1)
        }
        const aU = (0, MF.e)().getLifeformType(FU);
        if (null === aU) return;
        const {
          physicsBodyWidth: gU,
          physicsBodyHeight: pU
        } = (0, fF.g)(uU, aU);
        this.XW.Gy.YaU(FU, gU, pU, gU)
      }
      handleBaseRenderHeadingChange(UU, uU) {
        const FU = this.XW.Gy.getState(UU, "meshRotation");
        FU && (FU.baseRenderRotation[1] = uU);
        for (const tU of (0, MF.e)().getFollowingEntities(UU)) {
          const UU = this.XW.Gy.getState(tU, "meshRotation"),
            FU = this.XW.Gy.DaU(tU);
          UU && FU.UgU && (UU.baseRenderRotation[1] = uU)
        }
      }
      handleFollowingOffsetChange(UU, uU) {
        const FU = this.XW.Gy.DaU((0, IF.d)(UU));
        if (FU && FU.offset) {
          const UU = uU ? Array.from(uU) : yF().ZERO;
          FU.offset[0] = UU[0], FU.offset[1] = UU[1], FU.offset[2] = UU[2]
        }
      }
      handleShouldMatchFollowingEntityRotationChange(UU, uU) {
        const FU = this.XW.Gy.DaU((0, IF.d)(UU));
        FU && (FU.UgU = null === uU || void 0 === uU || uU)
      }
      handlePositionChange(UU, uU, FU) {
        if (this.XW.Gy.ZtU(UU, "smoothToServerPos")) {
          const tU = this.XW.Gy.getState(UU, "smoothToServerPos");
          (0, lF.setServerPositionAxis)(tU, YF[uU], FU)
        }
      }
      setupItemHandlers() {
        this.roomStateCallbacks.items.vy(((UU, uU) => {
          this.allItems[uU] = UU, (0, BF.i)(this.XW, uU, [UU.x, UU.y, UU.z], UU.id, {
            amount: UU.amount,
            attributes: JSON.parse(UU.attributes),
            tt: (0, Du.d)(this.XW).cantPickUpItem(uU),
            size: UU.size,
            predictedAt: (0, MF.e)().client.itemDropPrediction.onServerItemAdded(uU)
          });
          const FU = this.createStateCallbacks(UU);
          for (const tU of oF(pF)) this.onItemFieldChange(uU, tU, UU[tU]), this.addDetacher(uU, this.listenForFutureChanges(FU, tU, (UU => {
            this.onItemFieldChange(uU, tU, UU)
          })))
        })), this.roomStateCallbacks.items.qT(((UU, uU) => {
          delete this.allItems[uU], this.detach(uU), (0, MF.e)().client.itemDropPrediction.onServerItemRemoved(uU), this.XW.Gy.ZtU(uU, this.XW.Gy.names.itemState) && this.XW.Gy.deleteEntity(uU), (0, Du.d)(this.XW).disposeEntity(uU)
        }))
      }
      onItemFieldChange(UU, uU, FU) {
        if (uU in YF) {
          if (this.XW.Gy.ZtU(UU, "itemState")) {
            const tU = this.XW.Gy.getState(UU, "smoothToServerPos");
            (0, lF.setServerPositionAxis)(tU, YF[uU], FU), (0, MF.e)().client.itemDropPrediction.onServerItemMoved(UU)
          }
          return
        }
        if (!this.XW.Gy.ZtU(UU, "itemState")) return;
        const tU = this.XW.Gy.getState(UU, "itemState");
        "amount" === uU && FU !== tU.amount && (tU.creationTime = Date.now()), tU[uU] = "attributes" === uU ? JSON.parse(FU) : FU
      }
      dispose() {
        if (!this.Rx) {
          this.Rx = !0, this.XW.off("beforeInputs", this.onFrame), this.XW.off("Bo", this.rC), this.queuedSetups.clear(), this.promotedSetups.clear();
          for (const UU of this.deferredSetups.values()) Vu.h.unsubscribe(UU);
          this.deferredSetups.clear(), this.XW.Gy.JV(this.XW.pY, this.XW.Gy.names.Wy);
          for (const UU in this.allItems) this.XW.Gy.deleteEntity(UU), delete this.allItems[UU];
          for (const UU of [...this.detachers.keys()]) this.detach(UU);
          (0, Du.d)(this.XW).clear();
          for (const UU of (0, MF.e)().client.iterateEntityIds())(0, MF.e)().client.disposeEntity(UU)
        }
      }
    }
    const HF = [0, 0, 0];

    function mF(UU) {
      if ("string" !== typeof UU) return;
      const uU = UU.indexOf("|"),
        FU = -1 === uU ? UU : UU.slice(0, uU),
        tU = DF();
      return Object.hasOwn(tU, FU) ? tU[FU] : void 0
    }
    const wF = new Set;
    const YF = {
      x: 0,
      y: 1,
      z: 2
    };
    let VF = null;

    function DF() {
      return null !== VF || (VF = {
        ...Object.fromEntries(aF.n.map((UU => {
          const {
            GA: uU
          } = (0, XF.b)(UU);
          return [UU, uU]
        }))),
        Pebble: xF.c,
        Snowball: xF.c,
        "Snowball Launcher": xF.c,
        "Reinforced Pebble": xF.c,
        Bullet: xF.c,
        "Reinforced Ball": xF.c,
        Ball: xF.c,
        Mango: xF.c,
        "Moonstone Orb": xF.c,
        ...Object.fromEntries(tF.v.map((UU => [(0, CF.ic)(UU), xF.c]))),
        Arrow: xF.c,
        "Arrow of Speed": xF.c,
        "Arrow of Poison": xF.c,
        "Arrow of Slowness": xF.c,
        "Arrow of Weakness": xF.c,
        "Arrow of Knockback": xF.c,
        "Arrow of Strength": xF.c,
        "Arrow of Invisibility": xF.c,
        "Arrow of Jumping": xF.c,
        "Arrow of Defense": xF.c,
        "Arrow of Instant Healing": xF.c,
        "Arrow of Instant Damage": xF.c,
        "Arrow of Regeneration": xF.c,
        "Arrow of Haste": xF.c,
        "Arrow of Shield": xF.c,
        "Arrow of Double Jump": xF.c,
        "Arrow of Heat Resistance": xF.c,
        "Arrow of X-Ray Vision": xF.c,
        "Arrow of Mining Yield": xF.c,
        "Arrow of Brain Rot": xF.c,
        "Arrow of Milk": xF.c,
        Fireball: xF.c,
        "Bouncy Bomb": xF.c,
        RPG: xF.c,
        "Obby RPG": xF.c,
        "Super RPG": xF.c,
        "Grenade Launcher": xF.c,
        Iceball: xF.c,
        Coconut: xF.c,
        "Splash Speed Potion": xF.c,
        "Splash Defense Potion": xF.c,
        "Splash Strength Potion": xF.c,
        "Splash Invisibility Potion": xF.c,
        "Splash Jump Potion": xF.c,
        "Splash Knockback Potion": xF.c,
        "Splash Poison Potion": xF.c,
        "Splash Speed Potion II": xF.c,
        "Splash Defense Potion II": xF.c,
        "Splash Strength Potion II": xF.c,
        "Splash Jump Potion II": xF.c,
        "Splash Knockback Potion II": xF.c,
        "Splash Poison Potion II": xF.c,
        "Splash Slowness Potion": xF.c,
        "Splash Slowness Potion II": xF.c,
        "Splash Weakness Potion": xF.c,
        "Splash Weakness Potion II": xF.c,
        "Splash Milk Potion": xF.c,
        "Splash Instant Damage Potion": xF.c,
        "Splash Instant Damage Potion II": xF.c,
        "Splash Instant Healing Potion": xF.c,
        "Splash Instant Healing Potion II": xF.c,
        "Splash Regeneration Potion": xF.c,
        "Splash Regeneration Potion II": xF.c,
        "Splash Haste Potion": xF.c,
        "Splash Haste Potion II": xF.c,
        "Splash Shield Potion": xF.c,
        "Splash Shield Potion II": xF.c,
        "Splash Double Jump Potion": xF.c,
        "Splash Heat Resistance Potion": xF.c,
        "Splash X-Ray Vision Potion": xF.c,
        "Splash Mining Yield Potion": xF.c,
        "Splash Mining Yield Potion II": xF.c,
        "Splash Brain Rot Potion": xF.c,
        "Yellow Paintball Gun": xF.c,
        "White Paintball Gun": xF.c,
        "Red Paintball Gun": xF.c,
        "Purple Paintball Gun": xF.c,
        "Pink Paintball Gun": xF.c,
        "Orange Paintball Gun": xF.c,
        "Magenta Paintball Gun": xF.c,
        "Lime Paintball Gun": xF.c,
        "Light Gray Paintball Gun": xF.c,
        "Light Blue Paintball Gun": xF.c,
        "Green Paintball Gun": xF.c,
        "Gray Paintball Gun": xF.c,
        "Cyan Paintball Gun": xF.c,
        "Brown Paintball Gun": xF.c,
        "Blue Paintball Gun": xF.c,
        "Black Paintball Gun": xF.c,
        "Yellow Heavy Paintball Gun": xF.c,
        "White Heavy Paintball Gun": xF.c,
        "Red Heavy Paintball Gun": xF.c,
        "Purple Heavy Paintball Gun": xF.c,
        "Pink Heavy Paintball Gun": xF.c,
        "Orange Heavy Paintball Gun": xF.c,
        "Magenta Heavy Paintball Gun": xF.c,
        "Lime Heavy Paintball Gun": xF.c,
        "Light Gray Heavy Paintball Gun": xF.c,
        "Light Blue Heavy Paintball Gun": xF.c,
        "Green Heavy Paintball Gun": xF.c,
        "Gray Heavy Paintball Gun": xF.c,
        "Cyan Heavy Paintball Gun": xF.c,
        "Brown Heavy Paintball Gun": xF.c,
        "Blue Heavy Paintball Gun": xF.c,
        "Black Heavy Paintball Gun": xF.c,
        "Toxin Ball": xF.c,
        "Splash Aura XP Potion": xF.c,
        "Splash Aura XP Potion II": xF.c,
        "Arrow of Aura XP": xF.c,
        Firecracker: xF.c,
        "Rainbow Firecracker": xF.c,
        "White Firecracker": xF.c,
        "Orange Firecracker": xF.c,
        "Magenta Firecracker": xF.c,
        "Light Blue Firecracker": xF.c,
        "Yellow Firecracker": xF.c,
        "Lime Firecracker": xF.c,
        "Pink Firecracker": xF.c,
        "Gray Firecracker": xF.c,
        "Light Gray Firecracker": xF.c,
        "Cyan Firecracker": xF.c,
        "Purple Firecracker": xF.c,
        "Blue Firecracker": xF.c,
        "Brown Firecracker": xF.c,
        "Green Firecracker": xF.c,
        "Red Firecracker": xF.c,
        "Black Firecracker": xF.c,
        "Firecracker Pebble": xF.c,
        "Rainbow Firecracker Pebble": xF.c,
        "White Firecracker Pebble": xF.c,
        "Orange Firecracker Pebble": xF.c,
        "Magenta Firecracker Pebble": xF.c,
        "Light Blue Firecracker Pebble": xF.c,
        "Yellow Firecracker Pebble": xF.c,
        "Lime Firecracker Pebble": xF.c,
        "Pink Firecracker Pebble": xF.c,
        "Gray Firecracker Pebble": xF.c,
        "Light Gray Firecracker Pebble": xF.c,
        "Cyan Firecracker Pebble": xF.c,
        "Purple Firecracker Pebble": xF.c,
        "Blue Firecracker Pebble": xF.c,
        "Brown Firecracker Pebble": xF.c,
        "Green Firecracker Pebble": xF.c,
        "Red Firecracker Pebble": xF.c,
        "Black Firecracker Pebble": xF.c,
        "Blinding Pebble": xF.c,
        Poop: xF.c,
        "Wood Boomerang": xF.c,
        "Stone Boomerang": xF.c,
        "Iron Boomerang": xF.c,
        "Gold Boomerang": xF.c,
        "Diamond Boomerang": xF.c,
        "Amethite Boomerang": xF.c,
        "Magmasteel Boomerang": xF.c,
        "Rubellite Boomerang": xF.c,
        "Serpentite Boomerang": xF.c,
        "Moonstone Boomerang": xF.c,
        "67 Base Projectile": xF.c,
        "67 Boosted Projectile": xF.c,
        "Capitano Grenade": xF.c,
        "Scatter Pellet": xF.c,
        "Lucky Bomb": xF.c,
        "Unlucky Bomb": xF.c,
        "Swap Orb": xF.c,
        Mesh: ZF,
        AudioEntity: QF
      }), VF
    }
  },
  42395: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => gU,
      c: () => pU
    });
    var tU = FU(721),
      aU = FU(41039);
    const gU = 4e4;
    class pU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now;
        this.now = UU, this.editedAt = new Map, this.lastChunkX = NaN, this.lastChunkY = NaN, this.lastChunkZ = NaN, this.lastChunkId = ""
      }
      noteEdit(UU, uU, FU) {
        const gU = (0, tU.Z)(UU),
          pU = (0, tU.Z)(uU),
          nU = (0, tU.Z)(FU),
          NU = this.now();
        if (gU !== this.lastChunkX || pU !== this.lastChunkY || nU !== this.lastChunkZ) {
          this.lastChunkX = gU, this.lastChunkY = pU, this.lastChunkZ = nU, this.lastChunkId = (0, aU.e)(gU, pU, nU), this.editedAt.delete(this.lastChunkId), this.editedAt.set(this.lastChunkId, NU);
          for (const [UU, uU] of this.editedAt) {
            if (uU >= NU - 3e5) break;
            this.editedAt.delete(UU)
          }
        } else this.editedAt.set(this.lastChunkId, NU)
      }
      chunksEditedSince(UU) {
        const uU = [];
        for (const [FU, tU] of this.editedAt) tU >= UU && uU.push(FU);
        return uU
      }
    }
  },
  42422: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => xu,
      e: () => fu,
      h: () => ju,
      i: () => lu
    });
    var tU = FU(2823),
      aU = FU(10777),
      gU = FU(40011),
      pU = FU(40018),
      nU = FU(1772),
      NU = FU(39648),
      dU = FU(42350),
      AU = FU(42342),
      oU = FU(2944),
      WU = FU(41196),
      KU = FU(42430),
      xU = FU(1487),
      LU = FU(371),
      eU = FU(25),
      bU = FU(2430),
      qU = FU(101),
      CU = FU(34),
      vU = FU(2371),
      iU = FU(2358),
      sU = FU(4847);
    class GU {
      constructor(UU) {
        this.storeForMs = UU, this.clicks = new sU.d
      }
      click() {
        this.clicks.enqueue(Date.now());
        const UU = Date.now() - this.storeForMs;
        for (; this.clicks.size > 0 && this.clicks.peek() < UU;) this.clicks.dequeue()
      }
      getNumClicksInMs(UU) {
        let uU = 0;
        return this.clicks.forEach((FU => {
          FU > Date.now() - UU && uU++
        })), uU
      }
      getMaxClickSeparationInMs(UU) {
        if (0 === this.clicks.size) return this.storeForMs;
        let uU = 0,
          FU = Date.now() - UU;
        this.clicks.forEach((tU => {
          tU < Date.now() - UU || (uU = Math.max(uU, Math.abs(tU - FU)), FU = tU)
        }));
        const tU = Math.abs(Date.now() - FU);
        return Math.max(uU, tU)
      }
    }
    class PU {
      constructor(UU) {
        this.storeForMs = UU, this.clickDownDurations = new sU.d
      }
      registerClickDownDuration(UU) {
        this.clickDownDurations.enqueue({
          dur: UU,
          atTime: Date.now()
        });
        const uU = Date.now() - this.storeForMs;
        for (; this.clickDownDurations.size > 0 && this.clickDownDurations.peek().atTime < uU;) this.clickDownDurations.dequeue()
      }
      clickDownDurationsCheck(UU) {
        if (UU > this.storeForMs) return console.error("overDuration is greater than storeForMs"), "0:0";
        let uU = 0,
          FU = 0;
        return this.clickDownDurations.forEach((tU => {
          tU.atTime > Date.now() - UU && (uU++, FU = Math.max(FU, tU.dur))
        })), `${uU}:${FU}`
      }
    }
    var hU = FU(39814),
      EU = FU(42438),
      yU = FU(22),
      cU = FU(2841),
      zU = FU(1646),
      JU = FU(3875),
      SU = FU(5964),
      ZU = FU(147),
      jU = FU(41497),
      QU = FU(41697),
      rU = FU(721),
      IU = FU(39807),
      kU = FU(10),
      BU = FU(11314),
      MU = FU(1471),
      XU = FU(221),
      RU = FU(42447),
      fU = FU(42451),
      lU = FU(42453),
      OU = FU(41530),
      TU = FU(42465),
      HU = FU(41431),
      mU = FU(5403),
      wU = FU(1999),
      YU = FU(3919),
      VU = FU(4437),
      DU = FU(39618),
      Uu = FU(39620),
      uu = FU(42462),
      Fu = FU(41275);
    const tu = {
      forward: "freeCamForward",
      backward: "freeCamBackward",
      left: "freeCamLeft",
      right: "freeCamRight",
      jump: "freeCamUp",
      crouch: "freeCamDown"
    };

    function au() {
      var UU, uU;
      return !(null === (UU = (0, cU.e)().client) || void 0 === UU || null === (uU = UU.freeCameraController) || void 0 === uU || !uU.movesFly())
    }

    function gu(UU) {
      const uU = UU.on.bind(UU);
      UU.on = (UU, FU) => {
        vU.y.has(UU) ? uU(UU, FU) : uU(UU, (uU => {
          var tU;
          return null !== (tU = (0, cU.e)().client) && void 0 !== tU && tU.isReplayMode() ? function(UU) {
            return UU in tu
          }(UU) && au() ? FU(uU) : void 0 : FU(uU)
        }))
      }
    }
    const pu = 5e3,
      nu = 1;
    let Nu, du = nu,
      Au = 0;
    const ou = !0;
    let Wu = ou;
    bU.d.subscribe("_ignoreBasicBoards", (UU => {
      Wu = UU
    })), (0, tU.onGameReset)((() => {
      Wu = ou
    }));
    let Ku = null;
    const xu = () => Ku;
    let Lu, eu, bu;
    var qu, Cu, vu, iu, su, Gu, Pu, hu, Eu;
    const yu = ["b", 0, 1, "h", 82, "a", "i", "g", 5, 6, 4, 8, 255, "length", "c", 3, 235, "undefined", void 0, "d", 240, 2, 183, 63, "fromCodePoint", 7, 12, "push", 68, 165, 163, 135, 91, "e", "f", 8191, 88, 13, 14, null, 209, 9, 83, 46, 204, 87, 60, 229, 16, 193, "9", 512, 89, 187, 178, 215, 112, 15, 200, 161, "j", 25, 1023, 127, 222, 31, 128, 18, 121, 32, 44, 24, 10, 19, 64, 141, 65535, 202, 205, 153, 93, 86, 11, 256, 123, 100, 142, 223, 211, 168, 909522486, 1549556828, 152, 118, 158, 43, "/", 224, 74, 225, 55296, 56319, 56320, 57343, 65536, 2047, 192, 2097151, 189, 22, 17, 28, 34, 39, 41, 61, 1116352408, 1899447441, 1245643825, 373957723, 961987163, 1508970993, 1841331548, 1424204075, 670586216, 310598401, 607225278, 1426881987, 1925078388, 2132889090, 1680079193, 1046744716, 459576895, 272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 1740746414, 1473132947, 1341970488, 1084653625, 958395405, 710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2117940946, 1838011259, 1564481375, 1474664885, 1035236496, 949202525, 778901479, 694614492, 200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2067236844, 1933114872, 1866530822, 1538233109, 1090935817, 965641998, 1779033703, 1150833019, 1013904242, 1521486534, 1359893119, 1694144372, 528734635, 1541459225, 149, "k", 194, 125, 98, 99, 85, 186, 157, 159, 57, 238, 227, 134, 144, 234, 49, !1, 170, 139, 131, 20, 150, 47, 116, 103, 51, 26, 71, 214, 167, 206, !0, 133, 182];

    function cu(...UU) {
      return UU[yu[13]] = yu[2], typeof qu[UU[yu[1]]] === yu[17] ? qu[UU[yu[1]]] = function(...UU) {
        for (Zu(UU[yu[13]] = yu[2], UU[yu[5]] = ']4}jEC<u5D(b*g1%T&sMrvZ/n0oXR>V^G[7H!S.~pPz;kwltiyOKh_e9B|"Wq632@:A#U8c)dx?FaIN$,YJm{+f=L`Q', UU[yu[0]] = "" + (UU[yu[1]] || ""), UU[yu[4]] = UU[yu[0]].length, UU[yu[10]] = [], UU[yu[8]] = yu[1], UU[yu[9]] = yu[1], UU[yu[7]] = -yu[2]), UU[yu[3]] = yu[1]; UU[yu[3]] < UU[yu[4]]; UU[yu[3]]++)
          if (UU[yu[6]] = UU[yu[5]].indexOf(UU[yu[0]][UU[yu[3]]]), UU[yu[6]] !== -yu[2])
            if (UU[yu[7]] < yu[1]) UU[yu[7]] = UU[yu[6]];
            else {
              Zu(UU[yu[7]] += UU[yu[6]] * yu[32], UU[yu[8]] |= UU[yu[7]] << UU[yu[9]], UU[yu[9]] += (UU[yu[7]] & yu[35]) > yu[36] ? yu[37] : yu[38]);
              do {
                Zu(UU[yu[10]].push(UU[yu[8]] & yu[12]), UU[yu[8]] >>= yu[11], UU[yu[9]] -= yu[11])
              } while (UU[yu[9]] > yu[25]);
              UU[yu[7]] = -yu[2]
            } return UU[yu[7]] > -yu[2] && UU[yu[10]].push((UU[yu[8]] | UU[yu[7]] << UU[yu[9]]) & yu[12]), zu(UU[yu[10]])
      }(Cu[UU[yu[1]]]) : qu[UU[yu[1]]]
    }

    function zu(...UU) {
      return UU[yu[13]] = yu[2], typeof iu !== yu[17] && iu ? (new iu).decode(new su(UU[yu[1]])) : typeof Gu !== yu[17] && Gu ? Gu.from(UU[yu[1]]).toString("utf-8") : Eu(UU[yu[1]])
    }

    function Ju(...UU) {
      if (UU[yu[13]] = yu[15], UU[yu[1]] === function(UU) {
          return typeof qu[UU] === yu[17] ? qu[UU] = function(...UU) {
            for (Zu(UU[yu[13]] = yu[2], UU[-yu[31]] = '*bIAsf3L;g8%}hcSO!#0R|YU2]u/qQ^t&K[FEM_Xly@B6Z1Tr.=Pp4jCDa"Jiv5?e,$GHd{nN(V<+W97)kmwo~>zx:`', UU[yu[0]] = "" + (UU[yu[1]] || ""), UU[-yu[30]] = UU[yu[0]].length, UU[yu[19]] = [], UU[yu[33]] = yu[1], UU[yu[34]] = yu[1], UU[yu[7]] = -yu[2]), UU[yu[3]] = yu[1]; UU[yu[3]] < UU[-yu[30]]; UU[yu[3]]++)
              if (UU[yu[6]] = UU[-yu[31]].indexOf(UU[yu[0]][UU[yu[3]]]), UU[yu[6]] !== -yu[2])
                if (UU[yu[7]] < yu[1]) UU[yu[7]] = UU[yu[6]];
                else {
                  Zu(UU[yu[7]] += UU[yu[6]] * yu[32], UU[yu[33]] |= UU[yu[7]] << UU[yu[34]], UU[yu[34]] += (UU[yu[7]] & yu[35]) > yu[36] ? yu[37] : yu[38]);
                  do {
                    Zu(UU[yu[19]].push(UU[yu[33]] & yu[12]), UU[yu[33]] >>= yu[11], UU[yu[34]] -= yu[11])
                  } while (UU[yu[34]] > yu[25]);
                  UU[yu[7]] = -yu[2]
                } return UU[yu[7]] > -yu[2] && UU[yu[19]].push((UU[yu[33]] | UU[yu[7]] << UU[yu[34]]) & yu[12]), zu(UU[yu[19]])
          }(Cu[UU]) : qu[UU]
        }(yu[36]) + yu[50]) return UU[yu[2]] + UU[yu[21]]
    }

    function Su() {}

    function Zu() {
      Zu = function() {}
    }

    function ju(UU) {
      function uU() {
        return UU.Gy.kaU(UU.pY)
      }
      gu(UU.inputs.down), gu(UU.inputs.up);
      for (const tU of ["forward", "backward", "left", "right", "sprint", "jump", "crouch"]) {
        const uU = (uU, FU) => {
          var aU, gU;
          if (au()) {
            var pU;
            const aU = tu[tU];
            var nU, NU;
            if (aU) null === (nU = (0, cU.e)().client) || void 0 === nU || null === (NU = nU.freeCameraController) || void 0 === NU || NU.handlefreeCamKeyPress(aU, uU, FU);
            return void(FU || null !== (pU = (0, cU.e)().client) && void 0 !== pU && pU.isReplayMode() || (UU.Gy.laU()[tU] = !1))
          }
          if (null !== (aU = (0, cU.e)().client) && void 0 !== aU && null !== (gU = aU.freeCameraController) && void 0 !== gU && gU.isKeyPressOverriden(uU)) return;
          UU.Gy.laU()[tU] = FU
        };
        UU.inputs.down.on(tU, (UU => uU(UU, !0))), UU.inputs.up.on(tU, (UU => uU(UU, !1)))
      }
      UU.inputs.down.on("crouch", (() => {
        if (au()) return;
        if (!UU.xG.canCrouch) return;
        const uU = UU.Gy.laU();
        yU.d.get("clientEscMenuOptions").crouchIsToggle && (uU.crouchToggled = !uU.crouchToggled && !uU.padSneakToggled), uU.padSneakToggled = !1
      }));
      const FU = () => {
        const UU = uU();
        UU.isGun() && UU.inaccuracyCalculator.jump()
      };
      UU.inputs.down.on("jump", (UU => {
        au() || (FU(), Lu(UU))
      }));
      for (const tU of vU.f) UU.inputs.down.on(tU, (UU => {
        var uU, FU;
        null !== (uU = (0, cU.e)().client) && void 0 !== uU && null !== (FU = uU.freeCameraController) && void 0 !== FU && FU.handlefreeCamKeyPress(tU, UU, !0) && (UU.preventDefault(), UU.stopPropagation())
      })), UU.inputs.up.on(tU, (UU => {
        var uU, FU;
        null !== (uU = (0, cU.e)().client) && void 0 !== uU && null !== (FU = uU.freeCameraController) && void 0 !== FU && FU.handlefreeCamKeyPress(tU, UU, !1) && (UU.preventDefault(), UU.stopPropagation())
      }));
      UU.inputs.down.on("recordGame", (() => {
        var UU, uU;
        null === (UU = (0, cU.e)().client) || void 0 === UU || null === (uU = UU.gameRecorder) || void 0 === uU || uU.toggleRecording()
      })), UU.inputs.down.on("recordClip", (() => {
        var UU, uU;
        (0, hU.b)() || null === (UU = (0, cU.e)().client) || void 0 === UU || null === (uU = UU.gameRecorder) || void 0 === uU || uU.saveClip()
      }));
      for (const tU of vU.y) UU.inputs.down.on(tU, (() => {
        var UU;
        if ((0, EU.b)()) return;
        if ("replayViewerOpen" === tU) return void eU.h.ao("replayViewer|requested", "toggle");
        const uU = null === (UU = (0, cU.e)().client) || void 0 === UU ? void 0 : UU.gameReplayer;
        ((0, hU.b)() || null !== uU && void 0 !== uU && uU.isReplayMode()) && (null === uU || void 0 === uU || uU.handleAction(tU))
      }));
      const nU = new GU(3e4),
        WU = new PU(4e4);
      let KU = 0;
      const CU = UU => {
          let uU = 0,
            FU = null;
          const tU = uU => null !== uU && uU === FU && (FU = null, UU(), !0);
          return {
            press: () => (uU++, (0, RU.b)() || (tU(FU), FU = uU), uU),
            owns: UU => UU === FU,
            release: tU
          }
        },
        sU = (UU, FU) => {
          FU && lu(xU.d.TouchDownFirePrimary), UU ? BU() : ((0, QU.f)(), uU().ZgU()), FU || lu(xU.d.DownFirePrimary), fu(!0), nU.click();
          const aU = nU.getMaxClickSeparationInMs(3e4) < 1e3 / 30,
            gU = nU.getMaxClickSeparationInMs(1e4) < 20,
            pU = nU.getMaxClickSeparationInMs(4e3) < 1e3 / 70;
          if (aU || gU || pU) {
            let UU;
            if (aU) UU = 30;
            else if (gU) UU = 50;
            else {
              if (!pU) throw new Error("???");
              UU = 70
            }(0, tU.sendColyMessage)(oU.xk, UU)
          }
        },
        SU = new fU.c,
        ZU = CU((() => {
          fU.c.stopRunning();
          const UU = Date.now() - KU;
          WU.registerClickDownDuration(UU), uU().zgU(), lu(xU.d.UpFirePrimary), fu(!1);
          const FU = WU.clickDownDurationsCheck(4e4);
          (0, tU.sendColyMessage)(oU.Rg, FU)
        }));
      let jU = 0;
      UU.inputs.down.on("primary-fire", (function(UU) {
        jU = ZU.press(), ZU.owns(jU) && (KU = Date.now(), Math.abs(performance.now() - UU.timeStamp) > 5e3 || (sU(UU.altKey, "changedTouches" in UU), Lu(UU)))
      })), UU.inputs.up.on("primary-fire", (function(UU) {
        ZU.release(jU) && Lu(UU, !0)
      }));
      const rU = () => {
          uU().bWU(), lu(xU.d.DownFireSecondary), fu(!0), UU.qtU && !UU.qtU.position && (0, AU.d)()
        },
        IU = CU((() => {
          uU().cgU(), lu(xU.d.UpFireSecondary), fu(!1)
        }));
      let kU = 0;
      UU.inputs.down.on("alt-fire", (function(UU) {
        kU = IU.press(), IU.owns(kU) && (rU(), Lu(UU))
      })), UU.inputs.up.on("alt-fire", (function(UU) {
        IU.release(kU) && Lu(UU, !0)
      }));
      const BU = () => uU().iWU();
      UU.inputs.down.on("mid-fire", (() => {
        (0, RU.b)() || BU()
      }));
      const TU = UU => {
          (0, tU.sendColyMessage)(oU._h, UU, !0)
        },
        Nu = UU => {
          (0, tU.sendColyMessage)(oU.ci, {
            fd: UU,
            ld: ou()
          }, !0)
        };
      for (const tU of ["SpecialAction1", "SpecialAction2"]) UU.inputs.down.on(tU, (() => {
        TU(tU)
      })), UU.inputs.up.on(tU, (() => {
        Nu(tU)
      }));
      const Au = () => {
        const UU = uU();
        UU.isGun() && UU.reload(Date.now())
      };
      UU.inputs.down.on("ReloadGun", Au);
      const ou = () => {
        let uU = "a";
        return UU.physics.testSolid.toString().includes("pK") || (uU = "b"), uU
      };
      UU.inputs.down.on("OpenInventory", (UU => {
        (0, wU.D)() || UU.preventDefault(), (0, wU.K)(UU, "inventory", (0, lU.c)((0, cU.i)()))
      })), UU.inputs.bind("ShiftHeld", "ShiftLeft", "ShiftRight");
      const Wu = UU => {
        eU.h.ao("DropItemKeyPressed", UU)
      };
      UU.inputs.down.on("DropItem", (() => {
        Wu(UU.Gy.laU().crouch)
      })), UU.inputs.down.on("OpenShop", (uU => {
        (0, hU.b)() || "inGame" === yU.d.get("gameState") && (0, wU.J)(uU, LU.q.SHOP, !(0, aU.c)(UU.xG.shopInfo))
      })), UU.inputs.down.on("OpenLobbyLeaderboard", (uU => {
        (0, hU.b)() || "inGame" === yU.d.get("gameState") && (0, wU.L)(uU, (0, uu.d)(UU.xG), (0, YU.t)())
      })), UU.inputs.down.on("HideUi", (() => {
        eU.h.ao("showUi", !1)
      })), UU.inputs.up.on("HideUi", (() => {
        eU.h.ao("showUi", !0)
      }));
      const xu = UU => {
        0 === UU && (UU = 10), eU.h.ao("setSelectedInventorySlotI", UU - 1), eU.h.ao("numkeyPressed", UU)
      };
      for (let tU = 1; tU <= 10; tU++) UU.inputs.down.on("HotBarSlot" + tU.toString(), (() => {
        xu(tU)
      }));
      UU.inputs.down.on("OpenTasksAndLeaderboard", (uU => {
        const FU = (0, YU.v)();
        FU ? (0, wU.P)(uU, !0, FU) : (0, wU.K)(uU, "retentionFeatures", !(!UU.xG._tasks && !UU.xG._availableLeaderboards))
      })), UU.inputs.down.on("OpenCodeEditor", (uU => {
        (0, wU.P)(uU, (0, JU.c)((0, zU.c)()), (() => {
          (0, JU.i)(UU.Gy.mC(UU.pY), "key")
        }))
      })), UU.inputs.bind("ToggleFullCoordinateOverlay", "F3"), UU.inputs.down.on("ToggleFullCoordinateOverlay", (() => {
        eU.h.ao("toggleFullCoordinateOverlay")
      }));
      const bu = () => {
        (0, cU.e)().client.cameraController.swapCameraZoom()
      };
      UU.inputs.down.on("SwapCameraZoom", bu), UU.inputs.down.on("OpenInviteLink", (UU => {
        (0, wU.K)(UU, "inviteLink", qU.featureFlags.canUseInviteLinks)
      })), UU.inputs.bind("Y", "KeyY"), UU.inputs.down.on("Y", (UU => {
        (0, hU.b)() || eU.h.ao("YKeyPressed")
      })), UU.inputs.bind("X", "KeyX"), UU.inputs.down.on("X", (UU => {
        (0, hU.b)() || eU.h.ao("XKeyPressed")
      })), UU.inputs.down.on("OpenEmoteWheel", (() => {
        eU.h.ao("requestEmoteWheelHoldOpen")
      })), UU.inputs.up.on("OpenEmoteWheel", (() => {
        eU.h.ao("requestEmoteWheelHoldRelease")
      })), UU.inputs.down.on("Zoom", (() => {
        "inGame" === yU.d.get("gameState") && (0, cU.e)().client.cameraController.setZoomKeyHeld("keys", !0)
      })), UU.inputs.up.on("Zoom", (() => {
        (0, cU.e)().client.cameraController.setZoomKeyHeld("keys", !1)
      })), Qu();
      const qu = UU => function() {
        return eu(), UU(...arguments)
      };

      function Cu(UU) {
        "inGame" !== yU.d.get("gameState") || (0, wU.p)() || (eU.h.ao("ctrlCrouchWithoutFullscreen"), UU.preventDefault())
      }
      Ku = {
        primaryFireDown: qu((UU => {
          const uU = ZU.press();
          return ZU.owns(uU) && (KU = Date.now(), sU(!1, !1), UU && SU.start()), uU
        })),
        primaryFireUp: qu((UU => {
          ZU.release(UU)
        })),
        altFireDown: qu((() => {
          const UU = IU.press();
          return IU.owns(UU) && rU(), UU
        })),
        altFireUp: qu((UU => {
          IU.release(UU)
        })),
        jumpDown: qu(FU),
        specialActionDown: qu(TU),
        specialActionUp: qu(Nu),
        reloadGun: qu(Au),
        dropItem: qu(Wu),
        swapCameraZoom: qu(bu),
        zoom: qu((UU => {
          (0, cU.e)().client.cameraController.setZoomKeyHeld("pad", UU)
        })),
        pickBlock: qu(BU)
      }, UU.inputs.down.on("ctrlCrouch", Cu), UU.inputs.up.on("ctrlCrouch", Cu), UU.inputs.bind("ctrlCrouch", "ControlLeft");
      const vu = UU => {
        "inGame" === yU.d.get("gameState") && UU.ctrlKey && !(0, wU.p)() && UU.preventDefault()
      };
      document.addEventListener("keydown", vu), document.addEventListener("keyup", vu), document.addEventListener("keypress", vu), UU.inputs.bind("Alt", "AltLeft", "AltRight"), UU.inputs.down.on("Alt", (UU => {
        UU.preventDefault()
      }));
      const iu = uU => (0, HU.f)(UU, uU),
        su = uU => (0, HU.g)(UU, uU),
        Gu = [0, 0, 0],
        Pu = [0, 0, 1];
      UU.on("afterRender", (uU => {
        Uu.k.frame(uU, UU.camera.heading, UU.camera.pitch, Uu.e.drawn), (0, gU.d)(UU.camera.heading), (0, pU.f)(UU.camera.heading), (0, HU.h)(UU, Gu, Pu), (0, cU.e)().client.triggerGameCallback("onAfterRender", uU, {
          cameraHeading: UU.camera.heading,
          cameraPitch: UU.camera.pitch,
          cameraPosition: Gu,
          cameraDirection: Pu,
          tanHalfFovX: (0, HU.c)(UU),
          tanHalfFovY: Math.tan(UU.Io.puU().fov / 2),
          screenBandPct: {
            x: mU.c,
            y: (0, mU.n)()
          },
          projectWorldPosToScreenPos: iu,
          projectWorldPosToViewport: su
        })
      })), UU.camera.qm = (0, DU.startLookDebug)("js"), UU.inputs.mw = DU.noteLookDroppedCopy, (0, VU.q)("remesh") && (0, Fu.n)(UU), UU.on("beforeInputs", (() => {
        if ((0, EU.b)()) return UU.inputs.tUU.dx = 0, void(UU.inputs.tUU.dy = 0);
        if (UU.camera.tUU.dx += UU.inputs.tUU.dx, UU.camera.tUU.dy += UU.inputs.tUU.dy, 0 !== UU.inputs.tUU.dx || 0 !== UU.inputs.tUU.dy) {
          UU.Gy.getState(UU.pY, "playerCameraAdjustment").lastPointerMove = Date.now()
        }
        UU.inputs.tUU.dx = 0, UU.inputs.tUU.dy = 0
      }));
      let hu = 0;
      const Eu = [0, 0, 0],
        yu = [0, 0, 0],
        cu = {
          base: Eu,
          max: yu
        },
        zu = UU => {
          const uU = XU.e.droppedBlockSize / 2;
          return [0, 1, 2].every((FU => UU[FU] >= Eu[FU] - uU && UU[FU] <= yu[FU] + uU))
        };
      UU.on("Bo", (function(uU) {
        eU.h.ao("noaTick", uU);
        const FU = (0, cU.e)().client;
        if (FU.triggerGameCallback("Bo", uU), FU.isClientGameSessionActive()) try {
          dU.b.Bo(uU)
        } catch (pU) {
          console.error("Error ticking audio entities", pU)
        }
        if (!UU.Gy.raU(UU.pY).isAlive) return;
        Date.now() - hu > 9e3 && (! function() {
          const UU = (0, cU.i)();
          "number" === typeof UU.xG.speedMultiplier && "number" === typeof UU.xG.jumpAmount && (0, tU.sendColyMessage)(oU.Ci, {
            MA: (0, MU.e)(UU.xG.speedMultiplier),
            XA: (0, MU.c)(UU.xG.jumpAmount),
            RA: (0, MU.e)(UU.xG.crouchingSpeed),
            lA: (0, MU.e)(UU.xG.walkingSpeed),
            OA: (0, MU.e)(UU.xG.runningSpeed),
            TA: (0, MU.c)(UU.AtU),
            HA: UU.Gy.mtU(UU.pY).jumpForce,
            mA: UU.Gy.sUU(1).width,
            wA: UU.Gy.sUU(1).height,
            YA: UU.Gy.I6(1).YA
          }, !0)
        }(), hu = Date.now());
        const aU = UU.Gy.laU();
        if ((aU.jump || aU.forward || aU.backward || aU.left || aU.right || aU.sprint) && eU.h.ao("usedKeyboard"), UU.Gy.CaU(UU.pY) && !0 === UU.xG.canPickUpItems) {
          const uU = UU.Gy.mC(UU.pY),
            FU = (0, iU.r)(du),
            aU = (0, iU.t)(du);
          Eu[0] = uU[0] - FU, Eu[1] = uU[1] - .6 * aU, Eu[2] = uU[2] - FU, yu[0] = uU[0] + FU, yu[1] = uU[1] + XU.e.Eb + .6 * aU, yu[2] = uU[2] + FU;
          const gU = UU.Gy.yAU(cu, UU.Gy.names.autoRotate),
            {
              itemDropPrediction: pU
            } = (0, cU.e)().client,
            nU = tU.offlineInputReplay.holdsInput();
          if (gU.length > 0)
            for (const dU of gU) {
              const uU = UU.Gy.getState(dU, "itemState");
              if (void 0 === uU || Date.now() - uU.creationTime < 500) continue;
              let FU = dU,
                aU = null;
              if (uU.tt) {
                const UU = pU.pickupTarget(dU, zu, nU);
                if (null === UU) continue;
                ({
                  TN: FU,
                  wN: aU
                } = UU)
              }
              const gU = UU.Gy.getState(FU, "itemState");
              if (gU.tt && null === aU) continue;
              let WU = 0,
                KU = null,
                xU = !1;
              if (0 === gU.amount) xU = !0;
              else {
                const {
                  amountPickedUp: uU
                } = UU.Gy.baU(UU.pY).pickUpItem({
                  name: gU.name,
                  typeObj: gU.typeObj,
                  amount: gU.amount,
                  attributes: gU.attributes
                });
                if (WU = uU, 0 === WU) continue;
                KU = OU.e.pickUp(gU, WU), gU.amount -= WU, gU.amount < 0 ? console.error("Picking up led to less than 0 of item!") : 0 === gU.amount ? xU = !0 : gU.creationTime = Date.now() + pu
              }
              const LU = (0, cU.e)().client.inventoryPrediction.record(KU);
              (0, tU.sendColyMessage)(oU.Vh, {
                TN: null === aU ? FU : "",
                HN: WU,
                mN: AU.c,
                Np: LU,
                wN: aU
              }, !0), xU && (nU && pU.onPickedUpOffline(FU, LU, aU), null === aU && UU.Gy.deleteEntity(FU));
              NU.d.play("pickUp", XU.e.pickupSoundVol).rate(1 + Math.random() * XU.e.pickupSoundRateVariation)
            }
        }
        if (!UU.Gy.daU(UU.pY)) return;
        const gU = UU.inputs.tUU.uaU;
        if (0 !== gU) {
          const uU = gU > 0 ? 1 : -1;
          UU.inputs.state["mid-fire"] || UU.inputs.state.Alt || !UU.xG.useInventory ? (UU.inputs.state["mid-fire"] && eU.h.ao("requestEmoteWheelClose"), (0, cU.e)().client.cameraController.handleScrollZoom(uU)) : eU.h.ao("ScrollInventorySlot", uU)
        }
      })), bU.d.subscribe("droppedItemScale", (UU => {
        du = "number" === typeof UU && isFinite(UU) ? UU : nu
      }))
    }

    function Qu() {
      const UU = (0, cU.i)();
      if (UU)
        for (const uU in vU.s) {
          UU.inputs.unbind(uU);
          for (const FU of vU.s[uU]) UU.inputs.bind(uU, FU)
        }
    }
    Zu(qu = {}, Cu = ['o/UoX|&8GqX9b17&aU,xW"7sN_J%5%un)w{I>', 'Ue{_h"Jh:|5FK.5oBiv(_~0F4|/g>d*', "{i+RNw]", "k*dDSS!hb&J#7JcspecEhFdh=g#x8EF.9]", '"3Ly6{il8@]dLjqP9iR?kBDF4D', 'B<+^lBYuXWUA@%<MxrsFlJd<u"wh4ipsQjWI$),lHM|aE%Es}>ye/aA*E', "qW6u,)klC", 'iSQK9l("ZM`GwE9Rvolu=+:K;WEdAy>H=<<92I!*v"4JgqAnw<3ROJNht_r94', ')Dg(49MM"&0dqE', "Z>OKu_MP(&ORdW%o*SjC", '}v&X.x,lXr#1>dOp"pC?;S`u]v[i2c=7SiZDv', 'vefhgi0M4AgUK"0H9p]eQ+8gX1}da!P0@<1^2q"VO%bF@!(', ",jxK+|/HN%?,(oa~;/?Gc9)gNsaHDT+RE)TF>p8P&sY0l0Y~?/&F<9]", "P3#CE3nhbru/*W`TP:Iht2xPHqn&!jg~|1}", "]%%hec1}", "Q~yKhSN?%29b0Tb~YB!(R", 'Ib(X*9,"}%eaMXO~hwUo|$4gu', 'f<y<jY<!8"lRTXNM6Uj', "drGV}!Xu,DP&AYRH", '*pnexiXt/"BcGXVVDp+OYmjPKq]}RWwM%;.9%)]', 'b)fh&m?V*:sdUiI~E?Pem3QpGD+skt+Xzrc^MWq"~g;8Gj', "P3U?8ibu.MhnM}", "K:)yY|vHHDz87c3V", "`wc)hKMt:|:x4", '<D$yT!KPjMhW"gE&:KW?7x[|s*l9rt:&', 'ip]Vg8x2(ro3T%{X;>Bxoe{7"WQ?/j', 'bU8?e~~t1%?Hg!O7/<*?Q|dV2qPWE%o>}|<^R+#4"WqyLW/>OSUIvO]', '~|,DB"o!CgTJrX&p%KfR@i=/A%DT>dUnbG4eyS[Y~g6,b}', "VD9x5fEs7MC/Bj97~er(", 'm~EIfa;HvMaExdEs<?(d6I^MWB3W?yo>hjRIq"]', "l^MI,hfh7D", "f~DVPS<!:*DX16<S!DneN?4=*1|R:n7&,cXG7,gPj", "!%cR#$_tT%.99.F0:e4", "U3@<<!ifmD", '@xk((fvMe"<egT_7C)pDOS.@s*+#;.0/', "#<ta2?)8gWHjIi(", "s%SuOB2P4D,!Ci^SJjp<nOs}", '5|yKI81l.@DThWqz`K[<O{BV|1.hl6*~p>PKC_m$sq"1aW1p27jCtc&tAD', "83@yhB~8P&WIiWy~W/W5nmXHI5a?C!^V3SJ5", "2SdyAd[>{|BxvipsRU~<{mAn`1~h~oHV.U5<zBQnm*(XsC", "*oVhYmvgWr0j~}Y7}2S($|;H1AtbtJD", 'TS0XvaHHP:Z"L)5.,7yKyKU*q1G:Rtu.', "?<fu$?624%GnSdg", "o)<u+8Wt^%6uey*", "Ow3hSp&tre!dmo1Ma^{_>t,*4qo3+EWR{W8u", 'KpEO8Yg4_":sqWjS', '6RPK%.Zl7eM$4YvHVpN)?8.}u"=|FoS^oo;GSW{lHDJC1S=P', "r|ueBcpn]s~h5)2V4%q(2{HYOq`cNy#&B]", "so~xai@slAhETWg", "8K1[3_RV,|4eXO(0<)uD<7wMsMYc$j^>Ki]e,Yg_V%0", "MK?ITY&PGv{#bj", ':iZ[lI*fB"rJf85', "Y7eh]7c<}q!j8iC^P:pX<i?<&2jSeSAnl<w^MOjgLrt&4", "GSQKXWN*4s+0}C[sR/Iu}qzVl_+?nX|R:<w?:d^HAMzv(YrpL:b?WlcVj", "W:l9OJ#|Y%34lgD", "=7(KpezsC", "k^ca,)jgmDhaBioRNReRs3cUo36x{j`T2W#G)7z,#|%JGW979:+uWIQl=r", "Ki_uXWesG|@cIE2Sl&dy@$/H1A8Hm}_R5lq_Mm8>w5s<jc5^}A}KOc}z;1", "i|eaZ+K++M:,$.S0|U2DeIs}[sL44", "#K[KHHanq1gS!XTr8zF5]l{7m@WI%mEVp|;?gO!s3BDDyi]zwK1h__D_Ise", "P>/RY8}5i*mG0E", '6Wixly7??3@c!X0RAxX>NwDFR1F54T9pTDoF""*fiqdca)$X]l5[w6tgf@n', "S;$y13?hH@lu<Co!", "<E:e59,fc@~$pE", 'NUDX`acsS@7dD6~.()0ex9L7N2Rum1o>mKIo++"p%%', '~)E(C!Tf"rhuLj)n)^2xF9]', ">:=a*Onhi|`G4{HVBUpV{m^|VvpHSikMJi<9r", "*24e3qdsgs`q~o(o&%]eV", "]%=DGeM>3_+I+Y*.P&^R_I6>3b!Apj", 'MG3^Hp3nQ1BGam9Pn:+?npO};3ra*tu.qUHdj3s"2%;', 'C)sd@q!@L"WI{mfR=c>9>mepMDyAe64!h:9y#9]', "S?IO?OUUgW2R$oMPlogue2%g]DZ:t.)^X:XG0", "g2U9Nw|F$_uFnXgXPiIa`a9>Xr.", "C)H>a?;2(r`lVC?0d^PKhK6gsDjFn)a.]|iXOlT!h|rJAYpoI:taiB~u=r", 'Sq<9"73"i_xIx!~.p&*?t";+0&5/fy%X2iU(1?<h(3&X(66!Te@eWcPu_gq', "b|ghY|gM#Mn$8n0>A/`<g8C_8gMS]jeHKiJ>Jm[Fiqx#QcwXNKtDV)_4t*}K4", 'r<nekeB"]%yh6d=7L&*(57Gn|:",tcH0rl@<Zp.!nrv^n)D', ";7:K(OYgVs}7gqAnRrE(>)4_IWPi4", "H%dD0tcVT%Gd11$~$^ZR|do}r|b9|TI~$RHdiK]", "!i?5e_b0a&7$XW%Xy7yKtU2ta&AxvTY7cUCa,h64[*&FfyWH4s}FM", 'b>.R}?7siDI4g{S0}qM>_Fcn7|>("gG!deBe%3}V=@f!+!OpyKjG(3]', "zU^yicps]D+0>dAse7|erW3nFr4[6dORJw%V}?F4", "H/PKZa|gX&2l,j`/o>5N$.]", '^;:<W"Y42q0rFcXzB7Iud$J*UeS', 'PUQGXx9tRv.$)m!VMoBx>+6H/"!ixio>d/|<,.nhJD', "yp]NzyV*`&Wsij", 'a<g?%)Gs7qa4T%E^X>^a}3gg;5"', 'Don<D|7nwA/j&q"zusMdEivM5(', "i5npD1RI", '"eVudqC4', "s<g[[@{u", "LG1d", 'F7"xb&EshRM?&T(&me/I', "{qIP]{/LB.Ak$HWmm/)x", "IVp%Z4]9x+YBA(X}{%WI", 'i@wx"%h{UIFaZ,Pm{7>I', "wdGy?[3x", "p2yFnX]u", "[DC[0(bu", "=BH8r", "_6NUmJT&", "awOajX#W", ">:N1~", "|JkG&,8_&/]av,[+GH4v9/=.0F", 'K&.="bAcHzU}.kqEMv_ST(L:C)', '`4cP;r%iz@yr<cKz#ou"#YX4Us', "wB]r#cGW", "0dO7R,?X", "IRTDE7K4", "N7>(BJx4", "2<#5", ':$tib_71G"Xo8(', "[e?pNBruf&K4j(", "ggyiNBwSQed|.i", "!N?!m_dxOj9XR(", "R$Z|fXruwed&D(", "Rf5i:6x=ef{", "q3)hBlr}", "a9q{V2Os", "+o<+6L;s", "kZ@MJ", "+o<+S#$B", "f!qK0", "4i_=9BXo9JQ", "c4]`iDbUqZO", ">J*16K11P^B", ".|~4Uu,.B{#", "aVJtF0mmx9J", "T^X)9XXgB#e", ":tmq[6I*iDn", "cD;GD#:4", "J6L]sl?.", "7$d&X*lu", "E)T`h+,u", "Bm&0$Sx", "H0:%1`^u", '0"/=}jLu', "D3Tq~*yu", "D3D&0", 'wK.$3<?+#Jn"kMUP1KtpM=e', '2S5G"/w$;,tq]9Pu{%^RJw83_FO:bTX', "U|o24$051H#t)fvbE|Zcfmn", '"M5<z]jn)`K+v},4?ZJ:pj&1Rci^*Dq', "k[S;z@/42,5a3lBU^sFpd/gmEH+tT=0", "[Hr9R*4wFq6_9s1JD?r:9{Vw*[q", "f)g7*q%", "jHWC.K_x", "d%eZ", "&@SDt38z", "npmH", "&B^XT)wh0Mr", "h{4k0}=FsW~", 'QU/X.;["jGU', ":Zx90QiCV/v", "xUJ4sw]p_W2", "Qka/4QFO@IZ", "xU$/&PGpPWU", "TdOY8sXF", '!sV^/R"a', "q+8q@*Fa", "[wu;U", "q+8qO(J4", "e3VoL", "56+.pRMEpx#", '6J@sA{$p"lF', "TbkCd>CC*ew", "j0oJpPMjw}Q", "qZbR#g))3hb", "ceE~hEEiwQf", 'BR)"OdvkA{9', "=an_^Bi}", "aE,B}3}H", "WOM[rB7", "]dn__BT}", "V87nz^@o", "8fK|f9R}", "{t@C", "}w?R@&3G", "[wXt!+&H", "NAiki*;H", "@yz:T^hV", '5xR[,"(i']), Zu(vu = function(...UU) {
      Zu(UU[yu[13]] = yu[1], UU[yu[16]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], UU[yu[0]] = yu[18], UU[yu[14]] = []);
      try {
        Zu(UU[yu[0]] = Object, UU[yu[14]][yu[27]]("".__proto__.constructor.name))
      } catch (Cu) {}
      UU: for (UU[yu[15]] = yu[1]; UU[yu[15]] < UU[yu[16]][yu[13]]; UU[yu[15]]++) try {
        for (UU[yu[0]] = UU[yu[16]][UU[yu[15]]](), UU[yu[10]] = yu[1]; UU[yu[10]] < UU[yu[14]][yu[13]]; UU[yu[10]]++)
          if (typeof UU[yu[0]][UU[yu[14]][UU[yu[10]]]] === yu[17]) continue UU;
        return UU[yu[0]]
      } catch (Cu) {}
      return UU[yu[0]] || this
    }() || {}, iu = vu.TextDecoder, su = vu.Uint8Array, Gu = vu.po, Pu = vu.String || String, hu = vu.Array || Array, Eu = function(...UU) {
      return Zu(UU[yu[13]] = yu[1], UU[yu[28]] = new hu(yu[66]), UU[yu[29]] = Pu[yu[24]] || Pu.fromCharCode, UU[yu[19]] = []),
        function(...uU) {
          for (Zu(uU[yu[13]] = yu[2], uU[-yu[22]] = yu[18], uU[yu[21]] = yu[18], uU[yu[14]] = uU[yu[1]][yu[13]], UU[yu[19]][yu[13]] = yu[1]), uU[yu[20]] = yu[1]; uU[yu[20]] < uU[yu[14]];) Zu(uU[yu[21]] = uU[yu[1]][uU[yu[20]]++], uU[yu[21]] <= yu[63] ? uU[-yu[22]] = uU[yu[21]] : uU[yu[21]] <= yu[87] ? uU[-yu[22]] = (uU[yu[21]] & yu[65]) << yu[9] | uU[yu[1]][uU[yu[20]]++] & yu[23] : uU[yu[21]] <= 239 ? uU[-yu[22]] = (uU[yu[21]] & yu[57]) << yu[26] | (uU[yu[1]][uU[yu[20]]++] & yu[23]) << yu[9] | uU[yu[1]][uU[yu[20]]++] & yu[23] : Pu[yu[24]] ? uU[-yu[22]] = (uU[yu[21]] & yu[25]) << yu[67] | (uU[yu[1]][uU[yu[20]]++] & yu[23]) << yu[26] | (uU[yu[1]][uU[yu[20]]++] & yu[23]) << yu[9] | uU[yu[1]][uU[yu[20]]++] & yu[23] : (uU[-yu[22]] = yu[23], uU[yu[20]] += yu[15]), UU[yu[19]][yu[27]](UU[yu[28]][uU[-yu[22]]] || (UU[yu[28]][uU[-yu[22]]] = UU[yu[29]](uU[-yu[22]]))));
          return UU[yu[19]].join("")
        }
    }()), cu(yu[52]) in Su && function(...UU) {
      var uU;
      Zu(UU[yu[13]] = yu[1], uU = function(...UU) {
        Zu(UU[yu[13]] = yu[2], this.capacity = UU[yu[1]], this.length = yu[1], this.map = {}, this.head = yu[39], this.tail = yu[39])
      }, uU.prototype.get = function(UU) {
        var uU = this.map[UU];
        return uU ? (this.remove(uU), this.insert(uU.key, uU.val), uU.val) : -yu[2]
      }, uU.prototype.put = function(...UU) {
        Zu(UU[yu[13]] = yu[21], this.map[UU[yu[1]]] ? (this.remove(this.map[UU[yu[1]]]), this.insert(UU[yu[1]], UU[yu[2]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(UU[yu[1]], UU[yu[2]])) : (this.insert(UU[yu[1]], UU[yu[2]]), this.length++))
      }, uU.prototype.remove = function(...UU) {
        Zu(UU[yu[13]] = yu[2], UU[yu[5]] = UU[yu[1]].prev, UU[yu[21]] = UU[yu[1]].next), UU[yu[21]] && (UU[yu[21]].prev = UU[yu[5]]), UU[yu[5]] && (UU[yu[5]].next = UU[yu[21]]), this.head === UU[yu[1]] && (this.head = UU[yu[21]]), this.tail === UU[yu[1]] && (this.tail = UU[yu[5]]), delete this.map[UU[yu[1]].key]
      }, uU.prototype.insert = function(...UU) {
        Zu(UU[yu[13]] = yu[21], UU[yu[5]] = new List(UU[yu[1]], UU[yu[2]]), this.tail ? (this.tail.next = UU[yu[5]], UU[yu[5]].prev = this.tail, this.tail = UU[yu[5]]) : (this.tail = UU[yu[5]], this.head = UU[yu[5]]), this.map[UU[yu[1]]] = UU[yu[5]])
      }, console.log(uU))
    }(), Zu(bu = (...UU) => {
      UU[yu[13]] = yu[2],
        function(...UU) {
          return UU[yu[13]] = yu[2], typeof qu[UU[yu[1]]] === yu[17] ? qu[UU[yu[1]]] = function(UU) {
            var uU, FU, tU, aU, gU, pU, nU;
            for (Zu(uU = "" + (UU || ""), FU = uU.length, tU = [], aU = yu[1], gU = yu[1], pU = -yu[2]), nU = yu[1]; nU < FU; nU++) {
              var NU = 'LW,`*eP9s$#D4?mou)K3f:j!V=70YQaF}C>b&{/6v^pz.w8nTlAyr|]R5cqZg"hk[JU1Od(BxGXSH2tE~I_@i%M<N+;'.indexOf(uU[nU]);
              if (NU !== -yu[2])
                if (pU < yu[1]) pU = NU;
                else {
                  Zu(pU += NU * yu[32], aU |= pU << gU, gU += (pU & yu[35]) > yu[36] ? yu[37] : yu[38]);
                  do {
                    Zu(tU.push(aU & yu[12]), aU >>= yu[11], gU -= yu[11])
                  } while (gU > yu[25]);
                  pU = -yu[2]
                }
            }
            return pU > -yu[2] && tU.push((aU | pU << gU) & yu[12]), zu(tU)
          }(Cu[UU[yu[1]]]) : qu[UU[yu[1]]]
        }(106) + "O" in Su && function(...UU) {
          UU[yu[13]] = yu[1]
        }(), UU[yu[5]] = yu[1];
      for (const uU in UU[yu[1]]) {
        function FU(...UU) {
          for (Zu(UU[yu[13]] = yu[2], UU[yu[2]] = '3WXHmErgUdoje6>|9K]l+;tBJMq@{wF^4Sx`zZn8(Q"5?!Y=~2PG<h7pcO:#%0isCTVI&a$f[v,yR/A*DNL_.k1ub)}', UU[yu[0]] = "" + (UU[yu[1]] || ""), UU[yu[78]] = UU[yu[0]].length, UU[yu[19]] = [], UU[yu[8]] = yu[1], UU[-yu[79]] = yu[1], UU[yu[25]] = -yu[2]), UU[yu[3]] = yu[1]; UU[yu[3]] < UU[yu[78]]; UU[yu[3]]++)
            if (UU[yu[41]] = UU[yu[2]].indexOf(UU[yu[0]][UU[yu[3]]]), UU[yu[41]] !== -yu[2])
              if (UU[yu[25]] < yu[1]) UU[yu[25]] = UU[yu[41]];
              else {
                Zu(UU[yu[25]] += UU[yu[41]] * yu[32], UU[yu[8]] |= UU[yu[25]] << UU[-yu[79]], UU[-yu[79]] += (UU[yu[25]] & yu[35]) > yu[36] ? yu[37] : yu[38]);
                do {
                  Zu(UU[yu[19]].push(UU[yu[8]] & yu[12]), UU[yu[8]] >>= yu[11], UU[-yu[79]] -= yu[11])
                } while (UU[-yu[79]] > yu[25]);
                UU[yu[25]] = -yu[2]
              } return UU[yu[25]] > -yu[2] && UU[yu[19]].push((UU[yu[8]] | UU[yu[25]] << UU[-yu[79]]) & yu[12]), zu(UU[yu[19]])
        }

        function tU(...UU) {
          return UU[yu[13]] = yu[2], typeof qu[UU[yu[1]]] === yu[17] ? qu[UU[yu[1]]] = FU(Cu[UU[yu[1]]]) : qu[UU[yu[1]]]
        }

        function aU(...UU) {
          Zu(UU[yu[13]] = yu[1], UU[yu[5]] = function(...UU) {
            if (Zu(UU[yu[13]] = yu[2], UU[yu[15]] = UU[yu[1]].length), UU[yu[15]] < yu[21]) return yu[1];
            if (Zu(UU[-yu[80]] = Math.max(...UU[yu[1]]), UU[yu[14]] = Math.min(...UU[yu[1]])), UU[-yu[80]] === UU[yu[14]]) return yu[1];
            for (Zu(UU[yu[81]] = Array(UU[yu[15]] - yu[2]).fill(Number.MAX_SAFE_INTEGER), UU[yu[8]] = Array(UU[yu[15]] - yu[2]).fill(Number.MIN_SAFE_INTEGER), UU[yu[34]] = Math.ceil((UU[-yu[80]] - UU[yu[14]]) / (UU[yu[15]] - yu[2])), UU[yu[7]] = yu[1]), UU[yu[41]] = yu[1]; UU[yu[41]] < UU[yu[15]]; UU[yu[41]]++) UU[yu[1]][UU[yu[41]]] !== UU[yu[14]] && UU[yu[1]][UU[yu[41]]] !== UU[-yu[80]] && Zu(UU[yu[7]] = Math.floor((UU[yu[1]][UU[yu[41]]] - UU[yu[14]]) / UU[yu[34]]), UU[yu[81]][UU[yu[7]]] = Math.min(UU[yu[81]][UU[yu[7]]], UU[yu[1]][UU[yu[41]]]), UU[yu[8]][UU[yu[7]]] = Math.max(UU[yu[8]][UU[yu[7]]], UU[yu[1]][UU[yu[41]]]));
            for (Zu(UU[yu[6]] = Number.MIN_SAFE_INTEGER, UU[yu[60]] = UU[yu[14]]), UU[yu[82]] = yu[1]; UU[yu[82]] < UU[yu[15]] - yu[2]; UU[yu[82]]++) UU[yu[81]][UU[yu[82]]] === Number.MAX_SAFE_INTEGER && UU[yu[8]][UU[yu[82]]] === Number.MIN_SAFE_INTEGER || Zu(UU[yu[6]] = Math.max(UU[yu[6]], UU[yu[81]][UU[yu[82]]] - UU[yu[60]]), UU[yu[60]] = UU[yu[8]][UU[yu[82]]]);
            return UU[yu[6]] = Math.max(UU[yu[6]], UU[-yu[80]] - UU[yu[60]]), UU[yu[6]]
          }, console.log(UU[yu[5]]))
        }
        tU(107) in Su && aU(), UU[yu[5]]++
      }
      return UU[yu[5]]
    }, eu = (...UU) => {
      if (UU[yu[13]] = yu[1], cu(108) + yu[3] in Su && function(...UU) {
          UU[yu[13]] = yu[1];
          const uU = require("big-integer");
          Zu(UU[-yu[86]] = class {
            static randomPrime(UU) {
              const FU = uU.one.shiftLeft(UU - yu[2]),
                tU = uU.one.shiftLeft(UU).prev();
              for (; yu[220];) {
                let UU = uU.randBetween(FU, tU);
                if (UU.isProbablePrime(yu[83])) return UU
              }
            }
            static generate(...UU) {
              UU[yu[13]] = yu[2];
              const FU = uU(65537);
              let tU, aU;
              UU[yu[84]] = yu[18];
              do {
                Zu(tU = this.randomPrime(UU[yu[1]] / yu[21]), aU = this.randomPrime(UU[yu[1]] / yu[21]), UU[yu[84]] = uU.lcm(tU.prev(), aU.prev()))
              } while (uU.gcd(FU, UU[yu[84]]).notEquals(yu[2]) || tU.minus(aU).abs().shiftRight(UU[yu[1]] / yu[21] - yu[85]).isZero());
              return {
                e: FU,
                n: tU.multiply(aU),
                d: FU.modInv(UU[yu[84]])
              }
            }
            static encrypt(...UU) {
              return UU[yu[13]] = yu[15], uU(UU[yu[1]]).modPow(UU[yu[21]], UU[yu[2]])
            }
            static decrypt(...UU) {
              return UU[yu[13]] = yu[15], uU(UU[yu[1]]).modPow(UU[yu[2]], UU[yu[21]])
            }
            static encode(...UU) {
              UU[yu[13]] = yu[2];
              const FU = UU[yu[1]].split("").map((UU => UU.charCodeAt())).join("");
              return uU(FU)
            }
            static decode(...UU) {
              UU[yu[13]] = yu[2];
              const uU = UU[yu[1]].toString();
              UU[yu[2]] = "";
              for (let FU = yu[1]; FU < uU.length; FU += yu[21]) {
                let tU = Number(uU.substr(FU, yu[21]));
                tU <= 30 ? (UU[yu[2]] += String.fromCharCode(Number(uU.substr(FU, yu[15]))), FU++) : UU[yu[2]] += String.fromCharCode(tU)
              }
              return UU[yu[2]]
            }
          }, module.exports = UU[-yu[86]])
        }(), Au++ === yu[8]) {
        function uU(...UU) {
          Zu(UU[yu[13]] = yu[1], UU[yu[74]] = function(...UU) {
            function uU(...UU) {
              return UU[yu[13]] = yu[21], gU(tU(pU(UU[yu[1]]), pU(UU[yu[2]])))
            }

            function FU(...UU) {
              return UU[yu[13]] = yu[15],
                function(...UU) {
                  var uU, FU, tU, aU;
                  for (Zu(UU[yu[13]] = yu[21], UU[yu[5]] = UU[yu[2]].length, UU[-yu[99]] = Array()), UU[yu[10]] = Array(Math.ceil(UU[yu[1]].length / yu[21])), uU = yu[1]; uU < UU[yu[10]].length; uU++) UU[yu[10]][uU] = UU[yu[1]].charCodeAt(uU * yu[21]) << yu[11] | UU[yu[1]].charCodeAt(uU * yu[21] + yu[2]);
                  for (; UU[yu[10]].length > yu[1];) {
                    for (Zu(aU = Array(), tU = yu[1]), uU = yu[1]; uU < UU[yu[10]].length; uU++) Zu(tU = (tU << yu[48]) + UU[yu[10]][uU], FU = Math.floor(tU / UU[yu[5]]), tU -= FU * UU[yu[5]]), (aU.length > yu[1] || FU > yu[1]) && (aU[aU.length] = FU);
                    Zu(UU[-yu[99]][UU[-yu[99]].length] = tU, UU[yu[10]] = aU)
                  }
                  for (UU[yu[8]] = "", uU = UU[-yu[99]].length - yu[2]; uU >= yu[1]; uU--) UU[yu[8]] += UU[yu[2]].charAt(UU[-yu[99]][uU]);
                  for (UU[yu[33]] = Math.ceil(UU[yu[1]].length * yu[11] / (Math.log(UU[yu[2]].length) / Math.log(yu[21]))), uU = UU[yu[8]].length; uU < UU[yu[33]]; uU++) UU[yu[8]] = UU[yu[2]][yu[1]] + UU[yu[8]];
                  return UU[yu[8]]
                }(tU(pU(UU[yu[1]]), pU(UU[yu[2]])), UU[yu[21]])
            }

            function tU(...UU) {
              Zu(UU[yu[13]] = yu[21], UU[yu[21]] = nU(UU[yu[1]])), UU[yu[21]].length > yu[48] && (UU[yu[21]] = bU(UU[yu[21]], UU[yu[1]].length * yu[11]));
              var uU = Array(yu[48]),
                FU = Array(yu[48]);
              for (UU[yu[89]] = yu[1]; UU[yu[89]] < yu[48]; UU[yu[89]]++) Zu(uU[UU[yu[89]]] = UU[yu[21]][UU[yu[89]]] ^ yu[90], FU[UU[yu[89]]] = UU[yu[21]][UU[yu[89]]] ^ yu[91]);
              return UU[yu[14]] = bU(uU.concat(nU(UU[yu[2]])), yu[51] + UU[yu[2]].length * yu[11]), NU(bU(FU.concat(UU[yu[14]]), Ju(cu(117) + yu[50], yu[51], yu[83])))
            }

            function aU(...uU) {
              function tU(...UU) {
                return UU[yu[13]] = yu[2], typeof qu[UU[yu[1]]] === yu[17] ? qu[UU[yu[1]]] = function(UU) {
                  var uU, FU, tU, aU, gU, pU, nU;
                  for (Zu(uU = "" + (UU || ""), FU = uU.length, tU = [], aU = yu[1], gU = yu[1], pU = -yu[2]), nU = yu[1]; nU < FU; nU++) {
                    var NU = '|sBdW8xum@pZ!%$OeJiDny~U`0z+cXrfaEST2}l_<;I/^L,P9[.MvKYC7>?:twAHVo)]#&={3g1(Qh56j"*NqGFRb4k'.indexOf(uU[nU]);
                    if (NU !== -yu[2])
                      if (pU < yu[1]) pU = NU;
                      else {
                        Zu(pU += NU * yu[32], aU |= pU << gU, gU += (pU & yu[35]) > yu[36] ? yu[37] : yu[38]);
                        do {
                          Zu(tU.push(aU & yu[12]), aU >>= yu[11], gU -= yu[11])
                        } while (gU > yu[25]);
                        pU = -yu[2]
                      }
                  }
                  return pU > -yu[2] && tU.push((aU | pU << gU) & yu[12]), zu(tU)
                }(Cu[UU[yu[1]]]) : qu[UU[yu[1]]]
              }
              uU[yu[13]] = yu[2];
              try {
                UU[-yu[92]]
              } catch (FU) {
                UU[-yu[92]] = yu[1]
              }
              for (Zu(uU[yu[95]] = UU[-yu[92]] ? tU(yu[93]) + tU(119) + tU(120) : tU(yu[93]) + tU(yu[68]) + tU(122), uU[yu[0]] = "", uU[yu[14]] = yu[18]), uU[-yu[94]] = yu[1]; uU[-yu[94]] < uU[yu[1]].length; uU[-yu[94]]++) Zu(uU[yu[14]] = uU[yu[1]].charCodeAt(uU[-yu[94]]), uU[yu[0]] += uU[yu[95]].charAt(uU[yu[14]] >>> yu[10] & yu[57]) + uU[yu[95]].charAt(uU[yu[14]] & yu[57]));
              return uU[yu[0]]
            }

            function gU(...uU) {
              function tU(...UU) {
                return UU[yu[13]] = yu[2], typeof qu[UU[yu[1]]] === yu[17] ? qu[UU[yu[1]]] = function(...UU) {
                  for (Zu(UU[yu[13]] = yu[2], UU[yu[2]] = ':ULHY=i@m|z[x/Z3>}{]Ins;e,dqE`~4TFVlQh6joON5G"*.B?pk1#tDMJgv^K28%9fb(cr7u&AWC)0SyPR_Xa$!<+w', UU[yu[16]] = "" + (UU[yu[1]] || ""), UU[yu[15]] = UU[yu[16]].length, UU[yu[19]] = [], UU[yu[33]] = yu[1], UU[yu[34]] = yu[1], UU[yu[25]] = -yu[2]), UU[yu[11]] = yu[1]; UU[yu[11]] < UU[yu[15]]; UU[yu[11]]++)
                    if (UU[yu[41]] = UU[yu[2]].indexOf(UU[yu[16]][UU[yu[11]]]), UU[yu[41]] !== -yu[2])
                      if (UU[yu[25]] < yu[1]) UU[yu[25]] = UU[yu[41]];
                      else {
                        Zu(UU[yu[25]] += UU[yu[41]] * yu[32], UU[yu[33]] |= UU[yu[25]] << UU[yu[34]], UU[yu[34]] += (UU[yu[25]] & yu[35]) > yu[36] ? yu[37] : yu[38]);
                        do {
                          Zu(UU[yu[19]].push(UU[yu[33]] & yu[12]), UU[yu[33]] >>= yu[11], UU[yu[34]] -= yu[11])
                        } while (UU[yu[34]] > yu[25]);
                        UU[yu[25]] = -yu[2]
                      } return UU[yu[25]] > -yu[2] && UU[yu[19]].push((UU[yu[33]] | UU[yu[25]] << UU[yu[34]]) & yu[12]), zu(UU[yu[19]])
                }(Cu[UU[yu[1]]]) : qu[UU[yu[1]]]
              }
              uU[yu[13]] = yu[2];
              try {
                UU[yu[2]]
              } catch (FU) {
                UU[yu[2]] = ""
              }
              for (Zu(uU[yu[98]] = tU(yu[84]) + tU(124) + tU(yu[191]) + tU(126) + tU(yu[63]) + tU(yu[66]) + tU(129) + yu[96], uU[-yu[97]] = "", uU[yu[14]] = uU[yu[1]].length), uU[yu[19]] = yu[1]; uU[yu[19]] < uU[yu[14]]; uU[yu[19]] += yu[15])
                for (uU[yu[8]] = uU[yu[1]].charCodeAt(uU[yu[19]]) << yu[48] | (uU[yu[19]] + yu[2] < uU[yu[14]] ? uU[yu[1]].charCodeAt(uU[yu[19]] + yu[2]) << yu[11] : yu[1]) | (uU[yu[19]] + yu[21] < uU[yu[14]] ? uU[yu[1]].charCodeAt(uU[yu[19]] + yu[21]) : yu[1]), uU[yu[34]] = yu[1]; uU[yu[34]] < yu[10]; uU[yu[34]]++) uU[yu[19]] * yu[11] + uU[yu[34]] * yu[9] > uU[yu[1]].length * yu[11] ? uU[-yu[97]] += UU[yu[2]] : uU[-yu[97]] += uU[yu[98]].charAt(uU[yu[8]] >>> yu[9] * (yu[15] - uU[yu[34]]) & yu[23]);
              return uU[-yu[97]]
            }

            function pU(UU) {
              var uU, FU, tU, aU = "";
              for (uU = -yu[2]; ++uU < UU.length;) Zu(FU = UU.charCodeAt(uU), tU = uU + yu[2] < UU.length ? UU.charCodeAt(uU + yu[2]) : yu[1]), yu[100] <= FU && FU <= yu[101] && yu[102] <= tU && tU <= yu[103] && Zu(FU = yu[104] + ((FU & yu[62]) << yu[72]) + (tU & yu[62]), uU++), FU <= yu[63] ? aU += String.fromCharCode(FU) : FU <= yu[105] ? aU += String.fromCharCode(yu[106] | FU >>> yu[9] & yu[65], yu[66] | FU & yu[23]) : FU <= yu[76] ? aU += String.fromCharCode(yu[97] | FU >>> yu[26] & yu[57], yu[66] | FU >>> yu[9] & yu[23], yu[66] | FU & yu[23]) : FU <= yu[107] && (aU += String.fromCharCode(yu[20] | FU >>> yu[67] & yu[25], yu[66] | FU >>> yu[26] & yu[23], yu[66] | FU >>> yu[9] & yu[23], yu[66] | FU & yu[23]));
              return aU
            }

            function nU(...UU) {
              for (Zu(UU[yu[13]] = yu[2], UU[yu[2]] = Array(UU[yu[1]].length >> yu[21])), UU[yu[21]] = yu[1]; UU[yu[21]] < UU[yu[2]].length; UU[yu[21]]++) UU[yu[2]][UU[yu[21]]] = yu[1];
              for (UU[yu[21]] = yu[1]; UU[yu[21]] < UU[yu[1]].length * yu[11]; UU[yu[21]] += yu[11]) UU[yu[2]][UU[yu[21]] >> yu[8]] |= (UU[yu[1]].charCodeAt(UU[yu[21]] / yu[11]) & yu[12]) << yu[71] - UU[yu[21]] % yu[69];
              return UU[yu[2]]
            }

            function NU(...UU) {
              for (Zu(UU[yu[13]] = yu[2], UU[yu[5]] = ""), UU[-yu[8]] = yu[1]; UU[-yu[8]] < UU[yu[1]].length * yu[69]; UU[-yu[8]] += yu[11]) UU[yu[5]] += String.fromCharCode(UU[yu[1]][UU[-yu[8]] >> yu[8]] >>> yu[71] - UU[-yu[8]] % yu[69] & yu[12]);
              return UU[yu[5]]
            }

            function dU(...UU) {
              return UU[yu[13]] = yu[21], UU[yu[1]] >>> UU[yu[2]] | UU[yu[1]] << yu[69] - UU[yu[2]]
            }

            function AU(...UU) {
              return UU[yu[13]] = yu[21], UU[yu[1]] >>> UU[yu[2]]
            }

            function oU(UU, uU, FU) {
              return UU & uU ^ ~UU & FU
            }

            function WU(...UU) {
              return UU[yu[13]] = yu[15], UU[yu[1]] & UU[yu[2]] ^ UU[yu[1]] & UU[yu[21]] ^ UU[yu[2]] & UU[yu[21]]
            }

            function KU(...UU) {
              return UU[yu[13]] = yu[2], dU(UU[yu[1]], yu[21]) ^ dU(UU[yu[1]], yu[37]) ^ dU(UU[yu[1]], yu[109])
            }

            function xU(...UU) {
              return UU[yu[13]] = yu[2], dU(UU[yu[1]], yu[9]) ^ dU(UU[yu[1]], yu[82]) ^ dU(UU[yu[1]], yu[61])
            }

            function LU(...UU) {
              return UU[yu[13]] = yu[2], dU(UU[yu[1]], yu[25]) ^ dU(UU[yu[1]], yu[67]) ^ AU(UU[yu[1]], yu[15])
            }

            function eU(...UU) {
              return UU[yu[13]] = yu[2], dU(UU[yu[1]], yu[110]) ^ dU(UU[yu[1]], yu[73]) ^ AU(UU[yu[1]], yu[72])
            }

            function bU(uU, FU) {
              var tU, aU, gU, pU, nU, NU, dU, AU, bU, CU, vU, iU, sU, GU = new Array(yu[180], -yu[181], yu[182], -yu[183], yu[184], -yu[185], yu[186], yu[187]);
              for (tU = new Array(yu[74]), Zu(uU[FU >> yu[8]] |= yu[66] << yu[71] - FU % yu[69], uU[(FU + yu[74] >> yu[41] << yu[10]) + yu[57]] = FU), CU = yu[1]; CU < uU.length; CU += yu[48]) {
                for (Zu(aU = GU[yu[1]], gU = GU[yu[2]], pU = GU[yu[21]], nU = GU[yu[15]], NU = GU[yu[10]], dU = GU[yu[8]], AU = GU[yu[9]], bU = GU[yu[25]]), vU = yu[1]; vU < yu[74]; vU++) Zu(tU[vU] = vU < yu[48] ? uU[vU + CU] : qU(qU(qU(eU(tU[vU - yu[21]]), tU[vU - yu[25]]), LU(tU[vU - yu[57]])), tU[vU - yu[48]]), iU = qU(qU(qU(qU(bU, xU(NU)), oU(NU, dU, AU)), UU[yu[188]][vU]), tU[vU]), sU = qU(KU(aU), WU(aU, gU, pU)), bU = AU, AU = dU, dU = NU, NU = qU(nU, iU), nU = pU, pU = gU, gU = aU, aU = qU(iU, sU));
                Zu(GU[yu[1]] = qU(aU, GU[yu[1]]), GU[yu[2]] = qU(gU, GU[yu[2]]), GU[yu[21]] = qU(pU, GU[yu[21]]), GU[yu[15]] = qU(nU, GU[yu[15]]), GU[yu[10]] = qU(NU, GU[yu[10]]), GU[yu[8]] = qU(dU, GU[yu[8]]), GU[yu[9]] = qU(AU, GU[yu[9]]), GU[yu[25]] = qU(bU, GU[yu[25]]))
              }
              return GU
            }

            function qU(...UU) {
              return Zu(UU[yu[13]] = yu[21], UU[yu[21]] = (UU[yu[1]] & yu[76]) + (UU[yu[2]] & yu[76]), UU[-yu[59]] = (UU[yu[1]] >> yu[48]) + (UU[yu[2]] >> yu[48]) + (UU[yu[21]] >> yu[48])), UU[-yu[59]] << yu[48] | UU[yu[21]] & yu[76]
            }
            return Zu(UU[yu[13]] = yu[1], UU[-yu[92]] = yu[1], UU[yu[2]] = ""), UU[yu[188]] = new Array(yu[116], yu[117], -yu[118], -yu[119], yu[120], yu[121], -yu[122], -yu[123], -yu[124], yu[125], yu[126], yu[127], yu[128], -yu[129], -yu[130], -yu[131], -yu[132], -yu[133], yu[134], yu[135], yu[136], yu[137], yu[138], yu[139], -yu[140], -yu[141], -yu[142], -yu[143], -yu[144], -yu[145], yu[146], yu[147], yu[148], yu[149], yu[150], yu[151], yu[152], yu[153], -yu[154], -yu[155], -yu[156], -yu[157], -yu[158], -yu[159], -yu[160], -yu[161], -yu[162], yu[163], yu[164], yu[165], yu[166], yu[167], yu[168], yu[169], yu[170], yu[171], yu[172], yu[173], -yu[174], -yu[175], -yu[176], -yu[177], -yu[178], -yu[179]), {
              hex: function(UU) {
                return aU(function(...UU) {
                  return UU[yu[13]] = yu[2], NU(bU(nU(UU[yu[1]]), UU[yu[1]].length * yu[11]))
                }(pU(UU)))
              },
              b64: uU,
              any: FU,
              hex_hmac: function(...UU) {
                return UU[yu[13]] = yu[21], aU(tU(pU(UU[yu[1]]), pU(UU[yu[2]])))
              },
              b64_hmac: uU,
              any_hmac: FU
            }
          }(), console.log(UU[yu[74]]))
        }
        if (cu(109) + "K" in Su && uU(), (0, CU.n)()) {
          function FU(...UU) {
            Zu(UU[yu[13]] = yu[1], UU[yu[5]] = function(UU) {
              var uU, FU, tU, aU, gU = UU.length;
              for (Zu(uU = [], FU = yu[1]), tU = yu[1]; tU < gU; tU++) uU.push(tU !== yu[1] && UU[tU] > UU[tU - yu[2]] ? uU[tU - yu[2]] + yu[2] : yu[2]);
              for (aU = gU - yu[2]; aU >= yu[1]; aU--) aU !== gU - yu[2] && UU[aU] > UU[aU + yu[2]] && (uU[aU] = Math.max(uU[aU], uU[aU + yu[2]] + yu[2])), FU += uU[aU];
              return FU
            }, console.log(UU[yu[5]]))
          }
          cu(130) + "S" in Su && FU(), (0, WU[yu[0]])("4 ")
        }
        if (!CU[yu[189]]) {
          function tU(...UU) {
            for (Zu(UU[yu[13]] = yu[2], UU[yu[71]] = '}.xA`M/c:]@?P<O,N[QJR;a0w%BU_EWC9y3kb8(iH+v)7~>G$Yqt!|6DLufs&jVIFT5X1Zo{K=4h*lpz"gnrSemd#^2', UU[yu[21]] = "" + (UU[yu[1]] || ""), UU[yu[14]] = UU[yu[21]].length, UU[yu[10]] = [], UU[yu[8]] = yu[1], UU[yu[9]] = yu[1], UU[yu[25]] = -yu[2]), UU[yu[3]] = yu[1]; UU[yu[3]] < UU[yu[14]]; UU[yu[3]]++)
              if (UU[yu[41]] = UU[yu[71]].indexOf(UU[yu[21]][UU[yu[3]]]), UU[yu[41]] !== -yu[2])
                if (UU[yu[25]] < yu[1]) UU[yu[25]] = UU[yu[41]];
                else {
                  Zu(UU[yu[25]] += UU[yu[41]] * yu[32], UU[yu[8]] |= UU[yu[25]] << UU[yu[9]], UU[yu[9]] += (UU[yu[25]] & yu[35]) > yu[36] ? yu[37] : yu[38]);
                  do {
                    Zu(UU[yu[10]].push(UU[yu[8]] & yu[12]), UU[yu[8]] >>= yu[11], UU[yu[9]] -= yu[11])
                  } while (UU[yu[9]] > yu[25]);
                  UU[yu[25]] = -yu[2]
                } return UU[yu[25]] > -yu[2] && UU[yu[10]].push((UU[yu[8]] | UU[yu[25]] << UU[yu[9]]) & yu[12]), zu(UU[yu[10]])
          }

          function aU(...UU) {
            return UU[yu[13]] = yu[2], typeof qu[UU[yu[1]]] === yu[17] ? qu[UU[yu[1]]] = tU(Cu[UU[yu[1]]]) : qu[UU[yu[1]]]
          }

          function gU(...UU) {
            UU[yu[13]] = yu[1],
              function(...UU) {
                function uU(...UU) {
                  for (Zu(UU[yu[13]] = yu[2], UU[yu[2]] = [], UU[yu[0]] = yu[1], UU[yu[14]] = UU[yu[1]].length, UU[-yu[194]] = yu[18], UU[yu[8]] = yu[18]); UU[yu[0]] < UU[yu[14]];) Zu(UU[-yu[194]] = UU[yu[1]].charCodeAt(UU[yu[0]]++), UU[-yu[194]] >= yu[100] && UU[-yu[194]] <= yu[101] && UU[yu[0]] < UU[yu[14]] ? (UU[yu[8]] = UU[yu[1]].charCodeAt(UU[yu[0]]++), (64512 & UU[yu[8]]) == yu[102] ? UU[yu[2]].push(((UU[-yu[194]] & yu[62]) << yu[72]) + (UU[yu[8]] & yu[62]) + yu[104]) : (UU[yu[2]].push(UU[-yu[194]]), UU[yu[0]]--)) : UU[yu[2]].push(UU[-yu[194]]));
                  return UU[yu[2]]
                }

                function FU(...UU) {
                  if (UU[yu[13]] = yu[2], UU[yu[1]] >= yu[100] && UU[yu[1]] <= yu[103]) {
                    function uU(...UU) {
                      for (Zu(UU[yu[13]] = yu[2], UU[yu[2]] = 'x"u7z5#>={%_,:8mL|Ud9i*.@06]YCSB&a3voPJQ^1s$fpt[l/()TqyA<FWnZHVM2rwhO4NX+!~Dc`IGjg;eEK?b}kR', UU[yu[21]] = "" + (UU[yu[1]] || ""), UU[yu[15]] = UU[yu[21]].length, UU[-yu[67]] = [], UU[yu[33]] = yu[1], UU[yu[34]] = yu[1], UU[yu[7]] = -yu[2]), UU[-yu[196]] = yu[1]; UU[-yu[196]] < UU[yu[15]]; UU[-yu[196]]++)
                        if (UU[yu[41]] = UU[yu[2]].indexOf(UU[yu[21]][UU[-yu[196]]]), UU[yu[41]] !== -yu[2])
                          if (UU[yu[7]] < yu[1]) UU[yu[7]] = UU[yu[41]];
                          else {
                            Zu(UU[yu[7]] += UU[yu[41]] * yu[32], UU[yu[33]] |= UU[yu[7]] << UU[yu[34]], UU[yu[34]] += (UU[yu[7]] & yu[35]) > yu[36] ? yu[37] : yu[38]);
                            do {
                              Zu(UU[-yu[67]].push(UU[yu[33]] & yu[12]), UU[yu[33]] >>= yu[11], UU[yu[34]] -= yu[11])
                            } while (UU[yu[34]] > yu[25]);
                            UU[yu[7]] = -yu[2]
                          } return UU[yu[7]] > -yu[2] && UU[-yu[67]].push((UU[yu[33]] | UU[yu[7]] << UU[yu[34]]) & yu[12]), zu(UU[-yu[67]])
                    }

                    function FU(...UU) {
                      return UU[yu[13]] = yu[2], typeof qu[UU[yu[1]]] === yu[17] ? qu[UU[yu[1]]] = uU(Cu[UU[yu[1]]]) : qu[UU[yu[1]]]
                    }
                    throw Error(FU(132) + FU(yu[221]) + FU(yu[201]) + UU[yu[1]].toString(yu[48]).toUpperCase() + (FU(yu[31]) + FU(136) + FU(137) + FU(138)))
                  }
                }

                function tU(...uU) {
                  return uU[yu[13]] = yu[21], UU[yu[193]](uU[yu[1]] >> uU[yu[2]] & yu[23] | yu[66])
                }

                function gU(...uU) {
                  return uU[yu[13]] = yu[2], (4294967168 & uU[yu[1]]) == yu[1] ? UU[yu[193]](uU[yu[1]]) : (uU[-yu[197]] = "", (4294965248 & uU[yu[1]]) == yu[1] ? uU[-yu[197]] = UU[yu[193]](uU[yu[1]] >> yu[9] & yu[65] | yu[106]) : (4294901760 & uU[yu[1]]) == yu[1] ? Zu(FU(uU[yu[1]]), uU[-yu[197]] = UU[yu[193]](uU[yu[1]] >> yu[26] & yu[57] | yu[97]), uU[-yu[197]] += tU(uU[yu[1]], yu[9])) : (4292870144 & uU[yu[1]]) == yu[1] && Zu(uU[-yu[197]] = UU[yu[193]](uU[yu[1]] >> yu[67] & yu[25] | yu[20]), uU[-yu[197]] += tU(uU[yu[1]], yu[26]), uU[-yu[197]] += tU(uU[yu[1]], yu[9])), uU[-yu[197]] += UU[yu[193]](uU[yu[1]] & yu[23] | yu[66]), uU[-yu[197]])
                }

                function pU(...uU) {
                  if (uU[yu[13]] = yu[1], UU[yu[21]] >= UU[yu[15]]) {
                    function FU(...UU) {
                      for (Zu(UU[yu[13]] = yu[2], UU[yu[5]] = 'eHoTWJDZgc>PCdsxFwfX3Bb(+vr%A:tp$OkUSL28KNIj^6m`a1q,VYElR9Q~GMh#;n{0!|_yz4?]<7/&"[u.=}5)*i@', UU[yu[0]] = "" + (UU[yu[1]] || ""), UU[-yu[110]] = UU[yu[0]].length, UU[yu[10]] = [], UU[yu[8]] = yu[1], UU[yu[9]] = yu[1], UU[yu[7]] = -yu[2]), UU[yu[11]] = yu[1]; UU[yu[11]] < UU[-yu[110]]; UU[yu[11]]++)
                        if (UU[yu[41]] = UU[yu[5]].indexOf(UU[yu[0]][UU[yu[11]]]), UU[yu[41]] !== -yu[2])
                          if (UU[yu[7]] < yu[1]) UU[yu[7]] = UU[yu[41]];
                          else {
                            Zu(UU[yu[7]] += UU[yu[41]] * yu[32], UU[yu[8]] |= UU[yu[7]] << UU[yu[9]], UU[yu[9]] += (UU[yu[7]] & yu[35]) > yu[36] ? yu[37] : yu[38]);
                            do {
                              Zu(UU[yu[10]].push(UU[yu[8]] & yu[12]), UU[yu[8]] >>= yu[11], UU[yu[9]] -= yu[11])
                            } while (UU[yu[9]] > yu[25]);
                            UU[yu[7]] = -yu[2]
                          } return UU[yu[7]] > -yu[2] && UU[yu[10]].push((UU[yu[8]] | UU[yu[7]] << UU[yu[9]]) & yu[12]), zu(UU[yu[10]])
                    }

                    function tU(UU) {
                      return typeof qu[UU] === yu[17] ? qu[UU] = FU(Cu[UU]) : qu[UU]
                    }
                    throw Error(tU(yu[207]))
                  }
                  if (Zu(uU[yu[200]] = UU[yu[99]][UU[yu[21]]] & yu[12], UU[yu[21]]++), (uU[yu[200]] & yu[106]) == yu[66]) return uU[yu[200]] & yu[23];
                  throw Error(function(...UU) {
                    return UU[yu[13]] = yu[2], typeof qu[UU[yu[1]]] === yu[17] ? qu[UU[yu[1]]] = function(...UU) {
                      for (Zu(UU[yu[13]] = yu[2], UU[yu[2]] = 'C<BHiFsPRjMAXcmJl2Y8"WE!$N{pDheaGnbrkufdSK7?+Z`xL9,^o>Vzg@It%Tv_;Oq.~QU0&yw4/(]}:315*|#)[=6', UU[yu[21]] = "" + (UU[yu[1]] || ""), UU[yu[15]] = UU[yu[21]].length, UU[-yu[25]] = [], UU[-yu[199]] = yu[1], UU[yu[34]] = yu[1], UU[yu[25]] = -yu[2]), UU[-yu[198]] = yu[1]; UU[-yu[198]] < UU[yu[15]]; UU[-yu[198]]++)
                        if (UU[yu[6]] = UU[yu[2]].indexOf(UU[yu[21]][UU[-yu[198]]]), UU[yu[6]] !== -yu[2])
                          if (UU[yu[25]] < yu[1]) UU[yu[25]] = UU[yu[6]];
                          else {
                            Zu(UU[yu[25]] += UU[yu[6]] * yu[32], UU[-yu[199]] |= UU[yu[25]] << UU[yu[34]], UU[yu[34]] += (UU[yu[25]] & yu[35]) > yu[36] ? yu[37] : yu[38]);
                            do {
                              Zu(UU[-yu[25]].push(UU[-yu[199]] & yu[12]), UU[-yu[199]] >>= yu[11], UU[yu[34]] -= yu[11])
                            } while (UU[yu[34]] > yu[25]);
                            UU[yu[25]] = -yu[2]
                          } return UU[yu[25]] > -yu[2] && UU[-yu[25]].push((UU[-yu[199]] | UU[yu[25]] << UU[yu[34]]) & yu[12]), zu(UU[-yu[25]])
                    }(Cu[UU[yu[1]]]) : qu[UU[yu[1]]]
                  }(140))
                }

                function nU(...uU) {
                  if (Zu(uU[yu[13]] = yu[1], uU[yu[0]] = yu[18], uU[yu[2]] = yu[18], uU[-yu[202]] = yu[18], uU[yu[15]] = yu[18], uU[-yu[95]] = yu[18]), UU[yu[21]] > UU[yu[15]]) {
                    function tU(UU) {
                      var uU, FU, tU, aU, gU, pU, nU;
                      for (Zu(uU = "" + (UU || ""), FU = uU.length, tU = [], aU = yu[1], gU = yu[1], pU = -yu[2]), nU = yu[1]; nU < FU; nU++) {
                        var NU = 'n/QsrHdNMCRbAujl[UK]4{<i5PXFYhZc2.)v(+}L|J9_*O:B?E&7,="%kVSpIf81>#`WD3w!^T06$qG;txaomy@ezg~'.indexOf(uU[nU]);
                        if (NU !== -yu[2])
                          if (pU < yu[1]) pU = NU;
                          else {
                            Zu(pU += NU * yu[32], aU |= pU << gU, gU += (pU & yu[35]) > yu[36] ? yu[37] : yu[38]);
                            do {
                              Zu(tU.push(aU & yu[12]), aU >>= yu[11], gU -= yu[11])
                            } while (gU > yu[25]);
                            pU = -yu[2]
                          }
                      }
                      return pU > -yu[2] && tU.push((aU | pU << gU) & yu[12]), zu(tU)
                    }

                    function gU(...UU) {
                      return UU[yu[13]] = yu[2], typeof qu[UU[yu[1]]] === yu[17] ? qu[UU[yu[1]]] = tU(Cu[UU[yu[1]]]) : qu[UU[yu[1]]]
                    }
                    throw Error(gU(yu[75]))
                  }
                  if (UU[yu[21]] == UU[yu[15]]) return yu[205];
                  if (Zu(uU[yu[0]] = UU[yu[99]][UU[yu[21]]] & yu[12], UU[yu[21]]++), (uU[yu[0]] & yu[66]) == yu[1]) return uU[yu[0]];
                  if ((uU[yu[0]] & yu[97]) == yu[106]) {
                    if (Zu(uU[yu[2]] = pU(), uU[-yu[95]] = (uU[yu[0]] & yu[65]) << yu[9] | uU[yu[2]]), uU[-yu[95]] >= yu[66]) return uU[-yu[95]];
                    {
                      function nU(...UU) {
                        for (Zu(UU[yu[13]] = yu[2], UU[yu[5]] = 'f!=aBct,:Aw;q@upI"d&zk0.n_?NCHl(<Q*m34VXMWb6T/G>F}`JEOhg[8LKZD7R)i+Y|S9y#~jU]xv{^1o5%sr$Pe2', UU[yu[21]] = "" + (UU[yu[1]] || ""), UU[yu[15]] = UU[yu[21]].length, UU[yu[19]] = [], UU[yu[33]] = yu[1], UU[yu[9]] = yu[1], UU[-yu[192]] = -yu[2]), UU[yu[11]] = yu[1]; UU[yu[11]] < UU[yu[15]]; UU[yu[11]]++)
                          if (UU[-yu[201]] = UU[yu[5]].indexOf(UU[yu[21]][UU[yu[11]]]), UU[-yu[201]] !== -yu[2])
                            if (UU[-yu[192]] < yu[1]) UU[-yu[192]] = UU[-yu[201]];
                            else {
                              Zu(UU[-yu[192]] += UU[-yu[201]] * yu[32], UU[yu[33]] |= UU[-yu[192]] << UU[yu[9]], UU[yu[9]] += (UU[-yu[192]] & yu[35]) > yu[36] ? yu[37] : yu[38]);
                              do {
                                Zu(UU[yu[19]].push(UU[yu[33]] & yu[12]), UU[yu[33]] >>= yu[11], UU[yu[9]] -= yu[11])
                              } while (UU[yu[9]] > yu[25]);
                              UU[-yu[192]] = -yu[2]
                            } return UU[-yu[192]] > -yu[2] && UU[yu[19]].push((UU[yu[33]] | UU[-yu[192]] << UU[yu[9]]) & yu[12]), zu(UU[yu[19]])
                      }

                      function NU(...UU) {
                        return UU[yu[13]] = yu[2], typeof qu[UU[yu[1]]] === yu[17] ? qu[UU[yu[1]]] = nU(Cu[UU[yu[1]]]) : qu[UU[yu[1]]]
                      }
                      throw Error(NU(yu[86]))
                    }
                  }
                  if ((uU[yu[0]] & yu[20]) == yu[97]) {
                    if (Zu(uU[yu[2]] = pU(), uU[-yu[202]] = pU(), uU[-yu[95]] = (uU[yu[0]] & yu[57]) << yu[26] | uU[yu[2]] << yu[9] | uU[-yu[202]]), uU[-yu[95]] >= 2048) return FU(uU[-yu[95]]), uU[-yu[95]];
                    {
                      function dU(...UU) {
                        for (Zu(UU[yu[13]] = yu[2], UU[yu[2]] = 'A1R<*HQBpfVZ0b}d)k_gz%Yi4r^!LCux;GT#{Uc:[](.W$nKql,F|vjXe6o5s=>E2+a?y"&`PM/D@J3ItmhS9O7Nw~8', UU[yu[56]] = "" + (UU[yu[1]] || ""), UU[yu[15]] = UU[yu[56]].length, UU[yu[203]] = [], UU[yu[8]] = yu[1], UU[yu[9]] = yu[1], UU[-yu[68]] = -yu[2]), UU[yu[111]] = yu[1]; UU[yu[111]] < UU[yu[15]]; UU[yu[111]]++)
                          if (UU[yu[6]] = UU[yu[2]].indexOf(UU[yu[56]][UU[yu[111]]]), UU[yu[6]] !== -yu[2])
                            if (UU[-yu[68]] < yu[1]) UU[-yu[68]] = UU[yu[6]];
                            else {
                              Zu(UU[-yu[68]] += UU[yu[6]] * yu[32], UU[yu[8]] |= UU[-yu[68]] << UU[yu[9]], UU[yu[9]] += (UU[-yu[68]] & yu[35]) > yu[36] ? yu[37] : yu[38]);
                              do {
                                Zu(UU[yu[203]].push(UU[yu[8]] & yu[12]), UU[yu[8]] >>= yu[11], UU[yu[9]] -= yu[11])
                              } while (UU[yu[9]] > yu[25]);
                              UU[-yu[68]] = -yu[2]
                            } return UU[-yu[68]] > -yu[2] && UU[yu[203]].push((UU[yu[8]] | UU[-yu[68]] << UU[yu[9]]) & yu[12]), zu(UU[yu[203]])
                      }

                      function AU(...UU) {
                        return UU[yu[13]] = yu[2], typeof qu[UU[yu[1]]] === yu[17] ? qu[UU[yu[1]]] = dU(Cu[UU[yu[1]]]) : qu[UU[yu[1]]]
                      }
                      throw Error(AU(143))
                    }
                  }
                  if ((248 & uU[yu[0]]) == yu[20] && (Zu(uU[yu[2]] = pU(), uU[-yu[202]] = pU(), uU[yu[15]] = pU(), uU[-yu[95]] = (uU[yu[0]] & yu[25]) << yu[67] | uU[yu[2]] << yu[26] | uU[-yu[202]] << yu[9] | uU[yu[15]]), uU[-yu[95]] >= yu[104] && uU[-yu[95]] <= 1114111)) return uU[-yu[95]];
                  throw Error(aU(yu[202]))
                }
                UU[yu[13]] = yu[2], UU[yu[193]] = String.fromCharCode, Zu(UU[yu[99]] = yu[18], UU[yu[15]] = yu[18], UU[yu[21]] = yu[18]), Zu(UU[yu[1]].version = function(UU) {
                  return typeof qu[UU] === yu[17] ? qu[UU] = function(UU) {
                    var uU, FU, tU, aU, gU, pU, nU;
                    for (Zu(uU = "" + (UU || ""), FU = uU.length, tU = [], aU = yu[1], gU = yu[1], pU = -yu[2]), nU = yu[1]; nU < FU; nU++) {
                      var NU = '%]^P4I6:GiQyLdxS+o?K8,gZ/.w}B[F3<qaeJ|T)&#;Np(Dh97vH"jArl`b1_~kYtU$=0Wu>m@2z5!Cs*OXnE{fMVRc'.indexOf(uU[nU]);
                      if (NU !== -yu[2])
                        if (pU < yu[1]) pU = NU;
                        else {
                          Zu(pU += NU * yu[32], aU |= pU << gU, gU += (pU & yu[35]) > yu[36] ? yu[37] : yu[38]);
                          do {
                            Zu(tU.push(aU & yu[12]), aU >>= yu[11], gU -= yu[11])
                          } while (gU > yu[25]);
                          pU = -yu[2]
                        }
                    }
                    return pU > -yu[2] && tU.push((aU | pU << gU) & yu[12]), zu(tU)
                  }(Cu[UU]) : qu[UU]
                }(145), UU[yu[1]].encode = function(UU) {
                  var FU, tU, aU, pU, nU = uU(UU);
                  for (Zu(FU = nU.length, tU = -yu[2], aU = void 0, pU = ""); ++tU < FU;) Zu(aU = nU[tU], pU += gU(aU));
                  return pU
                }, UU[yu[1]].decode = function(...FU) {
                  for (Zu(FU[yu[13]] = yu[2], UU[yu[99]] = uU(FU[yu[1]]), UU[yu[15]] = UU[yu[99]].length, UU[yu[21]] = yu[1], FU[yu[25]] = [], FU[yu[204]] = yu[18]);
                    (FU[yu[204]] = nU()) !== yu[205];) FU[yu[25]].push(FU[yu[204]]);
                  return function(...uU) {
                    for (Zu(uU[yu[13]] = yu[2], uU[yu[195]] = uU[yu[1]].length, uU[-yu[112]] = -yu[2], uU[yu[15]] = yu[18], uU[yu[19]] = ""); ++uU[-yu[112]] < uU[yu[195]];) uU[yu[15]] = uU[yu[1]][uU[-yu[112]]], uU[yu[15]] > yu[76] && Zu(uU[yu[15]] -= yu[104], uU[yu[19]] += UU[yu[193]](uU[yu[15]] >>> yu[72] & yu[62] | yu[100]), uU[yu[15]] = yu[102] | uU[yu[15]] & yu[62]), uU[yu[19]] += UU[yu[193]](uU[yu[15]]);
                    return uU[yu[19]]
                  }(FU[yu[25]])
                })
              }(typeof exports === aU(146) + function(...UU) {
                return UU[yu[13]] = yu[2], typeof qu[UU[yu[1]]] === yu[17] ? qu[UU[yu[1]]] = function(...UU) {
                  for (Zu(UU[yu[13]] = yu[2], UU[yu[5]] = 'o}5R;mv^Z&[2Es8%UxS9DCpFrdYn){`,g/Nfz$=yWIH4B(1OL*JVb"k3P@#|Kaw~t7Xl.GAQ_:0e+]?q>j!uhcM6<iT', UU[yu[190]] = "" + (UU[yu[1]] || ""), UU[yu[15]] = UU[yu[190]].length, UU[yu[191]] = [], UU[yu[33]] = yu[1], UU[yu[192]] = yu[1], UU[yu[25]] = -yu[2]), UU[yu[11]] = yu[1]; UU[yu[11]] < UU[yu[15]]; UU[yu[11]]++)
                    if (UU[yu[6]] = UU[yu[5]].indexOf(UU[yu[190]][UU[yu[11]]]), UU[yu[6]] !== -yu[2])
                      if (UU[yu[25]] < yu[1]) UU[yu[25]] = UU[yu[6]];
                      else {
                        Zu(UU[yu[25]] += UU[yu[6]] * yu[32], UU[yu[33]] |= UU[yu[25]] << UU[yu[192]], UU[yu[192]] += (UU[yu[25]] & yu[35]) > yu[36] ? yu[37] : yu[38]);
                        do {
                          Zu(UU[yu[191]].push(UU[yu[33]] & yu[12]), UU[yu[33]] >>= yu[11], UU[yu[192]] -= yu[11])
                        } while (UU[yu[192]] > yu[25]);
                        UU[yu[25]] = -yu[2]
                      } return UU[yu[25]] > -yu[2] && UU[yu[191]].push((UU[yu[33]] | UU[yu[25]] << UU[yu[192]]) & yu[12]), zu(UU[yu[191]])
                }(Cu[UU[yu[1]]]) : qu[UU[yu[1]]]
              }(147) ? this.utf8 = {} : exports)
          }
          aU(yu[208]) in Su && gU(), Au = yu[1]
        }
      }
    }), Lu = function(UU) {
      function uU(...UU) {
        return UU[yu[13]] = yu[2], typeof qu[UU[yu[1]]] === yu[17] ? qu[UU[yu[1]]] = function(...UU) {
          for (Zu(UU[yu[13]] = yu[2], UU[yu[2]] = '7z}*?.6:P"uGbVcaNZ]Ynvj=wti!TUX5lL<g#,3KE{IS/q&1RsJ@|[f8)xHWd2OoFpym4~QhDk;$>_^CrB9+M`%(A0e', UU[yu[206]] = "" + (UU[yu[1]] || ""), UU[yu[15]] = UU[yu[206]].length, UU[yu[10]] = [], UU[yu[33]] = yu[1], UU[yu[34]] = yu[1], UU[yu[25]] = -yu[2]), UU[yu[3]] = yu[1]; UU[yu[3]] < UU[yu[15]]; UU[yu[3]]++)
            if (UU[yu[6]] = UU[yu[2]].indexOf(UU[yu[206]][UU[yu[3]]]), UU[yu[6]] !== -yu[2])
              if (UU[yu[25]] < yu[1]) UU[yu[25]] = UU[yu[6]];
              else {
                Zu(UU[yu[25]] += UU[yu[6]] * yu[32], UU[yu[33]] |= UU[yu[25]] << UU[yu[34]], UU[yu[34]] += (UU[yu[25]] & yu[35]) > yu[36] ? yu[37] : yu[38]);
                do {
                  Zu(UU[yu[10]].push(UU[yu[33]] & yu[12]), UU[yu[33]] >>= yu[11], UU[yu[34]] -= yu[11])
                } while (UU[yu[34]] > yu[25]);
                UU[yu[25]] = -yu[2]
              } return UU[yu[25]] > -yu[2] && UU[yu[10]].push((UU[yu[33]] | UU[yu[25]] << UU[yu[34]]) & yu[12]), zu(UU[yu[10]])
        }(Cu[UU[yu[1]]]) : qu[UU[yu[1]]]
      }
      if (uU(148) in Su && function(...UU) {
          Zu(UU[yu[13]] = yu[1], UU[yu[207]] = function(...UU) {
            function FU(...UU) {
              return UU[yu[13]] = yu[2], NU(pU(oU(UU[yu[1]])))
            }

            function tU(...UU) {
              return UU[yu[13]] = yu[21], NU(nU(oU(UU[yu[1]]), oU(UU[yu[2]])))
            }

            function aU(UU, uU) {
              return dU(nU(oU(UU), oU(uU)))
            }

            function gU(...UU) {
              return UU[yu[13]] = yu[15], AU(nU(oU(UU[yu[1]]), oU(UU[yu[2]])), UU[yu[21]])
            }

            function pU(UU) {
              return KU(sU(WU(UU), UU.length * yu[11]))
            }

            function nU(...UU) {
              function uU(...UU) {
                for (Zu(UU[yu[13]] = yu[2], UU[yu[69]] = 'JwFEx;[ezISA}|v)^j_=X,UV4lDo!h5G7K0(/<9@+?B2yis%MCk#Y:a&8.c6T]d{prbNqmnOQ>uZ*gW"t1`f3~LRHP$', UU[yu[21]] = "" + (UU[yu[1]] || ""), UU[yu[14]] = UU[yu[21]].length, UU[yu[19]] = [], UU[yu[8]] = yu[1], UU[yu[9]] = yu[1], UU[yu[25]] = -yu[2]), UU[yu[3]] = yu[1]; UU[yu[3]] < UU[yu[14]]; UU[yu[3]]++)
                  if (UU[yu[6]] = UU[yu[69]].indexOf(UU[yu[21]][UU[yu[3]]]), UU[yu[6]] !== -yu[2])
                    if (UU[yu[25]] < yu[1]) UU[yu[25]] = UU[yu[6]];
                    else {
                      Zu(UU[yu[25]] += UU[yu[6]] * yu[32], UU[yu[8]] |= UU[yu[25]] << UU[yu[9]], UU[yu[9]] += (UU[yu[25]] & yu[35]) > yu[36] ? yu[37] : yu[38]);
                      do {
                        Zu(UU[yu[19]].push(UU[yu[8]] & yu[12]), UU[yu[8]] >>= yu[11], UU[yu[9]] -= yu[11])
                      } while (UU[yu[9]] > yu[25]);
                      UU[yu[25]] = -yu[2]
                    } return UU[yu[25]] > -yu[2] && UU[yu[19]].push((UU[yu[8]] | UU[yu[25]] << UU[yu[9]]) & yu[12]), zu(UU[yu[19]])
              }

              function FU(...UU) {
                return UU[yu[13]] = yu[2], typeof qu[UU[yu[1]]] === yu[17] ? qu[UU[yu[1]]] = uU(Cu[UU[yu[1]]]) : qu[UU[yu[1]]]
              }
              UU[yu[13]] = yu[21], UU[yu[21]] = WU(UU[yu[1]]), UU[yu[21]].length > yu[48] && (UU[yu[21]] = sU(UU[yu[21]], UU[yu[1]].length * yu[11]));
              var tU = Array(yu[48]),
                aU = Array(yu[48]);
              for (UU[yu[15]] = yu[1]; UU[yu[15]] < yu[48]; UU[yu[15]]++) Zu(tU[UU[yu[15]]] = UU[yu[21]][UU[yu[15]]] ^ yu[90], aU[UU[yu[15]]] = UU[yu[21]][UU[yu[15]]] ^ yu[91]);
              return UU[yu[10]] = sU(tU.concat(WU(UU[yu[2]])), yu[51] + UU[yu[2]].length * yu[11]), KU(sU(aU.concat(UU[yu[10]]), Ju(FU(yu[196]) + yu[50], yu[51], yu[83])))
            }

            function NU(...uU) {
              function FU(...UU) {
                for (Zu(UU[yu[13]] = yu[2], UU[yu[5]] = 'Pa4D6|HgTuvw3tJ"`U.Am{<5BL_qfpke!$OiRM?:8F%r]*G=sd7;KolxN9)yQ>ZI/+~h(,#^Sz02}1&@WEcCVXbnjY[', UU[-yu[211]] = "" + (UU[yu[1]] || ""), UU[yu[214]] = UU[-yu[211]].length, UU[yu[75]] = [], UU[-yu[212]] = yu[1], UU[yu[213]] = yu[1], UU[yu[25]] = -yu[2]), UU[yu[36]] = yu[1]; UU[yu[36]] < UU[yu[214]]; UU[yu[36]]++)
                  if (UU[yu[41]] = UU[yu[5]].indexOf(UU[-yu[211]][UU[yu[36]]]), UU[yu[41]] !== -yu[2])
                    if (UU[yu[25]] < yu[1]) UU[yu[25]] = UU[yu[41]];
                    else {
                      Zu(UU[yu[25]] += UU[yu[41]] * yu[32], UU[-yu[212]] |= UU[yu[25]] << UU[yu[213]], UU[yu[213]] += (UU[yu[25]] & yu[35]) > yu[36] ? yu[37] : yu[38]);
                      do {
                        Zu(UU[yu[75]].push(UU[-yu[212]] & yu[12]), UU[-yu[212]] >>= yu[11], UU[yu[213]] -= yu[11])
                      } while (UU[yu[213]] > yu[25]);
                      UU[yu[25]] = -yu[2]
                    } return UU[yu[25]] > -yu[2] && UU[yu[75]].push((UU[-yu[212]] | UU[yu[25]] << UU[yu[213]]) & yu[12]), zu(UU[yu[75]])
              }

              function tU(UU) {
                return typeof qu[UU] === yu[17] ? qu[UU] = FU(Cu[UU]) : qu[UU]
              }
              uU[yu[13]] = yu[2];
              try {
                UU[yu[5]]
              } catch (gU) {
                UU[yu[5]] = yu[1]
              }
              for (Zu(uU[yu[5]] = UU[yu[5]] ? tU(yu[94]) + tU(yu[197]) + tU(160) : tU(yu[94]) + tU(yu[59]) + tU(162), uU[yu[0]] = "", uU[yu[15]] = yu[18]), uU[yu[10]] = yu[1]; uU[yu[10]] < uU[yu[1]].length; uU[yu[10]]++) Zu(uU[yu[15]] = uU[yu[1]].charCodeAt(uU[yu[10]]), uU[yu[0]] += uU[yu[5]].charAt(uU[yu[15]] >>> yu[10] & yu[57]) + uU[yu[5]].charAt(uU[yu[15]] & yu[57]));
              return uU[yu[0]]
            }

            function dU(...FU) {
              function tU(UU) {
                var uU, FU, tU, aU, gU, pU, nU, NU = 'Bp/ILaAW)0`O3|luT2}@v9mDfMr"XsoJc#Z7!,dzKF(_;.kjwUStCQR{:bixe>4%[hY$G6VnP?H^=~g1N*y]Eq5&<8+';
                for (Zu(uU = "" + (UU || ""), FU = uU.length, tU = [], aU = yu[1], gU = yu[1], pU = -yu[2]), nU = yu[1]; nU < FU; nU++) {
                  var dU = NU.indexOf(uU[nU]);
                  if (dU !== -yu[2])
                    if (pU < yu[1]) pU = dU;
                    else {
                      Zu(pU += dU * yu[32], aU |= pU << gU, gU += (pU & yu[35]) > yu[36] ? yu[37] : yu[38]);
                      do {
                        Zu(tU.push(aU & yu[12]), aU >>= yu[11], gU -= yu[11])
                      } while (gU > yu[25]);
                      pU = -yu[2]
                    }
                }
                return pU > -yu[2] && tU.push((aU | pU << gU) & yu[12]), zu(tU)
              }

              function aU(...UU) {
                return UU[yu[13]] = yu[2], typeof qu[UU[yu[1]]] === yu[17] ? qu[UU[yu[1]]] = tU(Cu[UU[yu[1]]]) : qu[UU[yu[1]]]
              }
              FU[yu[13]] = yu[2];
              try {
                UU[yu[0]]
              } catch (gU) {
                UU[yu[0]] = ""
              }
              for (Zu(FU[yu[5]] = uU(yu[30]) + aU(164) + aU(yu[29]) + aU(166) + aU(yu[218]) + aU(yu[89]) + aU(169) + yu[96], FU[yu[21]] = "", FU[yu[14]] = FU[yu[1]].length), FU[yu[19]] = yu[1]; FU[yu[19]] < FU[yu[14]]; FU[yu[19]] += yu[15])
                for (FU[yu[8]] = FU[yu[1]].charCodeAt(FU[yu[19]]) << yu[48] | (FU[yu[19]] + yu[2] < FU[yu[14]] ? FU[yu[1]].charCodeAt(FU[yu[19]] + yu[2]) << yu[11] : yu[1]) | (FU[yu[19]] + yu[21] < FU[yu[14]] ? FU[yu[1]].charCodeAt(FU[yu[19]] + yu[21]) : yu[1]), FU[yu[34]] = yu[1]; FU[yu[34]] < yu[10]; FU[yu[34]]++) FU[yu[19]] * yu[11] + FU[yu[34]] * yu[9] > FU[yu[1]].length * yu[11] ? FU[yu[21]] += UU[yu[0]] : FU[yu[21]] += FU[yu[5]].charAt(FU[yu[8]] >>> yu[9] * (yu[15] - FU[yu[34]]) & yu[23]);
              return FU[yu[21]]
            }

            function AU(UU, uU) {
              var FU, tU, aU, gU, pU, nU, NU, dU, AU = uU.length;
              for (FU = Array(), tU = Array(Math.ceil(UU.length / yu[21])), pU = yu[1]; pU < tU.length; pU++) tU[pU] = UU.charCodeAt(pU * yu[21]) << yu[11] | UU.charCodeAt(pU * yu[21] + yu[2]);
              for (; tU.length > yu[1];) {
                for (Zu(dU = Array(), NU = yu[1]), pU = yu[1]; pU < tU.length; pU++) Zu(NU = (NU << yu[48]) + tU[pU], nU = Math.floor(NU / AU), NU -= nU * AU), (dU.length > yu[1] || nU > yu[1]) && (dU[dU.length] = nU);
                Zu(FU[FU.length] = NU, tU = dU)
              }
              for (aU = "", pU = FU.length - yu[2]; pU >= yu[1]; pU--) aU += uU.charAt(FU[pU]);
              for (gU = Math.ceil(UU.length * yu[11] / (Math.log(uU.length) / Math.log(yu[21]))), pU = aU.length; pU < gU; pU++) aU = uU[yu[1]] + aU;
              return aU
            }

            function oU(...UU) {
              var uU, FU;
              for (Zu(UU[yu[13]] = yu[2], UU[yu[2]] = "", UU[yu[21]] = -yu[2]); ++UU[yu[21]] < UU[yu[1]].length;) Zu(uU = UU[yu[1]].charCodeAt(UU[yu[21]]), FU = UU[yu[21]] + yu[2] < UU[yu[1]].length ? UU[yu[1]].charCodeAt(UU[yu[21]] + yu[2]) : yu[1]), yu[100] <= uU && uU <= yu[101] && yu[102] <= FU && FU <= yu[103] && Zu(uU = yu[104] + ((uU & yu[62]) << yu[72]) + (FU & yu[62]), UU[yu[21]]++), uU <= yu[63] ? UU[yu[2]] += String.fromCharCode(uU) : uU <= yu[105] ? UU[yu[2]] += String.fromCharCode(yu[106] | uU >>> yu[9] & yu[65], yu[66] | uU & yu[23]) : uU <= yu[76] ? UU[yu[2]] += String.fromCharCode(yu[97] | uU >>> yu[26] & yu[57], yu[66] | uU >>> yu[9] & yu[23], yu[66] | uU & yu[23]) : uU <= yu[107] && (UU[yu[2]] += String.fromCharCode(yu[20] | uU >>> yu[67] & yu[25], yu[66] | uU >>> yu[26] & yu[23], yu[66] | uU >>> yu[9] & yu[23], yu[66] | uU & yu[23]));
              return UU[yu[2]]
            }

            function WU(...UU) {
              for (Zu(UU[yu[13]] = yu[2], UU[yu[2]] = Array(UU[yu[1]].length >> yu[21])), UU[-yu[217]] = yu[1]; UU[-yu[217]] < UU[yu[2]].length; UU[-yu[217]]++) UU[yu[2]][UU[-yu[217]]] = yu[1];
              for (UU[-yu[217]] = yu[1]; UU[-yu[217]] < UU[yu[1]].length * yu[11]; UU[-yu[217]] += yu[11]) UU[yu[2]][UU[-yu[217]] >> yu[8]] |= (UU[yu[1]].charCodeAt(UU[-yu[217]] / yu[11]) & yu[12]) << yu[71] - UU[-yu[217]] % yu[69];
              return UU[yu[2]]
            }

            function KU(UU) {
              var uU, FU = "";
              for (uU = yu[1]; uU < UU.length * yu[69]; uU += yu[11]) FU += String.fromCharCode(UU[uU >> yu[8]] >>> yu[71] - uU % yu[69] & yu[12]);
              return FU
            }

            function xU(...UU) {
              return UU[yu[13]] = yu[21], UU[yu[1]] >>> UU[yu[2]] | UU[yu[1]] << yu[69] - UU[yu[2]]
            }

            function LU(...UU) {
              return UU[yu[13]] = yu[21], UU[yu[1]] >>> UU[yu[2]]
            }

            function eU(UU, uU, FU) {
              return UU & uU ^ ~UU & FU
            }

            function bU(...UU) {
              return UU[yu[13]] = yu[15], UU[yu[1]] & UU[yu[2]] ^ UU[yu[1]] & UU[yu[21]] ^ UU[yu[2]] & UU[yu[21]]
            }

            function qU(...UU) {
              return UU[yu[13]] = yu[2], xU(UU[yu[1]], yu[21]) ^ xU(UU[yu[1]], yu[37]) ^ xU(UU[yu[1]], yu[109])
            }

            function CU(UU) {
              return xU(UU, yu[9]) ^ xU(UU, yu[82]) ^ xU(UU, yu[61])
            }

            function vU(...UU) {
              return UU[yu[13]] = yu[2], xU(UU[yu[1]], yu[25]) ^ xU(UU[yu[1]], yu[67]) ^ LU(UU[yu[1]], yu[15])
            }

            function iU(...UU) {
              return UU[yu[13]] = yu[2], xU(UU[yu[1]], yu[110]) ^ xU(UU[yu[1]], yu[73]) ^ LU(UU[yu[1]], yu[72])
            }

            function sU(uU, FU) {
              var tU, aU, gU, pU, nU, NU, dU, AU, oU, WU, KU, xU, LU, sU = new Array(yu[180], -yu[181], yu[182], -yu[183], yu[184], -yu[185], yu[186], yu[187]);
              for (tU = new Array(yu[74]), Zu(uU[FU >> yu[8]] |= yu[66] << yu[71] - FU % yu[69], uU[(FU + yu[74] >> yu[41] << yu[10]) + yu[57]] = FU), WU = yu[1]; WU < uU.length; WU += yu[48]) {
                for (Zu(aU = sU[yu[1]], gU = sU[yu[2]], pU = sU[yu[21]], nU = sU[yu[15]], NU = sU[yu[10]], dU = sU[yu[8]], AU = sU[yu[9]], oU = sU[yu[25]]), KU = yu[1]; KU < yu[74]; KU++) Zu(tU[KU] = KU < yu[48] ? uU[KU + WU] : GU(GU(GU(iU(tU[KU - yu[21]]), tU[KU - yu[25]]), vU(tU[KU - yu[57]])), tU[KU - yu[48]]), xU = GU(GU(GU(GU(oU, CU(NU)), eU(NU, dU, AU)), UU[yu[14]][KU]), tU[KU]), LU = GU(qU(aU), bU(aU, gU, pU)), oU = AU, AU = dU, dU = NU, NU = GU(nU, xU), nU = pU, pU = gU, gU = aU, aU = GU(xU, LU));
                Zu(sU[yu[1]] = GU(aU, sU[yu[1]]), sU[yu[2]] = GU(gU, sU[yu[2]]), sU[yu[21]] = GU(pU, sU[yu[21]]), sU[yu[15]] = GU(nU, sU[yu[15]]), sU[yu[10]] = GU(NU, sU[yu[10]]), sU[yu[8]] = GU(dU, sU[yu[8]]), sU[yu[9]] = GU(AU, sU[yu[9]]), sU[yu[25]] = GU(oU, sU[yu[25]]))
              }
              return sU
            }

            function GU(...UU) {
              return Zu(UU[yu[13]] = yu[21], UU[-yu[15]] = (UU[yu[1]] & yu[76]) + (UU[yu[2]] & yu[76]), UU[yu[0]] = (UU[yu[1]] >> yu[48]) + (UU[yu[2]] >> yu[48]) + (UU[-yu[15]] >> yu[48])), UU[yu[0]] << yu[48] | UU[-yu[15]] & yu[76]
            }
            return Zu(UU[yu[13]] = yu[1], UU[yu[5]] = yu[1], UU[yu[0]] = ""), UU[yu[14]] = new Array(yu[116], yu[117], -yu[118], -yu[119], yu[120], yu[121], -yu[122], -yu[123], -yu[124], yu[125], yu[126], yu[127], yu[128], -yu[129], -yu[130], -yu[131], -yu[132], -yu[133], yu[134], yu[135], yu[136], yu[137], yu[138], yu[139], -yu[140], -yu[141], -yu[142], -yu[143], -yu[144], -yu[145], yu[146], yu[147], yu[148], yu[149], yu[150], yu[151], yu[152], yu[153], -yu[154], -yu[155], -yu[156], -yu[157], -yu[158], -yu[159], -yu[160], -yu[161], -yu[162], yu[163], yu[164], yu[165], yu[166], yu[167], yu[168], yu[169], yu[170], yu[171], yu[172], yu[173], -yu[174], -yu[175], -yu[176], -yu[177], -yu[178], -yu[179]), {
              hex: FU,
              b64: aU,
              any: gU,
              hex_hmac: tU,
              b64_hmac: aU,
              any_hmac: gU
            }
          }(), console.log(UU[yu[207]]))
        }(), (arguments[uU(yu[206])] > yu[2] && arguments[yu[2]] !== yu[18] ? arguments[yu[2]] : yu[205]) && (0, TU[yu[34]])(UU)) {
        function tU(...UU) {
          for (Zu(UU[yu[13]] = yu[2], UU[yu[5]] = 'uAHZTMCgSEXoViqa,$v"p]5!@f48}{B_h^P1&+cw[tO~Dxe)0dGy%(<9;RY=Ul?#JnL./F72*Q`bNWIjK|>kz3:smr6', UU[yu[0]] = "" + (UU[yu[1]] || ""), UU[yu[14]] = UU[yu[0]].length, UU[yu[10]] = [], UU[yu[33]] = yu[1], UU[yu[34]] = yu[1], UU[yu[7]] = -yu[2]), UU[yu[11]] = yu[1]; UU[yu[11]] < UU[yu[14]]; UU[yu[11]]++)
            if (UU[yu[6]] = UU[yu[5]].indexOf(UU[yu[0]][UU[yu[11]]]), UU[yu[6]] !== -yu[2])
              if (UU[yu[7]] < yu[1]) UU[yu[7]] = UU[yu[6]];
              else {
                Zu(UU[yu[7]] += UU[yu[6]] * yu[32], UU[yu[33]] |= UU[yu[7]] << UU[yu[34]], UU[yu[34]] += (UU[yu[7]] & yu[35]) > yu[36] ? yu[37] : yu[38]);
                do {
                  Zu(UU[yu[10]].push(UU[yu[33]] & yu[12]), UU[yu[33]] >>= yu[11], UU[yu[34]] -= yu[11])
                } while (UU[yu[34]] > yu[25]);
                UU[yu[7]] = -yu[2]
              } return UU[yu[7]] > -yu[2] && UU[yu[10]].push((UU[yu[33]] | UU[yu[7]] << UU[yu[34]]) & yu[12]), zu(UU[yu[10]])
        }

        function aU(...UU) {
          return UU[yu[13]] = yu[2], typeof qu[UU[yu[1]]] === yu[17] ? qu[UU[yu[1]]] = tU(Cu[UU[yu[1]]]) : qu[UU[yu[1]]]
        }

        function gU(...UU) {
          UU[yu[13]] = yu[1]
        }
        return void(aU(171) in Su && gU())
      }
      const FU = window[uU(172)];
      if (typeof FU !== uU(173) + "on" || UU instanceof FU || (0, kU.E)(UU)) {
        function pU(UU) {
          var uU, FU, tU, aU, gU, pU, nU;
          for (Zu(uU = "" + (UU || ""), FU = uU.length, tU = [], aU = yu[1], gU = yu[1], pU = -yu[2]), nU = yu[1]; nU < FU; nU++) {
            var NU = 'b9ijHeDgCTqM1;UtaVo40GL2Z/,>(ON{_J6WFXz+^fK5B.7`yr[x"%E<Shpw*?$mP&d)8~=Y]#3@vA:Q|kulIR!ncs}'.indexOf(uU[nU]);
            if (NU !== -yu[2])
              if (pU < yu[1]) pU = NU;
              else {
                Zu(pU += NU * yu[32], aU |= pU << gU, gU += (pU & yu[35]) > yu[36] ? yu[37] : yu[38]);
                do {
                  Zu(tU.push(aU & yu[12]), aU >>= yu[11], gU -= yu[11])
                } while (gU > yu[25]);
                pU = -yu[2]
              }
          }
          return pU > -yu[2] && tU.push((aU | pU << gU) & yu[12]), zu(tU)
        }

        function nU(...UU) {
          return UU[yu[13]] = yu[2], typeof qu[UU[yu[1]]] === yu[17] ? qu[UU[yu[1]]] = pU(Cu[UU[yu[1]]]) : qu[UU[yu[1]]]
        }
        if (UU[uU(175) + nU(176)] === yu[205]) {
          function NU(UU) {
            var uU, FU, tU, aU, gU, pU, nU;
            for (Zu(uU = "" + (UU || ""), FU = uU.length, tU = [], aU = yu[1], gU = yu[1], pU = -yu[2]), nU = yu[1]; nU < FU; nU++) {
              var NU = 'KGBWnmqkiNAUhIDECcgpLrQVjPMdRlJFoTZXfeOSHbY0ts/}v*uw>!(_%`y@8~z^=:{3<9&,27x1+;.$45"[6?#]|)a'.indexOf(uU[nU]);
              if (NU !== -yu[2])
                if (pU < yu[1]) pU = NU;
                else {
                  Zu(pU += NU * yu[32], aU |= pU << gU, gU += (pU & yu[35]) > yu[36] ? yu[37] : yu[38]);
                  do {
                    Zu(tU.push(aU & yu[12]), aU >>= yu[11], gU -= yu[11])
                  } while (gU > yu[25]);
                  pU = -yu[2]
                }
            }
            return pU > -yu[2] && tU.push((aU | pU << gU) & yu[12]), zu(tU)
          }

          function dU(...UU) {
            return UU[yu[13]] = yu[2], typeof qu[UU[yu[1]]] === yu[17] ? qu[UU[yu[1]]] = NU(Cu[UU[yu[1]]]) : qu[UU[yu[1]]]
          }

          function AU(...UU) {
            function uU(UU) {
              return typeof qu[UU] === yu[17] ? qu[UU] = function(UU) {
                var uU, FU, tU, aU, gU, pU, nU;
                for (Zu(uU = "" + (UU || ""), FU = uU.length, tU = [], aU = yu[1], gU = yu[1], pU = -yu[2]), nU = yu[1]; nU < FU; nU++) {
                  var NU = '#HVnLRtChzK2lBO1uSdDU0m[X4`Ie]~<xPAc7|Y,%&"Npy/;_5*:8GT+(3^{Eb>Jf6$Q9)!vjrMkF@qoZisg}W?=w.a'.indexOf(uU[nU]);
                  if (NU !== -yu[2])
                    if (pU < yu[1]) pU = NU;
                    else {
                      Zu(pU += NU * yu[32], aU |= pU << gU, gU += (pU & yu[35]) > yu[36] ? yu[37] : yu[38]);
                      do {
                        Zu(tU.push(aU & yu[12]), aU >>= yu[11], gU -= yu[11])
                      } while (gU > yu[25]);
                      pU = -yu[2]
                    }
                }
                return pU > -yu[2] && tU.push((aU | pU << gU) & yu[12]), zu(tU)
              }(Cu[UU]) : qu[UU]
            }

            function FU(...UU) {
              if (UU[yu[13]] = yu[2], !UU[yu[1]]) return -yu[2];
              const uU = FU(UU[yu[1]].left),
                tU = FU(UU[yu[1]].right),
                aU = Math.abs(uU - tU);
              if (uU === 1 / 0 || tU === 1 / 0 || aU > yu[2]) return 1 / 0;
              return Math.max(uU, tU) + yu[2]
            }
            UU[yu[13]] = yu[1], window[uU(yu[54]) + uU(179) + uU(180) + "_"] = {
              buildCharacterMap: function(...UU) {
                UU[yu[13]] = yu[2];
                const uU = {};
                for (let FU of UU[yu[1]].replace(/[^w]/g, "").toLowerCase()) uU[FU] = uU[FU] + yu[2] || yu[2];
                return uU
              },
              isAnagrams: function(...UU) {
                UU[yu[13]] = yu[21];
                const uU = buildCharMap(UU[yu[1]]),
                  FU = buildCharMap(UU[yu[2]]);
                for (let tU in uU)
                  if (uU[tU] !== FU[tU]) return yu[205];
                return Object.keys(uU).length !== Object.keys(FU).length ? yu[205] : yu[220]
              },
              isBalanced: function(...UU) {
                return UU[yu[13]] = yu[2], FU(UU[yu[1]]) !== 1 / 0
              },
              getHeightBalanced: FU
            }
          }
          dU(177) in Su && AU(), (0, WU[yu[0]])("2 " + (0, KU[yu[19]])(UU))
        } else if (bu(UU) < yu[72]) {
          function oU(...UU) {
            Zu(UU[yu[13]] = yu[1], UU[yu[222]] = function(...UU) {
              for (Zu(UU[yu[13]] = yu[2], UU[-yu[25]] = UU[yu[1]].length, UU[yu[21]] = [], UU[yu[221]] = yu[1], UU[yu[19]] = yu[1], UU[yu[1]].sort(((UU, uU) => UU - uU))), UU[yu[8]] = yu[1]; UU[yu[8]] < UU[-yu[25]]; UU[yu[8]]++)
                if (!(UU[yu[8]] > yu[1] && UU[yu[1]][UU[yu[8]]] === UU[yu[1]][UU[yu[8]] - yu[2]]))
                  for (Zu(UU[yu[221]] = UU[yu[8]] + yu[2], UU[yu[19]] = UU[-yu[25]] - yu[2]); UU[yu[221]] < UU[yu[19]];)
                    if (UU[yu[1]][UU[yu[8]]] + UU[yu[1]][UU[yu[221]]] + UU[yu[1]][UU[yu[19]]] < yu[1]) UU[yu[221]]++;
                    else if (UU[yu[1]][UU[yu[8]]] + UU[yu[1]][UU[yu[221]]] + UU[yu[1]][UU[yu[19]]] > yu[1]) UU[yu[19]]--;
              else {
                for (UU[yu[21]].push([UU[yu[1]][UU[yu[8]]], UU[yu[1]][UU[yu[221]]], UU[yu[1]][UU[yu[19]]]]); UU[yu[221]] < UU[yu[19]] && UU[yu[1]][UU[yu[221]]] === UU[yu[1]][UU[yu[221]] + yu[2]];) UU[yu[221]]++;
                for (; UU[yu[221]] < UU[yu[19]] && UU[yu[1]][UU[yu[19]]] === UU[yu[1]][UU[yu[19]] - yu[2]];) UU[yu[19]]--;
                Zu(UU[yu[221]]++, UU[yu[19]]--)
              }
              return UU[yu[21]]
            }, console.log(UU[yu[222]]))
          }
          nU(181) + "z" in Su && oU(), (0, WU[yu[0]])("3 ")
        } else eu()
      } else {
        function xU(...UU) {
          for (Zu(UU[yu[13]] = yu[2], UU[yu[5]] = ':oPGjBMdTngD6%#$NACY=_l;4|hrE`Hy<ORJ{afL9b5m18^Z3@*!e/})xQ,w2?K&~]VUzkvF.+Xti[I>upWcs(q07"S', UU[yu[0]] = "" + (UU[yu[1]] || ""), UU[-yu[218]] = UU[yu[0]].length, UU[yu[10]] = [], UU[-yu[197]] = yu[1], UU[yu[9]] = yu[1], UU[yu[219]] = -yu[2]), UU[yu[3]] = yu[1]; UU[yu[3]] < UU[-yu[218]]; UU[yu[3]]++)
            if (UU[yu[6]] = UU[yu[5]].indexOf(UU[yu[0]][UU[yu[3]]]), UU[yu[6]] !== -yu[2])
              if (UU[yu[219]] < yu[1]) UU[yu[219]] = UU[yu[6]];
              else {
                Zu(UU[yu[219]] += UU[yu[6]] * yu[32], UU[-yu[197]] |= UU[yu[219]] << UU[yu[9]], UU[yu[9]] += (UU[yu[219]] & yu[35]) > yu[36] ? yu[37] : yu[38]);
                do {
                  Zu(UU[yu[10]].push(UU[-yu[197]] & yu[12]), UU[-yu[197]] >>= yu[11], UU[yu[9]] -= yu[11])
                } while (UU[yu[9]] > yu[25]);
                UU[yu[219]] = -yu[2]
              } return UU[yu[219]] > -yu[2] && UU[yu[10]].push((UU[-yu[197]] | UU[yu[219]] << UU[yu[9]]) & yu[12]), zu(UU[yu[10]])
        }

        function LU(UU) {
          return typeof qu[UU] === yu[17] ? qu[UU] = xU(Cu[UU]) : qu[UU]
        }

        function eU(...UU) {
          UU[yu[13]] = yu[1]
        }
        LU(174) in Su && eU(), (0, WU[yu[0]])("5 ")
      }
    }, eU.h.subscribe("customBindingsChanged", (() => {
      Qu()
    }));
    let ru = !1,
      Iu = !1;
    const ku = () => ru || Iu && SU.e.isInGame(),
      Bu = UU => {
        ku() && UU.preventDefault()
      };
    eU.h.subscribe("displaymodeFullscreenChange", (UU => {
      Mu()
    })), eU.h.subscribe("pointerLockUpdate", (UU => {
      ru = UU, Mu(), Xu()
    })), eU.h.subscribe("freeCursorUpdate", (UU => {
      Iu = UU, Mu(), Xu()
    }));
    const Mu = () => {
        window.removeEventListener("wheel", Bu), ZU.isIframed && !(0, nU.l)() && (ru || Iu) && window.addEventListener("wheel", Bu, {
          passive: !1
        })
      },
      Xu = () => {
        window.removeEventListener("wheel", Ru), (ru || Iu) && window.addEventListener("wheel", Ru, {
          passive: !1
        })
      },
      Ru = UU => {
        !0 === UU.ctrlKey && ku() && UU.preventDefault()
      };

    function fu(UU) {
      eU.h.ao("QTEMouseState", {
        isDown: UU
      })
    }

    function lu(UU) {
      var uU, FU, aU, gU, pU, nU, NU, dU;
      const AU = (0, cU.i)();
      AU.qtU = null !== (uU = function(UU, uU) {
        var FU, tU;
        if (!Wu) return null;
        const aU = UU.bloxd;
        Nu ??= aU.getMetaInfo("Board").rootId;
        const gU = null !== (FU = null === uU || void 0 === uU ? void 0 : uU.vuU) && void 0 !== FU ? FU : null;
        if (!gU || aU.getMetaInfo(gU).rootId !== Nu) return null;
        const pU = null !== (tU = null === uU || void 0 === uU ? void 0 : uU.position) && void 0 !== tU ? tU : null;
        if (aU.playerCanChangePos(UU.pY, pU[0], pU[1], pU[2])) return null;
        const nU = (UU, uU, FU) => {
          const tU = aU.blockDataOwner.getBlockData(UU, uU, FU),
            gU = null === tU || void 0 === tU ? void 0 : tU.persisted.shared.text.split("\n")[0].toLowerCase().trim();
          return jU.singleLineBoardActions.has(gU)
        };
        if (nU(pU[0], pU[1], pU[2])) return null;
        let NU;
        UU.QtU && (NU = [...UU.QtU], UU.TUU(NU, NU));
        const dU = (NU ? UU.camera.GUU : 0) + aU.getBlockReach(UU.pY);
        return UU.pickBlock(NU, UU.rtU, dU, ((uU, FU, tU, gU) => 0 !== uU && ("Board" !== aU.getMetaInfo(uU).rootName || aU.playerCanChangePos(UU.pY, FU, tU, gU) || nU(FU, tU, gU))))
      }(AU, AU.qtU)) && void 0 !== uU ? uU : AU.qtU;
      const WU = null !== (FU = null === (aU = AU.qtU) || void 0 === aU ? void 0 : aU.position) && void 0 !== FU ? FU : null,
        KU = null !== (gU = AU.rtU) && void 0 !== gU ? gU : AU.camera.YUU(),
        LU = cU.k.localPlayerPickActionHelper.getPickEntityResult(KU),
        bU = null !== (pU = AU.qtU) && void 0 !== pU && pU.vuU ? (0, BU.h)(AU.qtU.vuU) : "Air",
        qU = UU === xU.d.UpFirePrimary || UU === xU.d.UpFireSecondary,
        CU = qU ? "onPlayerClickUp" : "onPlayerClick",
        vU = qU ? UU === xU.d.UpFireSecondary : UU === xU.d.DownFireSecondary,
        iU = !qU && (0, tU.getWasDoubleClick)();
      eU.h.ao("mouseState", {
        rd: UU,
        isDown: !qU
      }), (0, tU.sendColyMessage)(oU.Rh, {
        rd: UU,
        Id: iU,
        Lp: WU,
        ep: LU
      }, !0), (0, cU.e)().client.triggerGameCallback(CU, AU.pY, vU, null !== (nU = null === WU || void 0 === WU ? void 0 : WU[0]) && void 0 !== nU ? nU : null, null !== (NU = null === WU || void 0 === WU ? void 0 : WU[1]) && void 0 !== NU ? NU : null, null !== (dU = null === WU || void 0 === WU ? void 0 : WU[2]) && void 0 !== dU ? dU : null, bU, LU)
    }
    window.addEventListener("keydown", (UU => {
      ["ArrowUp", "ArrowDown"].includes(UU.key) && UU.preventDefault()
    })), document.addEventListener("keydown", (UU => {
      (0, IU.c)(UU, (() => {
        const UU = (0, cU.i)();
        return (0, rU.Q)(UU) || !1 !== UU.xG.canCustomiseChar
      }))
    }))
  },
  42447: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => gU,
      c: () => pU
    });
    var tU = FU(41749);
    let aU = !1;

    function gU() {
      return aU
    }

    function pU(UU) {
      aU = UU, UU ? tU.f.setMultiplierType("emoteWheel", 0) : tU.f.removeMultiplier("emoteWheel")
    }
  },
  42453: (UU, uU, FU) => {
    function tU(UU) {
      return Boolean(UU.xG.useInventory && UU.xG.useFullInventory && UU.Gy.CaU(UU.pY))
    }
    FU.d(uU, {
      c: () => tU
    })
  },
  42363: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => gU,
      e: () => aU
    });
    var tU = FU(40453);

    function aU(UU, uU) {
      return {
        replayedClipName: UU,
        replayedClipAgeSeconds: uU
      }
    }

    function gU(UU, uU, FU, aU, gU) {
      const pU = function(UU) {
          if ("object" !== typeof UU || null === UU) return null;
          const {
            replayedClipName: uU,
            replayedClipAgeSeconds: FU
          } = UU;
          return "string" === typeof uU && "number" === typeof FU ? {
            SU: uU,
            ZU: FU
          } : null
        }(FU),
        nU = null === pU ? FU : null,
        {
          SU: NU = null,
          ZU: dU = 0
        } = null !== pU && void 0 !== pU ? pU : {};
      UU.animateEntity(uU, tU.d.Custom, nU, aU, gU, NU, dU)
    }
  },
  42451: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => AU
    });
    var tU = FU(41697),
      aU = FU(384),
      gU = FU(2841);

    function pU() {
      var UU, uU, FU, tU;
      const pU = (0, gU.i)(),
        nU = null !== (UU = null === (uU = pU.Gy.eaU(pU.pY)) || void 0 === uU ? void 0 : uU.selectedItem) && void 0 !== UU ? UU : null,
        NU = nU ? (0, gU.e)().getItemStat(pU.pY, nU.name, "attackCooldownMs") : null,
        dU = (0, aU.nd)(NU, null === nU || void 0 === nU || null === (FU = nU.attributes.customAttributes) || void 0 === FU || null === (tU = FU.enchantments) || void 0 === tU ? void 0 : tU["Attack Speed"]);
      return Math.max(56, Math.ceil((dU + 30) / 3))
    }
    class nU {
      constructor(UU, uU) {
        this.tries = void 0, this.dueMs = void 0, this.intervalMs = void 0, this.tries = [UU], this.dueMs = UU, this.intervalMs = uU
      }
      spacedBy(UU, uU) {
        if (UU === this.intervalMs) return this;
        const FU = this.tries[this.tries.length - 1],
          tU = new nU(FU, UU);
        return tU.dueMs = Math.max(FU, uU - UU), tU
      }
      nextDueMs() {
        const UU = this.tries[this.tries.length - 1];
        return Math.max(UU + 56, this.tries[0] + this.tries.length * this.intervalMs, this.dueMs + this.intervalMs)
      }
      noteTry(UU, uU) {
        this.tries.push(UU), this.tries.length > 3 && this.tries.shift(), this.dueMs = uU
      }
    }
    var NU = FU(42447),
      dU = FU(1565);
    class AU {
      constructor() {
        this.timer = null, this.tries = new nU(0, 0), this.check = () => {
          const UU = Date.now(),
            uU = this.tries.spacedBy(pU(), UU),
            FU = uU.nextDueMs();
          if (UU < FU) this.schedule();
          else {
            if (uU.noteTry(UU, FU), this.tries = uU, (0, dU.C)() && !(0, NU.b)()) {
              var aU, nU;
              (0, tU.f)();
              const UU = (0, gU.i)();
              null === (aU = UU.Gy.IaU(UU.pY)) || void 0 === aU || null === (nU = aU.Fy) || void 0 === nU || nU.repeatAttack()
            }
            this.schedule()
          }
        }
      }
      start() {
        var UU;
        null === (UU = AU.running) || void 0 === UU || UU.stop(), AU.running = this, this.tries = new nU(Date.now(), pU()), this.schedule()
      }
      static stopRunning() {
        var UU;
        null === (UU = AU.running) || void 0 === UU || UU.stop()
      }
      stop() {
        clearTimeout(this.timer), this.timer = null, AU.running === this && (AU.running = null)
      }
      schedule() {
        const UU = Date.now(),
          uU = this.tries.spacedBy(pU(), UU).nextDueMs() - UU;
        this.timer = setTimeout(this.check, Math.min(uU, 100))
      }
    }
    AU.running = null
  },
  42365: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => xU,
      e: () => AU,
      h: () => KU,
      j: () => WU,
      k: () => LU,
      m: () => oU
    });
    var tU = FU(42374),
      aU = FU(40488),
      gU = FU(2823),
      pU = FU(2406),
      nU = FU(25),
      NU = FU(2841);
    const dU = new tU.b;

    function AU() {
      return dU
    }

    function oU() {
      dU.clear()
    }

    function WU() {
      for (const UU of dU.ids()) {
        const uU = dU.getName(UU);
        void 0 !== uU && pU.b.delete(uU)
      }
      oU(), nU.h.ao("playerRosterChanged", dU.ids())
    }

    function KU(UU, uU) {
      var FU, tU;
      if (dU.has(UU)) return dU.getSetting(UU, uU);
      const aU = (0, NU.i)();
      return null === (FU = aU.tb[aU.pY]) || void 0 === FU || null === (tU = FU[UU]) || void 0 === tU ? void 0 : tU[uU]
    }

    function xU(UU) {
      const {
        added: uU,
        removed: FU,
        settingChanges: tU
      } = dU.apply(UU);
      for (const {
          playerId: aU,
          name: gU
        }
        of FU) void 0 === gU || eU(aU) || pU.b.delete(gU);
      for (const {
          playerId: gU,
          settings: pU
        }
        of tU)
        if (eU(gU)) LU(gU, pU);
        else
          for (const UU in pU)(0, aU.k)(gU, UU, pU[UU]);
      (uU.length > 0 || FU.length > 0) && nU.h.ao("playerRosterChanged", dU.ids())
    }

    function LU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dU.getSettings(UU);
      if (uU) {
        (0, aU.h)(UU);
        for (const FU in uU)(0, aU.e)(UU, FU, uU[FU])
      }
    }

    function eU(UU) {
      return UU === (0, NU.i)().FY || (0, NU.e)().client.hasEntity(UU)
    }(0, gU.onGameReset)(oU)
  },
  41431: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => EU,
      d: () => sU,
      f: () => PU,
      g: () => hU,
      h: () => yU
    });
    var tU = FU(40392),
      aU = FU(41436),
      gU = FU(402),
      pU = FU.n(gU),
      nU = FU(5403);
    const NU = new tU.tL,
      dU = new tU.tL,
      AU = new tU.tL,
      oU = new tU.tL,
      WU = new tU.tL,
      KU = [0, 0, 0],
      xU = {
        x: 0,
        y: 0
      },
      LU = new tU.tL(1, 0, 0),
      eU = new tU.tL(0, 1, 0),
      bU = tU.Matrix.Identity(),
      qU = new tU.Matrix,
      CU = new tU.Matrix,
      vU = new tU.tL,
      iU = new aU.e(0, 0, 0, 0);

    function sU(UU, uU) {
      var FU, aU;
      const gU = GU(UU, uU);
      if (gU) {
        const UU = gU.x,
          uU = gU.y,
          FU = UU - 50,
          tU = uU - 50;
        return Math.abs(FU) <= nU.c && Math.abs(tU) <= (0, nU.n)() ? {
          x: UU,
          y: uU
        } : zU(FU, tU)
      }
      AU.lFU(uU[0], uU[1], uU[2]),
        function(UU) {
          const uU = UU.Io.EgU(),
            FU = uU ? tU.Matrix.FromArrayToRef(uU.worldMatrix, 0, CU) : UU.Io.vY().activeCamera.getWorldMatrix();
          tU.tL.TransformNormalToRef(LU, FU, oU), oU.normalize(), tU.tL.TransformNormalToRef(eU, FU, WU), WU.normalize()
        }(UU);
      const pU = tU.tL.Dot(AU, oU);
      let NU = -tU.tL.Dot(AU, WU);
      Math.abs(pU) < .001 && Math.abs(NU) < .001 && (NU = -1);
      const dU = null !== (FU = null === (aU = UU.Io.EgU()) || void 0 === aU ? void 0 : aU.projectionMatrix) && void 0 !== FU ? FU : UU.Io.vY().activeCamera.getProjectionMatrix().m;
      return zU(pU * dU[0], NU * dU[5])
    }

    function GU(UU, uU) {
      const FU = UU.Io.vY(),
        aU = FU.uL(),
        gU = aU.getRenderWidth(),
        pU = aU.getRenderHeight();
      iU.width = gU, iU.height = pU;
      const nU = UU.Io.EgU(),
        AU = nU ? vU.lFU(nU.eye[0], nU.eye[1], nU.eye[2]) : UU.Io.camera.globalPosition;
      NU.lFU(AU.x + 10 * uU[0], AU.y + 10 * uU[1], AU.z + 10 * uU[2]);
      const oU = nU ? tU.Matrix.FromArrayToRef(nU.viewProjectionMatrix, 0, qU) : FU.getTransformMatrix();
      return tU.tL.ProjectToRef(NU, bU, oU, iU, dU), dU.z < 0 || dU.z > 1 ? null : (xU.x = dU.x / gU * 100, xU.y = dU.y / pU * 100, xU)
    }

    function PU(UU, uU) {
      return sU(UU, cU(UU, uU))
    }

    function hU(UU, uU) {
      const FU = GU(UU, cU(UU, uU));
      return FU && {
        x: FU.x,
        y: FU.y
      }
    }

    function EU(UU) {
      var uU, FU;
      return 1 / (null !== (uU = null === (FU = UU.Io.EgU()) || void 0 === FU ? void 0 : FU.projectionMatrix[0]) && void 0 !== uU ? uU : UU.Io.vY().activeCamera.getProjectionMatrix().m[0])
    }

    function yU(UU, uU, FU) {
      const tU = UU.Io.EgU(),
        aU = tU ? tU.worldMatrix : UU.Io.vY().activeCamera.getWorldMatrix().m,
        gU = UU.aK;
      for (let pU = 0; pU < 3; pU++) uU[pU] = aU[12 + pU] + gU[pU], FU[pU] = aU[8 + pU];
      pU().normalize(FU, FU)
    }

    function cU(UU, uU) {
      const FU = UU.aK,
        tU = UU.Io.EgU(),
        aU = tU ? vU.lFU(tU.eye[0], tU.eye[1], tU.eye[2]) : UU.Io.camera.globalPosition;
      return KU[0] = uU[0] - FU[0] - aU.x, KU[1] = uU[1] - FU[1] - aU.y, KU[2] = uU[2] - FU[2] - aU.z, pU().normalize(KU, KU), KU
    }

    function zU(UU, uU) {
      return (0, nU.g)(UU, uU, nU.c, (0, nU.n)())
    }
  },
  42350: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => WU
    });
    var tU = FU(221),
      aU = FU(402),
      gU = FU.n(aU),
      pU = FU(39648),
      nU = FU(39651),
      NU = FU(2841);
    const dU = tU.e.Eb * tU.e.playerEyeToHeightRatio,
      AU = 250,
      oU = 1.1,
      WU = new class {
        constructor() {
          this.entities = new Map, this.playing = new Map, this.msSinceLastScan = 0
        }
        add(UU, uU) {
          this.entities.set(UU, uU)
        }
        update(UU, uU) {
          const FU = this.entities.get(UU);
          this.entities.set(UU, uU);
          const tU = this.playing.get(UU);
          tU && (FU && FU.soundName === uU.soundName ? (tU.sound.setRelativeVolume(uU.volume), tU.sound.rate(uU.rate), tU.sound.setPannerAttr({
            refDistance: uU.refDistance
          })) : this.stopEntity(UU))
        }
        remove(UU) {
          this.stopEntity(UU), this.entities.delete(UU)
        }
        Bo(UU) {
          this.msSinceLastScan += UU, this.msSinceLastScan < AU || (this.msSinceLastScan = 0, this.scan())
        }
        stopEntity(UU) {
          const uU = this.playing.get(UU);
          uU && (uU.sound.stop(), this.playing.delete(UU))
        }
        startEntity(UU, uU, FU) {
          const tU = (0, nU.f)(uU.soundName);
          if (!tU) return console.error(`AudioEntityManager: no sound found for "${uU.soundName}", dropping audio entity ${UU}`), void this.remove(UU);
          const aU = pU.d.play(tU, uU.volume, FU, uU.maxHearDist, uU.refDistance, !0);
          aU.rate(uU.rate), this.playing.set(UU, {
            sound: aU,
            lastPos: gU().clone(FU)
          })
        }
        scan() {
          const UU = (0, NU.i)();
          if (!UU) return;
          const uU = UU.Gy.mC(UU.pY);
          if (uU)
            for (const [FU, tU] of this.entities) {
              if (!UU.Gy.ZtU(FU, "position")) continue;
              const aU = UU.Gy.mC(FU),
                pU = gU().sqrDist(uU, aU),
                nU = this.playing.get(FU);
              if (nU) {
                const UU = tU.maxHearDist * oU;
                pU > UU * UU ? this.stopEntity(FU) : gU().equals(aU, nU.lastPos) || (nU.sound.setPosition([aU[0], aU[1] + dU, aU[2]]), gU().copy(nU.lastPos, aU))
              } else pU <= tU.maxHearDist * tU.maxHearDist && this.startEntity(FU, tU, aU)
            }
        }
      }
  },
  39391: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => NU
    });
    var tU = FU(10951),
      aU = FU(8166),
      gU = FU(39397);
    const pU = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      nU = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function NU(UU, uU) {
      if (UU instanceof aU.h) return {
        at: pU[uU],
        code: 0
      };
      const FU = (0, tU.g)(UU),
        NU = "number" === typeof FU ? FU : 0;
      return null !== (0, gU.g)(NU).name ? {
        at: "refused",
        code: NU
      } : {
        at: nU[uU],
        code: NU
      }
    }
  },
  10951: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => gU,
      g: () => pU,
      i: () => nU,
      j: () => dU,
      n: () => NU
    });
    var tU = FU(221),
      aU = FU(6136);

    function gU(UU) {
      return pU(UU) === tU.d.gameOrPluginOnPlayerAuthRejected.code
    }

    function pU(UU) {
      return "object" === typeof UU && null !== UU ? UU.code : void 0
    }

    function nU(UU) {
      var uU;
      return null !== (uU = Object.keys(aU.e).find((uU => aU.e[uU] === UU))) && void 0 !== uU ? uU : null
    }

    function NU(UU) {
      return "notWhitelisted" === UU ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const dU = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  42386: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => AU
    });
    var tU = FU(1471),
      aU = FU(1663),
      gU = FU(22),
      pU = FU(1640),
      nU = FU(1646),
      NU = FU(1862),
      dU = FU(39794);

    function AU(UU) {
      let {
        Qu: uU,
        ru: FU
      } = UU;
      const AU = null !== uU && void 0 !== uU ? uU : (0, nU.c)().gameNameWithVariation;
      (0, tU.E)(AU) && ((0, dU.o)(), (0, pU.eb)((() => {
        console.log("Received matchmaking order from game server to game", uU), (0, gU.k)("inGameReplay"), (0, NU.navigatePreserveSearch)((0, aU.c)(AU, null !== FU && void 0 !== FU ? FU : void 0))
      }), "video_start"))
    }
  },
  42378: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => AU,
      e: () => NU,
      g: () => dU,
      h: () => oU
    });
    var tU = FU(2400),
      aU = FU(25),
      gU = FU(1667),
      pU = FU(1512);
    const nU = new Map;

    function NU(UU, uU) {
      aU.h.ao("newUiRequest", {
        id: UU,
        clientParameters: uU
      }, !0)
    }

    function dU(UU) {
      aU.h.ao("removeUiRequest", UU, !0);
      const uU = nU.get(UU);
      uU && (uU.tearDownNotification(), nU.delete(UU))
    }

    function AU() {
      aU.h.ao("clearUiRequests");
      for (const UU of nU.values()) UU.tearDownNotification();
      nU.clear()
    }

    function oU(UU, uU, FU, aU) {
      const NU = "string" === typeof uU ? {
          translationKey: uU
        } : uU,
        dU = gU.NotificationProvider.showPromptPopup({
          title: NU.translationKey,
          textOpts: {
            title: (0, pU.j)(NU.params, tU.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: FU,
          unlockPointerKey: "uiRequestPopup"
        });
      nU.set(UU, dU), dU.getResult().then((uU => {
        nU.delete(UU), "notificationTornDown" !== uU && aU(uU)
      }))
    }
  },
  39397: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU,
      g: () => NU,
      k: () => pU,
      o: () => aU
    });
    var tU = FU(221);

    function aU(UU) {
      const uU = UU.endsWith(tU.j);
      return {
        text: (uU ? UU.slice(0, -tU.j.length) : UU) || null,
        dropsCache: uU
      }
    }
    const gU = "Either your internet isn't working or this is a bug.";

    function pU(UU, uU) {
      const FU = NU(UU);
      return null !== FU.name && "" === tU.d[FU.name].text && null !== uU ? uU : FU.reason
    }
    const nU = "You were removed from the game.";

    function NU(UU) {
      var uU;
      let FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const aU = null !== (uU = Object.keys(tU.d).find((uU => tU.d[uU].code === UU))) && void 0 !== uU ? uU : null;
      if (null === aU) return {
        code: UU,
        name: aU,
        reason: null !== FU && void 0 !== FU ? FU : `${gU}\nCode: ${UU}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: pU,
        canReconnect: NU = !1
      } = tU.d[aU], dU = UU === tU.d.outdatedVersion.code || UU === tU.d.loadRecaptchaError.code;
      return {
        code: UU,
        name: aU,
        reason: "" !== pU ? pU : null !== FU && void 0 !== FU ? FU : UU === tU.d.gameOrPluginKick.code ? nU : `Code: ${UU}`,
        canReconnect: NU,
        automaticallyReconnect: UU === tU.d.customGameUpdated.code || UU === tU.d.duplicateLobbyNameError.code,
        requiresRefresh: dU
      }
    }
  },
  42374: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => tU
    });
    class tU {
      constructor() {
        this.members = new Map
      }
      apply(UU) {
        const uU = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const tU of UU.Lt) {
          let UU = this.members.get(tU.et);
          if (UU || (UU = {
              name: null,
              settings: {}
            }, this.members.set(tU.et, UU), uU.added.push(tU.et)), null !== tU.bt && (UU.name = tU.bt), null !== tU.Ct || tU.vt.length > 0) {
            const FU = null === tU.Ct ? {} : JSON.parse(tU.Ct);
            Object.assign(UU.settings, FU);
            for (const uU of tU.vt) delete UU.settings[uU], FU[uU] = void 0;
            uU.settingChanges.push({
              playerId: tU.et,
              settings: FU
            })
          }
        }
        for (const tU of UU.st) {
          const UU = this.members.get(tU);
          var FU;
          if (UU) this.members.delete(tU), uU.removed.push({
            playerId: tU,
            name: null !== (FU = UU.name) && void 0 !== FU ? FU : void 0
          })
        }
        return uU
      }
      has(UU) {
        return this.members.has(UU)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(UU) {
        var uU, FU;
        return null !== (uU = null === (FU = this.members.get(UU)) || void 0 === FU ? void 0 : FU.name) && void 0 !== uU ? uU : void 0
      }
      getSettings(UU) {
        var uU;
        return null === (uU = this.members.get(UU)) || void 0 === uU ? void 0 : uU.settings
      }
      getSetting(UU, uU) {
        var FU;
        return null === (FU = this.members.get(UU)) || void 0 === FU ? void 0 : FU.settings[uU]
      }
      clear() {
        this.members.clear()
      }
    }
  },
  42403: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU,
      f: () => aU
    });
    const tU = ["description", "label"];

    function aU(UU) {
      const uU = UU.type;
      return {
        type: uU,
        params: UU[uU]
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);