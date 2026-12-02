export const id = 184;
export const ids = [184];
export const modules = {
  42053: (VV, XV, PV) => {
    function tV(VV) {
      return !(!VV.lobbyLeaderboardInfo && !VV.lobbyManage)
    }
    PV.d(XV, {
      d: () => tV
    })
  },
  41981: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => fV
    });
    var tV = PV(32),
      pV = PV(2323);

    function fV(VV) {
      let {
        taskId: XV,
        progress: PV
      } = VV;
      const tV = pV.c.get("_tasks");
      null !== tV && void 0 !== tV && tV[XV] && pV.c.apply({
        _tasks: {
          ...tV,
          [XV]: {
            ...tV[XV],
            progress: PV
          }
        }
      })
    }
    tV.j.subscribe("clientTaskProgress", (VV => {
      fV(VV)
    }))
  },
  41925: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => tP,
      g: () => XP,
      h: () => PP
    });
    var tV = PV(2691),
      pV = PV(185),
      fV = PV(219),
      IV = PV(676),
      SV = PV(42),
      gV = PV(2718),
      jV = PV(2824),
      ZV = PV(2778),
      cV = PV(1379);
    const bV = new WeakMap;
    class kV {
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
          zcV: !0
        };
        this.callbacks = XV, this.options = PV, this.apV = void 0, this.sessionId = void 0, this.eC = [], this.ucV = !1, this.KL = !1, this.vcV = void 0, this.nC = 0, this.aSV = 0, this.DcV = (VV, XV) => {
          if (this.KL) return;
          const PV = Number(VV);
          this.ucV ? this.BcV(PV, XV) : this.eC.push({
            id: PV,
            payload: XV
          })
        }, this.dispose = () => {
          this.KL || (this.KL = !0, bV.delete(this), this.eC.length = 0, this.vcV())
        }, this.apV = VV, this.sessionId = VV.sessionId, bV.set(this, []), this.vcV = this.QcV()
      }
      hcV(VV) {
        this.vcV(), this.apV = VV, this.sessionId = VV.sessionId, this.nC = 0, this.aSV = 0, this.vcV = this.QcV()
      }
      get ZC() {
        return this.aSV
      }
      QcV() {
        const VV = this.apV.Gw("*", this.DcV);
        return this.options.zcV && this.apV.WU(this.dispose), VV
      }
      BcV(VV, XV) {
        try {
          (0, jV.rc)(VV) && (XV = (0, jV.b)(VV, ZV.Vc.from(XV)));
          const PV = bV.get(this)[VV];
          if ("function" !== typeof PV) {
            if (this.callbacks.qcV) return void this.callbacks.qcV(VV, XV);
            throw new Error(`No onMessage handler registered for message id ${VV}`)
          }
          PV(XV)
        } catch (PV) {
          this.callbacks.GcV(`Error in onMessage ${VV} with payload ${JSON.stringify(XV)}`, PV)
        } finally {
          this.nC++
        }
      }
      JcV() {
        for (const {
            id: VV,
            payload: XV
          }
          of this.eC) {
          if (this.KL) break;
          this.BcV(VV, XV)
        }
        this.eC.length = 0
      }
      WK() {
        return this.KL
      }
      NcV() {
        if (this.ucV || this.KL) throw new Error("Trying to getOnMessageRegistrationHandler after registration finished");
        return {
          Gw: (VV, XV) => {
            if (this.ucV || this.KL) throw new Error("Trying to call onMessage after registration finished");
            this.Gw(VV, XV)
          },
          finishRegistration: () => {
            if (this.KL) throw new Error("Cannot finish message registration after disposal");
            this.ucV = !0, this.JcV()
          }
        }
      }
      Gw(VV, XV) {
        var PV, tV;
        null === (PV = (tV = this.callbacks).RcV) || void 0 === PV || PV.call(tV);
        const pV = bV.get(this);
        for (; VV > pV.length;) pV[pV.length] = null;
        pV[VV] = XV
      }
      send(VV, XV) {
        this.McV(), (0, cV.w)(XV) ? this.apV.mC(VV, XV) : this.apV.send(VV, XV)
      }
      McV() {
        var VV, XV;
        (this.aSV++, 5 === LV++) && (!1 !== (null === (VV = (XV = this.callbacks).RcV) || void 0 === VV ? void 0 : VV.call(XV)) && (LV = 0))
      }
      Jw() {
        this.dispose(), this.apV.Jw()
      }
      leave() {
        this.dispose(), this.apV.leave()
      }
    }
    let LV = 0;
    var TV = PV(2721);
    class wV extends kV {
      constructor(VV) {
        super(VV, {
          RcV: () => ((0, SV.t)(!0) && (0, tV.fC)(), !SV.s),
          GcV: (VV, XV) => {
            var PV;
            null === (PV = (0, gV.f)()) || void 0 === PV || PV.rT(VV, XV)
          }
        }, {
          zcV: !1
        }), (0, TV.i)(VV)
      }
      sC(VV, XV) {
        return !!(0, TV.n)((0, TV.e)(), this.apV, VV, XV) && (this.McV(), !0)
      }
      hcV(VV) {
        this.AcV(), super.hcV(VV), (0, TV.i)(VV)
      }
      Jw() {
        super.Jw(), this.AcV()
      }
      AcV() {
        this.apV.aY.jc.yG = void 0
      }
    }
    var nV = PV(32),
      eV = PV(2323),
      sV = PV(2068),
      YV = PV(39352),
      UV = PV(41927),
      CV = PV(40933),
      lV = PV(40689),
      EV = PV(674),
      OV = PV(41334);

    function FV(VV, XV, PV) {
      const tV = function(VV) {
          const XV = new Int32Array(VV.length * OV.c);
          return VV.forEach(((VV, PV) => {
            const tV = PV * OV.c;
            if (4 === VV.length) {
              const [PV, pV, fV, IV] = VV;
              XV.set([PV, pV, fV, PV, pV, fV, IV], tV)
            } else {
              const [PV, pV, fV, IV, SV, gV, jV] = VV;
              XV.set([PV, fV, SV, pV, IV, gV, jV], tV)
            }
          })), XV
        }(PV),
        pV = (XV, PV, tV, pV) => {
          VV.setBlockNoMulti(XV, PV, tV, pV, !0)
        };
      VV.client.gameRecorder.isCapturing() ? (0, OV.qb)(tV, (0, OV.mb)(tV), pV) : VV.rb.uc.oW(tV, {
        L_: pV,
        isHookId: XV => VV.blockChangeHasHooks(XV),
        watched: () => function(VV, XV, PV) {
          const tV = [],
            pV = (VV, XV, PV) => {
              tV.push(VV, XV, PV)
            },
            fV = new Set;
          for (let IV = 0; IV < PV.length; IV += OV.c)
            for (let XV = (0, EV.X)(PV[IV]); XV <= (0, EV.X)(PV[IV + 3]); XV++)
              for (let tV = (0, EV.X)(PV[IV + 1]); tV <= (0, EV.X)(PV[IV + 4]); tV++)
                for (let SV = (0, EV.X)(PV[IV + 2]); SV <= (0, EV.X)(PV[IV + 5]); SV++) {
                  const PV = `${XV}|${tV}|${SV}`;
                  fV.has(PV) || (fV.add(PV), VV.blockDataOwner.forEachDataCell(XV, tV, SV, pV))
                }
          return XV.forEachCell(pV), Int32Array.from(tV)
        }(VV, XV, tV)
      }), VV.rb.vPV()
    }

    function KV(VV) {
      VV.UpV = new Set, VV.EpV = new Set, VV.CpV = new Set, VV.OpV = new Set, VV.lpV = [], VV.FpV = [], VV.Rm = new Set, VV.OV = [], VV.Am = []
    }
    class rV {
      constructor(VV) {
        this.rb = VV
      }
      register(VV) {
        const XV = this.rb,
          PV = (0, gV.d)();
        VV.Gw(jV.W, (VV => {
          XV.uc.UpV.add(VV), XV.uc.EpV.delete(VV)
        })), VV.Gw(jV.bb, (VV => {
          XV.uc.EpV.add(VV), XV.uc.UpV.delete(VV)
        })), VV.Gw(jV.ae, (VV => {
          XV.uc.EpV.delete(VV), XV.uc.UpV.delete(VV)
        })), VV.Gw(jV.ab, (VV => {
          XV.uc.CpV.add(VV), XV.uc.OpV.delete(VV)
        })), VV.Gw(jV.gb, (VV => {
          XV.uc.OpV.add(VV), XV.uc.CpV.delete(VV)
        })), VV.Gw(jV.he, (VV => {
          XV.uc.OpV.delete(VV), XV.uc.CpV.delete(VV)
        })), VV.Gw(jV.Z, (VV => {
          (0, cV._)(VV, XV.uc.FpV), (0, cV._)(VV, XV.uc.lpV), XV.uc.lpV.push(VV)
        })), VV.Gw(jV.eb, (VV => {
          (0, cV._)(VV, XV.uc.lpV), (0, cV._)(VV, XV.uc.FpV), XV.uc.FpV.push(VV)
        })), VV.Gw(jV.ee, (VV => {
          (0, cV._)(VV, XV.uc.lpV), (0, cV._)(VV, XV.uc.FpV)
        })), VV.Gw(jV.Hf, (VV => {
          let {
            oV: PV,
            hV: tV
          } = VV;
          tV ? XV.uc.Rm.delete(PV) : XV.uc.Rm.add(PV)
        })), VV.Gw(jV.Df, (VV => {
          let {
            OV: tV,
            FV: pV
          } = VV;
          PV.updateWalkThroughRect(XV.GJ, tV, pV)
        })), (0, tV.onGameResetOnce)((() => {
          KV(XV.uc)
        })), VV.Gw(jV.mc, (VV => {
          CV.c.applyServerUpdate(VV)
        })), VV.Gw(jV.mb, (VV => {
          PV.applyServerBlocks((() => {
            ! function(VV, XV) {
              for (const {
                  FP: PV,
                  KP: tV
                }
                of XV) {
                const XV = lV.e[tV];
                if (XV) {
                  const {
                    compX: tV,
                    compY: pV,
                    compZ: fV,
                    mainMultiblock: IV
                  } = XV;
                  VV.Rw(PV[0] - tV, PV[1] - pV, PV[2] - fV, IV)
                }
              }
              for (const {
                  FP: PV,
                  KP: tV,
                  rP: pV
                }
                of XV) VV.setBlockNoMulti(PV[0], PV[1], PV[2], tV, !0), VV.blockDataOwner.setBlockData(PV[0], PV[1], PV[2], null === pV ? void 0 : JSON.parse(pV)), VV.blockAdded(PV[0], PV[1], PV[2], tV)
            }(PV, VV)
          })), nV.j.mZ("changeBlockFail", VV), nV.j.mZ("blockChangeRefused"), PV.client.triggerGameCallback("onChangeBlockFail", VV), nV.j.mZ("EditBoard", {
            pos: null
          }), nV.j.mZ("EditCodeBlock", {
            pos: null,
            canChangePos: null
          })
        }));
        const pV = VV => {
          PV.applyServerBlocks((() => {
            FV(PV, CV.c, VV)
          }))
        };
        VV.Gw(jV.Ob, pV), VV.Gw(jV.ec, pV), VV.Gw(jV.tf, (VV => {
          let {
            fp: XV,
            Ip: tV
          } = VV;
          if (PV.m_(XV[0], XV[1], XV[2])) {
            const VV = (0, gV.d)().mY(XV[0], XV[1], XV[2]);
            (0, gV.d)().updateMailboxContents(XV[0], XV[1], XV[2], VV, tV)
          }
        })), VV.Gw(jV.ze, (VV => {
          let {
            pos: XV,
            data: tV
          } = VV;
          PV.blockDataOwner.setBlockData(XV[0], XV[1], XV[2], tV), PV.blockAdded(XV[0], XV[1], XV[2], PV.mY(XV[0], XV[1], XV[2]))
        }))
      }
    }
    var WV = PV(40024),
      dV = PV(39230),
      aV = PV(40965),
      iV = PV(40804),
      zV = PV(40987);
    class uV {
      constructor(VV, XV) {
        this.rb = VV, this.setUpQueuedEntity = XV
      }
      register(VV) {
        const XV = this.rb,
          PV = (0, gV.d)();
        VV.Gw(jV.V, (VV => {
          let {
            VV: XV,
            XV: PV
          } = VV;
          this.setUpQueuedEntity(XV), XV = (0, dV.e)(XV), (0, gV.d)().client.gameRecorder.recordBulletShot(XV, PV), nV.j.mZ(`bulletShot|${XV}`, {
            bulletDirections: PV
          })
        })), VV.Gw(jV.oc, (VV => {
          let {
            tX: XV,
            pX: PV
          } = VV;
          nV.j.mZ("damagedByOtherPlayer", {
            tX: XV,
            direction: PV
          }, !0)
        })), VV.Gw(jV.Bd, (VV => {
          nV.j.mZ("playerKilled", VV, !0), (0, dV.j)(VV.killerEId) && !(0, dV.j)(VV.deadEId) && nV.j.mZ("sessionReplayPlayerKill", {
            killstreak: VV.killstreak
          }), (0, gV.d)().client.gameRecorder.recordPlayerKilled(VV.deadEId, VV.killerEId, VV.withItem, VV.killstreak)
        })), VV.Gw(jV.Tb, (VV => {
          nV.j.mZ("customKillfeed", VV, !0), (0, gV.d)().client.gameRecorder.recordCustomKillfeed(VV.killer, VV.victim, VV.withItem)
        })), VV.Gw(jV.Ld, (VV => {
          let {
            wV: PV,
            nV: tV
          } = VV;
          this.setUpQueuedEntity(PV);
          const pV = XV.QE.HtV(PV);
          null !== pV && void 0 !== pV && pV.isGun() && pV.reload(Date.now(), tV)
        })), VV.Gw(jV.se, (VV => {
          let {
            HV: PV,
            mV: tV
          } = VV;
          const pV = tV ? (0, zV.f)(XV, tV) : void 0;
          nV.j.mZ("sendHitmarker", {
            HV: PV,
            screenPos: pV
          }, !0)
        })), VV.Gw(jV.Uc, (VV => {
          let {
            Up: tV,
            Cp: pV,
            Ep: fV,
            Op: IV,
            Fp: SV,
            Kp: gV,
            rp: jV
          } = VV;
          this.setUpQueuedEntity(tV), tV = (0, dV.e)(tV);
          const ZV = XV.QE.JtV(tV);
          if (ZV && (ZV.lastHurtTime = performance.now()), (0, aV.playRigHurt)(XV, tV, gV), nV.j.mZ("lifeformHurt", {
              eId: tV,
              rp: jV
            }), pV) {
            const VV = (0, zV.f)(XV, pV.mV);
            nV.j.mZ("yourAttackHit", {
              HV: IV,
              screenPos: VV,
              hitSelf: tV === XV.GJ
            })
          }
          tV === XV.GJ && (PV.shakePlayerCamera(tV, SV / 40, 200), nV.j.mZ("closeShopOnDamaged", null), nV.j.mZ("damagedByOtherPlayer", {
            tX: null,
            direction: gV,
            Fp: SV
          }, !0));
          const cV = XV.QE.jU(tV);
          if (cV && (fV || IV)) {
            const VV = [cV[0], cV[1] + 1, cV[2]];
            fV && (0, iV.i)(XV, iV.y, VV, 15), IV && (0, iV.i)(XV, iV.o, VV, 10)
          }
        })), VV.Gw(jV.Tc, (VV => {
          let {
            iP: PV,
            zP: tV,
            uP: pV
          } = VV;
          (0, WV.d)(XV).setHealthFrac((0, dV.e)(PV), pV), nV.j.mZ("lifeformHealthChanged", {
            eId: (0, dV.e)(PV),
            zP: tV,
            uP: pV
          })
        })), VV.Gw(jV.P, (VV => {
          let {
            VX: PV,
            XX: tV
          } = VV;
          (0, gV.d)().playerAttacked(XV.GJ, PV, tV)
        })), VV.Gw(jV.sb, (() => {
          const VV = XV.QE.HtV(XV.GJ);
          null !== VV && void 0 !== VV && VV.isChargeable() && VV.finishCharging(!1, Date.now())
        })), VV.Gw(jV._b, (VV => {
          let {
            ZV: XV,
            cV: PV,
            bV: tV,
            kV: pV,
            LV: fV,
            TV: IV
          } = VV;
          XV = (0, dV.e)(XV), (0, gV.d)().client.updateEffect(XV, PV, {
            displayName: tV,
            icon: pV,
            duration: fV,
            level: IV
          })
        })), VV.Gw(jV.Pd, (VV => {
          let {
            ZV: XV,
            cV: PV
          } = VV;
          XV = (0, dV.e)(XV), (0, gV.d)().client.removeEffect(XV, PV)
        })), VV.Gw(jV.of, (VV => {
          nV.j.mZ("ttbEffectMultiplier", VV)
        }))
      }
    }
    var vV = PV(41955),
      DV = PV(40021),
      BV = PV(3320),
      QV = PV(40993),
      oV = PV(39210),
      hV = PV(39215),
      qV = PV(39950),
      GV = PV(40046),
      JV = PV(40998),
      NV = PV(41961);
    class RV {
      constructor(VV, XV) {
        this.rb = VV, this.setUpQueuedEntity = XV
      }
      register(VV) {
        const XV = this.rb,
          PV = (0, gV.d)();
        VV.Gw(jV.cd, (VV => {
          let {
            eId: PV,
            settings: tV
          } = VV;
          (0, GV.d)(PV);
          for (const XV in tV)(0, GV.c)(PV, XV, tV[XV]);
          if ("canSee" in tV && XV.QE.MPV(PV, "hidingMeshManager")) {
            const VV = XV.QE.getState(PV, "hidingMeshManager");
            VV.canSee = (0, JV.b)("canSee", tV.canSee), VV._forceUpdate = !0
          }
        })), VV.Gw(jV.K, (VV => {
          let {
            Qf: PV,
            hf: tV,
            animationScript: pV,
            qf: fV,
            Gf: IV,
            Jf: SV,
            Nf: jV
          } = VV;
          PV = (0, dV.e)(PV);
          const ZV = null === pV && null !== SV ? (0, vV.f)(SV, jV) : pV;
          (0, gV.d)().client.gameRecorder.recordAnimateEntity(PV, tV, ZV, fV, IV), (0, WV.d)(XV).animations.animateEntity(PV, tV, pV, fV, IV, SV, jV), null !== pV || PV === XV.GJ && tV === DV.g.Emote && (0, gV.d)().client.cameraController.endTemporaryThirdPerson()
        })), VV.Gw(jV.re, (VV => {
          (0, NV.c)(VV)
        })), VV.Gw(jV.Ad, (VV => {
          for (const XV of VV)(0, QV.y)(XV);
          nV.j.mZ("playerCosmeticsUpdated", VV, !0)
        })), VV.Gw(jV.N, (VV => {
          for (const PV of VV)(0, qV.d)(XV, PV)
        })), VV.Gw(jV.gd, (VV => {
          (0, iV.k)(XV, (0, cV.o)(VV))
        })), VV.Gw(jV.jd, (VV => {
          BV.f[VV.xp] ? (0, iV.k)(XV, {
            ...BV.f[VV.xp],
            pos1: VV.pos1,
            pos2: VV.pos2
          }) : console.error(`Unknown preset id: ${VV.xp}`)
        })), VV.Gw(jV.xd, (VV => {
          var XV, PV;
          let {
            ef: tV,
            sf: pV,
            Yf: fV,
            Uf: IV
          } = VV, {
            lf: SV,
            Ef: jV
          } = null !== IV && void 0 !== IV ? IV : {};
          const {
            Cf: ZV
          } = null !== IV && void 0 !== IV ? IV : {};
          SV = null !== (XV = SV) && void 0 !== XV ? XV : void 0, jV = null !== (PV = jV) && void 0 !== PV ? PV : void 0, "string" === typeof ZV && this.setUpQueuedEntity(ZV), (0, gV.d)().client.gameRecorder.recordPlaySound(tV, pV, fV, IV), oV.c.play((0, hV.g)(tV), pV, ZV, SV, jV).rate(fV)
        })), VV.Gw(jV.xf, (VV => {
          for (const XV in VV) {
            const tV = VV[XV];
            for (const VV in tV) PV.client.meshCreator.handleParticleSystemUpdate(XV, VV, tV[VV])
          }
        }))
      }
    }
    var MV = PV(40676),
      AV = PV(40634);
    class yV {
      constructor(VV) {
        this.rb = VV
      }
      register(VV) {
        const XV = this.rb,
          PV = (0, gV.d)();

        function tV() {
          return XV.QE.dtV(XV.GJ)
        }
        VV.Gw(jV.Ac, (VV => {
          let {
            Wp: PV,
            dp: tV,
            ap: pV,
            zp: fV,
            vp: IV,
            Dp: SV,
            Bp: gV,
            Qp: jV,
            hp: ZV
          } = VV;
          if (!XV.QE.MPV(PV, "itemState")) return void(0, MV.h)(XV, PV, [IV, SV, gV], tV, {
            amount: pV,
            attributes: JSON.parse(fV),
            Qp: jV,
            size: ZV
          });
          const cV = XV.QE.getState(PV, "itemState");
          cV.amount = pV, cV.Qp = jV, cV.creationTime = Date.now(), (0, AV.setServerPosition)(XV.QE.getState(PV, "smoothToServerPos"), IV, SV, gV)
        })), VV.Gw(jV.ib, (VV => {
          (0, WV.d)(XV).setCantPickUp(VV, !0), XV.QE.MPV(VV, "itemState") && (XV.QE.getState(VV, "itemState").Qp = !0)
        })), VV.Gw(jV._d, (VV => {
          (0, WV.d)(XV).setCantPickUp(VV, !1), XV.QE.MPV(VV, "itemState") && (XV.QE.getState(VV, "itemState").Qp = !1)
        })), VV.Gw(jV.rd, (VV => {
          let {
            pickUpItems: XV,
            pickUpAckSeq: PV
          } = VV;
          for (const {
              name: pV,
              amount: fV,
              attributes: IV
            }
            of XV) tV().pickUpItem({
            name: pV,
            amount: fV,
            typeObj: MV.x[pV],
            attributes: IV
          });
          (0, gV.d)().client.inventoryPrediction.serverChangeApplied(PV)
        })), VV.Gw(jV.Qe, (VV => {
          let {
            index: PV,
            name: tV,
            amount: pV,
            attributes: fV,
            setSlotAckSeq: IV
          } = VV;
          const SV = XV.QE.atV(XV.GJ);
          (PV < SV.playerInventory.numSlots || SV.PP || SV.inCreative) && SV.setItemSlot(PV, tV, pV, fV), (0, gV.d)().client.inventoryPrediction.serverChangeApplied(IV)
        })), VV.Gw(jV.yc, (VV => {
          (0, gV.d)().client.inventoryPrediction.acknowledge(VV)
        })), VV.Gw(jV.I, (VV => {
          let {
            vP: XV,
            DP: PV,
            BP: tV,
            QP: pV
          } = VV;
          (0, gV.d)().client.itemDropPrediction.onActionItemDrops(XV, PV, tV, pV)
        })), VV.Gw(jV.Ib, (VV => {
          tV().clearInventory(), (0, gV.d)().client.inventoryPrediction.serverChangeApplied(VV)
        })), VV.Gw(jV.Se, (VV => {
          nV.j.mZ("setSelectedInventorySlotI", VV, !0)
        })), VV.Gw(jV.zb, (VV => {
          let {
            Gt: PV,
            Jt: tV,
            Nt: pV,
            Rt: fV,
            Mt: IV,
            yt: SV,
            xt: jV,
            Ht: ZV
          } = VV;
          const cV = XV.QE.atV(XV.GJ);
          if (SV) {
            const {
              XP: VV,
              SP: XV
            } = ZV;
            return (0, gV.d)().client.inventoryPrediction.fPV(XV, (() => {
              cV.chestRefreshed(tV, pV, fV, jV, VV)
            })) && nV.j.mZ("chestToggleFromServer", !1, !0), void nV.j.mZ("chestRefreshedFromServer")
          }(PV || cV.PP) && (PV ? (cV.chestOpened(tV, pV, fV, IV, jV), null !== IV && (0, gV.d)().client.ironChestPasskeyCache.onChestOpened(fV, IV)) : cV.chestClosed(), nV.j.mZ("chestToggleFromServer", PV, !0))
        })), VV.Gw(jV.Xb, (VV => {
          let {
            craftingRecipeItemName: tV,
            recipesForItem: pV
          } = VV;
          tV ? PV.craftingManager.editRecipesForPlayer(XV.GJ, tV, pV) : PV.craftingManager.resetAllPlayerRecipes(XV.GJ), nV.j.mZ("craftingRecipesEdited", {
            itemName: tV,
            recipesForItem: pV
          })
        })), VV.Gw(jV.Td, (VV => {
          let {
            PV: XV,
            tV: PV,
            pV: pV
          } = VV;
          tV().removeItemName(XV, PV), (0, gV.d)().client.inventoryPrediction.serverChangeApplied(pV)
        })), VV.Gw(jV.Sd, (VV => {
          let {
            nf: tV
          } = VV;
          PV.craftingManager.removeRecipes(XV.GJ, tV), nV.j.mZ("craftingRecipesEdited", {
            itemName: tV,
            recipesForItem: []
          })
        }))
      }
    }
    var xV = PV(7922),
      HV = PV(40496),
      mV = PV(420),
      VX = PV.n(mV),
      XX = PV(5834),
      PX = PV(40575),
      tX = PV(41152),
      pX = PV(40489);
    class fX {
      constructor(VV, XV) {
        this.rb = VV, this.setUpQueuedEntity = XV
      }
      register(VV) {
        const XV = this.rb,
          PV = (0, gV.d)();
        VV.Gw(jV.jf, (VV => {
          let {
            MV: PV,
            AV: pV,
            yV: fV,
            xV: IV
          } = VV;
          const SV = [pV, fV, IV];
          XV.QE.setPosition(XV.GJ, SV), (0, tV.sendColyMessage)(jV.dh, {
            zg: PV,
            ug: XX.f
          }), nV.j.mZ("localPlayerTeleported", {
            pos: SV,
            isCorrection: !1
          })
        })), VV.Gw(jV.pd, (VV => {
          let {
            uf: XV,
            vf: PV,
            Df: tV,
            Bf: pV
          } = VV;
          this.setUpQueuedEntity(XV);
          const fV = [PV, tV, pV];
          nV.j.mZ(`otherPlayerTeleported|${XV}`, {
            pos: fV
          })
        })), VV.Gw(jV.Dd, (VV => {
          let {
            Sp: PV,
            gp: pV,
            jp: fV,
            Zp: IV,
            cp: SV,
            bp: gV,
            kp: ZV,
            Tp: cV,
            Lp: bV,
            ep: kV
          } = VV;
          const LV = [pV, fV, IV];
          XV.QE.setPosition(XV.GJ, LV);
          const TV = XV.QE.jtV(XV.GJ),
            wV = XV.QE.p_(XV.GJ);
          VX().set(wV.DH, 0, 0, 0), VX().set(wV.mH, 0, 0, 0), VX().set(wV.sw, SV, gV, ZV), wV.Zm(), TV._flying = null !== kV, kV ? (TV.flyAccel.sp = kV.sp, TV.flyAccel.Yp = kV.Yp) : TV.flyAccel.reset(), cV && TV.movementType === xV.n.GLIDING && (TV.wp = cV.wp, VX().copy(TV.np, cV.np)), (0, tV.sendColyMessage)(jV.dh, {
            zg: PV,
            ug: XX.f
          }), nV.j.mZ("localPlayerTeleported", {
            pos: LV,
            isCorrection: !0
          })
        })), VV.Gw(jV.We, (VV => {
          let {
            vehicleEId: XV,
            overrides: PV
          } = VV;
          (0, gV.d)().applyRiddenVehicleSettingOverrides(XV, PV)
        })), VV.Gw(jV.Bf, (VV => {
          let {
            fV: PV,
            IV: tV,
            SV: pV
          } = VV;
          const fV = XV.QE.jtV(XV.GJ).physicsState.type === xV.o.SLEEPING && PV === xV.o.DEFAULT;
          (0, gV.d)().updatePositionAndPhysics(XV.GJ, {
            type: PV,
            tier: tV
          }, !0, pV), fV && (0, gV.d)().updateHeldVehicleStatus()
        })), VV.Gw(jV.ob, (VV => {
          let {
            fX: PV,
            IX: tV
          } = VV;
          XV.QE.rtV(XV.GJ).setPose(PV, tV)
        })), VV.Gw(jV.Ce, (VV => {
          const {
            fc: PV,
            SpV: tV
          } = (0, HV.g)([VV[0], VV[1], VV[2]]);
          pX.b.setLookDirection(XV, PV, tV), (0, PX.w)(PV, tV);
          const pV = XV.QE.rtV(XV.GJ);
          pV && (pV.heading = PV)
        })), VV.Gw(jV.Fe, (VV => {
          PV.client.cameraController.setCameraZoom(VV)
        })), VV.Gw(jV.bf, (VV => {
          let {
            gV: tV,
            jV: pV
          } = VV;
          PV.shakePlayerCamera(XV.GJ, tV, pV)
        })), VV.Gw(jV.Fc, (VV => {
          XV.QE.rtV(XV.GJ).jumpMultiplier.setMultiplierType("jumpEffectAmount", VV)
        })), (0, tV.onGameResetOnce)((() => {
          XV.QE.rtV(XV.GJ).jumpMultiplier.setMultiplierType("jumpEffectAmount", 1)
        })), VV.Gw(jV.L, (VV => {
          XV.QE.p_(XV.GJ).applyImpulse(VV)
        })), VV.Gw(jV.Ze, (VV => {
          const PV = XV.QE.p_(XV.GJ);
          VX().set(PV.DH, 0, 0, 0), VX().set(PV.mH, 0, 0, 0), VX().copy(PV.sw, VV), PV.Zm()
        })), (0, tV.onGameResetOnce)((() => {
          (0, tX.setFloatingYValue)(XV.QE.getState(XV.GJ, "physics"), XV.QE.Z8(XV.GJ), null)
        })), VV.Gw(jV.bc, (VV => {
          let {
            lP: PV,
            EP: tV,
            OP: pV
          } = VV;
          const fV = (0, dV.e)(PV);
          if (fV === XV.GJ) {
            const VV = XV.QE.Z8(XV.GJ).position;
            pV ??= Math.floor(VV[1]) - 1, (0, tX.setFloatingYValue)(XV.QE.getState(XV.GJ, "physics"), XV.QE.Z8(XV.GJ), tV ? pV : null)
          }(0, WV.d)(XV).setFloating(fV, tV, pV);
          const IV = XV.QE.getState(fV, "floating");
          IV && (IV.isFloating = tV, IV.OP = tV ? pV : null)
        }))
      }
    }

    function IX(VV, XV, PV, tV, pV) {
      let fV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!VV.QE.WtV(VV.GJ)) return console.log("Got resync inven but don't have inven component"), void XV.acknowledge(tV);
      fV && console.error("Had to sync inven"), XV.fPV(tV, pV) && PV.mZ("chestToggleFromServer", !1, !0), PV.mZ("syncedInvenFromServer")
    }
    var SX = PV(41965),
      gX = PV(10687),
      jX = PV(41969),
      ZX = PV(2329);
    var cX = PV(5814);

    function bX(VV) {
      const XV = VV.uc;
      let PV = 0,
        pV = -1,
        IV = -1 / 0,
        SV = null,
        gV = !0;
      const ZV = () => {
        if (++PV % 10 !== 0) return;
        const ZV = (0, tV.getLastReceivedPacketId)();
        if (ZV <= pV) return;
        const [cV, bV, kV] = VV.QE.jU(VV.GJ), LV = ! function(VV) {
          var XV;
          let PV = null === (XV = VV.QE.kpV(VV.GJ)) || void 0 === XV ? void 0 : XV.UL;
          if (void 0 === PV) return !1;
          const tV = new Set;
          for (; void 0 !== PV && !tV.has(PV);) {
            var pV;
            tV.add(PV);
            const XV = VV.QE.getState(PV, "smoothToServerPos"),
              fV = Array.isArray(XV) ? null : null === XV || void 0 === XV ? void 0 : XV.serverPosition;
            if (fV) {
              const XV = VV.QE.jU(PV);
              if (Math.abs(XV[0] - fV[0]) > 10 || Math.abs(XV[1] - fV[1]) > 10 || Math.abs(XV[2] - fV[2]) > 10) return !0
            }
            PV = null === (pV = VV.QE.kpV(PV)) || void 0 === pV ? void 0 : pV.UL
          }
          return !1
        }(VV) && function(VV, XV, PV, tV) {
          const pV = fV.e.wc;
          for (let fV = 0; fV < VV.length; fV++) {
            const IV = VV[fV];
            if (!(0, cX.g)(XV, PV, tV, IV[0] * pV, IV[1] * pV, IV[2] * pV)) return !1
          }
          return !0
        }(XV.tw.Ic, cV, bV, kV), TV = null === SV || Math.abs(cV - SV[0]) > 8 || Math.abs(bV - SV[1]) > 8 || Math.abs(kV - SV[2]) > 8, wV = !gV || TV || performance.now() - IV >= 1e4;
        gV = LV, LV && wV && (pV = ZV, IV = performance.now(), SV = [cV, bV, kV], (0, tV.sendColyMessage)(jV.Ig, {
          zZ: ZV
        }))
      };
      return VV.on("rc", ZV), () => {
        VV.off("rc", ZV)
      }
    }
    var kX = PV(41973),
      LX = PV(1799),
      TX = PV(4370),
      wX = PV(2170),
      nX = PV(4548),
      eX = PV(6210);
    class sX {
      constructor(VV, XV, PV) {
        this.rb = VV, this.gameNameWithVariation = XV, this.connectionResume = PV, this.stopChunkReports = () => {}, this.replayResume = null
      }
      clearUiRequestsAndQTEs() {
        eX.d.reset(), (0, SX.c)()
      }
      startChunkReports() {
        const VV = function(VV) {
            let XV = null,
              PV = -1 / 0,
              pV = null;
            const fV = () => {
                pV = null;
                const fV = Math.ceil(VV.lq[0]),
                  IV = Math.ceil(VV.lq[1]);
                XV && XV[0] === fV && XV[1] === IV || (XV = [fV, IV], PV = performance.now(), (0, tV.sendColyMessage)(jV.Gg, {
                  vg: fV,
                  Dg: IV
                }))
              },
              IV = () => {
                null === pV && (pV = setTimeout(fV, Math.max(0, PV + 250 - performance.now())))
              };
            return fV(), VV.on("addRemoveDistanceChanged", IV), () => {
              VV.off("addRemoveDistanceChanged", IV), null !== pV && (clearTimeout(pV), pV = null)
            }
          }(this.rb.uc),
          XV = bX(this.rb);
        this.stopChunkReports = () => {
          VV(), XV()
        }
      }
      restartChunkStreaming() {
        (0, PX.o)(this.rb, (0, gV.d)().recentChunkEdits.chunksEditedSince(this.connectionResume.getDroppedAt() - kX.b)), this.startChunkReports()
      }
      register(VV) {
        const XV = this.rb,
          PV = (0, gV.d)();
        VV.Gw(jV.$c, (VV => {
          eV.c.applyNewClientOptions(VV)
        })), VV.Gw(jV.td, (VV => {
          TX.b.onReceiveColyseusPing(VV)
        })), VV.Gw(jV.He, (VV => {
          let {
            key: XV,
            value: PV
          } = VV;
          (0, sV.setCookie)(this.gameNameWithVariation, XV, PV)
        })), VV.Gw(jV.Oe, (VV => {
          nV.j.mZ("setDiscordReportKey", VV)
        })), (0, tV.onGameResetOnce)((() => {
          this.stopChunkReports()
        })), VV.Gw(jV.tc, (pV => {
          const {
            kP: fV,
            LP: IV
          } = pV;
          if ((0, tV.setAdjustment)(IV), this.connectionResume.onInitialInfo(pV.TP, pV.wP), tV.offlineInputReplay.bC(pV.nP), this.connectionResume.isResuming()) {
            console.log("Resumed the connection as eId", fV);
            try {
              null === pV.eP && (0, gV.d)().client.inventoryPrediction.dropPending(), this.stopChunkReports(), KV(XV.uc), eV.c.apply({
                shopInfo: null,
                _shopVersion: ZX.c
              });
              const PV = XV.QE.atV(XV.GJ);
              PV.PP && (PV.chestClosed(), nV.j.mZ("chestToggleFromServer", !1, !0)), this.clearUiRequestsAndQTEs(), nV.j.mZ("initInfoReceived", VV)
            } finally {
              const VV = null === pV.eP ? null : {
                sync: null,
                endSeq: null
              };
              this.replayResume = VV, this.connectionResume.onResumeInitialInfo(pV.eP, (() => {
                VV.endSeq = (0, gV.d)().client.inventoryPrediction.lastActionSeq
              })), null === VV && this.restartChunkStreaming()
            }
          } else console.log("Local client is eId", fV), nV.j.mZ("sessionReplayJoinTicket", pV.CP), wX.d.markAdmitted(), (0, PX.s)(XV), nV.j.mZ("loadingScreenState", "loadingPage:loadingWorld"), XV.QJ = fV, XV.QE.MPV(XV.GJ, XV.QE.names.entityName) && XV.QE.pR(XV.GJ, XV.QE.names.entityName), (0, gV.d)().setEntityName(XV.QJ, (0, gV.d)().getRawEntityName(XV.GJ)), XV.Nw[XV.QJ] = {}, XV.QE.mN(XV.GJ, XV.QE.names.entityName), nV.j.mZ("initInfoReceived", VV), this.startChunkReports(), PV.client.onServerConnectionFinalised()
        })), VV.Gw(jV.oe, (() => {
          this.connectionResume.isResuming() ? this.connectionResume.onResumed((() => {
            const VV = this.replayResume;
            if (this.replayResume = null, !VV) return;
            this.restartChunkStreaming();
            const {
              inventoryPrediction: PV
            } = (0, gV.d)().client, {
              sync: pV
            } = VV, fV = new Set(tV.offlineInputReplay.takeDroppedActions());
            if (pV) {
              var IV;
              const tV = null !== (IV = VV.endSeq) && void 0 !== IV ? IV : PV.lastActionSeq;
              PV.forget((VV => VV > pV.SP && VV <= tV || fV.has(VV))), IX(XV, PV, nV.j, pV.SP, pV.load)
            } else PV.dropPending(), PV.askForSnapshot()
          })) : console.warn("ResumeComplete arrived without a resume")
        })), VV.Gw(jV.ef, (VV => {
          let {
            mX: PV,
            IP: tV,
            SP: pV
          } = VV;
          const {
            inventoryPrediction: fV
          } = (0, gV.d)().client, IV = () => {
            XV.QE.atV(XV.GJ).loadFromString(PV)
          };
          this.replayResume && (this.replayResume.sync = {
            SP: pV,
            load: IV
          }), IX(XV, fV, nV.j, pV, IV, tV)
        })), VV.Gw(jV.Id, (VV => {
          let {
            type: XV,
            location1: PV,
            location2: tV,
            location3: pV,
            score: fV
          } = VV;
          (0, nX.logProgressionEvent)({
            type: XV,
            location1: PV,
            location2: tV,
            location3: pV,
            score: fV
          })
        })), VV.Gw(jV.ne, (VV => {
          let {
            type: XV,
            resourceType: PV,
            amount: tV,
            category: pV,
            itemName: fV
          } = VV;
          (0, nX.logResourceEvent)({
            type: XV,
            resourceType: PV,
            amount: tV,
            category: pV,
            itemName: fV
          })
        })), VV.Gw(jV.Pc, (VV => {
          let {
            leaveEventType: XV,
            category: PV,
            subCategory: tV,
            value: pV
          } = VV;
          (0, nX.updateLeaveValue)({
            leaveEventType: XV,
            category: PV,
            subCategory: tV,
            value: pV
          })
        })), VV.Gw(jV.Qb, (VV => {
          let {
            cat1: XV,
            cat2: PV,
            cat3: tV,
            value: pV
          } = VV;
          (0, nX.logCustomAnalyticsEvent)({
            cat1: XV,
            cat2: PV,
            cat3: tV,
            value: pV
          })
        })), VV.Gw(jV.Hc, (VV => {
          (0, gV.d)().client.leaveGameUnwanted({
            reason: (0, gX.d)(VV),
            requiresRefresh: !1,
            canReconnect: !1,
            automaticallyReconnect: !1
          }), (0, LX.navigatePreserveSearch)("/")
        })), VV.Gw(jV.we, (VV => {
          nV.j.mZ("serverUpdating", Date.now() + VV, !0)
        })), VV.Gw(jV._c, jX.c), VV.Gw(jV.Wc, (VV => {
          console.error(`[logErrorToConsole]: ${VV}`)
        }))
      }
    }
    var YX = PV(41981),
      UX = PV(41985),
      CX = PV(1232),
      lX = PV(39705),
      EX = PV(3720),
      OX = PV(5447);
    class FX {
      constructor(VV, XV) {
        this.rb = VV, this.clientApi = XV
      }
      register(VV) {
        const XV = this.rb,
          PV = (0, gV.d)();
        VV.Gw(jV.wb, (VV => {
          let {
            chatMsgId: XV,
            worldCodeLineId: PV,
            content: tV,
            chatterEId: pV,
            chatterObjectsToReplay: fV
          } = VV;
          nV.j.mZ("chat", {
            serverChatMsgId: XV,
            worldCodeLineId: PV,
            content: tV,
            chatterEId: pV,
            chatterObjectsToReplay: fV
          }, !0)
        })), VV.Gw(jV.ub, (VV => {
          let {
            chatMsgId: XV
          } = VV;
          nV.j.mZ("chatRemoved", XV, !0)
        })), VV.Gw(jV.lf, (VV => {
          nV.j.mZ("TopRightHelper", VV, !0)
        })), VV.Gw(jV.if, (VV => {
          (0, YX.c)(VV)
        })), VV.Gw(jV.Lc, (VV => {
          let {
            category: XV,
            timeframe: PV,
            data: tV
          } = VV;
          nV.j.mZ("leaderboardResponse", {
            category: XV,
            timeframe: PV,
            data: tV
          })
        })), VV.Gw(jV.df, (() => {
          nV.j.mZ("showShopTutorial", null, !0)
        })), VV.Gw(jV.Fd, (VV => {
          nV.j.mZ("progressBarUpdate", VV, !0)
        })), VV.Gw(jV.vc, (VV => {
          nV.j.mZ("middleScreenBarInitiate", {
            duration: VV.WP,
            dP: VV.dP,
            horizBarRemOffset: VV.aP
          }, !0)
        })), VV.Gw(jV.Vd, (() => {
          nV.j.mZ("middleScreenBarRemove", !0)
        })), VV.Gw(jV.Ke, (VV => {
          let {
            id: XV,
            position: PV,
            style: tV,
            Hp: pV,
            Vf: fV
          } = VV;
          nV.j.mZ("setDirectionArrow", {
            id: XV,
            position: PV,
            style: tV,
            text: (0, jV.x)(pV),
            Vf: fV
          }, !0)
        })), VV.Gw(jV.Fb, (VV => {
          let {
            id: XV
          } = VV;
          nV.j.mZ("clearDirectionArrow", {
            id: XV
          }, !0)
        })), VV.Gw(jV.Pb, (VV => {
          (0, OX.onCosmeticPackGranted)(VV)
        })), VV.Gw(jV.md, (VV => {
          let {
            id: XV,
            bt: PV
          } = VV;
          const {
            type: pV,
            params: fV
          } = (0, UX.g)(PV), IV = {
            ...fV
          };
          for (const tV of UX.e) tV in IV && IV[tV] && (IV[tV] = (0, jV.x)(IV[tV]));
          eX.d.queueQTE(XV, pV, IV).getResult().then((VV => {
            "boolean" === typeof VV && (0, tV.sendColyMessage)(jV.Ci, {
              qteId: XV,
              qteResponse: VV
            })
          }))
        })), VV.Gw(jV.Xd, (VV => {
          eX.d.cancelQTE(VV)
        })), (0, tV.onGameResetOnce)((() => {
          eX.d.reset()
        })), VV.Gw(jV.nd, (VV => {
          let {
            id: XV,
            clientParameters: PV
          } = VV;
          (0, SX.g)(XV, PV)
        })), VV.Gw(jV.Yd, (VV => {
          (0, SX.j)(VV)
        })), VV.Gw(jV.qf, (VV => {
          let {
            text: XV,
            id: PV,
            destructive: pV
          } = VV;
          (0, SX.n)(PV, XV, pV, (VV => {
            (0, tV.sendColyMessage)(jV.Uj, {
              nI: PV,
              eI: VV,
              sI: 5
            })
          }))
        })), VV.Gw(jV.qd, (VV => {
          let {
            info: XV
          } = VV;
          nV.j.mZ("overShopInfo", XV, !0)
        })), VV.Gw(jV.hc, (VV => {
          let {
            zV: PV,
            uV: tV
          } = VV;
          this.clientApi.openShop(XV.GJ, PV, tV)
        })), VV.Gw(jV.gc, (VV => {
          let {
            qV: XV,
            NV: PV,
            RV: tV
          } = VV;
          nV.j.mZ("flyingMiddleMessage", {
            content: (0, jV.x)(XV),
            NV: PV,
            RV: tV
          }, !0)
        })), VV.Gw(jV.Lf, (VV => {
          const XV = VV === CX.f ? null : {
            message: `Currently loaded as variation: ${VV}`,
            type: "Warning"
          };
          nV.j.mZ("showPermanentBottomMessage", XV, !0)
        })), VV.Gw(jV.ic, (VV => {
          let {
            messageType: XV,
            data: tV
          } = VV;
          (0, lX.g)(XV) ? (0, lX.e)(XV, tV) : ("freeCamPerms" === XV && PV.client.freeCameraController.setPerms(tV.key, tV.value), PV.client.triggerGameCallback("onReceivedMessageFromServer", XV, tV))
        })), VV.Gw(jV.Mb, EX.j)
      }
    }
    class KX {
      constructor(VV, XV, PV, tV) {
        this.gameNameWithVariation = VV, this.rb = PV, this.connectionResume = tV, this.stateReplicationHandler = void 0, this.stateReplicationHandler = new UV.b(XV, this.rb)
      }
      setupStateReplicationHandlers() {
        this.stateReplicationHandler.setup(), (0, tV.onGameResetOnce)((() => {
          this.stateReplicationHandler.dispose()
        }))
      }
      hcV(VV) {
        this.stateReplicationHandler.dispose(), this.stateReplicationHandler = new UV.b(VV, this.rb), this.stateReplicationHandler.setup()
      }
      setupOnMessageListeners(VV, XV) {
        const PV = this.rb,
          tV = VV => {
            this.stateReplicationHandler.setUpIfQueued(VV)
          };
        new sX(PV, this.gameNameWithVariation, this.connectionResume).register(VV), new rV(PV).register(VV), new yV(PV).register(VV), new uV(PV, tV).register(VV), new RV(PV, tV).register(VV), new FX(PV, XV).register(VV), new fX(PV, tV).register(VV)
      }
    }
    window.addEventListener("beforeunload", (() => {}));
    var rX = PV(41994),
      WX = PV(42003),
      dX = PV(717),
      aX = PV(2114);
    class iX {
      constructor(VV, XV, PV, tV) {
        this.msgHandler = PV, this.listener = tV, this.session = void 0, this.attachedRoom = null, this.detachRoomListeners = null, this.suspended = !1, this.droppedAt = 0, this.session = new rX.d({
          reconnect: VV,
          isLive: () => tV.isLive(),
          onReconnected: VV => {
            this.resumeOnRoom(VV)
          },
          onGaveUp: (VV, XV) => {
            tV.onGaveUp(VV, XV)
          },
          freeze: XV,
          releaseSeat: XV => {
            VV(XV).then((VV => {
              VV.leave(!0)
            }), (VV => {
              console.warn("Couldn't release the held seat of a game left while reconnecting", VV)
            }))
          }
        })
      }
      onInitialInfo(VV, XV) {
        this.session.onInitialInfo(VV, XV)
      }
      isResuming() {
        return this.session.isResuming()
      }
      getDroppedAt() {
        return this.droppedAt
      }
      onResumeInitialInfo(VV, XV) {
        if (this.session.onResuming(), null === VV) {
          try {
            (0, gV.d)().client.itemDropPrediction.reset()
          } catch (PV) {
            console.error("Error dropping the item drop predictions on resuming", PV)
          }
          return tV.offlineInputReplay.discard(), void this.setSuspended(!1)
        }(0, gV.d)().client.itemDropPrediction.onResumeReplayOffered(), tV.offlineInputReplay.replayFrom(VV.YP, XV)
      }
      onResumed(VV) {
        this.setSuspended(!1), (0, tV.resendBeacons)();
        try {
          VV()
        } catch (XV) {
          console.error("Error completing the resume", XV)
        } finally {
          this.session.onResumed()
        }
      }
      attachRoom(VV) {
        const XV = (0, dX.onVisitSessionGameServerConnected)((() => VV.connection.isOpen));
        VV.WU(XV);
        const PV = new WX.b((() => {
          this.session.canHoldSeat() && this.listener.isLive() && (console.warn("The game server went silent, reconnecting"), this.onConnectionDropped(VV, "silent"), VV.leave(!1))
        }));
        VV.onStateChange((() => {
          PV.heard()
        }));
        const tV = XV => {
          XV.persisted || VV.leave(!0)
        };
        window.addEventListener("pagehide", tV), VV.WU(((XV, PV) => {
          if (VV === this.attachedRoom && this.listener.isLive()) return (0, fV.g)(XV) && this.session.canHoldSeat() ? (console.warn(`Connection to the game server dropped with code ${XV}, reconnecting`), this.listener.onDropped(XV, PV), void this.onConnectionDropped(VV, String(XV))) : void this.listener.onRoomLeft(XV, PV)
        })), this.attachedRoom = VV, this.detachRoomListeners = () => {
          XV(), PV.dispose(), window.removeEventListener("pagehide", tV)
        }
      }
      dispose() {
        this.detachRoom(), this.session.leave(), this.setSuspended(!1)
      }
      setSuspended(VV) {
        VV !== this.suspended && (this.suspended = VV, (0, tV.setConnectionSuspended)(VV), (0, gV.d)().client.itemDropPrediction.setSuspended(VV))
      }
      detachRoom() {
        var VV;
        null === (VV = this.detachRoomListeners) || void 0 === VV || VV.call(this), this.detachRoomListeners = null, this.attachedRoom = null
      }
      onConnectionDropped(VV, XV) {
        (0, aX.reportClientError)("disconnect", "Left room", XV), this.isResuming() || (this.droppedAt = Date.now()), this.detachRoom(), tV.offlineInputReplay.onConnectionLost(), this.setSuspended(!0), this.session.onConnectionLost(VV.reconnectionToken)
      }
      resumeOnRoom(VV) {
        if (!this.listener.isLive()) return console.warn("Left the game while reconnecting, leaving the resumed room"), VV.leave(!0), void this.dispose();
        console.log("Reconnected to the game server, waiting for the game to resume"), (0, NV.r)(), tV.offlineInputReplay.onConnectionReplaced(), this.msgHandler.hcV(VV), this.listener.onReconnected(VV), this.attachRoom(VV)
      }
    }
    var zX = PV(2804),
      uX = PV(2811),
      vX = PV(1559),
      DX = PV(1470),
      BX = PV(6061),
      QX = PV(4986),
      oX = PV(1475),
      hX = PV(40597),
      qX = PV(42008),
      GX = PV(10700),
      JX = PV(42013),
      NX = PV(1360),
      RX = PV(7962),
      MX = PV(39068),
      AX = PV(2039),
      yX = PV(4377),
      xX = PV(1565),
      HX = PV(1786);

    function mX(VV) {
      var XV, PV;
      if ("object" !== typeof VV || null === VV) return {
        errType: typeof VV
      };
      const tV = VV;
      return {
        errType: null !== (XV = null === (PV = VV.constructor) || void 0 === PV ? void 0 : PV.name) && void 0 !== XV ? XV : "",
        errName: "string" === typeof tV.name ? tV.name : "",
        eventType: "string" === typeof tV.type ? tV.type : "",
        errStack: "string" === typeof tV.stack ? tV.stack.split("\n").slice(1).join(" | ") : ""
      }
    }

    function VP(VV) {
      if ("undefined" !== typeof ProgressEvent && VV instanceof ProgressEvent) return !0;
      if (!(VV instanceof Error)) return !1;
      const XV = VV.code;
      return "ServerError" === VV.name && void 0 === XV || "AbortError" === VV.name || "seat reservation expired." === VV.message || "early_leave" === VV.message
    }(0, TV.q)((VV => {
      (0, aX.reportClientError)("wasm_net", VV)
    }));
    let XP = !0;

    function PP() {
      XP = !1
    }
    class tP {
      constructor(VV) {
        this.gameNameWithVariation = void 0, this.lobbyName = void 0, this.colyClient = void 0, this.userContext = void 0, this.joinedAt = null, this.joinAdHold = !1, this.checkSendPath = () => {}, this.rb = void 0, this.connectionResume = void 0, this.incomingMsgInitialisor = void 0, this.gameNameWithVariation = VV.gameNameWithVariation, this.lobbyName = VV.lobbyName, this.colyClient = VV.colyClient, this.userContext = VV.userContext
      }
      async connectToServer(VV, XV, PV) {
        eV.c.reset(), VV.Nw = {
          [VV.GJ]: {}
        }, VV.QJ = void 0, (0, NV.r)(), (0, gV.d)().removeAllEntityNames(), (0, gV.d)().setEntityName(VV.GJ, this.userContext.getPlayerName()), (0, vX.n)({
          lobbyName: this.lobbyName
        }), console.log("Waiting for clientConnection passed promise to resolve"), this.joinAdHold = (0, AX.e)(), console.log("joining server with game", this.gameNameWithVariation, "lobbyName", this.lobbyName);
        const IV = performance.now();
        PV.aborted || (0, DX.B)("wasm_core_ready", IV);
        const SV = (0, JX.e)(this.userContext, (() => {
          const {
            roomName: tV,
            joinOptions: pV
          } = (0, YV.d)(this.userContext, this.gameNameWithVariation, this.lobbyName, XV, (VV => QX.e.isUsingCustomGameTexturePack(VV)));
          return pV.joinAdHold = this.joinAdHold, pV.renderBackend = (0, yX.e)(VV.Fc), (0, xX.p)((() => (0, yX.e)(VV.Fc))), (0, qX.g)((() => this.colyClient.joinOrCreateUntil(PV, tV, pV)), PV)
        }));
        return nV.j.mZ("loadingScreenState", "loadingPage:joiningLobby"), await SV.then((XV => {
          if (this.joinedAt = performance.now(), (0, DX.B)("wasm_joined", this.joinedAt), this.rb = VV, this.joinAdHold) {
            const VV = (0, AX.r)((() => {
              XV.send(pV.g), (0, DX.y)(), wX.d.markJoinAdEnded()
            }));
            XV.WU(VV), (0, tV.onGameResetOnce)(VV)
          }
          const PV = new wV(XV);
          this.connectionResume = new iX((VV => this.colyClient.reconnect(VV)), (XV => {
            VV.wq(XV)
          }), PV, {
            isLive: () => (0, gV.d)().client.getMsgHandler() === PV,
            onDropped: (VV, XV) => {
              (0, uX.j)(VV) || this.logUnrecognisedConnectionLoss(VV, void 0, {
                site: "drop",
                closeReason: null !== XV && void 0 !== XV ? XV : "",
                sinceJoined: this.sinceJoined()
              })
            },
            onRoomLeft: (VV, XV) => {
              this.onRoomLeft(VV, XV)
            },
            onReconnected: VV => {
              this.incomingMsgInitialisor.hcV(VV), this.checkSendPath = (0, hX.c)(PV, VV, TV.s)
            },
            onGaveUp: (VV, XV) => {
              this.onResumeGaveUp(VV, XV)
            }
          }), this.connectionResume.attachRoom(XV), (0, tV.onGameResetOnce)((() => {
            this.connectionResume.dispose()
          }));
          const fV = PV.send,
            IV = PV.Gw,
            SV = PV.apV.send,
            jV = PV.apV.Gw,
            ZV = PV.BcV;
          this.checkSendPath = (0, hX.c)(PV, XV, TV.s);
          const cV = setInterval((() => {
            fV === PV.send && IV === PV.Gw && SV === PV.apV.send && jV === PV.apV.Gw && ZV === PV.BcV || PP(), this.checkSendPath()
          }), 1e4);
          return (0, tV.onGameResetOnce)((() => {
            clearInterval(cV)
          })), {
            success: !0,
            successDetails: PV
          }
        })).catch((XV => {
          if (PV.aborted && XV === (0, NX.i)(PV)) return {
            success: !1,
            failDetails: {
              reason: "Left the game while it loaded",
              requiresRefresh: !1,
              canReconnect: !1
            }
          };
          if (XV instanceof RX.h) return console.warn("Seat request timed out", this.lobbyName, this.gameNameWithVariation), {
            success: !1,
            failDetails: {
              reason: XV.message,
              requiresRefresh: !1,
              canReconnect: !1,
              gameServerUnreachable: "timedOut",
              joinFailure: (0, MX.e)(XV, XV.leg)
            }
          };
          VV.rT(`Failed to connect to bloxd room, check your internet connection. lobbyName: ${this.lobbyName}, gameNameWithVariation: ${this.gameNameWithVariation} code: ${XV.code}\n`, XV);
          const tV = XV.code;
          return tV === fV.b.serverUpdating.code ? (this.goToUpdateWaiting(), {
            success: !1,
            failDetails: {
              reason: fV.b.serverUpdating.text,
              requiresRefresh: !1,
              canReconnect: !0,
              goesToUpdateWaiting: !0
            }
          }) : {
            success: !1,
            failDetails: {
              ...this.onConnectionToServerLost(tV, XV.message, {
                site: "join",
                sinceJoinStart: (0, uX.e)(performance.now() - IV),
                ...mX(XV)
              }, VP(XV)),
              rematch: (0, qX.c)(XV),
              gameRefused: (0, GX.c)(XV),
              joinFailure: (0, MX.e)(XV, this.colyClient.legReached())
            }
          }
        }))
      }
      setupServerListeners(VV, XV, PV) {
        nV.j.mZ("loadingScreenState", "loadingPage:loadingPlayerInfo"), this.incomingMsgInitialisor = new KX(this.gameNameWithVariation, XV.apV, VV, this.connectionResume), this.incomingMsgInitialisor.setupStateReplicationHandlers();
        const pV = XV.NcV();
        this.incomingMsgInitialisor.setupOnMessageListeners(pV, PV), (0, tV.onConnectionToServerReady)(pV, XV), this.joinAdHold && wX.d.markAdmissionAwaited(), pV.finishRegistration()
      }
      dispose() {
        this.connectionResume.dispose()
      }
      onResumeGaveUp(VV, XV) {
        (0, oX.WT)(new Error("Reconnect failed"), {
          ...(0, zX.n)(XV),
          game: this.gameNameWithVariation
        }), (0, aX.reportClientError)("disconnect", "Reconnect failed", XV.reason), (0, gV.d)().client.leaveGameUnwanted({
          reason: {
            translationKey: "general:lostConnection"
          },
          canReconnect: !VV,
          canPlayAgain: VV,
          requiresRefresh: !1,
          automaticallyReconnect: !1
        }), (0, LX.navigatePreserveSearch)("/")
      }
      sinceJoined() {
        return null === this.joinedAt ? "" : (0, uX.e)(performance.now() - this.joinedAt)
      }
      onRoomLeft(VV, XV) {
        var PV;
        if (VV === fV.b.gameOrPluginKick.code) return;
        if (console.log(`Left room with code ${VV}`), VV === fV.b.serverUpdating.code) return (0, aX.reportClientError)("disconnect", "Left room", "serverUpdating"), (0, gV.d)().client.leaveGame(this.getUpdateWaitingUrl()), void this.goToUpdateWaiting();
        this.rb.rT(`Kicked from server with code ${VV}`, new Error);
        const tV = Object.keys(fV.b).find((XV => fV.b[XV].code === VV));
        (0, aX.reportClientError)("disconnect", "Left room", null !== tV && void 0 !== tV ? tV : String(VV)), HX.e.leftGame(this.gameNameWithVariation, VV);
        const pV = this.onConnectionToServerLost(VV, void 0, {
          site: "leave",
          closeReason: null !== XV && void 0 !== XV ? XV : "",
          sinceJoined: this.sinceJoined()
        });
        (0, gV.d)().client.leaveGameUnwanted({
          reason: `You have disconnected from the server.\n${pV.reason}`,
          canReconnect: pV.canReconnect,
          requiresRefresh: pV.requiresRefresh,
          automaticallyReconnect: null !== (PV = pV.automaticallyReconnect) && void 0 !== PV && PV
        }), (0, LX.navigatePreserveSearch)("/")
      }
      getUpdateWaitingUrl() {
        return (0, BX.x)(this.gameNameWithVariation, this.lobbyName)
      }
      goToUpdateWaiting() {
        (0, LX.navigatePreserveSearch)(this.getUpdateWaitingUrl())
      }
      onConnectionToServerLost(VV, XV, PV) {
        var tV;
        let pV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null !== (tV = XV) && void 0 !== tV && tV.endsWith(fV.h) && (this.userContext.invalidateTrafficCode(), XV = XV.replace(fV.h, "")), VV === fV.b.outdatedVersion.code) return console.error("Outdated client with version ", IV.c, ", refreshing page"), (0, sV.reloadBloxd)(), {
          reason: "Outdated client",
          requiresRefresh: !0,
          canReconnect: !1
        };
        if (VV === fV.b.loadRecaptchaError.code) return console.error("Load recaptcha error, refreshing page"), (0, sV.reloadBloxd)(), {
          reason: "Failed to load recaptcha",
          requiresRefresh: !0,
          canReconnect: !1
        };
        for (const IV in fV.b) {
          const {
            code: PV,
            text: tV,
            canReconnect: pV
          } = fV.b[IV];
          if (PV === VV) {
            console.log("matched known error", VV, "leaving game");
            return {
              reason: "" !== tV ? tV : XV || `Code: ${VV}`,
              requiresRefresh: !1,
              canReconnect: pV,
              automaticallyReconnect: PV === fV.b.customGameUpdated.code || PV === fV.b.duplicateLobbyNameError.code
            }
          }
        }
        return console.log("Didn't match known error, leaving game"), (0, uX.i)(VV) || pV ? console.warn("Connection lost", VV, XV) : this.logUnrecognisedConnectionLoss(VV, XV, PV), {
          reason: `Either your internet isn't working or this is a bug.\nCode: ${VV}`,
          requiresRefresh: !1,
          canReconnect: !1,
          gameServerUnreachable: pV ? "failed" : void 0
        }
      }
      logUnrecognisedConnectionLoss(VV, XV, PV) {
        (0, oX.WT)(new Error("Unrecognised connection loss"), {
          code: String(VV),
          cause: null !== XV && void 0 !== XV ? XV : "",
          ...PV,
          game: this.gameNameWithVariation,
          ...(0, uX.k)()
        })
      }
    }
  },
  41927: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => RP,
      c: () => mP
    });
    var tV, pV, fV, IV, SV, gV, jV, ZV, cV, bV, kV, LV, TV, wV, nV, eV, sV, YV, UV, CV, lV, EV, OV, FV, KV, rV, WV, dV, aV, iV, zV, uV, vV, DV, BV, QV, oV, hV, qV, GV, JV, NV, RV, MV, AV, yV, xV, HV, mV, VX, XX, PX, tX, pX, fX, IX, SX, gX, jX, ZX, cX, bX, kX, LX, TX, wX, nX, eX, sX, YX, UX, CX, lX, EX, OX, FX, KX, rX, WX, dX, aX, iX, zX, uX, vX, DX, BX, QX, oX, hX, qX, GX, JX, NX, RX, MX, AX, yX, xX, HX = PV(32),
      mX = PV(40024),
      VP = PV(41941),
      XP = PV(41949),
      PP = PV(10940),
      tP = PV(672),
      pP = PV(670),
      fP = PV(39269);
    let IP = (tV = (0, PP.type)("number"), pV = (0, PP.type)("number"), fV = (0, PP.type)("number"), IV = (0, PP.type)("number"), SV = (0, PP.type)("number"), gV = (0, PP.type)("number"), jV = (0, PP.type)("string"), ZV = class extends PP.Schema {
        constructor() {
          super(...arguments), (0, VP.c)(this, "id", cV, this), (0, VP.c)(this, "amount", bV, this), (0, VP.c)(this, "x", kV, this), (0, VP.c)(this, "y", LV, this), (0, VP.c)(this, "z", TV, this), (0, VP.c)(this, "size", wV, this), (0, VP.c)(this, "attributes", nV, this)
        }
      }, cV = (0, XP.b)(ZV.prototype, "id", [tV], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), bV = (0, XP.b)(ZV.prototype, "amount", [pV], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), kV = (0, XP.b)(ZV.prototype, "x", [fV], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), LV = (0, XP.b)(ZV.prototype, "y", [IV], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), TV = (0, XP.b)(ZV.prototype, "z", [SV], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), wV = (0, XP.b)(ZV.prototype, "size", [gV], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), nV = (0, XP.b)(ZV.prototype, "attributes", [jV], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "{}"
        }
      }), ZV),
      SP = (eV = (0, PP.type)("string"), sV = (0, PP.type)("string"), YV = class extends PP.Schema {
        constructor() {
          super(...arguments), (0, VP.c)(this, "itemName", UV, this), (0, VP.c)(this, "enchantmentTier", CV, this)
        }
      }, UV = (0, XP.b)(YV.prototype, "itemName", [eV], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), CV = (0, XP.b)(YV.prototype, "enchantmentTier", [sV], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), YV),
      gP = (lV = (0, PP.type)("string"), EV = (0, PP.type)("string"), OV = (0, PP.type)("number"), FV = (0, PP.type)("number"), KV = (0, PP.type)("number"), rV = (0, PP.type)("float32"), WV = (0, PP.type)("float32"), dV = (0, PP.type)("float32"), aV = (0, PP.type)("string"), iV = (0, PP.type)(["number"]), zV = (0, PP.type)("boolean"), uV = class extends PP.Schema {
        constructor() {
          super(...arguments), (0, VP.c)(this, "type", vV, this), (0, VP.c)(this, "name", DV, this), (0, VP.c)(this, "x", BV, this), (0, VP.c)(this, "y", QV, this), (0, VP.c)(this, "z", oV, this), (0, VP.c)(this, "xRotation", hV, this), (0, VP.c)(this, "yRotation", qV, this), (0, VP.c)(this, "zRotation", GV, this), (0, VP.c)(this, "followingEId", JV, this), (0, VP.c)(this, "followingOffset", NV, this), (0, VP.c)(this, "shouldMatchFollowingEntityRotation", RV, this)
        }
      }, vV = (0, XP.b)(uV.prototype, "type", [lV], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), DV = (0, XP.b)(uV.prototype, "name", [EV], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), BV = (0, XP.b)(uV.prototype, "x", [OV], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), QV = (0, XP.b)(uV.prototype, "y", [FV], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), oV = (0, XP.b)(uV.prototype, "z", [KV], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), hV = (0, XP.b)(uV.prototype, "xRotation", [rV], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), qV = (0, XP.b)(uV.prototype, "yRotation", [WV], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), GV = (0, XP.b)(uV.prototype, "zRotation", [dV], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), JV = (0, XP.b)(uV.prototype, "followingEId", [aV], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), NV = (0, XP.b)(uV.prototype, "followingOffset", [iV], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new PP.ArraySchema(0, 0, 0)
        }
      }), RV = (0, XP.b)(uV.prototype, "shouldMatchFollowingEntityRotation", [zV], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !0
        }
      }), uV),
      jP = (MV = (0, PP.type)("float32"), AV = (0, PP.type)("float32"), yV = (0, PP.type)("boolean"), xV = (0, PP.type)("boolean"), HV = (0, PP.type)("float32"), mV = (0, PP.type)("boolean"), VX = (0, PP.type)("string"), XX = (0, PP.type)("string"), PX = (0, PP.type)("string"), tX = (0, PP.type)("string"), pX = (0, PP.type)(["number"]), fX = (0, PP.type)("number"), IX = (0, PP.type)({
        map: SP
      }), SX = class extends gP {
        constructor() {
          super(...arguments), (0, VP.c)(this, "scale", gX, this), (0, VP.c)(this, "speed", jX, this), (0, VP.c)(this, "jumping", ZX, this), (0, VP.c)(this, "crouching", cX, this), (0, VP.c)(this, "cameraPitch", bX, this), (0, VP.c)(this, "armSwinging", kX, this), (0, VP.c)(this, "heldItemName", LX, this), (0, VP.c)(this, "heldItemEnchantmentTier", TX, this), (0, VP.c)(this, "pose", wX, this), (0, VP.c)(this, "ridingVehicleEId", nX, this), (0, VP.c)(this, "meshOffset", eX, this), (0, VP.c)(this, "baseRenderHeading", sX, this), (0, VP.c)(this, "armour", YX, this)
        }
      }, gX = (0, XP.b)(SX.prototype, "scale", [MV], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), jX = (0, XP.b)(SX.prototype, "speed", [AV], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), ZX = (0, XP.b)(SX.prototype, "jumping", [yV], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), cX = (0, XP.b)(SX.prototype, "crouching", [xV], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), bX = (0, XP.b)(SX.prototype, "cameraPitch", [HV], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), kX = (0, XP.b)(SX.prototype, "armSwinging", [mV], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), LX = (0, XP.b)(SX.prototype, "heldItemName", [VX], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), TX = (0, XP.b)(SX.prototype, "heldItemEnchantmentTier", [XX], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), wX = (0, XP.b)(SX.prototype, "pose", [PX], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "standing"
        }
      }), nX = (0, XP.b)(SX.prototype, "ridingVehicleEId", [tX], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), eX = (0, XP.b)(SX.prototype, "meshOffset", [pX], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new PP.ArraySchema(0, 0, 0)
        }
      }), sX = (0, XP.b)(SX.prototype, "baseRenderHeading", [fX], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), YX = (0, XP.b)(SX.prototype, "armour", [IX], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new PP.MapSchema
        }
      }), SX),
      ZP = (UX = (0, PP.type)("string"), CX = (0, PP.type)("string"), lX = (0, PP.type)("string"), EX = (0, PP.type)("uint8"), OX = class extends jP {
        constructor() {
          super(...arguments), (0, VP.c)(this, "variation", FX, this), (0, VP.c)(this, "ownerDbId", KX, this), (0, VP.c)(this, "metaInfo", rX, this), (0, VP.c)(this, "aiState", WX, this)
        }
      }, FX = (0, XP.b)(OX.prototype, "variation", [UX], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "default"
        }
      }), KX = (0, XP.b)(OX.prototype, "ownerDbId", [CX], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), rX = (0, XP.b)(OX.prototype, "metaInfo", [lX], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), WX = (0, XP.b)(OX.prototype, "aiState", [EX], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), OX);
    dX = (0, PP.type)("string"), aX = (0, PP.type)("string"), iX = (0, PP.type)("string"), zX = (0, PP.type)("string"), uX = class extends gP {
      constructor() {
        super(...arguments), (0, VP.c)(this, "meshKind", vX, this), (0, VP.c)(this, "meshOpts", DX, this), (0, VP.c)(this, "pose", BX, this), (0, VP.c)(this, "leaderboardTop", QX, this)
      }
    }, vX = (0, XP.b)(uX.prototype, "meshKind", [dX], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), DX = (0, XP.b)(uX.prototype, "meshOpts", [aX], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), BX = (0, XP.b)(uX.prototype, "pose", [iX], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), QX = (0, XP.b)(uX.prototype, "leaderboardTop", [zX], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    });

    function cP(VV) {
      return Object.keys(PP.Metadata.getFields(VV))
    }
    const bP = cP(ZP);
    for (const Vt of tP.u)
      if (!bP.includes(Vt)) throw new Error(`Mob Schema is missing a networked property: "${Vt}"`);
    const kP = cP((oX = (0, PP.type)("string"), hX = (0, PP.type)("float32"), qX = (0, PP.type)("float32"), GX = (0, PP.type)("float32"), JX = (0, PP.type)("float32"), NX = class extends gP {
      constructor() {
        super(...arguments), (0, VP.c)(this, "soundName", RX, this), (0, VP.c)(this, "volume", MX, this), (0, VP.c)(this, "refDistance", AX, this), (0, VP.c)(this, "maxHearDist", yX, this), (0, VP.c)(this, "rate", xX, this)
      }
    }, RX = (0, XP.b)(NX.prototype, "soundName", [oX], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return ""
      }
    }), MX = (0, XP.b)(NX.prototype, "volume", [hX], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), AX = (0, XP.b)(NX.prototype, "refDistance", [qX], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return fP.i
      }
    }), yX = (0, XP.b)(NX.prototype, "maxHearDist", [GX], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return fP.d
      }
    }), xX = (0, XP.b)(NX.prototype, "rate", [JX], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), NX));
    for (const Vt of pP.l)
      if (!kP.includes(Vt)) throw new Error(`AudioEntity Schema is missing a replicated property: "${Vt}"`);
    var LP = PV(41365),
      TP = PV(1400),
      wP = PV(674),
      nP = PV(41104),
      eP = PV(3333),
      sP = PV(411),
      YP = PV(40082),
      UP = PV(40993),
      CP = PV(3413),
      lP = PV(40046),
      EP = PV(41396),
      OP = PV(40481),
      FP = PV(420),
      KP = PV.n(FP),
      rP = PV(40834),
      WP = PV(39953),
      dP = PV(40974),
      aP = PV(41006);
    class iP {
      constructor(VV, XV) {
        this.bloxd = VV, this.eId = XV, this.rb = void 0, this.colyseusEntity = void 0, this.canSeeSub = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.overlayColourSub = void 0, this.opacitySub = void 0, this.zIndexSub = void 0, this.multilineTextBoxSub = void 0, this.previousHidingMeshManagerState = void 0, this.meshKind = void 0, this.meshOpts = void 0, this.leaderboardTop = void 0, this.meshRebuildQueued = !1, this.KL = !1, this.rb = VV.rb
      }
      initClient(VV) {
        var XV, PV, tV;
        this.colyseusEntity = VV, this.meshKind = VV.meshKind, this.meshOpts = VV.meshOpts, this.leaderboardTop = VV.leaderboardTop, this.rb.QE.add([VV.x, VV.y, VV.z], 1, 1, null, null, !1, !1, this.eId), this.rb.QE.mN(this.eId, "smoothToServerPos");
        const pV = "Person" === this.meshKind;
        this.rb.QE.mN(this.eId, "meshRotation", {
          isServerControlled: !0,
          ...pV ? {
            defaultRotationsPerSecond: .5
          } : {},
          childrenNodeParams: pV ? [{
            nodeName: "HeadMesh",
            softTolerance: EP.l,
            hardTolerance: null
          }] : []
        }), this.updateHidingMeshMgr(), this.canSeeSub = HX.j.subscribe(`otherEntitySettings|${this.eId}|canSee`, (VV => {
          this.updateHidingMeshMgr()
        }));
        const fV = () => {
          const VV = this.rb.QE.CtV(this.eId);
          if (!VV) return;
          const XV = (0, OP.j)(this.eId);
          if ("number" === typeof VV.ZN) {
            var PV, tV, pV, fV;
            const IV = null === (PV = (0, CP.o)("head", null === (pV = this.getSpec()) || void 0 === pV || null === (fV = pV.opts.textures) || void 0 === fV ? void 0 : fV.head)) || void 0 === PV || null === (tV = PV.personModel) || void 0 === tV ? void 0 : tV.fullBody;
            return this.rb.Fc.pN.setPickable(VV.ZN, XV && !IV), void(0, WP.updatePersonAttachmentPickability)(this.rb, this.eId, XV)
          }
          const IV = VV.mesh;
          if (IV)
            for (const SV of [IV, ...IV.getChildMeshes(!1)]) "AT" in SV && !SV.name.startsWith("Cape|") && (SV.AT = XV)
        };
        this.canAttackSub = HX.j.subscribe(`otherEntitySettings|${this.eId}|canAttack`, fV), this.interactableSub = HX.j.subscribe(`otherEntitySettings|${this.eId}|interactable`, fV), this.overlayColourSub = HX.j.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|overlayColour`, (VV => {
          this.updateOverlayColour(VV)
        })), this.opacitySub = HX.j.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|opacity`, (VV => {
          this.updateOpacity(VV)
        })), this.zIndexSub = HX.j.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|zIndex`, (VV => {
          this.updateZIndex(VV)
        }));
        const IV = this.rb.Nw[this.rb.GJ][this.eId];
        this.updateOverlayColour(null !== (XV = null === IV || void 0 === IV ? void 0 : IV.overlayColour) && void 0 !== XV ? XV : null), this.updateOpacity(null !== (PV = null === IV || void 0 === IV ? void 0 : IV.opacity) && void 0 !== PV ? PV : 1), this.updateZIndex(null !== (tV = null === IV || void 0 === IV ? void 0 : IV.zIndex) && void 0 !== tV ? tV : 0), this.multilineTextBoxSub = (0, lP.t)(this.rb, this.eId)
      }
      onChangeClient(VV, XV) {
        if ("xRotation" === VV || "yRotation" === VV || "zRotation" === VV)(0, lP.v)(this.rb, this.eId, VV, XV);
        else if ("pose" === VV) {
          const VV = this.rb.QE.rtV(this.eId);
          VV && (VV.pose = XV || "standing")
        } else "meshKind" === VV || "meshOpts" === VV ? (this[VV] = XV, this.queueMeshRebuild()) : "name" === VV && "" !== XV ? this.updateHidingMeshMgr() : "leaderboardTop" === VV && (this.leaderboardTop = XV, HX.j.mZ(`leaderboardTop|${this.eId}`, XV))
      }
      disposeClient() {
        this.KL = !0, this.rb.QE.deleteEntity(this.eId), HX.j.unsubscribe(this.canSeeSub), HX.j.unsubscribe(this.canAttackSub), HX.j.unsubscribe(this.interactableSub), HX.j.unsubscribe(this.overlayColourSub), HX.j.unsubscribe(this.opacitySub), HX.j.unsubscribe(this.zIndexSub), HX.j.unsubscribe(this.multilineTextBoxSub)
      }
      getCurrentHidingMeshMgrState() {
        var VV, XV;
        return {
          canSee: null !== (VV = null === (XV = this.rb.Nw[this.rb.GJ][this.eId]) || void 0 === XV ? void 0 : XV.canSee) && void 0 !== VV && VV,
          name: this.colyseusEntity.name,
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        }
      }
      updateHidingMeshMgr() {
        var VV, XV, PV;
        const {
          rb: tV
        } = this, {
          QE: pV
        } = tV, fV = this.getCurrentHidingMeshMgrState();
        if ((0, sP.ye)(this.previousHidingMeshManagerState, fV)) return;
        if (this.previousHidingMeshManagerState = fV, pV.pR(this.eId, "hidingMeshManager"), null === (VV = tV.Nw[tV.GJ][this.eId]) || void 0 === VV || !VV.canSee) return;
        const IV = this.getSpec();
        if (!IV) return;
        const {
          type: SV,
          opts: gV
        } = IV;
        "Person" === SV && (gV.textures = (0, CP.x)(gV.textures)), gV.eId = this.eId, pV.mN(this.eId, "hidingMeshManager", {
          addMeshComponent: () => {
            var VV, XV, PV;
            "Leaderboard" === SV && (gV.leaderboardTop = this.leaderboardTop);
            const fV = this.bloxd.client.meshCreator.getEntityMesh(SV, gV, (VV => {
              var XV, PV;
              if ("number" === typeof VV) {
                var pV, fV, IV;
                const XV = tV.Fc.pN;
                XV.setEntityId(VV, this.eId);
                const PV = "Person" === SV && (null === (pV = (0, CP.o)("head", null === (IV = gV.textures) || void 0 === IV ? void 0 : IV.head)) || void 0 === pV || null === (fV = pV.personModel) || void 0 === fV ? void 0 : fV.fullBody);
                return void XV.setPickable(VV, (0, OP.j)(this.eId) && !PV)
              }
              const jV = VV;
              for (const SV of [jV, ...jV.getChildMeshes(!1)]) void 0 === SV.AT || SV.name.startsWith("Cape|") || (SV.AT = (0, OP.j)(this.eId), SV.metadata ??= new tV.Fc.yT, SV.metadata.eId = this.eId);
              this.updateOpacity(null !== (XV = null === (PV = tV.Nw[tV.GJ][this.eId]) || void 0 === PV ? void 0 : PV.opacity) && void 0 !== XV ? XV : 1)
            }));
            if (!fV) return;
            const {
              ZN: IV,
              mesh: jV,
              meshOffset: ZV,
              nameYOffset: cV,
              modelLoaded: bV
            } = fV;
            null === bV || void 0 === bV || bV.then((() => {
              var VV;
              (null === (VV = pV.CtV(this.eId)) || void 0 === VV ? void 0 : VV.mesh) === jV && (this.previousHidingMeshManagerState = null, this.updateHidingMeshMgr())
            }));
            const kV = null === IV ? null : tV.Fc.pN.xpV(IV, 0);
            if (pV.mN(this.eId, pV.names.mesh, {
                ZN: IV,
                DpV: kV,
                mesh: jV,
                LjV: !1,
                TjV: "Leaderboard" !== SV,
                offset: ZV.slice(),
                kjV: "ParticleEmitter" === SV && gV.followTargetMeshOffset ? VV => {
                  var XV;
                  KP().copy(VV, ZV);
                  const PV = null === (XV = pV.kpV(this.eId)) || void 0 === XV ? void 0 : XV.UL,
                    tV = void 0 === PV ? null : pV.rtV(PV);
                  if (tV) {
                    var fV, IV;
                    const XV = this.bloxd.getEntityHeading(null !== (fV = tV.ridingVehicleEId) && void 0 !== fV ? fV : PV, !0),
                      pV = Math.sin(XV),
                      SV = Math.cos(XV);
                    VV[0] += tV.meshOffset[0] * SV + tV.meshOffset[2] * pV, VV[1] += tV.meshOffset[1], VV[2] += tV.meshOffset[2] * SV - tV.meshOffset[0] * pV;
                    const gV = null !== (IV = tV.ridingVehicleEId) && void 0 !== IV ? IV : null;
                    null !== gV && (0, aP.e)(this.rb, gV, VV)
                  }
                } : null
              }), "Person" === SV) {
              var LV, TV, wV, nV;
              pV.mN(this.eId, pV.names.meshAttachments, {
                personFullBody: null !== (LV = null === (TV = (0, CP.o)("head", null === (nV = gV.textures) || void 0 === nV ? void 0 : nV.head)) || void 0 === TV || null === (wV = TV.personModel) || void 0 === wV ? void 0 : wV.fullBody) && void 0 !== LV && LV
              });
              for (const VV of TP.y) {
                var eV, sV, YV;
                const XV = null === (eV = gV.textures) || void 0 === eV ? void 0 : eV[VV];
                XV && null !== (sV = (0, CP.o)(VV, XV)) && void 0 !== sV && null !== (YV = sV.attachments) && void 0 !== YV && YV.length && UP.c.Player.meshApi.updatePlayerCosmetic(this.eId, IV, VV, XV)
              }
              pV.mN(this.eId, pV.names.moveState), pV.mN(this.eId, "updateWalkingState", {
                ZN: IV,
                DpV: kV,
                walkingLegSwingDuration: EP.v
              }), pV.mN(this.eId, "humanoidMesh", {
                ZN: IV,
                DpV: kV,
                heldItemPositionParams: {},
                maxWalkingAngleOverride: null
              }), pV.mN(this.eId, "animator", {
                ZN: IV,
                DpV: kV,
                modelLifeformType: "Player"
              }), dP.d.hasAnimation("Person") && pV.mN(this.eId, "rigAnimation", {
                target: "Person",
                ZN: IV
              }), pV.rtV(this.eId).pose = this.colyseusEntity.pose || "standing"
            } else if ("BloxdBlock" === SV && null !== IV) {
              pV.mN(this.eId, "animator", {
                ZN: IV,
                DpV: kV,
                modelLifeformType: null
              });
              const VV = (0, nP.o)(gV.blockName);
              null !== VV && pV.mN(this.eId, "rigAnimation", {
                target: VV,
                ZN: IV
              })
            }
            pV.DjV(this.eId, "entityName", {
              name: this.colyseusEntity.name,
              nameYOffset: cV
            }), this.bloxd.setEntityName(this.eId, this.colyseusEntity.name), !0 === gV.autoRotate && (pV.pR(this.eId, "meshRotation"), pV.mN(this.eId, "autoRotate"));
            const {
              lineToEId: UV
            } = gV;
            (0, wP.K)(UV) || pV.mN(this.eId, "lineToEntity", {
              lineToEId: UV
            });
            const CV = tV.Nw[tV.GJ][this.eId];
            this.updateOverlayColour(null !== (VV = null === CV || void 0 === CV ? void 0 : CV.overlayColour) && void 0 !== VV ? VV : null), this.updateOpacity(null !== (XV = null === CV || void 0 === CV ? void 0 : CV.opacity) && void 0 !== XV ? XV : 1), this.updateZIndex(null !== (PV = null === CV || void 0 === CV ? void 0 : CV.zIndex) && void 0 !== PV ? PV : 0)
          },
          removeMeshComponent: () => {
            "Person" !== SV && "BloxdBlock" !== SV || pV.pR(this.eId, "rigAnimation"), pV.pR(this.eId, pV.names.mesh), pV.MPV(this.eId, pV.names.meshAttachments) && pV.pR(this.eId, pV.names.meshAttachments), pV.pR(this.eId, "entityName"), pV.pR(this.eId, "autoRotate"), pV.pR(this.eId, "lineToEntity"), "Person" === SV ? (pV.pR(this.eId, pV.names.moveState), pV.pR(this.eId, "updateWalkingState"), pV.pR(this.eId, "humanoidMesh"), pV.pR(this.eId, "animator")) : "BloxdBlock" === SV && pV.pR(this.eId, "animator")
          },
          hideDist: null !== (XV = gV.hideDist) && void 0 !== XV ? XV : 80,
          movingHideDist: null !== (PV = gV.hideDist) && void 0 !== PV ? PV : 120,
          displayOutsideLoadedChunk: gV.hideDist > 100,
          immediatelyUpdate: !0,
          nS: "BloxdBlock" === SV ? gV.blockName : SV
        })
      }
      queueMeshRebuild() {
        this.meshRebuildQueued || (this.meshRebuildQueued = !0, queueMicrotask((() => {
          this.meshRebuildQueued = !1, this.KL || this.updateHidingMeshMgr()
        })))
      }
      getSpec() {
        return (0, eP.h)({
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        })
      }
      updateOverlayColour(VV) {
        var XV, PV;
        if ("Person" !== this.meshKind) return;
        let tV = new YP.c(0, 0, 0, 0);
        if (null !== VV) {
          const XV = (0, sP.X)(VV);
          tV = new YP.c(XV[0] / 255, XV[1] / 255, XV[2] / 255, .5)
        }
        const pV = null !== (XV = null === (PV = this.rb.QE.CtV(this.eId)) || void 0 === PV ? void 0 : PV.ZN) && void 0 !== XV ? XV : null;
        null !== pV && UP.c.Player.meshApi.updateMeshOverlayColour(pV, tV)
      }
      updateZIndex(VV) {
        var XV;
        if ("Person" !== this.meshKind) return;
        const PV = null === (XV = this.rb.QE.CtV(this.eId)) || void 0 === XV ? void 0 : XV.ZN;
        "number" === typeof PV && this.rb.Fc.pN.setRenderingGroupId(PV, VV)
      }
      updateOpacity(VV) {
        const XV = this.rb.QE.CtV(this.eId);
        XV && ("number" !== typeof XV.ZN ? XV.mesh && "ParticleEmitter" !== this.meshKind && (0, rP.f)(XV.mesh, VV) : UP.c.Player.meshApi.updateMeshOpacity(XV.ZN, VV))
      }
    }
    var zP = PV(41932);
    class uP {
      constructor(VV, XV) {
        this.eId = XV, this.rb = void 0, this.schema = void 0, this.rb = VV.rb
      }
      initClient(VV) {
        this.schema = VV, this.rb.QE.add([VV.x, VV.y, VV.z], .1, .1, null, null, !1, !1, this.eId), this.rb.QE.mN(this.eId, "smoothToServerPos"), zP.d.add(this.eId, this.copyOpts())
      }
      onChangeClient(VV) {
        pP.l.includes(VV) && zP.d.update(this.eId, this.copyOpts())
      }
      disposeClient() {
        zP.d.remove(this.eId), this.rb.QE.deleteEntity(this.eId)
      }
      copyOpts() {
        const {
          soundName: VV,
          volume: XV,
          refDistance: PV,
          maxHearDist: tV,
          rate: pV
        } = this.schema;
        return {
          soundName: VV,
          volume: XV,
          refDistance: PV,
          maxHearDist: tV,
          rate: pV
        }
      }
    }
    var vP = PV(2691),
      DP = PV(39230),
      BP = PV(7922),
      QP = PV(40676),
      oP = PV(2718),
      hP = PV(41044),
      qP = PV(10895),
      GP = PV(41405),
      JP = PV(40634),
      NP = PV(2114);
    class RP {
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
          tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now();
        this.apV = VV, this.rb = XV, this.setupBudgetMs = PV, this.now = tV, this.createStateCallbacks = void 0, this.roomStateCallbacks = void 0, this.allItems = {}, this.detachers = new Map, this.deferredSetups = new Map, this.queuedSetups = new Map, this.promotedSetups = new Set, this.setupBudgetLeftMs = void 0, this.lastRefillMs = void 0, this.roomState = void 0, this.KL = !1, this.onFrame = () => {
          this.setUpQueuedEntities(!0)
        }, this.PU = () => {
          this.setUpQueuedEntities(this.now() - this.lastRefillMs > 100)
        }, this.setUpPromoted = () => {
          for (const VV of this.promotedSetups) {
            this.promotedSetups.delete(VV);
            const XV = this.queuedSetups.get(VV);
            XV && (this.queuedSetups.delete(VV), this.timedSetup(XV, VV))
          }
        }, this.createStateCallbacks = (0, qP.getStateCallbacks)(VV), this.roomStateCallbacks = this.createStateCallbacks(VV.state), this.roomState = VV.state, this.setupBudgetLeftMs = PV, this.lastRefillMs = tV()
      }
      setup() {
        this.setupEntityHandlers(), this.setupItemHandlers(), this.apV.onStateChange(this.setUpPromoted), this.rb.on("beforeInputs", this.onFrame), this.rb.on("rc", this.PU)
      }
      setUpQueuedEntities(VV) {
        var XV;
        if ((null === (XV = (0, oP.d)().client.getMsgHandler()) || void 0 === XV ? void 0 : XV.apV) !== this.apV) return this.rb.off("beforeInputs", this.onFrame), this.rb.off("rc", this.PU), this.queuedSetups.clear(), void this.promotedSetups.clear();
        if (VV && (this.setupBudgetLeftMs = this.setupBudgetMs, this.lastRefillMs = this.now()), this.setUpPromoted(), 0 !== this.queuedSetups.size)
          for (KP().copy(MP, this.rb.QE.jU(this.rb.GJ)); this.setupBudgetLeftMs > 0;) {
            const VV = this.nearestQueued(MP);
            if (null === VV) return;
            this.setUpIfQueued(VV), this.setUpPromoted()
          }
      }
      nearestQueued(VV) {
        let XV = null,
          PV = 1 / 0;
        return this.queuedSetups.forEach(((tV, pV) => {
          const fV = function(VV, XV) {
            return (XV.x - VV[0]) ** 2 + (XV.y - VV[1]) ** 2 + (XV.z - VV[2]) ** 2
          }(VV, tV);
          (null === XV || fV < PV) && (XV = pV, PV = fV)
        })), XV
      }
      setUpOrQueue(VV, XV) {
        0 === this.queuedSetups.size && this.setupBudgetLeftMs > 0 || this.mustSetUpNow(VV, XV) ? this.timedSetup(VV, XV) : this.queuedSetups.set(XV, VV)
      }
      mustSetUpNow(VV, XV) {
        const PV = this.rb.QJ;
        if (XV === PV) return !0;
        const tV = this.roomState.entities.get(PV);
        return !(!tV || tV.ridingVehicleEId !== XV && tV.followingEId !== XV) || (AP(VV.type) === LP.d || (0, oP.d)().getFollowingEntities(XV).length > 0)
      }
      setUpIfQueued(VV) {
        const XV = this.queuedSetups.get(VV);
        XV && (this.queuedSetups.delete(VV), this.timedSetup(XV, VV))
      }
      promoteIfQueued(VV) {
        null !== VV && this.queuedSetups.has(VV) && this.promotedSetups.add(VV)
      }
      timedSetup(VV, XV) {
        const PV = this.now();
        this.setupEntity(VV, XV), this.setupBudgetLeftMs -= this.now() - PV
      }
      setupEntityHandlers() {
        this.roomStateCallbacks.entities.uE(((VV, XV) => {
          this.rb.QJ ? this.setUpOrQueue(VV, XV) : this.deferEntitySetupUntilInitInfo(VV, XV)
        })), this.roomStateCallbacks.entities.rG(((VV, XV) => {
          const PV = this.deferredSetups.get(XV);
          PV && (HX.j.unsubscribe(PV), this.deferredSetups.delete(XV)), this.queuedSetups.delete(XV), this.detach(XV), (0, oP.d)().client.disposeEntity(XV)
        }))
      }
      deferEntitySetupUntilInitInfo(VV, XV) {
        const PV = HX.j.bY("initInfoReceived", (() => {
          this.deferredSetups.delete(XV), this.setUpOrQueue(VV, XV)
        }));
        this.deferredSetups.set(XV, PV), (0, vP.onGameResetOnce)((() => {
          this.deferredSetups.get(XV) === PV && (HX.j.unsubscribe(PV), this.deferredSetups.delete(XV)), (0, oP.d)().updatePositionAndPhysics(this.rb.GJ, {
            type: BP.o.DEFAULT,
            tier: null
          }, !0), (0, oP.d)().takeHeldPlayerBodySize(this.rb.GJ);
          const VV = this.rb.QE.jtV(this.rb.GJ);
          VV && (VV.movementType = BP.n.NORMAL)
        }))
      }
      setupEntity(VV, XV) {
        const PV = XV === this.rb.QJ;
        if (PV)(0, oP.d)().client.y5(this.rb.GJ, null, null);
        else {
          const {
            type: PV
          } = VV, tV = AP(PV);
          if (void 0 === tV) return void
          function(VV, XV) {
            const PV = String(VV);
            if (yP.has(PV)) return;
            yP.add(PV);
            const tV = PV.length > 80 ? `${PV.slice(0,80)}...` : PV,
              pV = `No client handler for entity type ${JSON.stringify(tV)}, so entity ${XV} is not set up`;
            console.warn(pV), (0, NP.reportClientError)("uncaught", pV, "unknown_entity_type")
          }(PV, XV);
          (0, oP.d)().client.y5(XV, VV, new tV((0, oP.d)(), XV, PV))
        }
        const tV = this.createStateCallbacks(VV);
        if (PV) return this.setupMapSchemaCallbacks(XV, VV, tV, "armour"), this.setupScalarField(XV, VV, tV, "scale"), this.setupScalarField(XV, VV, tV, "ridingVehicleEId"), this.setupScalarField(XV, VV, tV, "followingEId"), this.setupScalarField(XV, VV, tV, "followingOffset"), void this.setupScalarField(XV, VV, tV, "shouldMatchFollowingEntityRotation");
        for (const pV of cP(VV.constructor)) VV[pV] instanceof PP.MapSchema ? this.setupMapSchemaCallbacks(XV, VV, tV, pV) : this.setupScalarField(XV, VV, tV, pV)
      }
      setupMapSchemaCallbacks(VV, XV, PV, tV) {
        const pV = PV[tV],
          fV = new Map;
        pV.uE(((PV, pV) => {
          if (this.onEntityFieldChange(VV, XV, tV, {
              key: pV,
              value: PV
            }), !(PV instanceof PP.Schema)) return;
          const IV = this.createStateCallbacks(PV),
            SV = [];
          for (const fV of cP(PV.constructor)) SV.push(this.listenForFutureChanges(IV, fV, (() => {
            this.onEntityFieldChange(VV, XV, tV, {
              key: pV,
              value: PV
            })
          })));
          fV.set(pV, (() => {
            for (const VV of SV) VV()
          }))
        })), pV.rG(((PV, pV) => {
          var IV;
          null === (IV = fV.get(pV)) || void 0 === IV || IV(), fV.delete(pV), this.onEntityFieldChange(VV, XV, tV, {
            key: pV,
            value: null
          })
        })), this.addDetacher(VV, (() => {
          for (const VV of fV.values()) VV();
          fV.clear()
        }))
      }
      setupScalarField(VV, XV, PV, tV) {
        this.onEntityFieldChange(VV, XV, tV, XV[tV]);
        const pV = this.listenForFutureChanges(PV, tV, (PV => {
          this.onEntityFieldChange(VV, XV, tV, PV)
        }));
        this.addDetacher(VV, pV)
      }
      addDetacher(VV, XV) {
        let PV = this.detachers.get(VV);
        PV || (PV = [], this.detachers.set(VV, PV)), PV.push(XV)
      }
      detach(VV) {
        for (const PV of null !== (XV = this.detachers.get(VV)) && void 0 !== XV ? XV : []) {
          var XV;
          PV()
        }
        this.detachers.delete(VV)
      }
      listenForFutureChanges(VV, XV, PV) {
        return VV.listen(XV, PV, !1)
      }
      onEntityFieldChange(VV, XV, PV, tV) {
        switch (PV) {
          case "ridingVehicleEId": {
            this.promoteIfQueued(tV);
            const XV = this.rb.QE.rtV((0, DP.e)(VV));
            XV && (XV.ridingVehicleEId = tV);
            break
          }
          case "armour":
            this.handleArmourChange(VV, tV);
            break;
          case "followingEId":
            this.promoteIfQueued(tV), this.handleFollowingEIdChange(VV, XV, tV);
            break;
          case "xRotation":
          case "yRotation":
          case "zRotation":
            this.handleRotationChange(VV, PV, tV);
            break;
          case "scale":
            this.handleScaleChange(VV, tV);
            break;
          case "baseRenderHeading":
            this.handleBaseRenderHeadingChange(VV, tV);
            break;
          case "followingOffset":
            this.handleFollowingOffsetChange(VV, tV);
            break;
          case "shouldMatchFollowingEntityRotation":
            this.handleShouldMatchFollowingEntityRotationChange(VV, tV);
            break;
          case "x":
          case "y":
          case "z":
            return void this.handlePositionChange(VV, PV, tV)
        }(0, oP.d)().client.updateEntityField(VV, PV, tV)
      }
      handleArmourChange(VV, XV) {
        var PV, tV;
        const {
          key: pV,
          value: fV
        } = XV;
        (0, UP.u)(VV, pV, null !== (PV = null === fV || void 0 === fV ? void 0 : fV.itemName) && void 0 !== PV ? PV : null, null !== (tV = null === fV || void 0 === fV ? void 0 : fV.enchantmentTier) && void 0 !== tV ? tV : null)
      }
      handleFollowingEIdChange(VV, XV, PV) {
        const tV = (0, DP.e)(VV),
          pV = tV === this.rb.GJ;
        if (this.rb.QE.pR(tV, this.rb.QE.names.aE), PV) this.rb.QE.pR(tV, "smoothToServerPos"), this.rb.QE.mN(tV, this.rb.QE.names.aE, {
          UL: (0, DP.e)(PV),
          offset: Array.from(XV.followingOffset),
          LpV: XV.shouldMatchFollowingEntityRotation,
          epV: !0,
          spV: (VV, tV) => {
            if (KP().copy(VV, XV.followingOffset), XV.ridingVehicleEId === PV) {
              const XV = (0, DP.e)(PV),
                pV = (0, oP.d)().getEntityHeading(XV, tV);
              KP().fw(VV, VV, KP().ZERO, pV)
            }
          }
        });
        else if (!pV) {
          this.rb.QE.MPV(tV, "smoothToServerPos") || this.rb.QE.mN(tV, "smoothToServerPos");
          const VV = this.rb.QE.getState(tV, "smoothToServerPos"),
            XV = this.rb.QE.Z8(tV).position;
          (0, JP.setServerPosition)(VV, XV[0], XV[1], XV[2])
        }
      }
      handleRotationChange(VV, XV, PV) {
        const tV = "xRotation" === XV ? 0 : "yRotation" === XV ? 1 : 2;
        for (const pV of (0, oP.d)().getFollowingEntities(VV)) {
          const VV = this.rb.QE.getState(pV, "meshRotation"),
            XV = this.rb.QE.kpV(pV);
          VV && XV.LpV && (VV.serverSetRotation[tV] = PV)
        }
      }
      handleScaleChange(VV, XV) {
        const PV = (0, DP.e)(VV);
        if (HX.j.mZ(`entityScale|${PV}`, XV), PV === this.rb.GJ) {
          var tV;
          (0, oP.d)().removeFromEyeHeightCache(PV);
          const VV = this.rb.QE.jtV(this.rb.GJ),
            XV = null !== (tV = null === VV || void 0 === VV ? void 0 : VV.physicsState) && void 0 !== tV ? tV : {
              type: BP.o.DEFAULT,
              tier: null
            };
          return void(0, oP.d)().updatePositionAndPhysics(this.rb.GJ, XV, !1)
        }
        const pV = (0, oP.d)().getLifeformType(PV);
        if (null === pV) return;
        const {
          physicsBodyWidth: fV,
          physicsBodyHeight: IV
        } = (0, GP.d)(XV, pV);
        this.rb.QE.cpV(PV, fV, IV, fV)
      }
      handleBaseRenderHeadingChange(VV, XV) {
        const PV = this.rb.QE.getState(VV, "meshRotation");
        PV && (PV.baseRenderRotation[1] = XV);
        for (const tV of (0, oP.d)().getFollowingEntities(VV)) {
          const VV = this.rb.QE.getState(tV, "meshRotation"),
            PV = this.rb.QE.kpV(tV);
          VV && PV.LpV && (VV.baseRenderRotation[1] = XV)
        }
      }
      handleFollowingOffsetChange(VV, XV) {
        const PV = this.rb.QE.kpV((0, DP.e)(VV));
        if (PV && PV.offset) {
          const VV = XV ? Array.from(XV) : KP().ZERO;
          PV.offset[0] = VV[0], PV.offset[1] = VV[1], PV.offset[2] = VV[2]
        }
      }
      handleShouldMatchFollowingEntityRotationChange(VV, XV) {
        const PV = this.rb.QE.kpV((0, DP.e)(VV));
        PV && (PV.LpV = null === XV || void 0 === XV || XV)
      }
      handlePositionChange(VV, XV, PV) {
        if (this.rb.QE.MPV(VV, "smoothToServerPos")) {
          const tV = this.rb.QE.getState(VV, "smoothToServerPos");
          (0, JP.setServerPositionAxis)(tV, xP[XV], PV)
        }
      }
      setupItemHandlers() {
        this.roomStateCallbacks.items.uE(((VV, XV) => {
          this.allItems[XV] = VV, (0, QP.h)(this.rb, XV, [VV.x, VV.y, VV.z], VV.id, {
            amount: VV.amount,
            attributes: JSON.parse(VV.attributes),
            Qp: (0, mX.d)(this.rb).cantPickUpItem(XV),
            size: VV.size,
            predictedAt: (0, oP.d)().client.itemDropPrediction.onServerItemAdded(XV)
          });
          const PV = this.createStateCallbacks(VV);
          for (const tV of cP(IP)) this.onItemFieldChange(XV, tV, VV[tV]), this.addDetacher(XV, this.listenForFutureChanges(PV, tV, (VV => {
            this.onItemFieldChange(XV, tV, VV)
          })))
        })), this.roomStateCallbacks.items.rG(((VV, XV) => {
          delete this.allItems[XV], this.detach(XV), (0, oP.d)().client.itemDropPrediction.onServerItemRemoved(XV), this.rb.QE.MPV(XV, this.rb.QE.names.itemState) && this.rb.QE.deleteEntity(XV), (0, mX.d)(this.rb).disposeEntity(XV)
        }))
      }
      onItemFieldChange(VV, XV, PV) {
        if (XV in xP) {
          if (this.rb.QE.MPV(VV, "itemState")) {
            const tV = this.rb.QE.getState(VV, "smoothToServerPos");
            (0, JP.setServerPositionAxis)(tV, xP[XV], PV), (0, oP.d)().client.itemDropPrediction.onServerItemMoved(VV)
          }
          return
        }
        if (!this.rb.QE.MPV(VV, "itemState")) return;
        const tV = this.rb.QE.getState(VV, "itemState");
        "amount" === XV && PV !== tV.amount && (tV.creationTime = Date.now()), tV[XV] = "attributes" === XV ? JSON.parse(PV) : PV
      }
      dispose() {
        if (!this.KL) {
          this.KL = !0, this.rb.off("beforeInputs", this.onFrame), this.rb.off("rc", this.PU), this.queuedSetups.clear(), this.promotedSetups.clear();
          for (const VV of this.deferredSetups.values()) HX.j.unsubscribe(VV);
          this.deferredSetups.clear(), this.rb.QE.pR(this.rb.GJ, this.rb.QE.names.aE);
          for (const VV in this.allItems) this.rb.QE.deleteEntity(VV), delete this.allItems[VV];
          for (const VV of [...this.detachers.keys()]) this.detach(VV);
          (0, mX.d)(this.rb).clear();
          for (const VV of (0, oP.d)().client.iterateEntityIds())(0, oP.d)().client.disposeEntity(VV)
        }
      }
    }
    const MP = [0, 0, 0];

    function AP(VV) {
      if ("string" !== typeof VV) return;
      const XV = VV.indexOf("|"),
        PV = -1 === XV ? VV : VV.slice(0, XV),
        tV = mP();
      return Object.hasOwn(tV, PV) ? tV[PV] : void 0
    }
    const yP = new Set;
    const xP = {
      x: 0,
      y: 1,
      z: 2
    };
    let HP = null;

    function mP() {
      return null !== HP || (HP = {
        ...Object.fromEntries(pP.o.map((VV => {
          const {
            nS: XV
          } = (0, hP.e)(VV);
          return [VV, XV]
        }))),
        Pebble: LP.d,
        Snowball: LP.d,
        "Snowball Launcher": LP.d,
        "Reinforced Pebble": LP.d,
        Bullet: LP.d,
        "Reinforced Ball": LP.d,
        Ball: LP.d,
        Mango: LP.d,
        "Moonstone Orb": LP.d,
        ...Object.fromEntries(tP.w.map((VV => [(0, sP.mc)(VV), LP.d]))),
        Arrow: LP.d,
        "Arrow of Speed": LP.d,
        "Arrow of Poison": LP.d,
        "Arrow of Slowness": LP.d,
        "Arrow of Weakness": LP.d,
        "Arrow of Knockback": LP.d,
        "Arrow of Strength": LP.d,
        "Arrow of Invisibility": LP.d,
        "Arrow of Jumping": LP.d,
        "Arrow of Defense": LP.d,
        "Arrow of Instant Healing": LP.d,
        "Arrow of Instant Damage": LP.d,
        "Arrow of Regeneration": LP.d,
        "Arrow of Haste": LP.d,
        "Arrow of Shield": LP.d,
        "Arrow of Double Jump": LP.d,
        "Arrow of Heat Resistance": LP.d,
        "Arrow of X-Ray Vision": LP.d,
        "Arrow of Mining Yield": LP.d,
        "Arrow of Brain Rot": LP.d,
        "Arrow of Milk": LP.d,
        Fireball: LP.d,
        "Bouncy Bomb": LP.d,
        RPG: LP.d,
        "Obby RPG": LP.d,
        "Super RPG": LP.d,
        "Grenade Launcher": LP.d,
        Iceball: LP.d,
        Coconut: LP.d,
        "Splash Speed Potion": LP.d,
        "Splash Defense Potion": LP.d,
        "Splash Strength Potion": LP.d,
        "Splash Invisibility Potion": LP.d,
        "Splash Jump Potion": LP.d,
        "Splash Knockback Potion": LP.d,
        "Splash Poison Potion": LP.d,
        "Splash Speed Potion II": LP.d,
        "Splash Defense Potion II": LP.d,
        "Splash Strength Potion II": LP.d,
        "Splash Jump Potion II": LP.d,
        "Splash Knockback Potion II": LP.d,
        "Splash Poison Potion II": LP.d,
        "Splash Slowness Potion": LP.d,
        "Splash Slowness Potion II": LP.d,
        "Splash Weakness Potion": LP.d,
        "Splash Weakness Potion II": LP.d,
        "Splash Milk Potion": LP.d,
        "Splash Instant Damage Potion": LP.d,
        "Splash Instant Damage Potion II": LP.d,
        "Splash Instant Healing Potion": LP.d,
        "Splash Instant Healing Potion II": LP.d,
        "Splash Regeneration Potion": LP.d,
        "Splash Regeneration Potion II": LP.d,
        "Splash Haste Potion": LP.d,
        "Splash Haste Potion II": LP.d,
        "Splash Shield Potion": LP.d,
        "Splash Shield Potion II": LP.d,
        "Splash Double Jump Potion": LP.d,
        "Splash Heat Resistance Potion": LP.d,
        "Splash X-Ray Vision Potion": LP.d,
        "Splash Mining Yield Potion": LP.d,
        "Splash Mining Yield Potion II": LP.d,
        "Splash Brain Rot Potion": LP.d,
        "Yellow Paintball Gun": LP.d,
        "White Paintball Gun": LP.d,
        "Red Paintball Gun": LP.d,
        "Purple Paintball Gun": LP.d,
        "Pink Paintball Gun": LP.d,
        "Orange Paintball Gun": LP.d,
        "Magenta Paintball Gun": LP.d,
        "Lime Paintball Gun": LP.d,
        "Light Gray Paintball Gun": LP.d,
        "Light Blue Paintball Gun": LP.d,
        "Green Paintball Gun": LP.d,
        "Gray Paintball Gun": LP.d,
        "Cyan Paintball Gun": LP.d,
        "Brown Paintball Gun": LP.d,
        "Blue Paintball Gun": LP.d,
        "Black Paintball Gun": LP.d,
        "Yellow Heavy Paintball Gun": LP.d,
        "White Heavy Paintball Gun": LP.d,
        "Red Heavy Paintball Gun": LP.d,
        "Purple Heavy Paintball Gun": LP.d,
        "Pink Heavy Paintball Gun": LP.d,
        "Orange Heavy Paintball Gun": LP.d,
        "Magenta Heavy Paintball Gun": LP.d,
        "Lime Heavy Paintball Gun": LP.d,
        "Light Gray Heavy Paintball Gun": LP.d,
        "Light Blue Heavy Paintball Gun": LP.d,
        "Green Heavy Paintball Gun": LP.d,
        "Gray Heavy Paintball Gun": LP.d,
        "Cyan Heavy Paintball Gun": LP.d,
        "Brown Heavy Paintball Gun": LP.d,
        "Blue Heavy Paintball Gun": LP.d,
        "Black Heavy Paintball Gun": LP.d,
        "Toxin Ball": LP.d,
        "Splash Aura XP Potion": LP.d,
        "Splash Aura XP Potion II": LP.d,
        "Arrow of Aura XP": LP.d,
        Firecracker: LP.d,
        "Rainbow Firecracker": LP.d,
        "White Firecracker": LP.d,
        "Orange Firecracker": LP.d,
        "Magenta Firecracker": LP.d,
        "Light Blue Firecracker": LP.d,
        "Yellow Firecracker": LP.d,
        "Lime Firecracker": LP.d,
        "Pink Firecracker": LP.d,
        "Gray Firecracker": LP.d,
        "Light Gray Firecracker": LP.d,
        "Cyan Firecracker": LP.d,
        "Purple Firecracker": LP.d,
        "Blue Firecracker": LP.d,
        "Brown Firecracker": LP.d,
        "Green Firecracker": LP.d,
        "Red Firecracker": LP.d,
        "Black Firecracker": LP.d,
        "Firecracker Pebble": LP.d,
        "Rainbow Firecracker Pebble": LP.d,
        "White Firecracker Pebble": LP.d,
        "Orange Firecracker Pebble": LP.d,
        "Magenta Firecracker Pebble": LP.d,
        "Light Blue Firecracker Pebble": LP.d,
        "Yellow Firecracker Pebble": LP.d,
        "Lime Firecracker Pebble": LP.d,
        "Pink Firecracker Pebble": LP.d,
        "Gray Firecracker Pebble": LP.d,
        "Light Gray Firecracker Pebble": LP.d,
        "Cyan Firecracker Pebble": LP.d,
        "Purple Firecracker Pebble": LP.d,
        "Blue Firecracker Pebble": LP.d,
        "Brown Firecracker Pebble": LP.d,
        "Green Firecracker Pebble": LP.d,
        "Red Firecracker Pebble": LP.d,
        "Black Firecracker Pebble": LP.d,
        "Blinding Pebble": LP.d,
        Poop: LP.d,
        "Wood Boomerang": LP.d,
        "Stone Boomerang": LP.d,
        "Iron Boomerang": LP.d,
        "Gold Boomerang": LP.d,
        "Diamond Boomerang": LP.d,
        "Amethite Boomerang": LP.d,
        "Magmasteel Boomerang": LP.d,
        "Rubellite Boomerang": LP.d,
        "Serpentite Boomerang": LP.d,
        "Moonstone Boomerang": LP.d,
        "67 Base Projectile": LP.d,
        "67 Boosted Projectile": LP.d,
        "Capitano Grenade": LP.d,
        "Scatter Pellet": LP.d,
        "Lucky Bomb": LP.d,
        "Unlucky Bomb": LP.d,
        "Swap Orb": LP.d,
        Mesh: iP,
        AudioEntity: uP
      }), HP
    }
  },
  41973: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV,
      f: () => IV
    });
    var tV = PV(674),
      pV = PV(40599);
    const fV = 4e4;
    class IV {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now;
        this.now = VV, this.editedAt = new Map, this.lastChunkX = NaN, this.lastChunkY = NaN, this.lastChunkZ = NaN, this.lastChunkId = ""
      }
      noteEdit(VV, XV, PV) {
        const fV = (0, tV.X)(VV),
          IV = (0, tV.X)(XV),
          SV = (0, tV.X)(PV),
          gV = this.now();
        if (fV !== this.lastChunkX || IV !== this.lastChunkY || SV !== this.lastChunkZ) {
          this.lastChunkX = fV, this.lastChunkY = IV, this.lastChunkZ = SV, this.lastChunkId = (0, pV.e)(fV, IV, SV), this.editedAt.delete(this.lastChunkId), this.editedAt.set(this.lastChunkId, gV);
          for (const [VV, XV] of this.editedAt) {
            if (XV >= gV - 3e5) break;
            this.editedAt.delete(VV)
          }
        } else this.editedAt.set(this.lastChunkId, gV)
      }
      chunksEditedSince(VV) {
        const XV = [];
        for (const [PV, tV] of this.editedAt) tV >= VV && XV.push(PV);
        return XV
      }
    }
  },
  42019: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => LX,
      e: () => hX,
      f: () => aX,
      i: () => qX
    });
    var tV = PV(2691),
      pV = PV(10507),
      fV = PV(39574),
      IV = PV(39582),
      SV = PV(1712),
      gV = PV(39210),
      jV = PV(41932),
      ZV = PV(41925),
      cV = PV(2824),
      bV = PV(40751),
      kV = PV(42027),
      LV = PV(1400),
      TV = PV(396),
      wV = PV(32),
      nV = PV(2323),
      eV = PV(112),
      sV = PV(42),
      YV = PV(2363),
      UV = PV(2263),
      CV = PV(4660);
    class lV {
      constructor(VV) {
        this.storeForMs = VV, this.clicks = new CV.d
      }
      click() {
        this.clicks.enqueue(Date.now());
        const VV = Date.now() - this.storeForMs;
        for (; this.clicks.size > 0 && this.clicks.peek() < VV;) this.clicks.dequeue()
      }
      getNumClicksInMs(VV) {
        let XV = 0;
        return this.clicks.forEach((PV => {
          PV > Date.now() - VV && XV++
        })), XV
      }
      getMaxClickSeparationInMs(VV) {
        if (0 === this.clicks.size) return this.storeForMs;
        let XV = 0,
          PV = Date.now() - VV;
        this.clicks.forEach((tV => {
          tV < Date.now() - VV || (XV = Math.max(XV, Math.abs(tV - PV)), PV = tV)
        }));
        const tV = Math.abs(Date.now() - PV);
        return Math.max(XV, tV)
      }
    }
    class EV {
      constructor(VV) {
        this.storeForMs = VV, this.clickDownDurations = new CV.d
      }
      registerClickDownDuration(VV) {
        this.clickDownDurations.enqueue({
          dur: VV,
          atTime: Date.now()
        });
        const XV = Date.now() - this.storeForMs;
        for (; this.clickDownDurations.size > 0 && this.clickDownDurations.peek().atTime < XV;) this.clickDownDurations.dequeue()
      }
      clickDownDurationsCheck(VV) {
        if (VV > this.storeForMs) return console.error("overDuration is greater than storeForMs"), "0:0";
        let XV = 0,
          PV = 0;
        return this.clickDownDurations.forEach((tV => {
          tV.atTime > Date.now() - VV && (XV++, PV = Math.max(PV, tV.dur))
        })), `${XV}:${PV}`
      }
    }
    var OV = PV(39382),
      FV = PV(42032),
      KV = PV(24),
      rV = PV(2718),
      WV = PV(1559),
      dV = PV(3720),
      aV = PV(5748),
      iV = PV(146),
      zV = PV(41052),
      uV = PV(41297),
      vV = PV(674),
      DV = PV(39373),
      BV = PV(11),
      QV = PV(11060),
      oV = PV(1379),
      hV = PV(219),
      qV = PV(42034),
      GV = PV(42039),
      JV = PV(42047),
      NV = PV(41078),
      RV = PV(42055),
      MV = PV(40987),
      AV = PV(5209),
      yV = PV(1949),
      xV = PV(3750),
      HV = PV(4265),
      mV = PV(39179),
      VX = PV(39183),
      XX = PV(42053),
      PX = PV(40836);
    const tX = {
      forward: "freeCamForward",
      backward: "freeCamBackward",
      left: "freeCamLeft",
      right: "freeCamRight",
      jump: "freeCamUp",
      crouch: "freeCamDown"
    };

    function pX() {
      var VV, XV;
      return !(null === (VV = (0, rV.d)().client) || void 0 === VV || null === (XV = VV.freeCameraController) || void 0 === XV || !XV.movesFly())
    }

    function fX(VV) {
      const XV = VV.on.bind(VV);
      VV.on = (VV, PV) => {
        YV.x.has(VV) ? XV(VV, PV) : XV(VV, (XV => {
          var tV;
          return null !== (tV = (0, rV.d)().client) && void 0 !== tV && tV.isReplayMode() ? function(VV) {
            return VV in tX
          }(VV) && pX() ? PV(XV) : void 0 : PV(XV)
        }))
      }
    }
    const IX = 5e3,
      SX = 1;
    let gX, jX = SX,
      ZX = 0;
    const cX = !0;
    let bX = cX;
    nV.c.subscribe("_ignoreBasicBoards", (VV => {
      bX = VV
    })), (0, tV.onGameReset)((() => {
      bX = cX
    }));
    let kX = null;
    const LX = () => kX;
    let TX, wX, nX;
    var eX, sX, YX, UX, CX, lX, EX, OX, FX;
    const KX = [1, 40, 0, 8, 193, "i", "g", "e", "f", "d", 255, "length", 52, 97, 3, "a", 4, "undefined", void 0, 2, 63, 6, "fromCodePoint", 7, 12, "push", "c", 112, null, "b", 5, 10, 139, "h", 176, 171, 91, 8191, 88, 13, 14, 141, 196, 36, 205, 189, 191, 131, 219, 35, 210, 60, 127, 203, 128, 94, 108, 233, 130, 43, "=", ";", 221, 37, !0, 116, 144, !1, 90, 18, 161, 84, 223, 166, 25, 9, "j", 123, 1023, 65536, 55296, 56320, 209, 173, 249, 213, 246, 240, 31, 15, 155, 156, 137, 74, 22, 81, 192, 55, 151, 134, 136, 102, 230, 224, 190, 19, 204, 33554432, 67108864, 214, 27, "t", 114, 105, 93, 111, 104, 57, 231, 107, 42, 23, 168, 163, 66, 256, 65537, 100, 30];

    function rX(...VV) {
      return VV[KX[11]] = KX[0], typeof UX !== KX[17] && UX ? (new UX).decode(new CX(VV[KX[2]])) : typeof lX !== KX[17] && lX ? lX.from(VV[KX[2]]).toString("utf-8") : FX(VV[KX[2]])
    }

    function WX() {}

    function dX() {
      dX = function() {}
    }

    function aX(VV) {
      function XV() {
        return VV.QE.HtV(VV.GJ)
      }
      fX(VV.inputs.down), fX(VV.inputs.up);
      for (const tV of ["forward", "backward", "left", "right", "sprint", "jump", "crouch"]) {
        const XV = (XV, PV) => {
          var pV, fV;
          if (pX()) {
            var IV;
            const pV = tX[tV];
            var SV, gV;
            if (pV) null === (SV = (0, rV.d)().client) || void 0 === SV || null === (gV = SV.freeCameraController) || void 0 === gV || gV.handlefreeCamKeyPress(pV, XV, PV);
            return void(PV || null !== (IV = (0, rV.d)().client) && void 0 !== IV && IV.isReplayMode() || (VV.QE.tpV()[tV] = !1))
          }
          if (null !== (pV = (0, rV.d)().client) && void 0 !== pV && null !== (fV = pV.freeCameraController) && void 0 !== fV && fV.isKeyPressOverriden(XV)) return;
          VV.QE.tpV()[tV] = PV
        };
        VV.inputs.down.on(tV, (VV => XV(VV, !0))), VV.inputs.up.on(tV, (VV => XV(VV, !1)))
      }
      VV.inputs.down.on("crouch", (() => {
        if (pX()) return;
        if (!VV.hU.canCrouch) return;
        const XV = VV.QE.tpV();
        KV.b.get("clientEscMenuOptions").crouchIsToggle && (XV.crouchToggled = !XV.crouchToggled && !XV.padSneakToggled), XV.padSneakToggled = !1
      }));
      const PV = () => {
        const VV = XV();
        VV.isGun() && VV.inaccuracyCalculator.jump()
      };
      VV.inputs.down.on("jump", (VV => {
        pX() || (PV(), TX(VV))
      }));
      for (const tV of YV.m) VV.inputs.down.on(tV, (VV => {
        var XV, PV;
        null !== (XV = (0, rV.d)().client) && void 0 !== XV && null !== (PV = XV.freeCameraController) && void 0 !== PV && PV.handlefreeCamKeyPress(tV, VV, !0) && (VV.preventDefault(), VV.stopPropagation())
      })), VV.inputs.up.on(tV, (VV => {
        var XV, PV;
        null !== (XV = (0, rV.d)().client) && void 0 !== XV && null !== (PV = XV.freeCameraController) && void 0 !== PV && PV.handlefreeCamKeyPress(tV, VV, !1) && (VV.preventDefault(), VV.stopPropagation())
      }));
      VV.inputs.down.on("recordGame", (() => {
        var VV, XV;
        null === (VV = (0, rV.d)().client) || void 0 === VV || null === (XV = VV.gameRecorder) || void 0 === XV || XV.toggleRecording()
      })), VV.inputs.down.on("recordClip", (() => {
        var VV, XV;
        (0, OV.c)() || null === (VV = (0, rV.d)().client) || void 0 === VV || null === (XV = VV.gameRecorder) || void 0 === XV || XV.saveClip()
      }));
      for (const tV of YV.x) VV.inputs.down.on(tV, (() => {
        var VV;
        if ((0, FV.d)()) return;
        if ("replayViewerOpen" === tV) return void wV.j.mZ("replayViewer|requested", "toggle");
        const XV = null === (VV = (0, rV.d)().client) || void 0 === VV ? void 0 : VV.gameReplayer;
        ((0, OV.c)() || null !== XV && void 0 !== XV && XV.isReplayMode()) && (null === XV || void 0 === XV || XV.handleAction(tV))
      }));
      const SV = new lV(3e4),
        bV = new EV(4e4);
      let kV = 0;
      const sV = VV => {
          let XV = 0,
            PV = null;
          const tV = XV => null !== XV && XV === PV && (PV = null, VV(), !0);
          return {
            press: () => (XV++, (0, qV.c)() || (tV(PV), PV = XV), XV),
            owns: VV => VV === PV,
            release: tV
          }
        },
        CV = (VV, PV) => {
          PV && qX(LV.e.TouchDownFirePrimary), VV ? QV() : ((0, uV.e)(), XV().MpV()), PV || qX(LV.e.DownFirePrimary), hX(!0), SV.click();
          const pV = SV.getMaxClickSeparationInMs(3e4) < 1e3 / 30,
            fV = SV.getMaxClickSeparationInMs(1e4) < 20,
            IV = SV.getMaxClickSeparationInMs(4e3) < 1e3 / 70;
          if (pV || fV || IV) {
            let VV;
            if (pV) VV = 30;
            else if (fV) VV = 50;
            else {
              if (!IV) throw new Error("???");
              VV = 70
            }(0, tV.sendColyMessage)(cV.ek, VV)
          }
        },
        aV = new GV.b,
        iV = sV((() => {
          GV.b.stopRunning();
          const VV = Date.now() - kV;
          bV.registerClickDownDuration(VV), XV().JpV(), qX(LV.e.UpFirePrimary), hX(!1);
          const PV = bV.clickDownDurationsCheck(4e4);
          (0, tV.sendColyMessage)(cV.Jg, PV)
        }));
      let zV = 0;
      VV.inputs.down.on("primary-fire", (function(VV) {
        zV = iV.press(), iV.owns(zV) && (kV = Date.now(), Math.abs(performance.now() - VV.timeStamp) > 5e3 || (CV(VV.altKey, "changedTouches" in VV), TX(VV)))
      })), VV.inputs.up.on("primary-fire", (function(VV) {
        iV.release(zV) && TX(VV, !0)
      }));
      const vV = () => {
          XV().WcV(), qX(LV.e.DownFireSecondary), hX(!0), VV.zPV && !VV.zPV.position && (0, ZV.h)()
        },
        DV = sV((() => {
          XV().GpV(), qX(LV.e.UpFireSecondary), hX(!1)
        }));
      let BV = 0;
      VV.inputs.down.on("alt-fire", (function(VV) {
        BV = DV.press(), DV.owns(BV) && (vV(), TX(VV))
      })), VV.inputs.up.on("alt-fire", (function(VV) {
        DV.release(BV) && TX(VV, !0)
      }));
      const QV = () => XV().icV();
      VV.inputs.down.on("mid-fire", (() => {
        (0, qV.c)() || QV()
      }));
      const RV = VV => {
          (0, tV.sendColyMessage)(cV.Uh, VV, !0)
        },
        gX = VV => {
          (0, tV.sendColyMessage)(cV.Xh, {
            jg: VV,
            Zg: cX()
          }, !0)
        };
      for (const tV of ["SpecialAction1", "SpecialAction2"]) VV.inputs.down.on(tV, (() => {
        RV(tV)
      })), VV.inputs.up.on(tV, (() => {
        gX(tV)
      }));
      const ZX = () => {
        const VV = XV();
        VV.isGun() && VV.reload(Date.now())
      };
      VV.inputs.down.on("ReloadGun", ZX);
      const cX = () => {
        let XV = "a";
        return VV.physics.testSolid.toString().includes("yb") || (XV = "b"), XV
      };
      VV.inputs.down.on("OpenInventory", (VV => {
        (0, yV.v)() || VV.preventDefault(), (0, yV.E)(VV, "inventory", (0, JV.e)((0, rV.f)()))
      })), VV.inputs.bind("ShiftHeld", "ShiftLeft", "ShiftRight");
      const bX = VV => {
        wV.j.mZ("DropItemKeyPressed", VV)
      };
      VV.inputs.down.on("DropItem", (() => {
        bX(VV.QE.tpV().crouch)
      })), VV.inputs.down.on("OpenShop", (XV => {
        (0, OV.c)() || "inGame" === KV.b.get("gameState") && (0, yV.D)(XV, TV.m.SHOP, !(0, pV.d)(VV.hU.shopInfo))
      })), VV.inputs.down.on("OpenLobbyLeaderboard", (XV => {
        (0, OV.c)() || "inGame" === KV.b.get("gameState") && (0, yV.H)(XV, (0, XX.d)(VV.hU), (0, xV.s)())
      })), VV.inputs.down.on("HideUi", (() => {
        wV.j.mZ("showUi", !1)
      })), VV.inputs.up.on("HideUi", (() => {
        wV.j.mZ("showUi", !0)
      }));
      const LX = VV => {
        0 === VV && (VV = 10), wV.j.mZ("setSelectedInventorySlotI", VV - 1), wV.j.mZ("numkeyPressed", VV)
      };
      for (let tV = 1; tV <= 10; tV++) VV.inputs.down.on("HotBarSlot" + tV.toString(), (() => {
        LX(tV)
      }));
      VV.inputs.down.on("OpenTasksAndLeaderboard", (XV => {
        const PV = (0, xV.w)();
        PV ? (0, yV.J)(XV, !0, PV) : (0, yV.E)(XV, "retentionFeatures", !(!VV.hU._tasks && !VV.hU._availableLeaderboards))
      })), VV.inputs.down.on("OpenCodeEditor", (XV => {
        (0, yV.J)(XV, (0, dV.c)((0, WV.d)()), (() => {
          (0, dV.h)(VV.QE.jU(VV.GJ))
        }))
      })), VV.inputs.bind("ToggleFullCoordinateOverlay", "F3"), VV.inputs.down.on("ToggleFullCoordinateOverlay", (() => {
        wV.j.mZ("toggleFullCoordinateOverlay")
      }));
      const nX = () => {
        (0, rV.d)().client.cameraController.swapCameraZoom()
      };
      VV.inputs.down.on("SwapCameraZoom", nX), VV.inputs.down.on("OpenInviteLink", (VV => {
        (0, yV.E)(VV, "inviteLink", eV.featureFlags.canUseInviteLinks)
      })), VV.inputs.bind("Y", "KeyY"), VV.inputs.down.on("Y", (VV => {
        (0, OV.c)() || wV.j.mZ("YKeyPressed")
      })), VV.inputs.bind("X", "KeyX"), VV.inputs.down.on("X", (VV => {
        (0, OV.c)() || wV.j.mZ("XKeyPressed")
      })), VV.inputs.down.on("OpenEmoteWheel", (() => {
        wV.j.mZ("requestEmoteWheelHoldOpen")
      })), VV.inputs.up.on("OpenEmoteWheel", (() => {
        wV.j.mZ("requestEmoteWheelHoldRelease")
      })), VV.inputs.down.on("Zoom", (() => {
        "inGame" === KV.b.get("gameState") && (0, rV.d)().client.cameraController.setZoomKeyHeld("keys", !0)
      })), VV.inputs.up.on("Zoom", (() => {
        (0, rV.d)().client.cameraController.setZoomKeyHeld("keys", !1)
      })), iX();
      const eX = VV => function() {
        return wX(), VV(...arguments)
      };

      function sX(VV) {
        "inGame" !== KV.b.get("gameState") || (0, yV.n)() || (wV.j.mZ("ctrlCrouchWithoutFullscreen"), VV.preventDefault())
      }
      kX = {
        primaryFireDown: eX((VV => {
          const XV = iV.press();
          return iV.owns(XV) && (kV = Date.now(), CV(!1, !1), VV && aV.start()), XV
        })),
        primaryFireUp: eX((VV => {
          iV.release(VV)
        })),
        altFireDown: eX((() => {
          const VV = DV.press();
          return DV.owns(VV) && vV(), VV
        })),
        altFireUp: eX((VV => {
          DV.release(VV)
        })),
        jumpDown: eX(PV),
        specialActionDown: eX(RV),
        specialActionUp: eX(gX),
        reloadGun: eX(ZX),
        dropItem: eX(bX),
        swapCameraZoom: eX(nX),
        zoom: eX((VV => {
          (0, rV.d)().client.cameraController.setZoomKeyHeld("pad", VV)
        })),
        pickBlock: eX(QV)
      }, VV.inputs.down.on("ctrlCrouch", sX), VV.inputs.up.on("ctrlCrouch", sX), VV.inputs.bind("ctrlCrouch", "ControlLeft");
      const YX = VV => {
        "inGame" === KV.b.get("gameState") && VV.ctrlKey && !(0, yV.n)() && VV.preventDefault()
      };
      document.addEventListener("keydown", YX), document.addEventListener("keyup", YX), document.addEventListener("keypress", YX), VV.inputs.bind("Alt", "AltLeft", "AltRight"), VV.inputs.down.on("Alt", (VV => {
        VV.preventDefault()
      }));
      const UX = XV => (0, MV.h)(VV, XV),
        CX = XV => (0, MV.k)(VV, XV),
        lX = [0, 0, 0],
        EX = [0, 0, 1];
      VV.on("afterRender", (XV => {
        VX.n.frame(XV, VV.camera.heading, VV.camera.pitch, VX.g.drawn), (0, fV.e)(VV.camera.heading), (0, IV.g)(VV.camera.heading), (0, MV.l)(VV, lX, EX), (0, rV.d)().client.triggerGameCallback("onAfterRender", XV, {
          cameraHeading: VV.camera.heading,
          cameraPitch: VV.camera.pitch,
          cameraPosition: lX,
          cameraDirection: EX,
          tanHalfFovX: (0, MV.d)(VV),
          tanHalfFovY: Math.tan(VV.Fc.eVV().fov / 2),
          screenBandPct: {
            x: AV.e,
            y: (0, AV.l)()
          },
          projectWorldPosToScreenPos: UX,
          projectWorldPosToViewport: CX
        })
      })), VV.camera.PJ = (0, mV.startLookDebug)("js"), VV.inputs.vJ = mV.noteLookDroppedCopy, (0, HV.o)("remesh") && (0, PX.h)(VV), VV.on("beforeInputs", (() => {
        if ((0, FV.d)()) return VV.inputs.M_.dx = 0, void(VV.inputs.M_.dy = 0);
        if (VV.camera.M_.dx += VV.inputs.M_.dx, VV.camera.M_.dy += VV.inputs.M_.dy, 0 !== VV.inputs.M_.dx || 0 !== VV.inputs.M_.dy) {
          VV.QE.getState(VV.GJ, "playerCameraAdjustment").lastPointerMove = Date.now()
        }
        VV.inputs.M_.dx = 0, VV.inputs.M_.dy = 0
      }));
      let OX = 0;
      const FX = [0, 0, 0],
        KX = [0, 0, 0],
        rX = {
          base: FX,
          max: KX
        },
        WX = VV => {
          const XV = hV.e.droppedBlockSize / 2;
          return [0, 1, 2].every((PV => VV[PV] >= FX[PV] - XV && VV[PV] <= KX[PV] + XV))
        };
      VV.on("rc", (function(XV) {
        wV.j.mZ("noaTick", XV);
        const PV = (0, rV.d)().client;
        if (PV.triggerGameCallback("rc", XV), PV.isClientGameSessionActive()) try {
          jV.d.rc(XV)
        } catch (IV) {
          console.error("Error ticking audio entities", IV)
        }
        if (!VV.QE.ytV(VV.GJ).isAlive) return;
        Date.now() - OX > 9e3 && (! function() {
          const VV = (0, rV.f)();
          "number" === typeof VV.hU.speedMultiplier && "number" === typeof VV.hU.jumpAmount && (0, tV.sendColyMessage)(cV.qi, {
            MS: (0, oV.c)(VV.hU.speedMultiplier),
            yS: (0, oV.b)(VV.hU.jumpAmount),
            xS: (0, oV.c)(VV.hU.crouchingSpeed),
            HS: (0, oV.c)(VV.hU.walkingSpeed),
            mS: (0, oV.c)(VV.hU.runningSpeed),
            Vg: (0, oV.b)(VV.FPV),
            Xg: VV.QE.jtV(VV.GJ).jumpForce,
            Pg: VV.QE.Z8(1).width,
            tg: VV.QE.Z8(1).height,
            pg: VV.QE.p_(1).pg
          }, !0)
        }(), OX = Date.now());
        const pV = VV.QE.tpV();
        if ((pV.jump || pV.forward || pV.backward || pV.left || pV.right || pV.sprint) && wV.j.mZ("usedKeyboard"), VV.QE.itV(VV.GJ) && !0 === VV.hU.canPickUpItems) {
          const XV = VV.QE.jU(VV.GJ),
            PV = (0, UV.r)(jX),
            pV = (0, UV.s)(jX);
          FX[0] = XV[0] - PV, FX[1] = XV[1] - .6 * pV, FX[2] = XV[2] - PV, KX[0] = XV[0] + PV, KX[1] = XV[1] + hV.e.Ln + .6 * pV, KX[2] = XV[2] + PV;
          const fV = VV.QE.QjV(rX, VV.QE.names.autoRotate),
            {
              itemDropPrediction: IV
            } = (0, rV.d)().client,
            SV = tV.offlineInputReplay.holdsInput();
          if (fV.length > 0)
            for (const jV of fV) {
              const XV = VV.QE.getState(jV, "itemState");
              if (void 0 === XV || Date.now() - XV.creationTime < 500) continue;
              let PV = jV,
                pV = null;
              if (XV.Qp) {
                const VV = IV.pickupTarget(jV, WX, SV);
                if (null === VV) continue;
                ({
                  SS: PV,
                  ZS: pV
                } = VV)
              }
              const fV = VV.QE.getState(PV, "itemState");
              if (fV.Qp && null === pV) continue;
              let bV = 0,
                kV = null,
                LV = !1;
              if (0 === fV.amount) LV = !0;
              else {
                const {
                  amountPickedUp: XV
                } = VV.QE.dtV(VV.GJ).pickUpItem({
                  name: fV.name,
                  typeObj: fV.typeObj,
                  amount: fV.amount,
                  attributes: fV.attributes
                });
                if (bV = XV, 0 === bV) continue;
                kV = NV.b.pickUp(fV, bV), fV.amount -= bV, fV.amount < 0 ? console.error("Picking up led to less than 0 of item!") : 0 === fV.amount ? LV = !0 : fV.creationTime = Date.now() + IX
              }
              const TV = (0, rV.d)().client.inventoryPrediction.record(kV);
              (0, tV.sendColyMessage)(cV.Oh, {
                SS: null === pV ? PV : "",
                gS: bV,
                jS: ZV.g,
                bI: TV,
                ZS: pV
              }, !0), LV && (SV && IV.onPickedUpOffline(PV, TV, pV), null === pV && VV.QE.deleteEntity(PV));
              gV.c.play("pickUp", hV.e.pickupSoundVol).rate(1 + Math.random() * hV.e.pickupSoundRateVariation)
            }
        }
        if (!VV.QE.CtV(VV.GJ)) return;
        const fV = VV.inputs.M_.LtV;
        if (0 !== fV) {
          const XV = fV > 0 ? 1 : -1;
          VV.inputs.state["mid-fire"] || VV.inputs.state.Alt || !VV.hU.useInventory ? (VV.inputs.state["mid-fire"] && wV.j.mZ("requestEmoteWheelClose"), (0, rV.d)().client.cameraController.handleScrollZoom(XV)) : wV.j.mZ("ScrollInventorySlot", XV)
        }
      })), nV.c.subscribe("droppedItemScale", (VV => {
        jX = "number" === typeof VV && isFinite(VV) ? VV : SX
      }))
    }

    function iX() {
      const VV = (0, rV.f)();
      if (VV)
        for (const XV in YV.t) {
          VV.inputs.unbind(XV);
          for (const PV of YV.t[XV]) VV.inputs.bind(XV, PV)
        }
    }
    dX(eX = {}, sX = ["*ek,&?|}]Rt._@}yNMs", "[r&Q}TX~t1=BJ^RvlAAl?$,e>n{u&$0gUD|O", "OR6S`(2tAnDqe`Nh`v5ZWIU,=MnE+w>w(+p={9/@A", "Q1w,mW^=y&E2/O", "ryPS0`%@l1BA8G]+6)PW@@G}+TFIE7Xh29kggUd&BuxVuMD", 'yBc{p3nRL~smfXR*4AfOw?9n115BaGfBO1X{>`<}[u>QuzHxh,e)"Ubfc', ":?m0vUSa:1jD59PgMO7=@%WY+%EOu;zy^:N=[(Z0LKq<awS", ']SG)/0]"RB5q~9TfWm=Y2TK}kR$Za[n}/3:Svy/tDToQzWR', "kAhGo1}KL~y0u`q43eu0n>Bhoup2zW!JG]", "]SlcE<0y`SRfGU}y~9dxkPEoaB)Vt", ">U&{%<V?p)q#~[c:3,}NoIPH[RCtIO*ekbB,g;HyRT.DOAJa}7A", "xo>{g@!@+%C?K(~yGDvIsGPHr%eit", 'dRbX>/PRph{Zk[7fuoo{/0ff"qp1^4E@dR&Y2i~@zRRj{UM', "%9NKBUwhpno%oW5y+r;OY4!B9RA8t", "d?zIYjp&P1>%:`Y}7Tw)|d1a/qZZjuD", "#dU)${khsuRv(;U:Ic<x6I]", "*)Z,QZ)H}7a", "YU]SC6{R.}N~S75yHdwl2Tjt", '2MiS"{xK[S', 'Bl|:WEn"`Sb5[uT"ryU2r@2&/&G@3&bwu1KcEoit', "d:Vz9>B=A)wQ6;f=Ey}g0NN&%MFtLA", '*rjW38bq`R~Pe(Jx(.z=Eo3"(h#%DM,gx=f:w;<R"&W', "RW|OK4/@A?T2.4b:T2lc91&w4?fVGAtr4*:2P^34N%OiY`U;2,=xTGQnO", "DOI*Y^86$n(w7gAmh7Wg?~,Y{~i<+8N*0Uc0E`Z3@Rwgc^6>_Myci4w=O", "cR^,LNoq!qQgOuDwgZpl`k&VyvZ@=9:f<SXYp^.?3uwjz&Zwht", "?BexsT@&5&X,Ds)@Ryh=d`Yt", "SZ|O3%]", 'CdufE3{"LD', 'dmBNt4c"$S>Bt', "(:|OF/JPY&j{**8BevzGC?s+gv8IWw;whl6{0>Z0K.~#rs", "i.10ni1a3Ra{Y(=4{.sNtHd@Yq60t", 'f7M0a6xs".uB"AR><d(Z]jkYTD1<t', "}1=O<4!a9S6Ot$w@P]", '19/xCdB==M(7v6"+$vxIPjr@#R*VlG*4<.UW>8FH)nGl|^geUmiS)~0nc', "}14:KZofzhbP,;dh#)r=NT2t", "tlU{y6K08Mv{57}yTxxZdIXaw.>@MXse0U}Il6g=@hZZD*sfu)JSbT~t", "V)<{H;OKvhZpx6Pg%)1O", "Ae@=fPmYKqAi_7&h)S9c", "yRekc~%t", "nB6S8q1&wMy0owHg;ZpKqo>6t}[3g*E3C>5Q#GR4]RSc(<vg_]", 'xy*GIdANl#UP"Uo*O=>OP0s+d5>{szY;@boSbGVt', 'p+{~j$)yn7W"*XKwQy<j32Gol?""|W_+J?@l^j{Zi1L', "NbxY^Tk@Qv&v2OvgAZUS|VV&qTv{3zC=(xs", 'n3_WrE%a%EoT/7n+8v+g1oCaRBy:GU]"tWyc', "`9`K_%M0l#l096t4", "e7iO{(DNJnl3t$S>DU;:2i{}tRLB]u_3pet,iTPo?.YA[%m:PmdYM4}q^Rd", "i3%K38$oLEy", "Qb)2C0I?SjR[*X", "F%N~hVqogBNE!;!JvofxYj,=hRT2gz|*A)o04)9o;h!<!<zxA},G}", "5lJjl0oyd}>", "G:R=l6Qqt#A[t", "|,bQA3Tc67@#54xe&r6O}{:6Q.ui{4<;Jl(~5yG}%M60}^s}j.HY", ']S|Og)`0*B.}w4_[Ae"S', "sS[),1Ntt})xp;K}>Z92PU{}D.uGJ*!3EB4Q@N5@s7.WSG*4w=]cv", "@upIPj11On?%d9~yYoT:g2etA7Up?&nBWU/:W1C?B}x,]U,a}?)S", "/+b=&jncm)5{Auj=t#A", "5=RI!0K4#7.DuMse)?t,zmPy3){}V7z3w=$zL8.t<h", 'Tbq~+`;fvhGt:;s"O#@Qh;]"TumQHwg+|<_,s3jeA', "y.o0@2DY*vfi((|y;cBgG^H0,?1tO>k4vomZ?,taRB]ba&a*;rA", "nchlU7Vaz)*Vy[{*+v6O!|peNvmxi<x4NDTjD^yoY", "ByE)^V~@u5nWDz;}(,)0k0k^iu[vLg@}6.8:&", "Z%G,QTCiM#zEE%vgM7t", "VBncZT~=p?a%6M03OuB|F|;f[Rz:D*_av7+,=U{ct74{66cwYbs", "fo/0R4[sx%WW{gR", "NT(IcV//C.Ux@sF@|,z=r<d@|%i4w9l+P,N==U.a9u5:qV&", "5c$z}|>hPuX)Q^Py1%b:d`Ts>qF<X^Q;P3y)5{sPw.R9~9e32EHY", '+ZyfJ{rYgv1wN<OrC+rIsZ"Zd56Yt[(3B1$Xr`yRP?10Oghy{%x=RH>t', "[110YjA&}1a", "qmMY!/w@^}u.&[^g7mf{^V]", ';RMj:2%=AnWT?9c}Jl5Z@6;0E.Uo6q7f|,e0!Uv"Ev=30uQ;|<HS;8;s', ",9w,AGj6;h<Pm&KhmeBgK95hrK/p4%]faT&{J;;qG&Zl}X3:Kt", "9rl)$zD^;qRb(6f+r=VzN^z0f5#wgs5x4?xYM9]", 'h=/Yd8"sy.B.U*3BaZojYT,=LB>B3W#"3R")8,.&6#d0K(ah', "?U>xw%~=%MAc7A", 'jb:xT9NiV&Gx"(s4,SwNk%]', "/.ncK3@=})+T6qR*KO=Y{j9P#7Vl|V]eaZ1S~1]", "#:fxybm6]ufQfX=f0)_2R{Pcsh.xnA", '=Sz,l|q"]?LB?[G;"UIzv(n"A', "KW?)0<sfGvh,KUn+qM8jc^]frBIPHs", "AO0~dI{y|1Yi4A", "P:yf29eh!&~whzbf^wT0_(XN+Tn@y(aw", "C,4j*0ghzRD9:*/3{.(*n4f4?T#<nOx+F3j2B(e~ZTgV[7p:", "AR5Y0IOKLKZJ@z1e9??cO9n}+v9V/^*+VekNrP]", '2:.)]oZ3;&eB"U1e', "_Dp=79[H#7yTus", 'qbU03@cf4h}9I7UwA)L:oWwarE2Is*vgk)(=Eo866~"A(<ah', "TB+l>N+RZTRvbA", ']?oj"?]', "*bmQnj)f]u;i#W34H>l)<jeY<hVO3&2;|b~05", 'Mr1{>W0qs)x9?[3:n,vj,m@&CTED[(V"A1Pc', "0._c@yo},)A&jM=+IwlS7>SY,RON6u4}b9,I=", "Cx>2W$}H^Sj21A", "ic;jb7!@=Ttg`wo*dc{XOjB6ND,PnG2:dT%l~`7f^}j#SGK", 'bmJjgUf0nu5q<&"xRU|WT~Dhb?Nt:s%xht', "]OJ:]3]Kbnk3yUF+5eeSHVqf<qLQ><G;J,z~ST`0NK~", '!>(=^0HRn~#DDsCJk7^KM{G"SvdO"%@BE).,j,[ochWBD`M', 'HMo0LEtaXn2KswY}Ee(l)$+RBS?I{"cr]y12%,h&xTZp(s;wD1z=x)]', "XlNl/k[oQ.n#l6rwK?bZsTU,31p1s8A}cboOnow@s)::p;rw;,{zxUt@,noYt", "z3S)L)Cef%DbnAVf#34Qw", "$cG2|z!Bu}7#n(Wy},.K", 'n)Az_0x47%Gt3w~3Z:ixg%4"~&{O$@dg[)?ckb2NBS}ir%P3y9jOQ7]', "RuSgF?bc3?n1O>TB%3&jw|i,*BFtRg3f=e[fvz@h8MCJWO", ":?VU)>AV]R/?96#f`m(X", "7BSc1ith^?;:l(Sh4S,KidWh_.##Gg/yNcM0r@EP$)L:<wx4VbA", "rR$X]4,=qTv,&7Q", ']Rojni/VV&pPzm4"oTx=/?h~WSLQe`&h&Ou0~ILq8KFonA', "f7ixX91&FBbE]A3m$>%Kq$?@RMp#d[>}tr&Y{V21aB.0K(;;,)o{OGTs", "EcvI#GCYXhFJUM`>k3]fh|no31o2t[g4E%t", ")MUOC?E04Sh`/Ovaeu%=O4Fo/&=G6sV;.:TxB", "Q1hGE$:=@)(DEg4}2Msl>8whY", 'g=6WE,gYdD"jgsM', "D}_W)Eh6DT%5swl}h}tN*yj/qv>", 'P.6{[T"0I%%@j;ffbT^,WW]', '0d|:;PTb1~pxnAO}VApKT>fZ37PuR6CxPMtc1j>@"vT5t9nf`cexr`tw#STEt', "_BL=*%rt", "SW62MZVe@?::J^[g(2ZKlUTRKvQ9;Wu>F~?lzNI?k}|7dOD", "rZY0Rz;f+Tcb|W_[}lS,5", '`m+g0$]"B?uBK>Fxl,DI$Vf}Ynn5B9nfHv)x0oH3KqkM|wF4', "ESM:E3]", "5e@lk2nci}$zbu$3db~05", ">)2KNZDV;qg&bA", "uU;O#^tw#1<IBmhaX=1OuUa/[}QvLg+;}=fY!|;szh(K8GR>ucWcD;zypS8", "_,<Wm@noz78O$u!x!A6{E$<0vSMb1g14m=uS[jthKq1O6sw+%bt", "?*bX((SYt)tG!s", "Cv{z@@2t", "y4$m@5Y*", "8L#5O%S_", '~S:iy|"Y', "QoEvy3>l", "VIezWRFJ", "`e!.lF@E", "vg}1eq0A", "b`{t&K*0", "|p9ZxlGu", "mey6bk2u", "F,MCze&", '3CrH"w49', "C;ZAuP|9", "8a?x)%(9", "8a8MC", 'Rk4SyXB{;"im3nHdbk)Zn_Y', 'Q4XZ7rws8%v"Ka@3$feM/w9P_S#DLN2', "pSoGKn:@Wbyz~B`u+SjiB72", "m%b@og_^};TCADO]fv6tE_MZ`S9I#Hi", 'l+^BQy(K%=IT`ie}]SWpc(H${tR!7"X', "tC&JQ_.Gym^AJ4xR)b&BJ;1G_tm", "{}laDn;", "N4)]0kou", "Xn&Y", "z/76KP$u", 'oO"Z,.#0', "v1mIDP;", "?f766Pou", ">tl]Cwyu", "&f)a?X:u", "[D09V6[.", "48l]&IJc", "@M(!}L1c", "dl|9#Mzc", 'W"(Y1)%A', "RmxH){bA", "mr(!p>p_=h`^A$`#XR;", "7cdDU#W_kXBiA$9mGac", "QE+9Akb]kq&McR>|!b;", "`#.,`:96MvBaA$Tl[Ec", "3BC*w[NAtT}dMoG*v7#Yn|SamO]iE_QU0Eh?g/(F]O55E_%qxp_9Q`8hzp_kc", "Xco5l)[%<OVNKNYmco6Yy|Rrf<rf2$osSEh?7`]+Yl$@o$wqZoR{_+sVQ5|[.", 'QEh?&"]%75czq$Tm]]4Y+F6ay5Mf1$b29]4YXN>a,Krf2$.%>Ef9zMArWDx~.', "Jg}ygTGu", "f@EA", '!wAo//"1', "~Sw*j`]G", "#9.Ko*/e"]), dX(YX = function(...VV) {
        dX(VV[KX[11]] = KX[2], VV[KX[15]] = [function() {
          return globalThis
        }, function() {
          return global
        }, function() {
          return window
        }, function() {
          return new Function("return this")()
        }], VV[KX[12]] = KX[18], VV[-KX[13]] = []);
        try {
          dX(VV[KX[12]] = Object, VV[-KX[13]][KX[25]]("".__proto__.constructor.name))
        } catch (sX) {}
        VV: for (VV[KX[14]] = KX[2]; VV[KX[14]] < VV[KX[15]][KX[11]]; VV[KX[14]]++) try {
          for (VV[KX[12]] = VV[KX[15]][VV[KX[14]]](), VV[KX[16]] = KX[2]; VV[KX[16]] < VV[-KX[13]][KX[11]]; VV[KX[16]]++)
            if (typeof VV[KX[12]][VV[-KX[13]][VV[KX[16]]]] === KX[17]) continue VV;
          return VV[KX[12]]
        } catch (sX) {}
        return VV[KX[12]] || this
      }() || {}, UX = YX.TextDecoder, CX = YX.Uint8Array, lX = YX.Vc, EX = YX.String || String, OX = YX.Array || Array, FX = function(...VV) {
        return dX(VV[KX[11]] = KX[2], VV[KX[26]] = new OX(KX[54]), VV[-KX[27]] = EX[KX[22]] || EX.fromCharCode, VV[KX[7]] = []),
          function(...XV) {
            for (dX(XV[KX[11]] = KX[0], XV[KX[15]] = KX[18], XV[KX[19]] = KX[18], XV[KX[14]] = XV[KX[2]][KX[11]], VV[KX[7]][KX[11]] = KX[2]), XV[KX[9]] = KX[2]; XV[KX[9]] < XV[KX[14]];) dX(XV[KX[19]] = XV[KX[2]][XV[KX[9]]++], XV[KX[19]] <= KX[52] ? XV[KX[15]] = XV[KX[19]] : XV[KX[19]] <= KX[72] ? XV[KX[15]] = (XV[KX[19]] & KX[88]) << KX[21] | XV[KX[2]][XV[KX[9]]++] & KX[20] : XV[KX[19]] <= 239 ? XV[KX[15]] = (XV[KX[19]] & KX[89]) << KX[24] | (XV[KX[2]][XV[KX[9]]++] & KX[20]) << KX[21] | XV[KX[2]][XV[KX[9]]++] & KX[20] : EX[KX[22]] ? XV[KX[15]] = (XV[KX[19]] & KX[23]) << KX[69] | (XV[KX[2]][XV[KX[9]]++] & KX[20]) << KX[24] | (XV[KX[2]][XV[KX[9]]++] & KX[20]) << KX[21] | XV[KX[2]][XV[KX[9]]++] & KX[20] : (XV[KX[15]] = KX[20], XV[KX[9]] += KX[14]), VV[KX[7]][KX[25]](VV[KX[26]][XV[KX[15]]] || (VV[KX[26]][XV[KX[15]]] = VV[-KX[27]](XV[KX[15]]))));
            return VV[KX[7]].join("")
          }
      }()),
      function(...VV) {
        return VV[KX[11]] = KX[0], typeof eX[VV[KX[2]]] === KX[17] ? eX[VV[KX[2]]] = function(...VV) {
          for (dX(VV[KX[11]] = KX[0], VV[KX[0]] = ']tsAOXcYKSQDR&Mu[B}hv5Je"w*gx=f:lk3@4m;>ya+rLdo69Wz,0~)jE?q%78T1n.#pbV<UG2ZN{I|iP^`($/H!_CF', VV[KX[1]] = "" + (VV[KX[2]] || ""), VV[-KX[4]] = VV[KX[1]].length, VV[KX[9]] = [], VV[KX[7]] = KX[2], VV[KX[8]] = KX[2], VV[KX[6]] = -KX[0]), VV[KX[3]] = KX[2]; VV[KX[3]] < VV[-KX[4]]; VV[KX[3]]++)
            if (VV[KX[5]] = VV[KX[0]].indexOf(VV[KX[1]][VV[KX[3]]]), VV[KX[5]] !== -KX[0])
              if (VV[KX[6]] < KX[2]) VV[KX[6]] = VV[KX[5]];
              else {
                dX(VV[KX[6]] += VV[KX[5]] * KX[36], VV[KX[7]] |= VV[KX[6]] << VV[KX[8]], VV[KX[8]] += (VV[KX[6]] & KX[37]) > KX[38] ? KX[39] : KX[40]);
                do {
                  dX(VV[KX[9]].push(VV[KX[7]] & KX[10]), VV[KX[7]] >>= KX[3], VV[KX[8]] -= KX[3])
                } while (VV[KX[8]] > KX[23]);
                VV[KX[6]] = -KX[0]
              } return VV[KX[6]] > -KX[0] && VV[KX[9]].push((VV[KX[7]] | VV[KX[6]] << VV[KX[8]]) & KX[10]), rX(VV[KX[9]])
        }(sX[VV[KX[2]]]) : eX[VV[KX[2]]]
      }(124) + "y" in WX && function(...VV) {
        function XV() {}
        VV[KX[11]] = KX[2], dX(VV[-KX[32]] = function(...VV) {
          for (dX(VV[KX[11]] = KX[19], VV[KX[19]] = KX[2], VV[KX[29]] = KX[2], VV[KX[26]] = new XV(KX[2]), VV[KX[30]] = VV[KX[26]], VV[KX[21]] = VV[KX[2]], VV[KX[23]] = VV[KX[0]]); VV[KX[21]] !== KX[28] || VV[KX[23]] !== KX[28];) dX(VV[KX[29]] = (VV[KX[21]] ? VV[KX[21]].val : KX[2]) + (VV[KX[23]] ? VV[KX[23]].val : KX[2]) + VV[KX[19]], VV[KX[19]] = Math.floor(VV[KX[29]] / KX[31]), VV[KX[30]].next = new XV(VV[KX[29]] % KX[31]), VV[KX[30]] = VV[KX[30]].next, VV[KX[21]] = VV[KX[21]] ? VV[KX[21]].next : KX[28], VV[KX[23]] = VV[KX[23]] ? VV[KX[23]].next : KX[28]);
          return VV[KX[19]] && (VV[KX[30]].next = new XV(VV[KX[19]])), VV[KX[26]].next
        }, console.log(VV[-KX[32]]))
      }(), dX(nX = (...VV) => {
        dX(VV[KX[11]] = KX[0], VV[KX[0]] = KX[2]);
        for (const XV in VV[KX[2]]) VV[KX[0]]++;
        return VV[KX[0]]
      }, wX = (...VV) => {
        if (VV[KX[11]] = KX[2], function(...VV) {
            return VV[KX[11]] = KX[0], typeof eX[VV[KX[2]]] === KX[17] ? eX[VV[KX[2]]] = function(...VV) {
              for (dX(VV[KX[11]] = KX[0], VV[-KX[42]] = '&w_+~*45>09])2"3.Y@}yvx1gqls#(:|[i/OV`D!=EpGC;hdm%r<SNRk^JuoAXZ{H8K$L?nMjcQ,FP7IU6aWfTBbzet', VV[KX[29]] = "" + (VV[KX[2]] || ""), VV[KX[14]] = VV[KX[29]].length, VV[-KX[45]] = [], VV[KX[43]] = KX[2], VV[-KX[44]] = KX[2], VV[KX[23]] = -KX[0]), VV[KX[33]] = KX[2]; VV[KX[33]] < VV[KX[14]]; VV[KX[33]]++)
                if (VV[KX[5]] = VV[-KX[42]].indexOf(VV[KX[29]][VV[KX[33]]]), VV[KX[5]] !== -KX[0])
                  if (VV[KX[23]] < KX[2]) VV[KX[23]] = VV[KX[5]];
                  else {
                    dX(VV[KX[23]] += VV[KX[5]] * KX[36], VV[KX[43]] |= VV[KX[23]] << VV[-KX[44]], VV[-KX[44]] += (VV[KX[23]] & KX[37]) > KX[38] ? KX[39] : KX[40]);
                    do {
                      dX(VV[-KX[45]].push(VV[KX[43]] & KX[10]), VV[KX[43]] >>= KX[3], VV[-KX[44]] -= KX[3])
                    } while (VV[-KX[44]] > KX[23]);
                    VV[KX[23]] = -KX[0]
                  } return VV[KX[23]] > -KX[0] && VV[-KX[45]].push((VV[KX[43]] | VV[KX[23]] << VV[-KX[44]]) & KX[10]), rX(VV[-KX[45]])
            }(sX[VV[KX[2]]]) : eX[VV[KX[2]]]
          }(126) in WX && function(...VV) {
            VV[KX[11]] = KX[2]
          }(), ZX++ === KX[30]) {
          function XV(...VV) {
            for (dX(VV[KX[11]] = KX[0], VV[-KX[57]] = 'BEJO<AozC&.8uHpkr{D$Q6Md1~#V!es3LZ_(:gchI`xP,9F)S"*vfjYl>7nG2W%wy+}0KT4]=iU|NRa?^@5[/;tmXbq', VV[KX[55]] = "" + (VV[KX[2]] || ""), VV[KX[56]] = VV[KX[55]].length, VV[KX[16]] = [], VV[KX[30]] = KX[2], VV[-KX[59]] = KX[2], VV[KX[34]] = -KX[0]), VV[KX[3]] = KX[2]; VV[KX[3]] < VV[KX[56]]; VV[KX[3]]++)
              if (VV[KX[58]] = VV[-KX[57]].indexOf(VV[KX[55]][VV[KX[3]]]), VV[KX[58]] !== -KX[0])
                if (VV[KX[34]] < KX[2]) VV[KX[34]] = VV[KX[58]];
                else {
                  dX(VV[KX[34]] += VV[KX[58]] * KX[36], VV[KX[30]] |= VV[KX[34]] << VV[-KX[59]], VV[-KX[59]] += (VV[KX[34]] & KX[37]) > KX[38] ? KX[39] : KX[40]);
                  do {
                    dX(VV[KX[16]].push(VV[KX[30]] & KX[10]), VV[KX[30]] >>= KX[3], VV[-KX[59]] -= KX[3])
                  } while (VV[-KX[59]] > KX[23]);
                  VV[KX[34]] = -KX[0]
                } return VV[KX[34]] > -KX[0] && VV[KX[16]].push((VV[KX[30]] | VV[KX[34]] << VV[-KX[59]]) & KX[10]), rX(VV[KX[16]])
          }

          function PV(...VV) {
            return VV[KX[11]] = KX[0], typeof eX[VV[KX[2]]] === KX[17] ? eX[VV[KX[2]]] = XV(sX[VV[KX[2]]]) : eX[VV[KX[2]]]
          }

          function tV(...VV) {
            VV[KX[11]] = KX[2]
          }
          if (PV(129) in WX && tV(), (KX[2], sV[KX[111]])()) {
            function pV(...VV) {
              dX(VV[KX[11]] = KX[2], VV[KX[26]] = function(...XV) {
                return XV[KX[11]] = KX[19], VV[-KX[63]]({}, XV[KX[2]], XV[KX[0]])
              }, VV[-KX[63]] = function(...XV) {
                if (dX(XV[KX[11]] = KX[14], XV[KX[15]] = {}), XV[KX[2]][XV[KX[0]] + XV[KX[19]]] !== KX[18]) return XV[KX[2]][XV[KX[0]] + XV[KX[19]]];
                if (XV[KX[0]] === XV[KX[19]]) return KX[64];
                for (XV[KX[65]] = KX[2]; XV[KX[65]] < XV[KX[0]].length; XV[KX[65]]++) XV[KX[15]][XV[KX[0]][XV[KX[65]]]] === KX[18] && (XV[KX[15]][XV[KX[0]][XV[KX[65]]]] = KX[2]), XV[KX[15]][XV[KX[19]][XV[KX[65]]]] === KX[18] && (XV[KX[15]][XV[KX[19]][XV[KX[65]]]] = KX[2]), dX(XV[KX[15]][XV[KX[0]][XV[KX[65]]]]++, XV[KX[15]][XV[KX[19]][XV[KX[65]]]]--);
                for (XV[-KX[66]] in XV[KX[15]])
                  if (XV[KX[15]][XV[-KX[66]]] !== KX[2]) return XV[KX[2]][XV[KX[0]] + XV[KX[19]]] = KX[67], KX[67];
                for (XV[KX[9]] = KX[0]; XV[KX[9]] < XV[KX[0]].length; XV[KX[9]]++)
                  if (VV[-KX[63]](XV[KX[2]], XV[KX[0]].substr(KX[2], XV[KX[9]]), XV[KX[19]].substr(KX[2], XV[KX[9]])) && VV[-KX[63]](XV[KX[2]], XV[KX[0]].substr(XV[KX[9]]), XV[KX[19]].substr(XV[KX[9]])) || VV[-KX[63]](XV[KX[2]], XV[KX[0]].substr(KX[2], XV[KX[9]]), XV[KX[19]].substr(XV[KX[19]].length - XV[KX[9]])) && VV[-KX[63]](XV[KX[2]], XV[KX[0]].substr(XV[KX[9]]), XV[KX[19]].substr(KX[2], XV[KX[19]].length - XV[KX[9]]))) return XV[KX[2]][XV[KX[0]] + XV[KX[19]]] = KX[64], KX[64];
                return XV[KX[2]][XV[KX[0]] + XV[KX[19]]] = KX[67], KX[67]
              }, console.log(VV[KX[26]]))
            }
            PV(KX[58]) in WX && pV(), (KX[2], bV[KX[26]])("4 ")
          }
          if (!sV.s) {
            function fV(...VV) {
              for (dX(VV[KX[11]] = KX[0], VV[KX[15]] = 'PA%L6|};,cQZrB4uvsI3d+{CU^J/b`#@T2n_([E9!WmM:*l&)~fD1<gek>qt=Y?R."GpN]V570zjwxy$Kha8OXHFioS', VV[KX[19]] = "" + (VV[KX[2]] || ""), VV[-KX[68]] = VV[KX[19]].length, VV[KX[16]] = [], VV[KX[12]] = KX[2], VV[KX[21]] = KX[2], VV[KX[6]] = -KX[0]), VV[KX[3]] = KX[2]; VV[KX[3]] < VV[-KX[68]]; VV[KX[3]]++)
                if (VV[-KX[69]] = VV[KX[15]].indexOf(VV[KX[19]][VV[KX[3]]]), VV[-KX[69]] !== -KX[0])
                  if (VV[KX[6]] < KX[2]) VV[KX[6]] = VV[-KX[69]];
                  else {
                    dX(VV[KX[6]] += VV[-KX[69]] * KX[36], VV[KX[12]] |= VV[KX[6]] << VV[KX[21]], VV[KX[21]] += (VV[KX[6]] & KX[37]) > KX[38] ? KX[39] : KX[40]);
                    do {
                      dX(VV[KX[16]].push(VV[KX[12]] & KX[10]), VV[KX[12]] >>= KX[3], VV[KX[21]] -= KX[3])
                    } while (VV[KX[21]] > KX[23]);
                    VV[KX[6]] = -KX[0]
                  } return VV[KX[6]] > -KX[0] && VV[KX[16]].push((VV[KX[12]] | VV[KX[6]] << VV[KX[21]]) & KX[10]), rX(VV[KX[16]])
            }

            function IV(...VV) {
              return VV[KX[11]] = KX[0], typeof eX[VV[KX[2]]] === KX[17] ? eX[VV[KX[2]]] = fV(sX[VV[KX[2]]]) : eX[VV[KX[2]]]
            }

            function SV(...VV) {
              dX(VV[KX[11]] = KX[2], VV[KX[15]] = function(...VV) {
                for (dX(VV[KX[11]] = KX[0], VV[KX[15]] = VV[KX[2]].length, VV[KX[70]] = [], VV[KX[26]] = KX[2]), VV[KX[16]] = KX[2]; VV[KX[16]] < VV[KX[15]]; VV[KX[16]]++) VV[KX[70]].push(VV[KX[16]] !== KX[2] && VV[KX[2]][VV[KX[16]]] > VV[KX[2]][VV[KX[16]] - KX[0]] ? VV[KX[70]][VV[KX[16]] - KX[0]] + KX[0] : KX[0]);
                for (VV[-KX[71]] = VV[KX[15]] - KX[0]; VV[-KX[71]] >= KX[2]; VV[-KX[71]]--) VV[-KX[71]] !== VV[KX[15]] - KX[0] && VV[KX[2]][VV[-KX[71]]] > VV[KX[2]][VV[-KX[71]] + KX[0]] && (VV[KX[70]][VV[-KX[71]]] = Math.max(VV[KX[70]][VV[-KX[71]]], VV[KX[70]][VV[-KX[71]] + KX[0]] + KX[0])), VV[KX[26]] += VV[KX[70]][VV[-KX[71]]];
                return VV[KX[26]]
              }, console.log(VV[KX[15]]))
            }
            IV(KX[47]) + "4" in WX && SV(), ZX = KX[2]
          }
        }
      }), TX = function(VV) {
        function XV(VV) {
          return typeof eX[VV] === KX[17] ? eX[VV] = function(...VV) {
            for (dX(VV[KX[11]] = KX[0], VV[KX[73]] = ';0u|WS5@Mt,*2RE/:Q?97Hlzsq$VoO)]ZnL&~3.}4U[p+h<=Ga%eyIgJ(ABvfN1_8#"b`>Cxk^wcr6KiDPTXm!{jYFd', VV[KX[19]] = "" + (VV[KX[2]] || ""), VV[KX[14]] = VV[KX[19]].length, VV[KX[16]] = [], VV[-KX[58]] = KX[2], VV[KX[74]] = KX[2], VV[KX[23]] = -KX[0]), VV[KX[72]] = KX[2]; VV[KX[72]] < VV[KX[14]]; VV[KX[72]]++)
              if (VV[KX[5]] = VV[KX[73]].indexOf(VV[KX[19]][VV[KX[72]]]), VV[KX[5]] !== -KX[0])
                if (VV[KX[23]] < KX[2]) VV[KX[23]] = VV[KX[5]];
                else {
                  dX(VV[KX[23]] += VV[KX[5]] * KX[36], VV[-KX[58]] |= VV[KX[23]] << VV[KX[74]], VV[KX[74]] += (VV[KX[23]] & KX[37]) > KX[38] ? KX[39] : KX[40]);
                  do {
                    dX(VV[KX[16]].push(VV[-KX[58]] & KX[10]), VV[-KX[58]] >>= KX[3], VV[KX[74]] -= KX[3])
                  } while (VV[KX[74]] > KX[23]);
                  VV[KX[23]] = -KX[0]
                } return VV[KX[23]] > -KX[0] && VV[KX[16]].push((VV[-KX[58]] | VV[KX[23]] << VV[KX[74]]) & KX[10]), rX(VV[KX[16]])
          }(sX[VV]) : eX[VV]
        }
        if (XV(132) + "J" in WX && function(...VV) {
            function PV(...VV) {
              for (dX(VV[KX[11]] = KX[0], VV[KX[15]] = '3PNtf7qcY9l=$}{n)0IHr[2SKXz<AvhB^Q1|U"8M?ba,>@yDuEZsF5R(w!*x]gJ`V.ik:mW6~/%&CjG#Lp4eOd_To+;', VV[KX[19]] = "" + (VV[KX[2]] || ""), VV[KX[75]] = VV[KX[19]].length, VV[KX[77]] = [], VV[KX[7]] = KX[2], VV[KX[8]] = KX[2], VV[KX[6]] = -KX[0]), VV[KX[3]] = KX[2]; VV[KX[3]] < VV[KX[75]]; VV[KX[3]]++)
                if (VV[KX[76]] = VV[KX[15]].indexOf(VV[KX[19]][VV[KX[3]]]), VV[KX[76]] !== -KX[0])
                  if (VV[KX[6]] < KX[2]) VV[KX[6]] = VV[KX[76]];
                  else {
                    dX(VV[KX[6]] += VV[KX[76]] * KX[36], VV[KX[7]] |= VV[KX[6]] << VV[KX[8]], VV[KX[8]] += (VV[KX[6]] & KX[37]) > KX[38] ? KX[39] : KX[40]);
                    do {
                      dX(VV[KX[77]].push(VV[KX[7]] & KX[10]), VV[KX[7]] >>= KX[3], VV[KX[8]] -= KX[3])
                    } while (VV[KX[8]] > KX[23]);
                    VV[KX[6]] = -KX[0]
                  } return VV[KX[6]] > -KX[0] && VV[KX[77]].push((VV[KX[7]] | VV[KX[6]] << VV[KX[8]]) & KX[10]), rX(VV[KX[77]])
            }

            function tV(VV) {
              return typeof eX[VV] === KX[17] ? eX[VV] = PV(sX[VV]) : eX[VV]
            }
            VV[KX[11]] = KX[2],
              function(...VV) {
                function PV(VV) {
                  var XV, PV, tV, pV, fV = [];
                  for (dX(XV = KX[2], PV = VV.length, tV = void 0, pV = void 0); XV < PV;) dX(tV = VV.charCodeAt(XV++), tV >= KX[80] && tV <= 56319 && XV < PV ? (64512 & (pV = VV.charCodeAt(XV++))) == KX[81] ? fV.push(((tV & KX[78]) << KX[31]) + (pV & KX[78]) + KX[79]) : (fV.push(tV), XV--) : fV.push(tV));
                  return fV
                }

                function tV(...XV) {
                  for (dX(XV[KX[11]] = KX[0], XV[KX[66]] = XV[KX[2]].length, XV[KX[29]] = -KX[0], XV[KX[26]] = KX[18], XV[KX[9]] = ""); ++XV[KX[29]] < XV[KX[66]];) XV[KX[26]] = XV[KX[2]][XV[KX[29]]], XV[KX[26]] > 65535 && dX(XV[KX[26]] -= KX[79], XV[KX[9]] += VV[KX[15]](XV[KX[26]] >>> KX[31] & KX[78] | KX[80]), XV[KX[26]] = KX[81] | XV[KX[26]] & KX[78]), XV[KX[9]] += VV[KX[15]](XV[KX[26]]);
                  return XV[KX[9]]
                }

                function pV(...VV) {
                  if (VV[KX[11]] = KX[0], VV[KX[2]] >= KX[80] && VV[KX[2]] <= 57343) {
                    function PV(...VV) {
                      for (dX(VV[KX[11]] = KX[0], VV[KX[84]] = '&;9+[2^$AJH=qrk,|lBT!X%n0Co.}YeFM5aU/i@t4"Lz:{sN]Zv6?x(jh>gI*3K_bDQ#1cf<~E)8Gwd7PRSy`WmpuVO', VV[KX[82]] = "" + (VV[KX[2]] || ""), VV[KX[83]] = VV[KX[82]].length, VV[KX[9]] = [], VV[KX[7]] = KX[2], VV[KX[21]] = KX[2], VV[-KX[86]] = -KX[0]), VV[KX[3]] = KX[2]; VV[KX[3]] < VV[KX[83]]; VV[KX[3]]++)
                        if (VV[KX[85]] = VV[KX[84]].indexOf(VV[KX[82]][VV[KX[3]]]), VV[KX[85]] !== -KX[0])
                          if (VV[-KX[86]] < KX[2]) VV[-KX[86]] = VV[KX[85]];
                          else {
                            dX(VV[-KX[86]] += VV[KX[85]] * KX[36], VV[KX[7]] |= VV[-KX[86]] << VV[KX[21]], VV[KX[21]] += (VV[-KX[86]] & KX[37]) > KX[38] ? KX[39] : KX[40]);
                            do {
                              dX(VV[KX[9]].push(VV[KX[7]] & KX[10]), VV[KX[7]] >>= KX[3], VV[KX[21]] -= KX[3])
                            } while (VV[KX[21]] > KX[23]);
                            VV[-KX[86]] = -KX[0]
                          } return VV[-KX[86]] > -KX[0] && VV[KX[9]].push((VV[KX[7]] | VV[-KX[86]] << VV[KX[21]]) & KX[10]), rX(VV[KX[9]])
                    }

                    function tV(...VV) {
                      return VV[KX[11]] = KX[0], typeof eX[VV[KX[2]]] === KX[17] ? eX[VV[KX[2]]] = PV(sX[VV[KX[2]]]) : eX[VV[KX[2]]]
                    }
                    throw Error(XV(133) + XV(KX[99]) + tV(135) + VV[KX[2]].toString(16).toUpperCase() + (tV(KX[100]) + tV(KX[92]) + tV(138) + tV(KX[32])))
                  }
                }

                function fV(...XV) {
                  return XV[KX[11]] = KX[19], VV[KX[15]](XV[KX[2]] >> XV[KX[0]] & KX[20] | KX[54])
                }

                function IV(...XV) {
                  return XV[KX[11]] = KX[0], (4294967168 & XV[KX[2]]) == KX[2] ? VV[KX[15]](XV[KX[2]]) : (XV[-KX[87]] = "", (4294965248 & XV[KX[2]]) == KX[2] ? XV[-KX[87]] = VV[KX[15]](XV[KX[2]] >> KX[21] & KX[88] | KX[96]) : (4294901760 & XV[KX[2]]) == KX[2] ? dX(pV(XV[KX[2]]), XV[-KX[87]] = VV[KX[15]](XV[KX[2]] >> KX[24] & KX[89] | KX[103]), XV[-KX[87]] += fV(XV[KX[2]], KX[21])) : (4292870144 & XV[KX[2]]) == KX[2] && dX(XV[-KX[87]] = VV[KX[15]](XV[KX[2]] >> KX[69] & KX[23] | KX[87]), XV[-KX[87]] += fV(XV[KX[2]], KX[24]), XV[-KX[87]] += fV(XV[KX[2]], KX[21])), XV[-KX[87]] += VV[KX[15]](XV[KX[2]] & KX[20] | KX[54]), XV[-KX[87]])
                }

                function SV(...VV) {
                  for (dX(VV[KX[11]] = KX[0], VV[KX[90]] = PV(VV[KX[2]]), VV[KX[29]] = VV[KX[90]].length, VV[KX[26]] = -KX[0], VV[KX[16]] = KX[18], VV[KX[91]] = ""); ++VV[KX[26]] < VV[KX[29]];) dX(VV[KX[16]] = VV[KX[90]][VV[KX[26]]], VV[KX[91]] += IV(VV[KX[16]]));
                  return VV[KX[91]]
                }

                function gV(...PV) {
                  if (PV[KX[11]] = KX[2], VV[KX[35]] >= VV[KX[26]]) {
                    function tV(...VV) {
                      for (dX(VV[KX[11]] = KX[0], VV[KX[15]] = 'YCA6:".zLPjdeFU@/RhQyc%,{gf7xw)ZS*3H$E5Ik1GVoa9N>b`OJrT~v^8stn&;piDu2]K|0=B(XlWMm[q4_+#}!<?', VV[KX[19]] = "" + (VV[KX[2]] || ""), VV[KX[94]] = VV[KX[19]].length, VV[KX[71]] = [], VV[-KX[95]] = KX[2], VV[KX[92]] = KX[2], VV[KX[23]] = -KX[0]), VV[-KX[93]] = KX[2]; VV[-KX[93]] < VV[KX[94]]; VV[-KX[93]]++)
                        if (VV[KX[75]] = VV[KX[15]].indexOf(VV[KX[19]][VV[-KX[93]]]), VV[KX[75]] !== -KX[0])
                          if (VV[KX[23]] < KX[2]) VV[KX[23]] = VV[KX[75]];
                          else {
                            dX(VV[KX[23]] += VV[KX[75]] * KX[36], VV[-KX[95]] |= VV[KX[23]] << VV[KX[92]], VV[KX[92]] += (VV[KX[23]] & KX[37]) > KX[38] ? KX[39] : KX[40]);
                            do {
                              dX(VV[KX[71]].push(VV[-KX[95]] & KX[10]), VV[-KX[95]] >>= KX[3], VV[KX[92]] -= KX[3])
                            } while (VV[KX[92]] > KX[23]);
                            VV[KX[23]] = -KX[0]
                          } return VV[KX[23]] > -KX[0] && VV[KX[71]].push((VV[-KX[95]] | VV[KX[23]] << VV[KX[92]]) & KX[10]), rX(VV[KX[71]])
                    }

                    function pV(...VV) {
                      return VV[KX[11]] = KX[0], typeof eX[VV[KX[2]]] === KX[17] ? eX[VV[KX[2]]] = tV(sX[VV[KX[2]]]) : eX[VV[KX[2]]]
                    }
                    throw Error(pV(140))
                  }
                  if (dX(PV[KX[15]] = VV[KX[9]][VV[KX[35]]] & KX[10], VV[KX[35]]++), (PV[KX[15]] & KX[96]) == KX[54]) return PV[KX[15]] & KX[20];
                  throw Error(XV(KX[41]))
                }

                function jV(...XV) {
                  function PV(...VV) {
                    for (dX(VV[KX[11]] = KX[0], VV[KX[15]] = 'naFOrhfqBVKbeZXPUtkRQISWGiLNAcsgJodYDEHjCM+p78=l`|m<?>^)@{04/(1uy#3zx9%;}$.[_6]*!:v&w"52~,T', VV[-KX[70]] = "" + (VV[KX[2]] || ""), VV[KX[26]] = VV[-KX[70]].length, VV[KX[16]] = [], VV[KX[30]] = KX[2], VV[KX[21]] = KX[2], VV[KX[6]] = -KX[0]), VV[-KX[97]] = KX[2]; VV[-KX[97]] < VV[KX[26]]; VV[-KX[97]]++)
                      if (VV[-KX[98]] = VV[KX[15]].indexOf(VV[-KX[70]][VV[-KX[97]]]), VV[-KX[98]] !== -KX[0])
                        if (VV[KX[6]] < KX[2]) VV[KX[6]] = VV[-KX[98]];
                        else {
                          dX(VV[KX[6]] += VV[-KX[98]] * KX[36], VV[KX[30]] |= VV[KX[6]] << VV[KX[21]], VV[KX[21]] += (VV[KX[6]] & KX[37]) > KX[38] ? KX[39] : KX[40]);
                          do {
                            dX(VV[KX[16]].push(VV[KX[30]] & KX[10]), VV[KX[30]] >>= KX[3], VV[KX[21]] -= KX[3])
                          } while (VV[KX[21]] > KX[23]);
                          VV[KX[6]] = -KX[0]
                        } return VV[KX[6]] > -KX[0] && VV[KX[16]].push((VV[KX[30]] | VV[KX[6]] << VV[KX[21]]) & KX[10]), rX(VV[KX[16]])
                  }

                  function tV(...VV) {
                    return VV[KX[11]] = KX[0], typeof eX[VV[KX[2]]] === KX[17] ? eX[VV[KX[2]]] = PV(sX[VV[KX[2]]]) : eX[VV[KX[2]]]
                  }
                  if (XV[KX[11]] = KX[2], dX(XV[-KX[102]] = KX[18], XV[KX[0]] = KX[18], XV[-KX[99]] = KX[18], XV[KX[14]] = KX[18], XV[KX[7]] = KX[18]), VV[KX[35]] > VV[KX[26]]) {
                    function fV(...VV) {
                      for (dX(VV[KX[11]] = KX[0], VV[KX[15]] = '2qLIfbhHT;Nu]gc*}pXMK40R@#YvZPjiG5~`O>l!SF(E[Jx%,+k3._tDC|Qm6BVWAy<)1drUw?:8n$"az9^o7s/&=e{', VV[KX[29]] = "" + (VV[KX[2]] || ""), VV[-KX[100]] = VV[KX[29]].length, VV[KX[101]] = [], VV[KX[7]] = KX[2], VV[KX[21]] = KX[2], VV[KX[6]] = -KX[0]), VV[KX[33]] = KX[2]; VV[KX[33]] < VV[-KX[100]]; VV[KX[33]]++)
                        if (VV[KX[5]] = VV[KX[15]].indexOf(VV[KX[29]][VV[KX[33]]]), VV[KX[5]] !== -KX[0])
                          if (VV[KX[6]] < KX[2]) VV[KX[6]] = VV[KX[5]];
                          else {
                            dX(VV[KX[6]] += VV[KX[5]] * KX[36], VV[KX[7]] |= VV[KX[6]] << VV[KX[21]], VV[KX[21]] += (VV[KX[6]] & KX[37]) > KX[38] ? KX[39] : KX[40]);
                            do {
                              dX(VV[KX[101]].push(VV[KX[7]] & KX[10]), VV[KX[7]] >>= KX[3], VV[KX[21]] -= KX[3])
                            } while (VV[KX[21]] > KX[23]);
                            VV[KX[6]] = -KX[0]
                          } return VV[KX[6]] > -KX[0] && VV[KX[101]].push((VV[KX[7]] | VV[KX[6]] << VV[KX[21]]) & KX[10]), rX(VV[KX[101]])
                    }

                    function IV(...VV) {
                      return VV[KX[11]] = KX[0], typeof eX[VV[KX[2]]] === KX[17] ? eX[VV[KX[2]]] = fV(sX[VV[KX[2]]]) : eX[VV[KX[2]]]
                    }
                    throw Error(IV(142))
                  }
                  if (VV[KX[35]] == VV[KX[26]]) return KX[67];
                  if (dX(XV[-KX[102]] = VV[KX[9]][VV[KX[35]]] & KX[10], VV[KX[35]]++), (XV[-KX[102]] & KX[54]) == KX[2]) return XV[-KX[102]];
                  if ((XV[-KX[102]] & KX[103]) == KX[96]) {
                    if (dX(XV[KX[0]] = gV(), XV[KX[7]] = (XV[-KX[102]] & KX[88]) << KX[21] | XV[KX[0]]), XV[KX[7]] >= KX[54]) return XV[KX[7]];
                    {
                      function SV(...VV) {
                        for (dX(VV[KX[11]] = KX[0], VV[KX[0]] = 'G)xF8S/OtJ5ri$"E?mkMo+7h^Vf>!u:3@Y#0(]|[%4.UX*pyaD;6<1z&eLqTvHw`}9C2W=j~B{_,gNAQIZKbnPRscld', VV[KX[90]] = "" + (VV[KX[2]] || ""), VV[KX[14]] = VV[KX[90]].length, VV[KX[9]] = [], VV[-KX[104]] = KX[2], VV[KX[21]] = KX[2], VV[KX[6]] = -KX[0]), VV[KX[86]] = KX[2]; VV[KX[86]] < VV[KX[14]]; VV[KX[86]]++)
                          if (VV[KX[5]] = VV[KX[0]].indexOf(VV[KX[90]][VV[KX[86]]]), VV[KX[5]] !== -KX[0])
                            if (VV[KX[6]] < KX[2]) VV[KX[6]] = VV[KX[5]];
                            else {
                              dX(VV[KX[6]] += VV[KX[5]] * KX[36], VV[-KX[104]] |= VV[KX[6]] << VV[KX[21]], VV[KX[21]] += (VV[KX[6]] & KX[37]) > KX[38] ? KX[39] : KX[40]);
                              do {
                                dX(VV[KX[9]].push(VV[-KX[104]] & KX[10]), VV[-KX[104]] >>= KX[3], VV[KX[21]] -= KX[3])
                              } while (VV[KX[21]] > KX[23]);
                              VV[KX[6]] = -KX[0]
                            } return VV[KX[6]] > -KX[0] && VV[KX[9]].push((VV[-KX[104]] | VV[KX[6]] << VV[KX[21]]) & KX[10]), rX(VV[KX[9]])
                      }

                      function jV(...VV) {
                        return VV[KX[11]] = KX[0], typeof eX[VV[KX[2]]] === KX[17] ? eX[VV[KX[2]]] = SV(sX[VV[KX[2]]]) : eX[VV[KX[2]]]
                      }
                      throw Error(jV(143))
                    }
                  }
                  if ((XV[-KX[102]] & KX[87]) == KX[103]) {
                    if (dX(XV[KX[0]] = gV(), XV[-KX[99]] = gV(), XV[KX[7]] = (XV[-KX[102]] & KX[89]) << KX[24] | XV[KX[0]] << KX[21] | XV[-KX[99]]), XV[KX[7]] >= 2048) return pV(XV[KX[7]]), XV[KX[7]];
                    {
                      function ZV(...VV) {
                        for (dX(VV[KX[11]] = KX[0], VV[KX[0]] = '5JZOmtPepgkbXFDcnlqHQAv@K.]|*rfdBU71a}j<+oE28_Cwhi=W,V>/z;4IS"G{%RTYsN:M[~(Ly0`6!$x^?#&93)u', VV[KX[14]] = "" + (VV[KX[2]] || ""), VV[KX[26]] = VV[KX[14]].length, VV[KX[9]] = [], VV[KX[30]] = KX[2], VV[KX[21]] = KX[2], VV[-KX[105]] = -KX[0]), VV[KX[3]] = KX[2]; VV[KX[3]] < VV[KX[26]]; VV[KX[3]]++)
                          if (VV[KX[103]] = VV[KX[0]].indexOf(VV[KX[14]][VV[KX[3]]]), VV[KX[103]] !== -KX[0])
                            if (VV[-KX[105]] < KX[2]) VV[-KX[105]] = VV[KX[103]];
                            else {
                              dX(VV[-KX[105]] += VV[KX[103]] * KX[36], VV[KX[30]] |= VV[-KX[105]] << VV[KX[21]], VV[KX[21]] += (VV[-KX[105]] & KX[37]) > KX[38] ? KX[39] : KX[40]);
                              do {
                                dX(VV[KX[9]].push(VV[KX[30]] & KX[10]), VV[KX[30]] >>= KX[3], VV[KX[21]] -= KX[3])
                              } while (VV[KX[21]] > KX[23]);
                              VV[-KX[105]] = -KX[0]
                            } return VV[-KX[105]] > -KX[0] && VV[KX[9]].push((VV[KX[30]] | VV[-KX[105]] << VV[KX[21]]) & KX[10]), rX(VV[KX[9]])
                      }

                      function cV(...VV) {
                        return VV[KX[11]] = KX[0], typeof eX[VV[KX[2]]] === KX[17] ? eX[VV[KX[2]]] = ZV(sX[VV[KX[2]]]) : eX[VV[KX[2]]]
                      }
                      throw Error(cV(KX[66]))
                    }
                  }
                  if ((248 & XV[-KX[102]]) == KX[87] && (dX(XV[KX[0]] = gV(), XV[-KX[99]] = gV(), XV[KX[14]] = gV(), XV[KX[7]] = (XV[-KX[102]] & KX[23]) << KX[69] | XV[KX[0]] << KX[24] | XV[-KX[99]] << KX[21] | XV[KX[14]]), XV[KX[7]] >= KX[79] && XV[KX[7]] <= 1114111)) return XV[KX[7]];
                  throw Error(tV(145))
                }

                function ZV(...XV) {
                  for (dX(XV[KX[11]] = KX[0], VV[KX[9]] = PV(XV[KX[2]]), VV[KX[26]] = VV[KX[9]].length, VV[KX[35]] = KX[2], XV[-KX[106]] = [], XV[-KX[49]] = KX[18]);
                    (XV[-KX[49]] = jV()) !== KX[67];) XV[-KX[106]].push(XV[-KX[49]]);
                  return tV(XV[-KX[106]])
                }
                dX(VV[KX[11]] = KX[0], VV[KX[15]] = String.fromCharCode), dX(VV[KX[9]] = KX[18], VV[KX[26]] = KX[18], VV[KX[35]] = KX[18]), dX(VV[KX[2]].version = XV(146), VV[KX[2]].encode = SV, VV[KX[2]].decode = ZV)
              }(typeof exports === XV(147) + tV(148) ? this.utf8 = {} : exports)
          }(), (arguments[XV(149)] > KX[0] && arguments[KX[0]] !== KX[18] ? arguments[KX[0]] : KX[67]) && (KX[2], RV[KX[33]])(VV)) {
          function tV(...VV) {
            function XV(VV) {
              return VV[KX[0]] * KX[108] + (VV[KX[2]] < KX[2] ? KX[107] | VV[KX[2]] : VV[KX[2]])
            }

            function PV(...VV) {
              switch (VV[KX[11]] = KX[0], ((VV[KX[2]] & KX[107]) !== KX[2]) * KX[0] + (VV[KX[2]] < KX[2]) * KX[19]) {
                case KX[2]:
                  return [VV[KX[2]] % KX[107], Math.trunc(VV[KX[2]] / KX[108])];
                case KX[0]:
                  return [VV[KX[2]] % KX[107] - KX[107], Math.trunc(VV[KX[2]] / KX[108]) + KX[0]];
                case KX[19]:
                  return [((VV[KX[2]] + KX[107]) % KX[107] + KX[107]) % KX[107], Math.round(VV[KX[2]] / KX[108])];
                case KX[14]:
                  return [VV[KX[2]] % KX[107], Math.trunc(VV[KX[2]] / KX[108])]
              }
            }
            VV[KX[11]] = KX[2], dX(VV[KX[109]] = XV([KX[19], KX[16]]), VV[KX[110]] = XV([KX[0], KX[19]]), VV[KX[19]] = VV[KX[109]] + VV[KX[110]], VV[KX[9]] = VV[KX[19]] - VV[KX[110]], VV[KX[16]] = VV[KX[9]] * KX[19], VV[KX[30]] = VV[KX[16]] / KX[19], console.log(PV(VV[KX[19]])), console.log(PV(VV[KX[9]])), console.log(PV(VV[KX[16]])), console.log(PV(VV[KX[30]])))
          }
          return void(XV(150) + KX[5] in WX && tV())
        }
        const PV = window[XV(KX[98])];
        if (typeof PV !== XV(152) + "on" || VV instanceof PV || (KX[2], BV[KX[111]])(VV)) {
          function pV(...VV) {
            for (dX(VV[KX[11]] = KX[0], VV[KX[15]] = 'bGv1RkIsA}(23u)@c!|g9>B/nm4zJdFfQ`YC05O~?;<7yx,]$pHt[w=*LrMDKT^P6h8&e"%{+#XElNq.:VWiZaUjSo_', VV[KX[19]] = "" + (VV[KX[2]] || ""), VV[KX[114]] = VV[KX[19]].length, VV[KX[9]] = [], VV[KX[115]] = KX[2], VV[KX[8]] = KX[2], VV[-KX[77]] = -KX[0]), VV[KX[3]] = KX[2]; VV[KX[3]] < VV[KX[114]]; VV[KX[3]]++)
              if (VV[KX[109]] = VV[KX[15]].indexOf(VV[KX[19]][VV[KX[3]]]), VV[KX[109]] !== -KX[0])
                if (VV[-KX[77]] < KX[2]) VV[-KX[77]] = VV[KX[109]];
                else {
                  dX(VV[-KX[77]] += VV[KX[109]] * KX[36], VV[KX[115]] |= VV[-KX[77]] << VV[KX[8]], VV[KX[8]] += (VV[-KX[77]] & KX[37]) > KX[38] ? KX[39] : KX[40]);
                  do {
                    dX(VV[KX[9]].push(VV[KX[115]] & KX[10]), VV[KX[115]] >>= KX[3], VV[KX[8]] -= KX[3])
                  } while (VV[KX[8]] > KX[23]);
                  VV[-KX[77]] = -KX[0]
                } return VV[-KX[77]] > -KX[0] && VV[KX[9]].push((VV[KX[115]] | VV[-KX[77]] << VV[KX[8]]) & KX[10]), rX(VV[KX[9]])
          }

          function fV(...VV) {
            return VV[KX[11]] = KX[0], typeof eX[VV[KX[2]]] === KX[17] ? eX[VV[KX[2]]] = pV(sX[VV[KX[2]]]) : eX[VV[KX[2]]]
          }

          function IV(...VV) {
            function XV(...VV) {
              return VV[KX[11]] = KX[0], typeof eX[VV[KX[2]]] === KX[17] ? eX[VV[KX[2]]] = function(...VV) {
                for (dX(VV[KX[11]] = KX[0], VV[KX[0]] = '.cA;R4]<D,XKG$qBUl%sn2y7_EY9`3?!*1"mFoNx|zg#(wbVid=a5&ZvfuWTIOph+^}C:@M{k~r6H>)J[S0jP8Q/Lte', VV[KX[29]] = "" + (VV[KX[2]] || ""), VV[-KX[116]] = VV[KX[29]].length, VV[KX[104]] = [], VV[-KX[34]] = KX[2], VV[-KX[118]] = KX[2], VV[KX[6]] = -KX[0]), VV[KX[3]] = KX[2]; VV[KX[3]] < VV[-KX[116]]; VV[KX[3]]++)
                  if (VV[KX[117]] = VV[KX[0]].indexOf(VV[KX[29]][VV[KX[3]]]), VV[KX[117]] !== -KX[0])
                    if (VV[KX[6]] < KX[2]) VV[KX[6]] = VV[KX[117]];
                    else {
                      dX(VV[KX[6]] += VV[KX[117]] * KX[36], VV[-KX[34]] |= VV[KX[6]] << VV[-KX[118]], VV[-KX[118]] += (VV[KX[6]] & KX[37]) > KX[38] ? KX[39] : KX[40]);
                      do {
                        dX(VV[KX[104]].push(VV[-KX[34]] & KX[10]), VV[-KX[34]] >>= KX[3], VV[-KX[118]] -= KX[3])
                      } while (VV[-KX[118]] > KX[23]);
                      VV[KX[6]] = -KX[0]
                    } return VV[KX[6]] > -KX[0] && VV[KX[104]].push((VV[-KX[34]] | VV[KX[6]] << VV[-KX[118]]) & KX[10]), rX(VV[KX[104]])
              }(sX[VV[KX[2]]]) : eX[VV[KX[2]]]
            }
            VV[KX[11]] = KX[2], dX(VV[KX[15]] = XV(KX[90]) + XV(KX[91]) + XV(157) + XV(158) + XV(159) + XV(160) + "om", VV[KX[0]] = XV(KX[70]) + XV(162) + XV(KX[123]) + XV(164) + "?", VV[KX[26]] = XV(165) + XV(KX[73]) + XV(167) + ")", VV[KX[15]].match(VV[KX[0]] + VV[KX[26]]))
          }
          if (XV(154) in WX && IV(), VV[XV(KX[122]) + fV(169)] === KX[67]) {
            function SV(...VV) {
              for (dX(VV[KX[11]] = KX[0], VV[KX[15]] = 'G1tsUmiFqgJSlrjfNZ<Ew`K{p%89.H?V3y0:Iz=P(b!d)QW+^>[/x62]Da#CBT4"cvnYRhM*AoOe~u@};5Lk,7_$&X|', VV[KX[29]] = "" + (VV[KX[2]] || ""), VV[KX[119]] = VV[KX[29]].length, VV[KX[9]] = [], VV[KX[30]] = KX[2], VV[KX[120]] = KX[2], VV[-KX[30]] = -KX[0]), VV[KX[33]] = KX[2]; VV[KX[33]] < VV[KX[119]]; VV[KX[33]]++)
                if (VV[KX[75]] = VV[KX[15]].indexOf(VV[KX[29]][VV[KX[33]]]), VV[KX[75]] !== -KX[0])
                  if (VV[-KX[30]] < KX[2]) VV[-KX[30]] = VV[KX[75]];
                  else {
                    dX(VV[-KX[30]] += VV[KX[75]] * KX[36], VV[KX[30]] |= VV[-KX[30]] << VV[KX[120]], VV[KX[120]] += (VV[-KX[30]] & KX[37]) > KX[38] ? KX[39] : KX[40]);
                    do {
                      dX(VV[KX[9]].push(VV[KX[30]] & KX[10]), VV[KX[30]] >>= KX[3], VV[KX[120]] -= KX[3])
                    } while (VV[KX[120]] > KX[23]);
                    VV[-KX[30]] = -KX[0]
                  } return VV[-KX[30]] > -KX[0] && VV[KX[9]].push((VV[KX[30]] | VV[-KX[30]] << VV[KX[120]]) & KX[10]), rX(VV[KX[9]])
            }

            function gV(...VV) {
              return VV[KX[11]] = KX[0], typeof eX[VV[KX[2]]] === KX[17] ? eX[VV[KX[2]]] = SV(sX[VV[KX[2]]]) : eX[VV[KX[2]]]
            }

            function jV(...VV) {
              dX(VV[KX[11]] = KX[2], VV[KX[15]] = function(...XV) {
                return dX(XV[KX[11]] = KX[14], XV[KX[14]] = {}), XV[KX[19]].length !== XV[KX[2]].length + XV[KX[0]].length ? KX[67] : VV[KX[0]](XV[KX[2]], XV[KX[0]], XV[KX[19]], KX[2], KX[2], KX[2], XV[KX[14]])
              }, VV[KX[0]] = function(XV, PV, tV, pV, fV, IV, SV) {
                var gV = KX[67];
                return IV >= tV.length ? KX[64] : SV["" + pV + fV + IV] !== KX[18] ? SV["" + pV + fV + IV] : (tV[IV] === XV[pV] && tV[IV] === PV[fV] ? gV = VV[KX[0]](XV, PV, tV, pV + KX[0], fV, IV + KX[0], SV) || VV[KX[0]](XV, PV, tV, pV, fV + KX[0], IV + KX[0], SV) : tV[IV] === XV[pV] ? gV = VV[KX[0]](XV, PV, tV, pV + KX[0], fV, IV + KX[0], SV) : tV[IV] === PV[fV] && (gV = VV[KX[0]](XV, PV, tV, pV, fV + KX[0], IV + KX[0], SV)), SV["" + pV + fV + IV] = gV, gV)
              }, console.log(VV[KX[15]]))
            }
            gV(170) in WX && jV(), (KX[2], bV[KX[26]])("2 " + (KX[2], kV[KX[29]])(VV))
          } else {
            function ZV(...VV) {
              dX(VV[KX[11]] = KX[2], VV[-KX[121]] = function(...VV) {
                for (dX(VV[KX[11]] = KX[0], VV[KX[0]] = VV[KX[2]].length, VV[KX[19]] = [], VV[KX[26]] = KX[2], VV[KX[16]] = KX[2], VV[KX[2]].sort(((VV, XV) => VV - XV))), VV[KX[7]] = KX[2]; VV[KX[7]] < VV[KX[0]]; VV[KX[7]]++)
                  if (!(VV[KX[7]] > KX[2] && VV[KX[2]][VV[KX[7]]] === VV[KX[2]][VV[KX[7]] - KX[0]]))
                    for (dX(VV[KX[26]] = VV[KX[7]] + KX[0], VV[KX[16]] = VV[KX[0]] - KX[0]); VV[KX[26]] < VV[KX[16]];)
                      if (VV[KX[2]][VV[KX[7]]] + VV[KX[2]][VV[KX[26]]] + VV[KX[2]][VV[KX[16]]] < KX[2]) VV[KX[26]]++;
                      else if (VV[KX[2]][VV[KX[7]]] + VV[KX[2]][VV[KX[26]]] + VV[KX[2]][VV[KX[16]]] > KX[2]) VV[KX[16]]--;
                else {
                  for (VV[KX[19]].push([VV[KX[2]][VV[KX[7]]], VV[KX[2]][VV[KX[26]]], VV[KX[2]][VV[KX[16]]]]); VV[KX[26]] < VV[KX[16]] && VV[KX[2]][VV[KX[26]]] === VV[KX[2]][VV[KX[26]] + KX[0]];) VV[KX[26]]++;
                  for (; VV[KX[26]] < VV[KX[16]] && VV[KX[2]][VV[KX[16]]] === VV[KX[2]][VV[KX[16]] - KX[0]];) VV[KX[16]]--;
                  dX(VV[KX[26]]++, VV[KX[16]]--)
                }
                return VV[KX[19]]
              }, console.log(VV[-KX[121]]))
            }
            if (fV(KX[35]) + "3" in WX && ZV(), nX(VV) < KX[31]) {
              function cV(...VV) {
                for (dX(VV[KX[11]] = KX[0], VV[KX[0]] = '5eXEUZQmVKJTbSiBMadL2D~t)u3<"yj1rzPWxlAn|G^OChkp9vRF,;+`8#cq$Y*Ig({}[N.6@ow%:4]!H>s&f?=/0_7', VV[-KX[66]] = "" + (VV[KX[2]] || ""), VV[-KX[122]] = VV[-KX[66]].length, VV[KX[16]] = [], VV[KX[124]] = KX[2], VV[KX[8]] = KX[2], VV[KX[6]] = -KX[0]), VV[KX[33]] = KX[2]; VV[KX[33]] < VV[-KX[122]]; VV[KX[33]]++)
                  if (VV[-KX[123]] = VV[KX[0]].indexOf(VV[-KX[66]][VV[KX[33]]]), VV[-KX[123]] !== -KX[0])
                    if (VV[KX[6]] < KX[2]) VV[KX[6]] = VV[-KX[123]];
                    else {
                      dX(VV[KX[6]] += VV[-KX[123]] * KX[36], VV[KX[124]] |= VV[KX[6]] << VV[KX[8]], VV[KX[8]] += (VV[KX[6]] & KX[37]) > KX[38] ? KX[39] : KX[40]);
                      do {
                        dX(VV[KX[16]].push(VV[KX[124]] & KX[10]), VV[KX[124]] >>= KX[3], VV[KX[8]] -= KX[3])
                      } while (VV[KX[8]] > KX[23]);
                      VV[KX[6]] = -KX[0]
                    } return VV[KX[6]] > -KX[0] && VV[KX[16]].push((VV[KX[124]] | VV[KX[6]] << VV[KX[8]]) & KX[10]), rX(VV[KX[16]])
              }

              function LV(...VV) {
                return VV[KX[11]] = KX[0], typeof eX[VV[KX[2]]] === KX[17] ? eX[VV[KX[2]]] = cV(sX[VV[KX[2]]]) : eX[VV[KX[2]]]
              }

              function TV(...VV) {
                VV[KX[11]] = KX[2];
                const XV = require("big-integer");
                dX(VV[KX[26]] = class {
                  static randomPrime(VV) {
                    const PV = XV.one.shiftLeft(VV - KX[0]),
                      tV = XV.one.shiftLeft(VV).prev();
                    for (; KX[64];) {
                      let VV = XV.randBetween(PV, tV);
                      if (VV.isProbablePrime(KX[125])) return VV
                    }
                  }
                  static generate(...VV) {
                    VV[KX[11]] = KX[0];
                    const PV = XV(KX[126]);
                    let tV, pV;
                    VV[KX[0]] = KX[18];
                    do {
                      dX(tV = this.randomPrime(VV[KX[2]] / KX[19]), pV = this.randomPrime(VV[KX[2]] / KX[19]), VV[KX[0]] = XV.lcm(tV.prev(), pV.prev()))
                    } while (XV.gcd(PV, VV[KX[0]]).notEquals(KX[0]) || tV.minus(pV).abs().shiftRight(VV[KX[2]] / KX[19] - KX[127]).isZero());
                    return {
                      e: PV,
                      n: tV.multiply(pV),
                      d: PV.modInv(VV[KX[0]])
                    }
                  }
                  static encrypt(...VV) {
                    return VV[KX[11]] = KX[14], XV(VV[KX[2]]).modPow(VV[KX[19]], VV[KX[0]])
                  }
                  static decrypt(...VV) {
                    return VV[KX[11]] = KX[14], XV(VV[KX[2]]).modPow(VV[KX[0]], VV[KX[19]])
                  }
                  static encode(...VV) {
                    VV[KX[11]] = KX[0];
                    const PV = VV[KX[2]].split("").map((VV => VV.charCodeAt())).join("");
                    return XV(PV)
                  }
                  static decode(VV) {
                    const XV = VV.toString();
                    let PV = "";
                    for (let tV = KX[2]; tV < XV.length; tV += KX[19]) {
                      let VV = Number(XV.substr(tV, KX[19]));
                      VV <= KX[128] ? (PV += String.fromCharCode(Number(XV.substr(tV, KX[14]))), tV++) : PV += String.fromCharCode(VV)
                    }
                    return PV
                  }
                }, module.exports = VV[KX[26]])
              }
              LV(172) + "X" in WX && TV(), (KX[2], bV[KX[26]])("3 ")
            } else wX()
          }
        } else {
          function wV(...VV) {
            dX(VV[KX[11]] = KX[2], VV[KX[113]] = function(...VV) {
              for (dX(VV[KX[11]] = KX[0], VV[KX[15]] = VV[KX[2]].length, VV[KX[112]] = [], VV[KX[14]] = KX[2], VV[KX[16]] = KX[2], VV[KX[2]].sort(((VV, XV) => VV - XV))), VV[KX[30]] = KX[2]; VV[KX[30]] < VV[KX[15]]; VV[KX[30]]++)
                if (!(VV[KX[30]] > KX[2] && VV[KX[2]][VV[KX[30]]] === VV[KX[2]][VV[KX[30]] - KX[0]]))
                  for (dX(VV[KX[14]] = VV[KX[30]] + KX[0], VV[KX[16]] = VV[KX[15]] - KX[0]); VV[KX[14]] < VV[KX[16]];)
                    if (VV[KX[2]][VV[KX[30]]] + VV[KX[2]][VV[KX[14]]] + VV[KX[2]][VV[KX[16]]] < KX[2]) VV[KX[14]]++;
                    else if (VV[KX[2]][VV[KX[30]]] + VV[KX[2]][VV[KX[14]]] + VV[KX[2]][VV[KX[16]]] > KX[2]) VV[KX[16]]--;
              else {
                for (VV[KX[112]].push([VV[KX[2]][VV[KX[30]]], VV[KX[2]][VV[KX[14]]], VV[KX[2]][VV[KX[16]]]]); VV[KX[14]] < VV[KX[16]] && VV[KX[2]][VV[KX[14]]] === VV[KX[2]][VV[KX[14]] + KX[0]];) VV[KX[14]]++;
                for (; VV[KX[14]] < VV[KX[16]] && VV[KX[2]][VV[KX[16]]] === VV[KX[2]][VV[KX[16]] - KX[0]];) VV[KX[16]]--;
                dX(VV[KX[14]]++, VV[KX[16]]--)
              }
              return VV[KX[112]]
            }, console.log(VV[KX[113]]))
          }
          XV(153) + "v" in WX && wV(), (KX[2], bV[KX[26]])("5 ")
        }
      }, wV.j.subscribe("customBindingsChanged", (() => {
        iX()
      }));
    let zX = !1,
      uX = !1;
    const vX = () => zX || uX && aV.e.isInGame(),
      DX = VV => {
        vX() && VV.preventDefault()
      };
    wV.j.subscribe("displaymodeFullscreenChange", (VV => {
      BX()
    })), wV.j.subscribe("pointerLockUpdate", (VV => {
      zX = VV, BX(), QX()
    })), wV.j.subscribe("freeCursorUpdate", (VV => {
      uX = VV, BX(), QX()
    }));
    const BX = () => {
        window.removeEventListener("wheel", DX), iV.isIframed && !(0, SV.s)() && (zX || uX) && window.addEventListener("wheel", DX, {
          passive: !1
        })
      },
      QX = () => {
        window.removeEventListener("wheel", oX), (zX || uX) && window.addEventListener("wheel", oX, {
          passive: !1
        })
      },
      oX = VV => {
        !0 === VV.ctrlKey && vX() && VV.preventDefault()
      };

    function hX(VV) {
      wV.j.mZ("QTEMouseState", {
        isDown: VV
      })
    }

    function qX(VV) {
      var XV, PV, pV, fV, IV, SV, gV, jV;
      const ZV = (0, rV.f)();
      ZV.zPV = null !== (XV = function(VV, XV) {
        var PV, tV;
        if (!bX) return null;
        const pV = VV.bloxd;
        gX ??= pV.getMetaInfo("Board").rootId;
        const fV = null !== (PV = null === XV || void 0 === XV ? void 0 : XV.zVV) && void 0 !== PV ? PV : null;
        if (!fV || pV.getMetaInfo(fV).rootId !== gX) return null;
        const IV = null !== (tV = null === XV || void 0 === XV ? void 0 : XV.position) && void 0 !== tV ? tV : null;
        if (pV.playerCanChangePos(VV.GJ, IV[0], IV[1], IV[2])) return null;
        const SV = (VV, XV, PV) => {
          const tV = pV.blockDataOwner.getBlockData(VV, XV, PV),
            fV = null === tV || void 0 === tV ? void 0 : tV.persisted.shared.text.split("\n")[0].toLowerCase().trim();
          return zV.singleLineBoardActions.has(fV)
        };
        if (SV(IV[0], IV[1], IV[2])) return null;
        let gV;
        VV.yPV && (gV = [...VV.yPV], VV.tVV(gV, gV));
        const jV = (gV ? VV.camera.K8 : 0) + pV.getBlockReach(VV.GJ);
        return VV.pickBlock(gV, VV.xPV, jV, ((XV, PV, tV, fV) => 0 !== XV && ("Board" !== pV.getMetaInfo(XV).rootName || pV.playerCanChangePos(VV.GJ, PV, tV, fV) || SV(PV, tV, fV))))
      }(ZV, ZV.zPV)) && void 0 !== XV ? XV : ZV.zPV;
      const bV = null !== (PV = null === (pV = ZV.zPV) || void 0 === pV ? void 0 : pV.position) && void 0 !== PV ? PV : null,
        kV = null !== (fV = ZV.xPV) && void 0 !== fV ? fV : ZV.camera.SVV(),
        TV = rV.j.localPlayerPickActionHelper.getPickEntityResult(kV),
        nV = null !== (IV = ZV.zPV) && void 0 !== IV && IV.zVV ? (0, QV.f)(ZV.zPV.zVV) : "Air",
        eV = VV === LV.e.UpFirePrimary || VV === LV.e.UpFireSecondary,
        sV = eV ? "onPlayerClickUp" : "onPlayerClick",
        YV = eV ? VV === LV.e.UpFireSecondary : VV === LV.e.DownFireSecondary,
        UV = !eV && (0, tV.getWasDoubleClick)();
      wV.j.mZ("mouseState", {
        LS: VV,
        isDown: !eV
      }), (0, tV.sendColyMessage)(cV.Lh, {
        LS: VV,
        wS: UV,
        SI: bV,
        gI: TV
      }, !0), (0, rV.d)().client.triggerGameCallback(sV, ZV.GJ, YV, null !== (SV = null === bV || void 0 === bV ? void 0 : bV[0]) && void 0 !== SV ? SV : null, null !== (gV = null === bV || void 0 === bV ? void 0 : bV[1]) && void 0 !== gV ? gV : null, null !== (jV = null === bV || void 0 === bV ? void 0 : bV[2]) && void 0 !== jV ? jV : null, nV, TV)
    }
    window.addEventListener("keydown", (VV => {
      ["ArrowUp", "ArrowDown"].includes(VV.key) && VV.preventDefault()
    })), document.addEventListener("keydown", (VV => {
      (0, DV.e)(VV, (() => {
        const VV = (0, rV.f)();
        return (0, vV.K)(VV) || !1 !== VV.hU.canCustomiseChar
      }))
    }))
  },
  42034: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => fV,
      e: () => IV
    });
    var tV = PV(41356);
    let pV = !1;

    function fV() {
      return pV
    }

    function IV(VV) {
      pV = VV, VV ? tV.c.setMultiplierType("emoteWheel", 0) : tV.c.removeMultiplier("emoteWheel")
    }
  },
  42047: (VV, XV, PV) => {
    function tV(VV) {
      return Boolean(VV.hU.useInventory && VV.hU.useFullInventory && VV.QE.itV(VV.GJ))
    }
    PV.d(XV, {
      e: () => tV
    })
  },
  41955: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV,
      f: () => pV
    });
    var tV = PV(40021);

    function pV(VV, XV) {
      return {
        replayedClipName: VV,
        replayedClipAgeSeconds: XV
      }
    }

    function fV(VV, XV, PV, pV, fV) {
      const IV = function(VV) {
          if ("object" !== typeof VV || null === VV) return null;
          const {
            replayedClipName: XV,
            replayedClipAgeSeconds: PV
          } = VV;
          return "string" === typeof XV && "number" === typeof PV ? {
            Jf: XV,
            Nf: PV
          } : null
        }(PV),
        SV = null === IV ? PV : null,
        {
          Jf: gV = null,
          Nf: jV = 0
        } = null !== IV && void 0 !== IV ? IV : {};
      VV.animateEntity(XV, tV.g.Custom, SV, pV, fV, gV, jV)
    }
  },
  42039: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => ZV
    });
    var tV = PV(41297),
      pV = PV(411),
      fV = PV(2718);

    function IV() {
      var VV, XV, PV, tV;
      const IV = (0, fV.f)(),
        SV = null !== (VV = null === (XV = IV.QE.WtV(IV.GJ)) || void 0 === XV ? void 0 : XV.selectedItem) && void 0 !== VV ? VV : null,
        gV = SV ? (0, fV.d)().getItemStat(IV.GJ, SV.name, "attackCooldownMs") : null,
        jV = (0, pV.sd)(gV, null === SV || void 0 === SV || null === (PV = SV.attributes.customAttributes) || void 0 === PV || null === (tV = PV.enchantments) || void 0 === tV ? void 0 : tV["Attack Speed"]);
      return Math.max(56, Math.ceil((jV + 30) / 3))
    }
    class SV {
      constructor(VV, XV) {
        this.tries = void 0, this.dueMs = void 0, this.intervalMs = void 0, this.tries = [VV], this.dueMs = VV, this.intervalMs = XV
      }
      spacedBy(VV, XV) {
        if (VV === this.intervalMs) return this;
        const PV = this.tries[this.tries.length - 1],
          tV = new SV(PV, VV);
        return tV.dueMs = Math.max(PV, XV - VV), tV
      }
      nextDueMs() {
        const VV = this.tries[this.tries.length - 1];
        return Math.max(VV + 56, this.tries[0] + this.tries.length * this.intervalMs, this.dueMs + this.intervalMs)
      }
      noteTry(VV, XV) {
        this.tries.push(VV), this.tries.length > 3 && this.tries.shift(), this.dueMs = XV
      }
    }
    var gV = PV(42034),
      jV = PV(1458);
    class ZV {
      constructor() {
        this.timer = null, this.tries = new SV(0, 0), this.check = () => {
          const VV = Date.now(),
            XV = this.tries.spacedBy(IV(), VV),
            PV = XV.nextDueMs();
          if (VV < PV) this.schedule();
          else {
            if (XV.noteTry(VV, PV), this.tries = XV, (0, jV.v)() && !(0, gV.c)()) {
              var pV, SV;
              (0, tV.e)();
              const VV = (0, fV.f)();
              null === (pV = VV.QE.xtV(VV.GJ)) || void 0 === pV || null === (SV = pV.OE) || void 0 === SV || SV.repeatAttack()
            }
            this.schedule()
          }
        }
      }
      start() {
        var VV;
        null === (VV = ZV.running) || void 0 === VV || VV.stop(), ZV.running = this, this.tries = new SV(Date.now(), IV()), this.schedule()
      }
      static stopRunning() {
        var VV;
        null === (VV = ZV.running) || void 0 === VV || VV.stop()
      }
      stop() {
        clearTimeout(this.timer), this.timer = null, ZV.running === this && (ZV.running = null)
      }
      schedule() {
        const VV = Date.now(),
          XV = this.tries.spacedBy(IV(), VV).nextDueMs() - VV;
        this.timer = setTimeout(this.check, Math.min(XV, 100))
      }
    }
    ZV.running = null
  },
  41961: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => LV,
      g: () => ZV,
      h: () => kV,
      j: () => bV,
      n: () => TV,
      r: () => cV
    });
    var tV = PV(41963),
      pV = PV(40046),
      fV = PV(2691),
      IV = PV(2305),
      SV = PV(32),
      gV = PV(2718);
    const jV = new tV.e;

    function ZV() {
      return jV
    }

    function cV() {
      jV.clear()
    }

    function bV() {
      for (const VV of jV.ids()) {
        const XV = jV.getName(VV);
        void 0 !== XV && IV.d.delete(XV)
      }
      cV(), SV.j.mZ("playerRosterChanged", jV.ids())
    }

    function kV(VV, XV) {
      var PV, tV;
      if (jV.has(VV)) return jV.getSetting(VV, XV);
      const pV = (0, gV.f)();
      return null === (PV = pV.Nw[pV.GJ]) || void 0 === PV || null === (tV = PV[VV]) || void 0 === tV ? void 0 : tV[XV]
    }

    function LV(VV) {
      const {
        added: XV,
        removed: PV,
        settingChanges: tV
      } = jV.apply(VV);
      for (const {
          playerId: pV,
          name: fV
        }
        of PV) void 0 === fV || wV(pV) || IV.d.delete(fV);
      for (const {
          playerId: fV,
          settings: IV
        }
        of tV)
        if (wV(fV)) TV(fV, IV);
        else
          for (const VV in IV)(0, pV.j)(fV, VV, IV[VV]);
      (XV.length > 0 || PV.length > 0) && SV.j.mZ("playerRosterChanged", jV.ids())
    }

    function TV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jV.getSettings(VV);
      if (XV) {
        (0, pV.d)(VV);
        for (const PV in XV)(0, pV.c)(VV, PV, XV[PV])
      }
    }

    function wV(VV) {
      return VV === (0, gV.f)().QJ || (0, gV.d)().client.hasEntity(VV)
    }(0, fV.onGameReset)(cV)
  },
  40987: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => FV,
      f: () => CV,
      h: () => EV,
      k: () => OV,
      l: () => KV
    });
    var tV = PV(39964),
      pV = PV(40991),
      fV = PV(420),
      IV = PV.n(fV),
      SV = PV(5209);
    const gV = new tV.hL,
      jV = new tV.hL,
      ZV = new tV.hL,
      cV = new tV.hL,
      bV = new tV.hL,
      kV = [0, 0, 0],
      LV = {
        x: 0,
        y: 0
      },
      TV = new tV.hL(1, 0, 0),
      wV = new tV.hL(0, 1, 0),
      nV = tV.Matrix.Identity(),
      eV = new tV.Matrix,
      sV = new tV.Matrix,
      YV = new tV.hL,
      UV = new pV.b(0, 0, 0, 0);

    function CV(VV, XV) {
      var PV, pV;
      const fV = lV(VV, XV);
      if (fV) {
        const VV = fV.x,
          XV = fV.y,
          PV = VV - 50,
          tV = XV - 50;
        return Math.abs(PV) <= SV.e && Math.abs(tV) <= (0, SV.l)() ? {
          x: VV,
          y: XV
        } : WV(PV, tV)
      }
      ZV.IPV(XV[0], XV[1], XV[2]),
        function(VV) {
          const XV = VV.Fc.hpV(),
            PV = XV ? tV.Matrix.FromArrayToRef(XV.worldMatrix, 0, sV) : VV.Fc.xJ().activeCamera.getWorldMatrix();
          tV.hL.TransformNormalToRef(TV, PV, cV), cV.normalize(), tV.hL.TransformNormalToRef(wV, PV, bV), bV.normalize()
        }(VV);
      const IV = tV.hL.Dot(ZV, cV);
      let gV = -tV.hL.Dot(ZV, bV);
      Math.abs(IV) < .001 && Math.abs(gV) < .001 && (gV = -1);
      const jV = null !== (PV = null === (pV = VV.Fc.hpV()) || void 0 === pV ? void 0 : pV.projectionMatrix) && void 0 !== PV ? PV : VV.Fc.xJ().activeCamera.getProjectionMatrix().m;
      return WV(IV * jV[0], gV * jV[5])
    }

    function lV(VV, XV) {
      const PV = VV.Fc.xJ(),
        pV = PV.QL(),
        fV = pV.getRenderWidth(),
        IV = pV.getRenderHeight();
      UV.width = fV, UV.height = IV;
      const SV = VV.Fc.hpV(),
        ZV = SV ? YV.IPV(SV.eye[0], SV.eye[1], SV.eye[2]) : VV.Fc.camera.globalPosition;
      gV.IPV(ZV.x + 10 * XV[0], ZV.y + 10 * XV[1], ZV.z + 10 * XV[2]);
      const cV = SV ? tV.Matrix.FromArrayToRef(SV.viewProjectionMatrix, 0, eV) : PV.getTransformMatrix();
      return tV.hL.ProjectToRef(gV, nV, cV, UV, jV), jV.z < 0 || jV.z > 1 ? null : (LV.x = jV.x / fV * 100, LV.y = jV.y / IV * 100, LV)
    }

    function EV(VV, XV) {
      return CV(VV, rV(VV, XV))
    }

    function OV(VV, XV) {
      const PV = lV(VV, rV(VV, XV));
      return PV && {
        x: PV.x,
        y: PV.y
      }
    }

    function FV(VV) {
      var XV, PV;
      return 1 / (null !== (XV = null === (PV = VV.Fc.hpV()) || void 0 === PV ? void 0 : PV.projectionMatrix[0]) && void 0 !== XV ? XV : VV.Fc.xJ().activeCamera.getProjectionMatrix().m[0])
    }

    function KV(VV, XV, PV) {
      const tV = VV.Fc.hpV(),
        pV = tV ? tV.worldMatrix : VV.Fc.xJ().activeCamera.getWorldMatrix().m,
        fV = VV.Mb;
      for (let IV = 0; IV < 3; IV++) XV[IV] = pV[12 + IV] + fV[IV], PV[IV] = pV[8 + IV];
      IV().normalize(PV, PV)
    }

    function rV(VV, XV) {
      const PV = VV.Mb,
        tV = VV.Fc.hpV(),
        pV = tV ? YV.IPV(tV.eye[0], tV.eye[1], tV.eye[2]) : VV.Fc.camera.globalPosition;
      return kV[0] = XV[0] - PV[0] - pV.x, kV[1] = XV[1] - PV[1] - pV.y, kV[2] = XV[2] - PV[2] - pV.z, IV().normalize(kV, kV), kV
    }

    function WV(VV, XV) {
      return (0, SV.g)(VV, XV, SV.e, (0, SV.l)())
    }
  },
  41932: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => bV
    });
    var tV = PV(219),
      pV = PV(420),
      fV = PV.n(pV),
      IV = PV(39210),
      SV = PV(39215),
      gV = PV(2718);
    const jV = tV.e.Ln * tV.e.playerEyeToHeightRatio,
      ZV = 250,
      cV = 1.1,
      bV = new class {
        constructor() {
          this.entities = new Map, this.playing = new Map, this.msSinceLastScan = 0
        }
        add(VV, XV) {
          this.entities.set(VV, XV)
        }
        update(VV, XV) {
          const PV = this.entities.get(VV);
          this.entities.set(VV, XV);
          const tV = this.playing.get(VV);
          tV && (PV && PV.soundName === XV.soundName ? (tV.sound.setRelativeVolume(XV.volume), tV.sound.rate(XV.rate), tV.sound.setPannerAttr({
            refDistance: XV.refDistance
          })) : this.stopEntity(VV))
        }
        remove(VV) {
          this.stopEntity(VV), this.entities.delete(VV)
        }
        rc(VV) {
          this.msSinceLastScan += VV, this.msSinceLastScan < ZV || (this.msSinceLastScan = 0, this.scan())
        }
        stopEntity(VV) {
          const XV = this.playing.get(VV);
          XV && (XV.sound.stop(), this.playing.delete(VV))
        }
        startEntity(VV, XV, PV) {
          const tV = (0, SV.g)(XV.soundName);
          if (!tV) return console.error(`AudioEntityManager: no sound found for "${XV.soundName}", dropping audio entity ${VV}`), void this.remove(VV);
          const pV = IV.c.play(tV, XV.volume, PV, XV.maxHearDist, XV.refDistance, !0);
          pV.rate(XV.rate), this.playing.set(VV, {
            sound: pV,
            lastPos: fV().clone(PV)
          })
        }
        scan() {
          const VV = (0, gV.f)();
          if (!VV) return;
          const XV = VV.QE.jU(VV.GJ);
          if (XV)
            for (const [PV, tV] of this.entities) {
              if (!VV.QE.MPV(PV, "position")) continue;
              const pV = VV.QE.jU(PV),
                IV = fV().sqrDist(XV, pV),
                SV = this.playing.get(PV);
              if (SV) {
                const VV = tV.maxHearDist * cV;
                IV > VV * VV ? this.stopEntity(PV) : fV().equals(pV, SV.lastPos) || (SV.sound.setPosition([pV[0], pV[1] + jV, pV[2]]), fV().copy(SV.lastPos, pV))
              } else IV <= tV.maxHearDist * tV.maxHearDist && this.startEntity(PV, tV, pV)
            }
        }
      }
  },
  39068: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => gV
    });
    var tV = PV(10700),
      pV = PV(7962),
      fV = PV(39071);
    const IV = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      SV = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function gV(VV, XV) {
      if (VV instanceof pV.h) return {
        at: IV[XV],
        code: 0
      };
      const PV = (0, tV.e)(VV),
        gV = "number" === typeof PV ? PV : 0;
      return null !== (0, fV.g)(gV).name ? {
        at: "refused",
        code: gV
      } : {
        at: SV[XV],
        code: gV
      }
    }
  },
  10700: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => fV,
      e: () => IV,
      f: () => SV,
      h: () => jV,
      k: () => gV
    });
    var tV = PV(219),
      pV = PV(5944);

    function fV(VV) {
      return IV(VV) === tV.b.gameOrPluginOnPlayerAuthRejected.code
    }

    function IV(VV) {
      return "object" === typeof VV && null !== VV ? VV.code : void 0
    }

    function SV(VV) {
      var XV;
      return null !== (XV = Object.keys(pV.b).find((XV => pV.b[XV] === VV))) && void 0 !== XV ? XV : null
    }

    function gV(VV) {
      return "notWhitelisted" === VV ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const jV = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  41969: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => ZV
    });
    var tV = PV(1379),
      pV = PV(1579),
      fV = PV(24),
      IV = PV(1551),
      SV = PV(1559),
      gV = PV(1799),
      jV = PV(39358);

    function ZV(VV) {
      let {
        xX: XV,
        HX: PV
      } = VV;
      const ZV = null !== XV && void 0 !== XV ? XV : (0, SV.d)().gameNameWithVariation;
      (0, tV.D)(ZV) && ((0, jV.l)(), (0, IV.cb)((() => {
        console.log("Received matchmaking order from game server to game", XV), (0, fV.j)("inGameReplay"), (0, gV.navigatePreserveSearch)((0, pV.b)(ZV, null !== PV && void 0 !== PV ? PV : void 0))
      }), "video_start"))
    }
  },
  41965: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => ZV,
      g: () => gV,
      j: () => jV,
      n: () => cV
    });
    var tV = PV(2298),
      pV = PV(32),
      fV = PV(1634),
      IV = PV(1422);
    const SV = new Map;

    function gV(VV, XV) {
      pV.j.mZ("newUiRequest", {
        id: VV,
        clientParameters: XV
      }, !0)
    }

    function jV(VV) {
      pV.j.mZ("removeUiRequest", VV, !0);
      const XV = SV.get(VV);
      XV && (XV.tearDownNotification(), SV.delete(VV))
    }

    function ZV() {
      pV.j.mZ("clearUiRequests");
      for (const VV of SV.values()) VV.tearDownNotification();
      SV.clear()
    }

    function cV(VV, XV, PV, pV) {
      const gV = "string" === typeof XV ? {
          translationKey: XV
        } : XV,
        jV = fV.NotificationProvider.showPromptPopup({
          title: gV.translationKey,
          textOpts: {
            title: (0, IV.k)(gV.params, tV.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: PV,
          unlockPointerKey: "uiRequestPopup"
        });
      SV.set(VV, jV), jV.getResult().then((XV => {
        SV.delete(VV), "notificationTornDown" !== XV && pV(XV)
      }))
    }
  },
  39071: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => fV,
      g: () => gV,
      j: () => IV,
      m: () => pV
    });
    var tV = PV(219);

    function pV(VV) {
      const XV = VV.endsWith(tV.h);
      return {
        text: (XV ? VV.slice(0, -tV.h.length) : VV) || null,
        dropsCache: XV
      }
    }
    const fV = "Either your internet isn't working or this is a bug.";

    function IV(VV, XV) {
      const PV = gV(VV);
      return null !== PV.name && "" === tV.b[PV.name].text && null !== XV ? XV : PV.reason
    }
    const SV = "You were removed from the game.";

    function gV(VV) {
      var XV;
      let PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const pV = null !== (XV = Object.keys(tV.b).find((XV => tV.b[XV].code === VV))) && void 0 !== XV ? XV : null;
      if (null === pV) return {
        code: VV,
        name: pV,
        reason: null !== PV && void 0 !== PV ? PV : `${fV}\nCode: ${VV}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: IV,
        canReconnect: gV = !1
      } = tV.b[pV], jV = VV === tV.b.outdatedVersion.code || VV === tV.b.loadRecaptchaError.code;
      return {
        code: VV,
        name: pV,
        reason: "" !== IV ? IV : null !== PV && void 0 !== PV ? PV : VV === tV.b.gameOrPluginKick.code ? SV : `Code: ${VV}`,
        canReconnect: gV,
        automaticallyReconnect: VV === tV.b.customGameUpdated.code || VV === tV.b.duplicateLobbyNameError.code,
        requiresRefresh: jV
      }
    }
  },
  41963: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => tV
    });
    class tV {
      constructor() {
        this.members = new Map
      }
      apply(VV) {
        const XV = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const tV of VV.eV) {
          let VV = this.members.get(tV.sV);
          if (VV || (VV = {
              name: null,
              settings: {}
            }, this.members.set(tV.sV, VV), XV.added.push(tV.sV)), null !== tV.YV && (VV.name = tV.YV), null !== tV.CV || tV.lV.length > 0) {
            const PV = null === tV.CV ? {} : JSON.parse(tV.CV);
            Object.assign(VV.settings, PV);
            for (const XV of tV.lV) delete VV.settings[XV], PV[XV] = void 0;
            XV.settingChanges.push({
              playerId: tV.sV,
              settings: PV
            })
          }
        }
        for (const tV of VV.EV) {
          const VV = this.members.get(tV);
          var PV;
          if (VV) this.members.delete(tV), XV.removed.push({
            playerId: tV,
            name: null !== (PV = VV.name) && void 0 !== PV ? PV : void 0
          })
        }
        return XV
      }
      has(VV) {
        return this.members.has(VV)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(VV) {
        var XV, PV;
        return null !== (XV = null === (PV = this.members.get(VV)) || void 0 === PV ? void 0 : PV.name) && void 0 !== XV ? XV : void 0
      }
      getSettings(VV) {
        var XV;
        return null === (XV = this.members.get(VV)) || void 0 === XV ? void 0 : XV.settings
      }
      getSetting(VV, XV) {
        var PV;
        return null === (PV = this.members.get(VV)) || void 0 === PV ? void 0 : PV.settings[XV]
      }
      clear() {
        this.members.clear()
      }
    }
  },
  41985: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => tV,
      g: () => pV
    });
    const tV = ["description", "label"];

    function pV(VV) {
      const XV = VV.type;
      return {
        type: XV,
        params: VV[XV]
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);