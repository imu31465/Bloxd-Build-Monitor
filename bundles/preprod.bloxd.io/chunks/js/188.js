export const id = 188;
export const ids = [188];
export const modules = {
  41506: (FF, jF, pF) => {
    function HF(FF) {
      return !(!FF.lobbyLeaderboardInfo && !FF.lobbyManage)
    }
    pF.d(jF, {
      d: () => HF
    })
  },
  41428: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF
    });
    var HF = pF(23),
      oF = pF(2247);

    function vF(FF) {
      let {
        taskId: jF,
        progress: pF
      } = FF;
      const HF = oF.c.get("_tasks");
      null !== HF && void 0 !== HF && HF[jF] && oF.c.apply({
        _tasks: {
          ...HF,
          [jF]: {
            ...HF[jF],
            progress: pF
          }
        }
      })
    }
    HF.l.subscribe("clientTaskProgress", (FF => {
      vF(FF)
    }))
  },
  41370: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => Hp,
      e: () => jp,
      h: () => pp
    });
    var HF = pF(2500),
      oF = pF(147),
      vF = pF(182),
      WF = pF(657),
      tF = pF(29),
      KF = pF(2511),
      zF = pF(2614),
      CF = pF(2571),
      qF = pF(1348);
    const gF = new WeakMap;
    class iF {
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
          MqF: !0
        };
        this.callbacks = jF, this.options = pF, this.QoF = void 0, this.sessionId = void 0, this.JR = [], this.TqF = !1, this.xl = !1, this.LqF = void 0, this.yR = 0, this.QtF = 0, this.xqF = (FF, jF) => {
          if (this.xl) return;
          const pF = Number(FF);
          this.TqF ? this.fqF(pF, jF) : this.JR.push({
            id: pF,
            payload: jF
          })
        }, this.dispose = () => {
          this.xl || (this.xl = !0, gF.delete(this), this.JR.length = 0, this.LqF())
        }, this.QoF = FF, this.sessionId = FF.sessionId, gF.set(this, []), this.LqF = this.aqF()
      }
      VqF(FF) {
        this.LqF(), this.QoF = FF, this.sessionId = FF.sessionId, this.yR = 0, this.QtF = 0, this.LqF = this.aqF()
      }
      get oR() {
        return this.QtF
      }
      aqF() {
        const FF = this.QoF.uZ("*", this.xqF);
        return this.options.MqF && this.QoF.aJ(this.dispose), FF
      }
      fqF(FF, jF) {
        try {
          (0, zF.xc)(FF) && (jF = (0, zF.e)(FF, CF.oq.from(jF)));
          const pF = gF.get(this)[FF];
          if ("function" !== typeof pF) {
            if (this.callbacks.EqF) return void this.callbacks.EqF(FF, jF);
            throw new Error(`No onMessage handler registered for message id ${FF}`)
          }
          pF(jF)
        } catch (pF) {
          this.callbacks.dqF(`Error in onMessage ${FF} with payload ${JSON.stringify(jF)}`, pF)
        } finally {
          this.yR++
        }
      }
      nqF() {
        for (const {
            id: FF,
            payload: jF
          }
          of this.JR) {
          if (this.xl) break;
          this.fqF(FF, jF)
        }
        this.JR.length = 0
      }
      BX() {
        return this.xl
      }
      BqF() {
        if (this.TqF || this.xl) throw new Error("Trying to getOnMessageRegistrationHandler after registration finished");
        return {
          uZ: (FF, jF) => {
            if (this.TqF || this.xl) throw new Error("Trying to call onMessage after registration finished");
            this.uZ(FF, jF)
          },
          finishRegistration: () => {
            if (this.xl) throw new Error("Cannot finish message registration after disposal");
            this.TqF = !0, this.nqF()
          }
        }
      }
      uZ(FF, jF) {
        var pF, HF;
        null === (pF = (HF = this.callbacks).AqF) || void 0 === pF || pF.call(HF);
        const oF = gF.get(this);
        for (; FF > oF.length;) oF[oF.length] = null;
        oF[FF] = jF
      }
      send(FF, jF) {
        this.UqF(), (0, qF.E)(jF) ? this.QoF.zD(FF, jF) : this.QoF.send(FF, jF)
      }
      UqF() {
        var FF, jF;
        (this.QtF++, 5 === lF++) && (!1 !== (null === (FF = (jF = this.callbacks).AqF) || void 0 === FF ? void 0 : FF.call(jF)) && (lF = 0))
      }
      rZ() {
        this.dispose(), this.QoF.rZ()
      }
      leave() {
        this.dispose(), this.QoF.leave()
      }
    }
    let lF = 0;
    var sF = pF(2520);
    class ZF extends iF {
      constructor(FF) {
        super(FF, {
          AqF: () => ((0, tF.o)(!0) && (0, HF.GJ)(), !tF.n),
          dqF: (FF, jF) => {
            var pF;
            null === (pF = (0, KF.g)()) || void 0 === pF || pF.Us(FF, jF)
          }
        }, {
          MqF: !1
        }), (0, sF.f)(FF)
      }
      bR(FF, jF) {
        return !!(0, sF.j)((0, sF.d)(), this.QoF, FF, jF) && (this.UqF(), !0)
      }
      VqF(FF) {
        this.eqF(), super.VqF(FF), (0, sF.f)(FF)
      }
      rZ() {
        super.rZ(), this.eqF()
      }
      eqF() {
        this.QoF.qJ.gq.RV = void 0
      }
    }
    var yF = pF(23),
      JF = pF(2247),
      RF = pF(2007),
      DF = pF(38854),
      hF = pF(41375),
      bF = pF(40356),
      OF = pF(40133),
      YF = pF(654),
      XF = pF(40721);

    function QF(FF, jF, pF) {
      const HF = function(FF) {
          const jF = new Int32Array(FF.length * XF.h);
          return FF.forEach(((FF, pF) => {
            const HF = pF * XF.h;
            if (4 === FF.length) {
              const [pF, oF, vF, WF] = FF;
              jF.set([pF, oF, vF, pF, oF, vF, WF], HF)
            } else {
              const [pF, oF, vF, WF, tF, KF, zF] = FF;
              jF.set([pF, vF, tF, oF, WF, KF, zF], HF)
            }
          })), jF
        }(pF),
        oF = (jF, pF, HF, oF) => {
          FF.setBlockNoMulti(jF, pF, HF, oF, !0)
        };
      FF.client.gameRecorder.isCapturing() ? (0, XF.vb)(HF, (0, XF.tb)(HF), oF) : FF.Lg.fq.Am(HF, {
        yN: oF,
        isHookId: jF => FF.blockChangeHasHooks(jF),
        watched: () => function(FF, jF, pF) {
          const HF = [],
            oF = (FF, jF, pF) => {
              HF.push(FF, jF, pF)
            },
            vF = new Set;
          for (let WF = 0; WF < pF.length; WF += XF.h)
            for (let jF = (0, YF.ab)(pF[WF]); jF <= (0, YF.ab)(pF[WF + 3]); jF++)
              for (let HF = (0, YF.ab)(pF[WF + 1]); HF <= (0, YF.ab)(pF[WF + 4]); HF++)
                for (let tF = (0, YF.ab)(pF[WF + 2]); tF <= (0, YF.ab)(pF[WF + 5]); tF++) {
                  const pF = `${jF}|${HF}|${tF}`;
                  vF.has(pF) || (vF.add(pF), FF.blockDataOwner.forEachDataCell(jF, HF, tF, oF))
                }
          return jF.forEachCell(oF), Int32Array.from(HF)
        }(FF, jF, HF)
      }), FF.Lg.IpF()
    }

    function mF(FF) {
      FF.soF = new Set, FF.JoF = new Set, FF.ZoF = new Set, FF.RoF = new Set, FF.yoF = [], FF.DoF = [], FF.Nk = new Set, FF.XF = [], FF.RP = []
    }
    class IF {
      constructor(FF) {
        this.Lg = FF
      }
      register(FF) {
        const jF = this.Lg,
          pF = (0, KF.c)();
        FF.uZ(zF.W, (FF => {
          jF.fq.soF.add(FF), jF.fq.JoF.delete(FF)
        })), FF.uZ(zF.bb, (FF => {
          jF.fq.JoF.add(FF), jF.fq.soF.delete(FF)
        })), FF.uZ(zF.je, (FF => {
          jF.fq.JoF.delete(FF), jF.fq.soF.delete(FF)
        })), FF.uZ(zF.ab, (FF => {
          jF.fq.ZoF.add(FF), jF.fq.RoF.delete(FF)
        })), FF.uZ(zF.jb, (FF => {
          jF.fq.RoF.add(FF), jF.fq.ZoF.delete(FF)
        })), FF.uZ(zF.oe, (FF => {
          jF.fq.RoF.delete(FF), jF.fq.ZoF.delete(FF)
        })), FF.uZ(zF._, (FF => {
          (0, qF.kb)(FF, jF.fq.DoF), (0, qF.kb)(FF, jF.fq.yoF), jF.fq.yoF.push(FF)
        })), FF.uZ(zF.fb, (FF => {
          (0, qF.kb)(FF, jF.fq.yoF), (0, qF.kb)(FF, jF.fq.DoF), jF.fq.DoF.push(FF)
        })), FF.uZ(zF.me, (FF => {
          (0, qF.kb)(FF, jF.fq.yoF), (0, qF.kb)(FF, jF.fq.DoF)
        })), FF.uZ(zF.Kf, (FF => {
          let {
            BF: pF,
            AF: HF
          } = FF;
          HF ? jF.fq.Nk.delete(pF) : jF.fq.Nk.add(pF)
        })), FF.uZ(zF.Hf, (FF => {
          let {
            XF: HF,
            QF: oF
          } = FF;
          pF.updateWalkThroughRect(jF.XE, HF, oF)
        })), (0, HF.onGameResetOnce)((() => {
          mF(jF.fq)
        })), FF.uZ(zF.rc, (FF => {
          bF.e.applyServerUpdate(FF)
        })), FF.uZ(zF.mb, (FF => {
          pF.applyServerBlocks((() => {
            ! function(FF, jF) {
              for (const {
                  mp: pF,
                  Ip: HF
                }
                of jF) {
                const jF = OF.c[HF];
                if (jF) {
                  const {
                    compX: HF,
                    compY: oF,
                    compZ: vF,
                    mainMultiblock: WF
                  } = jF;
                  FF.PZ(pF[0] - HF, pF[1] - oF, pF[2] - vF, WF)
                }
              }
              for (const {
                  mp: pF,
                  Ip: HF,
                  Mp: oF
                }
                of jF) FF.setBlockNoMulti(pF[0], pF[1], pF[2], HF, !0), FF.blockDataOwner.setBlockData(pF[0], pF[1], pF[2], null === oF ? void 0 : JSON.parse(oF)), FF.blockAdded(pF[0], pF[1], pF[2], HF)
            }(pF, FF)
          })), yF.l.Hq("changeBlockFail", FF), yF.l.Hq("blockChangeRefused"), pF.client.triggerGameCallback("onChangeBlockFail", FF), yF.l.Hq("EditBoard", {
            pos: null
          }), yF.l.Hq("EditCodeBlock", {
            pos: null,
            canChangePos: null
          })
        }));
        const oF = FF => {
          pF.applyServerBlocks((() => {
            QF(pF, bF.e, FF)
          }))
        };
        FF.uZ(zF.Lb, oF), FF.uZ(zF.ic, oF), FF.uZ(zF.zf, (FF => {
          let {
            po: jF,
            Ho: HF
          } = FF;
          if (pF.U1(jF[0], jF[1], jF[2])) {
            const FF = (0, KF.c)().QJ(jF[0], jF[1], jF[2]);
            (0, KF.c)().updateMailboxContents(jF[0], jF[1], jF[2], FF, HF)
          }
        })), FF.uZ(zF.Ge, (FF => {
          let {
            pos: jF,
            data: HF
          } = FF;
          pF.blockDataOwner.setBlockData(jF[0], jF[1], jF[2], HF), pF.blockAdded(jF[0], jF[1], jF[2], pF.QJ(jF[0], jF[1], jF[2]))
        }))
      }
    }
    var MF = pF(39461),
      TF = pF(38745),
      LF = pF(40384),
      xF = pF(40241),
      fF = pF(40403);
    class aF {
      constructor(FF, jF) {
        this.Lg = FF, this.setUpQueuedEntity = jF
      }
      register(FF) {
        const jF = this.Lg,
          pF = (0, KF.c)();
        FF.uZ(zF.U, (FF => {
          let {
            FF: jF,
            jF: pF
          } = FF;
          this.setUpQueuedEntity(jF), jF = (0, TF.d)(jF), (0, KF.c)().client.gameRecorder.recordBulletShot(jF, pF), yF.l.Hq(`bulletShot|${jF}`, {
            bulletDirections: pF
          })
        })), FF.uZ(zF.uc, (FF => {
          let {
            Hj: jF,
            oj: pF
          } = FF;
          yF.l.Hq("damagedByOtherPlayer", {
            Hj: jF,
            direction: pF
          }, !0)
        })), FF.uZ(zF.Hd, (FF => {
          yF.l.Hq("playerKilled", FF, !0), (0, TF.l)(FF.killerEId) && !(0, TF.l)(FF.deadEId) && yF.l.Hq("sessionReplayPlayerKill", {
            killstreak: FF.killstreak
          }), (0, KF.c)().client.gameRecorder.recordPlayerKilled(FF.deadEId, FF.killerEId, FF.withItem, FF.killstreak)
        })), FF.uZ(zF.Wb, (FF => {
          yF.l.Hq("customKillfeed", FF, !0), (0, KF.c)().client.gameRecorder.recordCustomKillfeed(FF.killer, FF.victim, FF.withItem)
        })), FF.uZ(zF.Rd, (FF => {
          let {
            ZF: pF,
            yF: HF
          } = FF;
          this.setUpQueuedEntity(pF);
          const oF = jF.HO.cHF(pF);
          null !== oF && void 0 !== oF && oF.isGun() && oF.reload(Date.now(), HF)
        })), FF.uZ(zF.Ae, (FF => {
          let {
            PF: pF,
            NF: HF
          } = FF;
          const oF = HF ? (0, fF.h)(jF, HF) : void 0;
          yF.l.Hq("sendHitmarker", {
            PF: pF,
            screenPos: oF
          }, !0)
        })), FF.uZ(zF.Xc, (FF => {
          let {
            Yo: HF,
            Xo: oF,
            mo: vF,
            Io: WF,
            Mo: tF,
            xo: KF,
            fo: zF
          } = FF;
          this.setUpQueuedEntity(HF), HF = (0, TF.d)(HF);
          const CF = jF.HO.BHF(HF);
          if (CF && (CF.lastHurtTime = performance.now()), (0, LF.playRigHurt)(jF, HF, KF), yF.l.Hq("lifeformHurt", {
              eId: HF,
              fo: zF
            }), oF) {
            const FF = (0, fF.h)(jF, oF.NF);
            yF.l.Hq("yourAttackHit", {
              PF: WF,
              screenPos: FF,
              hitSelf: HF === jF.XE
            })
          }
          HF === jF.XE && (pF.shakePlayerCamera(HF, tF / 40, 200), yF.l.Hq("closeShopOnDamaged", null), yF.l.Hq("damagedByOtherPlayer", {
            Hj: null,
            direction: KF,
            Mo: tF
          }, !0));
          const qF = jF.HO.LJ(HF);
          if (qF && (vF || WF)) {
            const FF = [qF[0], qF[1] + 1, qF[2]];
            vF && (0, xF.l)(jF, xF.B, FF, 15), WF && (0, xF.l)(jF, xF.r, FF, 10)
          }
        })), FF.uZ(zF.Wc, (FF => {
          let {
            fp: pF,
            ap: HF,
            Vp: oF
          } = FF;
          (0, MF.b)(jF).setHealthFrac((0, TF.d)(pF), oF), yF.l.Hq("lifeformHealthChanged", {
            eId: (0, TF.d)(pF),
            ap: HF,
            Vp: oF
          })
        })), FF.uZ(zF.O, (FF => {
          let {
            Fj: pF,
            jj: HF
          } = FF;
          (0, KF.c)().playerAttacked(jF.XE, pF, HF)
        })), FF.uZ(zF.tb, (() => {
          const FF = jF.HO.cHF(jF.XE);
          null !== FF && void 0 !== FF && FF.isChargeable() && FF.finishCharging(!1, Date.now())
        })), FF.uZ(zF.cc, (FF => {
          let {
            CF: jF,
            qF: pF,
            gF: HF,
            iF: oF,
            lF: vF,
            sF: WF
          } = FF;
          jF = (0, TF.d)(jF), (0, KF.c)().client.updateEffect(jF, pF, {
            displayName: HF,
            icon: oF,
            duration: vF,
            level: WF
          })
        })), FF.uZ(zF.Ud, (FF => {
          let {
            CF: jF,
            qF: pF
          } = FF;
          jF = (0, TF.d)(jF), (0, KF.c)().client.removeEffect(jF, pF)
        })), FF.uZ(zF.vf, (FF => {
          yF.l.Hq("ttbEffectMultiplier", FF)
        }))
      }
    }
    var VF = pF(41393),
      EF = pF(39459),
      dF = pF(3106),
      nF = pF(40419),
      BF = pF(38721),
      AF = pF(38723),
      UF = pF(39398),
      eF = pF(39482),
      GF = pF(40423),
      SF = pF(41399);
    class wF {
      constructor(FF, jF) {
        this.Lg = FF, this.setUpQueuedEntity = jF
      }
      register(FF) {
        const jF = this.Lg,
          pF = (0, KF.c)();
        FF.uZ(zF.jd, (FF => {
          let {
            eId: pF,
            settings: HF
          } = FF;
          (0, eF.e)(pF);
          for (const jF in HF)(0, eF.d)(pF, jF, HF[jF]);
          if ("canSee" in HF && jF.HO.ApF(pF, "hidingMeshManager")) {
            const FF = jF.HO.getState(pF, "hidingMeshManager");
            FF.canSee = (0, GF.b)("canSee", HF.canSee), FF._forceUpdate = !0
          }
        })), FF.uZ(zF.G, (FF => {
          let {
            Uv: pF,
            ev: HF,
            animationScript: oF,
            Gv: vF,
            Sv: WF,
            wv: tF,
            cv: zF
          } = FF;
          pF = (0, TF.d)(pF);
          const CF = null === oF && null !== tF ? (0, VF.g)(tF, zF) : oF;
          (0, KF.c)().client.gameRecorder.recordAnimateEntity(pF, HF, CF, vF, WF), (0, MF.b)(jF).animations.animateEntity(pF, HF, oF, vF, WF, tF, zF), null !== oF || pF === jF.XE && HF === EF.f.Emote && (0, KF.c)().client.cameraController.endTemporaryThirdPerson()
        })), FF.uZ(zF.ye, (FF => {
          (0, SF.d)(FF)
        })), FF.uZ(zF.Fd, (FF => {
          for (const jF of FF)(0, nF.A)(jF);
          yF.l.Hq("playerCosmeticsUpdated", FF, !0)
        })), FF.uZ(zF.M, (FF => {
          for (const pF of FF)(0, UF.h)(jF, pF)
        })), FF.uZ(zF.kd, (FF => {
          (0, xF.p)(jF, (0, qF.r)(FF))
        })), FF.uZ(zF.od, (FF => {
          dF.h[FF.Hv] ? (0, xF.p)(jF, {
            ...dF.h[FF.Hv],
            pos1: FF.pos1,
            pos2: FF.pos2
          }) : console.error(`Unknown preset id: ${FF.Hv}`)
        })), FF.uZ(zF.Ed, (FF => {
          var jF, pF;
          let {
            bv: HF,
            Ov: oF,
            Yv: vF,
            Xv: WF
          } = FF, {
            mv: tF,
            Iv: zF
          } = null !== WF && void 0 !== WF ? WF : {};
          const {
            Qv: CF
          } = null !== WF && void 0 !== WF ? WF : {};
          tF = null !== (jF = tF) && void 0 !== jF ? jF : void 0, zF = null !== (pF = zF) && void 0 !== pF ? pF : void 0, "string" === typeof CF && this.setUpQueuedEntity(CF), (0, KF.c)().client.gameRecorder.recordPlaySound(HF, oF, vF, WF), BF.b.play((0, AF.f)(HF), oF, CF, tF, zF).rate(vF)
        })), FF.uZ(zF.Df, (FF => {
          for (const jF in FF) {
            const HF = FF[jF];
            for (const FF in HF) pF.client.meshCreator.handleParticleSystemUpdate(jF, FF, HF[FF])
          }
        }))
      }
    }
    var cF = pF(40104),
      uF = pF(40063);
    class rF {
      constructor(FF) {
        this.Lg = FF
      }
      register(FF) {
        const jF = this.Lg,
          pF = (0, KF.c)();

        function HF() {
          return jF.HO.QHF(jF.XE)
        }
        FF.uZ(zF.Fc, (FF => {
          let {
            ao: pF,
            Vo: HF,
            Eo: oF,
            Bo: vF,
            Ao: WF,
            Uo: tF,
            eo: KF,
            Go: zF,
            wo: CF
          } = FF;
          if (!jF.HO.ApF(pF, "itemState")) return void(0, cF.p)(jF, pF, [WF, tF, KF], HF, {
            amount: oF,
            attributes: JSON.parse(vF),
            Go: zF,
            size: CF
          });
          const qF = jF.HO.getState(pF, "itemState");
          qF.amount = oF, qF.Go = zF, qF.creationTime = Date.now(), (0, uF.setServerPosition)(jF.HO.getState(pF, "smoothToServerPos"), WF, tF, KF)
        })), FF.uZ(zF.kb, (FF => {
          (0, MF.b)(jF).setCantPickUp(FF, !0), jF.HO.ApF(FF, "itemState") && (jF.HO.getState(FF, "itemState").Go = !0)
        })), FF.uZ(zF.ie, (FF => {
          (0, MF.b)(jF).setCantPickUp(FF, !1), jF.HO.ApF(FF, "itemState") && (jF.HO.getState(FF, "itemState").Go = !1)
        })), FF.uZ(zF.Cd, (FF => {
          let {
            pickUpItems: jF,
            pickUpAckSeq: pF
          } = FF;
          for (const {
              name: oF,
              amount: vF,
              attributes: WF
            }
            of jF) HF().pickUpItem({
            name: oF,
            amount: vF,
            typeObj: cF.A[oF],
            attributes: WF
          });
          (0, KF.c)().client.inventoryPrediction.serverChangeApplied(pF)
        })), FF.uZ(zF.Ve, (FF => {
          let {
            index: pF,
            name: HF,
            amount: oF,
            attributes: vF,
            setSlotAckSeq: WF
          } = FF;
          const tF = jF.HO.mHF(jF.XE);
          (pF < tF.playerInventory.numSlots || tF.jp || tF.inCreative) && tF.setItemSlot(pF, HF, oF, vF), (0, KF.c)().client.inventoryPrediction.serverChangeApplied(WF)
        })), FF.uZ(zF.Ec, (FF => {
          (0, KF.c)().client.inventoryPrediction.acknowledge(FF)
        })), FF.uZ(zF.C, (FF => {
          let {
            Ep: jF,
            dp: pF,
            np: HF,
            Bp: oF
          } = FF;
          (0, KF.c)().client.itemDropPrediction.onActionItemDrops(jF, pF, HF, oF)
        })), FF.uZ(zF.Hb, (FF => {
          HF().clearInventory(), (0, KF.c)().client.inventoryPrediction.serverChangeApplied(FF)
        })), FF.uZ(zF.Ye, (FF => {
          yF.l.Hq("setSelectedInventorySlotI", FF, !0)
        })), FF.uZ(zF.Ab, (FF => {
          let {
            UH: pF,
            eH: HF,
            GH: oF,
            SH: vF,
            wH: WF,
            cH: tF,
            uH: zF,
            rH: CF
          } = FF;
          const qF = jF.HO.mHF(jF.XE);
          if (tF) {
            const {
              Fp: FF,
              tp: jF
            } = CF;
            return (0, KF.c)().client.inventoryPrediction.NjF(jF, (() => {
              qF.chestRefreshed(HF, oF, vF, zF, FF)
            })) && yF.l.Hq("chestToggleFromServer", !1, !0), void yF.l.Hq("chestRefreshedFromServer")
          }(pF || qF.jp) && (pF ? (qF.chestOpened(HF, oF, vF, WF, zF), null !== WF && (0, KF.c)().client.ironChestPasskeyCache.onChestOpened(vF, WF)) : qF.chestClosed(), yF.l.Hq("chestToggleFromServer", pF, !0))
        })), FF.uZ(zF._b, (FF => {
          let {
            craftingRecipeItemName: HF,
            recipesForItem: oF
          } = FF;
          HF ? pF.craftingManager.editRecipesForPlayer(jF.XE, HF, oF) : pF.craftingManager.resetAllPlayerRecipes(jF.XE), yF.l.Hq("craftingRecipesEdited", {
            itemName: HF,
            recipesForItem: oF
          })
        })), FF.uZ(zF._d, (FF => {
          let {
            pF: jF,
            HF: pF,
            oF: oF
          } = FF;
          HF().removeItemName(jF, pF), (0, KF.c)().client.inventoryPrediction.serverChangeApplied(oF)
        })), FF.uZ(zF.Yd, (FF => {
          let {
            hv: HF
          } = FF;
          pF.craftingManager.removeRecipes(jF.XE, HF), yF.l.Hq("craftingRecipesEdited", {
            itemName: HF,
            recipesForItem: []
          })
        }))
      }
    }
    var kF = pF(7759),
      PF = pF(39917),
      NF = pF(375),
      Fj = pF.n(NF),
      jj = pF(5675),
      pj = pF(39993),
      Hj = pF(40562),
      oj = pF(39909);
    class vj {
      constructor(FF, jF) {
        this.Lg = FF, this.setUpQueuedEntity = jF
      }
      register(FF) {
        const jF = this.Lg,
          pF = (0, KF.c)();
        FF.uZ(zF.qf, (FF => {
          let {
            cF: pF,
            uF: oF,
            rF: vF,
            kF: WF
          } = FF;
          const tF = [oF, vF, WF];
          jF.HO.setPosition(jF.XE, tF), (0, HF.sendColyMessage)(zF.Sg, {
            Zt: pF,
            yt: jj.g
          }), yF.l.Hq("localPlayerTeleported", {
            pos: tF,
            isCorrection: !1
          })
        })), FF.uZ(zF.xd, (FF => {
          let {
            dv: jF,
            nv: pF,
            Bv: HF,
            Av: oF
          } = FF;
          this.setUpQueuedEntity(jF);
          const vF = [pF, HF, oF];
          yF.l.Hq(`otherPlayerTeleported|${jF}`, {
            pos: vF
          })
        })), FF.uZ(zF.Id, (FF => {
          let {
            oo: pF,
            vo: oF,
            Wo: vF,
            Ko: WF,
            zo: tF,
            Co: KF,
            qo: CF,
            yo: qF,
            Zo: gF,
            ho: iF
          } = FF;
          const lF = [oF, vF, WF];
          jF.HO.setPosition(jF.XE, lF);
          const sF = jF.HO.oHF(jF.XE),
            ZF = jF.HO.oN(jF.XE);
          Fj().set(ZF.Hk, 0, 0, 0), Fj().set(ZF.zk, 0, 0, 0), Fj().set(ZF.aZ, tF, KF, CF), ZF.Zk(), sF._flying = null !== iF, iF ? (sF.flyAccel.bo = iF.bo, sF.flyAccel.Oo = iF.Oo) : sF.flyAccel.reset(), qF && sF.movementType === kF.l.GLIDING && (sF.Jo = qF.Jo, Fj().copy(sF.Ro, qF.Ro)), (0, HF.sendColyMessage)(zF.Sg, {
            Zt: pF,
            yt: jj.g
          }), yF.l.Hq("localPlayerTeleported", {
            pos: lF,
            isCorrection: !0
          })
        })), FF.uZ(zF.af, (FF => {
          let {
            vehicleEId: jF,
            overrides: pF
          } = FF;
          (0, KF.c)().applyRiddenVehicleSettingOverrides(jF, pF)
        })), FF.uZ(zF.Ff, (FF => {
          let {
            vF: pF,
            WF: HF,
            tF: oF
          } = FF;
          const vF = jF.HO.oHF(jF.XE).physicsState.type === kF.o.SLEEPING && pF === kF.o.DEFAULT;
          (0, KF.c)().updatePositionAndPhysics(jF.XE, {
            type: pF,
            tier: HF
          }, !0, oF), vF && (0, KF.c)().updateHeldVehicleStatus()
        })), FF.uZ(zF.qb, (FF => {
          let {
            vj: pF,
            Wj: HF
          } = FF;
          jF.HO.YHF(jF.XE).setPose(pF, HF)
        })), FF.uZ(zF.Ie, (FF => {
          const {
            Kq: pF,
            HoF: HF
          } = (0, PF.h)([FF[0], FF[1], FF[2]]);
          oj.d.setLookDirection(jF, pF, HF), (0, pj.p)(pF, HF);
          const oF = jF.HO.YHF(jF.XE);
          oF && (oF.heading = pF)
        })), FF.uZ(zF.Me, (FF => {
          pF.client.cameraController.setCameraZoom(FF)
        })), FF.uZ(zF.ff, (FF => {
          let {
            KF: HF,
            zF: oF
          } = FF;
          pF.shakePlayerCamera(jF.XE, HF, oF)
        })), FF.uZ(zF.Nc, (FF => {
          jF.HO.YHF(jF.XE).jumpMultiplier.setMultiplierType("jumpEffectAmount", FF)
        })), (0, HF.onGameResetOnce)((() => {
          jF.HO.YHF(jF.XE).jumpMultiplier.setMultiplierType("jumpEffectAmount", 1)
        })), FF.uZ(zF.J, (FF => {
          jF.HO.oN(jF.XE).applyImpulse(FF)
        })), FF.uZ(zF.cf, (FF => {
          const pF = jF.HO.oN(jF.XE);
          Fj().set(pF.Hk, 0, 0, 0), Fj().set(pF.zk, 0, 0, 0), Fj().copy(pF.aZ, FF), pF.Zk()
        })), (0, HF.onGameResetOnce)((() => {
          (0, Hj.setFloatingYValue)(jF.HO.getState(jF.XE, "physics"), jF.HO.Y_(jF.XE), null)
        })), FF.uZ(zF.fc, (FF => {
          let {
            Yp: pF,
            Xp: HF,
            Qp: oF
          } = FF;
          const vF = (0, TF.d)(pF);
          if (vF === jF.XE) {
            const FF = jF.HO.Y_(jF.XE).position;
            oF ??= Math.floor(FF[1]) - 1, (0, Hj.setFloatingYValue)(jF.HO.getState(jF.XE, "physics"), jF.HO.Y_(jF.XE), HF ? oF : null)
          }(0, MF.b)(jF).setFloating(vF, HF, oF);
          const WF = jF.HO.getState(vF, "floating");
          WF && (WF.isFloating = HF, WF.Qp = HF ? oF : null)
        }))
      }
    }

    function Wj(FF, jF, pF, HF, oF) {
      let vF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!FF.HO.XHF(FF.XE)) return console.log("Got resync inven but don't have inven component"), void jF.acknowledge(HF);
      vF && console.error("Had to sync inven"), jF.NjF(HF, oF) && pF.Hq("chestToggleFromServer", !1, !0), pF.Hq("syncedInvenFromServer")
    }
    var tj = pF(41410),
      Kj = pF(10475),
      zj = pF(41415),
      Cj = pF(2253);
    var qj = pF(5662);

    function gj(FF) {
      const jF = FF.fq;
      let pF = 0,
        oF = -1,
        WF = -1 / 0,
        tF = null,
        KF = !0;
      const CF = () => {
        if (++pF % 10 !== 0) return;
        const CF = (0, HF.getLastReceivedPacketId)();
        if (CF <= oF) return;
        const [qF, gF, iF] = FF.HO.LJ(FF.XE), lF = ! function(FF) {
          var jF;
          let pF = null === (jF = FF.HO.toF(FF.XE)) || void 0 === jF ? void 0 : jF.Ql;
          if (void 0 === pF) return !1;
          const HF = new Set;
          for (; void 0 !== pF && !HF.has(pF);) {
            var oF;
            HF.add(pF);
            const jF = FF.HO.getState(pF, "smoothToServerPos"),
              vF = Array.isArray(jF) ? null : null === jF || void 0 === jF ? void 0 : jF.serverPosition;
            if (vF) {
              const jF = FF.HO.LJ(pF);
              if (Math.abs(jF[0] - vF[0]) > 10 || Math.abs(jF[1] - vF[1]) > 10 || Math.abs(jF[2] - vF[2]) > 10) return !0
            }
            pF = null === (oF = FF.HO.toF(pF)) || void 0 === oF ? void 0 : oF.Ql
          }
          return !1
        }(FF) && function(FF, jF, pF, HF) {
          const oF = vF.i.Jq;
          for (let vF = 0; vF < FF.length; vF++) {
            const WF = FF[vF];
            if (!(0, qj.i)(jF, pF, HF, WF[0] * oF, WF[1] * oF, WF[2] * oF)) return !1
          }
          return !0
        }(jF.DZ.zq, qF, gF, iF), sF = null === tF || Math.abs(qF - tF[0]) > 8 || Math.abs(gF - tF[1]) > 8 || Math.abs(iF - tF[2]) > 8, ZF = !KF || sF || performance.now() - WF >= 1e4;
        KF = lF, lF && ZF && (oF = CF, WF = performance.now(), tF = [qF, gF, iF], (0, HF.sendColyMessage)(zF.zg, {
          VC: CF
        }))
      };
      return FF.on("Mq", CF), () => {
        FF.off("Mq", CF)
      }
    }
    var ij = pF(41423),
      lj = pF(1730),
      sj = pF(4060),
      Zj = pF(2095),
      yj = pF(4240),
      Jj = pF(6055);
    class Rj {
      constructor(FF, jF, pF) {
        this.Lg = FF, this.gameNameWithVariation = jF, this.connectionResume = pF, this.stopChunkReports = () => {}, this.replayResume = null
      }
      clearUiRequestsAndQTEs() {
        Jj.c.reset(), (0, tj.b)()
      }
      startChunkReports() {
        const FF = function(FF) {
            let jF = null,
              pF = -1 / 0,
              oF = null;
            const vF = () => {
                oF = null;
                const vF = Math.ceil(FF.dL[0]),
                  WF = Math.ceil(FF.dL[1]);
                jF && jF[0] === vF && jF[1] === WF || (jF = [vF, WF], pF = performance.now(), (0, HF.sendColyMessage)(zF.vg, {
                  IC: vF,
                  MC: WF
                }))
              },
              WF = () => {
                null === oF && (oF = setTimeout(vF, Math.max(0, pF + 250 - performance.now())))
              };
            return vF(), FF.on("addRemoveDistanceChanged", WF), () => {
              FF.off("addRemoveDistanceChanged", WF), null !== oF && (clearTimeout(oF), oF = null)
            }
          }(this.Lg.fq),
          jF = gj(this.Lg);
        this.stopChunkReports = () => {
          FF(), jF()
        }
      }
      restartChunkStreaming() {
        (0, pj.f)(this.Lg, (0, KF.c)().recentChunkEdits.chunksEditedSince(this.connectionResume.getDroppedAt() - ij.c)), this.startChunkReports()
      }
      register(FF) {
        const jF = this.Lg,
          pF = (0, KF.c)();
        FF.uZ(zF.id, (FF => {
          JF.c.applyNewClientOptions(FF)
        })), FF.uZ(zF.Dd, (FF => {
          sj.c.onReceiveColyseusPing(FF)
        })), FF.uZ(zF.Ne, (FF => {
          let {
            key: jF,
            value: pF
          } = FF;
          (0, RF.setCookie)(this.gameNameWithVariation, jF, pF)
        })), FF.uZ(zF.Re, (FF => {
          yF.l.Hq("setDiscordReportKey", FF)
        })), (0, HF.onGameResetOnce)((() => {
          this.stopChunkReports()
        })), FF.uZ(zF.Ac, (oF => {
          const {
            lp: vF,
            sp: WF
          } = oF;
          if ((0, HF.setAdjustment)(WF), this.connectionResume.onInitialInfo(oF.Zp, oF.yp), HF.offlineInputReplay.gR(oF.Jp), this.connectionResume.isResuming()) {
            console.log("Resumed the connection as eId", vF);
            try {
              null === oF.Rp && (0, KF.c)().client.inventoryPrediction.dropPending(), this.stopChunkReports(), mF(jF.fq), JF.c.apply({
                shopInfo: null,
                _shopVersion: Cj.b
              });
              const pF = jF.HO.mHF(jF.XE);
              pF.jp && (pF.chestClosed(), yF.l.Hq("chestToggleFromServer", !1, !0)), this.clearUiRequestsAndQTEs(), yF.l.Hq("initInfoReceived", FF)
            } finally {
              const FF = null === oF.Rp ? null : {
                sync: null,
                endSeq: null
              };
              this.replayResume = FF, this.connectionResume.onResumeInitialInfo(oF.Rp, (() => {
                FF.endSeq = (0, KF.c)().client.inventoryPrediction.lastActionSeq
              })), null === FF && this.restartChunkStreaming()
            }
          } else console.log("Local client is eId", vF), yF.l.Hq("sessionReplayJoinTicket", oF.Op), Zj.b.markAdmitted(), (0, pj.i)(jF), yF.l.Hq("loadingScreenState", "loadingPage:loadingWorld"), jF.OE = vF, jF.HO.ApF(jF.XE, jF.HO.names.entityName) && jF.HO.HA(jF.XE, jF.HO.names.entityName), (0, KF.c)().setEntityName(jF.OE, (0, KF.c)().getRawEntityName(jF.XE)), jF.kZ[jF.OE] = {}, jF.HO.uB(jF.XE, jF.HO.names.entityName), yF.l.Hq("initInfoReceived", FF), this.startChunkReports(), pF.client.onServerConnectionFinalised()
        })), FF.uZ(zF.ve, (() => {
          this.connectionResume.isResuming() ? this.connectionResume.onResumed((() => {
            const FF = this.replayResume;
            if (this.replayResume = null, !FF) return;
            this.restartChunkStreaming();
            const {
              inventoryPrediction: pF
            } = (0, KF.c)().client, {
              sync: oF
            } = FF, vF = new Set(HF.offlineInputReplay.takeDroppedActions());
            if (oF) {
              var WF;
              const HF = null !== (WF = FF.endSeq) && void 0 !== WF ? WF : pF.lastActionSeq;
              pF.forget((FF => FF > oF.tp && FF <= HF || vF.has(FF))), Wj(jF, pF, yF.l, oF.tp, oF.load)
            } else pF.dropPending(), pF.askForSnapshot()
          })) : console.warn("ResumeComplete arrived without a resume")
        })), FF.uZ(zF.mf, (FF => {
          let {
            Nj: pF,
            Wp: HF,
            tp: oF
          } = FF;
          const {
            inventoryPrediction: vF
          } = (0, KF.c)().client, WF = () => {
            jF.HO.mHF(jF.XE).loadFromString(pF)
          };
          this.replayResume && (this.replayResume.sync = {
            tp: oF,
            load: WF
          }), Wj(jF, vF, yF.l, oF, WF, HF)
        })), FF.uZ(zF.Pd, (FF => {
          let {
            type: jF,
            location1: pF,
            location2: HF,
            location3: oF,
            score: vF
          } = FF;
          (0, yj.logProgressionEvent)({
            type: jF,
            location1: pF,
            location2: HF,
            location3: oF,
            score: vF
          })
        })), FF.uZ(zF.ue, (FF => {
          let {
            type: jF,
            resourceType: pF,
            amount: HF,
            category: oF,
            itemName: vF
          } = FF;
          (0, yj.logResourceEvent)({
            type: jF,
            resourceType: pF,
            amount: HF,
            category: oF,
            itemName: vF
          })
        })), FF.uZ(zF.Uc, (FF => {
          let {
            leaveEventType: jF,
            category: pF,
            subCategory: HF,
            value: oF
          } = FF;
          (0, yj.updateLeaveValue)({
            leaveEventType: jF,
            category: pF,
            subCategory: HF,
            value: oF
          })
        })), FF.uZ(zF.Sb, (FF => {
          let {
            cat1: jF,
            cat2: pF,
            cat3: HF,
            value: oF
          } = FF;
          (0, yj.logCustomAnalyticsEvent)({
            cat1: jF,
            cat2: pF,
            cat3: HF,
            value: oF
          })
        })), FF.uZ(zF.Qc, (FF => {
          (0, KF.c)().client.leaveGameUnwanted({
            reason: (0, Kj.b)(FF),
            requiresRefresh: !1,
            canReconnect: !1,
            automaticallyReconnect: !1
          }), (0, lj.navigatePreserveSearch)("/")
        })), FF.uZ(zF.De, (FF => {
          yF.l.Hq("serverUpdating", Date.now() + FF, !0)
        })), FF.uZ(zF.ed, zj.b), FF.uZ(zF._c, (FF => {
          console.error(`[logErrorToConsole]: ${FF}`)
        }))
      }
    }
    var Dj = pF(41428),
      hj = pF(41435),
      bj = pF(1200),
      Oj = pF(39141),
      Yj = pF(3538),
      Xj = pF(5250);
    class Qj {
      constructor(FF, jF) {
        this.Lg = FF, this.clientApi = jF
      }
      register(FF) {
        const jF = this.Lg,
          pF = (0, KF.c)();
        FF.uZ(zF.wb, (FF => {
          let {
            chatMsgId: jF,
            worldCodeLineId: pF,
            content: HF,
            chatterEId: oF,
            chatterObjectsToReplay: vF
          } = FF;
          yF.l.Hq("chat", {
            serverChatMsgId: jF,
            worldCodeLineId: pF,
            content: HF,
            chatterEId: oF,
            chatterObjectsToReplay: vF
          }, !0)
        })), FF.uZ(zF.vb, (FF => {
          let {
            chatMsgId: jF
          } = FF;
          yF.l.Hq("chatRemoved", jF, !0)
        })), FF.uZ(zF.tf, (FF => {
          yF.l.Hq("TopRightHelper", FF, !0)
        })), FF.uZ(zF.of, (FF => {
          (0, Dj.b)(FF)
        })), FF.uZ(zF.Rc, (FF => {
          let {
            category: jF,
            timeframe: pF,
            data: HF
          } = FF;
          yF.l.Hq("leaderboardResponse", {
            category: jF,
            timeframe: pF,
            data: HF
          })
        })), FF.uZ(zF.jf, (() => {
          yF.l.Hq("showShopTutorial", null, !0)
        })), FF.uZ(zF.Ld, (FF => {
          yF.l.Hq("progressBarUpdate", FF, !0)
        })), FF.uZ(zF.Cc, (FF => {
          yF.l.Hq("middleScreenBarInitiate", {
            duration: FF.Tp,
            Lp: FF.Lp,
            horizBarRemOffset: FF.xp
          }, !0)
        })), FF.uZ(zF.be, (() => {
          yF.l.Hq("middleScreenBarRemove", !0)
        })), FF.uZ(zF.Qe, (FF => {
          let {
            id: jF,
            position: pF,
            style: HF,
            ov: oF,
            Wv: vF
          } = FF;
          yF.l.Hq("setDirectionArrow", {
            id: jF,
            position: pF,
            style: HF,
            text: (0, zF.x)(oF),
            Wv: vF
          }, !0)
        })), FF.uZ(zF.Db, (FF => {
          let {
            id: jF
          } = FF;
          yF.l.Hq("clearDirectionArrow", {
            id: jF
          }, !0)
        })), FF.uZ(zF.Ob, (FF => {
          (0, Xj.onCosmeticPackGranted)(FF)
        })), FF.uZ(zF.sd, (FF => {
          let {
            id: jF,
            gH: pF
          } = FF;
          const {
            type: oF,
            params: vF
          } = (0, hj.g)(pF), WF = {
            ...vF
          };
          for (const HF of hj.e) HF in WF && WF[HF] && (WF[HF] = (0, zF.x)(WF[HF]));
          Jj.c.queueQTE(jF, oF, WF).getResult().then((FF => {
            "boolean" === typeof FF && (0, HF.sendColyMessage)(zF.qi, {
              qteId: jF,
              qteResponse: FF
            })
          }))
        })), FF.uZ(zF.de, (FF => {
          Jj.c.cancelQTE(FF)
        })), (0, HF.onGameResetOnce)((() => {
          Jj.c.reset()
        })), FF.uZ(zF.ud, (FF => {
          let {
            id: jF,
            clientParameters: pF
          } = FF;
          (0, tj.c)(jF, pF)
        })), FF.uZ(zF.ee, (FF => {
          (0, tj.d)(FF)
        })), FF.uZ(zF.wf, (FF => {
          let {
            text: jF,
            id: pF,
            destructive: oF
          } = FF;
          (0, tj.f)(pF, jF, oF, (FF => {
            (0, HF.sendColyMessage)(zF.Bj, {
              Mt: pF,
              Tt: FF,
              Lt: 5
            })
          }))
        })), FF.uZ(zF.Ad, (FF => {
          let {
            info: jF
          } = FF;
          yF.l.Hq("overShopInfo", jF, !0)
        })), FF.uZ(zF.pc, (FF => {
          let {
            fF: pF,
            aF: HF
          } = FF;
          this.clientApi.openShop(jF.XE, pF, HF)
        })), FF.uZ(zF.mc, (FF => {
          let {
            UF: jF,
            SF: pF,
            wF: HF
          } = FF;
          yF.l.Hq("flyingMiddleMessage", {
            content: (0, zF.x)(jF),
            SF: pF,
            wF: HF
          }, !0)
        })), FF.uZ(zF.Nf, (FF => {
          const jF = FF === bj.d ? null : {
            message: `Currently loaded as variation: ${FF}`,
            type: "Warning"
          };
          yF.l.Hq("showPermanentBottomMessage", jF, !0)
        })), FF.uZ(zF.qc, (FF => {
          let {
            messageType: jF,
            data: HF
          } = FF;
          (0, Oj.f)(jF) ? (0, Oj.d)(jF, HF) : ("freeCamPerms" === jF && pF.client.freeCameraController.setPerms(HF.key, HF.value), pF.client.triggerGameCallback("onReceivedMessageFromServer", jF, HF))
        })), FF.uZ(zF.Ib, Yj.j)
      }
    }
    class mj {
      constructor(FF, jF, pF, HF) {
        this.gameNameWithVariation = FF, this.Lg = pF, this.connectionResume = HF, this.stateReplicationHandler = void 0, this.stateReplicationHandler = new hF.c(jF, this.Lg)
      }
      setupStateReplicationHandlers() {
        this.stateReplicationHandler.setup(), (0, HF.onGameResetOnce)((() => {
          this.stateReplicationHandler.dispose()
        }))
      }
      VqF(FF) {
        this.stateReplicationHandler.dispose(), this.stateReplicationHandler = new hF.c(FF, this.Lg), this.stateReplicationHandler.setup()
      }
      setupOnMessageListeners(FF, jF) {
        const pF = this.Lg,
          HF = FF => {
            this.stateReplicationHandler.setUpIfQueued(FF)
          };
        new Rj(pF, this.gameNameWithVariation, this.connectionResume).register(FF), new IF(pF).register(FF), new rF(pF).register(FF), new aF(pF, HF).register(FF), new wF(pF, HF).register(FF), new Qj(pF, jF).register(FF), new vj(pF, HF).register(FF)
      }
    }
    window.addEventListener("beforeunload", (() => {}));
    var Ij = pF(41441),
      Mj = pF(41446),
      Tj = pF(708),
      Lj = pF(2038);
    class xj {
      constructor(FF, jF, pF, HF) {
        this.msgHandler = pF, this.listener = HF, this.session = void 0, this.attachedRoom = null, this.detachRoomListeners = null, this.suspended = !1, this.droppedAt = 0, this.session = new Ij.e({
          reconnect: FF,
          isLive: () => HF.isLive(),
          onReconnected: FF => {
            this.resumeOnRoom(FF)
          },
          onGaveUp: (FF, jF) => {
            HF.onGaveUp(FF, jF)
          },
          freeze: jF,
          releaseSeat: jF => {
            FF(jF).then((FF => {
              FF.leave(!0)
            }), (FF => {
              console.warn("Couldn't release the held seat of a game left while reconnecting", FF)
            }))
          }
        })
      }
      onInitialInfo(FF, jF) {
        this.session.onInitialInfo(FF, jF)
      }
      isResuming() {
        return this.session.isResuming()
      }
      getDroppedAt() {
        return this.droppedAt
      }
      onResumeInitialInfo(FF, jF) {
        if (this.session.onResuming(), null === FF) {
          try {
            (0, KF.c)().client.itemDropPrediction.reset()
          } catch (pF) {
            console.error("Error dropping the item drop predictions on resuming", pF)
          }
          return HF.offlineInputReplay.discard(), void this.setSuspended(!1)
        }(0, KF.c)().client.itemDropPrediction.onResumeReplayOffered(), HF.offlineInputReplay.replayFrom(FF.hp, jF)
      }
      onResumed(FF) {
        this.setSuspended(!1), (0, HF.resendBeacons)();
        try {
          FF()
        } catch (jF) {
          console.error("Error completing the resume", jF)
        } finally {
          this.session.onResumed()
        }
      }
      attachRoom(FF) {
        const jF = (0, Tj.onVisitSessionGameServerConnected)((() => FF.connection.isOpen));
        FF.aJ(jF);
        const pF = new Mj.b((() => {
          this.session.canHoldSeat() && this.listener.isLive() && (console.warn("The game server went silent, reconnecting"), this.onConnectionDropped(FF, "silent"), FF.leave(!1))
        }));
        FF.onStateChange((() => {
          pF.heard()
        }));
        const HF = jF => {
          jF.persisted || FF.leave(!0)
        };
        window.addEventListener("pagehide", HF), FF.aJ(((jF, pF) => {
          if (FF === this.attachedRoom && this.listener.isLive()) return (0, vF.k)(jF) && this.session.canHoldSeat() ? (console.warn(`Connection to the game server dropped with code ${jF}, reconnecting`), this.listener.onDropped(jF, pF), void this.onConnectionDropped(FF, String(jF))) : void this.listener.onRoomLeft(jF, pF)
        })), this.attachedRoom = FF, this.detachRoomListeners = () => {
          jF(), pF.dispose(), window.removeEventListener("pagehide", HF)
        }
      }
      dispose() {
        this.detachRoom(), this.session.leave(), this.setSuspended(!1)
      }
      setSuspended(FF) {
        FF !== this.suspended && (this.suspended = FF, (0, HF.setConnectionSuspended)(FF), (0, KF.c)().client.itemDropPrediction.setSuspended(FF))
      }
      detachRoom() {
        var FF;
        null === (FF = this.detachRoomListeners) || void 0 === FF || FF.call(this), this.detachRoomListeners = null, this.attachedRoom = null
      }
      onConnectionDropped(FF, jF) {
        (0, Lj.reportClientError)("disconnect", "Left room", jF), this.isResuming() || (this.droppedAt = Date.now()), this.detachRoom(), HF.offlineInputReplay.onConnectionLost(), this.setSuspended(!0), this.session.onConnectionLost(FF.reconnectionToken)
      }
      resumeOnRoom(FF) {
        if (!this.listener.isLive()) return console.warn("Left the game while reconnecting, leaving the resumed room"), FF.leave(!0), void this.dispose();
        console.log("Reconnected to the game server, waiting for the game to resume"), (0, SF.r)(), HF.offlineInputReplay.onConnectionReplaced(), this.msgHandler.VqF(FF), this.listener.onReconnected(FF), this.attachRoom(FF)
      }
    }
    var fj = pF(2590),
      aj = pF(2599),
      Vj = pF(1518),
      Ej = pF(1446),
      dj = pF(5903),
      nj = pF(4678),
      Bj = pF(1451),
      Aj = pF(40016),
      Uj = pF(41454),
      ej = pF(10479),
      Gj = pF(41458),
      Sj = pF(1335),
      wj = pF(7786),
      cj = pF(38610),
      uj = pF(1987),
      rj = pF(4065),
      kj = pF(1527),
      Pj = pF(1712);

    function Nj(FF) {
      var jF, pF;
      if ("object" !== typeof FF || null === FF) return {
        errType: typeof FF
      };
      const HF = FF;
      return {
        errType: null !== (jF = null === (pF = FF.constructor) || void 0 === pF ? void 0 : pF.name) && void 0 !== jF ? jF : "",
        errName: "string" === typeof HF.name ? HF.name : "",
        eventType: "string" === typeof HF.type ? HF.type : "",
        errStack: "string" === typeof HF.stack ? HF.stack.split("\n").slice(1).join(" | ") : ""
      }
    }

    function Fp(FF) {
      if ("undefined" !== typeof ProgressEvent && FF instanceof ProgressEvent) return !0;
      if (!(FF instanceof Error)) return !1;
      const jF = FF.code;
      return "ServerError" === FF.name && void 0 === jF || "AbortError" === FF.name || "seat reservation expired." === FF.message || "early_leave" === FF.message
    }(0, sF.n)((FF => {
      (0, Lj.reportClientError)("wasm_net", FF)
    }));
    let jp = !0;

    function pp() {
      jp = !1
    }
    class Hp {
      constructor(FF) {
        this.gameNameWithVariation = void 0, this.lobbyName = void 0, this.colyClient = void 0, this.userContext = void 0, this.joinedAt = null, this.joinAdHold = !1, this.checkSendPath = () => {}, this.Lg = void 0, this.connectionResume = void 0, this.incomingMsgInitialisor = void 0, this.gameNameWithVariation = FF.gameNameWithVariation, this.lobbyName = FF.lobbyName, this.colyClient = FF.colyClient, this.userContext = FF.userContext
      }
      async connectToServer(FF, jF, pF) {
        JF.c.reset(), FF.kZ = {
          [FF.XE]: {}
        }, FF.OE = void 0, (0, SF.r)(), (0, KF.c)().removeAllEntityNames(), (0, KF.c)().setEntityName(FF.XE, this.userContext.getPlayerName()), (0, Vj.q)({
          lobbyName: this.lobbyName
        }), console.log("Waiting for clientConnection passed promise to resolve"), this.joinAdHold = (0, uj.g)(), console.log("joining server with game", this.gameNameWithVariation, "lobbyName", this.lobbyName);
        const WF = performance.now();
        pF.aborted || (0, Ej.D)("wasm_core_ready", WF);
        const tF = (0, Gj.f)(this.userContext, (() => {
          const {
            roomName: HF,
            joinOptions: oF
          } = (0, DF.e)(this.userContext, this.gameNameWithVariation, this.lobbyName, jF, (FF => nj.d.isUsingCustomGameTexturePack(FF)));
          return oF.joinAdHold = this.joinAdHold, oF.renderBackend = (0, rj.d)(FF.mq), (0, kj.p)((() => (0, rj.d)(FF.mq))), (0, Uj.d)((() => this.colyClient.joinOrCreateUntil(pF, HF, oF)), pF)
        }));
        return yF.l.Hq("loadingScreenState", "loadingPage:joiningLobby"), await tF.then((jF => {
          if (this.joinedAt = performance.now(), (0, Ej.D)("wasm_joined", this.joinedAt), this.Lg = FF, this.joinAdHold) {
            const FF = (0, uj.q)((() => {
              jF.send(oF.f), (0, Ej.v)(), Zj.b.markJoinAdEnded()
            }));
            jF.aJ(FF), (0, HF.onGameResetOnce)(FF)
          }
          const pF = new ZF(jF);
          this.connectionResume = new xj((FF => this.colyClient.reconnect(FF)), (jF => {
            FF.YL(jF)
          }), pF, {
            isLive: () => (0, KF.c)().client.getMsgHandler() === pF,
            onDropped: (FF, jF) => {
              (0, aj.k)(FF) || this.logUnrecognisedConnectionLoss(FF, void 0, {
                site: "drop",
                closeReason: null !== jF && void 0 !== jF ? jF : "",
                sinceJoined: this.sinceJoined()
              })
            },
            onRoomLeft: (FF, jF) => {
              this.onRoomLeft(FF, jF)
            },
            onReconnected: FF => {
              this.incomingMsgInitialisor.VqF(FF), this.checkSendPath = (0, Aj.h)(pF, FF, sF.q)
            },
            onGaveUp: (FF, jF) => {
              this.onResumeGaveUp(FF, jF)
            }
          }), this.connectionResume.attachRoom(jF), (0, HF.onGameResetOnce)((() => {
            this.connectionResume.dispose()
          }));
          const vF = pF.send,
            WF = pF.uZ,
            tF = pF.QoF.send,
            zF = pF.QoF.uZ,
            CF = pF.fqF;
          this.checkSendPath = (0, Aj.h)(pF, jF, sF.q);
          const qF = setInterval((() => {
            vF === pF.send && WF === pF.uZ && tF === pF.QoF.send && zF === pF.QoF.uZ && CF === pF.fqF || pp(), this.checkSendPath()
          }), 1e4);
          return (0, HF.onGameResetOnce)((() => {
            clearInterval(qF)
          })), {
            success: !0,
            successDetails: pF
          }
        })).catch((jF => {
          if (pF.aborted && jF === (0, Sj.g)(pF)) return {
            success: !1,
            failDetails: {
              reason: "Left the game while it loaded",
              requiresRefresh: !1,
              canReconnect: !1
            }
          };
          if (jF instanceof wj.e) return console.warn("Seat request timed out", this.lobbyName, this.gameNameWithVariation), {
            success: !1,
            failDetails: {
              reason: jF.message,
              requiresRefresh: !1,
              canReconnect: !1,
              gameServerUnreachable: "timedOut",
              joinFailure: (0, cj.d)(jF, jF.leg)
            }
          };
          FF.Us(`Failed to connect to bloxd room, check your internet connection. lobbyName: ${this.lobbyName}, gameNameWithVariation: ${this.gameNameWithVariation} code: ${jF.code}\n`, jF);
          const HF = jF.code;
          return HF === vF.e.serverUpdating.code ? (this.goToUpdateWaiting(), {
            success: !1,
            failDetails: {
              reason: vF.e.serverUpdating.text,
              requiresRefresh: !1,
              canReconnect: !0,
              goesToUpdateWaiting: !0
            }
          }) : {
            success: !1,
            failDetails: {
              ...this.onConnectionToServerLost(HF, jF.message, {
                site: "join",
                sinceJoinStart: (0, aj.e)(performance.now() - WF),
                ...Nj(jF)
              }, Fp(jF)),
              rematch: (0, Uj.c)(jF),
              gameRefused: (0, ej.e)(jF),
              joinFailure: (0, cj.d)(jF, this.colyClient.legReached())
            }
          }
        }))
      }
      setupServerListeners(FF, jF, pF) {
        yF.l.Hq("loadingScreenState", "loadingPage:loadingPlayerInfo"), this.incomingMsgInitialisor = new mj(this.gameNameWithVariation, jF.QoF, FF, this.connectionResume), this.incomingMsgInitialisor.setupStateReplicationHandlers();
        const oF = jF.BqF();
        this.incomingMsgInitialisor.setupOnMessageListeners(oF, pF), (0, HF.onConnectionToServerReady)(oF, jF), this.joinAdHold && Zj.b.markAdmissionAwaited(), oF.finishRegistration()
      }
      dispose() {
        this.connectionResume.dispose()
      }
      onResumeGaveUp(FF, jF) {
        (0, Bj.es)(new Error("Reconnect failed"), {
          ...(0, fj.q)(jF),
          game: this.gameNameWithVariation
        }), (0, Lj.reportClientError)("disconnect", "Reconnect failed", jF.reason), (0, KF.c)().client.leaveGameUnwanted({
          reason: {
            translationKey: "general:lostConnection"
          },
          canReconnect: !FF,
          canPlayAgain: FF,
          requiresRefresh: !1,
          automaticallyReconnect: !1
        }), (0, lj.navigatePreserveSearch)("/")
      }
      sinceJoined() {
        return null === this.joinedAt ? "" : (0, aj.e)(performance.now() - this.joinedAt)
      }
      onRoomLeft(FF, jF) {
        var pF;
        if (FF === vF.e.gameOrPluginKick.code) return;
        if (console.log(`Left room with code ${FF}`), FF === vF.e.serverUpdating.code) return (0, Lj.reportClientError)("disconnect", "Left room", "serverUpdating"), (0, KF.c)().client.leaveGame(this.getUpdateWaitingUrl()), void this.goToUpdateWaiting();
        this.Lg.Us(`Kicked from server with code ${FF}`, new Error);
        const HF = Object.keys(vF.e).find((jF => vF.e[jF].code === FF));
        (0, Lj.reportClientError)("disconnect", "Left room", null !== HF && void 0 !== HF ? HF : String(FF)), Pj.e.leftGame(this.gameNameWithVariation, FF);
        const oF = this.onConnectionToServerLost(FF, void 0, {
          site: "leave",
          closeReason: null !== jF && void 0 !== jF ? jF : "",
          sinceJoined: this.sinceJoined()
        });
        (0, KF.c)().client.leaveGameUnwanted({
          reason: `You have disconnected from the server.\n${oF.reason}`,
          canReconnect: oF.canReconnect,
          requiresRefresh: oF.requiresRefresh,
          automaticallyReconnect: null !== (pF = oF.automaticallyReconnect) && void 0 !== pF && pF
        }), (0, lj.navigatePreserveSearch)("/")
      }
      getUpdateWaitingUrl() {
        return (0, dj.B)(this.gameNameWithVariation, this.lobbyName)
      }
      goToUpdateWaiting() {
        (0, lj.navigatePreserveSearch)(this.getUpdateWaitingUrl())
      }
      onConnectionToServerLost(FF, jF, pF) {
        var HF;
        let oF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null !== (HF = jF) && void 0 !== HF && HF.endsWith(vF.l) && (this.userContext.invalidateTrafficCode(), jF = jF.replace(vF.l, "")), FF === vF.e.outdatedVersion.code) return console.error("Outdated client with version ", WF.e, ", refreshing page"), (0, RF.reloadBloxd)(), {
          reason: "Outdated client",
          requiresRefresh: !0,
          canReconnect: !1
        };
        if (FF === vF.e.loadRecaptchaError.code) return console.error("Load recaptcha error, refreshing page"), (0, RF.reloadBloxd)(), {
          reason: "Failed to load recaptcha",
          requiresRefresh: !0,
          canReconnect: !1
        };
        for (const WF in vF.e) {
          const {
            code: pF,
            text: HF,
            canReconnect: oF
          } = vF.e[WF];
          if (pF === FF) {
            console.log("matched known error", FF, "leaving game");
            return {
              reason: "" !== HF ? HF : jF || `Code: ${FF}`,
              requiresRefresh: !1,
              canReconnect: oF,
              automaticallyReconnect: pF === vF.e.customGameUpdated.code || pF === vF.e.duplicateLobbyNameError.code
            }
          }
        }
        return console.log("Didn't match known error, leaving game"), (0, aj.g)(FF) || oF ? console.warn("Connection lost", FF, jF) : this.logUnrecognisedConnectionLoss(FF, jF, pF), {
          reason: `Either your internet isn't working or this is a bug.\nCode: ${FF}`,
          requiresRefresh: !1,
          canReconnect: !1,
          gameServerUnreachable: oF ? "failed" : void 0
        }
      }
      logUnrecognisedConnectionLoss(FF, jF, pF) {
        (0, Bj.es)(new Error("Unrecognised connection loss"), {
          code: String(FF),
          cause: null !== jF && void 0 !== jF ? jF : "",
          ...pF,
          game: this.gameNameWithVariation,
          ...(0, aj.l)()
        })
      }
    }
  },
  41375: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => wp,
      e: () => FH
    });
    var HF, oF, vF, WF, tF, KF, zF, CF, qF, gF, iF, lF, sF, ZF, yF, JF, RF, DF, hF, bF, OF, YF, XF, QF, mF, IF, MF, TF, LF, xF, fF, aF, VF, EF, dF, nF, BF, AF, UF, eF, GF, SF, wF, cF, uF, rF, kF, PF, NF, Fj, jj, pj, Hj, oj, vj, Wj, tj, Kj, zj, Cj, qj, gj, ij, lj, sj, Zj, yj, Jj, Rj, Dj, hj, bj, Oj, Yj, Xj, Qj, mj, Ij, Mj, Tj, Lj, xj, fj, aj, Vj, Ej, dj, nj, Bj, Aj, Uj, ej, Gj, Sj, wj, cj, uj, rj, kj, Pj = pF(23),
      Nj = pF(39461),
      Fp = pF(41385),
      jp = pF(41391),
      pp = pF(10702),
      Hp = pF(646),
      op = pF(640),
      vp = pF(38790);
    let Wp = (HF = (0, pp.type)("number"), oF = (0, pp.type)("number"), vF = (0, pp.type)("number"), WF = (0, pp.type)("number"), tF = (0, pp.type)("number"), KF = (0, pp.type)("number"), zF = (0, pp.type)("string"), CF = class extends pp.Schema {
        constructor() {
          super(...arguments), (0, Fp.b)(this, "id", qF, this), (0, Fp.b)(this, "amount", gF, this), (0, Fp.b)(this, "x", iF, this), (0, Fp.b)(this, "y", lF, this), (0, Fp.b)(this, "z", sF, this), (0, Fp.b)(this, "size", ZF, this), (0, Fp.b)(this, "attributes", yF, this)
        }
      }, qF = (0, jp.b)(CF.prototype, "id", [HF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), gF = (0, jp.b)(CF.prototype, "amount", [oF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), iF = (0, jp.b)(CF.prototype, "x", [vF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), lF = (0, jp.b)(CF.prototype, "y", [WF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), sF = (0, jp.b)(CF.prototype, "z", [tF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), ZF = (0, jp.b)(CF.prototype, "size", [KF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), yF = (0, jp.b)(CF.prototype, "attributes", [zF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "{}"
        }
      }), CF),
      tp = (JF = (0, pp.type)("string"), RF = (0, pp.type)("string"), DF = class extends pp.Schema {
        constructor() {
          super(...arguments), (0, Fp.b)(this, "itemName", hF, this), (0, Fp.b)(this, "enchantmentTier", bF, this)
        }
      }, hF = (0, jp.b)(DF.prototype, "itemName", [JF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), bF = (0, jp.b)(DF.prototype, "enchantmentTier", [RF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), DF),
      Kp = (OF = (0, pp.type)("string"), YF = (0, pp.type)("string"), XF = (0, pp.type)("number"), QF = (0, pp.type)("number"), mF = (0, pp.type)("number"), IF = (0, pp.type)("float32"), MF = (0, pp.type)("float32"), TF = (0, pp.type)("float32"), LF = (0, pp.type)("string"), xF = (0, pp.type)(["number"]), fF = (0, pp.type)("boolean"), aF = class extends pp.Schema {
        constructor() {
          super(...arguments), (0, Fp.b)(this, "type", VF, this), (0, Fp.b)(this, "name", EF, this), (0, Fp.b)(this, "x", dF, this), (0, Fp.b)(this, "y", nF, this), (0, Fp.b)(this, "z", BF, this), (0, Fp.b)(this, "xRotation", AF, this), (0, Fp.b)(this, "yRotation", UF, this), (0, Fp.b)(this, "zRotation", eF, this), (0, Fp.b)(this, "followingEId", GF, this), (0, Fp.b)(this, "followingOffset", SF, this), (0, Fp.b)(this, "shouldMatchFollowingEntityRotation", wF, this)
        }
      }, VF = (0, jp.b)(aF.prototype, "type", [OF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), EF = (0, jp.b)(aF.prototype, "name", [YF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), dF = (0, jp.b)(aF.prototype, "x", [XF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), nF = (0, jp.b)(aF.prototype, "y", [QF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), BF = (0, jp.b)(aF.prototype, "z", [mF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), AF = (0, jp.b)(aF.prototype, "xRotation", [IF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), UF = (0, jp.b)(aF.prototype, "yRotation", [MF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), eF = (0, jp.b)(aF.prototype, "zRotation", [TF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), GF = (0, jp.b)(aF.prototype, "followingEId", [LF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), SF = (0, jp.b)(aF.prototype, "followingOffset", [xF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new pp.ArraySchema(0, 0, 0)
        }
      }), wF = (0, jp.b)(aF.prototype, "shouldMatchFollowingEntityRotation", [fF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !0
        }
      }), aF),
      zp = (cF = (0, pp.type)("float32"), uF = (0, pp.type)("float32"), rF = (0, pp.type)("boolean"), kF = (0, pp.type)("boolean"), PF = (0, pp.type)("float32"), NF = (0, pp.type)("boolean"), Fj = (0, pp.type)("string"), jj = (0, pp.type)("string"), pj = (0, pp.type)("string"), Hj = (0, pp.type)("string"), oj = (0, pp.type)(["number"]), vj = (0, pp.type)("number"), Wj = (0, pp.type)({
        map: tp
      }), tj = class extends Kp {
        constructor() {
          super(...arguments), (0, Fp.b)(this, "scale", Kj, this), (0, Fp.b)(this, "speed", zj, this), (0, Fp.b)(this, "jumping", Cj, this), (0, Fp.b)(this, "crouching", qj, this), (0, Fp.b)(this, "cameraPitch", gj, this), (0, Fp.b)(this, "armSwinging", ij, this), (0, Fp.b)(this, "heldItemName", lj, this), (0, Fp.b)(this, "heldItemEnchantmentTier", sj, this), (0, Fp.b)(this, "pose", Zj, this), (0, Fp.b)(this, "ridingVehicleEId", yj, this), (0, Fp.b)(this, "meshOffset", Jj, this), (0, Fp.b)(this, "baseRenderHeading", Rj, this), (0, Fp.b)(this, "armour", Dj, this)
        }
      }, Kj = (0, jp.b)(tj.prototype, "scale", [cF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), zj = (0, jp.b)(tj.prototype, "speed", [uF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Cj = (0, jp.b)(tj.prototype, "jumping", [rF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), qj = (0, jp.b)(tj.prototype, "crouching", [kF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), gj = (0, jp.b)(tj.prototype, "cameraPitch", [PF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), ij = (0, jp.b)(tj.prototype, "armSwinging", [NF], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), lj = (0, jp.b)(tj.prototype, "heldItemName", [Fj], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), sj = (0, jp.b)(tj.prototype, "heldItemEnchantmentTier", [jj], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), Zj = (0, jp.b)(tj.prototype, "pose", [pj], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "standing"
        }
      }), yj = (0, jp.b)(tj.prototype, "ridingVehicleEId", [Hj], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), Jj = (0, jp.b)(tj.prototype, "meshOffset", [oj], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new pp.ArraySchema(0, 0, 0)
        }
      }), Rj = (0, jp.b)(tj.prototype, "baseRenderHeading", [vj], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Dj = (0, jp.b)(tj.prototype, "armour", [Wj], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new pp.MapSchema
        }
      }), tj),
      Cp = (hj = (0, pp.type)("string"), bj = (0, pp.type)("string"), Oj = (0, pp.type)("string"), Yj = (0, pp.type)("uint8"), Xj = class extends zp {
        constructor() {
          super(...arguments), (0, Fp.b)(this, "variation", Qj, this), (0, Fp.b)(this, "ownerDbId", mj, this), (0, Fp.b)(this, "metaInfo", Ij, this), (0, Fp.b)(this, "aiState", Mj, this)
        }
      }, Qj = (0, jp.b)(Xj.prototype, "variation", [hj], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "default"
        }
      }), mj = (0, jp.b)(Xj.prototype, "ownerDbId", [bj], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), Ij = (0, jp.b)(Xj.prototype, "metaInfo", [Oj], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), Mj = (0, jp.b)(Xj.prototype, "aiState", [Yj], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Xj);
    Tj = (0, pp.type)("string"), Lj = (0, pp.type)("string"), xj = (0, pp.type)("string"), fj = (0, pp.type)("string"), aj = class extends Kp {
      constructor() {
        super(...arguments), (0, Fp.b)(this, "meshKind", Vj, this), (0, Fp.b)(this, "meshOpts", Ej, this), (0, Fp.b)(this, "pose", dj, this), (0, Fp.b)(this, "leaderboardTop", nj, this)
      }
    }, Vj = (0, jp.b)(aj.prototype, "meshKind", [Tj], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), Ej = (0, jp.b)(aj.prototype, "meshOpts", [Lj], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), dj = (0, jp.b)(aj.prototype, "pose", [xj], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), nj = (0, jp.b)(aj.prototype, "leaderboardTop", [fj], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    });

    function qp(FF) {
      return Object.keys(pp.Metadata.getFields(FF))
    }
    const gp = qp(Cp);
    for (const jH of Hp.p)
      if (!gp.includes(jH)) throw new Error(`Mob Schema is missing a networked property: "${jH}"`);
    const ip = qp((Bj = (0, pp.type)("string"), Aj = (0, pp.type)("float32"), Uj = (0, pp.type)("float32"), ej = (0, pp.type)("float32"), Gj = (0, pp.type)("float32"), Sj = class extends Kp {
      constructor() {
        super(...arguments), (0, Fp.b)(this, "soundName", wj, this), (0, Fp.b)(this, "volume", cj, this), (0, Fp.b)(this, "refDistance", uj, this), (0, Fp.b)(this, "maxHearDist", rj, this), (0, Fp.b)(this, "rate", kj, this)
      }
    }, wj = (0, jp.b)(Sj.prototype, "soundName", [Bj], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return ""
      }
    }), cj = (0, jp.b)(Sj.prototype, "volume", [Aj], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), uj = (0, jp.b)(Sj.prototype, "refDistance", [Uj], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return vp.i
      }
    }), rj = (0, jp.b)(Sj.prototype, "maxHearDist", [ej], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return vp.c
      }
    }), kj = (0, jp.b)(Sj.prototype, "rate", [Gj], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), Sj));
    for (const jH of op.f)
      if (!ip.includes(jH)) throw new Error(`AudioEntity Schema is missing a replicated property: "${jH}"`);
    var lp = pF(40752),
      sp = pF(1371),
      Zp = pF(654),
      yp = pF(40519),
      Jp = pF(3120),
      Rp = pF(362),
      Dp = pF(39503),
      hp = pF(40419),
      bp = pF(3232),
      Op = pF(39482),
      Yp = pF(40778),
      Xp = pF(39898),
      Qp = pF(375),
      mp = pF.n(Qp),
      Ip = pF(40264),
      Mp = pF(39400),
      Tp = pF(40391),
      Lp = pF(40435);
    class xp {
      constructor(FF, jF) {
        this.bloxd = FF, this.eId = jF, this.Lg = void 0, this.colyseusEntity = void 0, this.canSeeSub = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.overlayColourSub = void 0, this.opacitySub = void 0, this.zIndexSub = void 0, this.multilineTextBoxSub = void 0, this.previousHidingMeshManagerState = void 0, this.meshKind = void 0, this.meshOpts = void 0, this.leaderboardTop = void 0, this.meshRebuildQueued = !1, this.xl = !1, this.Lg = FF.Lg
      }
      initClient(FF) {
        var jF, pF, HF;
        this.colyseusEntity = FF, this.meshKind = FF.meshKind, this.meshOpts = FF.meshOpts, this.leaderboardTop = FF.leaderboardTop, this.Lg.HO.add([FF.x, FF.y, FF.z], 1, 1, null, null, !1, !1, this.eId), this.Lg.HO.uB(this.eId, "smoothToServerPos");
        const oF = "Person" === this.meshKind;
        this.Lg.HO.uB(this.eId, "meshRotation", {
          isServerControlled: !0,
          ...oF ? {
            defaultRotationsPerSecond: .5
          } : {},
          childrenNodeParams: oF ? [{
            nodeName: "HeadMesh",
            softTolerance: Yp.m,
            hardTolerance: null
          }] : []
        }), this.updateHidingMeshMgr(), this.canSeeSub = Pj.l.subscribe(`otherEntitySettings|${this.eId}|canSee`, (FF => {
          this.updateHidingMeshMgr()
        }));
        const vF = () => {
          const FF = this.Lg.HO.JHF(this.eId);
          if (!FF) return;
          const jF = (0, Xp.l)(this.eId);
          if ("number" === typeof FF.jB) {
            var pF, HF, oF, vF;
            const WF = null === (pF = (0, bp.i)("head", null === (oF = this.getSpec()) || void 0 === oF || null === (vF = oF.opts.textures) || void 0 === vF ? void 0 : vF.head)) || void 0 === pF || null === (HF = pF.personModel) || void 0 === HF ? void 0 : HF.fullBody;
            return this.Lg.mq.fn.setPickable(FF.jB, jF && !WF), void(0, Mp.updatePersonAttachmentPickability)(this.Lg, this.eId, jF)
          }
          const WF = FF.mesh;
          if (WF)
            for (const tF of [WF, ...WF.getChildMeshes(!1)]) "gZ" in tF && !tF.name.startsWith("Cape|") && (tF.gZ = jF)
        };
        this.canAttackSub = Pj.l.subscribe(`otherEntitySettings|${this.eId}|canAttack`, vF), this.interactableSub = Pj.l.subscribe(`otherEntitySettings|${this.eId}|interactable`, vF), this.overlayColourSub = Pj.l.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|overlayColour`, (FF => {
          this.updateOverlayColour(FF)
        })), this.opacitySub = Pj.l.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|opacity`, (FF => {
          this.updateOpacity(FF)
        })), this.zIndexSub = Pj.l.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|zIndex`, (FF => {
          this.updateZIndex(FF)
        }));
        const WF = this.Lg.kZ[this.Lg.XE][this.eId];
        this.updateOverlayColour(null !== (jF = null === WF || void 0 === WF ? void 0 : WF.overlayColour) && void 0 !== jF ? jF : null), this.updateOpacity(null !== (pF = null === WF || void 0 === WF ? void 0 : WF.opacity) && void 0 !== pF ? pF : 1), this.updateZIndex(null !== (HF = null === WF || void 0 === WF ? void 0 : WF.zIndex) && void 0 !== HF ? HF : 0), this.multilineTextBoxSub = (0, Op.q)(this.Lg, this.eId)
      }
      onChangeClient(FF, jF) {
        if ("xRotation" === FF || "yRotation" === FF || "zRotation" === FF)(0, Op.t)(this.Lg, this.eId, FF, jF);
        else if ("pose" === FF) {
          const FF = this.Lg.HO.YHF(this.eId);
          FF && (FF.pose = jF || "standing")
        } else "meshKind" === FF || "meshOpts" === FF ? (this[FF] = jF, this.queueMeshRebuild()) : "name" === FF && "" !== jF ? this.updateHidingMeshMgr() : "leaderboardTop" === FF && (this.leaderboardTop = jF, Pj.l.Hq(`leaderboardTop|${this.eId}`, jF))
      }
      disposeClient() {
        this.xl = !0, this.Lg.HO.deleteEntity(this.eId), Pj.l.unsubscribe(this.canSeeSub), Pj.l.unsubscribe(this.canAttackSub), Pj.l.unsubscribe(this.interactableSub), Pj.l.unsubscribe(this.overlayColourSub), Pj.l.unsubscribe(this.opacitySub), Pj.l.unsubscribe(this.zIndexSub), Pj.l.unsubscribe(this.multilineTextBoxSub)
      }
      getCurrentHidingMeshMgrState() {
        var FF, jF;
        return {
          canSee: null !== (FF = null === (jF = this.Lg.kZ[this.Lg.XE][this.eId]) || void 0 === jF ? void 0 : jF.canSee) && void 0 !== FF && FF,
          name: this.colyseusEntity.name,
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        }
      }
      updateHidingMeshMgr() {
        var FF, jF, pF;
        const {
          Lg: HF
        } = this, {
          HO: oF
        } = HF, vF = this.getCurrentHidingMeshMgrState();
        if ((0, Rp.ke)(this.previousHidingMeshManagerState, vF)) return;
        if (this.previousHidingMeshManagerState = vF, oF.HA(this.eId, "hidingMeshManager"), null === (FF = HF.kZ[HF.XE][this.eId]) || void 0 === FF || !FF.canSee) return;
        const WF = this.getSpec();
        if (!WF) return;
        const {
          type: tF,
          opts: KF
        } = WF;
        "Person" === tF && (KF.textures = (0, bp.l)(KF.textures)), KF.eId = this.eId, oF.uB(this.eId, "hidingMeshManager", {
          addMeshComponent: () => {
            var FF, jF, pF;
            "Leaderboard" === tF && (KF.leaderboardTop = this.leaderboardTop);
            const vF = this.bloxd.client.meshCreator.getEntityMesh(tF, KF, (FF => {
              var jF, pF;
              if ("number" === typeof FF) {
                var oF, vF, WF;
                const jF = HF.mq.fn;
                jF.setEntityId(FF, this.eId);
                const pF = "Person" === tF && (null === (oF = (0, bp.i)("head", null === (WF = KF.textures) || void 0 === WF ? void 0 : WF.head)) || void 0 === oF || null === (vF = oF.personModel) || void 0 === vF ? void 0 : vF.fullBody);
                return void jF.setPickable(FF, (0, Xp.l)(this.eId) && !pF)
              }
              const zF = FF;
              for (const tF of [zF, ...zF.getChildMeshes(!1)]) void 0 === tF.gZ || tF.name.startsWith("Cape|") || (tF.gZ = (0, Xp.l)(this.eId), tF.metadata ??= new HF.mq.iZ, tF.metadata.eId = this.eId);
              this.updateOpacity(null !== (jF = null === (pF = HF.kZ[HF.XE][this.eId]) || void 0 === pF ? void 0 : pF.opacity) && void 0 !== jF ? jF : 1)
            }));
            if (!vF) return;
            const {
              jB: WF,
              mesh: zF,
              meshOffset: CF,
              nameYOffset: qF,
              modelLoaded: gF
            } = vF;
            null === gF || void 0 === gF || gF.then((() => {
              var FF;
              (null === (FF = oF.JHF(this.eId)) || void 0 === FF ? void 0 : FF.mesh) === zF && (this.previousHidingMeshManagerState = null, this.updateHidingMeshMgr())
            }));
            const iF = null === WF ? null : HF.mq.fn.woF(WF, 0);
            if (oF.uB(this.eId, oF.names.mesh, {
                jB: WF,
                xoF: iF,
                mesh: zF,
                KzF: !1,
                zzF: "Leaderboard" !== tF,
                offset: CF.slice(),
                tzF: "ParticleEmitter" === tF && KF.followTargetMeshOffset ? FF => {
                  var jF;
                  mp().copy(FF, CF);
                  const pF = null === (jF = oF.toF(this.eId)) || void 0 === jF ? void 0 : jF.Ql,
                    HF = void 0 === pF ? null : oF.YHF(pF);
                  if (HF) {
                    var vF, WF;
                    const jF = this.bloxd.getEntityHeading(null !== (vF = HF.ridingVehicleEId) && void 0 !== vF ? vF : pF, !0),
                      oF = Math.sin(jF),
                      tF = Math.cos(jF);
                    FF[0] += HF.meshOffset[0] * tF + HF.meshOffset[2] * oF, FF[1] += HF.meshOffset[1], FF[2] += HF.meshOffset[2] * tF - HF.meshOffset[0] * oF;
                    const KF = null !== (WF = HF.ridingVehicleEId) && void 0 !== WF ? WF : null;
                    null !== KF && (0, Lp.d)(this.Lg, KF, FF)
                  }
                } : null
              }), "Person" === tF) {
              var lF, sF, ZF, yF;
              oF.uB(this.eId, oF.names.meshAttachments, {
                personFullBody: null !== (lF = null === (sF = (0, bp.i)("head", null === (yF = KF.textures) || void 0 === yF ? void 0 : yF.head)) || void 0 === sF || null === (ZF = sF.personModel) || void 0 === ZF ? void 0 : ZF.fullBody) && void 0 !== lF && lF
              });
              for (const FF of sp.r) {
                var JF, RF, DF;
                const jF = null === (JF = KF.textures) || void 0 === JF ? void 0 : JF[FF];
                jF && null !== (RF = (0, bp.i)(FF, jF)) && void 0 !== RF && null !== (DF = RF.attachments) && void 0 !== DF && DF.length && hp.e.Player.meshApi.updatePlayerCosmetic(this.eId, WF, FF, jF)
              }
              oF.uB(this.eId, oF.names.moveState), oF.uB(this.eId, "updateWalkingState", {
                jB: WF,
                xoF: iF,
                walkingLegSwingDuration: Yp.u
              }), oF.uB(this.eId, "humanoidMesh", {
                jB: WF,
                xoF: iF,
                heldItemPositionParams: {},
                maxWalkingAngleOverride: null
              }), oF.uB(this.eId, "animator", {
                jB: WF,
                xoF: iF,
                modelLifeformType: "Player"
              }), Tp.d.hasAnimation("Person") && oF.uB(this.eId, "rigAnimation", {
                target: "Person",
                jB: WF
              }), oF.YHF(this.eId).pose = this.colyseusEntity.pose || "standing"
            } else if ("BloxdBlock" === tF && null !== WF) {
              oF.uB(this.eId, "animator", {
                jB: WF,
                xoF: iF,
                modelLifeformType: null
              });
              const FF = (0, yp.l)(KF.blockName);
              null !== FF && oF.uB(this.eId, "rigAnimation", {
                target: FF,
                jB: WF
              })
            }
            oF.TzF(this.eId, "entityName", {
              name: this.colyseusEntity.name,
              nameYOffset: qF
            }), this.bloxd.setEntityName(this.eId, this.colyseusEntity.name), !0 === KF.autoRotate && (oF.HA(this.eId, "meshRotation"), oF.uB(this.eId, "autoRotate"));
            const {
              lineToEId: hF
            } = KF;
            (0, Zp.P)(hF) || oF.uB(this.eId, "lineToEntity", {
              lineToEId: hF
            });
            const bF = HF.kZ[HF.XE][this.eId];
            this.updateOverlayColour(null !== (FF = null === bF || void 0 === bF ? void 0 : bF.overlayColour) && void 0 !== FF ? FF : null), this.updateOpacity(null !== (jF = null === bF || void 0 === bF ? void 0 : bF.opacity) && void 0 !== jF ? jF : 1), this.updateZIndex(null !== (pF = null === bF || void 0 === bF ? void 0 : bF.zIndex) && void 0 !== pF ? pF : 0)
          },
          removeMeshComponent: () => {
            "Person" !== tF && "BloxdBlock" !== tF || oF.HA(this.eId, "rigAnimation"), oF.HA(this.eId, oF.names.mesh), oF.ApF(this.eId, oF.names.meshAttachments) && oF.HA(this.eId, oF.names.meshAttachments), oF.HA(this.eId, "entityName"), oF.HA(this.eId, "autoRotate"), oF.HA(this.eId, "lineToEntity"), "Person" === tF ? (oF.HA(this.eId, oF.names.moveState), oF.HA(this.eId, "updateWalkingState"), oF.HA(this.eId, "humanoidMesh"), oF.HA(this.eId, "animator")) : "BloxdBlock" === tF && oF.HA(this.eId, "animator")
          },
          hideDist: null !== (jF = KF.hideDist) && void 0 !== jF ? jF : 80,
          movingHideDist: null !== (pF = KF.hideDist) && void 0 !== pF ? pF : 120,
          displayOutsideLoadedChunk: KF.hideDist > 100,
          immediatelyUpdate: !0,
          sW: "BloxdBlock" === tF ? KF.blockName : tF
        })
      }
      queueMeshRebuild() {
        this.meshRebuildQueued || (this.meshRebuildQueued = !0, queueMicrotask((() => {
          this.meshRebuildQueued = !1, this.xl || this.updateHidingMeshMgr()
        })))
      }
      getSpec() {
        return (0, Jp.i)({
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        })
      }
      updateOverlayColour(FF) {
        var jF, pF;
        if ("Person" !== this.meshKind) return;
        let HF = new Dp.b(0, 0, 0, 0);
        if (null !== FF) {
          const jF = (0, Rp.W)(FF);
          HF = new Dp.b(jF[0] / 255, jF[1] / 255, jF[2] / 255, .5)
        }
        const oF = null !== (jF = null === (pF = this.Lg.HO.JHF(this.eId)) || void 0 === pF ? void 0 : pF.jB) && void 0 !== jF ? jF : null;
        null !== oF && hp.e.Player.meshApi.updateMeshOverlayColour(oF, HF)
      }
      updateZIndex(FF) {
        var jF;
        if ("Person" !== this.meshKind) return;
        const pF = null === (jF = this.Lg.HO.JHF(this.eId)) || void 0 === jF ? void 0 : jF.jB;
        "number" === typeof pF && this.Lg.mq.fn.setRenderingGroupId(pF, FF)
      }
      updateOpacity(FF) {
        const jF = this.Lg.HO.JHF(this.eId);
        jF && ("number" !== typeof jF.jB ? jF.mesh && "ParticleEmitter" !== this.meshKind && (0, Ip.e)(jF.mesh, FF) : hp.e.Player.meshApi.updateMeshOpacity(jF.jB, FF))
      }
    }
    var fp = pF(41377);
    class ap {
      constructor(FF, jF) {
        this.eId = jF, this.Lg = void 0, this.schema = void 0, this.Lg = FF.Lg
      }
      initClient(FF) {
        this.schema = FF, this.Lg.HO.add([FF.x, FF.y, FF.z], .1, .1, null, null, !1, !1, this.eId), this.Lg.HO.uB(this.eId, "smoothToServerPos"), fp.d.add(this.eId, this.copyOpts())
      }
      onChangeClient(FF) {
        op.f.includes(FF) && fp.d.update(this.eId, this.copyOpts())
      }
      disposeClient() {
        fp.d.remove(this.eId), this.Lg.HO.deleteEntity(this.eId)
      }
      copyOpts() {
        const {
          soundName: FF,
          volume: jF,
          refDistance: pF,
          maxHearDist: HF,
          rate: oF
        } = this.schema;
        return {
          soundName: FF,
          volume: jF,
          refDistance: pF,
          maxHearDist: HF,
          rate: oF
        }
      }
    }
    var Vp = pF(2500),
      Ep = pF(38745),
      dp = pF(7759),
      np = pF(40104),
      Bp = pF(2511),
      Ap = pF(40466),
      Up = pF(10658),
      ep = pF(40790),
      Gp = pF(40063),
      Sp = pF(2038);
    class wp {
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
          HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now();
        this.QoF = FF, this.Lg = jF, this.setupBudgetMs = pF, this.now = HF, this.createStateCallbacks = void 0, this.roomStateCallbacks = void 0, this.allItems = {}, this.detachers = new Map, this.deferredSetups = new Map, this.queuedSetups = new Map, this.promotedSetups = new Set, this.setupBudgetLeftMs = void 0, this.lastRefillMs = void 0, this.roomState = void 0, this.xl = !1, this.onFrame = () => {
          this.setUpQueuedEntities(!0)
        }, this.mJ = () => {
          this.setUpQueuedEntities(this.now() - this.lastRefillMs > 100)
        }, this.setUpPromoted = () => {
          for (const FF of this.promotedSetups) {
            this.promotedSetups.delete(FF);
            const jF = this.queuedSetups.get(FF);
            jF && (this.queuedSetups.delete(FF), this.timedSetup(jF, FF))
          }
        }, this.createStateCallbacks = (0, Up.getStateCallbacks)(FF), this.roomStateCallbacks = this.createStateCallbacks(FF.state), this.roomState = FF.state, this.setupBudgetLeftMs = pF, this.lastRefillMs = HF()
      }
      setup() {
        this.setupEntityHandlers(), this.setupItemHandlers(), this.QoF.onStateChange(this.setUpPromoted), this.Lg.on("beforeInputs", this.onFrame), this.Lg.on("Mq", this.mJ)
      }
      setUpQueuedEntities(FF) {
        var jF;
        if ((null === (jF = (0, Bp.c)().client.getMsgHandler()) || void 0 === jF ? void 0 : jF.QoF) !== this.QoF) return this.Lg.off("beforeInputs", this.onFrame), this.Lg.off("Mq", this.mJ), this.queuedSetups.clear(), void this.promotedSetups.clear();
        if (FF && (this.setupBudgetLeftMs = this.setupBudgetMs, this.lastRefillMs = this.now()), this.setUpPromoted(), 0 !== this.queuedSetups.size)
          for (mp().copy(cp, this.Lg.HO.LJ(this.Lg.XE)); this.setupBudgetLeftMs > 0;) {
            const FF = this.nearestQueued(cp);
            if (null === FF) return;
            this.setUpIfQueued(FF), this.setUpPromoted()
          }
      }
      nearestQueued(FF) {
        let jF = null,
          pF = 1 / 0;
        return this.queuedSetups.forEach(((HF, oF) => {
          const vF = function(FF, jF) {
            return (jF.x - FF[0]) ** 2 + (jF.y - FF[1]) ** 2 + (jF.z - FF[2]) ** 2
          }(FF, HF);
          (null === jF || vF < pF) && (jF = oF, pF = vF)
        })), jF
      }
      setUpOrQueue(FF, jF) {
        0 === this.queuedSetups.size && this.setupBudgetLeftMs > 0 || this.mustSetUpNow(FF, jF) ? this.timedSetup(FF, jF) : this.queuedSetups.set(jF, FF)
      }
      mustSetUpNow(FF, jF) {
        const pF = this.Lg.OE;
        if (jF === pF) return !0;
        const HF = this.roomState.entities.get(pF);
        return !(!HF || HF.ridingVehicleEId !== jF && HF.followingEId !== jF) || (rp(FF.type) === lp.d || (0, Bp.c)().getFollowingEntities(jF).length > 0)
      }
      setUpIfQueued(FF) {
        const jF = this.queuedSetups.get(FF);
        jF && (this.queuedSetups.delete(FF), this.timedSetup(jF, FF))
      }
      promoteIfQueued(FF) {
        null !== FF && this.queuedSetups.has(FF) && this.promotedSetups.add(FF)
      }
      timedSetup(FF, jF) {
        const pF = this.now();
        this.setupEntity(FF, jF), this.setupBudgetLeftMs -= this.now() - pF
      }
      setupEntityHandlers() {
        this.roomStateCallbacks.entities.rD(((FF, jF) => {
          this.Lg.OE ? this.setUpOrQueue(FF, jF) : this.deferEntitySetupUntilInitInfo(FF, jF)
        })), this.roomStateCallbacks.entities.tV(((FF, jF) => {
          const pF = this.deferredSetups.get(jF);
          pF && (Pj.l.unsubscribe(pF), this.deferredSetups.delete(jF)), this.queuedSetups.delete(jF), this.detach(jF), (0, Bp.c)().client.disposeEntity(jF)
        }))
      }
      deferEntitySetupUntilInitInfo(FF, jF) {
        const pF = Pj.l.Sy("initInfoReceived", (() => {
          this.deferredSetups.delete(jF), this.setUpOrQueue(FF, jF)
        }));
        this.deferredSetups.set(jF, pF), (0, Vp.onGameResetOnce)((() => {
          this.deferredSetups.get(jF) === pF && (Pj.l.unsubscribe(pF), this.deferredSetups.delete(jF)), (0, Bp.c)().updatePositionAndPhysics(this.Lg.XE, {
            type: dp.o.DEFAULT,
            tier: null
          }, !0), (0, Bp.c)().takeHeldPlayerBodySize(this.Lg.XE);
          const FF = this.Lg.HO.oHF(this.Lg.XE);
          FF && (FF.movementType = dp.l.NORMAL)
        }))
      }
      setupEntity(FF, jF) {
        const pF = jF === this.Lg.OE;
        if (pF)(0, Bp.c)().client.b_(this.Lg.XE, null, null);
        else {
          const {
            type: pF
          } = FF, HF = rp(pF);
          if (void 0 === HF) return void
          function(FF, jF) {
            const pF = String(FF);
            if (kp.has(pF)) return;
            kp.add(pF);
            const HF = pF.length > 80 ? `${pF.slice(0,80)}...` : pF,
              oF = `No client handler for entity type ${JSON.stringify(HF)}, so entity ${jF} is not set up`;
            console.warn(oF), (0, Sp.reportClientError)("uncaught", oF, "unknown_entity_type")
          }(pF, jF);
          (0, Bp.c)().client.b_(jF, FF, new HF((0, Bp.c)(), jF, pF))
        }
        const HF = this.createStateCallbacks(FF);
        if (pF) return this.setupMapSchemaCallbacks(jF, FF, HF, "armour"), this.setupScalarField(jF, FF, HF, "scale"), this.setupScalarField(jF, FF, HF, "ridingVehicleEId"), this.setupScalarField(jF, FF, HF, "followingEId"), this.setupScalarField(jF, FF, HF, "followingOffset"), void this.setupScalarField(jF, FF, HF, "shouldMatchFollowingEntityRotation");
        for (const oF of qp(FF.constructor)) FF[oF] instanceof pp.MapSchema ? this.setupMapSchemaCallbacks(jF, FF, HF, oF) : this.setupScalarField(jF, FF, HF, oF)
      }
      setupMapSchemaCallbacks(FF, jF, pF, HF) {
        const oF = pF[HF],
          vF = new Map;
        oF.rD(((pF, oF) => {
          if (this.onEntityFieldChange(FF, jF, HF, {
              key: oF,
              value: pF
            }), !(pF instanceof pp.Schema)) return;
          const WF = this.createStateCallbacks(pF),
            tF = [];
          for (const vF of qp(pF.constructor)) tF.push(this.listenForFutureChanges(WF, vF, (() => {
            this.onEntityFieldChange(FF, jF, HF, {
              key: oF,
              value: pF
            })
          })));
          vF.set(oF, (() => {
            for (const FF of tF) FF()
          }))
        })), oF.tV(((pF, oF) => {
          var WF;
          null === (WF = vF.get(oF)) || void 0 === WF || WF(), vF.delete(oF), this.onEntityFieldChange(FF, jF, HF, {
            key: oF,
            value: null
          })
        })), this.addDetacher(FF, (() => {
          for (const FF of vF.values()) FF();
          vF.clear()
        }))
      }
      setupScalarField(FF, jF, pF, HF) {
        this.onEntityFieldChange(FF, jF, HF, jF[HF]);
        const oF = this.listenForFutureChanges(pF, HF, (pF => {
          this.onEntityFieldChange(FF, jF, HF, pF)
        }));
        this.addDetacher(FF, oF)
      }
      addDetacher(FF, jF) {
        let pF = this.detachers.get(FF);
        pF || (pF = [], this.detachers.set(FF, pF)), pF.push(jF)
      }
      detach(FF) {
        for (const pF of null !== (jF = this.detachers.get(FF)) && void 0 !== jF ? jF : []) {
          var jF;
          pF()
        }
        this.detachers.delete(FF)
      }
      listenForFutureChanges(FF, jF, pF) {
        return FF.listen(jF, pF, !1)
      }
      onEntityFieldChange(FF, jF, pF, HF) {
        switch (pF) {
          case "ridingVehicleEId": {
            this.promoteIfQueued(HF);
            const jF = this.Lg.HO.YHF((0, Ep.d)(FF));
            jF && (jF.ridingVehicleEId = HF);
            break
          }
          case "armour":
            this.handleArmourChange(FF, HF);
            break;
          case "followingEId":
            this.promoteIfQueued(HF), this.handleFollowingEIdChange(FF, jF, HF);
            break;
          case "xRotation":
          case "yRotation":
          case "zRotation":
            this.handleRotationChange(FF, pF, HF);
            break;
          case "scale":
            this.handleScaleChange(FF, HF);
            break;
          case "baseRenderHeading":
            this.handleBaseRenderHeadingChange(FF, HF);
            break;
          case "followingOffset":
            this.handleFollowingOffsetChange(FF, HF);
            break;
          case "shouldMatchFollowingEntityRotation":
            this.handleShouldMatchFollowingEntityRotationChange(FF, HF);
            break;
          case "x":
          case "y":
          case "z":
            return void this.handlePositionChange(FF, pF, HF)
        }(0, Bp.c)().client.updateEntityField(FF, pF, HF)
      }
      handleArmourChange(FF, jF) {
        var pF, HF;
        const {
          key: oF,
          value: vF
        } = jF;
        (0, hp.y)(FF, oF, null !== (pF = null === vF || void 0 === vF ? void 0 : vF.itemName) && void 0 !== pF ? pF : null, null !== (HF = null === vF || void 0 === vF ? void 0 : vF.enchantmentTier) && void 0 !== HF ? HF : null)
      }
      handleFollowingEIdChange(FF, jF, pF) {
        const HF = (0, Ep.d)(FF),
          oF = HF === this.Lg.XE;
        if (this.Lg.HO.HA(HF, this.Lg.HO.names.uD), pF) this.Lg.HO.HA(HF, "smoothToServerPos"), this.Lg.HO.uB(HF, this.Lg.HO.names.uD, {
          Ql: (0, Ep.d)(pF),
          offset: Array.from(jF.followingOffset),
          KoF: jF.shouldMatchFollowingEntityRotation,
          goF: !0,
          ioF: (FF, HF) => {
            if (mp().copy(FF, jF.followingOffset), jF.ridingVehicleEId === pF) {
              const jF = (0, Ep.d)(pF),
                oF = (0, Bp.c)().getEntityHeading(jF, HF);
              mp().hZ(FF, FF, mp().ZERO, oF)
            }
          }
        });
        else if (!oF) {
          this.Lg.HO.ApF(HF, "smoothToServerPos") || this.Lg.HO.uB(HF, "smoothToServerPos");
          const FF = this.Lg.HO.getState(HF, "smoothToServerPos"),
            jF = this.Lg.HO.Y_(HF).position;
          (0, Gp.setServerPosition)(FF, jF[0], jF[1], jF[2])
        }
      }
      handleRotationChange(FF, jF, pF) {
        const HF = "xRotation" === jF ? 0 : "yRotation" === jF ? 1 : 2;
        for (const oF of (0, Bp.c)().getFollowingEntities(FF)) {
          const FF = this.Lg.HO.getState(oF, "meshRotation"),
            jF = this.Lg.HO.toF(oF);
          FF && jF.KoF && (FF.serverSetRotation[HF] = pF)
        }
      }
      handleScaleChange(FF, jF) {
        const pF = (0, Ep.d)(FF);
        if (Pj.l.Hq(`entityScale|${pF}`, jF), pF === this.Lg.XE) {
          var HF;
          (0, Bp.c)().removeFromEyeHeightCache(pF);
          const FF = this.Lg.HO.oHF(this.Lg.XE),
            jF = null !== (HF = null === FF || void 0 === FF ? void 0 : FF.physicsState) && void 0 !== HF ? HF : {
              type: dp.o.DEFAULT,
              tier: null
            };
          return void(0, Bp.c)().updatePositionAndPhysics(this.Lg.XE, jF, !1)
        }
        const oF = (0, Bp.c)().getLifeformType(pF);
        if (null === oF) return;
        const {
          physicsBodyWidth: vF,
          physicsBodyHeight: WF
        } = (0, ep.g)(jF, oF);
        this.Lg.HO.voF(pF, vF, WF, vF)
      }
      handleBaseRenderHeadingChange(FF, jF) {
        const pF = this.Lg.HO.getState(FF, "meshRotation");
        pF && (pF.baseRenderRotation[1] = jF);
        for (const HF of (0, Bp.c)().getFollowingEntities(FF)) {
          const FF = this.Lg.HO.getState(HF, "meshRotation"),
            pF = this.Lg.HO.toF(HF);
          FF && pF.KoF && (FF.baseRenderRotation[1] = jF)
        }
      }
      handleFollowingOffsetChange(FF, jF) {
        const pF = this.Lg.HO.toF((0, Ep.d)(FF));
        if (pF && pF.offset) {
          const FF = jF ? Array.from(jF) : mp().ZERO;
          pF.offset[0] = FF[0], pF.offset[1] = FF[1], pF.offset[2] = FF[2]
        }
      }
      handleShouldMatchFollowingEntityRotationChange(FF, jF) {
        const pF = this.Lg.HO.toF((0, Ep.d)(FF));
        pF && (pF.KoF = null === jF || void 0 === jF || jF)
      }
      handlePositionChange(FF, jF, pF) {
        if (this.Lg.HO.ApF(FF, "smoothToServerPos")) {
          const HF = this.Lg.HO.getState(FF, "smoothToServerPos");
          (0, Gp.setServerPositionAxis)(HF, Pp[jF], pF)
        }
      }
      setupItemHandlers() {
        this.roomStateCallbacks.items.rD(((FF, jF) => {
          this.allItems[jF] = FF, (0, np.p)(this.Lg, jF, [FF.x, FF.y, FF.z], FF.id, {
            amount: FF.amount,
            attributes: JSON.parse(FF.attributes),
            Go: (0, Nj.b)(this.Lg).cantPickUpItem(jF),
            size: FF.size,
            predictedAt: (0, Bp.c)().client.itemDropPrediction.onServerItemAdded(jF)
          });
          const pF = this.createStateCallbacks(FF);
          for (const HF of qp(Wp)) this.onItemFieldChange(jF, HF, FF[HF]), this.addDetacher(jF, this.listenForFutureChanges(pF, HF, (FF => {
            this.onItemFieldChange(jF, HF, FF)
          })))
        })), this.roomStateCallbacks.items.tV(((FF, jF) => {
          delete this.allItems[jF], this.detach(jF), (0, Bp.c)().client.itemDropPrediction.onServerItemRemoved(jF), this.Lg.HO.ApF(jF, this.Lg.HO.names.itemState) && this.Lg.HO.deleteEntity(jF), (0, Nj.b)(this.Lg).disposeEntity(jF)
        }))
      }
      onItemFieldChange(FF, jF, pF) {
        if (jF in Pp) {
          if (this.Lg.HO.ApF(FF, "itemState")) {
            const HF = this.Lg.HO.getState(FF, "smoothToServerPos");
            (0, Gp.setServerPositionAxis)(HF, Pp[jF], pF), (0, Bp.c)().client.itemDropPrediction.onServerItemMoved(FF)
          }
          return
        }
        if (!this.Lg.HO.ApF(FF, "itemState")) return;
        const HF = this.Lg.HO.getState(FF, "itemState");
        "amount" === jF && pF !== HF.amount && (HF.creationTime = Date.now()), HF[jF] = "attributes" === jF ? JSON.parse(pF) : pF
      }
      dispose() {
        if (!this.xl) {
          this.xl = !0, this.Lg.off("beforeInputs", this.onFrame), this.Lg.off("Mq", this.mJ), this.queuedSetups.clear(), this.promotedSetups.clear();
          for (const FF of this.deferredSetups.values()) Pj.l.unsubscribe(FF);
          this.deferredSetups.clear(), this.Lg.HO.HA(this.Lg.XE, this.Lg.HO.names.uD);
          for (const FF in this.allItems) this.Lg.HO.deleteEntity(FF), delete this.allItems[FF];
          for (const FF of [...this.detachers.keys()]) this.detach(FF);
          (0, Nj.b)(this.Lg).clear();
          for (const FF of (0, Bp.c)().client.iterateEntityIds())(0, Bp.c)().client.disposeEntity(FF)
        }
      }
    }
    const cp = [0, 0, 0];

    function rp(FF) {
      if ("string" !== typeof FF) return;
      const jF = FF.indexOf("|"),
        pF = -1 === jF ? FF : FF.slice(0, jF),
        HF = FH();
      return Object.hasOwn(HF, pF) ? HF[pF] : void 0
    }
    const kp = new Set;
    const Pp = {
      x: 0,
      y: 1,
      z: 2
    };
    let Np = null;

    function FH() {
      return null !== Np || (Np = {
        ...Object.fromEntries(op.h.map((FF => {
          const {
            sW: jF
          } = (0, Ap.d)(FF);
          return [FF, jF]
        }))),
        Pebble: lp.d,
        Snowball: lp.d,
        "Snowball Launcher": lp.d,
        "Reinforced Pebble": lp.d,
        Bullet: lp.d,
        "Reinforced Ball": lp.d,
        Ball: lp.d,
        Mango: lp.d,
        "Moonstone Orb": lp.d,
        ...Object.fromEntries(Hp.t.map((FF => [(0, Rp.fc)(FF), lp.d]))),
        Arrow: lp.d,
        "Arrow of Speed": lp.d,
        "Arrow of Poison": lp.d,
        "Arrow of Slowness": lp.d,
        "Arrow of Weakness": lp.d,
        "Arrow of Knockback": lp.d,
        "Arrow of Strength": lp.d,
        "Arrow of Invisibility": lp.d,
        "Arrow of Jumping": lp.d,
        "Arrow of Defense": lp.d,
        "Arrow of Instant Healing": lp.d,
        "Arrow of Instant Damage": lp.d,
        "Arrow of Regeneration": lp.d,
        "Arrow of Haste": lp.d,
        "Arrow of Shield": lp.d,
        "Arrow of Double Jump": lp.d,
        "Arrow of Heat Resistance": lp.d,
        "Arrow of X-Ray Vision": lp.d,
        "Arrow of Mining Yield": lp.d,
        "Arrow of Brain Rot": lp.d,
        "Arrow of Milk": lp.d,
        Fireball: lp.d,
        "Bouncy Bomb": lp.d,
        RPG: lp.d,
        "Obby RPG": lp.d,
        "Super RPG": lp.d,
        "Grenade Launcher": lp.d,
        Iceball: lp.d,
        Coconut: lp.d,
        "Splash Speed Potion": lp.d,
        "Splash Defense Potion": lp.d,
        "Splash Strength Potion": lp.d,
        "Splash Invisibility Potion": lp.d,
        "Splash Jump Potion": lp.d,
        "Splash Knockback Potion": lp.d,
        "Splash Poison Potion": lp.d,
        "Splash Speed Potion II": lp.d,
        "Splash Defense Potion II": lp.d,
        "Splash Strength Potion II": lp.d,
        "Splash Jump Potion II": lp.d,
        "Splash Knockback Potion II": lp.d,
        "Splash Poison Potion II": lp.d,
        "Splash Slowness Potion": lp.d,
        "Splash Slowness Potion II": lp.d,
        "Splash Weakness Potion": lp.d,
        "Splash Weakness Potion II": lp.d,
        "Splash Milk Potion": lp.d,
        "Splash Instant Damage Potion": lp.d,
        "Splash Instant Damage Potion II": lp.d,
        "Splash Instant Healing Potion": lp.d,
        "Splash Instant Healing Potion II": lp.d,
        "Splash Regeneration Potion": lp.d,
        "Splash Regeneration Potion II": lp.d,
        "Splash Haste Potion": lp.d,
        "Splash Haste Potion II": lp.d,
        "Splash Shield Potion": lp.d,
        "Splash Shield Potion II": lp.d,
        "Splash Double Jump Potion": lp.d,
        "Splash Heat Resistance Potion": lp.d,
        "Splash X-Ray Vision Potion": lp.d,
        "Splash Mining Yield Potion": lp.d,
        "Splash Mining Yield Potion II": lp.d,
        "Splash Brain Rot Potion": lp.d,
        "Yellow Paintball Gun": lp.d,
        "White Paintball Gun": lp.d,
        "Red Paintball Gun": lp.d,
        "Purple Paintball Gun": lp.d,
        "Pink Paintball Gun": lp.d,
        "Orange Paintball Gun": lp.d,
        "Magenta Paintball Gun": lp.d,
        "Lime Paintball Gun": lp.d,
        "Light Gray Paintball Gun": lp.d,
        "Light Blue Paintball Gun": lp.d,
        "Green Paintball Gun": lp.d,
        "Gray Paintball Gun": lp.d,
        "Cyan Paintball Gun": lp.d,
        "Brown Paintball Gun": lp.d,
        "Blue Paintball Gun": lp.d,
        "Black Paintball Gun": lp.d,
        "Yellow Heavy Paintball Gun": lp.d,
        "White Heavy Paintball Gun": lp.d,
        "Red Heavy Paintball Gun": lp.d,
        "Purple Heavy Paintball Gun": lp.d,
        "Pink Heavy Paintball Gun": lp.d,
        "Orange Heavy Paintball Gun": lp.d,
        "Magenta Heavy Paintball Gun": lp.d,
        "Lime Heavy Paintball Gun": lp.d,
        "Light Gray Heavy Paintball Gun": lp.d,
        "Light Blue Heavy Paintball Gun": lp.d,
        "Green Heavy Paintball Gun": lp.d,
        "Gray Heavy Paintball Gun": lp.d,
        "Cyan Heavy Paintball Gun": lp.d,
        "Brown Heavy Paintball Gun": lp.d,
        "Blue Heavy Paintball Gun": lp.d,
        "Black Heavy Paintball Gun": lp.d,
        "Toxin Ball": lp.d,
        "Splash Aura XP Potion": lp.d,
        "Splash Aura XP Potion II": lp.d,
        "Arrow of Aura XP": lp.d,
        Firecracker: lp.d,
        "Rainbow Firecracker": lp.d,
        "White Firecracker": lp.d,
        "Orange Firecracker": lp.d,
        "Magenta Firecracker": lp.d,
        "Light Blue Firecracker": lp.d,
        "Yellow Firecracker": lp.d,
        "Lime Firecracker": lp.d,
        "Pink Firecracker": lp.d,
        "Gray Firecracker": lp.d,
        "Light Gray Firecracker": lp.d,
        "Cyan Firecracker": lp.d,
        "Purple Firecracker": lp.d,
        "Blue Firecracker": lp.d,
        "Brown Firecracker": lp.d,
        "Green Firecracker": lp.d,
        "Red Firecracker": lp.d,
        "Black Firecracker": lp.d,
        "Firecracker Pebble": lp.d,
        "Rainbow Firecracker Pebble": lp.d,
        "White Firecracker Pebble": lp.d,
        "Orange Firecracker Pebble": lp.d,
        "Magenta Firecracker Pebble": lp.d,
        "Light Blue Firecracker Pebble": lp.d,
        "Yellow Firecracker Pebble": lp.d,
        "Lime Firecracker Pebble": lp.d,
        "Pink Firecracker Pebble": lp.d,
        "Gray Firecracker Pebble": lp.d,
        "Light Gray Firecracker Pebble": lp.d,
        "Cyan Firecracker Pebble": lp.d,
        "Purple Firecracker Pebble": lp.d,
        "Blue Firecracker Pebble": lp.d,
        "Brown Firecracker Pebble": lp.d,
        "Green Firecracker Pebble": lp.d,
        "Red Firecracker Pebble": lp.d,
        "Black Firecracker Pebble": lp.d,
        "Blinding Pebble": lp.d,
        Poop: lp.d,
        "Wood Boomerang": lp.d,
        "Stone Boomerang": lp.d,
        "Iron Boomerang": lp.d,
        "Gold Boomerang": lp.d,
        "Diamond Boomerang": lp.d,
        "Amethite Boomerang": lp.d,
        "Magmasteel Boomerang": lp.d,
        "Rubellite Boomerang": lp.d,
        "Serpentite Boomerang": lp.d,
        "Moonstone Boomerang": lp.d,
        "67 Base Projectile": lp.d,
        "67 Boosted Projectile": lp.d,
        "Capitano Grenade": lp.d,
        "Scatter Pellet": lp.d,
        "Lucky Bomb": lp.d,
        "Unlucky Bomb": lp.d,
        "Swap Orb": lp.d,
        Mesh: xp,
        AudioEntity: ap
      }), Np
    }
  },
  41423: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => vF,
      g: () => WF
    });
    var HF = pF(654),
      oF = pF(40024);
    const vF = 4e4;
    class WF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now;
        this.now = FF, this.editedAt = new Map, this.lastChunkX = NaN, this.lastChunkY = NaN, this.lastChunkZ = NaN, this.lastChunkId = ""
      }
      noteEdit(FF, jF, pF) {
        const vF = (0, HF.ab)(FF),
          WF = (0, HF.ab)(jF),
          tF = (0, HF.ab)(pF),
          KF = this.now();
        if (vF !== this.lastChunkX || WF !== this.lastChunkY || tF !== this.lastChunkZ) {
          this.lastChunkX = vF, this.lastChunkY = WF, this.lastChunkZ = tF, this.lastChunkId = (0, oF.e)(vF, WF, tF), this.editedAt.delete(this.lastChunkId), this.editedAt.set(this.lastChunkId, KF);
          for (const [FF, jF] of this.editedAt) {
            if (jF >= KF - 3e5) break;
            this.editedAt.delete(FF)
          }
        } else this.editedAt.set(this.lastChunkId, KF)
      }
      chunksEditedSince(FF) {
        const jF = [];
        for (const [pF, HF] of this.editedAt) HF >= FF && jF.push(pF);
        return jF
      }
    }
  },
  41467: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => lj,
      h: () => Uj,
      k: () => xj,
      m: () => ej
    });
    var HF = pF(2500),
      oF = pF(10307),
      vF = pF(39033),
      WF = pF(39037),
      tF = pF(1644),
      KF = pF(38721),
      zF = pF(41377),
      CF = pF(41370),
      qF = pF(2614),
      gF = pF(40199),
      iF = pF(41476),
      lF = pF(1371),
      sF = pF(344),
      ZF = pF(23),
      yF = pF(2247),
      JF = pF(84),
      RF = pF(29),
      DF = pF(2273),
      hF = pF(2197),
      bF = pF(4339);
    class OF {
      constructor(FF) {
        this.storeForMs = FF, this.clicks = new bF.c
      }
      click() {
        this.clicks.enqueue(Date.now());
        const FF = Date.now() - this.storeForMs;
        for (; this.clicks.size > 0 && this.clicks.peek() < FF;) this.clicks.dequeue()
      }
      getNumClicksInMs(FF) {
        let jF = 0;
        return this.clicks.forEach((pF => {
          pF > Date.now() - FF && jF++
        })), jF
      }
      getMaxClickSeparationInMs(FF) {
        if (0 === this.clicks.size) return this.storeForMs;
        let jF = 0,
          pF = Date.now() - FF;
        this.clicks.forEach((HF => {
          HF < Date.now() - FF || (jF = Math.max(jF, Math.abs(HF - pF)), pF = HF)
        }));
        const HF = Math.abs(Date.now() - pF);
        return Math.max(jF, HF)
      }
    }
    class YF {
      constructor(FF) {
        this.storeForMs = FF, this.clickDownDurations = new bF.c
      }
      registerClickDownDuration(FF) {
        this.clickDownDurations.enqueue({
          dur: FF,
          atTime: Date.now()
        });
        const jF = Date.now() - this.storeForMs;
        for (; this.clickDownDurations.size > 0 && this.clickDownDurations.peek().atTime < jF;) this.clickDownDurations.dequeue()
      }
      clickDownDurationsCheck(FF) {
        if (FF > this.storeForMs) return console.error("overDuration is greater than storeForMs"), "0:0";
        let jF = 0,
          pF = 0;
        return this.clickDownDurations.forEach((HF => {
          HF.atTime > Date.now() - FF && (jF++, pF = Math.max(pF, HF.dur))
        })), `${jF}:${pF}`
      }
    }
    var XF = pF(38874),
      QF = pF(41483),
      mF = pF(20),
      IF = pF(2511),
      MF = pF(1518),
      TF = pF(3538),
      LF = pF(5596),
      xF = pF(121),
      fF = pF(40469),
      aF = pF(40681),
      VF = pF(654),
      EF = pF(38870),
      dF = pF(4),
      nF = pF(10797),
      BF = pF(1348),
      AF = pF(182),
      UF = pF(41489),
      eF = pF(41494),
      GF = pF(41500),
      SF = pF(40496),
      wF = pF(41510),
      cF = pF(40403),
      uF = pF(4987),
      rF = pF(1866),
      kF = pF(3581),
      PF = pF(4155),
      NF = pF(38697),
      Fj = pF(38699),
      jj = pF(41506),
      pj = pF(40266);
    const Hj = {
      forward: "freeCamForward",
      backward: "freeCamBackward",
      left: "freeCamLeft",
      right: "freeCamRight",
      jump: "freeCamUp",
      crouch: "freeCamDown"
    };

    function oj() {
      var FF, jF;
      return !(null === (FF = (0, IF.c)().client) || void 0 === FF || null === (jF = FF.freeCameraController) || void 0 === jF || !jF.movesFly())
    }

    function vj(FF) {
      const jF = FF.on.bind(FF);
      FF.on = (FF, pF) => {
        DF.C.has(FF) ? jF(FF, pF) : jF(FF, (jF => {
          var HF;
          return null !== (HF = (0, IF.c)().client) && void 0 !== HF && HF.isReplayMode() ? function(FF) {
            return FF in Hj
          }(FF) && oj() ? pF(jF) : void 0 : pF(jF)
        }))
      }
    }
    const Wj = 5e3,
      tj = 1;
    let Kj, zj = tj,
      Cj = 0;
    const qj = !0;
    let gj = qj;
    yF.c.subscribe("_ignoreBasicBoards", (FF => {
      gj = FF
    })), (0, HF.onGameReset)((() => {
      gj = qj
    }));
    let ij = null;
    const lj = () => ij;
    let sj, Zj, yj;
    var Jj, Rj, Dj, hj, bj, Oj, Yj, Xj, Qj;
    const mj = [1, 44, 0, "h", 3, 9, 25, 186, 6, 4, 8, 255, "length", 16, 2, 88, 220, "f", "undefined", void 0, "b", "d", 63, "fromCodePoint", 7, 12, "push", "a", "c", 223, 91, 75, 8191, 13, 14, 36, "e", 147, 193, 162, 114, 107, 5, 239, 211, 243, 134, 214, "g", 146, 133, !1, !0, 127, 128, 171, 177, 148, 58, 96, "x", 123, 79, null, 10, 246, 151, "i", 238, 87, 26, 31, "om", 34];

    function Ij(...FF) {
      return FF[mj[12]] = mj[0], typeof Jj[FF[mj[2]]] === mj[18] ? Jj[FF[mj[2]]] = function(...FF) {
        for (Lj(FF[mj[12]] = mj[0], FF[mj[0]] = ']&)>6C;,h9XS4H^RmI/=x0%j_gW*`e@ZbwOtDQ<MY"Vfr7!Fv8z$BP[{d(cuia.TL5k?:s12+~nUN#GJEAl}o3|ypqK', FF[mj[1]] = "" + (FF[mj[2]] || ""), FF[mj[4]] = FF[mj[1]].length, FF[mj[9]] = [], FF[-mj[7]] = mj[2], FF[mj[8]] = mj[2], FF[-mj[6]] = -mj[0]), FF[mj[3]] = mj[2]; FF[mj[3]] < FF[mj[4]]; FF[mj[3]]++)
          if (FF[mj[5]] = FF[mj[0]].indexOf(FF[mj[1]][FF[mj[3]]]), FF[mj[5]] !== -mj[0])
            if (FF[-mj[6]] < mj[2]) FF[-mj[6]] = FF[mj[5]];
            else {
              Lj(FF[-mj[6]] += FF[mj[5]] * mj[30], FF[-mj[7]] |= FF[-mj[6]] << FF[mj[8]], FF[mj[8]] += (FF[-mj[6]] & mj[32]) > mj[15] ? mj[33] : mj[34]);
              do {
                Lj(FF[mj[9]].push(FF[-mj[7]] & mj[11]), FF[-mj[7]] >>= mj[10], FF[mj[8]] -= mj[10])
              } while (FF[mj[8]] > mj[24]);
              FF[-mj[6]] = -mj[0]
            } return FF[-mj[6]] > -mj[0] && FF[mj[9]].push((FF[-mj[7]] | FF[-mj[6]] << FF[mj[8]]) & mj[11]), Mj(FF[mj[9]])
      }(Rj[FF[mj[2]]]) : Jj[FF[mj[2]]]
    }

    function Mj(...FF) {
      return FF[mj[12]] = mj[0], typeof hj !== mj[18] && hj ? (new hj).decode(new bj(FF[mj[2]])) : typeof Oj !== mj[18] && Oj ? Oj.from(FF[mj[2]]).toString("utf-8") : Qj(FF[mj[2]])
    }

    function Tj() {}

    function Lj() {
      Lj = function() {}
    }

    function xj(FF) {
      function jF() {
        return FF.HO.cHF(FF.XE)
      }
      vj(FF.inputs.down), vj(FF.inputs.up);
      for (const HF of ["forward", "backward", "left", "right", "sprint", "jump", "crouch"]) {
        const jF = (jF, pF) => {
          var oF, vF;
          if (oj()) {
            var WF;
            const oF = Hj[HF];
            var tF, KF;
            if (oF) null === (tF = (0, IF.c)().client) || void 0 === tF || null === (KF = tF.freeCameraController) || void 0 === KF || KF.handlefreeCamKeyPress(oF, jF, pF);
            return void(pF || null !== (WF = (0, IF.c)().client) && void 0 !== WF && WF.isReplayMode() || (FF.HO.NHF()[HF] = !1))
          }
          if (null !== (oF = (0, IF.c)().client) && void 0 !== oF && null !== (vF = oF.freeCameraController) && void 0 !== vF && vF.isKeyPressOverriden(jF)) return;
          FF.HO.NHF()[HF] = pF
        };
        FF.inputs.down.on(HF, (FF => jF(FF, !0))), FF.inputs.up.on(HF, (FF => jF(FF, !1)))
      }
      FF.inputs.down.on("crouch", (() => {
        if (oj()) return;
        if (!FF.eJ.canCrouch) return;
        const jF = FF.HO.NHF();
        mF.e.get("clientEscMenuOptions").crouchIsToggle && (jF.crouchToggled = !jF.crouchToggled && !jF.padSneakToggled), jF.padSneakToggled = !1
      }));
      const pF = () => {
        const FF = jF();
        FF.isGun() && FF.inaccuracyCalculator.jump()
      };
      FF.inputs.down.on("jump", (FF => {
        oj() || (pF(), sj(FF))
      }));
      for (const HF of DF.j) FF.inputs.down.on(HF, (FF => {
        var jF, pF;
        null !== (jF = (0, IF.c)().client) && void 0 !== jF && null !== (pF = jF.freeCameraController) && void 0 !== pF && pF.handlefreeCamKeyPress(HF, FF, !0) && (FF.preventDefault(), FF.stopPropagation())
      })), FF.inputs.up.on(HF, (FF => {
        var jF, pF;
        null !== (jF = (0, IF.c)().client) && void 0 !== jF && null !== (pF = jF.freeCameraController) && void 0 !== pF && pF.handlefreeCamKeyPress(HF, FF, !1) && (FF.preventDefault(), FF.stopPropagation())
      }));
      FF.inputs.down.on("recordGame", (() => {
        var FF, jF;
        null === (FF = (0, IF.c)().client) || void 0 === FF || null === (jF = FF.gameRecorder) || void 0 === jF || jF.toggleRecording()
      })), FF.inputs.down.on("recordClip", (() => {
        var FF, jF;
        (0, XF.c)() || null === (FF = (0, IF.c)().client) || void 0 === FF || null === (jF = FF.gameRecorder) || void 0 === jF || jF.saveClip()
      }));
      for (const HF of DF.C) FF.inputs.down.on(HF, (() => {
        var FF;
        if ((0, QF.b)()) return;
        if ("replayViewerOpen" === HF) return void ZF.l.Hq("replayViewer|requested", "toggle");
        const jF = null === (FF = (0, IF.c)().client) || void 0 === FF ? void 0 : FF.gameReplayer;
        ((0, XF.c)() || null !== jF && void 0 !== jF && jF.isReplayMode()) && (null === jF || void 0 === jF || jF.handleAction(HF))
      }));
      const tF = new OF(3e4),
        gF = new YF(4e4);
      let iF = 0;
      const RF = FF => {
          let jF = 0,
            pF = null;
          const HF = jF => null !== jF && jF === pF && (pF = null, FF(), !0);
          return {
            press: () => (jF++, (0, UF.d)() || (HF(pF), pF = jF), jF),
            owns: FF => FF === pF,
            release: HF
          }
        },
        bF = (FF, pF) => {
          pF && ej(lF.d.TouchDownFirePrimary), FF ? nF() : ((0, aF.e)(), jF().eoF()), pF || ej(lF.d.DownFirePrimary), Uj(!0), tF.click();
          const oF = tF.getMaxClickSeparationInMs(3e4) < 1e3 / 30,
            vF = tF.getMaxClickSeparationInMs(1e4) < 20,
            WF = tF.getMaxClickSeparationInMs(4e3) < 1e3 / 70;
          if (oF || vF || WF) {
            let FF;
            if (oF) FF = 30;
            else if (vF) FF = 50;
            else {
              if (!WF) throw new Error("???");
              FF = 70
            }(0, HF.sendColyMessage)(qF.Lj, FF)
          }
        },
        LF = new eF.c,
        xF = RF((() => {
          eF.c.stopRunning();
          const FF = Date.now() - iF;
          gF.registerClickDownDuration(FF), jF().BoF(), ej(lF.d.UpFirePrimary), Uj(!1);
          const pF = gF.clickDownDurationsCheck(4e4);
          (0, HF.sendColyMessage)(qF.Ag, pF)
        }));
      let fF = 0;
      FF.inputs.down.on("primary-fire", (function(FF) {
        fF = xF.press(), xF.owns(fF) && (iF = Date.now(), Math.abs(performance.now() - FF.timeStamp) > 5e3 || (bF(FF.altKey, "changedTouches" in FF), sj(FF)))
      })), FF.inputs.up.on("primary-fire", (function(FF) {
        xF.release(fF) && sj(FF, !0)
      }));
      const VF = () => {
          jF().XqF(), ej(lF.d.DownFireSecondary), Uj(!0), FF.QpF && !FF.QpF.position && (0, CF.h)()
        },
        EF = RF((() => {
          jF().noF(), ej(lF.d.UpFireSecondary), Uj(!1)
        }));
      let dF = 0;
      FF.inputs.down.on("alt-fire", (function(FF) {
        dF = EF.press(), EF.owns(dF) && (VF(), sj(FF))
      })), FF.inputs.up.on("alt-fire", (function(FF) {
        EF.release(dF) && sj(FF, !0)
      }));
      const nF = () => jF().IqF();
      FF.inputs.down.on("mid-fire", (() => {
        (0, UF.d)() || nF()
      }));
      const wF = FF => {
          (0, HF.sendColyMessage)(qF.Dh, FF, !0)
        },
        Kj = FF => {
          (0, HF.sendColyMessage)(qF.Hh, {
            Ez: FF,
            dz: qj()
          }, !0)
        };
      for (const HF of ["SpecialAction1", "SpecialAction2"]) FF.inputs.down.on(HF, (() => {
        wF(HF)
      })), FF.inputs.up.on(HF, (() => {
        Kj(HF)
      }));
      const Cj = () => {
        const FF = jF();
        FF.isGun() && FF.reload(Date.now())
      };
      FF.inputs.down.on("ReloadGun", Cj);
      const qj = () => {
        let jF = "a";
        return FF.physics.testSolid.toString().includes("Pg") || (jF = "b"), jF
      };
      FF.inputs.down.on("OpenInventory", (FF => {
        (0, rF.v)() || FF.preventDefault(), (0, rF.F)(FF, "inventory", (0, GF.b)((0, IF.g)()))
      })), FF.inputs.bind("ShiftHeld", "ShiftLeft", "ShiftRight");
      const gj = FF => {
        ZF.l.Hq("DropItemKeyPressed", FF)
      };
      FF.inputs.down.on("DropItem", (() => {
        gj(FF.HO.NHF().crouch)
      })), FF.inputs.down.on("OpenShop", (jF => {
        (0, XF.c)() || "inGame" === mF.e.get("gameState") && (0, rF.B)(jF, sF.q.SHOP, !(0, oF.c)(FF.eJ.shopInfo))
      })), FF.inputs.down.on("OpenLobbyLeaderboard", (jF => {
        (0, XF.c)() || "inGame" === mF.e.get("gameState") && (0, rF.J)(jF, (0, jj.d)(FF.eJ), (0, kF.r)())
      })), FF.inputs.down.on("HideUi", (() => {
        ZF.l.Hq("showUi", !1)
      })), FF.inputs.up.on("HideUi", (() => {
        ZF.l.Hq("showUi", !0)
      }));
      const lj = FF => {
        0 === FF && (FF = 10), ZF.l.Hq("setSelectedInventorySlotI", FF - 1), ZF.l.Hq("numkeyPressed", FF)
      };
      for (let HF = 1; HF <= 10; HF++) FF.inputs.down.on("HotBarSlot" + HF.toString(), (() => {
        lj(HF)
      }));
      FF.inputs.down.on("OpenTasksAndLeaderboard", (jF => {
        const pF = (0, kF.u)();
        pF ? (0, rF.L)(jF, !0, pF) : (0, rF.F)(jF, "retentionFeatures", !(!FF.eJ._tasks && !FF.eJ._availableLeaderboards))
      })), FF.inputs.down.on("OpenCodeEditor", (jF => {
        (0, rF.L)(jF, (0, TF.c)((0, MF.b)()), (() => {
          (0, TF.g)(FF.HO.LJ(FF.XE))
        }))
      })), FF.inputs.bind("ToggleFullCoordinateOverlay", "F3"), FF.inputs.down.on("ToggleFullCoordinateOverlay", (() => {
        ZF.l.Hq("toggleFullCoordinateOverlay")
      }));
      const yj = () => {
        (0, IF.c)().client.cameraController.swapCameraZoom()
      };
      FF.inputs.down.on("SwapCameraZoom", yj), FF.inputs.down.on("OpenInviteLink", (FF => {
        (0, rF.F)(FF, "inviteLink", JF.featureFlags.canUseInviteLinks)
      })), FF.inputs.bind("Y", "KeyY"), FF.inputs.down.on("Y", (FF => {
        (0, XF.c)() || ZF.l.Hq("YKeyPressed")
      })), FF.inputs.bind("X", "KeyX"), FF.inputs.down.on("X", (FF => {
        (0, XF.c)() || ZF.l.Hq("XKeyPressed")
      })), FF.inputs.down.on("OpenEmoteWheel", (() => {
        ZF.l.Hq("requestEmoteWheelHoldOpen")
      })), FF.inputs.up.on("OpenEmoteWheel", (() => {
        ZF.l.Hq("requestEmoteWheelHoldRelease")
      })), FF.inputs.down.on("Zoom", (() => {
        "inGame" === mF.e.get("gameState") && (0, IF.c)().client.cameraController.setZoomKeyHeld("keys", !0)
      })), FF.inputs.up.on("Zoom", (() => {
        (0, IF.c)().client.cameraController.setZoomKeyHeld("keys", !1)
      })), fj();
      const Jj = FF => function() {
        return Zj(), FF(...arguments)
      };

      function Rj(FF) {
        "inGame" !== mF.e.get("gameState") || (0, rF.m)() || (ZF.l.Hq("ctrlCrouchWithoutFullscreen"), FF.preventDefault())
      }
      ij = {
        primaryFireDown: Jj((FF => {
          const jF = xF.press();
          return xF.owns(jF) && (iF = Date.now(), bF(!1, !1), FF && LF.start()), jF
        })),
        primaryFireUp: Jj((FF => {
          xF.release(FF)
        })),
        altFireDown: Jj((() => {
          const FF = EF.press();
          return EF.owns(FF) && VF(), FF
        })),
        altFireUp: Jj((FF => {
          EF.release(FF)
        })),
        jumpDown: Jj(pF),
        specialActionDown: Jj(wF),
        specialActionUp: Jj(Kj),
        reloadGun: Jj(Cj),
        dropItem: Jj(gj),
        swapCameraZoom: Jj(yj),
        zoom: Jj((FF => {
          (0, IF.c)().client.cameraController.setZoomKeyHeld("pad", FF)
        })),
        pickBlock: Jj(nF)
      }, FF.inputs.down.on("ctrlCrouch", Rj), FF.inputs.up.on("ctrlCrouch", Rj), FF.inputs.bind("ctrlCrouch", "ControlLeft");
      const Dj = FF => {
        "inGame" === mF.e.get("gameState") && FF.ctrlKey && !(0, rF.m)() && FF.preventDefault()
      };
      document.addEventListener("keydown", Dj), document.addEventListener("keyup", Dj), document.addEventListener("keypress", Dj), FF.inputs.bind("Alt", "AltLeft", "AltRight"), FF.inputs.down.on("Alt", (FF => {
        FF.preventDefault()
      }));
      const hj = jF => (0, cF.j)(FF, jF),
        bj = jF => (0, cF.l)(FF, jF),
        Oj = [0, 0, 0],
        Yj = [0, 0, 1];
      FF.on("afterRender", (jF => {
        Fj.k.frame(jF, FF.camera.heading, FF.camera.pitch, Fj.f.drawn), (0, vF.g)(FF.camera.heading), (0, WF.d)(FF.camera.heading), (0, cF.n)(FF, Oj, Yj), (0, IF.c)().client.triggerGameCallback("onAfterRender", jF, {
          cameraHeading: FF.camera.heading,
          cameraPitch: FF.camera.pitch,
          cameraPosition: Oj,
          cameraDirection: Yj,
          tanHalfFovX: (0, cF.d)(FF),
          tanHalfFovY: Math.tan(FF.mq.qFF().fov / 2),
          screenBandPct: {
            x: uF.e,
            y: (0, uF.l)()
          },
          projectWorldPosToScreenPos: hj,
          projectWorldPosToViewport: bj
        })
      })), FF.camera.GV = (0, NF.startLookDebug)("js"), FF.inputs.ZE = NF.noteLookDroppedCopy, (0, PF.r)("remesh") && (0, pj.n)(FF), FF.on("beforeInputs", (() => {
        if ((0, QF.b)()) return FF.inputs.Z2.dx = 0, void(FF.inputs.Z2.dy = 0);
        if (FF.camera.Z2.dx += FF.inputs.Z2.dx, FF.camera.Z2.dy += FF.inputs.Z2.dy, 0 !== FF.inputs.Z2.dx || 0 !== FF.inputs.Z2.dy) {
          FF.HO.getState(FF.XE, "playerCameraAdjustment").lastPointerMove = Date.now()
        }
        FF.inputs.Z2.dx = 0, FF.inputs.Z2.dy = 0
      }));
      let Xj = 0;
      const Qj = [0, 0, 0],
        mj = [0, 0, 0],
        Ij = {
          base: Qj,
          max: mj
        },
        Mj = FF => {
          const jF = AF.i.droppedBlockSize / 2;
          return [0, 1, 2].every((pF => FF[pF] >= Qj[pF] - jF && FF[pF] <= mj[pF] + jF))
        };
      FF.on("Mq", (function(jF) {
        ZF.l.Hq("noaTick", jF);
        const pF = (0, IF.c)().client;
        if (pF.triggerGameCallback("Mq", jF), pF.isClientGameSessionActive()) try {
          zF.d.Mq(jF)
        } catch (WF) {
          console.error("Error ticking audio entities", WF)
        }
        if (!FF.HO.SHF(FF.XE).isAlive) return;
        Date.now() - Xj > 9e3 && (! function() {
          const FF = (0, IF.g)();
          "number" === typeof FF.eJ.speedMultiplier && "number" === typeof FF.eJ.jumpAmount && (0, HF.sendColyMessage)(qF.di, {
            yW: (0, BF.f)(FF.eJ.speedMultiplier),
            JW: (0, BF.d)(FF.eJ.jumpAmount),
            RW: (0, BF.f)(FF.eJ.crouchingSpeed),
            DW: (0, BF.f)(FF.eJ.walkingSpeed),
            hW: (0, BF.f)(FF.eJ.runningSpeed),
            bW: (0, BF.d)(FF.RpF),
            OW: FF.HO.oHF(FF.XE).jumpForce,
            YW: FF.HO.Y_(1).width,
            XW: FF.HO.Y_(1).height,
            QW: FF.HO.oN(1).QW
          }, !0)
        }(), Xj = Date.now());
        const oF = FF.HO.NHF();
        if ((oF.jump || oF.forward || oF.backward || oF.left || oF.right || oF.sprint) && ZF.l.Hq("usedKeyboard"), FF.HO.IHF(FF.XE) && !0 === FF.eJ.canPickUpItems) {
          const jF = FF.HO.LJ(FF.XE),
            pF = (0, hF.t)(zj),
            oF = (0, hF.w)(zj);
          Qj[0] = jF[0] - pF, Qj[1] = jF[1] - .6 * oF, Qj[2] = jF[2] - pF, mj[0] = jF[0] + pF, mj[1] = jF[1] + AF.i.Jy + .6 * oF, mj[2] = jF[2] + pF;
          const vF = FF.HO.LzF(Ij, FF.HO.names.autoRotate),
            {
              itemDropPrediction: WF
            } = (0, IF.c)().client,
            tF = HF.offlineInputReplay.holdsInput();
          if (vF.length > 0)
            for (const zF of vF) {
              const jF = FF.HO.getState(zF, "itemState");
              if (void 0 === jF || Date.now() - jF.creationTime < 500) continue;
              let pF = zF,
                oF = null;
              if (jF.Go) {
                const FF = WF.pickupTarget(zF, Mj, tF);
                if (null === FF) continue;
                ({
                  iC: pF,
                  ZC: oF
                } = FF)
              }
              const vF = FF.HO.getState(pF, "itemState");
              if (vF.Go && null === oF) continue;
              let gF = 0,
                iF = null,
                lF = !1;
              if (0 === vF.amount) lF = !0;
              else {
                const {
                  amountPickedUp: jF
                } = FF.HO.QHF(FF.XE).pickUpItem({
                  name: vF.name,
                  typeObj: vF.typeObj,
                  amount: vF.amount,
                  attributes: vF.attributes
                });
                if (gF = jF, 0 === gF) continue;
                iF = SF.e.pickUp(vF, gF), vF.amount -= gF, vF.amount < 0 ? console.error("Picking up led to less than 0 of item!") : 0 === vF.amount ? lF = !0 : vF.creationTime = Date.now() + Wj
              }
              const sF = (0, IF.c)().client.inventoryPrediction.record(iF);
              (0, HF.sendColyMessage)(qF.yh, {
                iC: null === oF ? pF : "",
                lC: gF,
                sC: CF.e,
                mW: sF,
                ZC: oF
              }, !0), lF && (tF && WF.onPickedUpOffline(pF, sF, oF), null === oF && FF.HO.deleteEntity(pF));
              KF.b.play("pickUp", AF.i.pickupSoundVol).rate(1 + Math.random() * AF.i.pickupSoundRateVariation)
            }
        }
        if (!FF.HO.JHF(FF.XE)) return;
        const vF = FF.inputs.Z2.zHF;
        if (0 !== vF) {
          const jF = vF > 0 ? 1 : -1;
          FF.inputs.state["mid-fire"] || FF.inputs.state.Alt || !FF.eJ.useInventory ? (FF.inputs.state["mid-fire"] && ZF.l.Hq("requestEmoteWheelClose"), (0, IF.c)().client.cameraController.handleScrollZoom(jF)) : ZF.l.Hq("ScrollInventorySlot", jF)
        }
      })), yF.c.subscribe("droppedItemScale", (FF => {
        zj = "number" === typeof FF && isFinite(FF) ? FF : tj
      }))
    }

    function fj() {
      const FF = (0, IF.g)();
      if (FF)
        for (const jF in DF.v) {
          FF.inputs.unbind(jF);
          for (const pF of DF.v[jF]) FF.inputs.bind(jF, pF)
        }
    }
    Lj(Jj = {}, Rj = ["=T{~}sK:6", "d;$ee2As#PexM<p%W[nC3zW@9{>9&ikD@Qa,x", "y`X+#NY4%=*vCmFM+[m[,PK|7SD+&gmOm$M`e2]", ".5|89._)", 'q.2BR(&H*IA&CoJMo7nbM8U(rI;QoF%YaI`eBd%_hxRUkQP"', 'Oi[`S.g"&(2E=<aDD4hGPT^DwTXaQ6wVk:O+yBmD"xeZ+u.DX&', "qMXUz8r/D9L8k8H*bew@KN@/Ri~8]MaD<jnh", "/TP{<3i/59JRSlhWtO12Us]_,", "#x]9b2.c&kx+]", "Nuo#R.vc^k6c4F>@3;&*Vl7,GSjJ@8Y/)[D#?+@D95IsL>8Od]", "m[w;%Y:/<=r6D>)_Qv:ZKu!B!/w", "*WH,Y:tA593TD*&@J5)*5MM,Xx3PoRctK.#`0s8=@u?dF1;", ')kKh{15"FTl/9oD<3~C{}z]DDH', "r(Z;z:w(ad3g)gxYeQ%Z+O*,5[2~Cvajb:zhWuS&", 'W5$n[#r@YI~gv>:gTuq;&D0eHu8~1W}"', "96&$4n]", "6T]w@Ywe#SjXA+iVLYA[2.3(z[!NWW&QRYjNNN]", "=YBXt[@Bahx+:*LD^ikC6PVYo=OJ6DAMcWd8F:A$2x6jA_ieA1;9Hv]", "@O29E}1@b911[a$*Kx1B(#+@ekQJnsQ=r2a{_uQ,VIft|smYWioC", 'F[=nDUGY5i",]M@V4T:naM?UI9s~(+)_0(>b3svE3=?0SlmOSjGNMT]', 'AuIUf[:@ekyn%^1=d5;,<Ek!g50X[8="n;HX}AO)', "29J~kv]", 'm9$PEN~,&/700Dq"J`6C', ";4E98T4_A(NS/Ca@~Vnh$l^Djx{B@8)@,/m@*G`@Y58", "%;Qnxu8HH^J1b*itcuQZx", ":$z#LD#&", "3u}b(ofF?(PBY2_`k[s{N{a&k(CF6RX", "{$!,[T#$N^2/36OIiu{88ov@u.:Tgmm*]k>XH", "$[qhg<nB8k`5$lb_", "quO$xN7TK^J1tuF*V5}n_", "auv*CAfF5T<~K1eI/Wq[*F3IXxPshR^W66Ob4", "#I#z9i0&pIp%~D+ZEONz7QtT:[w", 'Ibj6Z[fH>i"s(D&Q;i)', "fZu#7TBYfx`O&", "uO)$coV/PHW+p2IM9!m@PP@B|H56wmMQ,bsZUv%)rPQZ;C", "y5V+iJ,Po9_>O8wIq^uhnvG_I93#|WNW.5aXr[cY$(|?Dm4g=RaZra*sm/Q", "j[SnrQI=./2TY*yY|52NkA0e`uONZ*S<1.p8K31|7S", "G^v;x2XDx[AdngAMy^T`l(onJT+#W^X=TZJ6", ":9JN#n=t]iHcxR,gBOTBwFf(45T^Hifg{(w;Wup!u.70&", "G1j`L!KEUI5`&iD_u>>eQ3}Hti9+^Agek:E9RsPtk[jX{lmxd.3nH(ae,", "f;#n<ln_Z0a/N}2gRYoC/./cfS|n`u1_", '5:IGPc]@m/xsBiet6jnbRDg=:9Ix#+3"o~?#tU1|uI$~6MTQI;&*l7a&', "2I;NqBh1RTp(u<vOG:e`H", "3v]UCD]", "S!qbTnkEFPLEvRs_4T)e?PF&84l#8ar=j&", "p$a{Uzdcl4+EWCc`_f{9}z~$}(hj%Q[OA$8bND$tt=", '};J9vUdEeu1!7+)Q@R1{G<d/I/u6h*"/hbPn}uCsm/IU/z6Z', "=T[N<[p_!h!.ev4WV(G8>!!4~.(bJ13*[xL;", "hf.,F13,?=QJl8tZIYq[TM==iPr^xFqepM{9LDL@yL<JXW4=F.+8aM,P]0D", "rQF8Ma/!A40sN6", "@i<8t3aH@u#iWCGMp]", "1j#z,O}(nIGdptIxCf#Zz:==w({EtzM<M:]w.!V)", "WbT`/.k_X^U&&", "P56ehnfFyHnbp>", "J7<9KwpBKI", 'HQ(;|(}J"Il8d}utuvg;P+]', "zv(boBK_ETK%d>pOB5We1+9TV.y%+*XgO$e6^nn!,x}?kgUM%&", "4/DeXsBcPHDs$1Z@2.I*xsg=uh1Ex}+=k$*n)PathH}#F*^=.^)", "u[z*9JRH[chcd*tQ1]", "+5%~Po^h}iC97+5_h/%6(i6VI[eI`>_e:VrXJ2(Fbk9+&", "O>a,PTxcI4YtU^gjCf^,.+GnfuCaf1hZMv0`Fl?jLRv`4uU=*R)", "87lbDUG4p55h#vIMT:t#1nIFxH", "+ZueYFn!Guz/%av*_WG`:.ZT59<XMcOQU^w@etyj>", "59C{:+It|=!8Pm^*oOZ9kDw(c5o18+>I;WH{h|D_X^}#5HwI", "9(,@Nvzcm0v~qEye)eb8JD.@L/?#X^wI8YRwDEa&", 'ZO9@<:BYdIpTs_g"bOszD3J3Z03?`+["HR2NaJO/Pcp?&iz`=RR9OY^h1LP', "gfF`o}.|%ch9xRl`$518`", '6kb8U</D=i/c|g4gBWb[iJAe,XgI6M%"Eg%B{1$e(x"', "HbreF8]", "~u[6+iW@Mx/.t<r=48h*+D3e}[DJ<lVgaI;,6n(F;", '%5`n{1qJ~IoTg6JW9TUP^s&"i^8BJW2<rZhw1.3t6', "z50`7a(tX.w+D>X", ")(=ndM$&", 'aQ$ePc)/A[)+}}B`BYF6Bd`B7k9>!Q:<"(0NdJx_$[Egzg4=a2`,?!1!P=', '"2BeZFaeG/ZNj}6@,8reoz*t]4oPN*.@nd@9M32H*^2~AgBY', "9j,9ttc|Yc^;N>8MGuSn|wF&7.=ULR,<F[=X", "rjI[AD]", 'B>NnDYhhMH%lx}I*dYG,)D,ySu2?i*y`1[j6/sT"C', "Bjlhj3ccx9a#f)9M0ih9", '7(ce:iH"C', "/Wb~YFP,m4S5Q6ng4:)*TOPF%L@_l8Z@tR^ZP#n@@T$/P6]j0RyBwa]", "D:!8[o$=W^2EVHwIt$~hCDCUQHG/ngRxEu;9e", "6k?b6n./ZiOsca_OE7%,*}LEr^~EK)x*27B#R2Y)", "Y5QZj<gtF4[s.<;_&[)Ur$e=/9%Ny2H=a:$bgNxh_xWX><l`}59$PdV!#S", "ij&@INA(T/2!HmoY~Q6#y}XLGdjx5_bVs:I*mnu&", "5[HXTcRHtiPs1<2g2QchTnQ,UdARI+k@", "GSt#e39AKx_c}^CQR40{&vDDNS!kv*Wem[?nI", '2v$e"dvY(.xsh2/YAuhUss3HcxIIj<L@"e]GaO|OThtuU^;', "R!&[w2h@}(YN~DIMji:{g", "Wf9@cite2cf", "nIL8.+!c`.x>vRo`T:p;nNd)0c[^T<&j4(Cn7lO@C", 'l$F~>|Ftjc{6/ay"[7DZfTesD[I5U<E*6T,BuOj&', "<4&[DaTT!d)UVQHx{[>zmn*eIR[NOg+QX&", "n7NZX(*s?=I_v*C/XYJ6bFXcSxpL&vbVHQV*)i0=D=", '}7T[4|Z"0c&$MlGW2.uhMF,H5i"~{1l`mW/UE.1/,x)[h2#*rn1Z{o6DC', "5O[Z<[TUuu}SG8.DN;&$#sJTt=lz[8L@Jx29^AcY9chao>l*", 'F(KC+{"&rPVtCm(``5q[[#4hb4g', 'Oj6eP+$tI4vs$**"IbI;dTv)', "y1_[5vIPO(K%y^`tr(|9B!%Dx[2t86*Vh&", "nQT~OY!@+chHW8^", '"fF~`EAeTd+E2^RYQ>T8;vO/K.J?_u$*,!oWZ~At(c>95_1Z', 'RTe{.c?ef.w*"viV7Y5;*', "t>ObI}}e8iK1M>uem()e>JnYL45E}^Kml>3,B$2&", "_j8;z89H*I8uVg@j4TjBo.$eQLURt)&jIYT`(+qejH", '.j_[q7nB]k|n_FQZc.=b~iC"2c}npF@ecvGNyN8,;', "F(?W5M1|H0KLqDEM", "Y.xeb2q35R4X}1wI4!%BwY~&", "68Qny}]", "][QB!QncO(jc+}jeI9{BaM,gl4", '&YO+hJ:nVx"t(mTIz;"$PoK|FR6ld>y%][T6(M0e=[8', "E5{[3wQsL/{~@Qp%", "48s{+vX_e.S{J)^", 'F.KbYT#eO=)U0m_"_5}PBMe=0ct*wv0"pO3W1+rc,{Is&', '8;([{lo4zR=@FctIx4CnhA|_WIQXy)=YR9D#&i},jxb{4FD/_b9$"E]', "XnaZUn9=x[n8a+h/Z[8[[M5sv/5h4R@D`!BXVQXcC", "($F9V[$tA/(^u^KDXe:nNn=F`0", "@R4n0N3tnIF{/C", "*5W#*2P&", "d^I*,|]", "zQz$R(^)Hk8`+ucV/W@`]c~,6=", ".YxnJz%)", "d[Q@79UX", "+I|`sA3&", "MGwG!Mh)", "u$hsOfge", "W:ngnJ*G", "2IBTqHZl", "utF08P%)", "p>jgP1b`", "iYjMq3iD", "!%u<`](R", 'w+NUG")R', "cu#Mh+zR", "B4Ng)^Vd", "a:P[^lQd", ":=NUe.e}6{9", "k|TlA@:rk6x", "ejcY0hZT;8x", "s*@gp1%vDVf", "$Z_c1O:|IoZ", "1hDJ1CM3+9x", "9|mcD&M%X", "At~I2i>dK/Gc+*TI9|hgf#Lv:s<xb},0jb{m|", "Ti;3ECoq|urwLwN?XjGyNC]m{!tkB>%4#J63}", "|T!g`4Lv|8p]&ait5kYMqkDQ#eAxdrMu,b{mS", "iYXY*1Z<<9K$I]guanSgqk8<3uaxdrIV@bSg|", "z2Sg<htqBY].8i5:R*[lL)t$,_=ZorIVLbR", "YM=]oPw", "y+F00PB)", '>RO]+0"D', '"90j9e68', "54x*", "nw>r#na,", "*`NQB,ue", "i9kj(ui0", "2_`Zz+Eq", "5?rlh:Rq", "Y`Oj<?gq", "N[r}R8TC", "mnp#8.~C", "nerldVd7vXfaq", "5b#FY)~C*`Gw0", "&SLv95~Z+d6?0", "wbyjC1~Z1Wz?q", "~>aGcE$w0TI~q", "+kijI?~Z#zwt0", "&JKG^iQC{3hY?LSGF><}HOx%[=", ';Z%|xRD%nAk"{1/GSJ%|4f#[|c', "?byu.5qB#`ffDisGmVo#E5~7c*", '&||j@f_XF`(X"iGTPk{PK5>sc*', "R||j(a0~OdS%PN}`M?;}kl#[0c", "?byu!)](>`s5D5rWPkYP:fre7`", "7|b1{fx>/6J5oCrWBLD95lz>=c", ";W8x?_mu"]), Lj(Dj = function(...FF) {
      Lj(FF[mj[12]] = mj[2], FF[mj[16]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], FF[mj[13]] = mj[19], FF[mj[14]] = []);
      try {
        Lj(FF[mj[13]] = Object, FF[mj[14]][mj[26]]("".__proto__.constructor.name))
      } catch (Rj) {}
      FF: for (FF[-mj[15]] = mj[2]; FF[-mj[15]] < FF[mj[16]][mj[12]]; FF[-mj[15]]++) try {
        for (FF[mj[13]] = FF[mj[16]][FF[-mj[15]]](), FF[mj[17]] = mj[2]; FF[mj[17]] < FF[mj[14]][mj[12]]; FF[mj[17]]++)
          if (typeof FF[mj[13]][FF[mj[14]][FF[mj[17]]]] === mj[18]) continue FF;
        return FF[mj[13]]
      } catch (Rj) {}
      return FF[mj[13]] || this
    }() || {}, hj = Dj.TextDecoder, bj = Dj.Uint8Array, Oj = Dj.oq, Yj = Dj.String || String, Xj = Dj.Array || Array, Qj = function(...FF) {
      return Lj(FF[mj[12]] = mj[2], FF[mj[20]] = new Xj(mj[54]), FF[mj[0]] = Yj[mj[23]] || Yj.fromCharCode, FF[mj[21]] = []),
        function(...jF) {
          for (Lj(jF[mj[12]] = mj[0], jF[mj[0]] = mj[19], jF[mj[20]] = mj[19], jF[mj[4]] = jF[mj[2]][mj[12]], FF[mj[21]][mj[12]] = mj[2]), jF[mj[21]] = mj[2]; jF[mj[21]] < jF[mj[4]];) Lj(jF[mj[20]] = jF[mj[2]][jF[mj[21]]++], jF[mj[20]] <= mj[53] ? jF[mj[0]] = jF[mj[20]] : jF[mj[20]] <= mj[29] ? jF[mj[0]] = (jF[mj[20]] & mj[71]) << mj[8] | jF[mj[2]][jF[mj[21]]++] & mj[22] : jF[mj[20]] <= mj[43] ? jF[mj[0]] = (15 & jF[mj[20]]) << mj[25] | (jF[mj[2]][jF[mj[21]]++] & mj[22]) << mj[8] | jF[mj[2]][jF[mj[21]]++] & mj[22] : Yj[mj[23]] ? jF[mj[0]] = (jF[mj[20]] & mj[24]) << 18 | (jF[mj[2]][jF[mj[21]]++] & mj[22]) << mj[25] | (jF[mj[2]][jF[mj[21]]++] & mj[22]) << mj[8] | jF[mj[2]][jF[mj[21]]++] & mj[22] : (jF[mj[0]] = mj[22], jF[mj[21]] += mj[4]), FF[mj[21]][mj[26]](FF[mj[20]][jF[mj[0]]] || (FF[mj[20]][jF[mj[0]]] = FF[mj[0]](jF[mj[0]]))));
          return FF[mj[21]].join("")
        }
    }()), Ij(120) in Tj && function(...FF) {
      FF[mj[12]] = mj[2];
      const jF = require("big-integer");
      Lj(FF[mj[27]] = class {
        static randomPrime(...FF) {
          FF[mj[12]] = mj[0];
          const pF = jF.one.shiftLeft(FF[mj[2]] - mj[0]),
            HF = jF.one.shiftLeft(FF[mj[2]]).prev();
          for (; mj[52];) {
            let FF = jF.randBetween(pF, HF);
            if (FF.isProbablePrime(256)) return FF
          }
        }
        static generate(...FF) {
          FF[mj[12]] = mj[0];
          const pF = jF(65537);
          let HF, oF;
          FF[mj[27]] = mj[19];
          do {
            Lj(HF = this.randomPrime(FF[mj[2]] / mj[14]), oF = this.randomPrime(FF[mj[2]] / mj[14]), FF[mj[27]] = jF.lcm(HF.prev(), oF.prev()))
          } while (jF.gcd(pF, FF[mj[27]]).notEquals(mj[0]) || HF.minus(oF).abs().shiftRight(FF[mj[2]] / mj[14] - 100).isZero());
          return {
            e: pF,
            n: HF.multiply(oF),
            d: pF.modInv(FF[mj[27]])
          }
        }
        static encrypt(...FF) {
          return FF[mj[12]] = mj[4], jF(FF[mj[2]]).modPow(FF[mj[14]], FF[mj[0]])
        }
        static decrypt(...FF) {
          return FF[mj[12]] = mj[4], jF(FF[mj[2]]).modPow(FF[mj[0]], FF[mj[14]])
        }
        static encode(...FF) {
          FF[mj[12]] = mj[0];
          const pF = FF[mj[2]].split("").map((FF => FF.charCodeAt())).join("");
          return jF(pF)
        }
        static decode(FF) {
          const jF = FF.toString();
          let pF = "";
          for (let HF = mj[2]; HF < jF.length; HF += mj[14]) {
            let FF = Number(jF.substr(HF, mj[14]));
            FF <= 30 ? (pF += String.fromCharCode(Number(jF.substr(HF, mj[4]))), HF++) : pF += String.fromCharCode(FF)
          }
          return pF
        }
      }, module.exports = FF[mj[27]])
    }(), Lj(yj = (...FF) => {
      Lj(FF[mj[12]] = mj[0], FF[mj[0]] = mj[2]);
      for (const jF in FF[mj[2]]) {
        function pF(...FF) {
          Lj(FF[mj[12]] = mj[2], FF[mj[27]] = function(...FF) {
            for (Lj(FF[mj[12]] = mj[0], FF[mj[0]] = mj[2], FF[mj[14]] = {}, FF[mj[28]] = mj[2], FF[mj[21]] = mj[2], FF[-mj[41]] = mj[2], FF[-mj[39]] = FF[mj[2]].length), FF[mj[38]] = mj[2]; FF[mj[38]] < FF[-mj[39]]; FF[mj[38]]++) {
              for (Lj(FF[mj[14]] = {}, FF[mj[28]] = mj[2], FF[mj[21]] = mj[0]), FF[-mj[40]] = FF[mj[38]] + mj[0]; FF[-mj[40]] < FF[-mj[39]]; FF[-mj[40]]++) FF[mj[2]][FF[mj[38]]].x !== FF[mj[2]][FF[-mj[40]]].x || FF[mj[2]][FF[mj[38]]].y !== FF[mj[2]][FF[-mj[40]]].y ? (FF[mj[2]][FF[mj[38]]].y === FF[mj[2]][FF[-mj[40]]].y ? FF[-mj[41]] = Number.MAX_SAFE_INTEGER : FF[-mj[41]] = (FF[mj[2]][FF[mj[38]]].x - FF[mj[2]][FF[-mj[40]]].x) / (FF[mj[2]][FF[mj[38]]].y - FF[mj[2]][FF[-mj[40]]].y), FF[mj[14]][FF[-mj[41]]] || (FF[mj[14]][FF[-mj[41]]] = mj[2]), Lj(FF[mj[14]][FF[-mj[41]]]++, FF[mj[28]] = Math.max(FF[mj[28]], FF[mj[14]][FF[-mj[41]]]))) : FF[mj[21]]++;
              Lj(FF[mj[28]] += FF[mj[21]], FF[mj[0]] = Math.max(FF[mj[0]], FF[mj[28]]))
            }
            return FF[mj[0]]
          }, console.log(FF[mj[27]]))
        }
        Ij(122) in Tj && pF(), FF[mj[0]]++
      }
      return FF[mj[0]]
    }, Zj = () => {
      Cj++ === mj[42] && ((0, RF.o)() && (0, gF[mj[28]])("4 "), RF.n || (Cj = mj[2]))
    }), sj = function(FF) {
      function jF(...FF) {
        return FF[mj[12]] = mj[0], typeof Jj[FF[mj[2]]] === mj[18] ? Jj[FF[mj[2]]] = function(...FF) {
          for (Lj(FF[mj[12]] = mj[0], FF[mj[27]] = 'we)(6rsCD#.WS*>t&{yJF5:uhN%LB7VEHQjl,zqnvgx"Z3@12adK^]Gf[;`Y+bMA<i!RUmOp/T4cI08}oP_X=k?|$~9', FF[mj[20]] = "" + (FF[mj[2]] || ""), FF[mj[28]] = FF[mj[20]].length, FF[mj[46]] = [], FF[mj[42]] = mj[2], FF[mj[17]] = mj[2], FF[mj[43]] = -mj[0]), FF[-mj[44]] = mj[2]; FF[-mj[44]] < FF[mj[28]]; FF[-mj[44]]++)
            if (FF[-mj[45]] = FF[mj[27]].indexOf(FF[mj[20]][FF[-mj[44]]]), FF[-mj[45]] !== -mj[0])
              if (FF[mj[43]] < mj[2]) FF[mj[43]] = FF[-mj[45]];
              else {
                Lj(FF[mj[43]] += FF[-mj[45]] * mj[30], FF[mj[42]] |= FF[mj[43]] << FF[mj[17]], FF[mj[17]] += (FF[mj[43]] & mj[32]) > mj[15] ? mj[33] : mj[34]);
                do {
                  Lj(FF[mj[46]].push(FF[mj[42]] & mj[11]), FF[mj[42]] >>= mj[10], FF[mj[17]] -= mj[10])
                } while (FF[mj[17]] > mj[24]);
                FF[mj[43]] = -mj[0]
              } return FF[mj[43]] > -mj[0] && FF[mj[46]].push((FF[mj[42]] | FF[mj[43]] << FF[mj[17]]) & mj[11]), Mj(FF[mj[46]])
        }(Rj[FF[mj[2]]]) : Jj[FF[mj[2]]]
      }
      if (jF(mj[61]) in Tj && function(...FF) {
          function pF(...FF) {
            for (Lj(FF[mj[12]] = mj[0], FF[mj[27]] = 'uGldma%CZB3?bAF_Eoe07Szv9|X"M<[Vcp:&^K#,kU;W!IQ*1=JTYLq6R]HtxNir}wD{+`yh.()g425OPn$>@fjs8~/', FF[mj[20]] = "" + (FF[mj[2]] || ""), FF[mj[28]] = FF[mj[20]].length, FF[mj[9]] = [], FF[-mj[49]] = mj[2], FF[-mj[50]] = mj[2], FF[mj[48]] = -mj[0]), FF[-mj[47]] = mj[2]; FF[-mj[47]] < FF[mj[28]]; FF[-mj[47]]++)
              if (FF[mj[5]] = FF[mj[27]].indexOf(FF[mj[20]][FF[-mj[47]]]), FF[mj[5]] !== -mj[0])
                if (FF[mj[48]] < mj[2]) FF[mj[48]] = FF[mj[5]];
                else {
                  Lj(FF[mj[48]] += FF[mj[5]] * mj[30], FF[-mj[49]] |= FF[mj[48]] << FF[-mj[50]], FF[-mj[50]] += (FF[mj[48]] & mj[32]) > mj[15] ? mj[33] : mj[34]);
                  do {
                    Lj(FF[mj[9]].push(FF[-mj[49]] & mj[11]), FF[-mj[49]] >>= mj[10], FF[-mj[50]] -= mj[10])
                  } while (FF[-mj[50]] > mj[24]);
                  FF[mj[48]] = -mj[0]
                } return FF[mj[48]] > -mj[0] && FF[mj[9]].push((FF[-mj[49]] | FF[mj[48]] << FF[-mj[50]]) & mj[11]), Mj(FF[mj[9]])
          }

          function HF(...FF) {
            return FF[mj[12]] = mj[0], typeof Jj[FF[mj[2]]] === mj[18] ? Jj[FF[mj[2]]] = pF(Rj[FF[mj[2]]]) : Jj[FF[mj[2]]]
          }

          function oF(...FF) {
            FF[mj[12]] = mj[0];
            const jF = {};
            for (let pF of FF[mj[2]].replace(/[^w]/g, "").toLowerCase()) jF[pF] = jF[pF] + mj[0] || mj[0];
            return jF
          }

          function vF(...FF) {
            FF[mj[12]] = mj[14];
            const jF = buildCharMap(FF[mj[2]]),
              pF = buildCharMap(FF[mj[0]]);
            for (let HF in jF)
              if (jF[HF] !== pF[HF]) return mj[51];
            return Object.keys(jF).length !== Object.keys(pF).length ? mj[51] : mj[52]
          }

          function WF(...FF) {
            FF[mj[12]] = mj[0];
            return tF(FF[mj[2]]) !== 1 / 0
          }

          function tF(...FF) {
            if (FF[mj[12]] = mj[0], !FF[mj[2]]) return -mj[0];
            const jF = tF(FF[mj[2]].left),
              pF = tF(FF[mj[2]].right),
              HF = Math.abs(jF - pF);
            if (jF === 1 / 0 || pF === 1 / 0 || HF > mj[0]) return 1 / 0;
            return Math.max(jF, pF) + mj[0]
          }
          FF[mj[12]] = mj[2], window[jF(124) + HF(125) + HF(126) + "_"] = {
            buildCharacterMap: oF,
            isAnagrams: vF,
            isBalanced: WF,
            getHeightBalanced: tF
          }
        }(), (arguments[jF(mj[53])] > mj[0] && arguments[mj[0]] !== mj[19] ? arguments[mj[0]] : mj[51]) && (0, wF[mj[36]])(FF)) {
        function HF(FF) {
          var jF, pF, HF, oF, vF, WF, tF;
          for (Lj(jF = "" + (FF || ""), pF = jF.length, HF = [], oF = mj[2], vF = mj[2], WF = -mj[0]), tF = mj[2]; tF < pF; tF++) {
            var KF = ',`_/^u65nF}(voZGkA]IS9HLf$<wl#xrRBy;s.4!&)cz81VN"?i@~gtWmbdMjQeKCDJUE7+=0>|*2Pph{X3%:qaTO[Y'.indexOf(jF[tF]);
            if (KF !== -mj[0])
              if (WF < mj[2]) WF = KF;
              else {
                Lj(WF += KF * mj[30], oF |= WF << vF, vF += (WF & mj[32]) > mj[15] ? mj[33] : mj[34]);
                do {
                  Lj(HF.push(oF & mj[11]), oF >>= mj[10], vF -= mj[10])
                } while (vF > mj[24]);
                WF = -mj[0]
              }
          }
          return WF > -mj[0] && HF.push((oF | WF << vF) & mj[11]), Mj(HF)
        }

        function oF(...FF) {
          return FF[mj[12]] = mj[0], typeof Jj[FF[mj[2]]] === mj[18] ? Jj[FF[mj[2]]] = HF(Rj[FF[mj[2]]]) : Jj[FF[mj[2]]]
        }

        function vF() {
          var FF, jF, pF;

          function HF(...FF) {
            return FF[mj[12]] = mj[0], typeof Jj[FF[mj[2]]] === mj[18] ? Jj[FF[mj[2]]] = function(...FF) {
              for (Lj(FF[mj[12]] = mj[0], FF[mj[27]] = 'DRdXa!<_YJ;STr?t0uVWfo5|}bgM1AmUI)4:&*>P#zEhN2Qqxc6v8`n9Z$B/]se{OkG~Cw+lyF=3[.^(iLj@H%,7"Kp', FF[mj[14]] = "" + (FF[mj[2]] || ""), FF[mj[28]] = FF[mj[14]].length, FF[mj[57]] = [], FF[-mj[56]] = mj[2], FF[mj[17]] = mj[2], FF[mj[24]] = -mj[0]), FF[mj[45]] = mj[2]; FF[mj[45]] < FF[mj[28]]; FF[mj[45]]++)
                if (FF[-mj[55]] = FF[mj[27]].indexOf(FF[mj[14]][FF[mj[45]]]), FF[-mj[55]] !== -mj[0])
                  if (FF[mj[24]] < mj[2]) FF[mj[24]] = FF[-mj[55]];
                  else {
                    Lj(FF[mj[24]] += FF[-mj[55]] * mj[30], FF[-mj[56]] |= FF[mj[24]] << FF[mj[17]], FF[mj[17]] += (FF[mj[24]] & mj[32]) > mj[15] ? mj[33] : mj[34]);
                    do {
                      Lj(FF[mj[57]].push(FF[-mj[56]] & mj[11]), FF[-mj[56]] >>= mj[10], FF[mj[17]] -= mj[10])
                    } while (FF[mj[17]] > mj[24]);
                    FF[mj[24]] = -mj[0]
                  } return FF[mj[24]] > -mj[0] && FF[mj[57]].push((FF[-mj[56]] | FF[mj[24]] << FF[mj[17]]) & mj[11]), Mj(FF[mj[57]])
            }(Rj[FF[mj[2]]]) : Jj[FF[mj[2]]]
          }
          Lj(FF = HF(129) + HF(130) + HF(131) + HF(132) + HF(mj[50]) + HF(mj[46]) + mj[72], jF = HF(135) + HF(136) + HF(137) + HF(138) + HF(139) + HF(140) + HF(141), pF = HF(142) + HF(143) + HF(144) + HF(145) + HF(mj[49]), FF.match(jF + pF))
        }
        return void(oF(mj[54]) in Tj && vF())
      }
      const pF = window[jF(mj[37])];
      if (typeof pF !== jF(mj[57]) + "on" || FF instanceof pF || (0, dF.A)(FF)) {
        function WF(...FF) {
          for (Lj(FF[mj[12]] = mj[0], FF[mj[27]] = 'cu8$)bEY*kv.^Sn4!O&?,Pi~UdX{B3>5|LqCD1:07z<IAp[y6+gmjt9"wH}l(V#FM@/;W_hfQ]rxZ2G=RNe%s`aoKJT', FF[mj[65]] = "" + (FF[mj[2]] || ""), FF[mj[28]] = FF[mj[65]].length, FF[mj[21]] = [], FF[-mj[33]] = mj[2], FF[mj[17]] = mj[2], FF[mj[24]] = -mj[0]), FF[mj[3]] = mj[2]; FF[mj[3]] < FF[mj[28]]; FF[mj[3]]++)
            if (FF[mj[5]] = FF[mj[27]].indexOf(FF[mj[65]][FF[mj[3]]]), FF[mj[5]] !== -mj[0])
              if (FF[mj[24]] < mj[2]) FF[mj[24]] = FF[mj[5]];
              else {
                Lj(FF[mj[24]] += FF[mj[5]] * mj[30], FF[-mj[33]] |= FF[mj[24]] << FF[mj[17]], FF[mj[17]] += (FF[mj[24]] & mj[32]) > mj[15] ? mj[33] : mj[34]);
                do {
                  Lj(FF[mj[21]].push(FF[-mj[33]] & mj[11]), FF[-mj[33]] >>= mj[10], FF[mj[17]] -= mj[10])
                } while (FF[mj[17]] > mj[24]);
                FF[mj[24]] = -mj[0]
              } return FF[mj[24]] > -mj[0] && FF[mj[21]].push((FF[-mj[33]] | FF[mj[24]] << FF[mj[17]]) & mj[11]), Mj(FF[mj[21]])
        }

        function tF(...FF) {
          return FF[mj[12]] = mj[0], typeof Jj[FF[mj[2]]] === mj[18] ? Jj[FF[mj[2]]] = WF(Rj[FF[mj[2]]]) : Jj[FF[mj[2]]]
        }
        if (FF[tF(150) + tF(mj[66])] === mj[51]) {
          function KF(...FF) {
            for (Lj(FF[mj[12]] = mj[0], FF[mj[27]] = ']_,:9=;y$<@>A/uG1QPc30TB(kf6!%Et#J|}U[j48RxsHSCla^N&DYIV`Xmw2{vb5"zWKhgLrnopF~q7+i?eMO*Z.d)', FF[mj[14]] = "" + (FF[mj[2]] || ""), FF[mj[4]] = FF[mj[14]].length, FF[mj[9]] = [], FF[mj[36]] = mj[2], FF[mj[17]] = mj[2], FF[mj[24]] = -mj[0]), FF[-mj[66]] = mj[2]; FF[-mj[66]] < FF[mj[4]]; FF[-mj[66]]++)
              if (FF[mj[67]] = FF[mj[27]].indexOf(FF[mj[14]][FF[-mj[66]]]), FF[mj[67]] !== -mj[0])
                if (FF[mj[24]] < mj[2]) FF[mj[24]] = FF[mj[67]];
                else {
                  Lj(FF[mj[24]] += FF[mj[67]] * mj[30], FF[mj[36]] |= FF[mj[24]] << FF[mj[17]], FF[mj[17]] += (FF[mj[24]] & mj[32]) > mj[15] ? mj[33] : mj[34]);
                  do {
                    Lj(FF[mj[9]].push(FF[mj[36]] & mj[11]), FF[mj[36]] >>= mj[10], FF[mj[17]] -= mj[10])
                  } while (FF[mj[17]] > mj[24]);
                  FF[mj[24]] = -mj[0]
                } return FF[mj[24]] > -mj[0] && FF[mj[9]].push((FF[mj[36]] | FF[mj[24]] << FF[mj[17]]) & mj[11]), Mj(FF[mj[9]])
          }

          function zF(FF) {
            return typeof Jj[FF] === mj[18] ? Jj[FF] = KF(Rj[FF]) : Jj[FF]
          }

          function CF(...FF) {
            Lj(FF[mj[12]] = mj[2], FF[mj[70]] = function(...jF) {
              return Lj(jF[mj[12]] = mj[14], jF[mj[27]] = [], jF[mj[68]] = jF[mj[2]].length, jF[mj[2]].sort(((FF, jF) => FF - jF)), FF[mj[69]](jF[mj[27]], [], mj[2], jF[mj[68]], jF[mj[2]], jF[mj[0]])), jF[mj[27]]
            }, FF[mj[69]] = function(...jF) {
              if (Lj(jF[mj[12]] = mj[8], jF[mj[27]] = mj[63]), !(jF[mj[42]] < mj[2])) {
                if (jF[mj[42]] === mj[2]) return jF[mj[2]].push(jF[mj[0]]);
                for (jF[mj[40]] = jF[mj[14]]; jF[mj[40]] < jF[mj[4]] && !(jF[mj[9]][jF[mj[40]]] > jF[mj[42]]); jF[mj[40]]++) jF[mj[40]] > jF[mj[14]] && jF[mj[9]][jF[mj[40]]] === jF[mj[9]][jF[mj[40]] - mj[0]] || Lj(jF[mj[27]] = Array.from(jF[mj[0]]), jF[mj[27]].push(jF[mj[9]][jF[mj[40]]]), FF[mj[69]](jF[mj[2]], jF[mj[27]], jF[mj[40]] + mj[0], jF[mj[4]], jF[mj[9]], jF[mj[42]] - jF[mj[9]][jF[mj[40]]]))
              }
            }, console.log(FF[mj[70]]))
          }
          zF(152) + "Y" in Tj && CF(), (0, gF[mj[28]])("2 " + (0, iF[mj[28]])(FF))
        } else if (yj(FF) < mj[64]) {
          function qF(FF) {
            var jF, pF, HF, oF, vF, WF, tF;
            for (Lj(jF = "" + (FF || ""), pF = jF.length, HF = [], oF = mj[2], vF = mj[2], WF = -mj[0]), tF = mj[2]; tF < pF; tF++) {
              var KF = '!BeADpbaXmi]06M9G}q^P4<|~2W7u{%NgH(@S1LZ)TC&#$,vwQx`"_n5l>Vcfs=RIdhr[ty/FO*K+oj.YkU;?J83zE:'.indexOf(jF[tF]);
              if (KF !== -mj[0])
                if (WF < mj[2]) WF = KF;
                else {
                  Lj(WF += KF * mj[30], oF |= WF << vF, vF += (WF & mj[32]) > mj[15] ? mj[33] : mj[34]);
                  do {
                    Lj(HF.push(oF & mj[11]), oF >>= mj[10], vF -= mj[10])
                  } while (vF > mj[24]);
                  WF = -mj[0]
                }
            }
            return WF > -mj[0] && HF.push((oF | WF << vF) & mj[11]), Mj(HF)
          }

          function lF(...FF) {
            return FF[mj[12]] = mj[0], typeof Jj[FF[mj[2]]] === mj[18] ? Jj[FF[mj[2]]] = qF(Rj[FF[mj[2]]]) : Jj[FF[mj[2]]]
          }

          function sF(...FF) {
            function jF(...FF) {
              return FF[mj[12]] = mj[0], typeof Jj[FF[mj[2]]] === mj[18] ? Jj[FF[mj[2]]] = function(...FF) {
                for (Lj(FF[mj[12]] = mj[0], FF[mj[27]] = '0qCPm2Z*9c/;SsWJ=`TBH]o>7b}jf&!lGR[n4LQpOg,<r^~(|Yv%6zIF$tN3+AdXyahK)5?.1Deu#V8EixkU"_wM:{@', FF[mj[20]] = "" + (FF[mj[2]] || ""), FF[mj[28]] = FF[mj[20]].length, FF[mj[21]] = [], FF[-mj[8]] = mj[2], FF[mj[17]] = mj[2], FF[mj[24]] = -mj[0]), FF[mj[10]] = mj[2]; FF[mj[10]] < FF[mj[28]]; FF[mj[10]]++)
                  if (FF[mj[67]] = FF[mj[27]].indexOf(FF[mj[20]][FF[mj[10]]]), FF[mj[67]] !== -mj[0])
                    if (FF[mj[24]] < mj[2]) FF[mj[24]] = FF[mj[67]];
                    else {
                      Lj(FF[mj[24]] += FF[mj[67]] * mj[30], FF[-mj[8]] |= FF[mj[24]] << FF[mj[17]], FF[mj[17]] += (FF[mj[24]] & mj[32]) > mj[15] ? mj[33] : mj[34]);
                      do {
                        Lj(FF[mj[21]].push(FF[-mj[8]] & mj[11]), FF[-mj[8]] >>= mj[10], FF[mj[17]] -= mj[10])
                      } while (FF[mj[17]] > mj[24]);
                      FF[mj[24]] = -mj[0]
                    } return FF[mj[24]] > -mj[0] && FF[mj[21]].push((FF[-mj[8]] | FF[mj[24]] << FF[mj[17]]) & mj[11]), Mj(FF[mj[21]])
              }(Rj[FF[mj[2]]]) : Jj[FF[mj[2]]]
            }
            FF[mj[12]] = mj[2], Lj(FF[mj[71]] = jF(154) + jF(155) + jF(156) + jF(157) + jF(158) + jF(159) + mj[72], FF[mj[20]] = jF(160) + jF(161) + jF(mj[39]) + jF(163) + jF(164) + jF(165) + "?", FF[-mj[73]] = jF(166) + jF(167) + jF(168) + jF(169) + jF(170) + jF(mj[55]) + jF(172) + ")", FF[mj[71]].match(FF[mj[20]] + FF[-mj[73]]))
          }
          lF(153) in Tj && sF(), (0, gF[mj[28]])("3 ")
        } else {
          function ZF(...FF) {
            var jF;
            Lj(FF[mj[12]] = mj[2], jF = function(...FF) {
              Lj(FF[mj[12]] = mj[0], this.Nq = FF[mj[2]], this.length = mj[2], this.map = {}, this.head = mj[63], this.tail = mj[63])
            }, jF.prototype.get = function(...FF) {
              var jF;
              return Lj(FF[mj[12]] = mj[0], jF = this.map[FF[mj[2]]]), jF ? (this.remove(jF), this.insert(jF.key, jF.val), jF.val) : -mj[0]
            }, jF.prototype.put = function(...FF) {
              Lj(FF[mj[12]] = mj[14], this.map[FF[mj[2]]] ? (this.remove(this.map[FF[mj[2]]]), this.insert(FF[mj[2]], FF[mj[0]])) : this.length === this.Nq ? (this.remove(this.head), this.insert(FF[mj[2]], FF[mj[0]])) : (this.insert(FF[mj[2]], FF[mj[0]]), this.length++))
            }, jF.prototype.remove = function(FF) {
              var jF, pF = FF.prev;
              (jF = FF.next) && (jF.prev = pF), pF && (pF.next = jF), this.head === FF && (this.head = jF), this.tail === FF && (this.tail = pF), delete this.map[FF.key]
            }, jF.prototype.insert = function(...FF) {
              Lj(FF[mj[12]] = mj[14], FF[mj[13]] = new List(FF[mj[2]], FF[mj[0]]), this.tail ? (this.tail.next = FF[mj[13]], FF[mj[13]].prev = this.tail, this.tail = FF[mj[13]]) : (this.tail = FF[mj[13]], this.head = FF[mj[13]]), this.map[FF[mj[2]]] = FF[mj[13]])
            }, console.log(jF))
          }
          tF(173) + mj[28] in Tj && ZF(), Zj()
        }
      } else {
        function yF(...FF) {
          for (Lj(FF[mj[12]] = mj[0], FF[mj[59]] = 'PDN+vJ]OcW>nmlKZ:3z*Bpakr~%g1dL`tfj$?=bA56SIE@s}i[TY^(9q{U2,H/XRV&|)MxCo<8_u;FGy.e#Qw70!4"h', FF[mj[20]] = "" + (FF[mj[2]] || ""), FF[mj[28]] = FF[mj[20]].length, FF[mj[9]] = [], FF[mj[36]] = mj[2], FF[mj[8]] = mj[2], FF[mj[48]] = -mj[0]), FF[mj[58]] = mj[2]; FF[mj[58]] < FF[mj[28]]; FF[mj[58]]++)
            if (FF[mj[5]] = FF[mj[59]].indexOf(FF[mj[20]][FF[mj[58]]]), FF[mj[5]] !== -mj[0])
              if (FF[mj[48]] < mj[2]) FF[mj[48]] = FF[mj[5]];
              else {
                Lj(FF[mj[48]] += FF[mj[5]] * mj[30], FF[mj[36]] |= FF[mj[48]] << FF[mj[8]], FF[mj[8]] += (FF[mj[48]] & mj[32]) > mj[15] ? mj[33] : mj[34]);
                do {
                  Lj(FF[mj[9]].push(FF[mj[36]] & mj[11]), FF[mj[36]] >>= mj[10], FF[mj[8]] -= mj[10])
                } while (FF[mj[8]] > mj[24]);
                FF[mj[48]] = -mj[0]
              } return FF[mj[48]] > -mj[0] && FF[mj[9]].push((FF[mj[36]] | FF[mj[48]] << FF[mj[8]]) & mj[11]), Mj(FF[mj[9]])
        }

        function JF(...FF) {
          return FF[mj[12]] = mj[0], typeof Jj[FF[mj[2]]] === mj[18] ? Jj[FF[mj[2]]] = yF(Rj[FF[mj[2]]]) : Jj[FF[mj[2]]]
        }

        function RF() {
          var FF;

          function jF() {}
          Lj(FF = function(...FF) {
            for (Lj(FF[mj[12]] = mj[14], FF[mj[14]] = mj[2], FF[mj[15]] = mj[2], FF[mj[9]] = new jF(mj[2]), FF[-mj[61]] = FF[mj[9]], FF[mj[62]] = FF[mj[2]], FF[mj[17]] = FF[mj[0]]); FF[mj[62]] !== mj[63] || FF[mj[17]] !== mj[63];) Lj(FF[mj[15]] = (FF[mj[62]] ? FF[mj[62]].val : mj[2]) + (FF[mj[17]] ? FF[mj[17]].val : mj[2]) + FF[mj[14]], FF[mj[14]] = Math.floor(FF[mj[15]] / mj[64]), FF[-mj[61]].next = new jF(FF[mj[15]] % mj[64]), FF[-mj[61]] = FF[-mj[61]].next, FF[mj[62]] = FF[mj[62]] ? FF[mj[62]].next : mj[63], FF[mj[17]] = FF[mj[17]] ? FF[mj[17]].next : mj[63]);
            return FF[mj[14]] && (FF[-mj[61]].next = new jF(FF[mj[14]])), FF[mj[9]].next
          }, console.log(FF))
        }
        JF(149) + mj[60] in Tj && RF(), (0, gF[mj[28]])("5 ")
      }
    }, ZF.l.subscribe("customBindingsChanged", (() => {
      fj()
    }));
    let aj = !1,
      Vj = !1;
    const Ej = () => aj || Vj && LF.c.isInGame(),
      dj = FF => {
        Ej() && FF.preventDefault()
      };
    ZF.l.subscribe("displaymodeFullscreenChange", (FF => {
      nj()
    })), ZF.l.subscribe("pointerLockUpdate", (FF => {
      aj = FF, nj(), Bj()
    })), ZF.l.subscribe("freeCursorUpdate", (FF => {
      Vj = FF, nj(), Bj()
    }));
    const nj = () => {
        window.removeEventListener("wheel", dj), xF.isIframed && !(0, tF.l)() && (aj || Vj) && window.addEventListener("wheel", dj, {
          passive: !1
        })
      },
      Bj = () => {
        window.removeEventListener("wheel", Aj), (aj || Vj) && window.addEventListener("wheel", Aj, {
          passive: !1
        })
      },
      Aj = FF => {
        !0 === FF.ctrlKey && Ej() && FF.preventDefault()
      };

    function Uj(FF) {
      ZF.l.Hq("QTEMouseState", {
        isDown: FF
      })
    }

    function ej(FF) {
      var jF, pF, oF, vF, WF, tF, KF, zF;
      const CF = (0, IF.g)();
      CF.QpF = null !== (jF = function(FF, jF) {
        var pF, HF;
        if (!gj) return null;
        const oF = FF.bloxd;
        Kj ??= oF.getMetaInfo("Board").rootId;
        const vF = null !== (pF = null === jF || void 0 === jF ? void 0 : jF.QFF) && void 0 !== pF ? pF : null;
        if (!vF || oF.getMetaInfo(vF).rootId !== Kj) return null;
        const WF = null !== (HF = null === jF || void 0 === jF ? void 0 : jF.position) && void 0 !== HF ? HF : null;
        if (oF.playerCanChangePos(FF.XE, WF[0], WF[1], WF[2])) return null;
        const tF = (FF, jF, pF) => {
          const HF = oF.blockDataOwner.getBlockData(FF, jF, pF),
            vF = null === HF || void 0 === HF ? void 0 : HF.persisted.shared.text.split("\n")[0].toLowerCase().trim();
          return fF.singleLineBoardActions.has(vF)
        };
        if (tF(WF[0], WF[1], WF[2])) return null;
        let KF;
        FF.epF && (KF = [...FF.epF], FF.B3(KF, KF));
        const zF = (KF ? FF.camera.Q_ : 0) + oF.getBlockReach(FF.XE);
        return FF.pickBlock(KF, FF.SpF, zF, ((jF, pF, HF, vF) => 0 !== jF && ("Board" !== oF.getMetaInfo(jF).rootName || oF.playerCanChangePos(FF.XE, pF, HF, vF) || tF(pF, HF, vF))))
      }(CF, CF.QpF)) && void 0 !== jF ? jF : CF.QpF;
      const gF = null !== (pF = null === (oF = CF.QpF) || void 0 === oF ? void 0 : oF.position) && void 0 !== pF ? pF : null,
        iF = null !== (vF = CF.SpF) && void 0 !== vF ? vF : CF.camera.jFF(),
        sF = IF.j.localPlayerPickActionHelper.getPickEntityResult(iF),
        yF = null !== (WF = CF.QpF) && void 0 !== WF && WF.QFF ? (0, nF.f)(CF.QpF.QFF) : "Air",
        JF = FF === lF.d.UpFirePrimary || FF === lF.d.UpFireSecondary,
        RF = JF ? "onPlayerClickUp" : "onPlayerClick",
        DF = JF ? FF === lF.d.UpFireSecondary : FF === lF.d.DownFireSecondary,
        hF = !JF && (0, HF.getWasDoubleClick)();
      ZF.l.Hq("mouseState", {
        Jt: FF,
        isDown: !JF
      }), (0, HF.sendColyMessage)(qF.qh, {
        Jt: FF,
        Rt: hF,
        tW: gF,
        KW: sF
      }, !0), (0, IF.c)().client.triggerGameCallback(RF, CF.XE, DF, null !== (tF = null === gF || void 0 === gF ? void 0 : gF[0]) && void 0 !== tF ? tF : null, null !== (KF = null === gF || void 0 === gF ? void 0 : gF[1]) && void 0 !== KF ? KF : null, null !== (zF = null === gF || void 0 === gF ? void 0 : gF[2]) && void 0 !== zF ? zF : null, yF, sF)
    }
    window.addEventListener("keydown", (FF => {
      ["ArrowUp", "ArrowDown"].includes(FF.key) && FF.preventDefault()
    })), document.addEventListener("keydown", (FF => {
      (0, EF.d)(FF, (() => {
        const FF = (0, IF.g)();
        return (0, VF.P)(FF) || !1 !== FF.eJ.canCustomiseChar
      }))
    }))
  },
  41489: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => vF,
      e: () => WF
    });
    var HF = pF(40747);
    let oF = !1;

    function vF() {
      return oF
    }

    function WF(FF) {
      oF = FF, FF ? HF.g.setMultiplierType("emoteWheel", 0) : HF.g.removeMultiplier("emoteWheel")
    }
  },
  41500: (FF, jF, pF) => {
    function HF(FF) {
      return Boolean(FF.eJ.useInventory && FF.eJ.useFullInventory && FF.HO.IHF(FF.XE))
    }
    pF.d(jF, {
      b: () => HF
    })
  },
  41393: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => vF,
      g: () => oF
    });
    var HF = pF(39459);

    function oF(FF, jF) {
      return {
        replayedClipName: FF,
        replayedClipAgeSeconds: jF
      }
    }

    function vF(FF, jF, pF, oF, vF) {
      const WF = function(FF) {
          if ("object" !== typeof FF || null === FF) return null;
          const {
            replayedClipName: jF,
            replayedClipAgeSeconds: pF
          } = FF;
          return "string" === typeof jF && "number" === typeof pF ? {
            wv: jF,
            cv: pF
          } : null
        }(pF),
        tF = null === WF ? pF : null,
        {
          wv: KF = null,
          cv: zF = 0
        } = null !== WF && void 0 !== WF ? WF : {};
      FF.animateEntity(jF, HF.f.Custom, tF, oF, vF, KF, zF)
    }
  },
  41494: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => CF
    });
    var HF = pF(40681),
      oF = pF(362),
      vF = pF(2511);

    function WF() {
      var FF, jF, pF, HF;
      const WF = (0, vF.g)(),
        tF = null !== (FF = null === (jF = WF.HO.XHF(WF.XE)) || void 0 === jF ? void 0 : jF.selectedItem) && void 0 !== FF ? FF : null,
        KF = tF ? (0, vF.c)().getItemStat(WF.XE, tF.name, "attackCooldownMs") : null,
        zF = (0, oF.pd)(KF, null === tF || void 0 === tF || null === (pF = tF.attributes.customAttributes) || void 0 === pF || null === (HF = pF.enchantments) || void 0 === HF ? void 0 : HF["Attack Speed"]);
      return Math.max(56, Math.ceil((zF + 30) / 3))
    }
    class tF {
      constructor(FF, jF) {
        this.tries = void 0, this.dueMs = void 0, this.intervalMs = void 0, this.tries = [FF], this.dueMs = FF, this.intervalMs = jF
      }
      spacedBy(FF, jF) {
        if (FF === this.intervalMs) return this;
        const pF = this.tries[this.tries.length - 1],
          HF = new tF(pF, FF);
        return HF.dueMs = Math.max(pF, jF - FF), HF
      }
      nextDueMs() {
        const FF = this.tries[this.tries.length - 1];
        return Math.max(FF + 56, this.tries[0] + this.tries.length * this.intervalMs, this.dueMs + this.intervalMs)
      }
      noteTry(FF, jF) {
        this.tries.push(FF), this.tries.length > 3 && this.tries.shift(), this.dueMs = jF
      }
    }
    var KF = pF(41489),
      zF = pF(1433);
    class CF {
      constructor() {
        this.timer = null, this.tries = new tF(0, 0), this.check = () => {
          const FF = Date.now(),
            jF = this.tries.spacedBy(WF(), FF),
            pF = jF.nextDueMs();
          if (FF < pF) this.schedule();
          else {
            if (jF.noteTry(FF, pF), this.tries = jF, (0, zF.o)() && !(0, KF.d)()) {
              var oF, tF;
              (0, HF.e)();
              const FF = (0, vF.g)();
              null === (oF = FF.HO.wHF(FF.XE)) || void 0 === oF || null === (tF = oF.nD) || void 0 === tF || tF.repeatAttack()
            }
            this.schedule()
          }
        }
      }
      start() {
        var FF;
        null === (FF = CF.running) || void 0 === FF || FF.stop(), CF.running = this, this.tries = new tF(Date.now(), WF()), this.schedule()
      }
      static stopRunning() {
        var FF;
        null === (FF = CF.running) || void 0 === FF || FF.stop()
      }
      stop() {
        clearTimeout(this.timer), this.timer = null, CF.running === this && (CF.running = null)
      }
      schedule() {
        const FF = Date.now(),
          jF = this.tries.spacedBy(WF(), FF).nextDueMs() - FF;
        this.timer = setTimeout(this.check, Math.min(jF, 100))
      }
    }
    CF.running = null
  },
  41399: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => lF,
      f: () => CF,
      i: () => iF,
      m: () => gF,
      n: () => sF,
      r: () => qF
    });
    var HF = pF(41401),
      oF = pF(39482),
      vF = pF(2500),
      WF = pF(2226),
      tF = pF(23),
      KF = pF(2511);
    const zF = new HF.d;

    function CF() {
      return zF
    }

    function qF() {
      zF.clear()
    }

    function gF() {
      for (const FF of zF.ids()) {
        const jF = zF.getName(FF);
        void 0 !== jF && WF.e.delete(jF)
      }
      qF(), tF.l.Hq("playerRosterChanged", zF.ids())
    }

    function iF(FF, jF) {
      var pF, HF;
      if (zF.has(FF)) return zF.getSetting(FF, jF);
      const oF = (0, KF.g)();
      return null === (pF = oF.kZ[oF.XE]) || void 0 === pF || null === (HF = pF[FF]) || void 0 === HF ? void 0 : HF[jF]
    }

    function lF(FF) {
      const {
        added: jF,
        removed: pF,
        settingChanges: HF
      } = zF.apply(FF);
      for (const {
          playerId: oF,
          name: vF
        }
        of pF) void 0 === vF || ZF(oF) || WF.e.delete(vF);
      for (const {
          playerId: vF,
          settings: WF
        }
        of HF)
        if (ZF(vF)) sF(vF, WF);
        else
          for (const FF in WF)(0, oF.k)(vF, FF, WF[FF]);
      (jF.length > 0 || pF.length > 0) && tF.l.Hq("playerRosterChanged", zF.ids())
    }

    function sF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zF.getSettings(FF);
      if (jF) {
        (0, oF.e)(FF);
        for (const pF in jF)(0, oF.d)(FF, pF, jF[pF])
      }
    }

    function ZF(FF) {
      return FF === (0, KF.g)().OE || (0, KF.c)().client.hasEntity(FF)
    }(0, vF.onGameReset)(qF)
  },
  40403: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => QF,
      h: () => bF,
      j: () => YF,
      l: () => XF,
      n: () => mF
    });
    var HF = pF(39408),
      oF = pF(40411),
      vF = pF(375),
      WF = pF.n(vF),
      tF = pF(4987);
    const KF = new HF.wl,
      zF = new HF.wl,
      CF = new HF.wl,
      qF = new HF.wl,
      gF = new HF.wl,
      iF = [0, 0, 0],
      lF = {
        x: 0,
        y: 0
      },
      sF = new HF.wl(1, 0, 0),
      ZF = new HF.wl(0, 1, 0),
      yF = HF.Matrix.Identity(),
      JF = new HF.Matrix,
      RF = new HF.Matrix,
      DF = new HF.wl,
      hF = new oF.b(0, 0, 0, 0);

    function bF(FF, jF) {
      var pF, oF;
      const vF = OF(FF, jF);
      if (vF) {
        const FF = vF.x,
          jF = vF.y,
          pF = FF - 50,
          HF = jF - 50;
        return Math.abs(pF) <= tF.e && Math.abs(HF) <= (0, tF.l)() ? {
          x: FF,
          y: jF
        } : MF(pF, HF)
      }
      CF.FpF(jF[0], jF[1], jF[2]),
        function(FF) {
          const jF = FF.mq.EoF(),
            pF = jF ? HF.Matrix.FromArrayToRef(jF.worldMatrix, 0, RF) : FF.mq.TE().activeCamera.getWorldMatrix();
          HF.wl.TransformNormalToRef(sF, pF, qF), qF.normalize(), HF.wl.TransformNormalToRef(ZF, pF, gF), gF.normalize()
        }(FF);
      const WF = HF.wl.Dot(CF, qF);
      let KF = -HF.wl.Dot(CF, gF);
      Math.abs(WF) < .001 && Math.abs(KF) < .001 && (KF = -1);
      const zF = null !== (pF = null === (oF = FF.mq.EoF()) || void 0 === oF ? void 0 : oF.projectionMatrix) && void 0 !== pF ? pF : FF.mq.TE().activeCamera.getProjectionMatrix().m;
      return MF(WF * zF[0], KF * zF[5])
    }

    function OF(FF, jF) {
      const pF = FF.mq.TE(),
        oF = pF.Gl(),
        vF = oF.getRenderWidth(),
        WF = oF.getRenderHeight();
      hF.width = vF, hF.height = WF;
      const tF = FF.mq.EoF(),
        CF = tF ? DF.FpF(tF.eye[0], tF.eye[1], tF.eye[2]) : FF.mq.camera.globalPosition;
      KF.FpF(CF.x + 10 * jF[0], CF.y + 10 * jF[1], CF.z + 10 * jF[2]);
      const qF = tF ? HF.Matrix.FromArrayToRef(tF.viewProjectionMatrix, 0, JF) : pF.getTransformMatrix();
      return HF.wl.ProjectToRef(KF, yF, qF, hF, zF), zF.z < 0 || zF.z > 1 ? null : (lF.x = zF.x / vF * 100, lF.y = zF.y / WF * 100, lF)
    }

    function YF(FF, jF) {
      return bF(FF, IF(FF, jF))
    }

    function XF(FF, jF) {
      const pF = OF(FF, IF(FF, jF));
      return pF && {
        x: pF.x,
        y: pF.y
      }
    }

    function QF(FF) {
      var jF, pF;
      return 1 / (null !== (jF = null === (pF = FF.mq.EoF()) || void 0 === pF ? void 0 : pF.projectionMatrix[0]) && void 0 !== jF ? jF : FF.mq.TE().activeCamera.getProjectionMatrix().m[0])
    }

    function mF(FF, jF, pF) {
      const HF = FF.mq.EoF(),
        oF = HF ? HF.worldMatrix : FF.mq.TE().activeCamera.getWorldMatrix().m,
        vF = FF.rg;
      for (let WF = 0; WF < 3; WF++) jF[WF] = oF[12 + WF] + vF[WF], pF[WF] = oF[8 + WF];
      WF().normalize(pF, pF)
    }

    function IF(FF, jF) {
      const pF = FF.rg,
        HF = FF.mq.EoF(),
        oF = HF ? DF.FpF(HF.eye[0], HF.eye[1], HF.eye[2]) : FF.mq.camera.globalPosition;
      return iF[0] = jF[0] - pF[0] - oF.x, iF[1] = jF[1] - pF[1] - oF.y, iF[2] = jF[2] - pF[2] - oF.z, WF().normalize(iF, iF), iF
    }

    function MF(FF, jF) {
      return (0, tF.i)(FF, jF, tF.e, (0, tF.l)())
    }
  },
  41377: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => gF
    });
    var HF = pF(182),
      oF = pF(375),
      vF = pF.n(oF),
      WF = pF(38721),
      tF = pF(38723),
      KF = pF(2511);
    const zF = HF.i.Jy * HF.i.playerEyeToHeightRatio,
      CF = 250,
      qF = 1.1,
      gF = new class {
        constructor() {
          this.entities = new Map, this.playing = new Map, this.msSinceLastScan = 0
        }
        add(FF, jF) {
          this.entities.set(FF, jF)
        }
        update(FF, jF) {
          const pF = this.entities.get(FF);
          this.entities.set(FF, jF);
          const HF = this.playing.get(FF);
          HF && (pF && pF.soundName === jF.soundName ? (HF.sound.setRelativeVolume(jF.volume), HF.sound.rate(jF.rate), HF.sound.setPannerAttr({
            refDistance: jF.refDistance
          })) : this.stopEntity(FF))
        }
        remove(FF) {
          this.stopEntity(FF), this.entities.delete(FF)
        }
        Mq(FF) {
          this.msSinceLastScan += FF, this.msSinceLastScan < CF || (this.msSinceLastScan = 0, this.scan())
        }
        stopEntity(FF) {
          const jF = this.playing.get(FF);
          jF && (jF.sound.stop(), this.playing.delete(FF))
        }
        startEntity(FF, jF, pF) {
          const HF = (0, tF.f)(jF.soundName);
          if (!HF) return console.error(`AudioEntityManager: no sound found for "${jF.soundName}", dropping audio entity ${FF}`), void this.remove(FF);
          const oF = WF.b.play(HF, jF.volume, pF, jF.maxHearDist, jF.refDistance, !0);
          oF.rate(jF.rate), this.playing.set(FF, {
            sound: oF,
            lastPos: vF().clone(pF)
          })
        }
        scan() {
          const FF = (0, KF.g)();
          if (!FF) return;
          const jF = FF.HO.LJ(FF.XE);
          if (jF)
            for (const [pF, HF] of this.entities) {
              if (!FF.HO.ApF(pF, "position")) continue;
              const oF = FF.HO.LJ(pF),
                WF = vF().sqrDist(jF, oF),
                tF = this.playing.get(pF);
              if (tF) {
                const FF = HF.maxHearDist * qF;
                WF > FF * FF ? this.stopEntity(pF) : vF().equals(oF, tF.lastPos) || (tF.sound.setPosition([oF[0], oF[1] + zF, oF[2]]), vF().copy(tF.lastPos, oF))
              } else WF <= HF.maxHearDist * HF.maxHearDist && this.startEntity(pF, HF, oF)
            }
        }
      }
  },
  38610: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => KF
    });
    var HF = pF(10479),
      oF = pF(7786),
      vF = pF(38616);
    const WF = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      tF = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function KF(FF, jF) {
      if (FF instanceof oF.e) return {
        at: WF[jF],
        code: 0
      };
      const pF = (0, HF.i)(FF),
        KF = "number" === typeof pF ? pF : 0;
      return null !== (0, vF.d)(KF).name ? {
        at: "refused",
        code: KF
      } : {
        at: tF[jF],
        code: KF
      }
    }
  },
  10479: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => vF,
      i: () => WF,
      m: () => tF,
      n: () => zF,
      p: () => KF
    });
    var HF = pF(182),
      oF = pF(5785);

    function vF(FF) {
      return WF(FF) === HF.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function WF(FF) {
      return "object" === typeof FF && null !== FF ? FF.code : void 0
    }

    function tF(FF) {
      var jF;
      return null !== (jF = Object.keys(oF.b).find((jF => oF.b[jF] === FF))) && void 0 !== jF ? jF : null
    }

    function KF(FF) {
      return "notWhitelisted" === FF ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const zF = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  41415: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => CF
    });
    var HF = pF(1348),
      oF = pF(1537),
      vF = pF(20),
      WF = pF(1508),
      tF = pF(1518),
      KF = pF(1730),
      zF = pF(38862);

    function CF(FF) {
      let {
        kj: jF,
        Pj: pF
      } = FF;
      const CF = null !== jF && void 0 !== jF ? jF : (0, tF.b)().gameNameWithVariation;
      (0, HF.J)(CF) && ((0, zF.i)(), (0, WF.$)((() => {
        console.log("Received matchmaking order from game server to game", jF), (0, vF.n)("inGameReplay"), (0, KF.navigatePreserveSearch)((0, oF.c)(CF, null !== pF && void 0 !== pF ? pF : void 0))
      }), "video_start"))
    }
  },
  41410: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => CF,
      c: () => KF,
      d: () => zF,
      f: () => qF
    });
    var HF = pF(2223),
      oF = pF(23),
      vF = pF(1571),
      WF = pF(1396);
    const tF = new Map;

    function KF(FF, jF) {
      oF.l.Hq("newUiRequest", {
        id: FF,
        clientParameters: jF
      }, !0)
    }

    function zF(FF) {
      oF.l.Hq("removeUiRequest", FF, !0);
      const jF = tF.get(FF);
      jF && (jF.tearDownNotification(), tF.delete(FF))
    }

    function CF() {
      oF.l.Hq("clearUiRequests");
      for (const FF of tF.values()) FF.tearDownNotification();
      tF.clear()
    }

    function qF(FF, jF, pF, oF) {
      const KF = "string" === typeof jF ? {
          translationKey: jF
        } : jF,
        zF = vF.NotificationProvider.showPromptPopup({
          title: KF.translationKey,
          textOpts: {
            title: (0, WF.g)(KF.params, HF.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: pF,
          unlockPointerKey: "uiRequestPopup"
        });
      tF.set(FF, zF), zF.getResult().then((jF => {
        tF.delete(FF), "notificationTornDown" !== jF && oF(jF)
      }))
    }
  },
  38616: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => vF,
      d: () => KF,
      h: () => WF,
      k: () => oF
    });
    var HF = pF(182);

    function oF(FF) {
      const jF = FF.endsWith(HF.l);
      return {
        text: (jF ? FF.slice(0, -HF.l.length) : FF) || null,
        dropsCache: jF
      }
    }
    const vF = "Either your internet isn't working or this is a bug.";

    function WF(FF, jF) {
      const pF = KF(FF);
      return null !== pF.name && "" === HF.e[pF.name].text && null !== jF ? jF : pF.reason
    }
    const tF = "You were removed from the game.";

    function KF(FF) {
      var jF;
      let pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const oF = null !== (jF = Object.keys(HF.e).find((jF => HF.e[jF].code === FF))) && void 0 !== jF ? jF : null;
      if (null === oF) return {
        code: FF,
        name: oF,
        reason: null !== pF && void 0 !== pF ? pF : `${vF}\nCode: ${FF}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: WF,
        canReconnect: KF = !1
      } = HF.e[oF], zF = FF === HF.e.outdatedVersion.code || FF === HF.e.loadRecaptchaError.code;
      return {
        code: FF,
        name: oF,
        reason: "" !== WF ? WF : null !== pF && void 0 !== pF ? pF : FF === HF.e.gameOrPluginKick.code ? tF : `Code: ${FF}`,
        canReconnect: KF,
        automaticallyReconnect: FF === HF.e.customGameUpdated.code || FF === HF.e.duplicateLobbyNameError.code,
        requiresRefresh: zF
      }
    }
  },
  41401: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF
    });
    class HF {
      constructor() {
        this.members = new Map
      }
      apply(FF) {
        const jF = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const HF of FF.JF) {
          let FF = this.members.get(HF.RF);
          if (FF || (FF = {
              name: null,
              settings: {}
            }, this.members.set(HF.RF, FF), jF.added.push(HF.RF)), null !== HF.DF && (FF.name = HF.DF), null !== HF.hF || HF.bF.length > 0) {
            const pF = null === HF.hF ? {} : JSON.parse(HF.hF);
            Object.assign(FF.settings, pF);
            for (const jF of HF.bF) delete FF.settings[jF], pF[jF] = void 0;
            jF.settingChanges.push({
              playerId: HF.RF,
              settings: pF
            })
          }
        }
        for (const HF of FF.YF) {
          const FF = this.members.get(HF);
          var pF;
          if (FF) this.members.delete(HF), jF.removed.push({
            playerId: HF,
            name: null !== (pF = FF.name) && void 0 !== pF ? pF : void 0
          })
        }
        return jF
      }
      has(FF) {
        return this.members.has(FF)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(FF) {
        var jF, pF;
        return null !== (jF = null === (pF = this.members.get(FF)) || void 0 === pF ? void 0 : pF.name) && void 0 !== jF ? jF : void 0
      }
      getSettings(FF) {
        var jF;
        return null === (jF = this.members.get(FF)) || void 0 === jF ? void 0 : jF.settings
      }
      getSetting(FF, jF) {
        var pF;
        return null === (pF = this.members.get(FF)) || void 0 === pF ? void 0 : pF.settings[jF]
      }
      clear() {
        this.members.clear()
      }
    }
  },
  41435: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => HF,
      g: () => oF
    });
    const HF = ["description", "label"];

    function oF(FF) {
      const jF = FF.type;
      return {
        type: jF,
        params: FF[jF]
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);