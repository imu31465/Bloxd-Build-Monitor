export const id = 189;
export const ids = [189];
export const modules = {
  42118: (FF, cF, IF) => {
    function KF(FF) {
      return !(!FF.lobbyLeaderboardInfo && !FF.lobbyManage)
    }
    IF.d(cF, {
      b: () => KF
    })
  },
  42050: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => AF
    });
    var KF = IF(34),
      sF = IF(2331);

    function AF(FF) {
      let {
        taskId: cF,
        progress: IF
      } = FF;
      const KF = sF.b.get("_tasks");
      null !== KF && void 0 !== KF && KF[cF] && sF.b.apply({
        _tasks: {
          ...KF,
          [cF]: {
            ...KF[cF],
            progress: IF
          }
        }
      })
    }
    KF.k.subscribe("clientTaskProgress", (FF => {
      AF(FF)
    }))
  },
  41992: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => KI,
      h: () => cI,
      k: () => II
    });
    var KF = IF(2694),
      sF = IF(727),
      AF = IF(879),
      uF = IF(750),
      iF = IF(49),
      bF = IF(2707),
      oF = IF(2811),
      rF = IF(2782),
      GF = IF(432);
    const kF = new WeakMap;
    class QF {
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
          qkF: !0
        };
        this.callbacks = cF, this.options = IF, this.eAF = void 0, this.sessionId = void 0, this.jR = [], this.PkF = !1, this.lY = !1, this.TkF = void 0, this.fR = 0, this.xbF = 0, this.dkF = (FF, cF) => {
          if (this.lY) return;
          const IF = Number(FF);
          this.PkF ? this.XkF(IF, cF) : this.jR.push({
            id: IF,
            payload: cF
          })
        }, this.dispose = () => {
          this.lY || (this.lY = !0, kF.delete(this), this.jR.length = 0, this.TkF())
        }, this.eAF = FF, this.sessionId = FF.sessionId, kF.set(this, []), this.TkF = this.ykF()
      }
      lkF(FF) {
        this.TkF(), this.eAF = FF, this.sessionId = FF.sessionId, this.fR = 0, this.xbF = 0, this.TkF = this.ykF()
      }
      get JR() {
        return this.xbF
      }
      ykF() {
        const FF = this.eAF.vB("*", this.dkF);
        return this.options.qkF && this.eAF.RV(this.dispose), FF
      }
      XkF(FF, cF) {
        try {
          (0, oF.gc)(FF) && (cF = (0, oF.e)(FF, rF.zG.from(cF)));
          const IF = kF.get(this)[FF];
          if ("function" !== typeof IF) {
            if (this.callbacks.HkF) return void this.callbacks.HkF(FF, cF);
            throw new Error(`No onMessage handler registered for message id ${FF}`)
          }
          IF(cF)
        } catch (IF) {
          this.callbacks.OkF(`Error in onMessage ${FF} with payload ${JSON.stringify(cF)}`, IF)
        } finally {
          this.fR++
        }
      }
      UkF() {
        for (const {
            id: FF,
            payload: cF
          }
          of this.jR) {
          if (this.lY) break;
          this.XkF(FF, cF)
        }
        this.jR.length = 0
      }
      Ix() {
        return this.lY
      }
      hkF() {
        if (this.PkF || this.lY) throw new Error("Trying to getOnMessageRegistrationHandler after registration finished");
        return {
          vB: (FF, cF) => {
            if (this.PkF || this.lY) throw new Error("Trying to call onMessage after registration finished");
            this.vB(FF, cF)
          },
          finishRegistration: () => {
            if (this.lY) throw new Error("Cannot finish message registration after disposal");
            this.PkF = !0, this.UkF()
          }
        }
      }
      vB(FF, cF) {
        var IF, KF;
        null === (IF = (KF = this.callbacks).mkF) || void 0 === IF || IF.call(KF);
        const sF = kF.get(this);
        for (; FF > sF.length;) sF[sF.length] = null;
        sF[FF] = cF
      }
      send(FF, cF) {
        this.nkF(), (0, GF.B)(cF) ? this.eAF.YM(FF, cF) : this.eAF.send(FF, cF)
      }
      nkF() {
        var FF, cF;
        (this.xbF++, 5 === YF++) && (!1 !== (null === (FF = (cF = this.callbacks).mkF) || void 0 === FF ? void 0 : FF.call(cF)) && (YF = 0))
      }
      FJ() {
        this.dispose(), this.eAF.FJ()
      }
      leave() {
        this.dispose(), this.eAF.leave()
      }
    }
    let YF = 0;
    var zF = IF(2713);
    class BF extends QF {
      constructor(FF) {
        super(FF, {
          mkF: () => ((0, iF.k)(!0) && (0, KF.bR)(), !iF.j),
          OkF: (FF, cF) => {
            var IF;
            null === (IF = (0, bF.h)()) || void 0 === IF || IF.mz(FF, cF)
          }
        }, {
          qkF: !1
        }), (0, zF.f)(FF)
      }
      gR(FF, cF) {
        return !!(0, zF.j)((0, zF.d)(), this.eAF, FF, cF) && (this.nkF(), !0)
      }
      lkF(FF) {
        this.ZkF(), super.lkF(FF), (0, zF.f)(FF)
      }
      FJ() {
        super.FJ(), this.ZkF()
      }
      ZkF() {
        this.eAF.WJ.eG.fn = void 0
      }
    }
    var JF = IF(34),
      SF = IF(2331),
      VF = IF(2029),
      tF = IF(39487),
      RF = IF(41999),
      pF = IF(41018),
      fF = IF(40804),
      MF = IF(741),
      eF = IF(41403);

    function DF(FF, cF, IF) {
      const KF = function(FF) {
          const cF = new Int32Array(FF.length * eF.f);
          return FF.forEach(((FF, IF) => {
            const KF = IF * eF.f;
            if (4 === FF.length) {
              const [IF, sF, AF, uF] = FF;
              cF.set([IF, sF, AF, IF, sF, AF, uF], KF)
            } else {
              const [IF, sF, AF, uF, iF, bF, oF] = FF;
              cF.set([IF, AF, iF, sF, uF, bF, oF], KF)
            }
          })), cF
        }(IF),
        sF = (cF, IF, KF, sF) => {
          FF.setBlockNoMulti(cF, IF, KF, sF, !0)
        };
      FF.client.gameRecorder.isCapturing() ? (0, eF.nb)(KF, (0, eF.mb)(KF), sF) : FF.Nk.NG.Qq(KF, {
        m_: sF,
        isHookId: cF => FF.blockChangeHasHooks(cF),
        watched: () => function(FF, cF, IF) {
          const KF = [],
            sF = (FF, cF, IF) => {
              KF.push(FF, cF, IF)
            },
            AF = new Set;
          for (let uF = 0; uF < IF.length; uF += eF.f)
            for (let cF = (0, MF.I)(IF[uF]); cF <= (0, MF.I)(IF[uF + 3]); cF++)
              for (let KF = (0, MF.I)(IF[uF + 1]); KF <= (0, MF.I)(IF[uF + 4]); KF++)
                for (let iF = (0, MF.I)(IF[uF + 2]); iF <= (0, MF.I)(IF[uF + 5]); iF++) {
                  const IF = `${cF}|${KF}|${iF}`;
                  AF.has(IF) || (AF.add(IF), FF.blockDataOwner.forEachDataCell(cF, KF, iF, sF))
                }
          return cF.forEachCell(sF), Int32Array.from(KF)
        }(FF, cF, KF)
      }), FF.Nk.eKF()
    }

    function LF(FF) {
      FF.YAF = new Set, FF.JAF = new Set, FF.zAF = new Set, FF.SAF = new Set, FF.BAF = [], FF.VAF = [], FF.L_ = new Set, FF.Qc = [], FF.x_ = []
    }
    class CF {
      constructor(FF) {
        this.Nk = FF
      }
      register(FF) {
        const cF = this.Nk,
          IF = (0, bF.d)();
        FF.vB(oF.T, (FF => {
          cF.NG.YAF.add(FF), cF.NG.JAF.delete(FF)
        })), FF.vB(oF.$, (FF => {
          cF.NG.JAF.add(FF), cF.NG.YAF.delete(FF)
        })), FF.vB(oF.ce, (FF => {
          cF.NG.JAF.delete(FF), cF.NG.YAF.delete(FF)
        })), FF.vB(oF.X, (FF => {
          cF.NG.zAF.add(FF), cF.NG.SAF.delete(FF)
        })), FF.vB(oF.hb, (FF => {
          cF.NG.SAF.add(FF), cF.NG.zAF.delete(FF)
        })), FF.vB(oF.ie, (FF => {
          cF.NG.SAF.delete(FF), cF.NG.zAF.delete(FF)
        })), FF.vB(oF.W, (FF => {
          (0, GF.eb)(FF, cF.NG.VAF), (0, GF.eb)(FF, cF.NG.BAF), cF.NG.BAF.push(FF)
        })), FF.vB(oF.db, (FF => {
          (0, GF.eb)(FF, cF.NG.BAF), (0, GF.eb)(FF, cF.NG.VAF), cF.NG.VAF.push(FF)
        })), FF.vB(oF.ge, (FF => {
          (0, GF.eb)(FF, cF.NG.BAF), (0, GF.eb)(FF, cF.NG.VAF)
        })), FF.vB(oF.Qf, (FF => {
          let {
            Ls: IF,
            Cs: KF
          } = FF;
          KF ? cF.NG.L_.delete(IF) : cF.NG.L_.add(IF)
        })), FF.vB(oF.Nf, (FF => {
          let {
            Qc: KF,
            Yc: sF
          } = FF;
          IF.updateWalkThroughRect(cF.lN, KF, sF)
        })), (0, KF.onGameResetOnce)((() => {
          LF(cF.NG)
        })), FF.vB(oF.cc, (FF => {
          pF.b.applyServerUpdate(FF)
        })), FF.vB(oF.mb, (FF => {
          IF.applyServerBlocks((() => {
            ! function(FF, cF) {
              for (const {
                  FI: IF,
                  cI: KF
                }
                of cF) {
                const cF = fF.d[KF];
                if (cF) {
                  const {
                    compX: KF,
                    compY: sF,
                    compZ: AF,
                    mainMultiblock: uF
                  } = cF;
                  FF.IJ(IF[0] - KF, IF[1] - sF, IF[2] - AF, uF)
                }
              }
              for (const {
                  FI: IF,
                  cI: KF,
                  II: sF
                }
                of cF) FF.setBlockNoMulti(IF[0], IF[1], IF[2], KF, !0), FF.blockDataOwner.setBlockData(IF[0], IF[1], IF[2], null === sF ? void 0 : JSON.parse(sF)), FF.blockAdded(IF[0], IF[1], IF[2], KF)
            }(IF, FF)
          })), JF.k.YG("changeBlockFail", FF), JF.k.YG("blockChangeRefused"), IF.client.triggerGameCallback("onChangeBlockFail", FF), JF.k.YG("EditBoard", {
            pos: null
          }), JF.k.YG("EditCodeBlock", {
            pos: null,
            canChangePos: null
          })
        }));
        const sF = FF => {
          IF.applyServerBlocks((() => {
            DF(IF, pF.b, FF)
          }))
        };
        FF.vB(oF.Eb, sF), FF.vB(oF.Wb, sF), FF.vB(oF.Ff, (FF => {
          let {
            uu: cF,
            iu: KF
          } = FF;
          if (IF.bFF(cF[0], cF[1], cF[2])) {
            const FF = (0, bF.d)().kS(cF[0], cF[1], cF[2]);
            (0, bF.d)().updateMailboxContents(cF[0], cF[1], cF[2], FF, KF)
          }
        })), FF.vB(oF.Fe, (FF => {
          let {
            pos: cF,
            data: KF
          } = FF;
          IF.blockDataOwner.setBlockData(cF[0], cF[1], cF[2], KF), IF.blockAdded(cF[0], cF[1], cF[2], IF.kS(cF[0], cF[1], cF[2]))
        }))
      }
    }
    var xF = IF(40131),
      aF = IF(39357),
      qF = IF(41042),
      PF = IF(40907),
      TF = IF(41064);
    class dF {
      constructor(FF, cF) {
        this.Nk = FF, this.setUpQueuedEntity = cF
      }
      register(FF) {
        const cF = this.Nk,
          IF = (0, bF.d)();
        FF.vB(oF.P, (FF => {
          let {
            es: cF,
            Ds: IF
          } = FF;
          this.setUpQueuedEntity(cF), cF = (0, aF.b)(cF), (0, bF.d)().client.gameRecorder.recordBulletShot(cF, IF), JF.k.YG(`bulletShot|${cF}`, {
            bulletDirections: IF
          })
        })), FF.vB(oF.fc, (FF => {
          let {
            ps: cF,
            Ms: IF
          } = FF;
          JF.k.YG("damagedByOtherPlayer", {
            ps: cF,
            direction: IF
          }, !0)
        })), FF.vB(oF.Dd, (FF => {
          JF.k.YG("playerKilled", FF, !0), (0, aF.h)(FF.killerEId) && !(0, aF.h)(FF.deadEId) && JF.k.YG("sessionReplayPlayerKill", {
            killstreak: FF.killstreak
          }), (0, bF.d)().client.gameRecorder.recordPlayerKilled(FF.deadEId, FF.killerEId, FF.withItem, FF.killstreak)
        })), FF.vB(oF.Lb, (FF => {
          JF.k.YG("customKillfeed", FF, !0), (0, bF.d)().client.gameRecorder.recordCustomKillfeed(FF.killer, FF.victim, FF.withItem)
        })), FF.vB(oF.Md, (FF => {
          let {
            UI: IF,
            hI: KF
          } = FF;
          this.setUpQueuedEntity(IF);
          const sF = cF.dD.nsF(IF);
          null !== sF && void 0 !== sF && sF.isGun() && sF.reload(Date.now(), KF)
        })), FF.vB(oF.Ae, (FF => {
          let {
            Ss: IF,
            Vs: KF
          } = FF;
          const sF = KF ? (0, TF.f)(cF, KF) : void 0;
          JF.k.YG("sendHitmarker", {
            Ss: IF,
            screenPos: sF
          }, !0)
        })), FF.vB(oF.Nc, (FF => {
          let {
            vs: KF,
            FA: sF,
            IA: AF,
            KA: uF,
            sA: iF,
            AA: bF,
            uA: oF
          } = FF;
          this.setUpQueuedEntity(KF), KF = (0, aF.b)(KF);
          const rF = cF.dD.ysF(KF);
          if (rF && (rF.lastHurtTime = performance.now()), (0, qF.playRigHurt)(cF, KF, bF), JF.k.YG("lifeformHurt", {
              eId: KF,
              uA: oF
            }), sF) {
            const FF = (0, TF.f)(cF, sF.Vs);
            JF.k.YG("yourAttackHit", {
              Ss: uF,
              screenPos: FF,
              hitSelf: KF === cF.lN
            })
          }
          KF === cF.lN && (IF.shakePlayerCamera(KF, iF / 40, 200), JF.k.YG("closeShopOnDamaged", null), JF.k.YG("damagedByOtherPlayer", {
            ps: null,
            direction: bF,
            sA: iF
          }, !0));
          const GF = cF.dD.VV(KF);
          if (GF && (AF || uF)) {
            const FF = [GF[0], GF[1] + 1, GF[2]];
            AF && (0, PF.k)(cF, PF.w, FF, 15), uF && (0, PF.k)(cF, PF.r, FF, 10)
          }
        })), FF.vB(oF.Jc, (FF => {
          let {
            aA: IF,
            qA: KF,
            PA: sF
          } = FF;
          (0, xF.e)(cF).setHealthFrac((0, aF.b)(IF), sF), JF.k.YG("lifeformHealthChanged", {
            eId: (0, aF.b)(IF),
            qA: KF,
            PA: sF
          })
        })), FF.vB(oF.L, (FF => {
          let {
            tF: IF,
            RF: KF
          } = FF;
          (0, bF.d)().playerAttacked(cF.lN, IF, KF)
        })), FF.vB(oF.qb, (() => {
          const FF = cF.dD.nsF(cF.lN);
          null !== FF && void 0 !== FF && FF.isChargeable() && FF.finishCharging(!1, Date.now())
        })), FF.vB(oF.Ob, (FF => {
          let {
            LF: cF,
            CF: IF,
            xF: KF,
            eA: sF,
            DA: AF,
            LA: uF
          } = FF;
          cF = (0, aF.b)(cF), (0, bF.d)().client.updateEffect(cF, IF, {
            displayName: KF,
            icon: sF,
            duration: AF,
            level: uF
          })
        })), FF.vB(oF.Pd, (FF => {
          let {
            LF: cF,
            CF: IF
          } = FF;
          cF = (0, aF.b)(cF), (0, bF.d)().client.removeEffect(cF, IF)
        })), FF.vB(oF.Cf, (FF => {
          JF.k.YG("ttbEffectMultiplier", FF)
        }))
      }
    }
    var XF = IF(42013),
      yF = IF(40123),
      lF = IF(3320),
      HF = IF(41082),
      OF = IF(39339),
      UF = IF(39344),
      hF = IF(40053),
      mF = IF(40156),
      nF = IF(41085),
      ZF = IF(42016);
    class jF {
      constructor(FF, cF) {
        this.Nk = FF, this.setUpQueuedEntity = cF
      }
      register(FF) {
        const cF = this.Nk,
          IF = (0, bF.d)();
        FF.vB(oF.ad, (FF => {
          let {
            eId: IF,
            settings: KF
          } = FF;
          (0, mF.f)(IF);
          for (const cF in KF)(0, mF.d)(IF, cF, KF[cF]);
          if ("canSee" in KF && cF.dD.lKF(IF, "hidingMeshManager")) {
            const FF = cF.dD.getState(IF, "hidingMeshManager");
            FF.canSee = (0, nF.c)("canSee", KF.canSee), FF._forceUpdate = !0
          }
        })), FF.vB(oF.F, (FF => {
          let {
            FF: IF,
            cF: KF,
            animationScript: sF,
            IF: AF,
            KF: uF,
            sF: iF,
            AF: oF
          } = FF;
          IF = (0, aF.b)(IF);
          const rF = null === sF && null !== iF ? (0, XF.f)(iF, oF) : sF;
          (0, bF.d)().client.gameRecorder.recordAnimateEntity(IF, KF, rF, AF, uF), (0, xF.e)(cF).animations.animateEntity(IF, KF, sF, AF, uF, iF, oF), null !== sF || IF === cF.lN && KF === yF.e.Emote && (0, bF.d)().client.cameraController.endTemporaryThirdPerson()
        })), FF.vB(oF.xe, (FF => {
          (0, ZF.b)(FF)
        })), FF.vB(oF.Cd, (FF => {
          for (const cF of FF)(0, HF.w)(cF);
          JF.k.YG("playerCosmeticsUpdated", FF, !0)
        })), FF.vB(oF.H, (FF => {
          for (const IF of FF)(0, hF.g)(cF, IF)
        })), FF.vB(oF.dd, (FF => {
          (0, PF.n)(cF, (0, GF.u)(FF))
        })), FF.vB(oF.fd, (FF => {
          lF.c[FF.ws] ? (0, PF.n)(cF, {
            ...lF.c[FF.ws],
            pos1: FF.pos1,
            pos2: FF.pos2
          }) : console.error(`Unknown preset id: ${FF.ws}`)
        })), FF.vB(oF.Ad, (FF => {
          var cF, IF;
          let {
            wA: KF,
            EA: sF,
            gA: AF,
            WA: uF
          } = FF, {
            Fu: iF,
            cu: oF
          } = null !== uF && void 0 !== uF ? uF : {};
          const {
            vA: rF
          } = null !== uF && void 0 !== uF ? uF : {};
          iF = null !== (cF = iF) && void 0 !== cF ? cF : void 0, oF = null !== (IF = oF) && void 0 !== IF ? IF : void 0, "string" === typeof rF && this.setUpQueuedEntity(rF), (0, bF.d)().client.gameRecorder.recordPlaySound(KF, sF, AF, uF), OF.c.play((0, UF.h)(KF), sF, rF, iF, oF).rate(AF)
        })), FF.vB(oF.If, (FF => {
          for (const cF in FF) {
            const KF = FF[cF];
            for (const FF in KF) IF.client.meshCreator.handleParticleSystemUpdate(cF, FF, KF[FF])
          }
        }))
      }
    }
    var NF = IF(40780),
      wF = IF(40750);
    class EF {
      constructor(FF) {
        this.Nk = FF
      }
      register(FF) {
        const cF = this.Nk,
          IF = (0, bF.d)();

        function KF() {
          return cF.dD.psF(cF.lN)
        }
        FF.vB(oF.vc, (FF => {
          let {
            xs: IF,
            qs: KF,
            Ps: sF,
            Ts: AF,
            ds: uF,
            Xs: iF,
            ys: bF,
            ls: oF,
            Hs: rF
          } = FF;
          if (!cF.dD.lKF(IF, "itemState")) return void(0, NF.i)(cF, IF, [uF, iF, bF], KF, {
            amount: sF,
            attributes: JSON.parse(AF),
            ls: oF,
            size: rF
          });
          const GF = cF.dD.getState(IF, "itemState");
          GF.amount = sF, GF.ls = oF, GF.creationTime = Date.now(), (0, wF.setServerPosition)(cF.dD.getState(IF, "smoothToServerPos"), uF, iF, bF)
        })), FF.vB(oF.ib, (FF => {
          (0, xF.e)(cF).setCantPickUp(FF, !0), cF.dD.lKF(FF, "itemState") && (cF.dD.getState(FF, "itemState").ls = !0)
        })), FF.vB(oF.be, (FF => {
          (0, xF.e)(cF).setCantPickUp(FF, !1), cF.dD.lKF(FF, "itemState") && (cF.dD.getState(FF, "itemState").ls = !1)
        })), FF.vB(oF.td, (FF => {
          let {
            pickUpItems: cF,
            pickUpAckSeq: IF
          } = FF;
          for (const {
              name: sF,
              amount: AF,
              attributes: uF
            }
            of cF) KF().pickUpItem({
            name: sF,
            amount: AF,
            typeObj: NF.s[sF],
            attributes: uF
          });
          (0, bF.d)().client.inventoryPrediction.serverChangeApplied(IF)
        })), FF.vB(oF.Ye, (FF => {
          let {
            index: IF,
            name: KF,
            amount: sF,
            attributes: AF,
            setSlotAckSeq: uF
          } = FF;
          const iF = cF.dD.fsF(cF.lN);
          (IF < iF.playerInventory.numSlots || iF.uc || iF.inCreative) && iF.setItemSlot(IF, KF, sF, AF), (0, bF.d)().client.inventoryPrediction.serverChangeApplied(uF)
        })), FF.vB(oF.rc, (FF => {
          (0, bF.d)().client.inventoryPrediction.acknowledge(FF)
        })), FF.vB(oF.D, (FF => {
          let {
            Iu: cF,
            Ku: IF,
            su: KF,
            Au: sF
          } = FF;
          (0, bF.d)().client.itemDropPrediction.onActionItemDrops(cF, IF, KF, sF)
        })), FF.vB(oF.Cb, (FF => {
          KF().clearInventory(), (0, bF.d)().client.inventoryPrediction.serverChangeApplied(FF)
        })), FF.vB(oF.af, (FF => {
          JF.k.YG("setSelectedInventorySlotI", FF, !0)
        })), FF.vB(oF.wb, (FF => {
          let {
            Mc: IF,
            Dc: KF,
            Lc: sF,
            Cc: AF,
            xc: uF,
            qc: iF,
            Pc: oF,
            Tc: rF
          } = FF;
          const GF = cF.dD.fsF(cF.lN);
          if (iF) {
            const {
              Ac: FF,
              kc: cF
            } = rF;
            return (0, bF.d)().client.inventoryPrediction.EIF(cF, (() => {
              GF.chestRefreshed(KF, sF, AF, oF, FF)
            })) && JF.k.YG("chestToggleFromServer", !1, !0), void JF.k.YG("chestRefreshedFromServer")
          }(IF || GF.uc) && (IF ? (GF.chestOpened(KF, sF, AF, uF, oF), null !== uF && (0, bF.d)().client.ironChestPasskeyCache.onChestOpened(AF, uF)) : GF.chestClosed(), JF.k.YG("chestToggleFromServer", IF, !0))
        })), FF.vB(oF.Nb, (FF => {
          let {
            craftingRecipeItemName: KF,
            recipesForItem: sF
          } = FF;
          KF ? IF.craftingManager.editRecipesForPlayer(cF.lN, KF, sF) : IF.craftingManager.resetAllPlayerRecipes(cF.lN), JF.k.YG("craftingRecipesEdited", {
            itemName: KF,
            recipesForItem: sF
          })
        })), FF.vB(oF.Vd, (FF => {
          let {
            Ys: cF,
            zs: IF,
            Bs: sF
          } = FF;
          KF().removeItemName(cF, IF), (0, bF.d)().client.inventoryPrediction.serverChangeApplied(sF)
        })), FF.vB(oF.Td, (FF => {
          let {
            Es: KF
          } = FF;
          IF.craftingManager.removeRecipes(cF.lN, KF), JF.k.YG("craftingRecipesEdited", {
            itemName: KF,
            recipesForItem: []
          })
        }))
      }
    }
    var gF = IF(8275),
      WF = IF(40609),
      vF = IF(462),
      Fc = IF.n(vF),
      cc = IF(5848),
      Ic = IF(40680),
      Kc = IF(41241),
      sc = IF(40602);
    class Ac {
      constructor(FF, cF) {
        this.Nk = FF, this.setUpQueuedEntity = cF
      }
      register(FF) {
        const cF = this.Nk,
          IF = (0, bF.d)();
        FF.vB(oF.xf, (FF => {
          let {
            wF: IF,
            EF: sF,
            gF: AF,
            WF: uF
          } = FF;
          const iF = [sF, AF, uF];
          cF.dD.setPosition(cF.lN, iF), (0, KF.sendColyMessage)(oF.ih, {
            sb: IF,
            Ab: cc.f
          }), JF.k.YG("localPlayerTeleported", {
            pos: iF,
            isCorrection: !1
          })
        })), FF.vB(oF.nd, (FF => {
          let {
            BK: cF,
            JK: IF,
            SK: KF,
            VK: sF
          } = FF;
          this.setUpQueuedEntity(cF);
          const AF = [IF, KF, sF];
          JF.k.YG(`otherPlayerTeleported|${cF}`, {
            pos: AF
          })
        })), FF.vB(oF.Gd, (FF => {
          let {
            Xc: IF,
            yc: sF,
            lc: AF,
            Hc: uF,
            Oc: iF,
            Uc: bF,
            hc: rF,
            nc: GF,
            mc: kF,
            Nc: QF
          } = FF;
          const YF = [sF, AF, uF];
          cF.dD.setPosition(cF.lN, YF);
          const zF = cF.dD.csF(cF.lN),
            BF = cF.dD.P_(cF.lN);
          Fc().set(BF.Y_, 0, 0, 0), Fc().set(BF.B_, 0, 0, 0), Fc().set(BF.TB, iF, bF, rF), BF.J_(), zF._flying = null !== QF, QF ? (zF.flyAccel.wc = QF.wc, zF.flyAccel.Ec = QF.Ec) : zF.flyAccel.reset(), GF && zF.movementType === gF.m.GLIDING && (zF.Zc = GF.Zc, Fc().copy(zF.jc, GF.jc)), (0, KF.sendColyMessage)(oF.ih, {
            sb: IF,
            Ab: cc.f
          }), JF.k.YG("localPlayerTeleported", {
            pos: YF,
            isCorrection: !0
          })
        })), FF.vB(oF.ef, (FF => {
          let {
            vehicleEId: cF,
            overrides: IF
          } = FF;
          (0, bF.d)().applyRiddenVehicleSettingOverrides(cF, IF)
        })), FF.vB(oF.Lf, (FF => {
          let {
            uI: IF,
            iI: KF,
            bI: sF
          } = FF;
          const AF = cF.dD.csF(cF.lN).physicsState.type === gF.n.SLEEPING && IF === gF.n.DEFAULT;
          (0, bF.d)().updatePositionAndPhysics(cF.lN, {
            type: IF,
            tier: KF
          }, !0, sF), AF && (0, bF.d)().updateHeldVehicleStatus()
        })), FF.vB(oF.nb, (FF => {
          let {
            jA: IF,
            NA: KF
          } = FF;
          cF.dD.tsF(cF.lN).setPose(IF, KF)
        })), FF.vB(oF.Ie, (FF => {
          const {
            tG: IF,
            FAF: KF
          } = (0, WF.h)([FF[0], FF[1], FF[2]]);
          sc.e.setLookDirection(cF, IF, KF), (0, Ic.u)(IF, KF);
          const sF = cF.dD.tsF(cF.lN);
          sF && (sF.heading = IF)
        })), FF.vB(oF.Me, (FF => {
          IF.client.cameraController.setCameraZoom(FF)
        })), FF.vB(oF.jf, (FF => {
          let {
            CA: KF,
            xA: sF
          } = FF;
          IF.shakePlayerCamera(cF.lN, KF, sF)
        })), FF.vB(oF.zc, (FF => {
          cF.dD.tsF(cF.lN).jumpMultiplier.setMultiplierType("jumpEffectAmount", FF)
        })), (0, KF.onGameResetOnce)((() => {
          cF.dD.tsF(cF.lN).jumpMultiplier.setMultiplierType("jumpEffectAmount", 1)
        })), FF.vB(oF.G, (FF => {
          cF.dD.P_(cF.lN).applyImpulse(FF)
        })), FF.vB(oF.hf, (FF => {
          const IF = cF.dD.P_(cF.lN);
          Fc().set(IF.Y_, 0, 0, 0), Fc().set(IF.B_, 0, 0, 0), Fc().copy(IF.TB, FF), IF.J_()
        })), (0, KF.onGameResetOnce)((() => {
          (0, Kc.setFloatingYValue)(cF.dD.getState(cF.lN, "physics"), cF.dD.fFF(cF.lN), null)
        })), FF.vB(oF.Sb, (FF => {
          let {
            mI: IF,
            nI: KF,
            ZI: sF
          } = FF;
          const AF = (0, aF.b)(IF);
          if (AF === cF.lN) {
            const FF = cF.dD.fFF(cF.lN).position;
            sF ??= Math.floor(FF[1]) - 1, (0, Kc.setFloatingYValue)(cF.dD.getState(cF.lN, "physics"), cF.dD.fFF(cF.lN), KF ? sF : null)
          }(0, xF.e)(cF).setFloating(AF, KF, sF);
          const uF = cF.dD.getState(AF, "floating");
          uF && (uF.isFloating = KF, uF.ZI = KF ? sF : null)
        }))
      }
    }

    function uc(FF, cF, IF, KF, sF) {
      let AF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!FF.dD.RsF(FF.lN)) return console.log("Got resync inven but don't have inven component"), void cF.acknowledge(KF);
      AF && console.error("Had to sync inven"), cF.EIF(KF, sF) && IF.YG("chestToggleFromServer", !1, !0), IF.YG("syncedInvenFromServer")
    }
    var ic = IF(42031),
      bc = IF(10940),
      oc = IF(42036),
      rc = IF(2338);
    var Gc = IF(5832);

    function kc(FF) {
      const cF = FF.NG;
      let IF = 0,
        sF = -1,
        uF = -1 / 0,
        iF = null,
        bF = !0;
      const rF = () => {
        if (++IF % 10 !== 0) return;
        const rF = (0, KF.getLastReceivedPacketId)();
        if (rF <= sF) return;
        const [GF, kF, QF] = FF.dD.VV(FF.lN), YF = ! function(FF) {
          var cF;
          let IF = null === (cF = FF.dD.sAF(FF.lN)) || void 0 === cF ? void 0 : cF.qY;
          if (void 0 === IF) return !1;
          const KF = new Set;
          for (; void 0 !== IF && !KF.has(IF);) {
            var sF;
            KF.add(IF);
            const cF = FF.dD.getState(IF, "smoothToServerPos"),
              AF = Array.isArray(cF) ? null : null === cF || void 0 === cF ? void 0 : cF.serverPosition;
            if (AF) {
              const cF = FF.dD.VV(IF);
              if (Math.abs(cF[0] - AF[0]) > 10 || Math.abs(cF[1] - AF[1]) > 10 || Math.abs(cF[2] - AF[2]) > 10) return !0
            }
            IF = null === (sF = FF.dD.sAF(IF)) || void 0 === sF ? void 0 : sF.qY
          }
          return !1
        }(FF) && function(FF, cF, IF, KF) {
          const sF = AF.g.qG;
          for (let AF = 0; AF < FF.length; AF++) {
            const uF = FF[AF];
            if (!(0, Gc.h)(cF, IF, KF, uF[0] * sF, uF[1] * sF, uF[2] * sF)) return !1
          }
          return !0
        }(cF.SB.pG, GF, kF, QF), zF = null === iF || Math.abs(GF - iF[0]) > 8 || Math.abs(kF - iF[1]) > 8 || Math.abs(QF - iF[2]) > 8, BF = !bF || zF || performance.now() - uF >= 1e4;
        bF = YF, YF && BF && (sF = rF, uF = performance.now(), iF = [GF, kF, QF], (0, KF.sendColyMessage)(oF.Hg, {
          gu: rF
        }))
      };
      return FF.on("mG", rF), () => {
        FF.off("mG", rF)
      }
    }
    var Qc = IF(42045),
      Yc = IF(1775),
      zc = IF(4401),
      Bc = IF(2126),
      Jc = IF(4580),
      Sc = IF(6491);
    class Vc {
      constructor(FF, cF, IF) {
        this.Nk = FF, this.gameNameWithVariation = cF, this.connectionResume = IF, this.stopChunkReports = () => {}, this.replayResume = null
      }
      clearUiRequestsAndQTEs() {
        Sc.c.reset(), (0, ic.c)()
      }
      startChunkReports() {
        const FF = function(FF) {
            let cF = null,
              IF = -1 / 0,
              sF = null;
            const AF = () => {
                sF = null;
                const AF = Math.ceil(FF.lH[0]),
                  uF = Math.ceil(FF.lH[1]);
                cF && cF[0] === AF && cF[1] === uF || (cF = [AF, uF], IF = performance.now(), (0, KF.sendColyMessage)(oF.Fg, {
                  zi: AF,
                  Bi: uF
                }))
              },
              uF = () => {
                null === sF && (sF = setTimeout(AF, Math.max(0, IF + 250 - performance.now())))
              };
            return AF(), FF.on("addRemoveDistanceChanged", uF), () => {
              FF.off("addRemoveDistanceChanged", uF), null !== sF && (clearTimeout(sF), sF = null)
            }
          }(this.Nk.NG),
          cF = kc(this.Nk);
        this.stopChunkReports = () => {
          FF(), cF()
        }
      }
      restartChunkStreaming() {
        (0, Ic.j)(this.Nk, (0, bF.d)().recentChunkEdits.chunksEditedSince(this.connectionResume.getDroppedAt() - Qc.e)), this.startChunkReports()
      }
      register(FF) {
        const cF = this.Nk,
          IF = (0, bF.d)();
        FF.vB(oF.Zc, (FF => {
          SF.b.applyNewClientOptions(FF)
        })), FF.vB(oF.wd, (FF => {
          zc.d.onReceiveColyseusPing(FF)
        })), FF.vB(oF.Qe, (FF => {
          let {
            key: cF,
            value: IF
          } = FF;
          (0, VF.setCookie)(this.gameNameWithVariation, cF, IF)
        })), FF.vB(oF.Ue, (FF => {
          JF.k.YG("setDiscordReportKey", FF)
        })), (0, KF.onGameResetOnce)((() => {
          this.stopChunkReports()
        })), FF.vB(oF.kc, (sF => {
          const {
            aF: AF,
            qF: uF
          } = sF;
          if ((0, KF.setAdjustment)(uF), this.connectionResume.onInitialInfo(sF.PF, sF.TF), KF.offlineInputReplay.pR(sF.dF), this.connectionResume.isResuming()) {
            console.log("Resumed the connection as eId", AF);
            try {
              null === sF.XF && (0, bF.d)().client.inventoryPrediction.dropPending(), this.stopChunkReports(), LF(cF.NG), SF.b.apply({
                shopInfo: null,
                _shopVersion: rc.d
              });
              const IF = cF.dD.fsF(cF.lN);
              IF.uc && (IF.chestClosed(), JF.k.YG("chestToggleFromServer", !1, !0)), this.clearUiRequestsAndQTEs(), JF.k.YG("initInfoReceived", FF)
            } finally {
              const FF = null === sF.XF ? null : {
                sync: null,
                endSeq: null
              };
              this.replayResume = FF, this.connectionResume.onResumeInitialInfo(sF.XF, (() => {
                FF.endSeq = (0, bF.d)().client.inventoryPrediction.lastActionSeq
              })), null === FF && this.restartChunkStreaming()
            }
          } else console.log("Local client is eId", AF), JF.k.YG("sessionReplayJoinTicket", sF.UF), Bc.c.markAdmitted(), (0, Ic.m)(cF), JF.k.YG("loadingScreenState", "loadingPage:loadingWorld"), cF.yN = AF, cF.dD.lKF(cF.lN, cF.dD.names.entityName) && cF.dD.yE(cF.lN, cF.dD.names.entityName), (0, bF.d)().setEntityName(cF.yN, (0, bF.d)().getRawEntityName(cF.lN)), cF.cJ[cF.yN] = {}, cF.dD.XE(cF.lN, cF.dD.names.entityName), JF.k.YG("initInfoReceived", FF), this.startChunkReports(), IF.client.onServerConnectionFinalised()
        })), FF.vB(oF.ue, (() => {
          this.connectionResume.isResuming() ? this.connectionResume.onResumed((() => {
            const FF = this.replayResume;
            if (this.replayResume = null, !FF) return;
            this.restartChunkStreaming();
            const {
              inventoryPrediction: IF
            } = (0, bF.d)().client, {
              sync: sF
            } = FF, AF = new Set(KF.offlineInputReplay.takeDroppedActions());
            if (sF) {
              var uF;
              const KF = null !== (uF = FF.endSeq) && void 0 !== uF ? uF : IF.lastActionSeq;
              IF.forget((FF => FF > sF.kc && FF <= KF || AF.has(FF))), uc(cF, IF, JF.k, sF.kc, sF.load)
            } else IF.dropPending(), IF.askForSnapshot()
          })) : console.warn("ResumeComplete arrived without a resume")
        })), FF.vB(oF.rf, (FF => {
          let {
            sc: IF,
            Gc: KF,
            kc: sF
          } = FF;
          const {
            inventoryPrediction: AF
          } = (0, bF.d)().client, uF = () => {
            cF.dD.fsF(cF.lN).loadFromString(IF)
          };
          this.replayResume && (this.replayResume.sync = {
            kc: sF,
            load: uF
          }), uc(cF, AF, JF.k, sF, uF, KF)
        })), FF.vB(oF.Jd, (FF => {
          let {
            type: cF,
            location1: IF,
            location2: KF,
            location3: sF,
            score: AF
          } = FF;
          (0, Jc.logProgressionEvent)({
            type: cF,
            location1: IF,
            location2: KF,
            location3: sF,
            score: AF
          })
        })), FF.vB(oF.qe, (FF => {
          let {
            type: cF,
            resourceType: IF,
            amount: KF,
            category: sF,
            itemName: AF
          } = FF;
          (0, Jc.logResourceEvent)({
            type: cF,
            resourceType: IF,
            amount: KF,
            category: sF,
            itemName: AF
          })
        })), FF.vB(oF.Fc, (FF => {
          let {
            leaveEventType: cF,
            category: IF,
            subCategory: KF,
            value: sF
          } = FF;
          (0, Jc.updateLeaveValue)({
            leaveEventType: cF,
            category: IF,
            subCategory: KF,
            value: sF
          })
        })), FF.vB(oF.Kb, (FF => {
          let {
            cat1: cF,
            cat2: IF,
            cat3: KF,
            value: sF
          } = FF;
          (0, Jc.logCustomAnalyticsEvent)({
            cat1: cF,
            cat2: IF,
            cat3: KF,
            value: sF
          })
        })), FF.vB(oF.Cc, (FF => {
          (0, bF.d)().client.leaveGameUnwanted({
            reason: (0, bc.c)(FF),
            requiresRefresh: !1,
            canReconnect: !1,
            automaticallyReconnect: !1
          }), (0, Yc.navigatePreserveSearch)("/")
        })), FF.vB(oF.De, (FF => {
          JF.k.YG("serverUpdating", Date.now() + FF, !0)
        })), FF.vB(oF.Xc, oc.d), FF.vB(oF.Pc, (FF => {
          console.error(`[logErrorToConsole]: ${FF}`)
        }))
      }
    }
    var tc = IF(42050),
      Rc = IF(42057),
      pc = IF(759),
      fc = IF(39833),
      Mc = IF(3751),
      ec = IF(5420);
    class Dc {
      constructor(FF, cF) {
        this.Nk = FF, this.clientApi = cF
      }
      register(FF) {
        const cF = this.Nk,
          IF = (0, bF.d)();
        FF.vB(oF.vb, (FF => {
          let {
            chatMsgId: cF,
            worldCodeLineId: IF,
            content: KF,
            chatterEId: sF,
            chatterObjectsToReplay: AF
          } = FF;
          JF.k.YG("chat", {
            serverChatMsgId: cF,
            worldCodeLineId: IF,
            content: KF,
            chatterEId: sF,
            chatterObjectsToReplay: AF
          }, !0)
        })), FF.vB(oF.tb, (FF => {
          let {
            chatMsgId: cF
          } = FF;
          JF.k.YG("chatRemoved", cF, !0)
        })), FF.vB(oF.Af, (FF => {
          JF.k.YG("TopRightHelper", FF, !0)
        })), FF.vB(oF.uf, (FF => {
          (0, tc.c)(FF)
        })), FF.vB(oF.Ec, (FF => {
          let {
            category: cF,
            timeframe: IF,
            data: KF
          } = FF;
          JF.k.YG("leaderboardResponse", {
            category: cF,
            timeframe: IF,
            data: KF
          })
        })), FF.vB(oF.nf, (() => {
          JF.k.YG("showShopTutorial", null, !0)
        })), FF.vB(oF.Id, (FF => {
          JF.k.YG("progressBarUpdate", FF, !0)
        })), FF.vB(oF.oc, (FF => {
          JF.k.YG("middleScreenBarInitiate", {
            duration: FF.iA,
            bA: FF.bA,
            horizBarRemOffset: FF.oA
          }, !0)
        })), FF.vB(oF.Xd, (() => {
          JF.k.YG("middleScreenBarRemove", !0)
        })), FF.vB(oF.Te, (FF => {
          let {
            id: cF,
            position: IF,
            style: KF,
            gc: sF,
            vc: AF
          } = FF;
          JF.k.YG("setDirectionArrow", {
            id: cF,
            position: IF,
            style: KF,
            text: (0, oF.v)(sF),
            vc: AF
          }, !0)
        })), FF.vB(oF.zb, (FF => {
          let {
            id: cF
          } = FF;
          JF.k.YG("clearDirectionArrow", {
            id: cF
          }, !0)
        })), FF.vB(oF.Gb, (FF => {
          (0, ec.onCosmeticPackGranted)(FF)
        })), FF.vB(oF.id, (FF => {
          let {
            id: cF,
            oI: IF
          } = FF;
          const {
            type: sF,
            params: AF
          } = (0, Rc.g)(IF), uF = {
            ...AF
          };
          for (const KF of Rc.d) KF in uF && uF[KF] && (uF[KF] = (0, oF.v)(uF[KF]));
          Sc.c.queueQTE(cF, sF, uF).getResult().then((FF => {
            "boolean" === typeof FF && (0, KF.sendColyMessage)(oF.Qi, {
              qteId: cF,
              qteResponse: FF
            })
          }))
        })), FF.vB(oF.Yd, (FF => {
          Sc.c.cancelQTE(FF)
        })), (0, KF.onGameResetOnce)((() => {
          Sc.c.reset()
        })), FF.vB(oF.kd, (FF => {
          let {
            id: cF,
            clientParameters: IF
          } = FF;
          (0, ic.d)(cF, IF)
        })), FF.vB(oF.ae, (FF => {
          (0, ic.f)(FF)
        })), FF.vB(oF.Ef, (FF => {
          let {
            text: cF,
            id: IF,
            destructive: sF
          } = FF;
          (0, ic.h)(IF, cF, sF, (FF => {
            (0, KF.sendColyMessage)(oF.jk, {
              ub: IF,
              ib: FF,
              bb: 5
            })
          }))
        })), FF.vB(oF.qd, (FF => {
          let {
            info: cF
          } = FF;
          JF.k.YG("overShopInfo", cF, !0)
        })), FF.vB(oF._b, (FF => {
          let {
            zc: IF,
            Bc: KF
          } = FF;
          this.clientApi.openShop(cF.lN, IF, KF)
        })), FF.vB(oF.Zb, (FF => {
          let {
            pF: cF,
            eF: IF,
            DF: KF
          } = FF;
          JF.k.YG("flyingMiddleMessage", {
            content: (0, oF.v)(cF),
            eF: IF,
            DF: KF
          }, !0)
        })), FF.vB(oF.Rf, (FF => {
          const cF = FF === pc.g ? null : {
            message: `Currently loaded as variation: ${FF}`,
            type: "Warning"
          };
          JF.k.YG("showPermanentBottomMessage", cF, !0)
        })), FF.vB(oF.bc, (FF => {
          let {
            messageType: cF,
            data: KF
          } = FF;
          (0, fc.g)(cF) ? (0, fc.e)(cF, KF) : ("freeCamPerms" === cF && IF.client.freeCameraController.setPerms(KF.key, KF.value), IF.client.triggerGameCallback("onReceivedMessageFromServer", cF, KF))
        })), FF.vB(oF.Db, Mc.l)
      }
    }
    class Lc {
      constructor(FF, cF, IF, KF) {
        this.gameNameWithVariation = FF, this.Nk = IF, this.connectionResume = KF, this.stateReplicationHandler = void 0, this.stateReplicationHandler = new RF.c(cF, this.Nk)
      }
      setupStateReplicationHandlers() {
        this.stateReplicationHandler.setup(), (0, KF.onGameResetOnce)((() => {
          this.stateReplicationHandler.dispose()
        }))
      }
      lkF(FF) {
        this.stateReplicationHandler.dispose(), this.stateReplicationHandler = new RF.c(FF, this.Nk), this.stateReplicationHandler.setup()
      }
      setupOnMessageListeners(FF, cF) {
        const IF = this.Nk,
          KF = FF => {
            this.stateReplicationHandler.setUpIfQueued(FF)
          };
        new Vc(IF, this.gameNameWithVariation, this.connectionResume).register(FF), new CF(IF).register(FF), new EF(IF).register(FF), new dF(IF, KF).register(FF), new jF(IF, KF).register(FF), new Dc(IF, cF).register(FF), new Ac(IF, KF).register(FF)
      }
    }
    window.addEventListener("beforeunload", (() => {}));
    var Cc = IF(42064),
      xc = IF(42069),
      ac = IF(1048),
      qc = IF(2065);
    class Pc {
      constructor(FF, cF, IF, KF) {
        this.msgHandler = IF, this.listener = KF, this.session = void 0, this.attachedRoom = null, this.detachRoomListeners = null, this.suspended = !1, this.droppedAt = 0, this.session = new Cc.d({
          reconnect: FF,
          isLive: () => KF.isLive(),
          onReconnected: FF => {
            this.resumeOnRoom(FF)
          },
          onGaveUp: (FF, cF) => {
            KF.onGaveUp(FF, cF)
          },
          freeze: cF,
          releaseSeat: cF => {
            FF(cF).then((FF => {
              FF.leave(!0)
            }), (FF => {
              console.warn("Couldn't release the held seat of a game left while reconnecting", FF)
            }))
          }
        })
      }
      onInitialInfo(FF, cF) {
        this.session.onInitialInfo(FF, cF)
      }
      isResuming() {
        return this.session.isResuming()
      }
      getDroppedAt() {
        return this.droppedAt
      }
      onResumeInitialInfo(FF, cF) {
        if (this.session.onResuming(), null === FF) {
          try {
            (0, bF.d)().client.itemDropPrediction.reset()
          } catch (IF) {
            console.error("Error dropping the item drop predictions on resuming", IF)
          }
          return KF.offlineInputReplay.discard(), void this.setSuspended(!1)
        }(0, bF.d)().client.itemDropPrediction.onResumeReplayOffered(), KF.offlineInputReplay.replayFrom(FF.lF, cF)
      }
      onResumed(FF) {
        this.setSuspended(!1), (0, KF.resendBeacons)();
        try {
          FF()
        } catch (cF) {
          console.error("Error completing the resume", cF)
        } finally {
          this.session.onResumed()
        }
      }
      attachRoom(FF) {
        const cF = (0, ac.onVisitSessionGameServerConnected)((() => FF.connection.isOpen));
        FF.RV(cF);
        const IF = new xc.b((() => {
          this.session.canHoldSeat() && this.listener.isLive() && (console.warn("The game server went silent, reconnecting"), this.onConnectionDropped(FF, "silent"), FF.leave(!1))
        }));
        FF.onStateChange((() => {
          IF.heard()
        }));
        const KF = cF => {
          cF.persisted || FF.leave(!0)
        };
        window.addEventListener("pagehide", KF), FF.RV(((cF, IF) => {
          if (FF === this.attachedRoom && this.listener.isLive()) return (0, AF.k)(cF) && this.session.canHoldSeat() ? (console.warn(`Connection to the game server dropped with code ${cF}, reconnecting`), this.listener.onDropped(cF, IF), void this.onConnectionDropped(FF, String(cF))) : void this.listener.onRoomLeft(cF, IF)
        })), this.attachedRoom = FF, this.detachRoomListeners = () => {
          cF(), IF.dispose(), window.removeEventListener("pagehide", KF)
        }
      }
      dispose() {
        this.detachRoom(), this.session.leave(), this.setSuspended(!1)
      }
      setSuspended(FF) {
        FF !== this.suspended && (this.suspended = FF, (0, KF.setConnectionSuspended)(FF), (0, bF.d)().client.itemDropPrediction.setSuspended(FF))
      }
      detachRoom() {
        var FF;
        null === (FF = this.detachRoomListeners) || void 0 === FF || FF.call(this), this.detachRoomListeners = null, this.attachedRoom = null
      }
      onConnectionDropped(FF, cF) {
        (0, qc.reportClientError)("disconnect", "Left room", cF), this.isResuming() || (this.droppedAt = Date.now()), this.detachRoom(), KF.offlineInputReplay.onConnectionLost(), this.setSuspended(!0), this.session.onConnectionLost(FF.reconnectionToken)
      }
      resumeOnRoom(FF) {
        if (!this.listener.isLive()) return console.warn("Left the game while reconnecting, leaving the resumed room"), FF.leave(!0), void this.dispose();
        console.log("Reconnected to the game server, waiting for the game to resume"), (0, ZF.q)(), KF.offlineInputReplay.onConnectionReplaced(), this.msgHandler.lkF(FF), this.listener.onReconnected(FF), this.attachRoom(FF)
      }
    }
    var Tc = IF(2795),
      dc = IF(2797),
      Xc = IF(1582),
      yc = IF(1509),
      lc = IF(6098),
      Hc = IF(4970),
      Oc = IF(1516),
      Uc = IF(40715),
      hc = IF(42074),
      mc = IF(10942),
      nc = IF(42079),
      Zc = IF(1413),
      jc = IF(8304),
      Nc = IF(39103),
      wc = IF(2012),
      Ec = IF(4406),
      gc = IF(1584),
      Wc = IF(1756);

    function vc(FF) {
      var cF, IF;
      if ("object" !== typeof FF || null === FF) return {
        errType: typeof FF
      };
      const KF = FF;
      return {
        errType: null !== (cF = null === (IF = FF.constructor) || void 0 === IF ? void 0 : IF.name) && void 0 !== cF ? cF : "",
        errName: "string" === typeof KF.name ? KF.name : "",
        eventType: "string" === typeof KF.type ? KF.type : "",
        errStack: "string" === typeof KF.stack ? KF.stack.split("\n").slice(1).join(" | ") : ""
      }
    }

    function FI(FF) {
      if ("undefined" !== typeof ProgressEvent && FF instanceof ProgressEvent) return !0;
      if (!(FF instanceof Error)) return !1;
      const cF = FF.code;
      return "ServerError" === FF.name && void 0 === cF || "AbortError" === FF.name || "seat reservation expired." === FF.message || "early_leave" === FF.message
    }(0, zF.l)((FF => {
      (0, qc.reportClientError)("wasm_net", FF)
    }));
    let cI = !0;

    function II() {
      cI = !1
    }
    class KI {
      constructor(FF) {
        this.gameNameWithVariation = void 0, this.lobbyName = void 0, this.colyClient = void 0, this.userContext = void 0, this.joinedAt = null, this.joinAdHold = !1, this.checkSendPath = () => {}, this.Nk = void 0, this.connectionResume = void 0, this.incomingMsgInitialisor = void 0, this.gameNameWithVariation = FF.gameNameWithVariation, this.lobbyName = FF.lobbyName, this.colyClient = FF.colyClient, this.userContext = FF.userContext
      }
      async connectToServer(FF, cF, IF) {
        SF.b.reset(), FF.cJ = {
          [FF.lN]: {}
        }, FF.yN = void 0, (0, ZF.q)(), (0, bF.d)().removeAllEntityNames(), (0, bF.d)().setEntityName(FF.lN, this.userContext.getPlayerName()), (0, Xc.s)({
          lobbyName: this.lobbyName
        }), console.log("Waiting for clientConnection passed promise to resolve"), this.joinAdHold = (0, wc.c)(), console.log("joining server with game", this.gameNameWithVariation, "lobbyName", this.lobbyName);
        const uF = performance.now();
        IF.aborted || (0, yc.D)("wasm_core_ready", uF);
        const iF = (0, nc.g)(this.userContext, (() => {
          const {
            roomName: KF,
            joinOptions: sF
          } = (0, tF.g)(this.userContext, this.gameNameWithVariation, this.lobbyName, cF, (FF => Hc.b.isUsingCustomGameTexturePack(FF)));
          return sF.joinAdHold = this.joinAdHold, sF.renderBackend = (0, Ec.d)(FF.UG), (0, gc.j)((() => (0, Ec.d)(FF.UG))), (0, hc.d)((() => this.colyClient.joinOrCreateUntil(IF, KF, sF)), IF)
        }));
        return JF.k.YG("loadingScreenState", "loadingPage:joiningLobby"), await iF.then((cF => {
          if (this.joinedAt = performance.now(), (0, yc.D)("wasm_joined", this.joinedAt), this.Nk = FF, this.joinAdHold) {
            const FF = (0, wc.p)((() => {
              cF.send(sF.e), (0, yc.z)(), Bc.c.markJoinAdEnded()
            }));
            cF.RV(FF), (0, KF.onGameResetOnce)(FF)
          }
          const IF = new BF(cF);
          this.connectionResume = new Pc((FF => this.colyClient.reconnect(FF)), (cF => {
            FF.DH(cF)
          }), IF, {
            isLive: () => (0, bF.d)().client.getMsgHandler() === IF,
            onDropped: (FF, cF) => {
              (0, dc.d)(FF) || this.logUnrecognisedConnectionLoss(FF, void 0, {
                site: "drop",
                closeReason: null !== cF && void 0 !== cF ? cF : "",
                sinceJoined: this.sinceJoined()
              })
            },
            onRoomLeft: (FF, cF) => {
              this.onRoomLeft(FF, cF)
            },
            onReconnected: FF => {
              this.incomingMsgInitialisor.lkF(FF), this.checkSendPath = (0, Uc.f)(IF, FF, zF.p)
            },
            onGaveUp: (FF, cF) => {
              this.onResumeGaveUp(FF, cF)
            }
          }), this.connectionResume.attachRoom(cF), (0, KF.onGameResetOnce)((() => {
            this.connectionResume.dispose()
          }));
          const AF = IF.send,
            uF = IF.vB,
            iF = IF.eAF.send,
            oF = IF.eAF.vB,
            rF = IF.XkF;
          this.checkSendPath = (0, Uc.f)(IF, cF, zF.p);
          const GF = setInterval((() => {
            AF === IF.send && uF === IF.vB && iF === IF.eAF.send && oF === IF.eAF.vB && rF === IF.XkF || II(), this.checkSendPath()
          }), 1e4);
          return (0, KF.onGameResetOnce)((() => {
            clearInterval(GF)
          })), {
            success: !0,
            successDetails: IF
          }
        })).catch((cF => {
          if (IF.aborted && cF === (0, Zc.g)(IF)) return {
            success: !1,
            failDetails: {
              reason: "Left the game while it loaded",
              requiresRefresh: !1,
              canReconnect: !1
            }
          };
          if (cF instanceof jc.g) return console.warn("Seat request timed out", this.lobbyName, this.gameNameWithVariation), {
            success: !1,
            failDetails: {
              reason: cF.message,
              requiresRefresh: !1,
              canReconnect: !1,
              gameServerUnreachable: "timedOut",
              joinFailure: (0, Nc.d)(cF, cF.leg)
            }
          };
          FF.mz(`Failed to connect to bloxd room, check your internet connection. lobbyName: ${this.lobbyName}, gameNameWithVariation: ${this.gameNameWithVariation} code: ${cF.code}\n`, cF);
          const KF = cF.code;
          return KF !== AF.c.serverUpdating.code || (0, Xc.k)() ? {
            success: !1,
            failDetails: {
              ...this.onConnectionToServerLost(KF, cF.message, {
                site: "join",
                sinceJoinStart: (0, dc.b)(performance.now() - uF),
                ...vc(cF)
              }, FI(cF)),
              rematch: (0, hc.b)(cF),
              gameRefused: (0, mc.e)(cF),
              joinFailure: (0, Nc.d)(cF, this.colyClient.legReached())
            }
          } : (this.goToUpdateWaiting(), {
            success: !1,
            failDetails: {
              reason: AF.c.serverUpdating.text,
              requiresRefresh: !1,
              canReconnect: !0,
              goesToUpdateWaiting: !0
            }
          })
        }))
      }
      setupServerListeners(FF, cF, IF) {
        JF.k.YG("loadingScreenState", "loadingPage:loadingPlayerInfo"), this.incomingMsgInitialisor = new Lc(this.gameNameWithVariation, cF.eAF, FF, this.connectionResume), this.incomingMsgInitialisor.setupStateReplicationHandlers();
        const sF = cF.hkF();
        this.incomingMsgInitialisor.setupOnMessageListeners(sF, IF), (0, KF.onConnectionToServerReady)(sF, cF), this.joinAdHold && Bc.c.markAdmissionAwaited(), sF.finishRegistration()
      }
      dispose() {
        this.connectionResume.dispose()
      }
      onResumeGaveUp(FF, cF) {
        (0, Oc.nz)(new Error("Reconnect failed"), {
          ...(0, Tc.q)(cF),
          game: this.gameNameWithVariation
        }), (0, qc.reportClientError)("disconnect", "Reconnect failed", cF.reason), (0, bF.d)().client.leaveGameUnwanted({
          reason: {
            translationKey: "general:lostConnection"
          },
          canReconnect: !FF,
          canPlayAgain: FF,
          requiresRefresh: !1,
          automaticallyReconnect: !1
        }), (0, Yc.navigatePreserveSearch)("/")
      }
      sinceJoined() {
        return null === this.joinedAt ? "" : (0, dc.b)(performance.now() - this.joinedAt)
      }
      onRoomLeft(FF, cF) {
        var IF;
        if (FF === AF.c.gameOrPluginKick.code) return;
        if (console.log(`Left room with code ${FF}`), FF === AF.c.serverUpdating.code && !(0, Xc.k)()) return (0, qc.reportClientError)("disconnect", "Left room", "serverUpdating"), (0, bF.d)().client.leaveGame(this.getUpdateWaitingUrl()), void this.goToUpdateWaiting();
        this.Nk.mz(`Kicked from server with code ${FF}`, new Error);
        const KF = Object.keys(AF.c).find((cF => AF.c[cF].code === FF));
        (0, qc.reportClientError)("disconnect", "Left room", null !== KF && void 0 !== KF ? KF : String(FF)), Wc.d.leftGame(this.gameNameWithVariation, FF);
        const sF = this.onConnectionToServerLost(FF, void 0, {
          site: "leave",
          closeReason: null !== cF && void 0 !== cF ? cF : "",
          sinceJoined: this.sinceJoined()
        });
        (0, bF.d)().client.leaveGameUnwanted({
          reason: `You have disconnected from the server.\n${sF.reason}`,
          canReconnect: sF.canReconnect,
          requiresRefresh: sF.requiresRefresh,
          automaticallyReconnect: null !== (IF = sF.automaticallyReconnect) && void 0 !== IF && IF
        }), (0, Yc.navigatePreserveSearch)("/")
      }
      getUpdateWaitingUrl() {
        return (0, lc.z)(this.gameNameWithVariation, this.lobbyName)
      }
      goToUpdateWaiting() {
        (0, Yc.navigatePreserveSearch)(this.getUpdateWaitingUrl())
      }
      onConnectionToServerLost(FF, cF, IF) {
        var KF;
        let sF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null !== (KF = cF) && void 0 !== KF && KF.endsWith(AF.m) && (this.userContext.invalidateTrafficCode(), cF = cF.replace(AF.m, "")), FF === AF.c.outdatedVersion.code) return console.error("Outdated client with version ", uF.e, ", refreshing page"), (0, VF.reloadBloxd)(), {
          reason: "Outdated client",
          requiresRefresh: !0,
          canReconnect: !1
        };
        if (FF === AF.c.loadRecaptchaError.code) return console.error("Load recaptcha error, refreshing page"), (0, VF.reloadBloxd)(), {
          reason: "Failed to load recaptcha",
          requiresRefresh: !0,
          canReconnect: !1
        };
        for (const uF in AF.c) {
          const {
            code: IF,
            text: KF,
            canReconnect: sF
          } = AF.c[uF];
          if (IF === FF) {
            console.log("matched known error", FF, "leaving game");
            return {
              reason: "" !== KF ? KF : cF || `Code: ${FF}`,
              requiresRefresh: !1,
              canReconnect: sF,
              automaticallyReconnect: IF === AF.c.customGameUpdated.code || IF === AF.c.duplicateLobbyNameError.code
            }
          }
        }
        return console.log("Didn't match known error, leaving game"), (0, dc.c)(FF) || sF ? console.warn("Connection lost", FF, cF) : this.logUnrecognisedConnectionLoss(FF, cF, IF), {
          reason: `Either your internet isn't working or this is a bug.\nCode: ${FF}`,
          requiresRefresh: !1,
          canReconnect: !1,
          gameServerUnreachable: sF ? "failed" : void 0
        }
      }
      logUnrecognisedConnectionLoss(FF, cF, IF) {
        (0, Oc.nz)(new Error("Unrecognised connection loss"), {
          code: String(FF),
          cause: null !== cF && void 0 !== cF ? cF : "",
          ...IF,
          game: this.gameNameWithVariation,
          ...(0, dc.e)()
        })
      }
    }
  },
  41999: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => jI,
      e: () => vI
    });
    var KF, sF, AF, uF, iF, bF, oF, rF, GF, kF, QF, YF, zF, BF, JF, SF, VF, tF, RF, pF, fF, MF, eF, DF, LF, CF, xF, aF, qF, PF, TF, dF, XF, yF, lF, HF, OF, UF, hF, mF, nF, ZF, jF, NF, wF, EF, gF, WF, vF, Fc, cc, Ic, Kc, sc, Ac, uc, ic, bc, oc, rc, Gc, kc, Qc, Yc, zc, Bc, Jc, Sc, Vc, tc, Rc, pc, fc, Mc, ec, Dc, Lc, Cc, xc, ac, qc, Pc, Tc, dc, Xc, yc, lc, Hc, Oc, Uc, hc, mc, nc, Zc, jc, Nc, wc, Ec, gc, Wc = IF(34),
      vc = IF(40131),
      FI = IF(42004),
      cI = IF(42006),
      II = IF(11155),
      KI = IF(736),
      sI = IF(730),
      AI = IF(39404);
    let uI = (KF = (0, II.type)("number"), sF = (0, II.type)("number"), AF = (0, II.type)("number"), uF = (0, II.type)("number"), iF = (0, II.type)("number"), bF = (0, II.type)("number"), oF = (0, II.type)("string"), rF = class extends II.Schema {
        constructor() {
          super(...arguments), (0, FI.b)(this, "id", GF, this), (0, FI.b)(this, "amount", kF, this), (0, FI.b)(this, "x", QF, this), (0, FI.b)(this, "y", YF, this), (0, FI.b)(this, "z", zF, this), (0, FI.b)(this, "size", BF, this), (0, FI.b)(this, "attributes", JF, this)
        }
      }, GF = (0, cI.e)(rF.prototype, "id", [KF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), kF = (0, cI.e)(rF.prototype, "amount", [sF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), QF = (0, cI.e)(rF.prototype, "x", [AF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), YF = (0, cI.e)(rF.prototype, "y", [uF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), zF = (0, cI.e)(rF.prototype, "z", [iF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), BF = (0, cI.e)(rF.prototype, "size", [bF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), JF = (0, cI.e)(rF.prototype, "attributes", [oF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "{}"
        }
      }), rF),
      iI = (SF = (0, II.type)("string"), VF = (0, II.type)("string"), tF = class extends II.Schema {
        constructor() {
          super(...arguments), (0, FI.b)(this, "itemName", RF, this), (0, FI.b)(this, "enchantmentTier", pF, this)
        }
      }, RF = (0, cI.e)(tF.prototype, "itemName", [SF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), pF = (0, cI.e)(tF.prototype, "enchantmentTier", [VF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), tF),
      bI = (fF = (0, II.type)("string"), MF = (0, II.type)("string"), eF = (0, II.type)("number"), DF = (0, II.type)("number"), LF = (0, II.type)("number"), CF = (0, II.type)("float32"), xF = (0, II.type)("float32"), aF = (0, II.type)("float32"), qF = (0, II.type)("string"), PF = (0, II.type)(["number"]), TF = (0, II.type)("boolean"), dF = class extends II.Schema {
        constructor() {
          super(...arguments), (0, FI.b)(this, "type", XF, this), (0, FI.b)(this, "name", yF, this), (0, FI.b)(this, "x", lF, this), (0, FI.b)(this, "y", HF, this), (0, FI.b)(this, "z", OF, this), (0, FI.b)(this, "xRotation", UF, this), (0, FI.b)(this, "yRotation", hF, this), (0, FI.b)(this, "zRotation", mF, this), (0, FI.b)(this, "followingEId", nF, this), (0, FI.b)(this, "followingOffset", ZF, this), (0, FI.b)(this, "shouldMatchFollowingEntityRotation", jF, this)
        }
      }, XF = (0, cI.e)(dF.prototype, "type", [fF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), yF = (0, cI.e)(dF.prototype, "name", [MF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), lF = (0, cI.e)(dF.prototype, "x", [eF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), HF = (0, cI.e)(dF.prototype, "y", [DF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), OF = (0, cI.e)(dF.prototype, "z", [LF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), UF = (0, cI.e)(dF.prototype, "xRotation", [CF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), hF = (0, cI.e)(dF.prototype, "yRotation", [xF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), mF = (0, cI.e)(dF.prototype, "zRotation", [aF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), nF = (0, cI.e)(dF.prototype, "followingEId", [qF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), ZF = (0, cI.e)(dF.prototype, "followingOffset", [PF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new II.ArraySchema(0, 0, 0)
        }
      }), jF = (0, cI.e)(dF.prototype, "shouldMatchFollowingEntityRotation", [TF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !0
        }
      }), dF),
      oI = (NF = (0, II.type)("float32"), wF = (0, II.type)("float32"), EF = (0, II.type)("boolean"), gF = (0, II.type)("boolean"), WF = (0, II.type)("float32"), vF = (0, II.type)("boolean"), Fc = (0, II.type)("string"), cc = (0, II.type)("string"), Ic = (0, II.type)("string"), Kc = (0, II.type)("string"), sc = (0, II.type)(["number"]), Ac = (0, II.type)("number"), uc = (0, II.type)({
        map: iI
      }), ic = class extends bI {
        constructor() {
          super(...arguments), (0, FI.b)(this, "scale", bc, this), (0, FI.b)(this, "speed", oc, this), (0, FI.b)(this, "jumping", rc, this), (0, FI.b)(this, "crouching", Gc, this), (0, FI.b)(this, "cameraPitch", kc, this), (0, FI.b)(this, "armSwinging", Qc, this), (0, FI.b)(this, "heldItemName", Yc, this), (0, FI.b)(this, "heldItemEnchantmentTier", zc, this), (0, FI.b)(this, "pose", Bc, this), (0, FI.b)(this, "ridingVehicleEId", Jc, this), (0, FI.b)(this, "meshOffset", Sc, this), (0, FI.b)(this, "baseRenderHeading", Vc, this), (0, FI.b)(this, "armour", tc, this)
        }
      }, bc = (0, cI.e)(ic.prototype, "scale", [NF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), oc = (0, cI.e)(ic.prototype, "speed", [wF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), rc = (0, cI.e)(ic.prototype, "jumping", [EF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), Gc = (0, cI.e)(ic.prototype, "crouching", [gF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), kc = (0, cI.e)(ic.prototype, "cameraPitch", [WF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Qc = (0, cI.e)(ic.prototype, "armSwinging", [vF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), Yc = (0, cI.e)(ic.prototype, "heldItemName", [Fc], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), zc = (0, cI.e)(ic.prototype, "heldItemEnchantmentTier", [cc], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), Bc = (0, cI.e)(ic.prototype, "pose", [Ic], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "standing"
        }
      }), Jc = (0, cI.e)(ic.prototype, "ridingVehicleEId", [Kc], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), Sc = (0, cI.e)(ic.prototype, "meshOffset", [sc], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new II.ArraySchema(0, 0, 0)
        }
      }), Vc = (0, cI.e)(ic.prototype, "baseRenderHeading", [Ac], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), tc = (0, cI.e)(ic.prototype, "armour", [uc], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new II.MapSchema
        }
      }), ic),
      rI = (Rc = (0, II.type)("string"), pc = (0, II.type)("string"), fc = (0, II.type)("string"), Mc = (0, II.type)("uint8"), ec = class extends oI {
        constructor() {
          super(...arguments), (0, FI.b)(this, "variation", Dc, this), (0, FI.b)(this, "ownerDbId", Lc, this), (0, FI.b)(this, "metaInfo", Cc, this), (0, FI.b)(this, "aiState", xc, this)
        }
      }, Dc = (0, cI.e)(ec.prototype, "variation", [Rc], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "default"
        }
      }), Lc = (0, cI.e)(ec.prototype, "ownerDbId", [pc], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), Cc = (0, cI.e)(ec.prototype, "metaInfo", [fc], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), xc = (0, cI.e)(ec.prototype, "aiState", [Mc], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), ec);
    ac = (0, II.type)("string"), qc = (0, II.type)("string"), Pc = (0, II.type)("string"), Tc = (0, II.type)("string"), dc = class extends bI {
      constructor() {
        super(...arguments), (0, FI.b)(this, "meshKind", Xc, this), (0, FI.b)(this, "meshOpts", yc, this), (0, FI.b)(this, "pose", lc, this), (0, FI.b)(this, "leaderboardTop", Hc, this)
      }
    }, Xc = (0, cI.e)(dc.prototype, "meshKind", [ac], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), yc = (0, cI.e)(dc.prototype, "meshOpts", [qc], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), lc = (0, cI.e)(dc.prototype, "pose", [Pc], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), Hc = (0, cI.e)(dc.prototype, "leaderboardTop", [Tc], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    });

    function GI(FF) {
      return Object.keys(II.Metadata.getFields(FF))
    }
    const kI = GI(rI);
    for (const FK of KI.o)
      if (!kI.includes(FK)) throw new Error(`Mob Schema is missing a networked property: "${FK}"`);
    const QI = GI((Oc = (0, II.type)("string"), Uc = (0, II.type)("float32"), hc = (0, II.type)("float32"), mc = (0, II.type)("float32"), nc = (0, II.type)("float32"), Zc = class extends bI {
      constructor() {
        super(...arguments), (0, FI.b)(this, "soundName", jc, this), (0, FI.b)(this, "volume", Nc, this), (0, FI.b)(this, "refDistance", wc, this), (0, FI.b)(this, "maxHearDist", Ec, this), (0, FI.b)(this, "rate", gc, this)
      }
    }, jc = (0, cI.e)(Zc.prototype, "soundName", [Oc], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return ""
      }
    }), Nc = (0, cI.e)(Zc.prototype, "volume", [Uc], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), wc = (0, cI.e)(Zc.prototype, "refDistance", [hc], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return AI.h
      }
    }), Ec = (0, cI.e)(Zc.prototype, "maxHearDist", [mc], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return AI.b
      }
    }), gc = (0, cI.e)(Zc.prototype, "rate", [nc], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), Zc));
    for (const FK of sI.j)
      if (!QI.includes(FK)) throw new Error(`AudioEntity Schema is missing a replicated property: "${FK}"`);
    var YI = IF(41438),
      zI = IF(771),
      BI = IF(741),
      JI = IF(41202),
      SI = IF(3339),
      VI = IF(450),
      tI = IF(40175),
      RI = IF(41082),
      pI = IF(3444),
      fI = IF(40156),
      MI = IF(41462),
      eI = IF(40592),
      DI = IF(462),
      LI = IF.n(DI),
      CI = IF(40922),
      xI = IF(40057),
      aI = IF(41051),
      qI = IF(41097);
    class PI {
      constructor(FF, cF) {
        this.bloxd = FF, this.eId = cF, this.Nk = void 0, this.colyseusEntity = void 0, this.canSeeSub = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.overlayColourSub = void 0, this.opacitySub = void 0, this.zIndexSub = void 0, this.multilineTextBoxSub = void 0, this.previousHidingMeshManagerState = void 0, this.meshKind = void 0, this.meshOpts = void 0, this.leaderboardTop = void 0, this.meshRebuildQueued = !1, this.lY = !1, this.Nk = FF.Nk
      }
      initClient(FF) {
        var cF, IF, KF;
        this.colyseusEntity = FF, this.meshKind = FF.meshKind, this.meshOpts = FF.meshOpts, this.leaderboardTop = FF.leaderboardTop, this.Nk.dD.add([FF.x, FF.y, FF.z], 1, 1, null, null, !1, !1, this.eId), this.Nk.dD.XE(this.eId, "smoothToServerPos");
        const sF = "Person" === this.meshKind;
        this.Nk.dD.XE(this.eId, "meshRotation", {
          isServerControlled: !0,
          ...sF ? {
            defaultRotationsPerSecond: .5
          } : {},
          childrenNodeParams: sF ? [{
            nodeName: "HeadMesh",
            softTolerance: MI.g,
            hardTolerance: null
          }] : []
        }), this.updateHidingMeshMgr(), this.canSeeSub = Wc.k.subscribe(`otherEntitySettings|${this.eId}|canSee`, (FF => {
          this.updateHidingMeshMgr()
        }));
        const AF = () => {
          const FF = this.Nk.dD.YsF(this.eId);
          if (!FF) return;
          const cF = (0, eI.k)(this.eId);
          if ("number" === typeof FF.Xw) {
            var IF, KF, sF, AF;
            const uF = null === (IF = (0, pI.j)("head", null === (sF = this.getSpec()) || void 0 === sF || null === (AF = sF.opts.textures) || void 0 === AF ? void 0 : AF.head)) || void 0 === IF || null === (KF = IF.personModel) || void 0 === KF ? void 0 : KF.fullBody;
            return this.Nk.UG.Jw.setPickable(FF.Xw, cF && !uF), void(0, xI.updatePersonAttachmentPickability)(this.Nk, this.eId, cF)
          }
          const uF = FF.mesh;
          if (uF)
            for (const iF of [uF, ...uF.getChildMeshes(!1)]) "rB" in iF && !iF.name.startsWith("Cape|") && (iF.rB = cF)
        };
        this.canAttackSub = Wc.k.subscribe(`otherEntitySettings|${this.eId}|canAttack`, AF), this.interactableSub = Wc.k.subscribe(`otherEntitySettings|${this.eId}|interactable`, AF), this.overlayColourSub = Wc.k.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|overlayColour`, (FF => {
          this.updateOverlayColour(FF)
        })), this.opacitySub = Wc.k.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|opacity`, (FF => {
          this.updateOpacity(FF)
        })), this.zIndexSub = Wc.k.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|zIndex`, (FF => {
          this.updateZIndex(FF)
        }));
        const uF = this.Nk.cJ[this.Nk.lN][this.eId];
        this.updateOverlayColour(null !== (cF = null === uF || void 0 === uF ? void 0 : uF.overlayColour) && void 0 !== cF ? cF : null), this.updateOpacity(null !== (IF = null === uF || void 0 === uF ? void 0 : uF.opacity) && void 0 !== IF ? IF : 1), this.updateZIndex(null !== (KF = null === uF || void 0 === uF ? void 0 : uF.zIndex) && void 0 !== KF ? KF : 0), this.multilineTextBoxSub = (0, fI.r)(this.Nk, this.eId)
      }
      onChangeClient(FF, cF) {
        if ("xRotation" === FF || "yRotation" === FF || "zRotation" === FF)(0, fI.s)(this.Nk, this.eId, FF, cF);
        else if ("pose" === FF) {
          const FF = this.Nk.dD.tsF(this.eId);
          FF && (FF.pose = cF || "standing")
        } else "meshKind" === FF || "meshOpts" === FF ? (this[FF] = cF, this.queueMeshRebuild()) : "name" === FF && "" !== cF ? this.updateHidingMeshMgr() : "leaderboardTop" === FF && (this.leaderboardTop = cF, Wc.k.YG(`leaderboardTop|${this.eId}`, cF))
      }
      disposeClient() {
        this.lY = !0, this.Nk.dD.deleteEntity(this.eId), Wc.k.unsubscribe(this.canSeeSub), Wc.k.unsubscribe(this.canAttackSub), Wc.k.unsubscribe(this.interactableSub), Wc.k.unsubscribe(this.overlayColourSub), Wc.k.unsubscribe(this.opacitySub), Wc.k.unsubscribe(this.zIndexSub), Wc.k.unsubscribe(this.multilineTextBoxSub)
      }
      getCurrentHidingMeshMgrState() {
        var FF, cF;
        return {
          canSee: null !== (FF = null === (cF = this.Nk.cJ[this.Nk.lN][this.eId]) || void 0 === cF ? void 0 : cF.canSee) && void 0 !== FF && FF,
          name: this.colyseusEntity.name,
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        }
      }
      updateHidingMeshMgr() {
        var FF, cF, IF;
        const {
          Nk: KF
        } = this, {
          dD: sF
        } = KF, AF = this.getCurrentHidingMeshMgrState();
        if ((0, VI.Fe)(this.previousHidingMeshManagerState, AF)) return;
        if (this.previousHidingMeshManagerState = AF, sF.yE(this.eId, "hidingMeshManager"), null === (FF = KF.cJ[KF.lN][this.eId]) || void 0 === FF || !FF.canSee) return;
        const uF = this.getSpec();
        if (!uF) return;
        const {
          type: iF,
          opts: bF
        } = uF;
        "Person" === iF && (bF.textures = (0, pI.o)(bF.textures)), bF.eId = this.eId, sF.XE(this.eId, "hidingMeshManager", {
          addMeshComponent: () => {
            var FF, cF, IF;
            "Leaderboard" === iF && (bF.leaderboardTop = this.leaderboardTop);
            const AF = this.bloxd.client.meshCreator.getEntityMesh(iF, bF, (FF => {
              var cF, IF;
              if ("number" === typeof FF) {
                var sF, AF, uF;
                const cF = KF.UG.Jw;
                cF.setEntityId(FF, this.eId);
                const IF = "Person" === iF && (null === (sF = (0, pI.j)("head", null === (uF = bF.textures) || void 0 === uF ? void 0 : uF.head)) || void 0 === sF || null === (AF = sF.personModel) || void 0 === AF ? void 0 : AF.fullBody);
                return void cF.setPickable(FF, (0, eI.k)(this.eId) && !IF)
              }
              const oF = FF;
              for (const iF of [oF, ...oF.getChildMeshes(!1)]) void 0 === iF.rB || iF.name.startsWith("Cape|") || (iF.rB = (0, eI.k)(this.eId), iF.metadata ??= new KF.UG.GB, iF.metadata.eId = this.eId);
              this.updateOpacity(null !== (cF = null === (IF = KF.cJ[KF.lN][this.eId]) || void 0 === IF ? void 0 : IF.opacity) && void 0 !== cF ? cF : 1)
            }));
            if (!AF) return;
            const {
              Xw: uF,
              mesh: oF,
              meshOffset: rF,
              nameYOffset: GF,
              modelLoaded: kF
            } = AF;
            null === kF || void 0 === kF || kF.then((() => {
              var FF;
              (null === (FF = sF.YsF(this.eId)) || void 0 === FF ? void 0 : FF.mesh) === oF && (this.previousHidingMeshManagerState = null, this.updateHidingMeshMgr())
            }));
            const QF = null === uF ? null : KF.UG.Jw.NAF(uF, 0);
            if (sF.XE(this.eId, sF.names.mesh, {
                Xw: uF,
                PAF: QF,
                mesh: oF,
                krF: !1,
                QrF: "Leaderboard" !== iF,
                offset: rF.slice(),
                GrF: "ParticleEmitter" === iF && bF.followTargetMeshOffset ? FF => {
                  var cF;
                  LI().copy(FF, rF);
                  const IF = null === (cF = sF.sAF(this.eId)) || void 0 === cF ? void 0 : cF.qY,
                    KF = void 0 === IF ? null : sF.tsF(IF);
                  if (KF) {
                    var AF, uF;
                    const cF = this.bloxd.getEntityHeading(null !== (AF = KF.ridingVehicleEId) && void 0 !== AF ? AF : IF, !0),
                      sF = Math.sin(cF),
                      iF = Math.cos(cF);
                    FF[0] += KF.meshOffset[0] * iF + KF.meshOffset[2] * sF, FF[1] += KF.meshOffset[1], FF[2] += KF.meshOffset[2] * iF - KF.meshOffset[0] * sF;
                    const bF = null !== (uF = KF.ridingVehicleEId) && void 0 !== uF ? uF : null;
                    null !== bF && (0, qI.d)(this.Nk, bF, FF)
                  }
                } : null
              }), "Person" === iF) {
              var YF, zF, BF, JF;
              sF.XE(this.eId, sF.names.meshAttachments, {
                personFullBody: null !== (YF = null === (zF = (0, pI.j)("head", null === (JF = bF.textures) || void 0 === JF ? void 0 : JF.head)) || void 0 === zF || null === (BF = zF.personModel) || void 0 === BF ? void 0 : BF.fullBody) && void 0 !== YF && YF
              });
              for (const FF of zI.w) {
                var SF, VF, tF;
                const cF = null === (SF = bF.textures) || void 0 === SF ? void 0 : SF[FF];
                cF && null !== (VF = (0, pI.j)(FF, cF)) && void 0 !== VF && null !== (tF = VF.attachments) && void 0 !== tF && tF.length && RI.b.Player.meshApi.updatePlayerCosmetic(this.eId, uF, FF, cF)
              }
              sF.XE(this.eId, sF.names.moveState), sF.XE(this.eId, "updateWalkingState", {
                Xw: uF,
                PAF: QF,
                walkingLegSwingDuration: MI.m
              }), sF.XE(this.eId, "humanoidMesh", {
                Xw: uF,
                PAF: QF,
                heldItemPositionParams: {},
                maxWalkingAngleOverride: null
              }), sF.XE(this.eId, "animator", {
                Xw: uF,
                PAF: QF,
                modelLifeformType: "Player"
              }), aI.i.hasAnimation("Person") && sF.XE(this.eId, "rigAnimation", {
                target: "Person",
                Xw: uF
              }), sF.tsF(this.eId).pose = this.colyseusEntity.pose || "standing"
            } else if ("BloxdBlock" === iF && null !== uF) {
              sF.XE(this.eId, "animator", {
                Xw: uF,
                PAF: QF,
                modelLifeformType: null
              });
              const FF = (0, JI.s)(bF.blockName);
              null !== FF && sF.XE(this.eId, "rigAnimation", {
                target: FF,
                Xw: uF
              })
            }
            sF.XrF(this.eId, "entityName", {
              name: this.colyseusEntity.name,
              nameYOffset: GF
            }), this.bloxd.setEntityName(this.eId, this.colyseusEntity.name), !0 === bF.autoRotate && (sF.yE(this.eId, "meshRotation"), sF.XE(this.eId, "autoRotate"));
            const {
              lineToEId: RF
            } = bF;
            (0, BI.y)(RF) || sF.XE(this.eId, "lineToEntity", {
              lineToEId: RF
            });
            const pF = KF.cJ[KF.lN][this.eId];
            this.updateOverlayColour(null !== (FF = null === pF || void 0 === pF ? void 0 : pF.overlayColour) && void 0 !== FF ? FF : null), this.updateOpacity(null !== (cF = null === pF || void 0 === pF ? void 0 : pF.opacity) && void 0 !== cF ? cF : 1), this.updateZIndex(null !== (IF = null === pF || void 0 === pF ? void 0 : pF.zIndex) && void 0 !== IF ? IF : 0)
          },
          removeMeshComponent: () => {
            "Person" !== iF && "BloxdBlock" !== iF || sF.yE(this.eId, "rigAnimation"), sF.yE(this.eId, sF.names.mesh), sF.lKF(this.eId, sF.names.meshAttachments) && sF.yE(this.eId, sF.names.meshAttachments), sF.yE(this.eId, "entityName"), sF.yE(this.eId, "autoRotate"), sF.yE(this.eId, "lineToEntity"), "Person" === iF ? (sF.yE(this.eId, sF.names.moveState), sF.yE(this.eId, "updateWalkingState"), sF.yE(this.eId, "humanoidMesh"), sF.yE(this.eId, "animator")) : "BloxdBlock" === iF && sF.yE(this.eId, "animator")
          },
          hideDist: null !== (cF = bF.hideDist) && void 0 !== cF ? cF : 80,
          movingHideDist: null !== (IF = bF.hideDist) && void 0 !== IF ? IF : 120,
          displayOutsideLoadedChunk: bF.hideDist > 100,
          immediatelyUpdate: !0,
          Bb: "BloxdBlock" === iF ? bF.blockName : iF
        })
      }
      queueMeshRebuild() {
        this.meshRebuildQueued || (this.meshRebuildQueued = !0, queueMicrotask((() => {
          this.meshRebuildQueued = !1, this.lY || this.updateHidingMeshMgr()
        })))
      }
      getSpec() {
        return (0, SI.i)({
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        })
      }
      updateOverlayColour(FF) {
        var cF, IF;
        if ("Person" !== this.meshKind) return;
        let KF = new tI.c(0, 0, 0, 0);
        if (null !== FF) {
          const cF = (0, VI.X)(FF);
          KF = new tI.c(cF[0] / 255, cF[1] / 255, cF[2] / 255, .5)
        }
        const sF = null !== (cF = null === (IF = this.Nk.dD.YsF(this.eId)) || void 0 === IF ? void 0 : IF.Xw) && void 0 !== cF ? cF : null;
        null !== sF && RI.b.Player.meshApi.updateMeshOverlayColour(sF, KF)
      }
      updateZIndex(FF) {
        var cF;
        if ("Person" !== this.meshKind) return;
        const IF = null === (cF = this.Nk.dD.YsF(this.eId)) || void 0 === cF ? void 0 : cF.Xw;
        "number" === typeof IF && this.Nk.UG.Jw.setRenderingGroupId(IF, FF)
      }
      updateOpacity(FF) {
        const cF = this.Nk.dD.YsF(this.eId);
        cF && ("number" !== typeof cF.Xw ? cF.mesh && "ParticleEmitter" !== this.meshKind && (0, CI.e)(cF.mesh, FF) : RI.b.Player.meshApi.updateMeshOpacity(cF.Xw, FF))
      }
    }
    var TI = IF(42001);
    class dI {
      constructor(FF, cF) {
        this.eId = cF, this.Nk = void 0, this.schema = void 0, this.Nk = FF.Nk
      }
      initClient(FF) {
        this.schema = FF, this.Nk.dD.add([FF.x, FF.y, FF.z], .1, .1, null, null, !1, !1, this.eId), this.Nk.dD.XE(this.eId, "smoothToServerPos"), TI.c.add(this.eId, this.copyOpts())
      }
      onChangeClient(FF) {
        sI.j.includes(FF) && TI.c.update(this.eId, this.copyOpts())
      }
      disposeClient() {
        TI.c.remove(this.eId), this.Nk.dD.deleteEntity(this.eId)
      }
      copyOpts() {
        const {
          soundName: FF,
          volume: cF,
          refDistance: IF,
          maxHearDist: KF,
          rate: sF
        } = this.schema;
        return {
          soundName: FF,
          volume: cF,
          refDistance: IF,
          maxHearDist: KF,
          rate: sF
        }
      }
    }
    var XI = IF(2694),
      yI = IF(39357),
      lI = IF(8275),
      HI = IF(40780),
      OI = IF(2707),
      UI = IF(41133),
      hI = IF(11115),
      mI = IF(41480),
      nI = IF(40750),
      ZI = IF(2065);
    class jI {
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
          KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now();
        this.eAF = FF, this.Nk = cF, this.setupBudgetMs = IF, this.now = KF, this.createStateCallbacks = void 0, this.roomStateCallbacks = void 0, this.allItems = {}, this.detachers = new Map, this.deferredSetups = new Map, this.queuedSetups = new Map, this.promotedSetups = new Set, this.setupBudgetLeftMs = void 0, this.lastRefillMs = void 0, this.roomState = void 0, this.lY = !1, this.onFrame = () => {
          this.setUpQueuedEntities(!0)
        }, this.YV = () => {
          this.setUpQueuedEntities(this.now() - this.lastRefillMs > 100)
        }, this.setUpPromoted = () => {
          for (const FF of this.promotedSetups) {
            this.promotedSetups.delete(FF);
            const cF = this.queuedSetups.get(FF);
            cF && (this.queuedSetups.delete(FF), this.timedSetup(cF, FF))
          }
        }, this.createStateCallbacks = (0, hI.getStateCallbacks)(FF), this.roomStateCallbacks = this.createStateCallbacks(FF.state), this.roomState = FF.state, this.setupBudgetLeftMs = IF, this.lastRefillMs = KF()
      }
      setup() {
        this.setupEntityHandlers(), this.setupItemHandlers(), this.eAF.onStateChange(this.setUpPromoted), this.Nk.on("beforeInputs", this.onFrame), this.Nk.on("mG", this.YV)
      }
      setUpQueuedEntities(FF) {
        var cF;
        if ((null === (cF = (0, OI.d)().client.getMsgHandler()) || void 0 === cF ? void 0 : cF.eAF) !== this.eAF) return this.Nk.off("beforeInputs", this.onFrame), this.Nk.off("mG", this.YV), this.queuedSetups.clear(), void this.promotedSetups.clear();
        if (FF && (this.setupBudgetLeftMs = this.setupBudgetMs, this.lastRefillMs = this.now()), this.setUpPromoted(), 0 !== this.queuedSetups.size)
          for (LI().copy(NI, this.Nk.dD.VV(this.Nk.lN)); this.setupBudgetLeftMs > 0;) {
            const FF = this.nearestQueued(NI);
            if (null === FF) return;
            this.setUpIfQueued(FF), this.setUpPromoted()
          }
      }
      nearestQueued(FF) {
        let cF = null,
          IF = 1 / 0;
        return this.queuedSetups.forEach(((KF, sF) => {
          const AF = function(FF, cF) {
            return (cF.x - FF[0]) ** 2 + (cF.y - FF[1]) ** 2 + (cF.z - FF[2]) ** 2
          }(FF, KF);
          (null === cF || AF < IF) && (cF = sF, IF = AF)
        })), cF
      }
      setUpOrQueue(FF, cF) {
        0 === this.queuedSetups.size && this.setupBudgetLeftMs > 0 || this.mustSetUpNow(FF, cF) ? this.timedSetup(FF, cF) : this.queuedSetups.set(cF, FF)
      }
      mustSetUpNow(FF, cF) {
        const IF = this.Nk.yN;
        if (cF === IF) return !0;
        const KF = this.roomState.entities.get(IF);
        return !(!KF || KF.ridingVehicleEId !== cF && KF.followingEId !== cF) || (wI(FF.type) === YI.b || (0, OI.d)().getFollowingEntities(cF).length > 0)
      }
      setUpIfQueued(FF) {
        const cF = this.queuedSetups.get(FF);
        cF && (this.queuedSetups.delete(FF), this.timedSetup(cF, FF))
      }
      promoteIfQueued(FF) {
        null !== FF && this.queuedSetups.has(FF) && this.promotedSetups.add(FF)
      }
      timedSetup(FF, cF) {
        const IF = this.now();
        this.setupEntity(FF, cF), this.setupBudgetLeftMs -= this.now() - IF
      }
      setupEntityHandlers() {
        this.roomStateCallbacks.entities.PD(((FF, cF) => {
          this.Nk.yN ? this.setUpOrQueue(FF, cF) : this.deferEntitySetupUntilInitInfo(FF, cF)
        })), this.roomStateCallbacks.entities.jU(((FF, cF) => {
          const IF = this.deferredSetups.get(cF);
          IF && (Wc.k.unsubscribe(IF), this.deferredSetups.delete(cF)), this.queuedSetups.delete(cF), this.detach(cF), (0, OI.d)().client.disposeEntity(cF)
        }))
      }
      deferEntitySetupUntilInitInfo(FF, cF) {
        const IF = Wc.k.HJ("initInfoReceived", (() => {
          this.deferredSetups.delete(cF), this.setUpOrQueue(FF, cF)
        }));
        this.deferredSetups.set(cF, IF), (0, XI.onGameResetOnce)((() => {
          this.deferredSetups.get(cF) === IF && (Wc.k.unsubscribe(IF), this.deferredSetups.delete(cF)), (0, OI.d)().updatePositionAndPhysics(this.Nk.lN, {
            type: lI.n.DEFAULT,
            tier: null
          }, !0), (0, OI.d)().takeHeldPlayerBodySize(this.Nk.lN);
          const FF = this.Nk.dD.csF(this.Nk.lN);
          FF && (FF.movementType = lI.m.NORMAL)
        }))
      }
      setupEntity(FF, cF) {
        const IF = cF === this.Nk.yN;
        if (IF)(0, OI.d)().client.pFF(this.Nk.lN, null, null);
        else {
          const {
            type: IF
          } = FF, KF = wI(IF);
          if (void 0 === KF) return void
          function(FF, cF) {
            const IF = String(FF);
            if (EI.has(IF)) return;
            EI.add(IF);
            const KF = IF.length > 80 ? `${IF.slice(0,80)}...` : IF,
              sF = `No client handler for entity type ${JSON.stringify(KF)}, so entity ${cF} is not set up`;
            console.warn(sF), (0, ZI.reportClientError)("uncaught", sF, "unknown_entity_type")
          }(IF, cF);
          (0, OI.d)().client.pFF(cF, FF, new KF((0, OI.d)(), cF, IF))
        }
        const KF = this.createStateCallbacks(FF);
        if (IF) return this.setupMapSchemaCallbacks(cF, FF, KF, "armour"), this.setupScalarField(cF, FF, KF, "scale"), this.setupScalarField(cF, FF, KF, "ridingVehicleEId"), this.setupScalarField(cF, FF, KF, "followingEId"), this.setupScalarField(cF, FF, KF, "followingOffset"), void this.setupScalarField(cF, FF, KF, "shouldMatchFollowingEntityRotation");
        for (const sF of GI(FF.constructor)) FF[sF] instanceof II.MapSchema ? this.setupMapSchemaCallbacks(cF, FF, KF, sF) : this.setupScalarField(cF, FF, KF, sF)
      }
      setupMapSchemaCallbacks(FF, cF, IF, KF) {
        const sF = IF[KF],
          AF = new Map;
        sF.PD(((IF, sF) => {
          if (this.onEntityFieldChange(FF, cF, KF, {
              key: sF,
              value: IF
            }), !(IF instanceof II.Schema)) return;
          const uF = this.createStateCallbacks(IF),
            iF = [];
          for (const AF of GI(IF.constructor)) iF.push(this.listenForFutureChanges(uF, AF, (() => {
            this.onEntityFieldChange(FF, cF, KF, {
              key: sF,
              value: IF
            })
          })));
          AF.set(sF, (() => {
            for (const FF of iF) FF()
          }))
        })), sF.jU(((IF, sF) => {
          var uF;
          null === (uF = AF.get(sF)) || void 0 === uF || uF(), AF.delete(sF), this.onEntityFieldChange(FF, cF, KF, {
            key: sF,
            value: null
          })
        })), this.addDetacher(FF, (() => {
          for (const FF of AF.values()) FF();
          AF.clear()
        }))
      }
      setupScalarField(FF, cF, IF, KF) {
        this.onEntityFieldChange(FF, cF, KF, cF[KF]);
        const sF = this.listenForFutureChanges(IF, KF, (IF => {
          this.onEntityFieldChange(FF, cF, KF, IF)
        }));
        this.addDetacher(FF, sF)
      }
      addDetacher(FF, cF) {
        let IF = this.detachers.get(FF);
        IF || (IF = [], this.detachers.set(FF, IF)), IF.push(cF)
      }
      detach(FF) {
        for (const IF of null !== (cF = this.detachers.get(FF)) && void 0 !== cF ? cF : []) {
          var cF;
          IF()
        }
        this.detachers.delete(FF)
      }
      listenForFutureChanges(FF, cF, IF) {
        return FF.listen(cF, IF, !1)
      }
      onEntityFieldChange(FF, cF, IF, KF) {
        switch (IF) {
          case "ridingVehicleEId": {
            this.promoteIfQueued(KF);
            const cF = this.Nk.dD.tsF((0, yI.b)(FF));
            cF && (cF.ridingVehicleEId = KF);
            break
          }
          case "armour":
            this.handleArmourChange(FF, KF);
            break;
          case "followingEId":
            this.promoteIfQueued(KF), this.handleFollowingEIdChange(FF, cF, KF);
            break;
          case "xRotation":
          case "yRotation":
          case "zRotation":
            this.handleRotationChange(FF, IF, KF);
            break;
          case "scale":
            this.handleScaleChange(FF, KF);
            break;
          case "baseRenderHeading":
            this.handleBaseRenderHeadingChange(FF, KF);
            break;
          case "followingOffset":
            this.handleFollowingOffsetChange(FF, KF);
            break;
          case "shouldMatchFollowingEntityRotation":
            this.handleShouldMatchFollowingEntityRotationChange(FF, KF);
            break;
          case "x":
          case "y":
          case "z":
            return void this.handlePositionChange(FF, IF, KF)
        }(0, OI.d)().client.updateEntityField(FF, IF, KF)
      }
      handleArmourChange(FF, cF) {
        var IF, KF;
        const {
          key: sF,
          value: AF
        } = cF;
        (0, RI.v)(FF, sF, null !== (IF = null === AF || void 0 === AF ? void 0 : AF.itemName) && void 0 !== IF ? IF : null, null !== (KF = null === AF || void 0 === AF ? void 0 : AF.enchantmentTier) && void 0 !== KF ? KF : null)
      }
      handleFollowingEIdChange(FF, cF, IF) {
        const KF = (0, yI.b)(FF),
          sF = KF === this.Nk.lN;
        if (this.Nk.dD.yE(KF, this.Nk.dD.names.qD), IF) this.Nk.dD.yE(KF, "smoothToServerPos"), this.Nk.dD.XE(KF, this.Nk.dD.names.qD, {
          qY: (0, yI.b)(IF),
          offset: Array.from(cF.followingOffset),
          AAF: cF.shouldMatchFollowingEntityRotation,
          GAF: !0,
          kAF: (FF, KF) => {
            if (LI().copy(FF, cF.followingOffset), cF.ridingVehicleEId === IF) {
              const cF = (0, yI.b)(IF),
                sF = (0, OI.d)().getEntityHeading(cF, KF);
              LI().tB(FF, FF, LI().ZERO, sF)
            }
          }
        });
        else if (!sF) {
          this.Nk.dD.lKF(KF, "smoothToServerPos") || this.Nk.dD.XE(KF, "smoothToServerPos");
          const FF = this.Nk.dD.getState(KF, "smoothToServerPos"),
            cF = this.Nk.dD.fFF(KF).position;
          (0, nI.setServerPosition)(FF, cF[0], cF[1], cF[2])
        }
      }
      handleRotationChange(FF, cF, IF) {
        const KF = "xRotation" === cF ? 0 : "yRotation" === cF ? 1 : 2;
        for (const sF of (0, OI.d)().getFollowingEntities(FF)) {
          const FF = this.Nk.dD.getState(sF, "meshRotation"),
            cF = this.Nk.dD.sAF(sF);
          FF && cF.AAF && (FF.serverSetRotation[KF] = IF)
        }
      }
      handleScaleChange(FF, cF) {
        const IF = (0, yI.b)(FF);
        if (Wc.k.YG(`entityScale|${IF}`, cF), IF === this.Nk.lN) {
          var KF;
          (0, OI.d)().removeFromEyeHeightCache(IF);
          const FF = this.Nk.dD.csF(this.Nk.lN),
            cF = null !== (KF = null === FF || void 0 === FF ? void 0 : FF.physicsState) && void 0 !== KF ? KF : {
              type: lI.n.DEFAULT,
              tier: null
            };
          return void(0, OI.d)().updatePositionAndPhysics(this.Nk.lN, cF, !1)
        }
        const sF = (0, OI.d)().getLifeformType(IF);
        if (null === sF) return;
        const {
          physicsBodyWidth: AF,
          physicsBodyHeight: uF
        } = (0, mI.c)(cF, sF);
        this.Nk.dD.IAF(IF, AF, uF, AF)
      }
      handleBaseRenderHeadingChange(FF, cF) {
        const IF = this.Nk.dD.getState(FF, "meshRotation");
        IF && (IF.baseRenderRotation[1] = cF);
        for (const KF of (0, OI.d)().getFollowingEntities(FF)) {
          const FF = this.Nk.dD.getState(KF, "meshRotation"),
            IF = this.Nk.dD.sAF(KF);
          FF && IF.AAF && (FF.baseRenderRotation[1] = cF)
        }
      }
      handleFollowingOffsetChange(FF, cF) {
        const IF = this.Nk.dD.sAF((0, yI.b)(FF));
        if (IF && IF.offset) {
          const FF = cF ? Array.from(cF) : LI().ZERO;
          IF.offset[0] = FF[0], IF.offset[1] = FF[1], IF.offset[2] = FF[2]
        }
      }
      handleShouldMatchFollowingEntityRotationChange(FF, cF) {
        const IF = this.Nk.dD.sAF((0, yI.b)(FF));
        IF && (IF.AAF = null === cF || void 0 === cF || cF)
      }
      handlePositionChange(FF, cF, IF) {
        if (this.Nk.dD.lKF(FF, "smoothToServerPos")) {
          const KF = this.Nk.dD.getState(FF, "smoothToServerPos");
          (0, nI.setServerPositionAxis)(KF, gI[cF], IF)
        }
      }
      setupItemHandlers() {
        this.roomStateCallbacks.items.PD(((FF, cF) => {
          this.allItems[cF] = FF, (0, HI.i)(this.Nk, cF, [FF.x, FF.y, FF.z], FF.id, {
            amount: FF.amount,
            attributes: JSON.parse(FF.attributes),
            ls: (0, vc.e)(this.Nk).cantPickUpItem(cF),
            size: FF.size,
            predictedAt: (0, OI.d)().client.itemDropPrediction.onServerItemAdded(cF)
          });
          const IF = this.createStateCallbacks(FF);
          for (const KF of GI(uI)) this.onItemFieldChange(cF, KF, FF[KF]), this.addDetacher(cF, this.listenForFutureChanges(IF, KF, (FF => {
            this.onItemFieldChange(cF, KF, FF)
          })))
        })), this.roomStateCallbacks.items.jU(((FF, cF) => {
          delete this.allItems[cF], this.detach(cF), (0, OI.d)().client.itemDropPrediction.onServerItemRemoved(cF), this.Nk.dD.lKF(cF, this.Nk.dD.names.itemState) && this.Nk.dD.deleteEntity(cF), (0, vc.e)(this.Nk).disposeEntity(cF)
        }))
      }
      onItemFieldChange(FF, cF, IF) {
        if (cF in gI) {
          if (this.Nk.dD.lKF(FF, "itemState")) {
            const KF = this.Nk.dD.getState(FF, "smoothToServerPos");
            (0, nI.setServerPositionAxis)(KF, gI[cF], IF), (0, OI.d)().client.itemDropPrediction.onServerItemMoved(FF)
          }
          return
        }
        if (!this.Nk.dD.lKF(FF, "itemState")) return;
        const KF = this.Nk.dD.getState(FF, "itemState");
        "amount" === cF && IF !== KF.amount && (KF.creationTime = Date.now()), KF[cF] = "attributes" === cF ? JSON.parse(IF) : IF
      }
      dispose() {
        if (!this.lY) {
          this.lY = !0, this.Nk.off("beforeInputs", this.onFrame), this.Nk.off("mG", this.YV), this.queuedSetups.clear(), this.promotedSetups.clear();
          for (const FF of this.deferredSetups.values()) Wc.k.unsubscribe(FF);
          this.deferredSetups.clear(), this.Nk.dD.yE(this.Nk.lN, this.Nk.dD.names.qD);
          for (const FF in this.allItems) this.Nk.dD.deleteEntity(FF), delete this.allItems[FF];
          for (const FF of [...this.detachers.keys()]) this.detach(FF);
          (0, vc.e)(this.Nk).clear();
          for (const FF of (0, OI.d)().client.iterateEntityIds())(0, OI.d)().client.disposeEntity(FF)
        }
      }
    }
    const NI = [0, 0, 0];

    function wI(FF) {
      if ("string" !== typeof FF) return;
      const cF = FF.indexOf("|"),
        IF = -1 === cF ? FF : FF.slice(0, cF),
        KF = vI();
      return Object.hasOwn(KF, IF) ? KF[IF] : void 0
    }
    const EI = new Set;
    const gI = {
      x: 0,
      y: 1,
      z: 2
    };
    let WI = null;

    function vI() {
      return null !== WI || (WI = {
        ...Object.fromEntries(sI.l.map((FF => {
          const {
            Bb: cF
          } = (0, UI.d)(FF);
          return [FF, cF]
        }))),
        Pebble: YI.b,
        Snowball: YI.b,
        "Snowball Launcher": YI.b,
        "Reinforced Pebble": YI.b,
        Bullet: YI.b,
        "Reinforced Ball": YI.b,
        Ball: YI.b,
        Mango: YI.b,
        "Moonstone Orb": YI.b,
        ...Object.fromEntries(KI.q.map((FF => [(0, VI.rc)(FF), YI.b]))),
        Arrow: YI.b,
        "Arrow of Speed": YI.b,
        "Arrow of Poison": YI.b,
        "Arrow of Slowness": YI.b,
        "Arrow of Weakness": YI.b,
        "Arrow of Knockback": YI.b,
        "Arrow of Strength": YI.b,
        "Arrow of Invisibility": YI.b,
        "Arrow of Jumping": YI.b,
        "Arrow of Defense": YI.b,
        "Arrow of Instant Healing": YI.b,
        "Arrow of Instant Damage": YI.b,
        "Arrow of Regeneration": YI.b,
        "Arrow of Haste": YI.b,
        "Arrow of Shield": YI.b,
        "Arrow of Double Jump": YI.b,
        "Arrow of Heat Resistance": YI.b,
        "Arrow of X-Ray Vision": YI.b,
        "Arrow of Mining Yield": YI.b,
        "Arrow of Brain Rot": YI.b,
        "Arrow of Milk": YI.b,
        Fireball: YI.b,
        "Bouncy Bomb": YI.b,
        RPG: YI.b,
        "Obby RPG": YI.b,
        "Super RPG": YI.b,
        "Grenade Launcher": YI.b,
        Iceball: YI.b,
        Coconut: YI.b,
        "Splash Speed Potion": YI.b,
        "Splash Defense Potion": YI.b,
        "Splash Strength Potion": YI.b,
        "Splash Invisibility Potion": YI.b,
        "Splash Jump Potion": YI.b,
        "Splash Knockback Potion": YI.b,
        "Splash Poison Potion": YI.b,
        "Splash Speed Potion II": YI.b,
        "Splash Defense Potion II": YI.b,
        "Splash Strength Potion II": YI.b,
        "Splash Jump Potion II": YI.b,
        "Splash Knockback Potion II": YI.b,
        "Splash Poison Potion II": YI.b,
        "Splash Slowness Potion": YI.b,
        "Splash Slowness Potion II": YI.b,
        "Splash Weakness Potion": YI.b,
        "Splash Weakness Potion II": YI.b,
        "Splash Milk Potion": YI.b,
        "Splash Instant Damage Potion": YI.b,
        "Splash Instant Damage Potion II": YI.b,
        "Splash Instant Healing Potion": YI.b,
        "Splash Instant Healing Potion II": YI.b,
        "Splash Regeneration Potion": YI.b,
        "Splash Regeneration Potion II": YI.b,
        "Splash Haste Potion": YI.b,
        "Splash Haste Potion II": YI.b,
        "Splash Shield Potion": YI.b,
        "Splash Shield Potion II": YI.b,
        "Splash Double Jump Potion": YI.b,
        "Splash Heat Resistance Potion": YI.b,
        "Splash X-Ray Vision Potion": YI.b,
        "Splash Mining Yield Potion": YI.b,
        "Splash Mining Yield Potion II": YI.b,
        "Splash Brain Rot Potion": YI.b,
        "Yellow Paintball Gun": YI.b,
        "White Paintball Gun": YI.b,
        "Red Paintball Gun": YI.b,
        "Purple Paintball Gun": YI.b,
        "Pink Paintball Gun": YI.b,
        "Orange Paintball Gun": YI.b,
        "Magenta Paintball Gun": YI.b,
        "Lime Paintball Gun": YI.b,
        "Light Gray Paintball Gun": YI.b,
        "Light Blue Paintball Gun": YI.b,
        "Green Paintball Gun": YI.b,
        "Gray Paintball Gun": YI.b,
        "Cyan Paintball Gun": YI.b,
        "Brown Paintball Gun": YI.b,
        "Blue Paintball Gun": YI.b,
        "Black Paintball Gun": YI.b,
        "Yellow Heavy Paintball Gun": YI.b,
        "White Heavy Paintball Gun": YI.b,
        "Red Heavy Paintball Gun": YI.b,
        "Purple Heavy Paintball Gun": YI.b,
        "Pink Heavy Paintball Gun": YI.b,
        "Orange Heavy Paintball Gun": YI.b,
        "Magenta Heavy Paintball Gun": YI.b,
        "Lime Heavy Paintball Gun": YI.b,
        "Light Gray Heavy Paintball Gun": YI.b,
        "Light Blue Heavy Paintball Gun": YI.b,
        "Green Heavy Paintball Gun": YI.b,
        "Gray Heavy Paintball Gun": YI.b,
        "Cyan Heavy Paintball Gun": YI.b,
        "Brown Heavy Paintball Gun": YI.b,
        "Blue Heavy Paintball Gun": YI.b,
        "Black Heavy Paintball Gun": YI.b,
        "Toxin Ball": YI.b,
        "Splash Aura XP Potion": YI.b,
        "Splash Aura XP Potion II": YI.b,
        "Arrow of Aura XP": YI.b,
        Firecracker: YI.b,
        "Rainbow Firecracker": YI.b,
        "White Firecracker": YI.b,
        "Orange Firecracker": YI.b,
        "Magenta Firecracker": YI.b,
        "Light Blue Firecracker": YI.b,
        "Yellow Firecracker": YI.b,
        "Lime Firecracker": YI.b,
        "Pink Firecracker": YI.b,
        "Gray Firecracker": YI.b,
        "Light Gray Firecracker": YI.b,
        "Cyan Firecracker": YI.b,
        "Purple Firecracker": YI.b,
        "Blue Firecracker": YI.b,
        "Brown Firecracker": YI.b,
        "Green Firecracker": YI.b,
        "Red Firecracker": YI.b,
        "Black Firecracker": YI.b,
        "Firecracker Pebble": YI.b,
        "Rainbow Firecracker Pebble": YI.b,
        "White Firecracker Pebble": YI.b,
        "Orange Firecracker Pebble": YI.b,
        "Magenta Firecracker Pebble": YI.b,
        "Light Blue Firecracker Pebble": YI.b,
        "Yellow Firecracker Pebble": YI.b,
        "Lime Firecracker Pebble": YI.b,
        "Pink Firecracker Pebble": YI.b,
        "Gray Firecracker Pebble": YI.b,
        "Light Gray Firecracker Pebble": YI.b,
        "Cyan Firecracker Pebble": YI.b,
        "Purple Firecracker Pebble": YI.b,
        "Blue Firecracker Pebble": YI.b,
        "Brown Firecracker Pebble": YI.b,
        "Green Firecracker Pebble": YI.b,
        "Red Firecracker Pebble": YI.b,
        "Black Firecracker Pebble": YI.b,
        "Blinding Pebble": YI.b,
        Poop: YI.b,
        "Wood Boomerang": YI.b,
        "Stone Boomerang": YI.b,
        "Iron Boomerang": YI.b,
        "Gold Boomerang": YI.b,
        "Diamond Boomerang": YI.b,
        "Amethite Boomerang": YI.b,
        "Magmasteel Boomerang": YI.b,
        "Rubellite Boomerang": YI.b,
        "Serpentite Boomerang": YI.b,
        "Moonstone Boomerang": YI.b,
        "67 Base Projectile": YI.b,
        "67 Boosted Projectile": YI.b,
        "Capitano Grenade": YI.b,
        "Scatter Pellet": YI.b,
        "Lucky Bomb": YI.b,
        "Unlucky Bomb": YI.b,
        "Swap Orb": YI.b,
        Mesh: PI,
        AudioEntity: dI
      }), WI
    }
  },
  42045: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF,
      f: () => uF
    });
    var KF = IF(741),
      sF = IF(40731);
    const AF = 4e4;
    class uF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now;
        this.now = FF, this.editedAt = new Map, this.lastChunkX = NaN, this.lastChunkY = NaN, this.lastChunkZ = NaN, this.lastChunkId = ""
      }
      noteEdit(FF, cF, IF) {
        const AF = (0, KF.I)(FF),
          uF = (0, KF.I)(cF),
          iF = (0, KF.I)(IF),
          bF = this.now();
        if (AF !== this.lastChunkX || uF !== this.lastChunkY || iF !== this.lastChunkZ) {
          this.lastChunkX = AF, this.lastChunkY = uF, this.lastChunkZ = iF, this.lastChunkId = (0, sF.d)(AF, uF, iF), this.editedAt.delete(this.lastChunkId), this.editedAt.set(this.lastChunkId, bF);
          for (const [FF, cF] of this.editedAt) {
            if (cF >= bF - 3e5) break;
            this.editedAt.delete(FF)
          }
        } else this.editedAt.set(this.lastChunkId, bF)
      }
      chunksEditedSince(FF) {
        const cF = [];
        for (const [IF, KF] of this.editedAt) KF >= FF && cF.push(IF);
        return cF
      }
    }
  },
  42082: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => Yc,
      h: () => mc,
      j: () => Tc,
      n: () => nc
    });
    var KF = IF(2694),
      sF = IF(10760),
      AF = IF(39710),
      uF = IF(39717),
      iF = IF(1692),
      bF = IF(39339),
      oF = IF(42001),
      rF = IF(41992),
      GF = IF(2811),
      kF = IF(40855),
      QF = IF(42084),
      YF = IF(771),
      zF = IF(440),
      BF = IF(34),
      JF = IF(2331),
      SF = IF(3802),
      VF = IF(49),
      tF = IF(2266),
      RF = IF(2240),
      pF = IF(4681);
    class fF {
      constructor(FF) {
        this.storeForMs = FF, this.clicks = new pF.c
      }
      click() {
        this.clicks.enqueue(Date.now());
        const FF = Date.now() - this.storeForMs;
        for (; this.clicks.size > 0 && this.clicks.peek() < FF;) this.clicks.dequeue()
      }
      getNumClicksInMs(FF) {
        let cF = 0;
        return this.clicks.forEach((IF => {
          IF > Date.now() - FF && cF++
        })), cF
      }
      getMaxClickSeparationInMs(FF) {
        if (0 === this.clicks.size) return this.storeForMs;
        let cF = 0,
          IF = Date.now() - FF;
        this.clicks.forEach((KF => {
          KF < Date.now() - FF || (cF = Math.max(cF, Math.abs(KF - IF)), IF = KF)
        }));
        const KF = Math.abs(Date.now() - IF);
        return Math.max(cF, KF)
      }
    }
    class MF {
      constructor(FF) {
        this.storeForMs = FF, this.clickDownDurations = new pF.c
      }
      registerClickDownDuration(FF) {
        this.clickDownDurations.enqueue({
          dur: FF,
          atTime: Date.now()
        });
        const cF = Date.now() - this.storeForMs;
        for (; this.clickDownDurations.size > 0 && this.clickDownDurations.peek().atTime < cF;) this.clickDownDurations.dequeue()
      }
      clickDownDurationsCheck(FF) {
        if (FF > this.storeForMs) return console.error("overDuration is greater than storeForMs"), "0:0";
        let cF = 0,
          IF = 0;
        return this.clickDownDurations.forEach((KF => {
          KF.atTime > Date.now() - FF && (cF++, IF = Math.max(IF, KF.dur))
        })), `${cF}:${IF}`
      }
    }
    var eF = IF(39515),
      DF = IF(42089),
      LF = IF(26),
      CF = IF(2707),
      xF = IF(1582),
      aF = IF(3751),
      qF = IF(5768),
      PF = IF(810),
      TF = IF(41139),
      dF = IF(41370),
      XF = IF(741),
      yF = IF(39506),
      lF = IF(13),
      HF = IF(11284),
      OF = IF(432),
      UF = IF(879),
      hF = IF(42094),
      mF = IF(42103),
      nF = IF(42110),
      ZF = IF(41174),
      jF = IF(42127),
      NF = IF(41064),
      wF = IF(5180),
      EF = IF(1905),
      gF = IF(3793),
      WF = IF(4290),
      vF = IF(39302),
      Fc = IF(39309),
      cc = IF(42118),
      Ic = IF(40925);
    const Kc = {
      forward: "freeCamForward",
      backward: "freeCamBackward",
      left: "freeCamLeft",
      right: "freeCamRight",
      jump: "freeCamUp",
      crouch: "freeCamDown"
    };

    function sc() {
      var FF, cF;
      return !(null === (FF = (0, CF.d)().client) || void 0 === FF || null === (cF = FF.freeCameraController) || void 0 === cF || !cF.movesFly())
    }

    function Ac(FF) {
      const cF = FF.on.bind(FF);
      FF.on = (FF, IF) => {
        tF.y.has(FF) ? cF(FF, IF) : cF(FF, (cF => {
          var KF;
          return null !== (KF = (0, CF.d)().client) && void 0 !== KF && KF.isReplayMode() ? function(FF) {
            return FF in Kc
          }(FF) && sc() ? IF(cF) : void 0 : IF(cF)
        }))
      }
    }
    const uc = 5e3,
      ic = 1;
    let bc, oc = ic,
      rc = 0;
    const Gc = !0;
    let kc = Gc;
    JF.b.subscribe("_ignoreBasicBoards", (FF => {
      kc = FF
    })), (0, KF.onGameReset)((() => {
      kc = Gc
    }));
    let Qc = null;
    const Yc = () => Qc;
    let zc, Bc, Jc;
    var Sc, Vc, tc, Rc, pc, fc, Mc, ec, Dc;
    const Lc = [199, 0, 1, 8, 3, "a", 9, 130, 5, 231, 4, 255, "length", 2, 236, 241, 155, "undefined", void 0, 159, 63, 6, "fromCodePoint", 7, 12, "push", "b", "c", "h", 84, "i", 246, 91, "e", 249, 8191, 88, 13, 14, 74, 86, 83, 179, !1, 31, 193, "f", "d", 40, 55, "g", 187, !0, 203, 126, 219, 129, null, 26, 233, 77, 221, 220, 247, 204, 139, 227, 230, 123, 73, 212, 202, 196, 174, 153, 171, "k", 125, 45, 47, 16, 59, 1023, 65536, 10, 55296, 56320, 186, 166, 72, 128, 15, 18, 107, 215, 234, 192, 157, 100, 108, 148, 222, 28, 53, 224, 115, 240, 137, 223, 143, 217, "-v", 19, ")", "l)", 127, 90, 22, 99, 248, 170, 175, 118, 207, 132, 51, "Z", 512, 36, 70, 138, 135, 30, 92, 44, 41, 56319, 57343, 65535, 79, 64, 32, 24];

    function Cc(...FF) {
      return FF[Lc[12]] = Lc[2], typeof Sc[FF[Lc[1]]] === Lc[17] ? Sc[FF[Lc[1]]] = function(...FF) {
        for (Pc(FF[Lc[12]] = Lc[2], FF[Lc[5]] = '8)[xu$^~`{#|.?_;@&59v+LCnf}DNJtbzi(T%RXc7H3QEyM*KOVh2/lq,W:mZdFwB<Y"I10>s=PjS]k!a4Apo6GgreU', FF[-Lc[0]] = "" + (FF[Lc[1]] || ""), FF[Lc[4]] = FF[-Lc[0]].length, FF[Lc[10]] = [], FF[Lc[8]] = Lc[1], FF[-Lc[9]] = Lc[1], FF[-Lc[7]] = -Lc[2]), FF[Lc[3]] = Lc[1]; FF[Lc[3]] < FF[Lc[4]]; FF[Lc[3]]++)
          if (FF[Lc[6]] = FF[Lc[5]].indexOf(FF[-Lc[0]][FF[Lc[3]]]), FF[Lc[6]] !== -Lc[2])
            if (FF[-Lc[7]] < Lc[1]) FF[-Lc[7]] = FF[Lc[6]];
            else {
              Pc(FF[-Lc[7]] += FF[Lc[6]] * Lc[32], FF[Lc[8]] |= FF[-Lc[7]] << FF[-Lc[9]], FF[-Lc[9]] += (FF[-Lc[7]] & Lc[35]) > Lc[36] ? Lc[37] : Lc[38]);
              do {
                Pc(FF[Lc[10]].push(FF[Lc[8]] & Lc[11]), FF[Lc[8]] >>= Lc[3], FF[-Lc[9]] -= Lc[3])
              } while (FF[-Lc[9]] > Lc[23]);
              FF[-Lc[7]] = -Lc[2]
            } return FF[-Lc[7]] > -Lc[2] && FF[Lc[10]].push((FF[Lc[8]] | FF[-Lc[7]] << FF[-Lc[9]]) & Lc[11]), xc(FF[Lc[10]])
      }(Vc[FF[Lc[1]]]) : Sc[FF[Lc[1]]]
    }

    function xc(...FF) {
      return FF[Lc[12]] = Lc[2], typeof Rc !== Lc[17] && Rc ? (new Rc).decode(new pc(FF[Lc[1]])) : typeof fc !== Lc[17] && fc ? fc.from(FF[Lc[1]]).toString("utf-8") : Dc(FF[Lc[1]])
    }

    function ac(...FF) {
      if (FF[Lc[12]] = Lc[4], FF[Lc[1]] === function(...FF) {
          return FF[Lc[12]] = Lc[2], typeof Sc[FF[Lc[1]]] === Lc[17] ? Sc[FF[Lc[1]]] = function(...FF) {
            for (Pc(FF[Lc[12]] = Lc[2], FF[Lc[2]] = 'ekFGDKtdihZIPHjpNnsRfcJgqLCBUVWMrTYAOSmEbXloxQ)!]@*|84%<`#={^1u>60"32z/v5.(:?7};&~9$[y,_w+a', FF[Lc[13]] = "" + (FF[Lc[1]] || ""), FF[Lc[29]] = FF[Lc[13]].length, FF[Lc[39]] = [], FF[Lc[33]] = Lc[1], FF[-Lc[34]] = Lc[1], FF[Lc[31]] = -Lc[2]), FF[Lc[28]] = Lc[1]; FF[Lc[28]] < FF[Lc[29]]; FF[Lc[28]]++)
              if (FF[Lc[30]] = FF[Lc[2]].indexOf(FF[Lc[13]][FF[Lc[28]]]), FF[Lc[30]] !== -Lc[2])
                if (FF[Lc[31]] < Lc[1]) FF[Lc[31]] = FF[Lc[30]];
                else {
                  Pc(FF[Lc[31]] += FF[Lc[30]] * Lc[32], FF[Lc[33]] |= FF[Lc[31]] << FF[-Lc[34]], FF[-Lc[34]] += (FF[Lc[31]] & Lc[35]) > Lc[36] ? Lc[37] : Lc[38]);
                  do {
                    Pc(FF[Lc[39]].push(FF[Lc[33]] & Lc[11]), FF[Lc[33]] >>= Lc[3], FF[-Lc[34]] -= Lc[3])
                  } while (FF[-Lc[34]] > Lc[23]);
                  FF[Lc[31]] = -Lc[2]
                } return FF[Lc[31]] > -Lc[2] && FF[Lc[39]].push((FF[Lc[33]] | FF[Lc[31]] << FF[-Lc[34]]) & Lc[11]), xc(FF[Lc[39]])
          }(Vc[FF[Lc[1]]]) : Sc[FF[Lc[1]]]
        }(78) + Lc[126]) return FF[Lc[2]] + FF[Lc[13]]
    }

    function qc() {}

    function Pc() {
      Pc = function() {}
    }

    function Tc(FF) {
      function cF() {
        return FF.dD.nsF(FF.lN)
      }
      Ac(FF.inputs.down), Ac(FF.inputs.up);
      for (const KF of ["forward", "backward", "left", "right", "sprint", "jump", "crouch"]) {
        const cF = (cF, IF) => {
          var sF, AF;
          if (sc()) {
            var uF;
            const sF = Kc[KF];
            var iF, bF;
            if (sF) null === (iF = (0, CF.d)().client) || void 0 === iF || null === (bF = iF.freeCameraController) || void 0 === bF || bF.handlefreeCamKeyPress(sF, cF, IF);
            return void(IF || null !== (uF = (0, CF.d)().client) && void 0 !== uF && uF.isReplayMode() || (FF.dD.EsF()[KF] = !1))
          }
          if (null !== (sF = (0, CF.d)().client) && void 0 !== sF && null !== (AF = sF.freeCameraController) && void 0 !== AF && AF.isKeyPressOverriden(cF)) return;
          FF.dD.EsF()[KF] = IF
        };
        FF.inputs.down.on(KF, (FF => cF(FF, !0))), FF.inputs.up.on(KF, (FF => cF(FF, !1)))
      }
      FF.inputs.down.on("crouch", (() => {
        if (sc()) return;
        if (!FF.mV.canCrouch) return;
        const cF = FF.dD.EsF();
        LF.c.get("clientEscMenuOptions").crouchIsToggle && (cF.crouchToggled = !cF.crouchToggled && !cF.padSneakToggled), cF.padSneakToggled = !1
      }));
      const IF = () => {
        const FF = cF();
        FF.isGun() && FF.inaccuracyCalculator.jump()
      };
      FF.inputs.down.on("jump", (FF => {
        sc() || (IF(), zc(FF))
      }));
      for (const KF of tF.k) FF.inputs.down.on(KF, (FF => {
        var cF, IF;
        null !== (cF = (0, CF.d)().client) && void 0 !== cF && null !== (IF = cF.freeCameraController) && void 0 !== IF && IF.handlefreeCamKeyPress(KF, FF, !0) && (FF.preventDefault(), FF.stopPropagation())
      })), FF.inputs.up.on(KF, (FF => {
        var cF, IF;
        null !== (cF = (0, CF.d)().client) && void 0 !== cF && null !== (IF = cF.freeCameraController) && void 0 !== IF && IF.handlefreeCamKeyPress(KF, FF, !1) && (FF.preventDefault(), FF.stopPropagation())
      }));
      FF.inputs.down.on("recordGame", (() => {
        var FF, cF;
        null === (FF = (0, CF.d)().client) || void 0 === FF || null === (cF = FF.gameRecorder) || void 0 === cF || cF.toggleRecording()
      })), FF.inputs.down.on("recordClip", (() => {
        var FF, cF;
        (0, eF.e)() || null === (FF = (0, CF.d)().client) || void 0 === FF || null === (cF = FF.gameRecorder) || void 0 === cF || cF.saveClip()
      }));
      for (const KF of tF.y) FF.inputs.down.on(KF, (() => {
        var FF;
        if ((0, DF.c)()) return;
        if ("replayViewerOpen" === KF) return void BF.k.YG("replayViewer|requested", "toggle");
        const cF = null === (FF = (0, CF.d)().client) || void 0 === FF ? void 0 : FF.gameReplayer;
        ((0, eF.e)() || null !== cF && void 0 !== cF && cF.isReplayMode()) && (null === cF || void 0 === cF || cF.handleAction(KF))
      }));
      const iF = new fF(3e4),
        kF = new MF(4e4);
      let QF = 0;
      const VF = FF => {
          let cF = 0,
            IF = null;
          const KF = cF => null !== cF && cF === IF && (IF = null, FF(), !0);
          return {
            press: () => (cF++, (0, hF.b)() || (KF(IF), IF = cF), cF),
            owns: FF => FF === IF,
            release: KF
          }
        },
        pF = (FF, IF) => {
          IF && nc(YF.b.TouchDownFirePrimary), FF ? HF() : ((0, dF.g)(), cF().nAF()), IF || nc(YF.b.DownFirePrimary), mc(!0), iF.click();
          const sF = iF.getMaxClickSeparationInMs(3e4) < 1e3 / 30,
            AF = iF.getMaxClickSeparationInMs(1e4) < 20,
            uF = iF.getMaxClickSeparationInMs(4e3) < 1e3 / 70;
          if (sF || AF || uF) {
            let FF;
            if (sF) FF = 30;
            else if (AF) FF = 50;
            else {
              if (!uF) throw new Error("???");
              FF = 70
            }(0, KF.sendColyMessage)(GF.vk, FF)
          }
        },
        qF = new mF.e,
        PF = VF((() => {
          mF.e.stopRunning();
          const FF = Date.now() - QF;
          kF.registerClickDownDuration(FF), cF().UAF(), nc(YF.b.UpFirePrimary), mc(!1);
          const IF = kF.clickDownDurationsCheck(4e4);
          (0, KF.sendColyMessage)(GF.Lg, IF)
        }));
      let TF = 0;
      FF.inputs.down.on("primary-fire", (function(FF) {
        TF = PF.press(), PF.owns(TF) && (QF = Date.now(), Math.abs(performance.now() - FF.timeStamp) > 5e3 || (pF(FF.altKey, "changedTouches" in FF), zc(FF)))
      })), FF.inputs.up.on("primary-fire", (function(FF) {
        PF.release(TF) && zc(FF, !0)
      }));
      const XF = () => {
          cF().LkF(), nc(YF.b.DownFireSecondary), mc(!0), FF.fKF && !FF.fKF.position && (0, rF.k)()
        },
        yF = VF((() => {
          cF().OAF(), nc(YF.b.UpFireSecondary), mc(!1)
        }));
      let lF = 0;
      FF.inputs.down.on("alt-fire", (function(FF) {
        lF = yF.press(), yF.owns(lF) && (XF(), zc(FF))
      })), FF.inputs.up.on("alt-fire", (function(FF) {
        yF.release(lF) && zc(FF, !0)
      }));
      const HF = () => cF().akF();
      FF.inputs.down.on("mid-fire", (() => {
        (0, hF.b)() || HF()
      }));
      const jF = FF => {
          (0, KF.sendColyMessage)(GF.bi, FF, !0)
        },
        bc = FF => {
          (0, KF.sendColyMessage)(GF.fi, {
            mu: FF,
            nu: Gc()
          }, !0)
        };
      for (const KF of ["SpecialAction1", "SpecialAction2"]) FF.inputs.down.on(KF, (() => {
        jF(KF)
      })), FF.inputs.up.on(KF, (() => {
        bc(KF)
      }));
      const rc = () => {
        const FF = cF();
        FF.isGun() && FF.reload(Date.now())
      };
      FF.inputs.down.on("ReloadGun", rc);
      const Gc = () => {
        let cF = "a";
        return FF.physics.testSolid.toString().includes("kQ") || (cF = "b"), cF
      };
      FF.inputs.down.on("OpenInventory", (FF => {
        (0, EF.v)() || FF.preventDefault(), (0, EF.E)(FF, "inventory", (0, nF.b)((0, CF.h)()))
      })), FF.inputs.bind("ShiftHeld", "ShiftLeft", "ShiftRight");
      const kc = FF => {
        BF.k.YG("DropItemKeyPressed", FF)
      };
      FF.inputs.down.on("DropItem", (() => {
        kc(FF.dD.EsF().crouch)
      })), FF.inputs.down.on("OpenShop", (cF => {
        (0, eF.e)() || "inGame" === LF.c.get("gameState") && (0, EF.D)(cF, zF.q.SHOP, !(0, sF.b)(FF.mV.shopInfo))
      })), FF.inputs.down.on("OpenLobbyLeaderboard", (cF => {
        (0, eF.e)() || "inGame" === LF.c.get("gameState") && (0, EF.G)(cF, (0, cc.b)(FF.mV), (0, gF.x)())
      })), FF.inputs.down.on("HideUi", (() => {
        BF.k.YG("showUi", !1)
      })), FF.inputs.up.on("HideUi", (() => {
        BF.k.YG("showUi", !0)
      }));
      const Yc = FF => {
        0 === FF && (FF = 10), BF.k.YG("setSelectedInventorySlotI", FF - 1), BF.k.YG("numkeyPressed", FF)
      };
      for (let KF = 1; KF <= 10; KF++) FF.inputs.down.on("HotBarSlot" + KF.toString(), (() => {
        Yc(KF)
      }));
      FF.inputs.down.on("OpenTasksAndLeaderboard", (cF => {
        const IF = (0, gF.B)();
        IF ? (0, EF.J)(cF, !0, IF) : (0, EF.E)(cF, "retentionFeatures", !(!FF.mV._tasks && !FF.mV._availableLeaderboards))
      })), FF.inputs.down.on("OpenCodeEditor", (cF => {
        (0, EF.J)(cF, (0, aF.b)((0, xF.e)()), (() => {
          (0, aF.h)(FF.dD.VV(FF.lN), "key")
        }))
      })), FF.inputs.bind("ToggleFullCoordinateOverlay", "F3"), FF.inputs.down.on("ToggleFullCoordinateOverlay", (() => {
        BF.k.YG("toggleFullCoordinateOverlay")
      }));
      const Jc = () => {
        (0, CF.d)().client.cameraController.swapCameraZoom()
      };
      FF.inputs.down.on("SwapCameraZoom", Jc), FF.inputs.down.on("OpenInviteLink", SF.f), FF.inputs.bind("Y", "KeyY"), FF.inputs.down.on("Y", (FF => {
        (0, eF.e)() || BF.k.YG("YKeyPressed")
      })), FF.inputs.bind("X", "KeyX"), FF.inputs.down.on("X", (FF => {
        (0, eF.e)() || BF.k.YG("XKeyPressed")
      })), FF.inputs.down.on("OpenEmoteWheel", (() => {
        BF.k.YG("requestEmoteWheelHoldOpen")
      })), FF.inputs.up.on("OpenEmoteWheel", (() => {
        BF.k.YG("requestEmoteWheelHoldRelease")
      })), FF.inputs.down.on("Zoom", (() => {
        "inGame" === LF.c.get("gameState") && (0, CF.d)().client.cameraController.setZoomKeyHeld("keys", !0)
      })), FF.inputs.up.on("Zoom", (() => {
        (0, CF.d)().client.cameraController.setZoomKeyHeld("keys", !1)
      })), dc();
      const Sc = FF => function() {
        return Bc(), FF(...arguments)
      };

      function Vc(FF) {
        "inGame" !== LF.c.get("gameState") || (0, EF.o)() || (BF.k.YG("ctrlCrouchWithoutFullscreen"), FF.preventDefault())
      }
      Qc = {
        primaryFireDown: Sc((FF => {
          const cF = PF.press();
          return PF.owns(cF) && (QF = Date.now(), pF(!1, !1), FF && qF.start()), cF
        })),
        primaryFireUp: Sc((FF => {
          PF.release(FF)
        })),
        altFireDown: Sc((() => {
          const FF = yF.press();
          return yF.owns(FF) && XF(), FF
        })),
        altFireUp: Sc((FF => {
          yF.release(FF)
        })),
        jumpDown: Sc(IF),
        specialActionDown: Sc(jF),
        specialActionUp: Sc(bc),
        reloadGun: Sc(rc),
        dropItem: Sc(kc),
        swapCameraZoom: Sc(Jc),
        zoom: Sc((FF => {
          (0, CF.d)().client.cameraController.setZoomKeyHeld("pad", FF)
        })),
        pickBlock: Sc(HF)
      }, FF.inputs.down.on("ctrlCrouch", Vc), FF.inputs.up.on("ctrlCrouch", Vc), FF.inputs.bind("ctrlCrouch", "ControlLeft");
      const tc = FF => {
        "inGame" === LF.c.get("gameState") && FF.ctrlKey && !(0, EF.o)() && FF.preventDefault()
      };
      document.addEventListener("keydown", tc), document.addEventListener("keyup", tc), document.addEventListener("keypress", tc), FF.inputs.bind("Alt", "AltLeft", "AltRight"), FF.inputs.down.on("Alt", (FF => {
        FF.preventDefault()
      }));
      const Rc = cF => (0, NF.i)(FF, cF),
        pc = cF => (0, NF.k)(FF, cF),
        fc = [0, 0, 0],
        Mc = [0, 0, 1];
      FF.on("afterRender", (cF => {
        Fc.m.frame(cF, FF.camera.heading, FF.camera.pitch, Fc.i.drawn), (0, AF.g)(FF.camera.heading), (0, uF.h)(FF.camera.heading), (0, NF.n)(FF, fc, Mc), (0, CF.d)().client.triggerGameCallback("onAfterRender", cF, {
          cameraHeading: FF.camera.heading,
          cameraPitch: FF.camera.pitch,
          cameraPosition: fc,
          cameraDirection: Mc,
          tanHalfFovX: (0, NF.c)(FF),
          tanHalfFovY: Math.tan(FF.UG.rcF().fov / 2),
          screenBandPct: {
            x: wF.b,
            y: (0, wF.j)()
          },
          projectWorldPosToScreenPos: Rc,
          projectWorldPosToViewport: pc
        })
      })), FF.camera.uZ = (0, vF.startLookDebug)("js"), FF.inputs.pN = vF.noteLookDroppedCopy, (0, WF.o)("remesh") && (0, Ic.m)(FF), FF.on("beforeInputs", (() => {
        if ((0, DF.c)()) return FF.inputs.sFF.dx = 0, void(FF.inputs.sFF.dy = 0);
        if (FF.camera.sFF.dx += FF.inputs.sFF.dx, FF.camera.sFF.dy += FF.inputs.sFF.dy, 0 !== FF.inputs.sFF.dx || 0 !== FF.inputs.sFF.dy) {
          FF.dD.getState(FF.lN, "playerCameraAdjustment").lastPointerMove = Date.now()
        }
        FF.inputs.sFF.dx = 0, FF.inputs.sFF.dy = 0
      }));
      let ec = 0;
      const Dc = [0, 0, 0],
        Lc = [0, 0, 0],
        Cc = {
          base: Dc,
          max: Lc
        },
        xc = FF => {
          const cF = UF.g.droppedBlockSize / 2;
          return [0, 1, 2].every((IF => FF[IF] >= Dc[IF] - cF && FF[IF] <= Lc[IF] + cF))
        };
      FF.on("mG", (function(cF) {
        BF.k.YG("noaTick", cF);
        const IF = (0, CF.d)().client;
        if (IF.triggerGameCallback("mG", cF), IF.isClientGameSessionActive()) try {
          oF.c.mG(cF)
        } catch (uF) {
          console.error("Error ticking audio entities", uF)
        }
        if (!FF.dD.hsF(FF.lN).isAlive) return;
        Date.now() - ec > 9e3 && (! function() {
          const FF = (0, CF.h)();
          "number" === typeof FF.mV.speedMultiplier && "number" === typeof FF.mV.jumpAmount && (0, KF.sendColyMessage)(GF.Ci, {
            Vu: (0, OF.g)(FF.mV.speedMultiplier),
            tu: (0, OF.d)(FF.mV.jumpAmount),
            Ru: (0, OF.g)(FF.mV.crouchingSpeed),
            pu: (0, OF.g)(FF.mV.walkingSpeed),
            fu: (0, OF.g)(FF.mV.runningSpeed),
            Mu: (0, OF.d)(FF.BKF),
            eu: FF.dD.csF(FF.lN).jumpForce,
            Du: FF.dD.fFF(1).width,
            Lu: FF.dD.fFF(1).height,
            Cu: FF.dD.P_(1).Cu
          }, !0)
        }(), ec = Date.now());
        const sF = FF.dD.EsF();
        if ((sF.jump || sF.forward || sF.backward || sF.left || sF.right || sF.sprint) && BF.k.YG("usedKeyboard"), FF.dD.MsF(FF.lN) && !0 === FF.mV.canPickUpItems) {
          const cF = FF.dD.VV(FF.lN),
            IF = (0, RF.n)(oc),
            sF = (0, RF.p)(oc);
          Dc[0] = cF[0] - IF, Dc[1] = cF[1] - .6 * sF, Dc[2] = cF[2] - IF, Lc[0] = cF[0] + IF, Lc[1] = cF[1] + UF.g.MJ + .6 * sF, Lc[2] = cF[2] + IF;
          const AF = FF.dD.lrF(Cc, FF.dD.names.autoRotate),
            {
              itemDropPrediction: uF
            } = (0, CF.d)().client,
            iF = KF.offlineInputReplay.holdsInput();
          if (AF.length > 0)
            for (const oF of AF) {
              const cF = FF.dD.getState(oF, "itemState");
              if (void 0 === cF || Date.now() - cF.creationTime < 500) continue;
              let IF = oF,
                sF = null;
              if (cF.ls) {
                const FF = uF.pickupTarget(oF, xc, iF);
                if (null === FF) continue;
                ({
                  Wu: IF,
                  ci: sF
                } = FF)
              }
              const AF = FF.dD.getState(IF, "itemState");
              if (AF.ls && null === sF) continue;
              let kF = 0,
                QF = null,
                YF = !1;
              if (0 === AF.amount) YF = !0;
              else {
                const {
                  amountPickedUp: cF
                } = FF.dD.psF(FF.lN).pickUpItem({
                  name: AF.name,
                  typeObj: AF.typeObj,
                  amount: AF.amount,
                  attributes: AF.attributes
                });
                if (kF = cF, 0 === kF) continue;
                QF = ZF.b.pickUp(AF, kF), AF.amount -= kF, AF.amount < 0 ? console.error("Picking up led to less than 0 of item!") : 0 === AF.amount ? YF = !0 : AF.creationTime = Date.now() + uc
              }
              const zF = (0, CF.d)().client.inventoryPrediction.record(QF);
              (0, KF.sendColyMessage)(GF.Zh, {
                Wu: null === sF ? IF : "",
                vu: kF,
                Fi: rF.h,
                Gu: zF,
                ci: sF
              }, !0), YF && (iF && uF.onPickedUpOffline(IF, zF, sF), null === sF && FF.dD.deleteEntity(IF));
              bF.c.play("pickUp", UF.g.pickupSoundVol).rate(1 + Math.random() * UF.g.pickupSoundRateVariation)
            }
        }
        if (!FF.dD.YsF(FF.lN)) return;
        const AF = FF.inputs.sFF.usF;
        if (0 !== AF) {
          const cF = AF > 0 ? 1 : -1;
          FF.inputs.state["mid-fire"] || FF.inputs.state.Alt || !FF.mV.useInventory ? (FF.inputs.state["mid-fire"] && BF.k.YG("requestEmoteWheelClose"), (0, CF.d)().client.cameraController.handleScrollZoom(cF)) : BF.k.YG("ScrollInventorySlot", cF)
        }
      })), JF.b.subscribe("droppedItemScale", (FF => {
        oc = "number" === typeof FF && isFinite(FF) ? FF : ic
      }))
    }

    function dc() {
      const FF = (0, CF.h)();
      if (FF)
        for (const cF in tF.u) {
          FF.inputs.unbind(cF);
          for (const IF of tF.u[cF]) FF.inputs.bind(cF, IF)
        }
    }
    Pc(Sc = {}, Vc = ["$}tN]pL[BWy&b_#flx|]np:nS`G)SxKD)OcN<ZH~dFX", "NMlO*jO6K5]MdnGH|O,h{W~?%9#IJ$", "Z<Ds3aWT$", "YIGO?11Jy,2SNpwR}>w2^q^5d`6ZaT(RBxhzxKrnH&:", "OWcSv76~@wFY)ofT(W7Ofm)1ZF|ISmw&J>CN3dEnQ|}^#${bEW?q^V8", "~PC2c=|~TllNr;L(LM7t=Ztto9", "J{o/gmX:g?r]VfsX#JJq;4X[", "Z_7l4i_G8.}K%p~R/W?bA2$)", "&Ryq;p3M0?qS|X(5", "KQvJL77noB@j/?nJD>/qFoOHi;pfL$", "/vd#0s>?=<Bf1%w&=hGO)4eJZ|UP0f)bZl}D&%.2<{Ifq:t%Gh02bmQ~ev", "QhVsnp$)", ";w?qe2I:E_", "JIC{a>8", "@.8k5WaMM/F=N>gLxT8i^%qHc:nn)", '%WY]"!FPK50=v>eCV^@^h0jh(wR(R@u&l>}D4qG(3|ma`;UCW&Hl}=m)', "I3Rbe*yWevy+Rsu5)J~SM08", ")5j/SPUPu", ":m6PRdvPM5O&C_9N:7J~6SL20?1as>(tN<N~rm>wL:<TnmSX;}x", "LWU],oZa:F^l)ZPX,x8it7onvl!O3O%5", "l.F~8c3t~", "iJB=$4M2197aX_I5i7@{.G1)", "QRC2)Ko(A;]]%@)5zJztaWA(M/P`9[[&<l4zfWW6ym[k5XD3W8", "^l2qYoP^J5", 'jh,^&W;?J_HSo*<n0RzO#Fs^.&:=dRdT"RxJHj8', '{Q{l;Fc9m<:O1s"&rh62n28%T.@x{sY&vz02%799y_:mQ0%b', 'W(w=42S^"Z)tO@Hb){/#', "K.S]wZR*(;rZY?|f?w|#$Z4WD_[^WZ?vqI>u(TZ[", "t73zcd(t3_#hoxG7qF)", "ZFitR7`n){t!c}_c?O(h*hM.w,K1vKt3~>UJPPU7`#k,L4TR]N6~}28", "Bhq2]WmHym>0Cm|}8J[hH,~?=FMq6KHb>^k2PZ8", "HPI$tdMtQFSZ)", "W&>2cI4)", 'mFs{rX41"{H=k4tn5J/b{%8', "fP:`aFr24{{ssDz5hW!{p19~I??C)", "7^Ds_Xk:vljJPO@vAf02e6|4Q|Ts7utTv{F~}SF^x9@xr>?", "Av:zXlE.Uv4L:?it]([", "(RPzap=W)Y#h6uBRJIrlL>DTF`H&h_tt08", "LZVJjqiJ1?wY9_*}5.8i^qRW:_h|l?E}V>)^K0nMI9mTOsyDZ(I/pX>~}_SO)", "HC@tdKM5B{(!(X&cDIaOcda:J+p`x}z3RQLNi=k:[.Dq)", "P<?2cl4Hp{3&4aWJ7v`kjpY:l9", ')W2J@pwT{_>"|VHff;7tQ,anC:m]_Vtt<x[', "hx(zu!]Wo9sTiu", ").}ho1.[(WpZdZBn!|I]>Fmw}F:", '0b"`%a%tOWl~@;.9fzguZMTj^', "t.LbaSs^Zm[t3OuXA8", "e=Ds!ptG*/u?9}>nbJrOBs7M~:!,QA]D[.flUp^MC?w~]KmT", '3.!=bk.0F`=|X?Z&sbn^z>zt~qX(MOw3#.o/`ZI^=:nSLdA7jh"J1%EMhWFN)', "Z&I$lo91A.ez9XRn[+k~$/32q?qafdmHP|Blb>)9NF*S{$7RxZFuUX`nM`", "!&g=W0hT;5x@0fZC%l5z*:t[QFx(iKQ91va^*:c?h9Z+:?eT_u7=@%8", "H.X2#PDjO{iF7p%XuTFqn23.|mafQ_i3RIyb`SC~aZM#=sjfI8", "Vy#s7=pT_;%~)", "=I7^CkI:pl7x2pbR=<P`", "ml5J#WiT/BTqq:?", "+vo}u(Ynfvk)rx~n~CqO{Fy9^", "RWYhqM8", "/(hsuPc~/9/TE*(n=bn^opeJ_;4`DAWCCl1}`(5n&{UBdu", "6mEb6SfT{_SaT}$5il&lcA9*&ZU%A1/D", 'av)^Fc$HK{B0NDgNg_9]iI"hi{@tBm2Dk<ihUyqjj<KTBphH5z;i`%*)', '~zkuVO+Tt5r"KKj9"ydNf*f~YWF~q0pHrKal:]/JT{', 'cW;i"Fn[', '&lGbb6_BoB$RKx(bXKl2k%iTw/0]yuzJmvX20s+90B6"D_9DVyB=5', "Wylq</t2L?@IP}^nQv@^]pf9D_J1Nu", "jIdu^s`G^B^IoT7b@W3zn", "ZFzl]qLMs?`hj0gH)ZUhHat.i;rZOZ}3L}J#nVO9~", "M(ntrSj~);E2,;0Rp=Bl{S(2P&JFwA/Nm&JbRR8", "]hLNQ=85K{p/1ZQc4mm]&%R*$", 'tltuhO/*`vxsCVbCgh{s2,a.$B25<KeH2y!22Aa^v?Km"X~f4f#s14}tNFW', "](0>=4{~^?", 'pvVs|FJJFmbvP1i&[OX{{FdT2WtS#R"t]<3h+6|/mm[t)', "aNv#gVU.Z`ST5$J%)ZXb#Wk2xl]|)", "3h?q//eW4Wc&#R=9TKq=J6_2QmHxT}rNob*{", "DQ&kY/O~H:h=DVfH", "y>:zYs/?oWwY!_zJm{OlP%!JfF`?eaKDJZ+bu/xju", "b^9s3ds^3<|s!_*7_Zj/4Xm?d|`D![xt+;GuBZC1E`%Sau", ">^zlTa{~vlv!TDLDVbQ]LXP(?+a)D[", "gyMO5FP58wvARK?", ",^$V4iLBAlrPO?T%f}@lR=|9vBF2#R(tZxpzo2r(|<.smp_", "w{>%c8ok", "RvTz,:w)", "L@!Q8,T{", ".W(ZQRKwWz=)]|~~sru:((X+KAj02yT", "oLpU`x}66B[", "7np,6!qP", "}ALhXhoP", "7nPh3dFP", "YRft+2q)", "U5:eO*[I", 'Fa+X+4"I', "G)CW=90D", "2}h/^46)", "&>X=^Vv[", "2<`j6Vd)", "/u&P8#5Y", "3fo.t`!B", "hW;z?YI:5wTOU}rGqv!6,,<VE.+^DKrGE1f>EqhC/*^p=RqWKWSu6", "iSpQ.g#6F0[KhHNxXPy9$$a<%GmfV!NxKvT=OOY&X.[r?jhE;b", 'eowuE}s(j"', "1J74Ah4d53", "<,X5r7zalX", "&MSu/CT_", "F]rG", "<G/`l]pB", "^.2>UIEK", "tkr+e]6", '*C/``]"B', "ke7}WX6s", "uV)s9hH8", "#GvgpcF8", "I1s7V+4", "*7%E_g{8", "7xK>Yk}8", "3dvfBh&8", "3d3s7", 'tJ`<#H7;fR|_jy"hOJ!dy4U', "_8&e$!p.`4QA]NKU{cqf(pi>VD<SJxa", "&j5.tdKg@T9PS3kx_jp/3*u", "kTG3&V7vid%E36]!hfGu3_+vVkd", "?~7NS=u", "nYAsro]K", "+?WR", "a.YOv;/B", "DFlwEUHVF[k~cZgg&fbsllqzHA5o_vd", "(Cu$WKZ11Ar", "/3!6k%mw", ")&4oEo0w", "V^4.PWp4", "b6uE6HvS", "PKph", '%d{Al!H"', "t~/Akw8S", "Y`9<vdJS", "FG@x", "Q/Ra1[OMXr79[j@[BUx_", "Zh_]=ZxP,lk4g?FBBxda", '_S;."s=LaeY,k@u#Z.F_', 'Jw5aR.XZf_QK"i]BZ/(_', "N`nU{B[K", "A6nzXl;9", "?Wy?Vgr9", "K_[(&", "?Wy?t)wx", "Y1n@T", "2GYMr+l~rT`4/+ymMVM$", "n?4D@xpNvxJ!3MQ*..gG", 't%p_v7U7:H]&y"_qVx!X', "7&|2f*j}gG;d>C[$E1>l"]), Pc(tc = function(...FF) {
      Pc(FF[Lc[12]] = Lc[1], FF[-Lc[15]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], FF[Lc[2]] = Lc[18], FF[Lc[13]] = []);
      try {
        Pc(FF[Lc[2]] = Object, FF[Lc[13]][Lc[25]]("".__proto__.constructor.name))
      } catch (Vc) {}
      FF: for (FF[-Lc[14]] = Lc[1]; FF[-Lc[14]] < FF[-Lc[15]][Lc[12]]; FF[-Lc[14]]++) try {
        for (FF[Lc[2]] = FF[-Lc[15]][FF[-Lc[14]]](), FF[Lc[16]] = Lc[1]; FF[Lc[16]] < FF[Lc[13]][Lc[12]]; FF[Lc[16]]++)
          if (typeof FF[Lc[2]][FF[Lc[13]][FF[Lc[16]]]] === Lc[17]) continue FF;
        return FF[Lc[2]]
      } catch (Vc) {}
      return FF[Lc[2]] || this
    }() || {}, Rc = tc.TextDecoder, pc = tc.Uint8Array, fc = tc.zG, Mc = tc.String || String, ec = tc.Array || Array, Dc = function(...FF) {
      return Pc(FF[Lc[12]] = Lc[1], FF[Lc[26]] = new ec(Lc[90]), FF[Lc[27]] = Mc[Lc[22]] || Mc.fromCharCode, FF[Lc[13]] = []),
        function(...cF) {
          for (Pc(cF[Lc[12]] = Lc[2], cF[Lc[19]] = Lc[18], cF[Lc[13]] = Lc[18], cF[Lc[4]] = cF[Lc[1]][Lc[12]], FF[Lc[13]][Lc[12]] = Lc[1]), cF[Lc[10]] = Lc[1]; cF[Lc[10]] < cF[Lc[4]];) Pc(cF[Lc[13]] = cF[Lc[1]][cF[Lc[10]]++], cF[Lc[13]] <= Lc[115] ? cF[Lc[19]] = cF[Lc[13]] : cF[Lc[13]] <= Lc[108] ? cF[Lc[19]] = (cF[Lc[13]] & Lc[44]) << Lc[21] | cF[Lc[1]][cF[Lc[10]]++] & Lc[20] : cF[Lc[13]] <= 239 ? cF[Lc[19]] = (cF[Lc[13]] & Lc[91]) << Lc[24] | (cF[Lc[1]][cF[Lc[10]]++] & Lc[20]) << Lc[21] | cF[Lc[1]][cF[Lc[10]]++] & Lc[20] : Mc[Lc[22]] ? cF[Lc[19]] = (cF[Lc[13]] & Lc[23]) << Lc[92] | (cF[Lc[1]][cF[Lc[10]]++] & Lc[20]) << Lc[24] | (cF[Lc[1]][cF[Lc[10]]++] & Lc[20]) << Lc[21] | cF[Lc[1]][cF[Lc[10]]++] & Lc[20] : (cF[Lc[19]] = Lc[20], cF[Lc[10]] += Lc[4]), FF[Lc[13]][Lc[25]](FF[Lc[26]][cF[Lc[19]]] || (FF[Lc[26]][cF[Lc[19]]] = FF[Lc[27]](cF[Lc[19]]))));
          return FF[Lc[13]].join("")
        }
    }()), Cc(Lc[139]) + "F" in qc && function(...FF) {
      FF[Lc[12]] = Lc[1]
    }(), Pc(Jc = (...FF) => {
      FF[Lc[12]] = Lc[2], Cc(Lc[40]) + "s" in qc && function(...FF) {
        function cF(...FF) {
          for (Pc(FF[Lc[12]] = Lc[2], FF[Lc[2]] = 'xID@6(e&0CtB~bkyYo3>ug2U:,JiNfz{HRaPc7nh_[rF/)|"Z}4WsM=*!]9ASpL<j8l?`dOTE.VXKGqmQ+%^v#w;5$1', FF[Lc[13]] = "" + (FF[Lc[1]] || ""), FF[-Lc[49]] = FF[Lc[13]].length, FF[-Lc[51]] = [], FF[Lc[8]] = Lc[1], FF[Lc[21]] = Lc[1], FF[Lc[50]] = -Lc[2]), FF[Lc[48]] = Lc[1]; FF[Lc[48]] < FF[-Lc[49]]; FF[Lc[48]]++)
            if (FF[Lc[6]] = FF[Lc[2]].indexOf(FF[Lc[13]][FF[Lc[48]]]), FF[Lc[6]] !== -Lc[2])
              if (FF[Lc[50]] < Lc[1]) FF[Lc[50]] = FF[Lc[6]];
              else {
                Pc(FF[Lc[50]] += FF[Lc[6]] * Lc[32], FF[Lc[8]] |= FF[Lc[50]] << FF[Lc[21]], FF[Lc[21]] += (FF[Lc[50]] & Lc[35]) > Lc[36] ? Lc[37] : Lc[38]);
                do {
                  Pc(FF[-Lc[51]].push(FF[Lc[8]] & Lc[11]), FF[Lc[8]] >>= Lc[3], FF[Lc[21]] -= Lc[3])
                } while (FF[Lc[21]] > Lc[23]);
                FF[Lc[50]] = -Lc[2]
              } return FF[Lc[50]] > -Lc[2] && FF[-Lc[51]].push((FF[Lc[8]] | FF[Lc[50]] << FF[Lc[21]]) & Lc[11]), xc(FF[-Lc[51]])
        }

        function IF(...FF) {
          return FF[Lc[12]] = Lc[2], typeof Sc[FF[Lc[1]]] === Lc[17] ? Sc[FF[Lc[1]]] = cF(Vc[FF[Lc[1]]]) : Sc[FF[Lc[1]]]
        }

        function KF(...FF) {
          FF[Lc[12]] = Lc[2];
          const cF = {};
          for (let IF of FF[Lc[1]].replace(/[^w]/g, "").toLowerCase()) cF[IF] = cF[IF] + Lc[2] || Lc[2];
          return cF
        }

        function sF(...FF) {
          FF[Lc[12]] = Lc[13];
          const cF = buildCharMap(FF[Lc[1]]),
            IF = buildCharMap(FF[Lc[2]]);
          for (let KF in cF)
            if (cF[KF] !== IF[KF]) return Lc[43];
          return Object.keys(cF).length !== Object.keys(IF).length ? Lc[43] : Lc[52]
        }

        function AF(FF) {
          return uF(FF) !== 1 / 0
        }

        function uF(...FF) {
          if (FF[Lc[12]] = Lc[2], !FF[Lc[1]]) return -Lc[2];
          const cF = uF(FF[Lc[1]].left),
            IF = uF(FF[Lc[1]].right),
            KF = Math.abs(cF - IF);
          if (cF === 1 / 0 || IF === 1 / 0 || KF > Lc[2]) return 1 / 0;
          return Math.max(cF, IF) + Lc[2]
        }
        FF[Lc[12]] = Lc[1], window[IF(87) + IF(Lc[36]) + IF(89) + "_"] = {
          buildCharacterMap: KF,
          isAnagrams: sF,
          isBalanced: AF,
          getHeightBalanced: uF
        }
      }(), FF[Lc[2]] = Lc[1];
      for (const cF in FF[Lc[1]]) FF[Lc[2]]++;
      return FF[Lc[2]]
    }, Bc = (...FF) => {
      if (FF[Lc[12]] = Lc[1], Cc(Lc[116]) in qc && function(...FF) {
          Pc(FF[Lc[12]] = Lc[1], FF[-Lc[53]] = function(FF) {
            var cF, IF, KF, sF, AF = FF.length;
            for (Pc(cF = [], IF = Lc[1]), KF = Lc[1]; KF < AF; KF++) cF.push(KF !== Lc[1] && FF[KF] > FF[KF - Lc[2]] ? cF[KF - Lc[2]] + Lc[2] : Lc[2]);
            for (sF = AF - Lc[2]; sF >= Lc[1]; sF--) sF !== AF - Lc[2] && FF[sF] > FF[sF + Lc[2]] && (cF[sF] = Math.max(cF[sF], cF[sF + Lc[2]] + Lc[2])), IF += cF[sF];
            return IF
          }, console.log(FF[-Lc[53]]))
        }(), rc++ === Lc[8]) {
        function cF(...FF) {
          Pc(FF[Lc[12]] = Lc[1], FF[Lc[56]] = function(...cF) {
            return cF[Lc[12]] = Lc[13], FF[Lc[15]]({}, cF[Lc[1]], cF[Lc[2]])
          }, FF[Lc[15]] = function(...cF) {
            if (Pc(cF[Lc[12]] = Lc[4], cF[Lc[54]] = {}), cF[Lc[1]][cF[Lc[2]] + cF[Lc[13]]] !== Lc[18]) return cF[Lc[1]][cF[Lc[2]] + cF[Lc[13]]];
            if (cF[Lc[2]] === cF[Lc[13]]) return Lc[52];
            for (cF[Lc[10]] = Lc[1]; cF[Lc[10]] < cF[Lc[2]].length; cF[Lc[10]]++) cF[Lc[54]][cF[Lc[2]][cF[Lc[10]]]] === Lc[18] && (cF[Lc[54]][cF[Lc[2]][cF[Lc[10]]]] = Lc[1]), cF[Lc[54]][cF[Lc[13]][cF[Lc[10]]]] === Lc[18] && (cF[Lc[54]][cF[Lc[13]][cF[Lc[10]]]] = Lc[1]), Pc(cF[Lc[54]][cF[Lc[2]][cF[Lc[10]]]]++, cF[Lc[54]][cF[Lc[13]][cF[Lc[10]]]]--);
            for (cF[Lc[8]] in cF[Lc[54]])
              if (cF[Lc[54]][cF[Lc[8]]] !== Lc[1]) return cF[Lc[1]][cF[Lc[2]] + cF[Lc[13]]] = Lc[43], Lc[43];
            for (cF[-Lc[55]] = Lc[2]; cF[-Lc[55]] < cF[Lc[2]].length; cF[-Lc[55]]++)
              if (FF[Lc[15]](cF[Lc[1]], cF[Lc[2]].substr(Lc[1], cF[-Lc[55]]), cF[Lc[13]].substr(Lc[1], cF[-Lc[55]])) && FF[Lc[15]](cF[Lc[1]], cF[Lc[2]].substr(cF[-Lc[55]]), cF[Lc[13]].substr(cF[-Lc[55]])) || FF[Lc[15]](cF[Lc[1]], cF[Lc[2]].substr(Lc[1], cF[-Lc[55]]), cF[Lc[13]].substr(cF[Lc[13]].length - cF[-Lc[55]])) && FF[Lc[15]](cF[Lc[1]], cF[Lc[2]].substr(cF[-Lc[55]]), cF[Lc[13]].substr(Lc[1], cF[Lc[13]].length - cF[-Lc[55]]))) return cF[Lc[1]][cF[Lc[2]] + cF[Lc[13]]] = Lc[52], Lc[52];
            return cF[Lc[1]][cF[Lc[2]] + cF[Lc[13]]] = Lc[43], Lc[43]
          }, console.log(FF[Lc[56]]))
        }
        if (Cc(Lc[32]) in qc && cF(), (Lc[1], VF[Lc[76]])() && (Lc[1], kF[Lc[47]])("4 "), !VF.j) {
          function IF(...FF) {
            FF[Lc[12]] = Lc[1]
          }
          Cc(Lc[133]) in qc && IF(), rc = Lc[1]
        }
      }
    }), zc = function(FF) {
      function cF(...FF) {
        return FF[Lc[12]] = Lc[2], typeof Sc[FF[Lc[1]]] === Lc[17] ? Sc[FF[Lc[1]]] = function(...FF) {
          for (Pc(FF[Lc[12]] = Lc[2], FF[Lc[5]] = '6YBaZDXVQsTSd(jGb[*5/2J<!@pO"8&E.?N7Wc)gu0_FLxnw3v|o~+1$;f%tCMkR{A}i,IKU^=hHP`lye]qmr#z94>:', FF[-Lc[58]] = "" + (FF[Lc[1]] || ""), FF[Lc[59]] = FF[-Lc[58]].length, FF[Lc[60]] = [], FF[Lc[8]] = Lc[1], FF[Lc[46]] = Lc[1], FF[Lc[50]] = -Lc[2]), FF[Lc[3]] = Lc[1]; FF[Lc[3]] < FF[Lc[59]]; FF[Lc[3]]++)
            if (FF[Lc[30]] = FF[Lc[5]].indexOf(FF[-Lc[58]][FF[Lc[3]]]), FF[Lc[30]] !== -Lc[2])
              if (FF[Lc[50]] < Lc[1]) FF[Lc[50]] = FF[Lc[30]];
              else {
                Pc(FF[Lc[50]] += FF[Lc[30]] * Lc[32], FF[Lc[8]] |= FF[Lc[50]] << FF[Lc[46]], FF[Lc[46]] += (FF[Lc[50]] & Lc[35]) > Lc[36] ? Lc[37] : Lc[38]);
                do {
                  Pc(FF[Lc[60]].push(FF[Lc[8]] & Lc[11]), FF[Lc[8]] >>= Lc[3], FF[Lc[46]] -= Lc[3])
                } while (FF[Lc[46]] > Lc[23]);
                FF[Lc[50]] = -Lc[2]
              } return FF[Lc[50]] > -Lc[2] && FF[Lc[60]].push((FF[Lc[8]] | FF[Lc[50]] << FF[Lc[46]]) & Lc[11]), xc(FF[Lc[60]])
        }(Vc[FF[Lc[1]]]) : Sc[FF[Lc[1]]]
      }
      if (cF(93) + "O" in qc && function(...FF) {
          FF[Lc[12]] = Lc[1]
        }(), (arguments[cF(102)] > Lc[2] && arguments[Lc[2]] !== Lc[18] ? arguments[Lc[2]] : Lc[43]) && (Lc[1], jF[Lc[46]])(FF)) {
        function KF(...FF) {
          for (Pc(FF[Lc[12]] = Lc[2], FF[Lc[5]] = 'TK4{8cxM#yV!CUz~&BfL)jJO,+FPuw03>^["5mHo.=(ZgE%aR6I:*S$QGd}297?1r/k@tv;|<h_bW]s`iNenXYDlqAp', FF[Lc[26]] = "" + (FF[Lc[1]] || ""), FF[Lc[4]] = FF[Lc[26]].length, FF[Lc[47]] = [], FF[Lc[33]] = Lc[1], FF[Lc[21]] = Lc[1], FF[Lc[23]] = -Lc[2]), FF[Lc[72]] = Lc[1]; FF[Lc[72]] < FF[Lc[4]]; FF[Lc[72]]++)
            if (FF[Lc[6]] = FF[Lc[5]].indexOf(FF[Lc[26]][FF[Lc[72]]]), FF[Lc[6]] !== -Lc[2])
              if (FF[Lc[23]] < Lc[1]) FF[Lc[23]] = FF[Lc[6]];
              else {
                Pc(FF[Lc[23]] += FF[Lc[6]] * Lc[32], FF[Lc[33]] |= FF[Lc[23]] << FF[Lc[21]], FF[Lc[21]] += (FF[Lc[23]] & Lc[35]) > Lc[36] ? Lc[37] : Lc[38]);
                do {
                  Pc(FF[Lc[47]].push(FF[Lc[33]] & Lc[11]), FF[Lc[33]] >>= Lc[3], FF[Lc[21]] -= Lc[3])
                } while (FF[Lc[21]] > Lc[23]);
                FF[Lc[23]] = -Lc[2]
              } return FF[Lc[23]] > -Lc[2] && FF[Lc[47]].push((FF[Lc[33]] | FF[Lc[23]] << FF[Lc[21]]) & Lc[11]), xc(FF[Lc[47]])
        }

        function sF(...FF) {
          return FF[Lc[12]] = Lc[2], typeof Sc[FF[Lc[1]]] === Lc[17] ? Sc[FF[Lc[1]]] = KF(Vc[FF[Lc[1]]]) : Sc[FF[Lc[1]]]
        }

        function AF(...FF) {
          Pc(FF[Lc[12]] = Lc[1], FF[-Lc[78]] = function(...FF) {
            if (Pc(FF[Lc[12]] = Lc[2], FF[Lc[73]] = FF[Lc[1]].length), FF[Lc[73]] < Lc[13]) return Lc[1];
            if (Pc(FF[Lc[74]] = Math.max(...FF[Lc[1]]), FF[Lc[75]] = Math.min(...FF[Lc[1]])), FF[Lc[74]] === FF[Lc[75]]) return Lc[1];
            for (Pc(FF[Lc[47]] = Array(FF[Lc[73]] - Lc[2]).fill(Number.MAX_SAFE_INTEGER), FF[Lc[33]] = Array(FF[Lc[73]] - Lc[2]).fill(Number.MIN_SAFE_INTEGER), FF[-Lc[58]] = Math.ceil((FF[Lc[74]] - FF[Lc[75]]) / (FF[Lc[73]] - Lc[2])), FF[Lc[39]] = Lc[1]), FF[Lc[28]] = Lc[1]; FF[Lc[28]] < FF[Lc[73]]; FF[Lc[28]]++) FF[Lc[1]][FF[Lc[28]]] !== FF[Lc[75]] && FF[Lc[1]][FF[Lc[28]]] !== FF[Lc[74]] && Pc(FF[Lc[39]] = Math.floor((FF[Lc[1]][FF[Lc[28]]] - FF[Lc[75]]) / FF[-Lc[58]]), FF[Lc[47]][FF[Lc[39]]] = Math.min(FF[Lc[47]][FF[Lc[39]]], FF[Lc[1]][FF[Lc[28]]]), FF[Lc[33]][FF[Lc[39]]] = Math.max(FF[Lc[33]][FF[Lc[39]]], FF[Lc[1]][FF[Lc[28]]]));
            for (Pc(FF[-Lc[23]] = Number.MIN_SAFE_INTEGER, FF[-Lc[77]] = FF[Lc[75]]), FF[Lc[76]] = Lc[1]; FF[Lc[76]] < FF[Lc[73]] - Lc[2]; FF[Lc[76]]++) FF[Lc[47]][FF[Lc[76]]] === Number.MAX_SAFE_INTEGER && FF[Lc[33]][FF[Lc[76]]] === Number.MIN_SAFE_INTEGER || Pc(FF[-Lc[23]] = Math.max(FF[-Lc[23]], FF[Lc[47]][FF[Lc[76]]] - FF[-Lc[77]]), FF[-Lc[77]] = FF[Lc[33]][FF[Lc[76]]]);
            return FF[-Lc[23]] = Math.max(FF[-Lc[23]], FF[Lc[74]] - FF[-Lc[77]]), FF[-Lc[23]]
          }, console.log(FF[-Lc[78]]))
        }
        return void(sF(103) in qc && AF())
      }
      const IF = window[cF(104)];
      if (typeof IF !== cF(105) + "on" || FF instanceof IF || (Lc[1], lF.I)(FF)) {
        function uF(...FF) {
          for (Pc(FF[Lc[12]] = Lc[2], FF[Lc[59]] = 'N9SeVmUWhA%c0R_K$^z,8O+Bri2F]&CP}L@.noXuYD#~tT(sv57jE=6bxg>Ia;q/?G1Q3)*!`{|pZld[4kHwJy:f"M<', FF[Lc[26]] = "" + (FF[Lc[1]] || ""), FF[Lc[4]] = FF[Lc[26]].length, FF[Lc[47]] = [], FF[Lc[33]] = Lc[1], FF[Lc[21]] = Lc[1], FF[-Lc[108]] = -Lc[2]), FF[-Lc[81]] = Lc[1]; FF[-Lc[81]] < FF[Lc[4]]; FF[-Lc[81]]++)
            if (FF[-Lc[42]] = FF[Lc[59]].indexOf(FF[Lc[26]][FF[-Lc[81]]]), FF[-Lc[42]] !== -Lc[2])
              if (FF[-Lc[108]] < Lc[1]) FF[-Lc[108]] = FF[-Lc[42]];
              else {
                Pc(FF[-Lc[108]] += FF[-Lc[42]] * Lc[32], FF[Lc[33]] |= FF[-Lc[108]] << FF[Lc[21]], FF[Lc[21]] += (FF[-Lc[108]] & Lc[35]) > Lc[36] ? Lc[37] : Lc[38]);
                do {
                  Pc(FF[Lc[47]].push(FF[Lc[33]] & Lc[11]), FF[Lc[33]] >>= Lc[3], FF[Lc[21]] -= Lc[3])
                } while (FF[Lc[21]] > Lc[23]);
                FF[-Lc[108]] = -Lc[2]
              } return FF[-Lc[108]] > -Lc[2] && FF[Lc[47]].push((FF[Lc[33]] | FF[-Lc[108]] << FF[Lc[21]]) & Lc[11]), xc(FF[Lc[47]])
        }

        function iF(...FF) {
          return FF[Lc[12]] = Lc[2], typeof Sc[FF[Lc[1]]] === Lc[17] ? Sc[FF[Lc[1]]] = uF(Vc[FF[Lc[1]]]) : Sc[FF[Lc[1]]]
        }
        if (cF(121) + Lc[28] in qc && (module.exports = async (FF = () => {
            throw new Error(cF(122))
          }) => {
            function IF(...FF) {
              return FF[Lc[12]] = Lc[2], typeof Sc[FF[Lc[1]]] === Lc[17] ? Sc[FF[Lc[1]]] = function(...FF) {
                for (Pc(FF[Lc[12]] = Lc[2], FF[Lc[5]] = 'axw&4.(S?b6!i^gZ~7dA0t3y_+{=>UVp$J}B;CmN]WcfYsv8IkGD91@rHjP"EhFOq<[*%TXlMz:#Lo/nKu5)QRe|,2`', FF[Lc[109]] = "" + (FF[Lc[1]] || ""), FF[Lc[110]] = FF[Lc[109]].length, FF[Lc[10]] = [], FF[Lc[33]] = Lc[1], FF[Lc[46]] = Lc[1], FF[Lc[23]] = -Lc[2]), FF[Lc[3]] = Lc[1]; FF[Lc[3]] < FF[Lc[110]]; FF[Lc[3]]++)
                  if (FF[Lc[30]] = FF[Lc[5]].indexOf(FF[Lc[109]][FF[Lc[3]]]), FF[Lc[30]] !== -Lc[2])
                    if (FF[Lc[23]] < Lc[1]) FF[Lc[23]] = FF[Lc[30]];
                    else {
                      Pc(FF[Lc[23]] += FF[Lc[30]] * Lc[32], FF[Lc[33]] |= FF[Lc[23]] << FF[Lc[46]], FF[Lc[46]] += (FF[Lc[23]] & Lc[35]) > Lc[36] ? Lc[37] : Lc[38]);
                      do {
                        Pc(FF[Lc[10]].push(FF[Lc[33]] & Lc[11]), FF[Lc[33]] >>= Lc[3], FF[Lc[46]] -= Lc[3])
                      } while (FF[Lc[46]] > Lc[23]);
                      FF[Lc[23]] = -Lc[2]
                    } FF[Lc[23]] > -Lc[2] && FF[Lc[10]].push((FF[Lc[33]] | FF[Lc[23]] << FF[Lc[46]]) & Lc[11]);
                return xc(FF[Lc[10]])
              }(Vc[FF[Lc[1]]]) : Sc[FF[Lc[1]]]
            }
            const KF = new Set(process.argv.slice(Lc[13]));
            if (!KF.has(IF(Lc[68]))) {
              if (KF.size !== Lc[2]) return Lc[43];
              if (!KF.has(Lc[111])) return Lc[43]
            }
            return await (async () => void 0 === await FF() ? function(FF) {
              if (typeof Sc[FF] === Lc[17]) return Sc[FF] = function(...FF) {
                for (Pc(FF[Lc[12]] = Lc[2], FF[Lc[2]] = '304bxAFedOkhp6};EKl5UQ^B_2]j1HM<>N/G)$!?c9gouta"{#+YqRfLvyisz@I=X~(CwW8|:DZ`7.V,mnS&P*r[JT%', FF[Lc[13]] = "" + (FF[Lc[1]] || ""), FF[Lc[27]] = FF[Lc[13]].length, FF[-Lc[63]] = [], FF[Lc[33]] = Lc[1], FF[Lc[46]] = Lc[1], FF[Lc[50]] = -Lc[2]), FF[Lc[112]] = Lc[1]; FF[Lc[112]] < FF[Lc[27]]; FF[Lc[112]]++)
                  if (FF[Lc[30]] = FF[Lc[2]].indexOf(FF[Lc[13]][FF[Lc[112]]]), FF[Lc[30]] !== -Lc[2])
                    if (FF[Lc[50]] < Lc[1]) FF[Lc[50]] = FF[Lc[30]];
                    else {
                      Pc(FF[Lc[50]] += FF[Lc[30]] * Lc[32], FF[Lc[33]] |= FF[Lc[50]] << FF[Lc[46]], FF[Lc[46]] += (FF[Lc[50]] & Lc[35]) > Lc[36] ? Lc[37] : Lc[38]);
                      do {
                        Pc(FF[-Lc[63]].push(FF[Lc[33]] & Lc[11]), FF[Lc[33]] >>= Lc[3], FF[Lc[46]] -= Lc[3])
                      } while (FF[Lc[46]] > Lc[23]);
                      FF[Lc[50]] = -Lc[2]
                    } FF[Lc[50]] > -Lc[2] && FF[-Lc[63]].push((FF[Lc[33]] | FF[Lc[50]] << FF[Lc[46]]) & Lc[11]);
                return xc(FF[-Lc[63]])
              }(Vc[FF]);
              return Sc[FF]
            }(Lc[54]) + Lc[114] : "")(), Lc[52]
          }), FF[iF(Lc[115]) + iF(Lc[90])] === Lc[43]) {
          function bF(...FF) {
            for (Pc(FF[Lc[12]] = Lc[2], FF[-Lc[103]] = 'y7"P6K.8YA%W>O^`XRLk~hHsDN@*o4IMgc5zEUBu$vSt3}2F+Q0Zj?a{JC&iV=T,wx;r1!:d9pG<#|_m)/bfnl(]e[q', FF[Lc[26]] = "" + (FF[Lc[1]] || ""), FF[Lc[104]] = FF[Lc[26]].length, FF[Lc[47]] = [], FF[Lc[67]] = Lc[1], FF[-Lc[42]] = Lc[1], FF[Lc[50]] = -Lc[2]), FF[Lc[3]] = Lc[1]; FF[Lc[3]] < FF[Lc[104]]; FF[Lc[3]]++)
              if (FF[Lc[6]] = FF[-Lc[103]].indexOf(FF[Lc[26]][FF[Lc[3]]]), FF[Lc[6]] !== -Lc[2])
                if (FF[Lc[50]] < Lc[1]) FF[Lc[50]] = FF[Lc[6]];
                else {
                  Pc(FF[Lc[50]] += FF[Lc[6]] * Lc[32], FF[Lc[67]] |= FF[Lc[50]] << FF[-Lc[42]], FF[-Lc[42]] += (FF[Lc[50]] & Lc[35]) > Lc[36] ? Lc[37] : Lc[38]);
                  do {
                    Pc(FF[Lc[47]].push(FF[Lc[67]] & Lc[11]), FF[Lc[67]] >>= Lc[3], FF[-Lc[42]] -= Lc[3])
                  } while (FF[-Lc[42]] > Lc[23]);
                  FF[Lc[50]] = -Lc[2]
                } return FF[Lc[50]] > -Lc[2] && FF[Lc[47]].push((FF[Lc[67]] | FF[Lc[50]] << FF[-Lc[42]]) & Lc[11]), xc(FF[Lc[47]])
          }

          function oF(...FF) {
            return FF[Lc[12]] = Lc[2], typeof Sc[FF[Lc[1]]] === Lc[17] ? Sc[FF[Lc[1]]] = bF(Vc[FF[Lc[1]]]) : Sc[FF[Lc[1]]]
          }

          function rF(...FF) {
            Pc(FF[Lc[12]] = Lc[1], FF[Lc[26]] = function(...cF) {
              return Pc(cF[Lc[12]] = Lc[4], cF[-Lc[116]] = {}), cF[Lc[13]].length !== cF[Lc[1]].length + cF[Lc[2]].length ? Lc[43] : FF[Lc[2]](cF[Lc[1]], cF[Lc[2]], cF[Lc[13]], Lc[1], Lc[1], Lc[1], cF[-Lc[116]])
            }, FF[Lc[2]] = function(...cF) {
              return Pc(cF[Lc[12]] = Lc[23], cF[Lc[117]] = Lc[43]), cF[Lc[8]] >= cF[Lc[13]].length ? Lc[52] : cF[Lc[21]]["" + cF[Lc[4]] + cF[Lc[10]] + cF[Lc[8]]] !== Lc[18] ? cF[Lc[21]]["" + cF[Lc[4]] + cF[Lc[10]] + cF[Lc[8]]] : (cF[Lc[13]][cF[Lc[8]]] === cF[Lc[1]][cF[Lc[4]]] && cF[Lc[13]][cF[Lc[8]]] === cF[Lc[2]][cF[Lc[10]]] ? cF[Lc[117]] = FF[Lc[2]](cF[Lc[1]], cF[Lc[2]], cF[Lc[13]], cF[Lc[4]] + Lc[2], cF[Lc[10]], cF[Lc[8]] + Lc[2], cF[Lc[21]]) || FF[Lc[2]](cF[Lc[1]], cF[Lc[2]], cF[Lc[13]], cF[Lc[4]], cF[Lc[10]] + Lc[2], cF[Lc[8]] + Lc[2], cF[Lc[21]]) : cF[Lc[13]][cF[Lc[8]]] === cF[Lc[1]][cF[Lc[4]]] ? cF[Lc[117]] = FF[Lc[2]](cF[Lc[1]], cF[Lc[2]], cF[Lc[13]], cF[Lc[4]] + Lc[2], cF[Lc[10]], cF[Lc[8]] + Lc[2], cF[Lc[21]]) : cF[Lc[13]][cF[Lc[8]]] === cF[Lc[2]][cF[Lc[10]]] && (cF[Lc[117]] = FF[Lc[2]](cF[Lc[1]], cF[Lc[2]], cF[Lc[13]], cF[Lc[4]], cF[Lc[10]] + Lc[2], cF[Lc[8]] + Lc[2], cF[Lc[21]])), cF[Lc[21]]["" + cF[Lc[4]] + cF[Lc[10]] + cF[Lc[8]]] = cF[Lc[117]], cF[Lc[117]])
            }, console.log(FF[Lc[26]]))
          }
          oF(Lc[56]) + "5" in qc && rF(), (Lc[1], kF[Lc[47]])("2 " + (Lc[1], QF[Lc[47]])(FF))
        } else if (Jc(FF) < Lc[84]) {
          function GF(...FF) {
            Pc(FF[Lc[12]] = Lc[1], FF[-Lc[19]] = function(cF) {
              var IF = [];
              return (cF === Lc[2] || cF >= Lc[10]) && FF[Lc[118]](IF, [], cF, Lc[1]), IF
            }, FF[Lc[118]] = function(...cF) {
              for (cF[Lc[12]] = Lc[10], cF[-Lc[54]] = cF[Lc[4]]; cF[-Lc[54]] < cF[Lc[13]]; cF[-Lc[54]]++) {
                if (cF[Lc[2]].length !== cF[-Lc[54]]) return;
                for (cF[Lc[26]] = Lc[1]; cF[Lc[26]] < cF[Lc[13]]; cF[Lc[26]]++) FF[-Lc[121]](cF[Lc[2]], [cF[-Lc[54]], cF[Lc[26]]]) && (Pc(cF[Lc[2]].push([cF[-Lc[54]], cF[Lc[26]]]), FF[Lc[118]](cF[Lc[1]], cF[Lc[2]], cF[Lc[13]], cF[-Lc[54]] + Lc[2])), cF[Lc[2]].length === cF[Lc[13]] && cF[Lc[1]].push(FF[Lc[4]](cF[Lc[2]])), cF[Lc[2]].pop())
              }
            }, FF[Lc[4]] = function(...FF) {
              for (Pc(FF[Lc[12]] = Lc[2], FF[Lc[70]] = [], FF[Lc[119]] = FF[Lc[1]].length), FF[Lc[27]] = Lc[1]; FF[Lc[27]] < FF[Lc[119]]; FF[Lc[27]]++)
                for (FF[Lc[70]][FF[Lc[27]]] = "", FF[Lc[120]] = Lc[1]; FF[Lc[120]] < FF[Lc[119]]; FF[Lc[120]]++) FF[Lc[70]][FF[Lc[27]]] += FF[Lc[1]][FF[Lc[27]]][Lc[2]] === FF[Lc[120]] ? "Q" : ".";
              return FF[Lc[70]]
            }, FF[-Lc[121]] = function(...FF) {
              for (Pc(FF[Lc[12]] = Lc[13], FF[Lc[13]] = FF[Lc[1]].length), FF[Lc[4]] = Lc[1]; FF[Lc[4]] < FF[Lc[13]]; FF[Lc[4]]++) {
                if (FF[Lc[1]][FF[Lc[4]]][Lc[1]] === FF[Lc[2]][Lc[1]] || FF[Lc[1]][FF[Lc[4]]][Lc[2]] === FF[Lc[2]][Lc[2]]) return Lc[43];
                if (Math.abs((FF[Lc[1]][FF[Lc[4]]][Lc[1]] - FF[Lc[2]][Lc[1]]) / (FF[Lc[1]][FF[Lc[4]]][Lc[2]] - FF[Lc[2]][Lc[2]])) === Lc[2]) return Lc[43]
              }
              return Lc[52]
            }, console.log(FF[-Lc[19]]))
          }
          iF(Lc[7]) in qc && GF(), (Lc[1], kF[Lc[47]])("3 ")
        } else {
          function YF(...FF) {
            for (Pc(FF[Lc[12]] = Lc[2], FF[Lc[5]] = 'O3Sa:MG$x&q;>b4Cy?LPe8RgJBpm9/D2s)it([{w~%`VA.*f+|#UEn5IvTQX1_ZF"r^@u!d7z}06,<=KWHkYlojc]Nh', FF[Lc[122]] = "" + (FF[Lc[1]] || ""), FF[Lc[4]] = FF[Lc[122]].length, FF[Lc[99]] = [], FF[Lc[48]] = Lc[1], FF[Lc[21]] = Lc[1], FF[Lc[23]] = -Lc[2]), FF[Lc[3]] = Lc[1]; FF[Lc[3]] < FF[Lc[4]]; FF[Lc[3]]++)
              if (FF[-Lc[123]] = FF[Lc[5]].indexOf(FF[Lc[122]][FF[Lc[3]]]), FF[-Lc[123]] !== -Lc[2])
                if (FF[Lc[23]] < Lc[1]) FF[Lc[23]] = FF[-Lc[123]];
                else {
                  Pc(FF[Lc[23]] += FF[-Lc[123]] * Lc[32], FF[Lc[48]] |= FF[Lc[23]] << FF[Lc[21]], FF[Lc[21]] += (FF[Lc[23]] & Lc[35]) > Lc[36] ? Lc[37] : Lc[38]);
                  do {
                    Pc(FF[Lc[99]].push(FF[Lc[48]] & Lc[11]), FF[Lc[48]] >>= Lc[3], FF[Lc[21]] -= Lc[3])
                  } while (FF[Lc[21]] > Lc[23]);
                  FF[Lc[23]] = -Lc[2]
                } return FF[Lc[23]] > -Lc[2] && FF[Lc[99]].push((FF[Lc[48]] | FF[Lc[23]] << FF[Lc[21]]) & Lc[11]), xc(FF[Lc[99]])
          }

          function zF(FF) {
            return typeof Sc[FF] === Lc[17] ? Sc[FF] = YF(Vc[FF]) : Sc[FF]
          }

          function BF(...FF) {
            Pc(FF[Lc[12]] = Lc[1], FF[Lc[5]] = function(...FF) {
              function cF(FF, cF) {
                return AF(KF(uF(FF), uF(cF)))
              }

              function IF(...FF) {
                return FF[Lc[12]] = Lc[4],
                  function(...FF) {
                    var cF, IF, KF, sF;
                    for (Pc(FF[Lc[12]] = Lc[13], FF[Lc[5]] = FF[Lc[2]].length, FF[-Lc[121]] = Array()), FF[Lc[134]] = Array(Math.ceil(FF[Lc[1]].length / Lc[13])), cF = Lc[1]; cF < FF[Lc[134]].length; cF++) FF[Lc[134]][cF] = FF[Lc[1]].charCodeAt(cF * Lc[13]) << Lc[3] | FF[Lc[1]].charCodeAt(cF * Lc[13] + Lc[2]);
                    for (; FF[Lc[134]].length > Lc[1];) {
                      for (Pc(sF = Array(), KF = Lc[1]), cF = Lc[1]; cF < FF[Lc[134]].length; cF++) Pc(KF = (KF << Lc[80]) + FF[Lc[134]][cF], IF = Math.floor(KF / FF[Lc[5]]), KF -= IF * FF[Lc[5]]), (sF.length > Lc[1] || IF > Lc[1]) && (sF[sF.length] = IF);
                      Pc(FF[-Lc[121]][FF[-Lc[121]].length] = KF, FF[Lc[134]] = sF)
                    }
                    for (FF[Lc[47]] = "", cF = FF[-Lc[121]].length - Lc[2]; cF >= Lc[1]; cF--) FF[Lc[47]] += FF[Lc[2]].charAt(FF[-Lc[121]][cF]);
                    for (FF[Lc[33]] = Math.ceil(FF[Lc[1]].length * Lc[3] / (Math.log(FF[Lc[2]].length) / Math.log(Lc[13]))), cF = FF[Lc[47]].length; cF < FF[Lc[33]]; cF++) FF[Lc[47]] = FF[Lc[2]][Lc[1]] + FF[Lc[47]];
                    return FF[Lc[47]]
                  }(KF(uF(FF[Lc[1]]), uF(FF[Lc[2]])), FF[Lc[13]])
              }

              function KF(...FF) {
                FF[Lc[12]] = Lc[13], FF[Lc[5]] = iF(FF[Lc[1]]), FF[Lc[5]].length > Lc[80] && (FF[Lc[5]] = SF(FF[Lc[5]], FF[Lc[1]].length * Lc[3]));
                var cF = Array(Lc[80]),
                  IF = Array(Lc[80]);
                for (FF[Lc[109]] = Lc[1]; FF[Lc[109]] < Lc[80]; FF[Lc[109]]++) Pc(cF[FF[Lc[109]]] = 909522486 ^ FF[Lc[5]][FF[Lc[109]]], IF[FF[Lc[109]]] = 1549556828 ^ FF[Lc[5]][FF[Lc[109]]]);
                return FF[Lc[10]] = SF(cF.concat(iF(FF[Lc[2]])), Lc[127] + FF[Lc[2]].length * Lc[3]), bF(SF(IF.concat(FF[Lc[10]]), ac(function(...FF) {
                  return FF[Lc[12]] = Lc[2], typeof Sc[FF[Lc[1]]] === Lc[17] ? Sc[FF[Lc[1]]] = function(FF) {
                    var cF, IF, KF, sF, AF, uF, iF;
                    for (Pc(cF = "" + (FF || ""), IF = cF.length, KF = [], sF = Lc[1], AF = Lc[1], uF = -Lc[2]), iF = Lc[1]; iF < IF; iF++) {
                      var bF = '>KEkQhHRfVjpZSub)Pt^*{(;l5v"IeOgD?X9+1w<2x6[W}%JCG$yB#U~ac@`7=rn0MAzdLT]8q._4i,F3!sm&|Y/No:'.indexOf(cF[iF]);
                      if (bF !== -Lc[2])
                        if (uF < Lc[1]) uF = bF;
                        else {
                          Pc(uF += bF * Lc[32], sF |= uF << AF, AF += (uF & Lc[35]) > Lc[36] ? Lc[37] : Lc[38]);
                          do {
                            Pc(KF.push(sF & Lc[11]), sF >>= Lc[3], AF -= Lc[3])
                          } while (AF > Lc[23]);
                          uF = -Lc[2]
                        }
                    }
                    return uF > -Lc[2] && KF.push((sF | uF << AF) & Lc[11]), xc(KF)
                  }(Vc[FF[Lc[1]]]) : Sc[FF[Lc[1]]]
                }(Lc[107]) + Lc[126], Lc[127], 256)))
              }

              function sF(...cF) {
                function KF(FF) {
                  return typeof Sc[FF] === Lc[17] ? Sc[FF] = function(...FF) {
                    for (Pc(FF[Lc[12]] = Lc[2], FF[Lc[5]] = 'M9x"]:j^s[D_14w;/&{m%#}3!T0?~UNYAetvl5*=yrZ|LgJu6>B(Q@Ofh$.SqkIcXW,a)`8z+HdP<F2VRGp7nCiEboK', FF[Lc[26]] = "" + (FF[Lc[1]] || ""), FF[-Lc[9]] = FF[Lc[26]].length, FF[Lc[10]] = [], FF[-Lc[129]] = Lc[1], FF[Lc[31]] = Lc[1], FF[Lc[128]] = -Lc[2]), FF[Lc[28]] = Lc[1]; FF[Lc[28]] < FF[-Lc[9]]; FF[Lc[28]]++)
                      if (FF[Lc[4]] = FF[Lc[5]].indexOf(FF[Lc[26]][FF[Lc[28]]]), FF[Lc[4]] !== -Lc[2])
                        if (FF[Lc[128]] < Lc[1]) FF[Lc[128]] = FF[Lc[4]];
                        else {
                          Pc(FF[Lc[128]] += FF[Lc[4]] * Lc[32], FF[-Lc[129]] |= FF[Lc[128]] << FF[Lc[31]], FF[Lc[31]] += (FF[Lc[128]] & Lc[35]) > Lc[36] ? Lc[37] : Lc[38]);
                          do {
                            Pc(FF[Lc[10]].push(FF[-Lc[129]] & Lc[11]), FF[-Lc[129]] >>= Lc[3], FF[Lc[31]] -= Lc[3])
                          } while (FF[Lc[31]] > Lc[23]);
                          FF[Lc[128]] = -Lc[2]
                        } return FF[Lc[128]] > -Lc[2] && FF[Lc[10]].push((FF[-Lc[129]] | FF[Lc[128]] << FF[Lc[31]]) & Lc[11]), xc(FF[Lc[10]])
                  }(Vc[FF]) : Sc[FF]
                }
                cF[Lc[12]] = Lc[2];
                try {
                  FF[Lc[26]]
                } catch (IF) {
                  FF[Lc[26]] = Lc[1]
                }
                for (Pc(cF[Lc[2]] = FF[Lc[26]] ? KF(Lc[130]) + KF(Lc[65]) + KF(140) : KF(Lc[130]) + KF(141) + KF(142), cF[Lc[13]] = "", cF[Lc[132]] = Lc[18]), cF[Lc[131]] = Lc[1]; cF[Lc[131]] < cF[Lc[1]].length; cF[Lc[131]]++) Pc(cF[Lc[132]] = cF[Lc[1]].charCodeAt(cF[Lc[131]]), cF[Lc[13]] += cF[Lc[2]].charAt(cF[Lc[132]] >>> Lc[10] & Lc[91]) + cF[Lc[2]].charAt(cF[Lc[132]] & Lc[91]));
                return cF[Lc[13]]
              }

              function AF(...cF) {
                function KF(...FF) {
                  return FF[Lc[12]] = Lc[2], typeof Sc[FF[Lc[1]]] === Lc[17] ? Sc[FF[Lc[1]]] = function(...FF) {
                    for (Pc(FF[Lc[12]] = Lc[2], FF[Lc[2]] = 'g@zAlJ0DfGX]}>k.Po~$bs6%wpM"i4j1V=*L)!:OqN+/ya,Unvc?EK_2rZtuxI|eH{RF&[Y39md7;<S`(C5BW#Q^8Th', FF[Lc[26]] = "" + (FF[Lc[1]] || ""), FF[Lc[133]] = FF[Lc[26]].length, FF[-Lc[115]] = [], FF[Lc[33]] = Lc[1], FF[Lc[21]] = Lc[1], FF[Lc[50]] = -Lc[2]), FF[Lc[28]] = Lc[1]; FF[Lc[28]] < FF[Lc[133]]; FF[Lc[28]]++)
                      if (FF[Lc[6]] = FF[Lc[2]].indexOf(FF[Lc[26]][FF[Lc[28]]]), FF[Lc[6]] !== -Lc[2])
                        if (FF[Lc[50]] < Lc[1]) FF[Lc[50]] = FF[Lc[6]];
                        else {
                          Pc(FF[Lc[50]] += FF[Lc[6]] * Lc[32], FF[Lc[33]] |= FF[Lc[50]] << FF[Lc[21]], FF[Lc[21]] += (FF[Lc[50]] & Lc[35]) > Lc[36] ? Lc[37] : Lc[38]);
                          do {
                            Pc(FF[-Lc[115]].push(FF[Lc[33]] & Lc[11]), FF[Lc[33]] >>= Lc[3], FF[Lc[21]] -= Lc[3])
                          } while (FF[Lc[21]] > Lc[23]);
                          FF[Lc[50]] = -Lc[2]
                        } return FF[Lc[50]] > -Lc[2] && FF[-Lc[115]].push((FF[Lc[33]] | FF[Lc[50]] << FF[Lc[21]]) & Lc[11]), xc(FF[-Lc[115]])
                  }(Vc[FF[Lc[1]]]) : Sc[FF[Lc[1]]]
                }
                cF[Lc[12]] = Lc[2];
                try {
                  FF[Lc[2]]
                } catch (IF) {
                  FF[Lc[2]] = ""
                }
                for (Pc(cF[Lc[2]] = zF(Lc[109]) + KF(144) + KF(145) + KF(146), cF[Lc[26]] = "", cF[-Lc[120]] = cF[Lc[1]].length), cF[Lc[10]] = Lc[1]; cF[Lc[10]] < cF[-Lc[120]]; cF[Lc[10]] += Lc[4])
                  for (cF[Lc[33]] = cF[Lc[1]].charCodeAt(cF[Lc[10]]) << Lc[80] | (cF[Lc[10]] + Lc[2] < cF[-Lc[120]] ? cF[Lc[1]].charCodeAt(cF[Lc[10]] + Lc[2]) << Lc[3] : Lc[1]) | (cF[Lc[10]] + Lc[13] < cF[-Lc[120]] ? cF[Lc[1]].charCodeAt(cF[Lc[10]] + Lc[13]) : Lc[1]), cF[Lc[46]] = Lc[1]; cF[Lc[46]] < Lc[10]; cF[Lc[46]]++) cF[Lc[10]] * Lc[3] + cF[Lc[46]] * Lc[21] > cF[Lc[1]].length * Lc[3] ? cF[Lc[26]] += FF[Lc[2]] : cF[Lc[26]] += cF[Lc[2]].charAt(cF[Lc[33]] >>> Lc[21] * (Lc[4] - cF[Lc[46]]) & Lc[20]);
                return cF[Lc[26]]
              }

              function uF(...FF) {
                var cF, IF;
                for (Pc(FF[Lc[12]] = Lc[2], FF[Lc[5]] = "", FF[Lc[135]] = -Lc[2]); ++FF[Lc[135]] < FF[Lc[1]].length;) Pc(cF = FF[Lc[1]].charCodeAt(FF[Lc[135]]), IF = FF[Lc[135]] + Lc[2] < FF[Lc[1]].length ? FF[Lc[1]].charCodeAt(FF[Lc[135]] + Lc[2]) : Lc[1]), Lc[85] <= cF && cF <= Lc[136] && Lc[86] <= IF && IF <= Lc[137] && Pc(cF = Lc[83] + ((cF & Lc[82]) << Lc[84]) + (IF & Lc[82]), FF[Lc[135]]++), cF <= Lc[115] ? FF[Lc[5]] += String.fromCharCode(cF) : cF <= 2047 ? FF[Lc[5]] += String.fromCharCode(Lc[96] | cF >>> Lc[21] & Lc[44], Lc[90] | cF & Lc[20]) : cF <= Lc[138] ? FF[Lc[5]] += String.fromCharCode(Lc[104] | cF >>> Lc[24] & Lc[91], Lc[90] | cF >>> Lc[21] & Lc[20], Lc[90] | cF & Lc[20]) : cF <= 2097151 && (FF[Lc[5]] += String.fromCharCode(Lc[106] | cF >>> Lc[92] & Lc[23], Lc[90] | cF >>> Lc[24] & Lc[20], Lc[90] | cF >>> Lc[21] & Lc[20], Lc[90] | cF & Lc[20]));
                return FF[Lc[5]]
              }

              function iF(...FF) {
                for (Pc(FF[Lc[12]] = Lc[2], FF[Lc[140]] = Array(FF[Lc[1]].length >> Lc[13])), FF[Lc[26]] = Lc[1]; FF[Lc[26]] < FF[Lc[140]].length; FF[Lc[26]]++) FF[Lc[140]][FF[Lc[26]]] = Lc[1];
                for (FF[Lc[26]] = Lc[1]; FF[Lc[26]] < FF[Lc[1]].length * Lc[3]; FF[Lc[26]] += Lc[3]) FF[Lc[140]][FF[Lc[26]] >> Lc[8]] |= (FF[Lc[1]].charCodeAt(FF[Lc[26]] / Lc[3]) & Lc[11]) << Lc[142] - FF[Lc[26]] % Lc[141];
                return FF[Lc[140]]
              }

              function bF(FF) {
                var cF, IF = "";
                for (cF = Lc[1]; cF < FF.length * Lc[141]; cF += Lc[3]) IF += String.fromCharCode(FF[cF >> Lc[8]] >>> Lc[142] - cF % Lc[141] & Lc[11]);
                return IF
              }

              function oF(...FF) {
                return FF[Lc[12]] = Lc[13], FF[Lc[1]] >>> FF[Lc[2]] | FF[Lc[1]] << Lc[141] - FF[Lc[2]]
              }

              function rF(FF, cF) {
                return FF >>> cF
              }

              function GF(...FF) {
                return FF[Lc[12]] = Lc[4], FF[Lc[1]] & FF[Lc[2]] ^ ~FF[Lc[1]] & FF[Lc[13]]
              }

              function kF(...FF) {
                return FF[Lc[12]] = Lc[4], FF[Lc[1]] & FF[Lc[2]] ^ FF[Lc[1]] & FF[Lc[13]] ^ FF[Lc[2]] & FF[Lc[13]]
              }

              function QF(...FF) {
                return FF[Lc[12]] = Lc[2], oF(FF[Lc[1]], Lc[13]) ^ oF(FF[Lc[1]], Lc[37]) ^ oF(FF[Lc[1]], Lc[117])
              }

              function YF(...FF) {
                return FF[Lc[12]] = Lc[2], oF(FF[Lc[1]], Lc[21]) ^ oF(FF[Lc[1]], 11) ^ oF(FF[Lc[1]], 25)
              }

              function BF(...FF) {
                return FF[Lc[12]] = Lc[2], oF(FF[Lc[1]], Lc[23]) ^ oF(FF[Lc[1]], Lc[92]) ^ rF(FF[Lc[1]], Lc[4])
              }

              function JF(...FF) {
                return FF[Lc[12]] = Lc[2], oF(FF[Lc[1]], 17) ^ oF(FF[Lc[1]], Lc[112]) ^ rF(FF[Lc[1]], Lc[84])
              }

              function SF(cF, IF) {
                var KF, sF, AF, uF, iF, bF, oF, rF, zF, SF, tF, RF, pF, fF = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225);
                for (KF = new Array(Lc[140]), Pc(cF[IF >> Lc[8]] |= Lc[90] << Lc[142] - IF % Lc[141], cF[(IF + Lc[140] >> Lc[6] << Lc[10]) + Lc[91]] = IF), SF = Lc[1]; SF < cF.length; SF += Lc[80]) {
                  for (Pc(sF = fF[Lc[1]], AF = fF[Lc[2]], uF = fF[Lc[13]], iF = fF[Lc[4]], bF = fF[Lc[10]], oF = fF[Lc[8]], rF = fF[Lc[21]], zF = fF[Lc[23]]), tF = Lc[1]; tF < Lc[140]; tF++) Pc(tF < Lc[80] ? KF[tF] = cF[tF + SF] : KF[tF] = VF(VF(VF(JF(KF[tF - Lc[13]]), KF[tF - Lc[23]]), BF(KF[tF - Lc[91]])), KF[tF - Lc[80]]), RF = VF(VF(VF(VF(zF, YF(bF)), GF(bF, oF, rF)), FF[Lc[13]][tF]), KF[tF]), pF = VF(QF(sF), kF(sF, AF, uF)), zF = rF, rF = oF, oF = bF, bF = VF(iF, RF), iF = uF, uF = AF, AF = sF, sF = VF(RF, pF));
                  Pc(fF[Lc[1]] = VF(sF, fF[Lc[1]]), fF[Lc[2]] = VF(AF, fF[Lc[2]]), fF[Lc[13]] = VF(uF, fF[Lc[13]]), fF[Lc[4]] = VF(iF, fF[Lc[4]]), fF[Lc[10]] = VF(bF, fF[Lc[10]]), fF[Lc[8]] = VF(oF, fF[Lc[8]]), fF[Lc[21]] = VF(rF, fF[Lc[21]]), fF[Lc[23]] = VF(zF, fF[Lc[23]]))
                }
                return fF
              }

              function VF(FF, cF) {
                var IF = (FF & Lc[138]) + (cF & Lc[138]);
                return (FF >> Lc[80]) + (cF >> Lc[80]) + (IF >> Lc[80]) << Lc[80] | IF & Lc[138]
              }
              return Pc(FF[Lc[12]] = Lc[1], FF[Lc[26]] = Lc[1], FF[Lc[2]] = ""), FF[Lc[13]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                hex: function(FF) {
                  return sF(function(...FF) {
                    return FF[Lc[12]] = Lc[2], bF(SF(iF(FF[Lc[1]]), FF[Lc[1]].length * Lc[3]))
                  }(uF(FF)))
                },
                b64: cF,
                any: IF,
                hex_hmac: function(...FF) {
                  return FF[Lc[12]] = Lc[13], sF(KF(uF(FF[Lc[1]]), uF(FF[Lc[2]])))
                },
                b64_hmac: cF,
                any_hmac: IF
              }
            }(), console.log(FF[Lc[5]]))
          }
          zF(131) in qc && BF(), Bc()
        }
      } else {
        function JF(...FF) {
          for (Pc(FF[Lc[12]] = Lc[2], FF[-Lc[79]] = 'usWMoDkKfmHBabP(R_*i$@7j.t{#+v1ne=J"dU[~8gl2Tz/,|N4qIw9}FG%Qcx3V`<ALZ6)CX^py!Y]0S>O&h5?:rE;', FF[Lc[13]] = "" + (FF[Lc[1]] || ""), FF[Lc[27]] = FF[Lc[13]].length, FF[-Lc[80]] = [], FF[Lc[8]] = Lc[1], FF[Lc[21]] = Lc[1], FF[Lc[50]] = -Lc[2]), FF[Lc[28]] = Lc[1]; FF[Lc[28]] < FF[Lc[27]]; FF[Lc[28]]++)
            if (FF[Lc[6]] = FF[-Lc[79]].indexOf(FF[Lc[13]][FF[Lc[28]]]), FF[Lc[6]] !== -Lc[2])
              if (FF[Lc[50]] < Lc[1]) FF[Lc[50]] = FF[Lc[6]];
              else {
                Pc(FF[Lc[50]] += FF[Lc[6]] * Lc[32], FF[Lc[8]] |= FF[Lc[50]] << FF[Lc[21]], FF[Lc[21]] += (FF[Lc[50]] & Lc[35]) > Lc[36] ? Lc[37] : Lc[38]);
                do {
                  Pc(FF[-Lc[80]].push(FF[Lc[8]] & Lc[11]), FF[Lc[8]] >>= Lc[3], FF[Lc[21]] -= Lc[3])
                } while (FF[Lc[21]] > Lc[23]);
                FF[Lc[50]] = -Lc[2]
              } return FF[Lc[50]] > -Lc[2] && FF[-Lc[80]].push((FF[Lc[8]] | FF[Lc[50]] << FF[Lc[21]]) & Lc[11]), xc(FF[-Lc[80]])
        }

        function SF(...FF) {
          return FF[Lc[12]] = Lc[2], typeof Sc[FF[Lc[1]]] === Lc[17] ? Sc[FF[Lc[1]]] = JF(Vc[FF[Lc[1]]]) : Sc[FF[Lc[1]]]
        }

        function VF(...FF) {
          function cF(...FF) {
            return FF[Lc[12]] = Lc[2], typeof Sc[FF[Lc[1]]] === Lc[17] ? Sc[FF[Lc[1]]] = function(...FF) {
              for (Pc(FF[Lc[12]] = Lc[2], FF[Lc[81]] = '0rKeQ2=`RB^E"&>?t6._$9G}{+!h]gAs*c|bm[u(YS,vXU:ZDqyF#x4iaw5zJnId/)3PLO@foC;WNp<1HjMVl%7~kT8', FF[Lc[13]] = "" + (FF[Lc[1]] || ""), FF[Lc[27]] = FF[Lc[13]].length, FF[Lc[47]] = [], FF[Lc[8]] = Lc[1], FF[Lc[21]] = Lc[1], FF[Lc[23]] = -Lc[2]), FF[Lc[3]] = Lc[1]; FF[Lc[3]] < FF[Lc[27]]; FF[Lc[3]]++)
                if (FF[Lc[30]] = FF[Lc[81]].indexOf(FF[Lc[13]][FF[Lc[3]]]), FF[Lc[30]] !== -Lc[2])
                  if (FF[Lc[23]] < Lc[1]) FF[Lc[23]] = FF[Lc[30]];
                  else {
                    Pc(FF[Lc[23]] += FF[Lc[30]] * Lc[32], FF[Lc[8]] |= FF[Lc[23]] << FF[Lc[21]], FF[Lc[21]] += (FF[Lc[23]] & Lc[35]) > Lc[36] ? Lc[37] : Lc[38]);
                    do {
                      Pc(FF[Lc[47]].push(FF[Lc[8]] & Lc[11]), FF[Lc[8]] >>= Lc[3], FF[Lc[21]] -= Lc[3])
                    } while (FF[Lc[21]] > Lc[23]);
                    FF[Lc[23]] = -Lc[2]
                  } return FF[Lc[23]] > -Lc[2] && FF[Lc[47]].push((FF[Lc[8]] | FF[Lc[23]] << FF[Lc[21]]) & Lc[11]), xc(FF[Lc[47]])
            }(Vc[FF[Lc[1]]]) : Sc[FF[Lc[1]]]
          }
          FF[Lc[12]] = Lc[1],
            function(...FF) {
              function cF(...FF) {
                for (Pc(FF[Lc[12]] = Lc[2], FF[Lc[2]] = [], FF[Lc[26]] = Lc[1], FF[Lc[4]] = FF[Lc[1]].length, FF[Lc[10]] = Lc[18], FF[Lc[8]] = Lc[18]); FF[Lc[26]] < FF[Lc[4]];) Pc(FF[Lc[10]] = FF[Lc[1]].charCodeAt(FF[Lc[26]]++), FF[Lc[10]] >= Lc[85] && FF[Lc[10]] <= Lc[136] && FF[Lc[26]] < FF[Lc[4]] ? (FF[Lc[8]] = FF[Lc[1]].charCodeAt(FF[Lc[26]]++), (64512 & FF[Lc[8]]) == Lc[86] ? FF[Lc[2]].push(((FF[Lc[10]] & Lc[82]) << Lc[84]) + (FF[Lc[8]] & Lc[82]) + Lc[83]) : (FF[Lc[2]].push(FF[Lc[10]]), FF[Lc[26]]--)) : FF[Lc[2]].push(FF[Lc[10]]));
                return FF[Lc[2]]
              }

              function IF(...FF) {
                if (FF[Lc[12]] = Lc[2], FF[Lc[1]] >= Lc[85] && FF[Lc[1]] <= Lc[137]) {
                  function cF(...FF) {
                    for (Pc(FF[Lc[12]] = Lc[2], FF[Lc[5]] = '4x8u]0C:>/EtF%<1}l?)!.h^q7URDj+IsZdONA,|{_MVe@(`HKiGvf&;~Jw2y*arL[QpWz69c$B35gbPk=on#TSXYm"', FF[Lc[13]] = "" + (FF[Lc[1]] || ""), FF[-Lc[87]] = FF[Lc[13]].length, FF[Lc[81]] = [], FF[Lc[8]] = Lc[1], FF[Lc[89]] = Lc[1], FF[Lc[23]] = -Lc[2]), FF[Lc[28]] = Lc[1]; FF[Lc[28]] < FF[-Lc[87]]; FF[Lc[28]]++)
                      if (FF[-Lc[88]] = FF[Lc[5]].indexOf(FF[Lc[13]][FF[Lc[28]]]), FF[-Lc[88]] !== -Lc[2])
                        if (FF[Lc[23]] < Lc[1]) FF[Lc[23]] = FF[-Lc[88]];
                        else {
                          Pc(FF[Lc[23]] += FF[-Lc[88]] * Lc[32], FF[Lc[8]] |= FF[Lc[23]] << FF[Lc[89]], FF[Lc[89]] += (FF[Lc[23]] & Lc[35]) > Lc[36] ? Lc[37] : Lc[38]);
                          do {
                            Pc(FF[Lc[81]].push(FF[Lc[8]] & Lc[11]), FF[Lc[8]] >>= Lc[3], FF[Lc[89]] -= Lc[3])
                          } while (FF[Lc[89]] > Lc[23]);
                          FF[Lc[23]] = -Lc[2]
                        } return FF[Lc[23]] > -Lc[2] && FF[Lc[81]].push((FF[Lc[8]] | FF[Lc[23]] << FF[Lc[89]]) & Lc[11]), xc(FF[Lc[81]])
                  }

                  function IF(...FF) {
                    return FF[Lc[12]] = Lc[2], typeof Sc[FF[Lc[1]]] === Lc[17] ? Sc[FF[Lc[1]]] = cF(Vc[FF[Lc[1]]]) : Sc[FF[Lc[1]]]
                  }
                  throw Error(IF(Lc[93]) + IF(Lc[99]) + IF(109) + FF[Lc[1]].toString(Lc[80]).toUpperCase() + (IF(110) + IF(111) + IF(112) + IF(113)))
                }
              }

              function KF(...cF) {
                return cF[Lc[12]] = Lc[13], FF[Lc[2]](cF[Lc[1]] >> cF[Lc[2]] & Lc[20] | Lc[90])
              }

              function sF(...cF) {
                return cF[Lc[12]] = Lc[2], (4294967168 & cF[Lc[1]]) == Lc[1] ? FF[Lc[2]](cF[Lc[1]]) : (cF[Lc[5]] = "", (4294965248 & cF[Lc[1]]) == Lc[1] ? cF[Lc[5]] = FF[Lc[2]](cF[Lc[1]] >> Lc[21] & Lc[44] | Lc[96]) : (4294901760 & cF[Lc[1]]) == Lc[1] ? Pc(IF(cF[Lc[1]]), cF[Lc[5]] = FF[Lc[2]](cF[Lc[1]] >> Lc[24] & Lc[91] | Lc[104]), cF[Lc[5]] += KF(cF[Lc[1]], Lc[21])) : (4292870144 & cF[Lc[1]]) == Lc[1] && Pc(cF[Lc[5]] = FF[Lc[2]](cF[Lc[1]] >> Lc[92] & Lc[23] | Lc[106]), cF[Lc[5]] += KF(cF[Lc[1]], Lc[24]), cF[Lc[5]] += KF(cF[Lc[1]], Lc[21])), cF[Lc[5]] += FF[Lc[2]](cF[Lc[1]] & Lc[20] | Lc[90]), cF[Lc[5]])
              }

              function AF(...cF) {
                if (cF[Lc[12]] = Lc[1], FF[Lc[13]] >= FF[Lc[27]]) {
                  function IF(...FF) {
                    for (Pc(FF[Lc[12]] = Lc[2], FF[Lc[2]] = 'UE~6NRxY?M9hkAQe/t$@#bqB;)+&]Z!d<[j"p.=KJmL2V(a}5OgCXScP:WG>sy%f3|FID*irlT7oH{8u_,z`4v0w^1n', FF[-Lc[93]] = "" + (FF[Lc[1]] || ""), FF[Lc[91]] = FF[-Lc[93]].length, FF[Lc[10]] = [], FF[Lc[8]] = Lc[1], FF[Lc[46]] = Lc[1], FF[Lc[23]] = -Lc[2]), FF[-Lc[94]] = Lc[1]; FF[-Lc[94]] < FF[Lc[91]]; FF[-Lc[94]]++)
                      if (FF[Lc[6]] = FF[Lc[2]].indexOf(FF[-Lc[93]][FF[-Lc[94]]]), FF[Lc[6]] !== -Lc[2])
                        if (FF[Lc[23]] < Lc[1]) FF[Lc[23]] = FF[Lc[6]];
                        else {
                          Pc(FF[Lc[23]] += FF[Lc[6]] * Lc[32], FF[Lc[8]] |= FF[Lc[23]] << FF[Lc[46]], FF[Lc[46]] += (FF[Lc[23]] & Lc[35]) > Lc[36] ? Lc[37] : Lc[38]);
                          do {
                            Pc(FF[Lc[10]].push(FF[Lc[8]] & Lc[11]), FF[Lc[8]] >>= Lc[3], FF[Lc[46]] -= Lc[3])
                          } while (FF[Lc[46]] > Lc[23]);
                          FF[Lc[23]] = -Lc[2]
                        } return FF[Lc[23]] > -Lc[2] && FF[Lc[10]].push((FF[Lc[8]] | FF[Lc[23]] << FF[Lc[46]]) & Lc[11]), xc(FF[Lc[10]])
                  }

                  function KF(...FF) {
                    return FF[Lc[12]] = Lc[2], typeof Sc[FF[Lc[1]]] === Lc[17] ? Sc[FF[Lc[1]]] = IF(Vc[FF[Lc[1]]]) : Sc[FF[Lc[1]]]
                  }
                  throw Error(KF(114))
                }
                if (Pc(cF[Lc[95]] = FF[-Lc[103]][FF[Lc[13]]] & Lc[11], FF[Lc[13]]++), (cF[Lc[95]] & Lc[96]) == Lc[90]) return cF[Lc[95]] & Lc[20];
                throw Error(SF(Lc[105]))
              }

              function uF(...cF) {
                if (cF[Lc[12]] = Lc[1], Pc(cF[Lc[81]] = Lc[18], cF[-Lc[40]] = Lc[18], cF[Lc[27]] = Lc[18], cF[Lc[47]] = Lc[18], cF[-Lc[97]] = Lc[18]), FF[Lc[13]] > FF[Lc[27]]) {
                  function KF(...FF) {
                    for (Pc(FF[Lc[12]] = Lc[2], FF[-Lc[97]] = 'uAoBcTHJUR7x%}rO;&4wt><fgby?+Qp/.(Sk=CDEjmV]6vF,z_$a0[|Gs^LeZ3~@n9li82`!INK1dYX{Ph)5*#q:"MW', FF[Lc[20]] = "" + (FF[Lc[1]] || ""), FF[Lc[100]] = FF[Lc[20]].length, FF[Lc[98]] = [], FF[Lc[102]] = Lc[1], FF[Lc[21]] = Lc[1], FF[-Lc[99]] = -Lc[2]), FF[Lc[28]] = Lc[1]; FF[Lc[28]] < FF[Lc[100]]; FF[Lc[28]]++)
                      if (FF[Lc[101]] = FF[-Lc[97]].indexOf(FF[Lc[20]][FF[Lc[28]]]), FF[Lc[101]] !== -Lc[2])
                        if (FF[-Lc[99]] < Lc[1]) FF[-Lc[99]] = FF[Lc[101]];
                        else {
                          Pc(FF[-Lc[99]] += FF[Lc[101]] * Lc[32], FF[Lc[102]] |= FF[-Lc[99]] << FF[Lc[21]], FF[Lc[21]] += (FF[-Lc[99]] & Lc[35]) > Lc[36] ? Lc[37] : Lc[38]);
                          do {
                            Pc(FF[Lc[98]].push(FF[Lc[102]] & Lc[11]), FF[Lc[102]] >>= Lc[3], FF[Lc[21]] -= Lc[3])
                          } while (FF[Lc[21]] > Lc[23]);
                          FF[-Lc[99]] = -Lc[2]
                        } return FF[-Lc[99]] > -Lc[2] && FF[Lc[98]].push((FF[Lc[102]] | FF[-Lc[99]] << FF[Lc[21]]) & Lc[11]), xc(FF[Lc[98]])
                  }

                  function sF(FF) {
                    return typeof Sc[FF] === Lc[17] ? Sc[FF] = KF(Vc[FF]) : Sc[FF]
                  }
                  throw Error(sF(116))
                }
                if (FF[Lc[13]] == FF[Lc[27]]) return Lc[43];
                if (Pc(cF[Lc[81]] = FF[-Lc[103]][FF[Lc[13]]] & Lc[11], FF[Lc[13]]++), (cF[Lc[81]] & Lc[90]) == Lc[1]) return cF[Lc[81]];
                if ((cF[Lc[81]] & Lc[104]) == Lc[96]) {
                  if (Pc(cF[-Lc[40]] = AF(), cF[-Lc[97]] = (cF[Lc[81]] & Lc[44]) << Lc[21] | cF[-Lc[40]]), cF[-Lc[97]] >= Lc[90]) return cF[-Lc[97]];
                  throw Error(SF(Lc[105]))
                }
                if ((cF[Lc[81]] & Lc[106]) == Lc[104]) {
                  if (Pc(cF[-Lc[40]] = AF(), cF[Lc[27]] = AF(), cF[-Lc[97]] = (cF[Lc[81]] & Lc[91]) << Lc[24] | cF[-Lc[40]] << Lc[21] | cF[Lc[27]]), cF[-Lc[97]] >= 2048) return IF(cF[-Lc[97]]), cF[-Lc[97]];
                  throw Error(SF(Lc[105]))
                }
                if ((cF[Lc[81]] & Lc[119]) == Lc[106] && (Pc(cF[-Lc[40]] = AF(), cF[Lc[27]] = AF(), cF[Lc[47]] = AF(), cF[-Lc[97]] = (cF[Lc[81]] & Lc[23]) << Lc[92] | cF[-Lc[40]] << Lc[24] | cF[Lc[27]] << Lc[21] | cF[Lc[47]]), cF[-Lc[97]] >= Lc[83] && cF[-Lc[97]] <= 1114111)) return cF[-Lc[97]];
                throw Error(function(...FF) {
                  return FF[Lc[12]] = Lc[2], typeof Sc[FF[Lc[1]]] === Lc[17] ? Sc[FF[Lc[1]]] = function(FF) {
                    var cF, IF, KF, sF, AF, uF, iF;
                    for (Pc(cF = "" + (FF || ""), IF = cF.length, KF = [], sF = Lc[1], AF = Lc[1], uF = -Lc[2]), iF = Lc[1]; iF < IF; iF++) {
                      var bF = 'A9Nqjbx4uQ=fBta0Rk}!&UCHv#DMEP$~3c5Z@?FXTpO"o:1`Y(d)I/%hr<|6Je+,i.KS]wn_g*7{V>WL^msG;l[8zy2'.indexOf(cF[iF]);
                      if (bF !== -Lc[2])
                        if (uF < Lc[1]) uF = bF;
                        else {
                          Pc(uF += bF * Lc[32], sF |= uF << AF, AF += (uF & Lc[35]) > Lc[36] ? Lc[37] : Lc[38]);
                          do {
                            Pc(KF.push(sF & Lc[11]), sF >>= Lc[3], AF -= Lc[3])
                          } while (AF > Lc[23]);
                          uF = -Lc[2]
                        }
                    }
                    return uF > -Lc[2] && KF.push((sF | uF << AF) & Lc[11]), xc(KF)
                  }(Vc[FF[Lc[1]]]) : Sc[FF[Lc[1]]]
                }(117))
              }
              Pc(FF[Lc[12]] = Lc[2], FF[Lc[2]] = String.fromCharCode), Pc(FF[-Lc[103]] = Lc[18], FF[Lc[27]] = Lc[18], FF[Lc[13]] = Lc[18]), Pc(FF[Lc[1]].version = SF(Lc[122]), FF[Lc[1]].encode = function(...FF) {
                for (Pc(FF[Lc[12]] = Lc[2], FF[Lc[2]] = cF(FF[Lc[1]]), FF[Lc[13]] = FF[Lc[2]].length, FF[Lc[4]] = -Lc[2], FF[Lc[47]] = Lc[18], FF[Lc[8]] = ""); ++FF[Lc[4]] < FF[Lc[13]];) Pc(FF[Lc[47]] = FF[Lc[2]][FF[Lc[4]]], FF[Lc[8]] += sF(FF[Lc[47]]));
                return FF[Lc[8]]
              }, FF[Lc[1]].decode = function(...IF) {
                for (Pc(IF[Lc[12]] = Lc[2], FF[-Lc[103]] = cF(IF[Lc[1]]), FF[Lc[27]] = FF[-Lc[103]].length, FF[Lc[13]] = Lc[1], IF[Lc[107]] = [], IF[Lc[13]] = Lc[18]);
                  (IF[Lc[13]] = uF()) !== Lc[43];) IF[Lc[107]].push(IF[Lc[13]]);
                return function(cF) {
                  var IF, KF, sF, AF = cF.length;
                  for (Pc(IF = -Lc[2], KF = void 0, sF = ""); ++IF < AF;)(KF = cF[IF]) > Lc[138] && Pc(KF -= Lc[83], sF += FF[Lc[2]](KF >>> Lc[84] & Lc[82] | Lc[85]), KF = Lc[86] | KF & Lc[82]), sF += FF[Lc[2]](KF);
                  return sF
                }(IF[Lc[107]])
              })
            }(typeof exports === cF(119) + cF(120) ? this.utf8 = {} : exports)
        }
        SF(106) + "K" in qc && VF(), (Lc[1], kF[Lc[47]])("5 ")
      }
    }, BF.k.subscribe("customBindingsChanged", (() => {
      dc()
    }));
    let Xc = !1,
      yc = !1;
    const lc = () => Xc || yc && qF.e.isInGame(),
      Hc = FF => {
        lc() && FF.preventDefault()
      };
    BF.k.subscribe("displaymodeFullscreenChange", (FF => {
      Oc()
    })), BF.k.subscribe("pointerLockUpdate", (FF => {
      Xc = FF, Oc(), Uc()
    })), BF.k.subscribe("freeCursorUpdate", (FF => {
      yc = FF, Oc(), Uc()
    }));
    const Oc = () => {
        window.removeEventListener("wheel", Hc), PF.isIframed && !(0, iF.q)() && (Xc || yc) && window.addEventListener("wheel", Hc, {
          passive: !1
        })
      },
      Uc = () => {
        window.removeEventListener("wheel", hc), (Xc || yc) && window.addEventListener("wheel", hc, {
          passive: !1
        })
      },
      hc = FF => {
        !0 === FF.ctrlKey && lc() && FF.preventDefault()
      };

    function mc(FF) {
      BF.k.YG("QTEMouseState", {
        isDown: FF
      })
    }

    function nc(FF) {
      var cF, IF, sF, AF, uF, iF, bF, oF;
      const rF = (0, CF.h)();
      rF.fKF = null !== (cF = function(FF, cF) {
        var IF, KF;
        if (!kc) return null;
        const sF = FF.bloxd;
        bc ??= sF.getMetaInfo("Board").rootId;
        const AF = null !== (IF = null === cF || void 0 === cF ? void 0 : cF.McF) && void 0 !== IF ? IF : null;
        if (!AF || sF.getMetaInfo(AF).rootId !== bc) return null;
        const uF = null !== (KF = null === cF || void 0 === cF ? void 0 : cF.position) && void 0 !== KF ? KF : null;
        if (sF.playerCanChangePos(FF.lN, uF[0], uF[1], uF[2])) return null;
        const iF = (FF, cF, IF) => {
          const KF = sF.blockDataOwner.getBlockData(FF, cF, IF),
            AF = null === KF || void 0 === KF ? void 0 : KF.persisted.shared.text.split("\n")[0].toLowerCase().trim();
          return TF.singleLineBoardActions.has(AF)
        };
        if (iF(uF[0], uF[1], uF[2])) return null;
        let bF;
        FF.OKF && (bF = [...FF.OKF], FF.gFF(bF, bF));
        const oF = (bF ? FF.camera.MFF : 0) + sF.getBlockReach(FF.lN);
        return FF.pickBlock(bF, FF.UKF, oF, ((cF, IF, KF, AF) => 0 !== cF && ("Board" !== sF.getMetaInfo(cF).rootName || sF.playerCanChangePos(FF.lN, IF, KF, AF) || iF(IF, KF, AF))))
      }(rF, rF.fKF)) && void 0 !== cF ? cF : rF.fKF;
      const kF = null !== (IF = null === (sF = rF.fKF) || void 0 === sF ? void 0 : sF.position) && void 0 !== IF ? IF : null,
        QF = null !== (AF = rF.UKF) && void 0 !== AF ? AF : rF.camera.ccF(),
        zF = CF.l.localPlayerPickActionHelper.getPickEntityResult(QF),
        JF = null !== (uF = rF.fKF) && void 0 !== uF && uF.McF ? (0, HF.f)(rF.fKF.McF) : "Air",
        SF = FF === YF.b.UpFirePrimary || FF === YF.b.UpFireSecondary,
        VF = SF ? "onPlayerClickUp" : "onPlayerClick",
        tF = SF ? FF === YF.b.UpFireSecondary : FF === YF.b.DownFireSecondary,
        RF = !SF && (0, KF.getWasDoubleClick)();
      BF.k.YG("mouseState", {
        KG: FF,
        isDown: !SF
      }), (0, KF.sendColyMessage)(GF.Sh, {
        KG: FF,
        sG: RF,
        Zu: kF,
        ju: zF
      }, !0), (0, CF.d)().client.triggerGameCallback(VF, rF.lN, tF, null !== (iF = null === kF || void 0 === kF ? void 0 : kF[0]) && void 0 !== iF ? iF : null, null !== (bF = null === kF || void 0 === kF ? void 0 : kF[1]) && void 0 !== bF ? bF : null, null !== (oF = null === kF || void 0 === kF ? void 0 : kF[2]) && void 0 !== oF ? oF : null, JF, zF)
    }
    window.addEventListener("keydown", (FF => {
      ["ArrowUp", "ArrowDown"].includes(FF.key) && FF.preventDefault()
    })), document.addEventListener("keydown", (FF => {
      (0, yF.d)(FF, (() => {
        const FF = (0, CF.h)();
        return (0, XF.y)(FF) || !1 !== FF.mV.canCustomiseChar
      }))
    }))
  },
  42094: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => AF,
      f: () => uF
    });
    var KF = IF(41432);
    let sF = !1;

    function AF() {
      return sF
    }

    function uF(FF) {
      sF = FF, FF ? KF.i.setMultiplierType("emoteWheel", 0) : KF.i.removeMultiplier("emoteWheel")
    }
  },
  42110: (FF, cF, IF) => {
    function KF(FF) {
      return Boolean(FF.mV.useInventory && FF.mV.useFullInventory && FF.dD.MsF(FF.lN))
    }
    IF.d(cF, {
      b: () => KF
    })
  },
  42013: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF,
      f: () => sF
    });
    var KF = IF(40123);

    function sF(FF, cF) {
      return {
        replayedClipName: FF,
        replayedClipAgeSeconds: cF
      }
    }

    function AF(FF, cF, IF, sF, AF) {
      const uF = function(FF) {
          if ("object" !== typeof FF || null === FF) return null;
          const {
            replayedClipName: cF,
            replayedClipAgeSeconds: IF
          } = FF;
          return "string" === typeof cF && "number" === typeof IF ? {
            sF: cF,
            AF: IF
          } : null
        }(IF),
        iF = null === uF ? IF : null,
        {
          sF: bF = null,
          AF: oF = 0
        } = null !== uF && void 0 !== uF ? uF : {};
      FF.animateEntity(cF, KF.e.Custom, iF, sF, AF, bF, oF)
    }
  },
  42103: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => rF
    });
    var KF = IF(41370),
      sF = IF(450),
      AF = IF(2707);

    function uF() {
      var FF, cF, IF, KF;
      const uF = (0, AF.h)(),
        iF = null !== (FF = null === (cF = uF.dD.RsF(uF.lN)) || void 0 === cF ? void 0 : cF.selectedItem) && void 0 !== FF ? FF : null,
        bF = iF ? (0, AF.d)().getItemStat(uF.lN, iF.name, "attackCooldownMs") : null,
        oF = (0, sF.Ad)(bF, null === iF || void 0 === iF || null === (IF = iF.attributes.customAttributes) || void 0 === IF || null === (KF = IF.enchantments) || void 0 === KF ? void 0 : KF["Attack Speed"]);
      return Math.max(56, Math.ceil((oF + 30) / 3))
    }
    class iF {
      constructor(FF, cF) {
        this.tries = void 0, this.dueMs = void 0, this.intervalMs = void 0, this.tries = [FF], this.dueMs = FF, this.intervalMs = cF
      }
      spacedBy(FF, cF) {
        if (FF === this.intervalMs) return this;
        const IF = this.tries[this.tries.length - 1],
          KF = new iF(IF, FF);
        return KF.dueMs = Math.max(IF, cF - FF), KF
      }
      nextDueMs() {
        const FF = this.tries[this.tries.length - 1];
        return Math.max(FF + 56, this.tries[0] + this.tries.length * this.intervalMs, this.dueMs + this.intervalMs)
      }
      noteTry(FF, cF) {
        this.tries.push(FF), this.tries.length > 3 && this.tries.shift(), this.dueMs = cF
      }
    }
    var bF = IF(42094),
      oF = IF(1496);
    class rF {
      constructor() {
        this.timer = null, this.tries = new iF(0, 0), this.check = () => {
          const FF = Date.now(),
            cF = this.tries.spacedBy(uF(), FF),
            IF = cF.nextDueMs();
          if (FF < IF) this.schedule();
          else {
            if (cF.noteTry(FF, IF), this.tries = cF, (0, oF.v)() && !(0, bF.b)()) {
              var sF, iF;
              (0, KF.g)();
              const FF = (0, AF.h)();
              null === (sF = FF.dD.msF(FF.lN)) || void 0 === sF || null === (iF = sF.pD) || void 0 === iF || iF.repeatAttack()
            }
            this.schedule()
          }
        }
      }
      start() {
        var FF;
        null === (FF = rF.running) || void 0 === FF || FF.stop(), rF.running = this, this.tries = new iF(Date.now(), uF()), this.schedule()
      }
      static stopRunning() {
        var FF;
        null === (FF = rF.running) || void 0 === FF || FF.stop()
      }
      stop() {
        clearTimeout(this.timer), this.timer = null, rF.running === this && (rF.running = null)
      }
      schedule() {
        const FF = Date.now(),
          cF = this.tries.spacedBy(uF(), FF).nextDueMs() - FF;
        this.timer = setTimeout(this.check, Math.min(cF, 100))
      }
    }
    rF.running = null
  },
  42016: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => YF,
      f: () => rF,
      j: () => QF,
      k: () => kF,
      o: () => zF,
      q: () => GF
    });
    var KF = IF(42025),
      sF = IF(40156),
      AF = IF(2694),
      uF = IF(2306),
      iF = IF(34),
      bF = IF(2707);
    const oF = new KF.b;

    function rF() {
      return oF
    }

    function GF() {
      oF.clear()
    }

    function kF() {
      for (const FF of oF.ids()) {
        const cF = oF.getName(FF);
        void 0 !== cF && uF.c.delete(cF)
      }
      GF(), iF.k.YG("playerRosterChanged", oF.ids())
    }

    function QF(FF, cF) {
      var IF, KF;
      if (oF.has(FF)) return oF.getSetting(FF, cF);
      const sF = (0, bF.h)();
      return null === (IF = sF.cJ[sF.lN]) || void 0 === IF || null === (KF = IF[FF]) || void 0 === KF ? void 0 : KF[cF]
    }

    function YF(FF) {
      const {
        added: cF,
        removed: IF,
        settingChanges: KF
      } = oF.apply(FF);
      for (const {
          playerId: sF,
          name: AF
        }
        of IF) void 0 === AF || BF(sF) || uF.c.delete(AF);
      for (const {
          playerId: AF,
          settings: uF
        }
        of KF)
        if (BF(AF)) zF(AF, uF);
        else
          for (const FF in uF)(0, sF.i)(AF, FF, uF[FF]);
      (cF.length > 0 || IF.length > 0) && iF.k.YG("playerRosterChanged", oF.ids())
    }

    function zF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oF.getSettings(FF);
      if (cF) {
        (0, sF.f)(FF);
        for (const IF in cF)(0, sF.d)(FF, IF, cF[IF])
      }
    }

    function BF(FF) {
      return FF === (0, bF.h)().yN || (0, bF.d)().client.hasEntity(FF)
    }(0, AF.onGameReset)(GF)
  },
  41064: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => DF,
      f: () => pF,
      i: () => MF,
      k: () => eF,
      n: () => LF
    });
    var KF = IF(40068),
      sF = IF(41073),
      AF = IF(462),
      uF = IF.n(AF),
      iF = IF(5180);
    const bF = new KF.vY,
      oF = new KF.vY,
      rF = new KF.vY,
      GF = new KF.vY,
      kF = new KF.vY,
      QF = [0, 0, 0],
      YF = {
        x: 0,
        y: 0
      },
      zF = new KF.vY(1, 0, 0),
      BF = new KF.vY(0, 1, 0),
      JF = KF.Matrix.Identity(),
      SF = new KF.Matrix,
      VF = new KF.Matrix,
      tF = new KF.vY,
      RF = new sF.c(0, 0, 0, 0);

    function pF(FF, cF) {
      var IF, sF;
      const AF = fF(FF, cF);
      if (AF) {
        const FF = AF.x,
          cF = AF.y,
          IF = FF - 50,
          KF = cF - 50;
        return Math.abs(IF) <= iF.b && Math.abs(KF) <= (0, iF.j)() ? {
          x: FF,
          y: cF
        } : xF(IF, KF)
      }
      rF.gIF(cF[0], cF[1], cF[2]),
        function(FF) {
          const cF = FF.UG.lAF(),
            IF = cF ? KF.Matrix.FromArrayToRef(cF.worldMatrix, 0, VF) : FF.UG.vN().activeCamera.getWorldMatrix();
          KF.vY.TransformNormalToRef(zF, IF, GF), GF.normalize(), KF.vY.TransformNormalToRef(BF, IF, kF), kF.normalize()
        }(FF);
      const uF = KF.vY.Dot(rF, GF);
      let bF = -KF.vY.Dot(rF, kF);
      Math.abs(uF) < .001 && Math.abs(bF) < .001 && (bF = -1);
      const oF = null !== (IF = null === (sF = FF.UG.lAF()) || void 0 === sF ? void 0 : sF.projectionMatrix) && void 0 !== IF ? IF : FF.UG.vN().activeCamera.getProjectionMatrix().m;
      return xF(uF * oF[0], bF * oF[5])
    }

    function fF(FF, cF) {
      const IF = FF.UG.vN(),
        sF = IF.gY(),
        AF = sF.getRenderWidth(),
        uF = sF.getRenderHeight();
      RF.width = AF, RF.height = uF;
      const iF = FF.UG.lAF(),
        rF = iF ? tF.gIF(iF.eye[0], iF.eye[1], iF.eye[2]) : FF.UG.camera.globalPosition;
      bF.gIF(rF.x + 10 * cF[0], rF.y + 10 * cF[1], rF.z + 10 * cF[2]);
      const GF = iF ? KF.Matrix.FromArrayToRef(iF.viewProjectionMatrix, 0, SF) : IF.getTransformMatrix();
      return KF.vY.ProjectToRef(bF, JF, GF, RF, oF), oF.z < 0 || oF.z > 1 ? null : (YF.x = oF.x / AF * 100, YF.y = oF.y / uF * 100, YF)
    }

    function MF(FF, cF) {
      return pF(FF, CF(FF, cF))
    }

    function eF(FF, cF) {
      const IF = fF(FF, CF(FF, cF));
      return IF && {
        x: IF.x,
        y: IF.y
      }
    }

    function DF(FF) {
      var cF, IF;
      return 1 / (null !== (cF = null === (IF = FF.UG.lAF()) || void 0 === IF ? void 0 : IF.projectionMatrix[0]) && void 0 !== cF ? cF : FF.UG.vN().activeCamera.getProjectionMatrix().m[0])
    }

    function LF(FF, cF, IF) {
      const KF = FF.UG.lAF(),
        sF = KF ? KF.worldMatrix : FF.UG.vN().activeCamera.getWorldMatrix().m,
        AF = FF.rQ;
      for (let uF = 0; uF < 3; uF++) cF[uF] = sF[12 + uF] + AF[uF], IF[uF] = sF[8 + uF];
      uF().normalize(IF, IF)
    }

    function CF(FF, cF) {
      const IF = FF.rQ,
        KF = FF.UG.lAF(),
        sF = KF ? tF.gIF(KF.eye[0], KF.eye[1], KF.eye[2]) : FF.UG.camera.globalPosition;
      return QF[0] = cF[0] - IF[0] - sF.x, QF[1] = cF[1] - IF[1] - sF.y, QF[2] = cF[2] - IF[2] - sF.z, uF().normalize(QF, QF), QF
    }

    function xF(FF, cF) {
      return (0, iF.c)(FF, cF, iF.b, (0, iF.j)())
    }
  },
  42001: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => kF
    });
    var KF = IF(879),
      sF = IF(462),
      AF = IF.n(sF),
      uF = IF(39339),
      iF = IF(39344),
      bF = IF(2707);
    const oF = KF.g.MJ * KF.g.playerEyeToHeightRatio,
      rF = 250,
      GF = 1.1,
      kF = new class {
        constructor() {
          this.entities = new Map, this.playing = new Map, this.msSinceLastScan = 0
        }
        add(FF, cF) {
          this.entities.set(FF, cF)
        }
        update(FF, cF) {
          const IF = this.entities.get(FF);
          this.entities.set(FF, cF);
          const KF = this.playing.get(FF);
          KF && (IF && IF.soundName === cF.soundName ? (KF.sound.setRelativeVolume(cF.volume), KF.sound.rate(cF.rate), KF.sound.setPannerAttr({
            refDistance: cF.refDistance
          })) : this.stopEntity(FF))
        }
        remove(FF) {
          this.stopEntity(FF), this.entities.delete(FF)
        }
        mG(FF) {
          this.msSinceLastScan += FF, this.msSinceLastScan < rF || (this.msSinceLastScan = 0, this.scan())
        }
        stopEntity(FF) {
          const cF = this.playing.get(FF);
          cF && (cF.sound.stop(), this.playing.delete(FF))
        }
        startEntity(FF, cF, IF) {
          const KF = (0, iF.h)(cF.soundName);
          if (!KF) return console.error(`AudioEntityManager: no sound found for "${cF.soundName}", dropping audio entity ${FF}`), void this.remove(FF);
          const sF = uF.c.play(KF, cF.volume, IF, cF.maxHearDist, cF.refDistance, !0);
          sF.rate(cF.rate), this.playing.set(FF, {
            sound: sF,
            lastPos: AF().clone(IF)
          })
        }
        scan() {
          const FF = (0, bF.h)();
          if (!FF) return;
          const cF = FF.dD.VV(FF.lN);
          if (cF)
            for (const [IF, KF] of this.entities) {
              if (!FF.dD.lKF(IF, "position")) continue;
              const sF = FF.dD.VV(IF),
                uF = AF().sqrDist(cF, sF),
                iF = this.playing.get(IF);
              if (iF) {
                const FF = KF.maxHearDist * GF;
                uF > FF * FF ? this.stopEntity(IF) : AF().equals(sF, iF.lastPos) || (iF.sound.setPosition([sF[0], sF[1] + oF, sF[2]]), AF().copy(iF.lastPos, sF))
              } else uF <= KF.maxHearDist * KF.maxHearDist && this.startEntity(IF, KF, sF)
            }
        }
      }
  },
  39103: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => bF
    });
    var KF = IF(10942),
      sF = IF(8304),
      AF = IF(39112);
    const uF = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      iF = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function bF(FF, cF) {
      if (FF instanceof sF.g) return {
        at: uF[cF],
        code: 0
      };
      const IF = (0, KF.i)(FF),
        bF = "number" === typeof IF ? IF : 0;
      return null !== (0, AF.e)(bF).name ? {
        at: "refused",
        code: bF
      } : {
        at: iF[cF],
        code: bF
      }
    }
  },
  10942: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF,
      h: () => bF,
      i: () => uF,
      j: () => rF,
      k: () => GF,
      o: () => QF,
      r: () => kF
    });
    var KF = IF(879),
      sF = IF(5949);

    function AF(FF) {
      return uF(FF) === KF.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function uF(FF) {
      return "object" === typeof FF && null !== FF ? FF.code : void 0
    }
    const iF = new Set([KF.c.failedConnectionArgs.code, KF.c.failedConnectionArgs2.code, KF.c.failedConnectionArgs4.code, KF.c.failedConnectionArgs5.code]);

    function bF(FF) {
      return "refused" === (null === FF || void 0 === FF ? void 0 : FF.at) && iF.has(FF.code)
    }
    let oF = 0;

    function rF() {
      return oF++, 1 === oF ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function GF(FF) {
      var cF;
      return null !== (cF = Object.keys(sF.c).find((cF => sF.c[cF] === FF))) && void 0 !== cF ? cF : null
    }

    function kF(FF) {
      return "notWhitelisted" === FF ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const QF = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  42036: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => rF
    });
    var KF = IF(432),
      sF = IF(137),
      AF = IF(26),
      uF = IF(1576),
      iF = IF(1582),
      bF = IF(1775),
      oF = IF(39494);

    function rF(FF) {
      let {
        SF: cF,
        VF: IF
      } = FF;
      const rF = null !== cF && void 0 !== cF ? cF : (0, iF.e)().gameNameWithVariation;
      (0, KF.F)(rF) && ((0, oF.k)(), (0, uF.$)((() => {
        console.log("Received matchmaking order from game server to game", cF), (0, AF.j)("inGameReplay"), (0, bF.navigatePreserveSearch)((0, sF.d)(rF, null !== IF && void 0 !== IF ? IF : void 0))
      }), "video_start"))
    }
  },
  42031: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => rF,
      d: () => bF,
      f: () => oF,
      h: () => GF
    });
    var KF = IF(2300),
      sF = IF(34),
      AF = IF(1590),
      uF = IF(1460);
    const iF = new Map;

    function bF(FF, cF) {
      sF.k.YG("newUiRequest", {
        id: FF,
        clientParameters: cF
      }, !0)
    }

    function oF(FF) {
      sF.k.YG("removeUiRequest", FF, !0);
      const cF = iF.get(FF);
      cF && (cF.tearDownNotification(), iF.delete(FF))
    }

    function rF() {
      sF.k.YG("clearUiRequests");
      for (const FF of iF.values()) FF.tearDownNotification();
      iF.clear()
    }

    function GF(FF, cF, IF, sF) {
      const bF = "string" === typeof cF ? {
          translationKey: cF
        } : cF,
        oF = AF.NotificationProvider.showPromptPopup({
          title: bF.translationKey,
          textOpts: {
            title: (0, uF.h)(bF.params, KF.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: IF,
          unlockPointerKey: "uiRequestPopup"
        });
      iF.set(FF, oF), oF.getResult().then((cF => {
        iF.delete(FF), "notificationTornDown" !== cF && sF(cF)
      }))
    }
  },
  39112: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => AF,
      e: () => bF,
      i: () => uF,
      l: () => sF
    });
    var KF = IF(879);

    function sF(FF) {
      const cF = FF.endsWith(KF.m);
      return {
        text: (cF ? FF.slice(0, -KF.m.length) : FF) || null,
        dropsCache: cF
      }
    }
    const AF = "Either your internet isn't working or this is a bug.";

    function uF(FF, cF) {
      const IF = bF(FF);
      return null !== IF.name && "" === KF.c[IF.name].text && null !== cF ? cF : IF.reason
    }
    const iF = "You were removed from the game.";

    function bF(FF) {
      var cF;
      let IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const sF = null !== (cF = Object.keys(KF.c).find((cF => KF.c[cF].code === FF))) && void 0 !== cF ? cF : null;
      if (null === sF) return {
        code: FF,
        name: sF,
        reason: null !== IF && void 0 !== IF ? IF : `${AF}\nCode: ${FF}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: uF,
        canReconnect: bF = !1
      } = KF.c[sF], oF = FF === KF.c.outdatedVersion.code || FF === KF.c.loadRecaptchaError.code;
      return {
        code: FF,
        name: sF,
        reason: "" !== uF ? uF : null !== IF && void 0 !== IF ? IF : FF === KF.c.gameOrPluginKick.code ? iF : `Code: ${FF}`,
        canReconnect: bF,
        automaticallyReconnect: FF === KF.c.customGameUpdated.code || FF === KF.c.duplicateLobbyNameError.code,
        requiresRefresh: oF
      }
    }
  },
  42025: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => KF
    });
    class KF {
      constructor() {
        this.members = new Map
      }
      apply(FF) {
        const cF = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const KF of FF.Jc) {
          let FF = this.members.get(KF.Sc);
          if (FF || (FF = {
              name: null,
              settings: {}
            }, this.members.set(KF.Sc, FF), cF.added.push(KF.Sc)), null !== KF.Vc && (FF.name = KF.Vc), null !== KF.tc || KF.Rc.length > 0) {
            const IF = null === KF.tc ? {} : JSON.parse(KF.tc);
            Object.assign(FF.settings, IF);
            for (const cF of KF.Rc) delete FF.settings[cF], IF[cF] = void 0;
            cF.settingChanges.push({
              playerId: KF.Sc,
              settings: IF
            })
          }
        }
        for (const KF of FF.fc) {
          const FF = this.members.get(KF);
          var IF;
          if (FF) this.members.delete(KF), cF.removed.push({
            playerId: KF,
            name: null !== (IF = FF.name) && void 0 !== IF ? IF : void 0
          })
        }
        return cF
      }
      has(FF) {
        return this.members.has(FF)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(FF) {
        var cF, IF;
        return null !== (cF = null === (IF = this.members.get(FF)) || void 0 === IF ? void 0 : IF.name) && void 0 !== cF ? cF : void 0
      }
      getSettings(FF) {
        var cF;
        return null === (cF = this.members.get(FF)) || void 0 === cF ? void 0 : cF.settings
      }
      getSetting(FF, cF) {
        var IF;
        return null === (IF = this.members.get(FF)) || void 0 === IF ? void 0 : IF.settings[cF]
      }
      clear() {
        this.members.clear()
      }
    }
  },
  42057: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF,
      g: () => sF
    });
    const KF = ["description", "label"];

    function sF(FF) {
      const cF = FF.type;
      return {
        type: cF,
        params: FF[cF]
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);