export const id = 183;
export const ids = [183];
export const modules = {
  41204: (CC, DC, lC) => {
    function oC(CC) {
      return !(!CC.lobbyLeaderboardInfo && !CC.lobbyManage)
    }
    lC.d(DC, {
      d: () => oC
    })
  },
  41127: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => PC
    });
    var oC = lC(29),
      aC = lC(2238);

    function PC(CC) {
      let {
        taskId: DC,
        progress: lC
      } = CC;
      const oC = aC.d.get("_tasks");
      null !== oC && void 0 !== oC && oC[DC] && aC.d.apply({
        _tasks: {
          ...oC,
          [DC]: {
            ...oC[DC],
            progress: lC
          }
        }
      })
    }
    oC.h.subscribe("clientTaskProgress", (CC => {
      PC(CC)
    }))
  },
  41082: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => ol,
      e: () => Dl,
      f: () => ll
    });
    var oC = lC(2536),
      aC = lC(191),
      PC = lC(226),
      AC = lC(710),
      KC = lC(46),
      LC = lC(2551),
      vC = lC(2656),
      bC = lC(2624),
      cC = lC(1355);
    const hC = new WeakMap;
    class kC {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
          ycC: !0
        };
        this.callbacks = DC, this.options = lC, this.aaC = void 0, this.sessionId = void 0, this.Kw = [], this.icC = !1, this.uQ = !1, this.XcC = void 0, this.Cw = 0, this.oKC = 0, this.RcC = (CC, DC) => {
          if (this.uQ) return;
          const lC = Number(CC);
          this.icC ? this.EcC(lC, DC) : this.Kw.push({
            id: lC,
            payload: DC
          })
        }, this.dispose = () => {
          this.uQ || (this.uQ = !0, hC.delete(this), this.Kw.length = 0, this.XcC())
        }, this.aaC = CC, this.sessionId = CC.sessionId, hC.set(this, []), this.XcC = this.xcC()
      }
      ncC(CC) {
        this.XcC(), this.aaC = CC, this.sessionId = CC.sessionId, this.Cw = 0, this.oKC = 0, this.XcC = this.xcC()
      }
      get Hx() {
        return this.oKC
      }
      xcC() {
        const CC = this.aaC.my("*", this.RcC);
        return this.options.ycC && this.aaC.qE(this.dispose), CC
      }
      EcC(CC, DC) {
        try {
          (0, vC.yc)(CC) && (DC = (0, vC.b)(CC, bC.Yb.from(DC)));
          const lC = hC.get(this)[CC];
          if ("function" !== typeof lC) {
            if (this.callbacks.wcC) return void this.callbacks.wcC(CC, DC);
            throw new Error(`No onMessage handler registered for message id ${CC}`)
          }
          lC(DC)
        } catch (lC) {
          this.callbacks.ucC(`Error in onMessage ${CC} with payload ${JSON.stringify(DC)}`, lC)
        } finally {
          this.Cw++
        }
      }
      jcC() {
        for (const {
            id: CC,
            payload: DC
          }
          of this.Kw) {
          if (this.uQ) break;
          this.EcC(CC, DC)
        }
        this.Kw.length = 0
      }
      jT() {
        return this.uQ
      }
      ScC() {
        if (this.icC || this.uQ) throw new Error("Trying to getOnMessageRegistrationHandler after registration finished");
        return {
          my: (CC, DC) => {
            if (this.icC || this.uQ) throw new Error("Trying to call onMessage after registration finished");
            this.my(CC, DC)
          },
          finishRegistration: () => {
            if (this.uQ) throw new Error("Cannot finish message registration after disposal");
            this.icC = !0, this.jcC()
          }
        }
      }
      my(CC, DC) {
        var lC, oC;
        null === (lC = (oC = this.callbacks).BcC) || void 0 === lC || lC.call(oC);
        const aC = hC.get(this);
        for (; CC > aC.length;) aC[aC.length] = null;
        aC[CC] = DC
      }
      send(CC, DC) {
        this.scC(), (0, cC.y)(DC) ? this.aaC.bS(CC, DC) : this.aaC.send(CC, DC)
      }
      scC() {
        var CC, DC;
        (this.oKC++, 5 === QC++) && (null === (CC = (DC = this.callbacks).BcC) || void 0 === CC || CC.call(DC), QC = 0)
      }
      Gy() {
        this.dispose(), this.aaC.Gy()
      }
      leave() {
        this.dispose(), this.aaC.leave()
      }
    }
    let QC = 0;
    var rC = lC(2553);
    class yC extends kC {
      constructor(CC) {
        super(CC, {
          BcC: () => {
            (0, KC.o)(!0) && (0, oC.Xx)()
          },
          ucC: (CC, DC) => {
            var lC;
            null === (lC = (0, LC.e)()) || void 0 === lC || lC.Br(CC, DC)
          }
        }, {
          ycC: !1
        }), (0, rC.f)(CC)
      }
      Xw(CC, DC) {
        return !!(0, rC.i)((0, rC.d)(), this.aaC, CC, DC) && (this.scC(), !0)
      }
      ncC(CC) {
        this.ZcC(), super.ncC(CC), (0, rC.f)(CC)
      }
      Gy() {
        super.Gy(), this.ZcC()
      }
      ZcC() {
        this.aaC.JR.Ac.HO = void 0
      }
    }
    var iC = lC(29),
      XC = lC(2238),
      RC = lC(2004),
      EC = lC(38617),
      xC = lC(41086),
      nC = lC(40124),
      wC = lC(39914),
      uC = lC(702),
      jC = lC(40477);

    function SC(CC, DC, lC) {
      const oC = function(CC) {
          const DC = new Int32Array(CC.length * jC.e);
          return CC.forEach(((CC, lC) => {
            const oC = lC * jC.e;
            if (4 === CC.length) {
              const [lC, aC, PC, AC] = CC;
              DC.set([lC, aC, PC, lC, aC, PC, AC], oC)
            } else {
              const [lC, aC, PC, AC, KC, LC, vC] = CC;
              DC.set([lC, PC, KC, aC, AC, LC, vC], oC)
            }
          })), DC
        }(lC),
        aC = (DC, lC, oC, aC) => {
          CC.setBlockNoMulti(DC, lC, oC, aC, !0)
        };
      CC.client.gameRecorder.isCapturing() ? (0, jC.pb)(oC, (0, jC.nb)(oC), aC) : CC.sh.Zc.pM(oC, {
        VY: aC,
        isHookId: DC => CC.blockChangeHasHooks(DC),
        watched: () => function(CC, DC, lC) {
          const oC = [],
            aC = (CC, DC, lC) => {
              oC.push(CC, DC, lC)
            },
            PC = new Set;
          for (let AC = 0; AC < lC.length; AC += jC.e)
            for (let DC = (0, uC.$)(lC[AC]); DC <= (0, uC.$)(lC[AC + 3]); DC++)
              for (let oC = (0, uC.$)(lC[AC + 1]); oC <= (0, uC.$)(lC[AC + 4]); oC++)
                for (let KC = (0, uC.$)(lC[AC + 2]); KC <= (0, uC.$)(lC[AC + 5]); KC++) {
                  const lC = `${DC}|${oC}|${KC}`;
                  PC.has(lC) || (PC.add(lC), CC.blockDataOwner.forEachDataCell(DC, oC, KC, aC))
                }
          return DC.forEachCell(aC), Int32Array.from(oC)
        }(CC, DC, oC)
      }), CC.sh.vlC()
    }

    function BC(CC) {
      CC.foC = new Set, CC.zoC = new Set, CC.GoC = new Set, CC.YoC = new Set, CC.goC = [], CC.NoC = [], CC.hY = new Set, CC.oA = [], CC.kY = []
    }
    class sC {
      constructor(CC) {
        this.sh = CC
      }
      register(CC) {
        const DC = this.sh,
          lC = (0, LC.d)();
        CC.my(vC.Y, (CC => {
          DC.Zc.foC.add(CC), DC.Zc.zoC.delete(CC)
        })), CC.my(vC.eb, (CC => {
          DC.Zc.zoC.add(CC), DC.Zc.foC.delete(CC)
        })), CC.my(vC.re, (CC => {
          DC.Zc.zoC.delete(CC), DC.Zc.foC.delete(CC)
        })), CC.my(vC.db, (CC => {
          DC.Zc.GoC.add(CC), DC.Zc.YoC.delete(CC)
        })), CC.my(vC.hb, (CC => {
          DC.Zc.YoC.add(CC), DC.Zc.GoC.delete(CC)
        })), CC.my(vC.we, (CC => {
          DC.Zc.YoC.delete(CC), DC.Zc.GoC.delete(CC)
        })), CC.my(vC.$, (CC => {
          (0, cC.ab)(CC, DC.Zc.NoC), (0, cC.ab)(CC, DC.Zc.goC), DC.Zc.goC.push(CC)
        })), CC.my(vC.gb, (CC => {
          (0, cC.ab)(CC, DC.Zc.goC), (0, cC.ab)(CC, DC.Zc.NoC), DC.Zc.NoC.push(CC)
        })), CC.my(vC.se, (CC => {
          (0, cC.ab)(CC, DC.Zc.goC), (0, cC.ab)(CC, DC.Zc.NoC)
        })), CC.my(vC.bg, (CC => {
          let {
            eD: lC,
            qD: oC
          } = CC;
          oC ? DC.Zc.hY.delete(lC) : DC.Zc.hY.add(lC)
        })), CC.my(vC.Zf, (CC => {
          let {
            oA: oC,
            aA: aC
          } = CC;
          lC.updateWalkThroughRect(DC.GV, oC, aC)
        })), (0, oC.onGameResetOnce)((() => {
          BC(DC.Zc)
        })), CC.my(vC.uc, (CC => {
          nC.c.applyServerUpdate(CC)
        })), CC.my(vC.mb, (CC => {
          lC.applyServerBlocks((() => {
            ! function(CC, DC) {
              for (const {
                  co: lC,
                  ho: oC
                }
                of DC) {
                const DC = wC.e[oC];
                if (DC) {
                  const {
                    compX: oC,
                    compY: aC,
                    compZ: PC,
                    mainMultiblock: AC
                  } = DC;
                  CC.zy(lC[0] - oC, lC[1] - aC, lC[2] - PC, AC)
                }
              }
              for (const {
                  co: lC,
                  ho: oC,
                  ko: aC
                }
                of DC) CC.setBlockNoMulti(lC[0], lC[1], lC[2], oC, !0), CC.blockDataOwner.setBlockData(lC[0], lC[1], lC[2], null === aC ? void 0 : JSON.parse(aC)), CC.blockAdded(lC[0], lC[1], lC[2], oC)
            }(lC, CC)
          })), iC.h.zb("changeBlockFail", CC), iC.h.zb("blockChangeRefused"), lC.client.triggerGameCallback("onChangeBlockFail", CC), iC.h.zb("EditBoard", {
            pos: null
          }), iC.h.zb("EditCodeBlock", {
            pos: null,
            canChangePos: null
          })
        }));
        const aC = CC => {
          lC.applyServerBlocks((() => {
            SC(lC, nC.c, CC)
          }))
        };
        CC.my(vC.Tb, aC), CC.my(vC.jc, aC), CC.my(vC.Sf, (CC => {
          let {
            UP: DC,
            TP: oC
          } = CC;
          if (lC.Qp(DC[0], DC[1], DC[2])) {
            const CC = (0, LC.d)().XE(DC[0], DC[1], DC[2]);
            (0, LC.d)().updateMailboxContents(DC[0], DC[1], DC[2], CC, oC)
          }
        })), CC.my(vC.Pe, (CC => {
          let {
            pos: DC,
            data: oC
          } = CC;
          lC.blockDataOwner.setBlockData(DC[0], DC[1], DC[2], oC), lC.blockAdded(DC[0], DC[1], DC[2], lC.XE(DC[0], DC[1], DC[2]))
        }))
      }
    }
    var ZC = lC(39200),
      UC = lC(38498),
      TC = lC(40162),
      dC = lC(40016),
      MC = lC(40179);
    class IC {
      constructor(CC, DC) {
        this.sh = CC, this.setUpQueuedEntity = DC
      }
      register(CC) {
        const DC = this.sh,
          lC = (0, LC.d)();
        CC.my(vC.X, (CC => {
          let {
            rD: DC,
            yD: lC
          } = CC;
          this.setUpQueuedEntity(DC), DC = (0, UC.c)(DC), (0, LC.d)().client.gameRecorder.recordBulletShot(DC, lC), iC.h.zb(`bulletShot|${DC}`, {
            bulletDirections: lC
          })
        })), CC.my(vC.vc, (CC => {
          let {
            ro: DC,
            yo: lC
          } = CC;
          iC.h.zb("damagedByOtherPlayer", {
            ro: DC,
            direction: lC
          }, !0)
        })), CC.my(vC.Pd, (CC => {
          iC.h.zb("playerKilled", CC, !0), (0, UC.j)(CC.killerEId) && !(0, UC.j)(CC.deadEId) && iC.h.zb("sessionReplayPlayerKill", {
            killstreak: CC.killstreak
          }), (0, LC.d)().client.gameRecorder.recordPlayerKilled(CC.deadEId, CC.killerEId, CC.withItem, CC.killstreak)
        })), CC.my(vC._b, (CC => {
          iC.h.zb("customKillfeed", CC, !0), (0, LC.d)().client.gameRecorder.recordCustomKillfeed(CC.killer, CC.victim, CC.withItem)
        })), CC.my(vC.Wd, (CC => {
          let {
            JD: lC,
            OD: oC
          } = CC;
          this.setUpQueuedEntity(lC);
          const aC = DC.iZ.joC(lC);
          null !== aC && void 0 !== aC && aC.isGun() && aC.reload(Date.now(), oC)
        })), CC.my(vC.Le, (CC => {
          let {
            OP: lC,
            La: oC
          } = CC;
          const aC = oC ? (0, MC.h)(DC, oC) : void 0;
          iC.h.zb("sendHitmarker", {
            OP: lC,
            screenPos: aC
          }, !0)
        })), CC.my(vC._c, (CC => {
          let {
            Pa: oC,
            Aa: aC,
            va: PC,
            ba: AC,
            ca: KC,
            ha: LC,
            ka: vC
          } = CC;
          this.setUpQueuedEntity(oC), oC = (0, UC.c)(oC);
          const bC = DC.iZ.XoC(oC);
          if (bC && (bC.lastHurtTime = performance.now()), (0, TC.playRigHurt)(DC, oC, LC), iC.h.zb("lifeformHurt", {
              eId: oC,
              ka: vC
            }), aC) {
            const CC = (0, MC.h)(DC, aC.La);
            iC.h.zb("yourAttackHit", {
              OP: AC,
              screenPos: CC,
              hitSelf: oC === DC.GV
            })
          }
          oC === DC.GV && (lC.shakePlayerCamera(oC, KC / 40, 200), iC.h.zb("closeShopOnDamaged", null), iC.h.zb("damagedByOtherPlayer", {
            ro: null,
            direction: LC,
            ca: KC
          }, !0));
          const cC = DC.iZ.ZE(oC);
          if (cC && (PC || AC)) {
            const CC = [cC[0], cC[1] + 1, cC[2]];
            PC && (0, dC.i)(DC, dC.v, CC, 15), AC && (0, dC.i)(DC, dC.m, CC, 10)
          }
        })), CC.my(vC.Zc, (CC => {
          let {
            SC: lC,
            BC: oC,
            sC: aC
          } = CC;
          (0, ZC.b)(DC).setHealthFrac((0, UC.c)(lC), aC), iC.h.zb("lifeformHealthChanged", {
            eId: (0, UC.c)(lC),
            BC: oC,
            sC: aC
          })
        })), CC.my(vC.T, (CC => {
          let {
            PA: lC,
            AA: oC
          } = CC;
          (0, LC.d)().playerAttacked(DC.GV, lC, oC)
        })), CC.my(vC.sb, (() => {
          const CC = DC.iZ.joC(DC.GV);
          null !== CC && void 0 !== CC && CC.isChargeable() && CC.finishCharging(!1, Date.now())
        })), CC.my(vC.dc, (CC => {
          let {
            CC: DC,
            DC: lC,
            lC: oC,
            oC: aC,
            aC: PC,
            PC: AC
          } = CC;
          DC = (0, UC.c)(DC), (0, LC.d)().client.updateEffect(DC, lC, {
            displayName: oC,
            icon: aC,
            duration: PC,
            level: AC
          })
        })), CC.my(vC.Yd, (CC => {
          let {
            CC: DC,
            DC: lC
          } = CC;
          DC = (0, UC.c)(DC), (0, LC.d)().client.removeEffect(DC, lC)
        })), CC.my(vC.Nf, (CC => {
          iC.h.zb("ttbEffectMultiplier", CC)
        }))
      }
    }
    var eC = lC(41107),
      qC = lC(39194),
      tC = lC(3160),
      FC = lC(40187),
      JC = lC(38471),
      OC = lC(38480),
      VC = lC(39124),
      HC = lC(39235),
      WC = lC(40192),
      mC = lC(41110);
    class fC {
      constructor(CC, DC) {
        this.sh = CC, this.setUpQueuedEntity = DC
      }
      register(CC) {
        const DC = this.sh,
          lC = (0, LC.d)();
        CC.my(vC.nd, (CC => {
          let {
            eId: lC,
            settings: oC
          } = CC;
          (0, HC.g)(lC);
          for (const DC in oC)(0, HC.e)(lC, DC, oC[DC]);
          if ("canSee" in oC && DC.iZ.xlC(lC, "hidingMeshManager")) {
            const CC = DC.iZ.getState(lC, "hidingMeshManager");
            CC.canSee = (0, WC.d)("canSee", oC.canSee), CC._forceUpdate = !0
          }
        })), CC.my(vC.M, (CC => {
          let {
            hP: lC,
            kP: oC,
            animationScript: aC,
            QP: PC,
            rP: AC,
            yP: KC,
            iP: vC
          } = CC;
          lC = (0, UC.c)(lC);
          const bC = null === aC && null !== KC ? (0, eC.e)(KC, vC) : aC;
          (0, LC.d)().client.gameRecorder.recordAnimateEntity(lC, oC, bC, PC, AC), (0, ZC.b)(DC).animations.animateEntity(lC, oC, aC, PC, AC, KC, vC), null !== aC || lC === DC.GV && oC === qC.d.Emote && (0, LC.d)().client.cameraController.endTemporaryThirdPerson()
        })), CC.my(vC.He, (CC => {
          (0, mC.d)(CC)
        })), CC.my(vC.Od, (CC => {
          for (const DC of CC)(0, FC.w)(DC);
          iC.h.zb("playerCosmeticsUpdated", CC, !0)
        })), CC.my(vC.S, (CC => {
          for (const lC of CC)(0, VC.f)(DC, lC)
        })), CC.my(vC.rd, (CC => {
          (0, dC.k)(DC, (0, cC.q)(CC))
        })), CC.my(vC.sd, (CC => {
          tC.d[CC.fP] ? (0, dC.k)(DC, {
            ...tC.d[CC.fP],
            pos1: CC.pos1,
            pos2: CC.pos2
          }) : console.error(`Unknown preset id: ${CC.fP}`)
        })), CC.my(vC.Md, (CC => {
          var DC, lC;
          let {
            IC: oC,
            eC: aC,
            qC: PC,
            tC: AC
          } = CC, {
            JC: KC,
            OC: vC
          } = null !== AC && void 0 !== AC ? AC : {};
          const {
            FC: bC
          } = null !== AC && void 0 !== AC ? AC : {};
          KC = null !== (DC = KC) && void 0 !== DC ? DC : void 0, vC = null !== (lC = vC) && void 0 !== lC ? lC : void 0, "string" === typeof bC && this.setUpQueuedEntity(bC), (0, LC.d)().client.gameRecorder.recordPlaySound(oC, aC, PC, AC), JC.e.play((0, OC.f)(oC), aC, bC, KC, vC).rate(PC)
        })), CC.my(vC.Vf, (CC => {
          for (const DC in CC) {
            const oC = CC[DC];
            for (const CC in oC) lC.client.meshCreator.handleParticleSystemUpdate(DC, CC, oC[CC])
          }
        }))
      }
    }
    var GC = lC(39893),
      gC = lC(39845);
    class zC {
      constructor(CC) {
        this.sh = CC
      }
      register(CC) {
        const DC = this.sh,
          lC = (0, LC.d)();

        function oC() {
          return DC.iZ.PoC(DC.GV)
        }
        CC.my(vC.Fc, (CC => {
          let {
            iD: lC,
            XD: oC,
            RD: aC,
            ED: PC,
            xD: AC,
            nD: KC,
            wD: LC,
            uD: vC,
            jD: bC
          } = CC;
          if (!DC.iZ.xlC(lC, "itemState")) return void(0, GC.i)(DC, lC, [AC, KC, LC], oC, {
            amount: aC,
            attributes: JSON.parse(PC),
            uD: vC,
            size: bC
          });
          const cC = DC.iZ.getState(lC, "itemState");
          cC.amount = aC, cC.uD = vC, cC.creationTime = Date.now(), (0, gC.setServerPosition)(DC.iZ.getState(lC, "smoothToServerPos"), AC, KC, LC)
        })), CC.my(vC.jb, (CC => {
          (0, ZC.b)(DC).setCantPickUp(CC, !0), DC.iZ.xlC(CC, "itemState") && (DC.iZ.getState(CC, "itemState").uD = !0)
        })), CC.my(vC.ne, (CC => {
          (0, ZC.b)(DC).setCantPickUp(CC, !1), DC.iZ.xlC(CC, "itemState") && (DC.iZ.getState(CC, "itemState").uD = !1)
        })), CC.my(vC.Jd, (CC => {
          let {
            pickUpItems: DC,
            pickUpAckSeq: lC
          } = CC;
          for (const {
              name: aC,
              amount: PC,
              attributes: AC
            }
            of DC) oC().pickUpItem({
            name: aC,
            amount: PC,
            typeObj: GC.u[aC],
            attributes: AC
          });
          (0, LC.d)().client.inventoryPrediction.serverChangeApplied(lC)
        })), CC.my(vC.df, (CC => {
          let {
            index: lC,
            name: oC,
            amount: aC,
            attributes: PC,
            setSlotAckSeq: AC
          } = CC;
          const KC = DC.iZ.AoC(DC.GV);
          (lC < KC.playerInventory.numSlots || KC.bC || KC.inCreative) && KC.setItemSlot(lC, oC, aC, PC), (0, LC.d)().client.inventoryPrediction.serverChangeApplied(AC)
        })), CC.my(vC.Ec, (CC => {
          (0, LC.d)().client.inventoryPrediction.acknowledge(CC)
        })), CC.my(vC.I, (CC => {
          let {
            Ho: DC,
            Wo: lC,
            mo: oC,
            fo: aC
          } = CC;
          (0, LC.d)().client.itemDropPrediction.onActionItemDrops(DC, lC, oC, aC)
        })), CC.my(vC.Mb, (CC => {
          oC().clearInventory(), (0, LC.d)().client.inventoryPrediction.serverChangeApplied(CC)
        })), CC.my(vC.ff, (CC => {
          iC.h.zb("setSelectedInventorySlotI", CC, !0)
        })), CC.my(vC.Cb, (CC => {
          let {
            yC: lC,
            iC: oC,
            XC: aC,
            RC: PC,
            xC: AC,
            nC: KC,
            wC: vC,
            uC: bC
          } = CC;
          const cC = DC.iZ.AoC(DC.GV);
          if (KC) {
            const {
              vC: CC,
              rC: DC
            } = bC;
            return (0, LC.d)().client.inventoryPrediction.sDC(DC, (() => {
              cC.chestRefreshed(oC, aC, PC, vC, CC)
            })) && iC.h.zb("chestToggleFromServer", !1, !0), void iC.h.zb("chestRefreshedFromServer")
          }(lC || cC.bC) && (lC ? (cC.chestOpened(oC, aC, PC, AC, vC), null !== AC && (0, LC.d)().client.ironChestPasskeyCache.onChestOpened(PC, AC)) : cC.chestClosed(), iC.h.zb("chestToggleFromServer", lC, !0))
        })), CC.my(vC.cc, (CC => {
          let {
            craftingRecipeItemName: oC,
            recipesForItem: aC
          } = CC;
          oC ? lC.craftingManager.editRecipesForPlayer(DC.GV, oC, aC) : lC.craftingManager.resetAllPlayerRecipes(DC.GV), iC.h.zb("craftingRecipesEdited", {
            itemName: oC,
            recipesForItem: aC
          })
        })), CC.my(vC.be, (CC => {
          let {
            CA: DC,
            DA: lC,
            lA: aC
          } = CC;
          oC().removeItemName(DC, lC), (0, LC.d)().client.inventoryPrediction.serverChangeApplied(aC)
        })), CC.my(vC.ae, (CC => {
          let {
            tD: oC
          } = CC;
          lC.craftingManager.removeRecipes(DC.GV, oC), iC.h.zb("craftingRecipesEdited", {
            itemName: oC,
            recipesForItem: []
          })
        }))
      }
    }
    var YC = lC(7668),
      NC = lC(39690),
      pC = lC(393),
      CD = lC.n(pC),
      DD = lC(5573),
      lD = lC(39772),
      oD = lC(40325),
      aD = lC(39688);
    class PD {
      constructor(CC, DC) {
        this.sh = CC, this.setUpQueuedEntity = DC
      }
      register(CC) {
        const DC = this.sh,
          lC = (0, LC.d)();
        CC.my(vC.Ff, (CC => {
          let {
            dP: lC,
            MP: aC,
            IP: PC,
            eP: AC
          } = CC;
          const KC = [aC, PC, AC];
          DC.iZ.setPosition(DC.GV, KC), (0, oC.sendColyMessage)(vC.nh, {
            DK: lC,
            lK: DD.i
          }), iC.h.zb("localPlayerTeleported", {
            pos: KC,
            isCorrection: !1
          })
        })), CC.my(vC.Bd, (CC => {
          let {
            GP: DC,
            gP: lC,
            zP: oC,
            YP: aC
          } = CC;
          this.setUpQueuedEntity(DC);
          const PC = [lC, oC, aC];
          iC.h.zb(`otherPlayerTeleported|${DC}`, {
            pos: PC
          })
        })), CC.my(vC.Rd, (CC => {
          let {
            Xo: lC,
            Ro: aC,
            Eo: PC,
            xo: AC,
            wo: KC,
            uo: LC,
            jo: bC,
            Zo: cC,
            Bo: hC,
            Io: kC
          } = CC;
          const QC = [aC, PC, AC];
          DC.iZ.setPosition(DC.GV, QC);
          const rC = DC.iZ.qlC(DC.GV),
            yC = DC.iZ.RY(DC.GV);
          CD().set(yC.YG, 0, 0, 0), CD().set(yC.pG, 0, 0, 0), CD().set(yC.Zy, KC, LC, bC), yC.Yz(), rC._flying = null !== kC, kC ? (rC.flyAccel.eo = kC.eo, rC.flyAccel.qo = kC.qo) : rC.flyAccel.reset(), cC && rC.movementType === YC.j.GLIDING && (rC.Uo = cC.Uo, CD().copy(rC.Mo, cC.Mo)), (0, oC.sendColyMessage)(vC.nh, {
            DK: lC,
            lK: DD.i
          }), iC.h.zb("localPlayerTeleported", {
            pos: QC,
            isCorrection: !0
          })
        })), CC.my(vC.jf, (CC => {
          let {
            vehicleEId: DC,
            overrides: lC
          } = CC;
          (0, LC.d)().applyRiddenVehicleSettingOverrides(DC, lC)
        })), CC.my(vC.Xf, (CC => {
          let {
            la: lC,
            oa: oC,
            aa: aC
          } = CC;
          const PC = DC.iZ.qlC(DC.GV).physicsState.type === YC.k.SLEEPING && lC === YC.k.DEFAULT;
          (0, LC.d)().updatePositionAndPhysics(DC.GV, {
            type: lC,
            tier: oC
          }, !0, aC), PC && (0, LC.d)().updateHeldVehicleStatus()
        })), CC.my(vC.qb, (CC => {
          let {
            vA: lC,
            bA: oC
          } = CC;
          DC.iZ.ooC(DC.GV).setPose(lC, oC)
        })), CC.my(vC.Se, (CC => {
          const {
            Dc: lC,
            IoC: oC
          } = (0, NC.f)([CC[0], CC[1], CC[2]]);
          aD.b.setLookDirection(DC, lC, oC), (0, lD.u)(lC, oC);
          const aC = DC.iZ.ooC(DC.GV);
          aC && (aC.heading = lC)
        })), CC.my(vC.We, (CC => {
          lC.client.cameraController.setCameraZoom(CC)
        })), CC.my(vC.rf, (CC => {
          let {
            KA: oC,
            LA: aC
          } = CC;
          lC.shakePlayerCamera(DC.GV, oC, aC)
        })), CC.my(vC.Mc, (CC => {
          DC.iZ.ooC(DC.GV).jumpMultiplier.setMultiplierType("jumpEffectAmount", CC)
        })), (0, oC.onGameResetOnce)((() => {
          DC.iZ.ooC(DC.GV).jumpMultiplier.setMultiplierType("jumpEffectAmount", 1)
        })), CC.my(vC.P, (CC => {
          DC.iZ.RY(DC.GV).applyImpulse(CC)
        })), CC.my(vC.nf, (CC => {
          const lC = DC.iZ.RY(DC.GV);
          CD().set(lC.YG, 0, 0, 0), CD().set(lC.pG, 0, 0, 0), CD().copy(lC.Zy, CC), lC.Yz()
        })), (0, oC.onGameResetOnce)((() => {
          (0, oD.setFloatingYValue)(DC.iZ.getState(DC.GV, "physics"), DC.iZ.v_(DC.GV), null)
        })), CC.my(vC.hc, (CC => {
          let {
            VC: lC,
            HC: oC,
            WC: aC
          } = CC;
          const PC = (0, UC.c)(lC);
          if (PC === DC.GV) {
            const CC = DC.iZ.v_(DC.GV).position;
            aC ??= Math.floor(CC[1]) - 1, (0, oD.setFloatingYValue)(DC.iZ.getState(DC.GV, "physics"), DC.iZ.v_(DC.GV), oC ? aC : null)
          }(0, ZC.b)(DC).setFloating(PC, oC, aC);
          const AC = DC.iZ.getState(PC, "floating");
          AC && (AC.isFloating = oC, AC.WC = oC ? aC : null)
        }))
      }
    }

    function AD(CC, DC, lC, oC, aC) {
      let PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!CC.iZ.aoC(CC.GV)) return console.log("Got resync inven but don't have inven component"), void DC.acknowledge(oC);
      PC && console.error("Had to sync inven"), DC.sDC(oC, aC) && lC.zb("chestToggleFromServer", !1, !0), lC.zb("syncedInvenFromServer")
    }
    var KD = lC(41115),
      LD = lC(10321),
      vD = lC(41121),
      bD = lC(2243);
    var cD = lC(5560);

    function hD(CC) {
      const DC = CC.Zc;
      let lC = 0,
        aC = -1,
        AC = -1 / 0,
        KC = null,
        LC = !0;
      const bC = () => {
        if (++lC % 10 !== 0) return;
        const bC = (0, oC.getLastReceivedPacketId)();
        if (bC <= aC) return;
        const [cC, hC, kC] = CC.iZ.ZE(CC.GV), QC = ! function(CC) {
          var DC;
          let lC = null === (DC = CC.iZ.toC(CC.GV)) || void 0 === DC ? void 0 : DC.XQ;
          if (void 0 === lC) return !1;
          const oC = new Set;
          for (; void 0 !== lC && !oC.has(lC);) {
            var aC;
            oC.add(lC);
            const DC = CC.iZ.getState(lC, "smoothToServerPos"),
              PC = Array.isArray(DC) ? null : null === DC || void 0 === DC ? void 0 : DC.serverPosition;
            if (PC) {
              const DC = CC.iZ.ZE(lC);
              if (Math.abs(DC[0] - PC[0]) > 10 || Math.abs(DC[1] - PC[1]) > 10 || Math.abs(DC[2] - PC[2]) > 10) return !0
            }
            lC = null === (aC = CC.iZ.toC(lC)) || void 0 === aC ? void 0 : aC.XQ
          }
          return !1
        }(CC) && function(CC, DC, lC, oC) {
          const aC = PC.c.kc;
          for (let PC = 0; PC < CC.length; PC++) {
            const AC = CC[PC];
            if (!(0, cD.i)(DC, lC, oC, AC[0] * aC, AC[1] * aC, AC[2] * aC)) return !1
          }
          return !0
        }(DC.Ky.lc, cC, hC, kC), rC = null === KC || Math.abs(cC - KC[0]) > 8 || Math.abs(hC - KC[1]) > 8 || Math.abs(kC - KC[2]) > 8, yC = !LC || rC || performance.now() - AC >= 1e4;
        LC = QC, QC && yC && (aC = bC, AC = performance.now(), KC = [cC, hC, kC], (0, oC.sendColyMessage)(vC.Vg, {
          jL: bC
        }))
      };
      return CC.on("jc", bC), () => {
        CC.off("jc", bC)
      }
    }
    var kD = lC(41124),
      QD = lC(1763),
      rD = lC(4048),
      yD = lC(2088),
      iD = lC(4178),
      XD = lC(5907);
    class RD {
      constructor(CC, DC, lC) {
        this.sh = CC, this.gameNameWithVariation = DC, this.connectionResume = lC, this.stopChunkReports = () => {}, this.replayResume = null
      }
      clearUiRequestsAndQTEs() {
        XD.e.reset(), (0, KD.d)()
      }
      startChunkReports() {
        const CC = function(CC) {
            let DC = null,
              lC = -1 / 0,
              aC = null;
            const PC = () => {
                aC = null;
                const PC = Math.ceil(CC.bJ[0]),
                  AC = Math.ceil(CC.bJ[1]);
                DC && DC[0] === PC && DC[1] === AC || (DC = [PC, AC], lC = performance.now(), (0, oC.sendColyMessage)(vC.Sg, {
                  oK: PC,
                  aK: AC
                }))
              },
              AC = () => {
                null === aC && (aC = setTimeout(PC, Math.max(0, lC + 250 - performance.now())))
              };
            return PC(), CC.on("addRemoveDistanceChanged", AC), () => {
              CC.off("addRemoveDistanceChanged", AC), null !== aC && (clearTimeout(aC), aC = null)
            }
          }(this.sh.Zc),
          DC = hD(this.sh);
        this.stopChunkReports = () => {
          CC(), DC()
        }
      }
      restartChunkStreaming() {
        (0, lD.l)(this.sh, (0, LC.d)().recentChunkEdits.chunksEditedSince(this.connectionResume.getDroppedAt() - kD.c)), this.startChunkReports()
      }
      register(CC) {
        const DC = this.sh,
          lC = (0, LC.d)();
        CC.my(vC.md, (CC => {
          XC.d.applyNewClientOptions(CC)
        })), CC.my(vC.Kd, (CC => {
          rD.b.onReceiveColyseusPing(CC)
        })), CC.my(vC.Ye, (CC => {
          let {
            key: DC,
            value: lC
          } = CC;
          (0, RC.setCookie)(this.gameNameWithVariation, DC, lC)
        })), CC.my(vC.cf, (CC => {
          iC.h.zb("setDiscordReportKey", CC)
        })), (0, oC.onGameResetOnce)((() => {
          this.stopChunkReports()
        })), CC.my(vC.Ac, (aC => {
          const {
            Ga: PC,
            ga: AC
          } = aC;
          if ((0, oC.setAdjustment)(AC), this.connectionResume.onInitialInfo(aC.za, aC.Ya), oC.offlineInputReplay.fn(aC.Na), this.connectionResume.isResuming()) {
            console.log("Resumed the connection as eId", PC);
            try {
              null === aC.pa && (0, LC.d)().client.inventoryPrediction.dropPending(), this.stopChunkReports(), BC(DC.Zc), XC.d.apply({
                shopInfo: null,
                _shopVersion: bD.e
              });
              const lC = DC.iZ.AoC(DC.GV);
              lC.bC && (lC.chestClosed(), iC.h.zb("chestToggleFromServer", !1, !0)), this.clearUiRequestsAndQTEs(), iC.h.zb("initInfoReceived", CC)
            } finally {
              const CC = null === aC.pa ? null : {
                sync: null,
                endSeq: null
              };
              this.replayResume = CC, this.connectionResume.onResumeInitialInfo(aC.pa, (() => {
                CC.endSeq = (0, LC.d)().client.inventoryPrediction.lastActionSeq
              })), null === CC && this.restartChunkStreaming()
            }
          } else console.log("Local client is eId", PC), iC.h.zb("sessionReplayJoinTicket", aC.oP), yD.b.markAdmitted(), (0, lD.m)(DC), iC.h.zb("loadingScreenState", "loadingPage:loadingWorld"), DC.HV = PC, DC.iZ.xlC(DC.GV, DC.iZ.names.entityName) && DC.iZ.WH(DC.GV, DC.iZ.names.entityName), (0, LC.d)().setEntityName(DC.HV, (0, LC.d)().getRawEntityName(DC.GV)), DC.gy[DC.HV] = {}, DC.iZ.IH(DC.GV, DC.iZ.names.entityName), iC.h.zb("initInfoReceived", CC), this.startChunkReports(), lC.client.onServerConnectionFinalised()
        })), CC.my(vC.Fe, (() => {
          this.connectionResume.isResuming() ? this.connectionResume.onResumed((() => {
            const CC = this.replayResume;
            if (this.replayResume = null, !CC) return;
            this.restartChunkStreaming();
            const {
              inventoryPrediction: lC
            } = (0, LC.d)().client, {
              sync: aC
            } = CC, PC = new Set(oC.offlineInputReplay.takeDroppedActions());
            if (aC) {
              var AC;
              const oC = null !== (AC = CC.endSeq) && void 0 !== AC ? AC : lC.lastActionSeq;
              lC.forget((CC => CC > aC.rC && CC <= oC || PC.has(CC))), AD(DC, lC, iC.h, aC.rC, aC.load)
            } else lC.dropPending(), lC.askForSnapshot()
          })) : console.warn("ResumeComplete arrived without a resume")
        })), CC.my(vC.yf, (CC => {
          let {
            KC: lC,
            QC: oC,
            rC: aC
          } = CC;
          const {
            inventoryPrediction: PC
          } = (0, LC.d)().client, AC = () => {
            DC.iZ.AoC(DC.GV).loadFromString(lC)
          };
          this.replayResume && (this.replayResume.sync = {
            rC: aC,
            load: AC
          }), AD(DC, PC, iC.h, aC, AC, oC)
        })), CC.my(vC.Vd, (CC => {
          let {
            type: DC,
            location1: lC,
            location2: oC,
            location3: aC,
            score: PC
          } = CC;
          (0, iD.logProgressionEvent)({
            type: DC,
            location1: lC,
            location2: oC,
            location3: aC,
            score: PC
          })
        })), CC.my(vC.De, (CC => {
          let {
            type: DC,
            resourceType: lC,
            amount: oC,
            category: aC,
            itemName: PC
          } = CC;
          (0, iD.logResourceEvent)({
            type: DC,
            resourceType: lC,
            amount: oC,
            category: aC,
            itemName: PC
          })
        })), CC.my(vC.Vc, (CC => {
          let {
            leaveEventType: DC,
            category: lC,
            subCategory: oC,
            value: aC
          } = CC;
          (0, iD.updateLeaveValue)({
            leaveEventType: DC,
            category: lC,
            subCategory: oC,
            value: aC
          })
        })), CC.my(vC.Xb, (CC => {
          let {
            cat1: DC,
            cat2: lC,
            cat3: oC,
            value: aC
          } = CC;
          (0, iD.logCustomAnalyticsEvent)({
            cat1: DC,
            cat2: lC,
            cat3: oC,
            value: aC
          })
        })), CC.my(vC.Qc, (CC => {
          (0, LC.d)().client.leaveGameUnwanted({
            reason: (0, LD.c)(CC),
            requiresRefresh: !1,
            canReconnect: !1,
            automaticallyReconnect: !1
          }), (0, QD.navigatePreserveSearch)("/")
        })), CC.my(vC.Oe, (CC => {
          iC.h.zb("serverUpdating", Date.now() + CC, !0)
        })), CC.my(vC.id, vD.e), CC.my(vC.cd, (CC => {
          console.error(`[logErrorToConsole]: ${CC}`)
        }))
      }
    }
    var ED = lC(41127),
      xD = lC(41138),
      nD = lC(1180),
      wD = lC(41132),
      uD = lC(3557),
      jD = lC(5173);
    class SD {
      constructor(CC, DC) {
        this.sh = CC, this.clientApi = DC
      }
      register(CC) {
        const DC = this.sh,
          lC = (0, LC.d)();
        CC.my(vC.zb, (CC => {
          let {
            chatMsgId: DC,
            worldCodeLineId: lC,
            content: oC,
            chatterEId: aC,
            chatterObjectsToReplay: PC
          } = CC;
          iC.h.zb("chat", {
            serverChatMsgId: DC,
            worldCodeLineId: lC,
            content: oC,
            chatterEId: aC,
            chatterObjectsToReplay: PC
          }, !0)
        })), CC.my(vC.vb, (CC => {
          let {
            chatMsgId: DC
          } = CC;
          iC.h.zb("chatRemoved", DC, !0)
        })), CC.my(vC.Jf, (CC => {
          iC.h.zb("TopRightHelper", CC, !0)
        })), CC.my(vC.Bf, (CC => {
          (0, ED.b)(CC)
        })), CC.my(vC.Uc, (CC => {
          let {
            category: DC,
            timeframe: lC,
            data: oC
          } = CC;
          iC.h.zb("leaderboardResponse", {
            category: DC,
            timeframe: lC,
            data: oC
          })
        })), CC.my(vC.vf, (() => {
          iC.h.zb("showShopTutorial", null, !0)
        })), CC.my(vC.Ud, (CC => {
          iC.h.zb("progressBarUpdate", CC, !0)
        })), CC.my(vC.Dc, (CC => {
          iC.h.zb("middleScreenBarInitiate", {
            duration: CC.HP,
            WP: CC.WP,
            horizBarRemOffset: CC.mP
          }, !0)
        })), CC.my(vC.fe, (() => {
          iC.h.zb("middleScreenBarRemove", !0)
        })), CC.my(vC.$e, (CC => {
          let {
            id: DC,
            position: lC,
            style: oC,
            ZD: aC,
            TD: PC
          } = CC;
          iC.h.zb("setDirectionArrow", {
            id: DC,
            position: lC,
            style: oC,
            text: (0, vC.x)(aC),
            TD: PC
          }, !0)
        })), CC.my(vC.Ib, (CC => {
          let {
            id: DC
          } = CC;
          iC.h.zb("clearDirectionArrow", {
            id: DC
          }, !0)
        })), CC.my(vC.Ub, (CC => {
          (0, jD.onCosmeticPackGranted)(CC)
        })), CC.my(vC.ud, (CC => {
          let {
            id: DC,
            Ml: lC
          } = CC;
          const {
            type: aC,
            params: PC
          } = (0, xD.e)(lC), AC = {
            ...PC
          };
          for (const oC of xD.d) oC in AC && AC[oC] && (AC[oC] = (0, vC.x)(AC[oC]));
          XD.e.queueQTE(DC, aC, AC).getResult().then((CC => {
            "boolean" === typeof CC && (0, oC.sendColyMessage)(vC.Ti, {
              qteId: DC,
              qteResponse: CC
            })
          }))
        })), CC.my(vC.ie, (CC => {
          XD.e.cancelQTE(CC)
        })), (0, oC.onGameResetOnce)((() => {
          XD.e.reset()
        })), CC.my(vC.xd, (CC => {
          let {
            id: DC,
            clientParameters: lC
          } = CC;
          (0, KD.f)(DC, lC)
        })), CC.my(vC.ke, (CC => {
          (0, KD.g)(CC)
        })), CC.my(vC.Rf, (CC => {
          let {
            text: DC,
            id: lC,
            destructive: aC
          } = CC;
          (0, KD.k)(lC, DC, aC, (CC => {
            (0, oC.sendColyMessage)(vC.ik, {
              iL: lC,
              XL: CC,
              RL: 5
            })
          }))
        })), CC.my(vC.Fd, (CC => {
          let {
            info: DC
          } = CC;
          iC.h.zb("overShopInfo", DC, !0)
        })), CC.my(vC.oc, (CC => {
          let {
            NP: lC,
            pP: oC
          } = CC;
          this.clientApi.openShop(DC.GV, lC, oC)
        })), CC.my(vC.nc, (CC => {
          let {
            ZC: DC,
            dC: lC,
            MC: oC
          } = CC;
          iC.h.zb("flyingMiddleMessage", {
            content: (0, vC.x)(DC),
            dC: lC,
            MC: oC
          }, !0)
        })), CC.my(vC.fg, (CC => {
          const DC = CC === nD.f ? null : {
            message: `Currently loaded as variation: ${CC}`,
            type: "Warning"
          };
          iC.h.zb("showPermanentBottomMessage", DC, !0)
        })), CC.my(vC.sc, (CC => {
          let {
            messageType: DC,
            data: oC
          } = CC;
          (0, wD.d)(DC) ? (0, wD.c)(DC, oC) : ("freeCamPerms" === DC && lC.client.freeCameraController.setPerms(oC.key, oC.value), lC.client.triggerGameCallback("onReceivedMessageFromServer", DC, oC))
        })), CC.my(vC.Qb, uD.l)
      }
    }
    class BD {
      constructor(CC, DC, lC, oC) {
        this.gameNameWithVariation = CC, this.sh = lC, this.connectionResume = oC, this.stateReplicationHandler = void 0, this.stateReplicationHandler = new xC.e(DC, this.sh)
      }
      setupStateReplicationHandlers() {
        this.stateReplicationHandler.setup(), (0, oC.onGameResetOnce)((() => {
          this.stateReplicationHandler.dispose()
        }))
      }
      ncC(CC) {
        this.stateReplicationHandler.dispose(), this.stateReplicationHandler = new xC.e(CC, this.sh), this.stateReplicationHandler.setup()
      }
      setupOnMessageListeners(CC, DC) {
        const lC = this.sh,
          oC = CC => {
            this.stateReplicationHandler.setUpIfQueued(CC)
          };
        new RD(lC, this.gameNameWithVariation, this.connectionResume).register(CC), new sC(lC).register(CC), new zC(lC).register(CC), new IC(lC, oC).register(CC), new fC(lC, oC).register(CC), new SD(lC, DC).register(CC), new PD(lC, oC).register(CC)
      }
    }
    window.addEventListener("beforeunload", (() => {}));
    var sD = lC(41146),
      ZD = lC(41153),
      UD = lC(748),
      TD = lC(2033);
    class dD {
      constructor(CC, DC, lC, oC) {
        this.msgHandler = lC, this.listener = oC, this.session = void 0, this.attachedRoom = null, this.detachRoomListeners = null, this.suspended = !1, this.droppedAt = 0, this.session = new sD.e({
          reconnect: CC,
          isLive: () => oC.isLive(),
          onReconnected: CC => {
            this.resumeOnRoom(CC)
          },
          onGaveUp: (CC, DC) => {
            oC.onGaveUp(CC, DC)
          },
          freeze: DC,
          releaseSeat: DC => {
            CC(DC).then((CC => {
              CC.leave(!0)
            }), (CC => {
              console.warn("Couldn't release the held seat of a game left while reconnecting", CC)
            }))
          }
        })
      }
      onInitialInfo(CC, DC) {
        this.session.onInitialInfo(CC, DC)
      }
      isResuming() {
        return this.session.isResuming()
      }
      getDroppedAt() {
        return this.droppedAt
      }
      onResumeInitialInfo(CC, DC) {
        if (this.session.onResuming(), null === CC) {
          try {
            (0, LC.d)().client.itemDropPrediction.reset()
          } catch (lC) {
            console.error("Error dropping the item drop predictions on resuming", lC)
          }
          return oC.offlineInputReplay.discard(), void this.setSuspended(!1)
        }(0, LC.d)().client.itemDropPrediction.onResumeReplayOffered(), oC.offlineInputReplay.replayFrom(CC.DP, DC)
      }
      onResumed(CC) {
        this.setSuspended(!1), (0, oC.resendBeacons)();
        try {
          CC()
        } catch (DC) {
          console.error("Error completing the resume", DC)
        } finally {
          this.session.onResumed()
        }
      }
      attachRoom(CC) {
        const DC = (0, UD.onVisitSessionGameServerConnected)((() => CC.connection.isOpen));
        CC.qE(DC);
        const lC = new ZD.e((() => {
          this.session.canHoldSeat() && this.listener.isLive() && (console.warn("The game server went silent, reconnecting"), this.onConnectionDropped(CC, "silent"), CC.leave(!1))
        }));
        CC.onStateChange((() => {
          lC.heard()
        }));
        const oC = DC => {
          DC.persisted || CC.leave(!0)
        };
        window.addEventListener("pagehide", oC), CC.qE(((DC, lC) => {
          if (CC === this.attachedRoom && this.listener.isLive()) return (0, PC.d)(DC) && this.session.canHoldSeat() ? (console.warn(`Connection to the game server dropped with code ${DC}, reconnecting`), this.listener.onDropped(DC, lC), void this.onConnectionDropped(CC, String(DC))) : void this.listener.onRoomLeft(DC, lC)
        })), this.attachedRoom = CC, this.detachRoomListeners = () => {
          DC(), lC.dispose(), window.removeEventListener("pagehide", oC)
        }
      }
      dispose() {
        this.detachRoom(), this.session.leave(), this.setSuspended(!1)
      }
      setSuspended(CC) {
        CC !== this.suspended && (this.suspended = CC, (0, oC.setConnectionSuspended)(CC), (0, LC.d)().client.itemDropPrediction.setSuspended(CC))
      }
      detachRoom() {
        var CC;
        null === (CC = this.detachRoomListeners) || void 0 === CC || CC.call(this), this.detachRoomListeners = null, this.attachedRoom = null
      }
      onConnectionDropped(CC, DC) {
        (0, TD.reportClientError)("disconnect", "Left room", DC), this.isResuming() || (this.droppedAt = Date.now()), this.detachRoom(), oC.offlineInputReplay.onConnectionLost(), this.setSuspended(!0), this.session.onConnectionLost(CC.reconnectionToken)
      }
      resumeOnRoom(CC) {
        if (!this.listener.isLive()) return console.warn("Left the game while reconnecting, leaving the resumed room"), CC.leave(!0), void this.dispose();
        console.log("Reconnected to the game server, waiting for the game to resume"), (0, mC.s)(), oC.offlineInputReplay.onConnectionReplaced(), this.msgHandler.ncC(CC), this.listener.onReconnected(CC), this.attachRoom(CC)
      }
    }
    var MD = lC(2636),
      ID = lC(2641),
      eD = lC(1541),
      qD = lC(1450),
      tD = lC(5786),
      FD = lC(4595),
      JD = lC(1458),
      OD = lC(39792),
      VD = lC(41161),
      HD = lC(10335),
      WD = lC(41170),
      mD = lC(1331),
      fD = lC(38277),
      GD = lC(38326),
      gD = lC(1980),
      zD = lC(4057),
      YD = lC(1550),
      ND = lC(1750);

    function pD(CC) {
      var DC, lC;
      if ("object" !== typeof CC || null === CC) return {
        errType: typeof CC
      };
      const oC = CC;
      return {
        errType: null !== (DC = null === (lC = CC.constructor) || void 0 === lC ? void 0 : lC.name) && void 0 !== DC ? DC : "",
        errName: "string" === typeof oC.name ? oC.name : "",
        eventType: "string" === typeof oC.type ? oC.type : "",
        errStack: "string" === typeof oC.stack ? oC.stack.split("\n").slice(1).join(" | ") : ""
      }
    }

    function Cl(CC) {
      if ("undefined" !== typeof ProgressEvent && CC instanceof ProgressEvent) return !0;
      if (!(CC instanceof Error)) return !1;
      const DC = CC.code;
      return "ServerError" === CC.name && void 0 === DC || "AbortError" === CC.name || "seat reservation expired." === CC.message || "early_leave" === CC.message
    }(0, rC.j)((CC => {
      (0, TD.reportClientError)("wasm_net", CC)
    }));
    let Dl = !0;

    function ll() {
      Dl = !1
    }
    class ol {
      constructor(CC) {
        this.gameNameWithVariation = void 0, this.lobbyName = void 0, this.colyClient = void 0, this.userContext = void 0, this.joinedAt = null, this.joinAdHold = !1, this.checkSendPath = () => {}, this.sh = void 0, this.connectionResume = void 0, this.incomingMsgInitialisor = void 0, this.gameNameWithVariation = CC.gameNameWithVariation, this.lobbyName = CC.lobbyName, this.colyClient = CC.colyClient, this.userContext = CC.userContext
      }
      async connectToServer(CC, DC, lC) {
        XC.d.reset(), CC.gy = {
          [CC.GV]: {}
        }, CC.HV = void 0, (0, mC.s)(), (0, LC.d)().removeAllEntityNames(), (0, LC.d)().setEntityName(CC.GV, this.userContext.getPlayerName()), (0, eD.r)({
          lobbyName: this.lobbyName
        }), console.log("Waiting for clientConnection passed promise to resolve"), this.joinAdHold = (0, gD.c)(), console.log("joining server with game", this.gameNameWithVariation, "lobbyName", this.lobbyName);
        const AC = performance.now();
        lC.aborted || (0, qD.F)("wasm_core_ready", AC);
        const KC = (0, WD.g)(this.userContext, (() => {
          const {
            roomName: oC,
            joinOptions: aC
          } = (0, EC.g)(this.userContext, this.gameNameWithVariation, this.lobbyName, DC, (CC => FD.e.isUsingCustomGameTexturePack(CC)));
          return aC.joinAdHold = this.joinAdHold, aC.renderBackend = (0, zD.c)(CC.wc), (0, YD.n)((() => (0, zD.c)(CC.wc))), (0, VD.d)((() => this.colyClient.joinOrCreateUntil(lC, oC, aC)), lC)
        }));
        return iC.h.zb("loadingScreenState", "loadingPage:joiningLobby"), await KC.then((DC => {
          if (this.joinedAt = performance.now(), (0, qD.F)("wasm_joined", this.joinedAt), this.sh = CC, this.joinAdHold) {
            const CC = (0, gD.l)((() => {
              DC.send(aC.f), (0, qD.C)(), yD.b.markJoinAdEnded()
            }));
            DC.qE(CC), (0, oC.onGameResetOnce)(CC)
          }
          const lC = new yC(DC);
          this.connectionResume = new dD((CC => this.colyClient.reconnect(CC)), (DC => {
            CC.vJ(DC)
          }), lC, {
            isLive: () => (0, LC.d)().client.getMsgHandler() === lC,
            onDropped: (CC, DC) => {
              (0, ID.g)(CC) || this.logUnrecognisedConnectionLoss(CC, void 0, {
                site: "drop",
                closeReason: null !== DC && void 0 !== DC ? DC : "",
                sinceJoined: this.sinceJoined()
              })
            },
            onRoomLeft: (CC, DC) => {
              this.onRoomLeft(CC, DC)
            },
            onReconnected: CC => {
              this.incomingMsgInitialisor.ncC(CC), this.checkSendPath = (0, OD.f)(lC, CC, rC.n)
            },
            onGaveUp: (CC, DC) => {
              this.onResumeGaveUp(CC, DC)
            }
          }), this.connectionResume.attachRoom(DC), (0, oC.onGameResetOnce)((() => {
            this.connectionResume.dispose()
          }));
          const PC = lC.send,
            AC = lC.my,
            KC = lC.aaC.send,
            vC = lC.aaC.my,
            bC = lC.EcC;
          this.checkSendPath = (0, OD.f)(lC, DC, rC.n);
          const cC = setInterval((() => {
            PC === lC.send && AC === lC.my && KC === lC.aaC.send && vC === lC.aaC.my && bC === lC.EcC || ll(), this.checkSendPath()
          }), 1e4);
          return (0, oC.onGameResetOnce)((() => {
            clearInterval(cC)
          })), {
            success: !0,
            successDetails: lC
          }
        })).catch((DC => {
          if (lC.aborted && DC === (0, mD.i)(lC)) return {
            success: !1,
            failDetails: {
              reason: "Left the game while it loaded",
              requiresRefresh: !1,
              canReconnect: !1
            }
          };
          if (DC instanceof fD.d) return console.warn("Seat request timed out", this.lobbyName, this.gameNameWithVariation), {
            success: !1,
            failDetails: {
              reason: DC.message,
              requiresRefresh: !1,
              canReconnect: !1,
              gameServerUnreachable: "timedOut",
              joinFailure: (0, GD.b)(DC, DC.leg)
            }
          };
          CC.Br(`Failed to connect to bloxd room, check your internet connection. lobbyName: ${this.lobbyName}, gameNameWithVariation: ${this.gameNameWithVariation} code: ${DC.code}\n`, DC);
          const oC = DC.code;
          return oC === PC.b.serverUpdating.code ? (this.goToUpdateWaiting(), {
            success: !1,
            failDetails: {
              reason: PC.b.serverUpdating.text,
              requiresRefresh: !1,
              canReconnect: !0,
              goesToUpdateWaiting: !0
            }
          }) : {
            success: !1,
            failDetails: {
              ...this.onConnectionToServerLost(oC, DC.message, {
                site: "join",
                sinceJoinStart: (0, ID.c)(performance.now() - AC),
                ...pD(DC)
              }, Cl(DC)),
              rematch: (0, VD.c)(DC),
              gameRefused: (0, HD.c)(DC),
              joinFailure: (0, GD.b)(DC, this.colyClient.legReached())
            }
          }
        }))
      }
      setupServerListeners(CC, DC, lC) {
        iC.h.zb("loadingScreenState", "loadingPage:loadingPlayerInfo"), this.incomingMsgInitialisor = new BD(this.gameNameWithVariation, DC.aaC, CC, this.connectionResume), this.incomingMsgInitialisor.setupStateReplicationHandlers();
        const aC = DC.ScC();
        this.incomingMsgInitialisor.setupOnMessageListeners(aC, lC), (0, oC.onConnectionToServerReady)(aC, DC), this.joinAdHold && yD.b.markAdmissionAwaited(), aC.finishRegistration()
      }
      dispose() {
        this.connectionResume.dispose()
      }
      onResumeGaveUp(CC, DC) {
        (0, JD.sr)(new Error("Reconnect failed"), {
          ...(0, MD.o)(DC),
          game: this.gameNameWithVariation
        }), (0, TD.reportClientError)("disconnect", "Reconnect failed", DC.reason), (0, LC.d)().client.leaveGameUnwanted({
          reason: {
            translationKey: "general:lostConnection"
          },
          canReconnect: !CC,
          canPlayAgain: CC,
          requiresRefresh: !1,
          automaticallyReconnect: !1
        }), (0, QD.navigatePreserveSearch)("/")
      }
      sinceJoined() {
        return null === this.joinedAt ? "" : (0, ID.c)(performance.now() - this.joinedAt)
      }
      onRoomLeft(CC, DC) {
        var lC;
        if (CC === PC.b.gameOrPluginKick.code) return;
        if (console.log(`Left room with code ${CC}`), CC === PC.b.serverUpdating.code) return (0, TD.reportClientError)("disconnect", "Left room", "serverUpdating"), (0, LC.d)().client.leaveGame(this.getUpdateWaitingUrl()), void this.goToUpdateWaiting();
        this.sh.Br(`Kicked from server with code ${CC}`, new Error);
        const oC = Object.keys(PC.b).find((DC => PC.b[DC].code === CC));
        (0, TD.reportClientError)("disconnect", "Left room", null !== oC && void 0 !== oC ? oC : String(CC)), ND.e.leftGame(this.gameNameWithVariation, CC);
        const aC = this.onConnectionToServerLost(CC, void 0, {
          site: "leave",
          closeReason: null !== DC && void 0 !== DC ? DC : "",
          sinceJoined: this.sinceJoined()
        });
        (0, LC.d)().client.leaveGameUnwanted({
          reason: `You have disconnected from the server.\n${aC.reason}`,
          canReconnect: aC.canReconnect,
          requiresRefresh: aC.requiresRefresh,
          automaticallyReconnect: null !== (lC = aC.automaticallyReconnect) && void 0 !== lC && lC
        }), (0, QD.navigatePreserveSearch)("/")
      }
      getUpdateWaitingUrl() {
        return (0, tD.x)(this.gameNameWithVariation, this.lobbyName)
      }
      goToUpdateWaiting() {
        (0, QD.navigatePreserveSearch)(this.getUpdateWaitingUrl())
      }
      onConnectionToServerLost(CC, DC, lC) {
        var oC;
        let aC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null !== (oC = DC) && void 0 !== oC && oC.endsWith(PC.h) && (this.userContext.invalidateTrafficCode(), DC = DC.replace(PC.h, "")), CC === PC.b.outdatedVersion.code) return console.error("Outdated client with version ", AC.c, ", refreshing page"), (0, RC.reloadBloxd)(), {
          reason: "Outdated client",
          requiresRefresh: !0,
          canReconnect: !1
        };
        if (CC === PC.b.loadRecaptchaError.code) return console.error("Load recaptcha error, refreshing page"), (0, RC.reloadBloxd)(), {
          reason: "Failed to load recaptcha",
          requiresRefresh: !0,
          canReconnect: !1
        };
        for (const AC in PC.b) {
          const {
            code: lC,
            text: oC,
            canReconnect: aC
          } = PC.b[AC];
          if (lC === CC) {
            console.log("matched known error", CC, "leaving game");
            return {
              reason: "" !== oC ? oC : DC || `Code: ${CC}`,
              requiresRefresh: !1,
              canReconnect: aC,
              automaticallyReconnect: lC === PC.b.customGameUpdated.code || lC === PC.b.duplicateLobbyNameError.code
            }
          }
        }
        return console.log("Didn't match known error, leaving game"), (0, ID.e)(CC) || aC ? console.warn("Connection lost", CC, DC) : this.logUnrecognisedConnectionLoss(CC, DC, lC), {
          reason: `Either your internet isn't working or this is a bug.\nCode: ${CC}`,
          requiresRefresh: !1,
          canReconnect: !1,
          gameServerUnreachable: aC ? "failed" : void 0
        }
      }
      logUnrecognisedConnectionLoss(CC, DC, lC) {
        (0, JD.sr)(new Error("Unrecognised connection loss"), {
          code: String(CC),
          cause: null !== DC && void 0 !== DC ? DC : "",
          ...lC,
          game: this.gameNameWithVariation,
          ...(0, ID.i)()
        })
      }
    }
  },
  41086: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => fl,
      f: () => pl
    });
    var oC, aC, PC, AC, KC, LC, vC, bC, cC, hC, kC, QC, rC, yC, iC, XC, RC, EC, xC, nC, wC, uC, jC, SC, BC, sC, ZC, UC, TC, dC, MC, IC, eC, qC, tC, FC, JC, OC, VC, HC, WC, mC, fC, GC, gC, zC, YC, NC, pC, CD, DD, lD, oD, aD, PD, AD, KD, LD, vD, bD, cD, hD, kD, QD, rD, yD, iD, XD, RD, ED, xD, nD, wD, uD, jD, SD, BD, sD, ZD, UD, TD, dD, MD, ID, eD, qD, tD, FD, JD, OD, VD, HD, WD, mD, fD, GD, gD, zD, YD, ND = lC(29),
      pD = lC(39200),
      Cl = lC(41098),
      Dl = lC(41104),
      ll = lC(10600),
      ol = lC(693),
      al = lC(684),
      Pl = lC(38534);
    let Al = (oC = (0, ll.type)("number"), aC = (0, ll.type)("number"), PC = (0, ll.type)("number"), AC = (0, ll.type)("number"), KC = (0, ll.type)("number"), LC = (0, ll.type)("number"), vC = (0, ll.type)("string"), bC = class extends ll.Schema {
        constructor() {
          super(...arguments), (0, Cl.c)(this, "id", cC, this), (0, Cl.c)(this, "amount", hC, this), (0, Cl.c)(this, "x", kC, this), (0, Cl.c)(this, "y", QC, this), (0, Cl.c)(this, "z", rC, this), (0, Cl.c)(this, "size", yC, this), (0, Cl.c)(this, "attributes", iC, this)
        }
      }, cC = (0, Dl.d)(bC.prototype, "id", [oC], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), hC = (0, Dl.d)(bC.prototype, "amount", [aC], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), kC = (0, Dl.d)(bC.prototype, "x", [PC], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), QC = (0, Dl.d)(bC.prototype, "y", [AC], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), rC = (0, Dl.d)(bC.prototype, "z", [KC], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), yC = (0, Dl.d)(bC.prototype, "size", [LC], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), iC = (0, Dl.d)(bC.prototype, "attributes", [vC], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "{}"
        }
      }), bC),
      Kl = (XC = (0, ll.type)("string"), RC = (0, ll.type)("string"), EC = class extends ll.Schema {
        constructor() {
          super(...arguments), (0, Cl.c)(this, "itemName", xC, this), (0, Cl.c)(this, "enchantmentTier", nC, this)
        }
      }, xC = (0, Dl.d)(EC.prototype, "itemName", [XC], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), nC = (0, Dl.d)(EC.prototype, "enchantmentTier", [RC], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), EC),
      Ll = (wC = (0, ll.type)("string"), uC = (0, ll.type)("string"), jC = (0, ll.type)("number"), SC = (0, ll.type)("number"), BC = (0, ll.type)("number"), sC = (0, ll.type)("float32"), ZC = (0, ll.type)("float32"), UC = (0, ll.type)("float32"), TC = (0, ll.type)("string"), dC = (0, ll.type)(["number"]), MC = (0, ll.type)("boolean"), IC = class extends ll.Schema {
        constructor() {
          super(...arguments), (0, Cl.c)(this, "type", eC, this), (0, Cl.c)(this, "name", qC, this), (0, Cl.c)(this, "x", tC, this), (0, Cl.c)(this, "y", FC, this), (0, Cl.c)(this, "z", JC, this), (0, Cl.c)(this, "xRotation", OC, this), (0, Cl.c)(this, "yRotation", VC, this), (0, Cl.c)(this, "zRotation", HC, this), (0, Cl.c)(this, "followingEId", WC, this), (0, Cl.c)(this, "followingOffset", mC, this), (0, Cl.c)(this, "shouldMatchFollowingEntityRotation", fC, this)
        }
      }, eC = (0, Dl.d)(IC.prototype, "type", [wC], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), qC = (0, Dl.d)(IC.prototype, "name", [uC], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), tC = (0, Dl.d)(IC.prototype, "x", [jC], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), FC = (0, Dl.d)(IC.prototype, "y", [SC], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), JC = (0, Dl.d)(IC.prototype, "z", [BC], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), OC = (0, Dl.d)(IC.prototype, "xRotation", [sC], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), VC = (0, Dl.d)(IC.prototype, "yRotation", [ZC], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), HC = (0, Dl.d)(IC.prototype, "zRotation", [UC], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), WC = (0, Dl.d)(IC.prototype, "followingEId", [TC], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), mC = (0, Dl.d)(IC.prototype, "followingOffset", [dC], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new ll.ArraySchema(0, 0, 0)
        }
      }), fC = (0, Dl.d)(IC.prototype, "shouldMatchFollowingEntityRotation", [MC], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !0
        }
      }), IC),
      vl = (GC = (0, ll.type)("float32"), gC = (0, ll.type)("float32"), zC = (0, ll.type)("boolean"), YC = (0, ll.type)("boolean"), NC = (0, ll.type)("float32"), pC = (0, ll.type)("boolean"), CD = (0, ll.type)("string"), DD = (0, ll.type)("string"), lD = (0, ll.type)("string"), oD = (0, ll.type)("string"), aD = (0, ll.type)(["number"]), PD = (0, ll.type)("number"), AD = (0, ll.type)({
        map: Kl
      }), KD = class extends Ll {
        constructor() {
          super(...arguments), (0, Cl.c)(this, "scale", LD, this), (0, Cl.c)(this, "speed", vD, this), (0, Cl.c)(this, "jumping", bD, this), (0, Cl.c)(this, "crouching", cD, this), (0, Cl.c)(this, "cameraPitch", hD, this), (0, Cl.c)(this, "armSwinging", kD, this), (0, Cl.c)(this, "heldItemName", QD, this), (0, Cl.c)(this, "heldItemEnchantmentTier", rD, this), (0, Cl.c)(this, "pose", yD, this), (0, Cl.c)(this, "ridingVehicleEId", iD, this), (0, Cl.c)(this, "meshOffset", XD, this), (0, Cl.c)(this, "baseRenderHeading", RD, this), (0, Cl.c)(this, "armour", ED, this)
        }
      }, LD = (0, Dl.d)(KD.prototype, "scale", [GC], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), vD = (0, Dl.d)(KD.prototype, "speed", [gC], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), bD = (0, Dl.d)(KD.prototype, "jumping", [zC], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), cD = (0, Dl.d)(KD.prototype, "crouching", [YC], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), hD = (0, Dl.d)(KD.prototype, "cameraPitch", [NC], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), kD = (0, Dl.d)(KD.prototype, "armSwinging", [pC], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), QD = (0, Dl.d)(KD.prototype, "heldItemName", [CD], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), rD = (0, Dl.d)(KD.prototype, "heldItemEnchantmentTier", [DD], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), yD = (0, Dl.d)(KD.prototype, "pose", [lD], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "standing"
        }
      }), iD = (0, Dl.d)(KD.prototype, "ridingVehicleEId", [oD], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), XD = (0, Dl.d)(KD.prototype, "meshOffset", [aD], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new ll.ArraySchema(0, 0, 0)
        }
      }), RD = (0, Dl.d)(KD.prototype, "baseRenderHeading", [PD], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), ED = (0, Dl.d)(KD.prototype, "armour", [AD], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new ll.MapSchema
        }
      }), KD),
      bl = (xD = (0, ll.type)("string"), nD = (0, ll.type)("string"), wD = (0, ll.type)("string"), uD = (0, ll.type)("uint8"), jD = class extends vl {
        constructor() {
          super(...arguments), (0, Cl.c)(this, "variation", SD, this), (0, Cl.c)(this, "ownerDbId", BD, this), (0, Cl.c)(this, "metaInfo", sD, this), (0, Cl.c)(this, "aiState", ZD, this)
        }
      }, SD = (0, Dl.d)(jD.prototype, "variation", [xD], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "default"
        }
      }), BD = (0, Dl.d)(jD.prototype, "ownerDbId", [nD], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), sD = (0, Dl.d)(jD.prototype, "metaInfo", [wD], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), ZD = (0, Dl.d)(jD.prototype, "aiState", [uD], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), jD);
    UD = (0, ll.type)("string"), TD = (0, ll.type)("string"), dD = (0, ll.type)("string"), MD = (0, ll.type)("string"), ID = class extends Ll {
      constructor() {
        super(...arguments), (0, Cl.c)(this, "meshKind", eD, this), (0, Cl.c)(this, "meshOpts", qD, this), (0, Cl.c)(this, "pose", tD, this), (0, Cl.c)(this, "leaderboardTop", FD, this)
      }
    }, eD = (0, Dl.d)(ID.prototype, "meshKind", [UD], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), qD = (0, Dl.d)(ID.prototype, "meshOpts", [TD], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), tD = (0, Dl.d)(ID.prototype, "pose", [dD], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), FD = (0, Dl.d)(ID.prototype, "leaderboardTop", [MD], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    });

    function cl(CC) {
      return Object.keys(ll.Metadata.getFields(CC))
    }
    const hl = cl(bl);
    for (const Co of ol.r)
      if (!hl.includes(Co)) throw new Error(`Mob Schema is missing a networked property: "${Co}"`);
    const kl = cl((JD = (0, ll.type)("string"), OD = (0, ll.type)("float32"), VD = (0, ll.type)("float32"), HD = (0, ll.type)("float32"), WD = (0, ll.type)("float32"), mD = class extends Ll {
      constructor() {
        super(...arguments), (0, Cl.c)(this, "soundName", fD, this), (0, Cl.c)(this, "volume", GD, this), (0, Cl.c)(this, "refDistance", gD, this), (0, Cl.c)(this, "maxHearDist", zD, this), (0, Cl.c)(this, "rate", YD, this)
      }
    }, fD = (0, Dl.d)(mD.prototype, "soundName", [JD], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return ""
      }
    }), GD = (0, Dl.d)(mD.prototype, "volume", [OD], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), gD = (0, Dl.d)(mD.prototype, "refDistance", [VD], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return Pl.i
      }
    }), zD = (0, Dl.d)(mD.prototype, "maxHearDist", [HD], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return Pl.e
      }
    }), YD = (0, Dl.d)(mD.prototype, "rate", [WD], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), mD));
    for (const Co of al.g)
      if (!kl.includes(Co)) throw new Error(`AudioEntity Schema is missing a replicated property: "${Co}"`);
    var Ql = lC(40509),
      rl = lC(1370),
      yl = lC(702),
      il = lC(40283),
      Xl = lC(3176),
      Rl = lC(382),
      El = lC(39266),
      xl = lC(40187),
      nl = lC(3271),
      wl = lC(39235),
      ul = lC(40535),
      jl = lC(39683),
      Sl = lC(393),
      Bl = lC.n(Sl),
      sl = lC(40035),
      Zl = lC(39126),
      Ul = lC(40166),
      Tl = lC(40202);
    class dl {
      constructor(CC, DC) {
        this.bloxd = CC, this.eId = DC, this.sh = void 0, this.colyseusEntity = void 0, this.canSeeSub = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.overlayColourSub = void 0, this.opacitySub = void 0, this.zIndexSub = void 0, this.multilineTextBoxSub = void 0, this.previousHidingMeshManagerState = void 0, this.meshKind = void 0, this.meshOpts = void 0, this.leaderboardTop = void 0, this.meshRebuildQueued = !1, this.uQ = !1, this.sh = CC.sh
      }
      initClient(CC) {
        var DC, lC, oC;
        this.colyseusEntity = CC, this.meshKind = CC.meshKind, this.meshOpts = CC.meshOpts, this.leaderboardTop = CC.leaderboardTop, this.sh.iZ.add([CC.x, CC.y, CC.z], 1, 1, null, null, !1, !1, this.eId), this.sh.iZ.IH(this.eId, "smoothToServerPos");
        const aC = "Person" === this.meshKind;
        this.sh.iZ.IH(this.eId, "meshRotation", {
          isServerControlled: !0,
          ...aC ? {
            defaultRotationsPerSecond: .5
          } : {},
          childrenNodeParams: aC ? [{
            nodeName: "HeadMesh",
            softTolerance: ul.i,
            hardTolerance: null
          }] : []
        }), this.updateHidingMeshMgr(), this.canSeeSub = ND.h.subscribe(`otherEntitySettings|${this.eId}|canSee`, (CC => {
          this.updateHidingMeshMgr()
        }));
        const PC = () => {
          const CC = this.sh.iZ.YlC(this.eId);
          if (!CC) return;
          const DC = (0, jl.j)(this.eId);
          if ("number" === typeof CC.iH) {
            var lC, oC, aC, PC;
            const AC = null === (lC = (0, nl.k)("head", null === (aC = this.getSpec()) || void 0 === aC || null === (PC = aC.opts.textures) || void 0 === PC ? void 0 : PC.head)) || void 0 === lC || null === (oC = lC.personModel) || void 0 === oC ? void 0 : oC.fullBody;
            return this.sh.wc.kH.setPickable(CC.iH, DC && !AC), void(0, Zl.updatePersonAttachmentPickability)(this.sh, this.eId, DC)
          }
          const AC = CC.mesh;
          if (AC)
            for (const KC of [AC, ...AC.getChildMeshes(!1)]) "zr" in KC && !KC.name.startsWith("Cape|") && (KC.zr = DC)
        };
        this.canAttackSub = ND.h.subscribe(`otherEntitySettings|${this.eId}|canAttack`, PC), this.interactableSub = ND.h.subscribe(`otherEntitySettings|${this.eId}|interactable`, PC), this.overlayColourSub = ND.h.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|overlayColour`, (CC => {
          this.updateOverlayColour(CC)
        })), this.opacitySub = ND.h.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|opacity`, (CC => {
          this.updateOpacity(CC)
        })), this.zIndexSub = ND.h.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|zIndex`, (CC => {
          this.updateZIndex(CC)
        }));
        const AC = this.sh.gy[this.sh.GV][this.eId];
        this.updateOverlayColour(null !== (DC = null === AC || void 0 === AC ? void 0 : AC.overlayColour) && void 0 !== DC ? DC : null), this.updateOpacity(null !== (lC = null === AC || void 0 === AC ? void 0 : AC.opacity) && void 0 !== lC ? lC : 1), this.updateZIndex(null !== (oC = null === AC || void 0 === AC ? void 0 : AC.zIndex) && void 0 !== oC ? oC : 0), this.multilineTextBoxSub = (0, wl.o)(this.sh, this.eId)
      }
      onChangeClient(CC, DC) {
        if ("xRotation" === CC || "yRotation" === CC || "zRotation" === CC)(0, wl.q)(this.sh, this.eId, CC, DC);
        else if ("pose" === CC) {
          const CC = this.sh.iZ.ooC(this.eId);
          CC && (CC.pose = DC || "standing")
        } else "meshKind" === CC || "meshOpts" === CC ? (this[CC] = DC, this.queueMeshRebuild()) : "name" === CC && "" !== DC ? this.updateHidingMeshMgr() : "leaderboardTop" === CC && (this.leaderboardTop = DC, ND.h.zb(`leaderboardTop|${this.eId}`, DC))
      }
      disposeClient() {
        this.uQ = !0, this.sh.iZ.deleteEntity(this.eId), ND.h.unsubscribe(this.canSeeSub), ND.h.unsubscribe(this.canAttackSub), ND.h.unsubscribe(this.interactableSub), ND.h.unsubscribe(this.overlayColourSub), ND.h.unsubscribe(this.opacitySub), ND.h.unsubscribe(this.zIndexSub), ND.h.unsubscribe(this.multilineTextBoxSub)
      }
      getCurrentHidingMeshMgrState() {
        var CC, DC;
        return {
          canSee: null !== (CC = null === (DC = this.sh.gy[this.sh.GV][this.eId]) || void 0 === DC ? void 0 : DC.canSee) && void 0 !== CC && CC,
          name: this.colyseusEntity.name,
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        }
      }
      updateHidingMeshMgr() {
        var CC, DC, lC;
        const {
          sh: oC
        } = this, {
          iZ: aC
        } = oC, PC = this.getCurrentHidingMeshMgrState();
        if ((0, Rl.ie)(this.previousHidingMeshManagerState, PC)) return;
        if (this.previousHidingMeshManagerState = PC, aC.WH(this.eId, "hidingMeshManager"), null === (CC = oC.gy[oC.GV][this.eId]) || void 0 === CC || !CC.canSee) return;
        const AC = this.getSpec();
        if (!AC) return;
        const {
          type: KC,
          opts: LC
        } = AC;
        "Person" === KC && (LC.textures = (0, nl.r)(LC.textures)), LC.eId = this.eId, aC.IH(this.eId, "hidingMeshManager", {
          addMeshComponent: () => {
            var CC, DC, lC;
            "Leaderboard" === KC && (LC.leaderboardTop = this.leaderboardTop);
            const PC = this.bloxd.client.meshCreator.getEntityMesh(KC, LC, (CC => {
              var DC, lC;
              if ("number" === typeof CC) {
                var aC, PC, AC;
                const DC = oC.wc.kH;
                DC.setEntityId(CC, this.eId);
                const lC = "Person" === KC && (null === (aC = (0, nl.k)("head", null === (AC = LC.textures) || void 0 === AC ? void 0 : AC.head)) || void 0 === aC || null === (PC = aC.personModel) || void 0 === PC ? void 0 : PC.fullBody);
                return void DC.setPickable(CC, (0, jl.j)(this.eId) && !lC)
              }
              const vC = CC;
              for (const KC of [vC, ...vC.getChildMeshes(!1)]) void 0 === KC.zr || KC.name.startsWith("Cape|") || (KC.zr = (0, jl.j)(this.eId), KC.metadata ??= new oC.wc.Yr, KC.metadata.eId = this.eId);
              this.updateOpacity(null !== (DC = null === (lC = oC.gy[oC.GV][this.eId]) || void 0 === lC ? void 0 : lC.opacity) && void 0 !== DC ? DC : 1)
            }));
            if (!PC) return;
            const {
              iH: AC,
              mesh: vC,
              meshOffset: bC,
              nameYOffset: cC,
              modelLoaded: hC
            } = PC;
            null === hC || void 0 === hC || hC.then((() => {
              var CC;
              (null === (CC = aC.YlC(this.eId)) || void 0 === CC ? void 0 : CC.mesh) === vC && (this.previousHidingMeshManagerState = null, this.updateHidingMeshMgr())
            }));
            const kC = null === AC ? null : oC.wc.kH.naC(AC, 0);
            if (aC.IH(this.eId, aC.names.mesh, {
                iH: AC,
                vaC: kC,
                mesh: vC,
                YLC: !1,
                NLC: "Leaderboard" !== KC,
                offset: bC.slice(),
                zLC: "ParticleEmitter" === KC && LC.followTargetMeshOffset ? CC => {
                  var DC;
                  Bl().copy(CC, bC);
                  const lC = null === (DC = aC.toC(this.eId)) || void 0 === DC ? void 0 : DC.XQ,
                    oC = void 0 === lC ? null : aC.ooC(lC);
                  if (oC) {
                    var PC, AC;
                    const DC = this.bloxd.getEntityHeading(null !== (PC = oC.ridingVehicleEId) && void 0 !== PC ? PC : lC, !0),
                      aC = Math.sin(DC),
                      KC = Math.cos(DC);
                    CC[0] += oC.meshOffset[0] * KC + oC.meshOffset[2] * aC, CC[1] += oC.meshOffset[1], CC[2] += oC.meshOffset[2] * KC - oC.meshOffset[0] * aC;
                    const LC = null !== (AC = oC.ridingVehicleEId) && void 0 !== AC ? AC : null;
                    null !== LC && (0, Tl.e)(this.sh, LC, CC)
                  }
                } : null
              }), "Person" === KC) {
              var QC, rC, yC, iC;
              aC.IH(this.eId, aC.names.meshAttachments, {
                personFullBody: null !== (QC = null === (rC = (0, nl.k)("head", null === (iC = LC.textures) || void 0 === iC ? void 0 : iC.head)) || void 0 === rC || null === (yC = rC.personModel) || void 0 === yC ? void 0 : yC.fullBody) && void 0 !== QC && QC
              });
              for (const CC of rl.v) {
                var XC, RC, EC;
                const DC = null === (XC = LC.textures) || void 0 === XC ? void 0 : XC[CC];
                DC && null !== (RC = (0, nl.k)(CC, DC)) && void 0 !== RC && null !== (EC = RC.attachments) && void 0 !== EC && EC.length && xl.c.Player.meshApi.updatePlayerCosmetic(this.eId, AC, CC, DC)
              }
              aC.IH(this.eId, aC.names.moveState), aC.IH(this.eId, "updateWalkingState", {
                iH: AC,
                vaC: kC,
                walkingLegSwingDuration: ul.m
              }), aC.IH(this.eId, "humanoidMesh", {
                iH: AC,
                vaC: kC,
                heldItemPositionParams: {},
                maxWalkingAngleOverride: null
              }), aC.IH(this.eId, "animator", {
                iH: AC,
                vaC: kC,
                modelLifeformType: "Player"
              }), Ul.e.hasAnimation("Person") && aC.IH(this.eId, "rigAnimation", {
                target: "Person",
                iH: AC
              }), aC.ooC(this.eId).pose = this.colyseusEntity.pose || "standing"
            } else if ("BloxdBlock" === KC && null !== AC) {
              aC.IH(this.eId, "animator", {
                iH: AC,
                vaC: kC,
                modelLifeformType: null
              });
              const CC = (0, il.r)(LC.blockName);
              null !== CC && aC.IH(this.eId, "rigAnimation", {
                target: CC,
                iH: AC
              })
            }
            aC.EvC(this.eId, "entityName", {
              name: this.colyseusEntity.name,
              nameYOffset: cC
            }), this.bloxd.setEntityName(this.eId, this.colyseusEntity.name), !0 === LC.autoRotate && (aC.WH(this.eId, "meshRotation"), aC.IH(this.eId, "autoRotate"));
            const {
              lineToEId: xC
            } = LC;
            (0, yl.O)(xC) || aC.IH(this.eId, "lineToEntity", {
              lineToEId: xC
            });
            const nC = oC.gy[oC.GV][this.eId];
            this.updateOverlayColour(null !== (CC = null === nC || void 0 === nC ? void 0 : nC.overlayColour) && void 0 !== CC ? CC : null), this.updateOpacity(null !== (DC = null === nC || void 0 === nC ? void 0 : nC.opacity) && void 0 !== DC ? DC : 1), this.updateZIndex(null !== (lC = null === nC || void 0 === nC ? void 0 : nC.zIndex) && void 0 !== lC ? lC : 0)
          },
          removeMeshComponent: () => {
            "Person" !== KC && "BloxdBlock" !== KC || aC.WH(this.eId, "rigAnimation"), aC.WH(this.eId, aC.names.mesh), aC.xlC(this.eId, aC.names.meshAttachments) && aC.WH(this.eId, aC.names.meshAttachments), aC.WH(this.eId, "entityName"), aC.WH(this.eId, "autoRotate"), aC.WH(this.eId, "lineToEntity"), "Person" === KC ? (aC.WH(this.eId, aC.names.moveState), aC.WH(this.eId, "updateWalkingState"), aC.WH(this.eId, "humanoidMesh"), aC.WH(this.eId, "animator")) : "BloxdBlock" === KC && aC.WH(this.eId, "animator")
          },
          hideDist: null !== (DC = LC.hideDist) && void 0 !== DC ? DC : 80,
          movingHideDist: null !== (lC = LC.hideDist) && void 0 !== lC ? lC : 120,
          displayOutsideLoadedChunk: LC.hideDist > 100,
          immediatelyUpdate: !0,
          KL: "BloxdBlock" === KC ? LC.blockName : KC
        })
      }
      queueMeshRebuild() {
        this.meshRebuildQueued || (this.meshRebuildQueued = !0, queueMicrotask((() => {
          this.meshRebuildQueued = !1, this.uQ || this.updateHidingMeshMgr()
        })))
      }
      getSpec() {
        return (0, Xl.i)({
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        })
      }
      updateOverlayColour(CC) {
        var DC, lC;
        if ("Person" !== this.meshKind) return;
        let oC = new El.e(0, 0, 0, 0);
        if (null !== CC) {
          const DC = (0, Rl.U)(CC);
          oC = new El.e(DC[0] / 255, DC[1] / 255, DC[2] / 255, .5)
        }
        const aC = null !== (DC = null === (lC = this.sh.iZ.YlC(this.eId)) || void 0 === lC ? void 0 : lC.iH) && void 0 !== DC ? DC : null;
        null !== aC && xl.c.Player.meshApi.updateMeshOverlayColour(aC, oC)
      }
      updateZIndex(CC) {
        var DC;
        if ("Person" !== this.meshKind) return;
        const lC = null === (DC = this.sh.iZ.YlC(this.eId)) || void 0 === DC ? void 0 : DC.iH;
        "number" === typeof lC && this.sh.wc.kH.setRenderingGroupId(lC, CC)
      }
      updateOpacity(CC) {
        const DC = this.sh.iZ.YlC(this.eId);
        DC && ("number" !== typeof DC.iH ? DC.mesh && "ParticleEmitter" !== this.meshKind && (0, sl.h)(DC.mesh, CC) : xl.c.Player.meshApi.updateMeshOpacity(DC.iH, CC))
      }
    }
    var Ml = lC(41089);
    class Il {
      constructor(CC, DC) {
        this.eId = DC, this.sh = void 0, this.schema = void 0, this.sh = CC.sh
      }
      initClient(CC) {
        this.schema = CC, this.sh.iZ.add([CC.x, CC.y, CC.z], .1, .1, null, null, !1, !1, this.eId), this.sh.iZ.IH(this.eId, "smoothToServerPos"), Ml.c.add(this.eId, this.copyOpts())
      }
      onChangeClient(CC) {
        al.g.includes(CC) && Ml.c.update(this.eId, this.copyOpts())
      }
      disposeClient() {
        Ml.c.remove(this.eId), this.sh.iZ.deleteEntity(this.eId)
      }
      copyOpts() {
        const {
          soundName: CC,
          volume: DC,
          refDistance: lC,
          maxHearDist: oC,
          rate: aC
        } = this.schema;
        return {
          soundName: CC,
          volume: DC,
          refDistance: lC,
          maxHearDist: oC,
          rate: aC
        }
      }
    }
    var el = lC(2536),
      ql = lC(38498),
      tl = lC(7668),
      Fl = lC(39893),
      Jl = lC(2551),
      Ol = lC(40227),
      Vl = lC(10548),
      Hl = lC(40546),
      Wl = lC(39845),
      ml = lC(2033);
    class fl {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
          oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now();
        this.aaC = CC, this.sh = DC, this.setupBudgetMs = lC, this.now = oC, this.createStateCallbacks = void 0, this.roomStateCallbacks = void 0, this.allItems = {}, this.detachers = new Map, this.deferredSetups = new Map, this.queuedSetups = new Map, this.promotedSetups = new Set, this.setupBudgetLeftMs = void 0, this.lastRefillMs = void 0, this.roomState = void 0, this.uQ = !1, this.onFrame = () => {
          this.setUpQueuedEntities(!0)
        }, this.uE = () => {
          this.setUpQueuedEntities(this.now() - this.lastRefillMs > 100)
        }, this.setUpPromoted = () => {
          for (const CC of this.promotedSetups) {
            this.promotedSetups.delete(CC);
            const DC = this.queuedSetups.get(CC);
            DC && (this.queuedSetups.delete(CC), this.timedSetup(DC, CC))
          }
        }, this.createStateCallbacks = (0, Vl.getStateCallbacks)(CC), this.roomStateCallbacks = this.createStateCallbacks(CC.state), this.roomState = CC.state, this.setupBudgetLeftMs = lC, this.lastRefillMs = oC()
      }
      setup() {
        this.setupEntityHandlers(), this.setupItemHandlers(), this.aaC.onStateChange(this.setUpPromoted), this.sh.on("beforeInputs", this.onFrame), this.sh.on("jc", this.uE)
      }
      setUpQueuedEntities(CC) {
        var DC;
        if ((null === (DC = (0, Jl.d)().client.getMsgHandler()) || void 0 === DC ? void 0 : DC.aaC) !== this.aaC) return this.sh.off("beforeInputs", this.onFrame), this.sh.off("jc", this.uE), this.queuedSetups.clear(), void this.promotedSetups.clear();
        if (CC && (this.setupBudgetLeftMs = this.setupBudgetMs, this.lastRefillMs = this.now()), this.setUpPromoted(), 0 !== this.queuedSetups.size)
          for (Bl().copy(Gl, this.sh.iZ.ZE(this.sh.GV)); this.setupBudgetLeftMs > 0;) {
            const CC = this.nearestQueued(Gl);
            if (null === CC) return;
            this.setUpIfQueued(CC), this.setUpPromoted()
          }
      }
      nearestQueued(CC) {
        let DC = null,
          lC = 1 / 0;
        return this.queuedSetups.forEach(((oC, aC) => {
          const PC = function(CC, DC) {
            return (DC.x - CC[0]) ** 2 + (DC.y - CC[1]) ** 2 + (DC.z - CC[2]) ** 2
          }(CC, oC);
          (null === DC || PC < lC) && (DC = aC, lC = PC)
        })), DC
      }
      setUpOrQueue(CC, DC) {
        0 === this.queuedSetups.size && this.setupBudgetLeftMs > 0 || this.mustSetUpNow(CC, DC) ? this.timedSetup(CC, DC) : this.queuedSetups.set(DC, CC)
      }
      mustSetUpNow(CC, DC) {
        const lC = this.sh.HV;
        if (DC === lC) return !0;
        const oC = this.roomState.entities.get(lC);
        return !(!oC || oC.ridingVehicleEId !== DC && oC.followingEId !== DC) || (gl(CC.type) === Ql.c || (0, Jl.d)().getFollowingEntities(DC).length > 0)
      }
      setUpIfQueued(CC) {
        const DC = this.queuedSetups.get(CC);
        DC && (this.queuedSetups.delete(CC), this.timedSetup(DC, CC))
      }
      promoteIfQueued(CC) {
        null !== CC && this.queuedSetups.has(CC) && this.promotedSetups.add(CC)
      }
      timedSetup(CC, DC) {
        const lC = this.now();
        this.setupEntity(CC, DC), this.setupBudgetLeftMs -= this.now() - lC
      }
      setupEntityHandlers() {
        this.roomStateCallbacks.entities.bZ(((CC, DC) => {
          this.sh.HV ? this.setUpOrQueue(CC, DC) : this.deferEntitySetupUntilInitInfo(CC, DC)
        })), this.roomStateCallbacks.entities.VJ(((CC, DC) => {
          const lC = this.deferredSetups.get(DC);
          lC && (ND.h.unsubscribe(lC), this.deferredSetups.delete(DC)), this.queuedSetups.delete(DC), this.detach(DC), (0, Jl.d)().client.disposeEntity(DC)
        }))
      }
      deferEntitySetupUntilInitInfo(CC, DC) {
        const lC = ND.h.yR("initInfoReceived", (() => {
          this.deferredSetups.delete(DC), this.setUpOrQueue(CC, DC)
        }));
        this.deferredSetups.set(DC, lC), (0, el.onGameResetOnce)((() => {
          this.deferredSetups.get(DC) === lC && (ND.h.unsubscribe(lC), this.deferredSetups.delete(DC)), (0, Jl.d)().updatePositionAndPhysics(this.sh.GV, {
            type: tl.k.DEFAULT,
            tier: null
          }, !0), (0, Jl.d)().takeHeldPlayerBodySize(this.sh.GV);
          const CC = this.sh.iZ.qlC(this.sh.GV);
          CC && (CC.movementType = tl.j.NORMAL)
        }))
      }
      setupEntity(CC, DC) {
        const lC = DC === this.sh.HV;
        if (lC)(0, Jl.d)().client.L_(this.sh.GV, null, null);
        else {
          const {
            type: lC
          } = CC, oC = gl(lC);
          if (void 0 === oC) return void
          function(CC, DC) {
            const lC = String(CC);
            if (zl.has(lC)) return;
            zl.add(lC);
            const oC = lC.length > 80 ? `${lC.slice(0,80)}...` : lC,
              aC = `No client handler for entity type ${JSON.stringify(oC)}, so entity ${DC} is not set up`;
            console.warn(aC), (0, ml.reportClientError)("uncaught", aC, "unknown_entity_type")
          }(lC, DC);
          (0, Jl.d)().client.L_(DC, CC, new oC((0, Jl.d)(), DC, lC))
        }
        const oC = this.createStateCallbacks(CC);
        if (lC) return this.setupMapSchemaCallbacks(DC, CC, oC, "armour"), this.setupScalarField(DC, CC, oC, "scale"), this.setupScalarField(DC, CC, oC, "ridingVehicleEId"), this.setupScalarField(DC, CC, oC, "followingEId"), this.setupScalarField(DC, CC, oC, "followingOffset"), void this.setupScalarField(DC, CC, oC, "shouldMatchFollowingEntityRotation");
        for (const aC of cl(CC.constructor)) CC[aC] instanceof ll.MapSchema ? this.setupMapSchemaCallbacks(DC, CC, oC, aC) : this.setupScalarField(DC, CC, oC, aC)
      }
      setupMapSchemaCallbacks(CC, DC, lC, oC) {
        const aC = lC[oC],
          PC = new Map;
        aC.bZ(((lC, aC) => {
          if (this.onEntityFieldChange(CC, DC, oC, {
              key: aC,
              value: lC
            }), !(lC instanceof ll.Schema)) return;
          const AC = this.createStateCallbacks(lC),
            KC = [];
          for (const PC of cl(lC.constructor)) KC.push(this.listenForFutureChanges(AC, PC, (() => {
            this.onEntityFieldChange(CC, DC, oC, {
              key: aC,
              value: lC
            })
          })));
          PC.set(aC, (() => {
            for (const CC of KC) CC()
          }))
        })), aC.VJ(((lC, aC) => {
          var AC;
          null === (AC = PC.get(aC)) || void 0 === AC || AC(), PC.delete(aC), this.onEntityFieldChange(CC, DC, oC, {
            key: aC,
            value: null
          })
        })), this.addDetacher(CC, (() => {
          for (const CC of PC.values()) CC();
          PC.clear()
        }))
      }
      setupScalarField(CC, DC, lC, oC) {
        this.onEntityFieldChange(CC, DC, oC, DC[oC]);
        const aC = this.listenForFutureChanges(lC, oC, (lC => {
          this.onEntityFieldChange(CC, DC, oC, lC)
        }));
        this.addDetacher(CC, aC)
      }
      addDetacher(CC, DC) {
        let lC = this.detachers.get(CC);
        lC || (lC = [], this.detachers.set(CC, lC)), lC.push(DC)
      }
      detach(CC) {
        for (const lC of null !== (DC = this.detachers.get(CC)) && void 0 !== DC ? DC : []) {
          var DC;
          lC()
        }
        this.detachers.delete(CC)
      }
      listenForFutureChanges(CC, DC, lC) {
        return CC.listen(DC, lC, !1)
      }
      onEntityFieldChange(CC, DC, lC, oC) {
        switch (lC) {
          case "ridingVehicleEId": {
            this.promoteIfQueued(oC);
            const DC = this.sh.iZ.ooC((0, ql.c)(CC));
            DC && (DC.ridingVehicleEId = oC);
            break
          }
          case "armour":
            this.handleArmourChange(CC, oC);
            break;
          case "followingEId":
            this.promoteIfQueued(oC), this.handleFollowingEIdChange(CC, DC, oC);
            break;
          case "xRotation":
          case "yRotation":
          case "zRotation":
            this.handleRotationChange(CC, lC, oC);
            break;
          case "scale":
            this.handleScaleChange(CC, oC);
            break;
          case "baseRenderHeading":
            this.handleBaseRenderHeadingChange(CC, oC);
            break;
          case "followingOffset":
            this.handleFollowingOffsetChange(CC, oC);
            break;
          case "shouldMatchFollowingEntityRotation":
            this.handleShouldMatchFollowingEntityRotationChange(CC, oC);
            break;
          case "x":
          case "y":
          case "z":
            return void this.handlePositionChange(CC, lC, oC)
        }(0, Jl.d)().client.updateEntityField(CC, lC, oC)
      }
      handleArmourChange(CC, DC) {
        var lC, oC;
        const {
          key: aC,
          value: PC
        } = DC;
        (0, xl.t)(CC, aC, null !== (lC = null === PC || void 0 === PC ? void 0 : PC.itemName) && void 0 !== lC ? lC : null, null !== (oC = null === PC || void 0 === PC ? void 0 : PC.enchantmentTier) && void 0 !== oC ? oC : null)
      }
      handleFollowingEIdChange(CC, DC, lC) {
        const oC = (0, ql.c)(CC),
          aC = oC === this.sh.GV;
        if (this.sh.iZ.WH(oC, this.sh.iZ.names.pB), lC) this.sh.iZ.WH(oC, "smoothToServerPos"), this.sh.iZ.IH(oC, this.sh.iZ.names.pB, {
          XQ: (0, ql.c)(lC),
          offset: Array.from(DC.followingOffset),
          FoC: DC.shouldMatchFollowingEntityRotation,
          HoC: !0,
          WoC: (CC, oC) => {
            if (Bl().copy(CC, DC.followingOffset), DC.ridingVehicleEId === lC) {
              const DC = (0, ql.c)(lC),
                aC = (0, Jl.d)().getEntityHeading(DC, oC);
              Bl().Ly(CC, CC, Bl().ZERO, aC)
            }
          }
        });
        else if (!aC) {
          this.sh.iZ.xlC(oC, "smoothToServerPos") || this.sh.iZ.IH(oC, "smoothToServerPos");
          const CC = this.sh.iZ.getState(oC, "smoothToServerPos"),
            DC = this.sh.iZ.v_(oC).position;
          (0, Wl.setServerPosition)(CC, DC[0], DC[1], DC[2])
        }
      }
      handleRotationChange(CC, DC, lC) {
        const oC = "xRotation" === DC ? 0 : "yRotation" === DC ? 1 : 2;
        for (const aC of (0, Jl.d)().getFollowingEntities(CC)) {
          const CC = this.sh.iZ.getState(aC, "meshRotation"),
            DC = this.sh.iZ.toC(aC);
          CC && DC.FoC && (CC.serverSetRotation[oC] = lC)
        }
      }
      handleScaleChange(CC, DC) {
        const lC = (0, ql.c)(CC);
        if (ND.h.zb(`entityScale|${lC}`, DC), lC === this.sh.GV) {
          var oC;
          (0, Jl.d)().removeFromEyeHeightCache(lC);
          const CC = this.sh.iZ.qlC(this.sh.GV),
            DC = null !== (oC = null === CC || void 0 === CC ? void 0 : CC.physicsState) && void 0 !== oC ? oC : {
              type: tl.k.DEFAULT,
              tier: null
            };
          return void(0, Jl.d)().updatePositionAndPhysics(this.sh.GV, DC, !1)
        }
        const aC = (0, Jl.d)().getLifeformType(lC);
        if (null === aC) return;
        const {
          physicsBodyWidth: PC,
          physicsBodyHeight: AC
        } = (0, Hl.f)(DC, aC);
        this.sh.iZ.eoC(lC, PC, AC, PC)
      }
      handleBaseRenderHeadingChange(CC, DC) {
        const lC = this.sh.iZ.getState(CC, "meshRotation");
        lC && (lC.baseRenderRotation[1] = DC);
        for (const oC of (0, Jl.d)().getFollowingEntities(CC)) {
          const CC = this.sh.iZ.getState(oC, "meshRotation"),
            lC = this.sh.iZ.toC(oC);
          CC && lC.FoC && (CC.baseRenderRotation[1] = DC)
        }
      }
      handleFollowingOffsetChange(CC, DC) {
        const lC = this.sh.iZ.toC((0, ql.c)(CC));
        if (lC && lC.offset) {
          const CC = DC ? Array.from(DC) : Bl().ZERO;
          lC.offset[0] = CC[0], lC.offset[1] = CC[1], lC.offset[2] = CC[2]
        }
      }
      handleShouldMatchFollowingEntityRotationChange(CC, DC) {
        const lC = this.sh.iZ.toC((0, ql.c)(CC));
        lC && (lC.FoC = null === DC || void 0 === DC || DC)
      }
      handlePositionChange(CC, DC, lC) {
        if (this.sh.iZ.xlC(CC, "smoothToServerPos")) {
          const oC = this.sh.iZ.getState(CC, "smoothToServerPos");
          (0, Wl.setServerPositionAxis)(oC, Yl[DC], lC)
        }
      }
      setupItemHandlers() {
        this.roomStateCallbacks.items.bZ(((CC, DC) => {
          this.allItems[DC] = CC, (0, Fl.i)(this.sh, DC, [CC.x, CC.y, CC.z], CC.id, {
            amount: CC.amount,
            attributes: JSON.parse(CC.attributes),
            uD: (0, pD.b)(this.sh).cantPickUpItem(DC),
            size: CC.size,
            predictedAt: (0, Jl.d)().client.itemDropPrediction.onServerItemAdded(DC)
          });
          const lC = this.createStateCallbacks(CC);
          for (const oC of cl(Al)) this.onItemFieldChange(DC, oC, CC[oC]), this.addDetacher(DC, this.listenForFutureChanges(lC, oC, (CC => {
            this.onItemFieldChange(DC, oC, CC)
          })))
        })), this.roomStateCallbacks.items.VJ(((CC, DC) => {
          delete this.allItems[DC], this.detach(DC), (0, Jl.d)().client.itemDropPrediction.onServerItemRemoved(DC), this.sh.iZ.xlC(DC, this.sh.iZ.names.itemState) && this.sh.iZ.deleteEntity(DC), (0, pD.b)(this.sh).disposeEntity(DC)
        }))
      }
      onItemFieldChange(CC, DC, lC) {
        if (DC in Yl) {
          if (this.sh.iZ.xlC(CC, "itemState")) {
            const oC = this.sh.iZ.getState(CC, "smoothToServerPos");
            (0, Wl.setServerPositionAxis)(oC, Yl[DC], lC), (0, Jl.d)().client.itemDropPrediction.onServerItemMoved(CC)
          }
          return
        }
        if (!this.sh.iZ.xlC(CC, "itemState")) return;
        const oC = this.sh.iZ.getState(CC, "itemState");
        "amount" === DC && lC !== oC.amount && (oC.creationTime = Date.now()), oC[DC] = "attributes" === DC ? JSON.parse(lC) : lC
      }
      dispose() {
        if (!this.uQ) {
          this.uQ = !0, this.sh.off("beforeInputs", this.onFrame), this.sh.off("jc", this.uE), this.queuedSetups.clear(), this.promotedSetups.clear();
          for (const CC of this.deferredSetups.values()) ND.h.unsubscribe(CC);
          this.deferredSetups.clear(), this.sh.iZ.WH(this.sh.GV, this.sh.iZ.names.pB);
          for (const CC in this.allItems) this.sh.iZ.deleteEntity(CC), delete this.allItems[CC];
          for (const CC of [...this.detachers.keys()]) this.detach(CC);
          (0, pD.b)(this.sh).clear();
          for (const CC of (0, Jl.d)().client.iterateEntityIds())(0, Jl.d)().client.disposeEntity(CC)
        }
      }
    }
    const Gl = [0, 0, 0];

    function gl(CC) {
      if ("string" !== typeof CC) return;
      const DC = CC.indexOf("|"),
        lC = -1 === DC ? CC : CC.slice(0, DC),
        oC = pl();
      return Object.hasOwn(oC, lC) ? oC[lC] : void 0
    }
    const zl = new Set;
    const Yl = {
      x: 0,
      y: 1,
      z: 2
    };
    let Nl = null;

    function pl() {
      return null !== Nl || (Nl = {
        ...Object.fromEntries(al.k.map((CC => {
          const {
            KL: DC
          } = (0, Ol.b)(CC);
          return [CC, DC]
        }))),
        Pebble: Ql.c,
        Snowball: Ql.c,
        "Snowball Launcher": Ql.c,
        "Reinforced Pebble": Ql.c,
        Bullet: Ql.c,
        "Reinforced Ball": Ql.c,
        Ball: Ql.c,
        Mango: Ql.c,
        "Moonstone Orb": Ql.c,
        ...Object.fromEntries(ol.u.map((CC => [(0, Rl.gc)(CC), Ql.c]))),
        Arrow: Ql.c,
        "Arrow of Speed": Ql.c,
        "Arrow of Poison": Ql.c,
        "Arrow of Slowness": Ql.c,
        "Arrow of Weakness": Ql.c,
        "Arrow of Knockback": Ql.c,
        "Arrow of Strength": Ql.c,
        "Arrow of Invisibility": Ql.c,
        "Arrow of Jumping": Ql.c,
        "Arrow of Defense": Ql.c,
        "Arrow of Instant Healing": Ql.c,
        "Arrow of Instant Damage": Ql.c,
        "Arrow of Regeneration": Ql.c,
        "Arrow of Haste": Ql.c,
        "Arrow of Shield": Ql.c,
        "Arrow of Double Jump": Ql.c,
        "Arrow of Heat Resistance": Ql.c,
        "Arrow of X-Ray Vision": Ql.c,
        "Arrow of Mining Yield": Ql.c,
        "Arrow of Brain Rot": Ql.c,
        "Arrow of Milk": Ql.c,
        Fireball: Ql.c,
        "Bouncy Bomb": Ql.c,
        RPG: Ql.c,
        "Obby RPG": Ql.c,
        "Super RPG": Ql.c,
        "Grenade Launcher": Ql.c,
        Iceball: Ql.c,
        Coconut: Ql.c,
        "Splash Speed Potion": Ql.c,
        "Splash Defense Potion": Ql.c,
        "Splash Strength Potion": Ql.c,
        "Splash Invisibility Potion": Ql.c,
        "Splash Jump Potion": Ql.c,
        "Splash Knockback Potion": Ql.c,
        "Splash Poison Potion": Ql.c,
        "Splash Speed Potion II": Ql.c,
        "Splash Defense Potion II": Ql.c,
        "Splash Strength Potion II": Ql.c,
        "Splash Jump Potion II": Ql.c,
        "Splash Knockback Potion II": Ql.c,
        "Splash Poison Potion II": Ql.c,
        "Splash Slowness Potion": Ql.c,
        "Splash Slowness Potion II": Ql.c,
        "Splash Weakness Potion": Ql.c,
        "Splash Weakness Potion II": Ql.c,
        "Splash Milk Potion": Ql.c,
        "Splash Instant Damage Potion": Ql.c,
        "Splash Instant Damage Potion II": Ql.c,
        "Splash Instant Healing Potion": Ql.c,
        "Splash Instant Healing Potion II": Ql.c,
        "Splash Regeneration Potion": Ql.c,
        "Splash Regeneration Potion II": Ql.c,
        "Splash Haste Potion": Ql.c,
        "Splash Haste Potion II": Ql.c,
        "Splash Shield Potion": Ql.c,
        "Splash Shield Potion II": Ql.c,
        "Splash Double Jump Potion": Ql.c,
        "Splash Heat Resistance Potion": Ql.c,
        "Splash X-Ray Vision Potion": Ql.c,
        "Splash Mining Yield Potion": Ql.c,
        "Splash Mining Yield Potion II": Ql.c,
        "Splash Brain Rot Potion": Ql.c,
        "Yellow Paintball Gun": Ql.c,
        "White Paintball Gun": Ql.c,
        "Red Paintball Gun": Ql.c,
        "Purple Paintball Gun": Ql.c,
        "Pink Paintball Gun": Ql.c,
        "Orange Paintball Gun": Ql.c,
        "Magenta Paintball Gun": Ql.c,
        "Lime Paintball Gun": Ql.c,
        "Light Gray Paintball Gun": Ql.c,
        "Light Blue Paintball Gun": Ql.c,
        "Green Paintball Gun": Ql.c,
        "Gray Paintball Gun": Ql.c,
        "Cyan Paintball Gun": Ql.c,
        "Brown Paintball Gun": Ql.c,
        "Blue Paintball Gun": Ql.c,
        "Black Paintball Gun": Ql.c,
        "Yellow Heavy Paintball Gun": Ql.c,
        "White Heavy Paintball Gun": Ql.c,
        "Red Heavy Paintball Gun": Ql.c,
        "Purple Heavy Paintball Gun": Ql.c,
        "Pink Heavy Paintball Gun": Ql.c,
        "Orange Heavy Paintball Gun": Ql.c,
        "Magenta Heavy Paintball Gun": Ql.c,
        "Lime Heavy Paintball Gun": Ql.c,
        "Light Gray Heavy Paintball Gun": Ql.c,
        "Light Blue Heavy Paintball Gun": Ql.c,
        "Green Heavy Paintball Gun": Ql.c,
        "Gray Heavy Paintball Gun": Ql.c,
        "Cyan Heavy Paintball Gun": Ql.c,
        "Brown Heavy Paintball Gun": Ql.c,
        "Blue Heavy Paintball Gun": Ql.c,
        "Black Heavy Paintball Gun": Ql.c,
        "Toxin Ball": Ql.c,
        "Splash Aura XP Potion": Ql.c,
        "Splash Aura XP Potion II": Ql.c,
        "Arrow of Aura XP": Ql.c,
        Firecracker: Ql.c,
        "Rainbow Firecracker": Ql.c,
        "White Firecracker": Ql.c,
        "Orange Firecracker": Ql.c,
        "Magenta Firecracker": Ql.c,
        "Light Blue Firecracker": Ql.c,
        "Yellow Firecracker": Ql.c,
        "Lime Firecracker": Ql.c,
        "Pink Firecracker": Ql.c,
        "Gray Firecracker": Ql.c,
        "Light Gray Firecracker": Ql.c,
        "Cyan Firecracker": Ql.c,
        "Purple Firecracker": Ql.c,
        "Blue Firecracker": Ql.c,
        "Brown Firecracker": Ql.c,
        "Green Firecracker": Ql.c,
        "Red Firecracker": Ql.c,
        "Black Firecracker": Ql.c,
        "Firecracker Pebble": Ql.c,
        "Rainbow Firecracker Pebble": Ql.c,
        "White Firecracker Pebble": Ql.c,
        "Orange Firecracker Pebble": Ql.c,
        "Magenta Firecracker Pebble": Ql.c,
        "Light Blue Firecracker Pebble": Ql.c,
        "Yellow Firecracker Pebble": Ql.c,
        "Lime Firecracker Pebble": Ql.c,
        "Pink Firecracker Pebble": Ql.c,
        "Gray Firecracker Pebble": Ql.c,
        "Light Gray Firecracker Pebble": Ql.c,
        "Cyan Firecracker Pebble": Ql.c,
        "Purple Firecracker Pebble": Ql.c,
        "Blue Firecracker Pebble": Ql.c,
        "Brown Firecracker Pebble": Ql.c,
        "Green Firecracker Pebble": Ql.c,
        "Red Firecracker Pebble": Ql.c,
        "Black Firecracker Pebble": Ql.c,
        "Blinding Pebble": Ql.c,
        Poop: Ql.c,
        "Wood Boomerang": Ql.c,
        "Stone Boomerang": Ql.c,
        "Iron Boomerang": Ql.c,
        "Gold Boomerang": Ql.c,
        "Diamond Boomerang": Ql.c,
        "Amethite Boomerang": Ql.c,
        "Magmasteel Boomerang": Ql.c,
        "Rubellite Boomerang": Ql.c,
        "Serpentite Boomerang": Ql.c,
        "Moonstone Boomerang": Ql.c,
        "67 Base Projectile": Ql.c,
        "67 Boosted Projectile": Ql.c,
        "Capitano Grenade": Ql.c,
        "Scatter Pellet": Ql.c,
        "Lucky Bomb": Ql.c,
        "Unlucky Bomb": Ql.c,
        "Swap Orb": Ql.c,
        Mesh: dl,
        AudioEntity: Il
      }), Nl
    }
  },
  41124: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC,
      e: () => AC
    });
    var oC = lC(702),
      aC = lC(39800);
    const PC = 4e4;
    class AC {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now;
        this.now = CC, this.editedAt = new Map, this.lastChunkX = NaN, this.lastChunkY = NaN, this.lastChunkZ = NaN, this.lastChunkId = ""
      }
      noteEdit(CC, DC, lC) {
        const PC = (0, oC.$)(CC),
          AC = (0, oC.$)(DC),
          KC = (0, oC.$)(lC),
          LC = this.now();
        if (PC !== this.lastChunkX || AC !== this.lastChunkY || KC !== this.lastChunkZ) {
          this.lastChunkX = PC, this.lastChunkY = AC, this.lastChunkZ = KC, this.lastChunkId = (0, aC.c)(PC, AC, KC), this.editedAt.delete(this.lastChunkId), this.editedAt.set(this.lastChunkId, LC);
          for (const [CC, DC] of this.editedAt) {
            if (DC >= LC - 3e5) break;
            this.editedAt.delete(CC)
          }
        } else this.editedAt.set(this.lastChunkId, LC)
      }
      chunksEditedSince(CC) {
        const DC = [];
        for (const [lC, oC] of this.editedAt) oC >= CC && DC.push(lC);
        return DC
      }
    }
  },
  41175: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => QD,
      g: () => VD,
      i: () => dD,
      k: () => HD
    });
    var oC = lC(2536),
      aC = lC(10156),
      PC = lC(38794),
      AC = lC(38802),
      KC = lC(1676),
      LC = lC(38471),
      vC = lC(41089),
      bC = lC(41082),
      cC = lC(2656),
      hC = lC(39965),
      kC = lC(41178),
      QC = lC(1370),
      rC = lC(368),
      yC = lC(29),
      iC = lC(2238),
      XC = lC(125),
      RC = lC(46),
      EC = lC(2282),
      xC = lC(2178),
      nC = lC(4289);
    class wC {
      constructor(CC) {
        this.storeForMs = CC, this.clicks = new nC.d
      }
      click() {
        this.clicks.enqueue(Date.now());
        const CC = Date.now() - this.storeForMs;
        for (; this.clicks.size > 0 && this.clicks.peek() < CC;) this.clicks.dequeue()
      }
      getNumClicksInMs(CC) {
        let DC = 0;
        return this.clicks.forEach((lC => {
          lC > Date.now() - CC && DC++
        })), DC
      }
      getMaxClickSeparationInMs(CC) {
        if (0 === this.clicks.size) return this.storeForMs;
        let DC = 0,
          lC = Date.now() - CC;
        this.clicks.forEach((oC => {
          oC < Date.now() - CC || (DC = Math.max(DC, Math.abs(oC - lC)), lC = oC)
        }));
        const oC = Math.abs(Date.now() - lC);
        return Math.max(DC, oC)
      }
    }
    class uC {
      constructor(CC) {
        this.storeForMs = CC, this.clickDownDurations = new nC.d
      }
      registerClickDownDuration(CC) {
        this.clickDownDurations.enqueue({
          dur: CC,
          atTime: Date.now()
        });
        const DC = Date.now() - this.storeForMs;
        for (; this.clickDownDurations.size > 0 && this.clickDownDurations.peek().atTime < DC;) this.clickDownDurations.dequeue()
      }
      clickDownDurationsCheck(CC) {
        if (CC > this.storeForMs) return console.error("overDuration is greater than storeForMs"), "0:0";
        let DC = 0,
          lC = 0;
        return this.clickDownDurations.forEach((oC => {
          oC.atTime > Date.now() - CC && (DC++, lC = Math.max(lC, oC.dur))
        })), `${DC}:${lC}`
      }
    }
    var jC = lC(38638),
      SC = lC(41185),
      BC = lC(22),
      sC = lC(2551),
      ZC = lC(1541),
      UC = lC(3557),
      TC = lC(5488),
      dC = lC(157),
      MC = lC(40229),
      IC = lC(40449),
      eC = lC(702),
      qC = lC(38636),
      tC = lC(9),
      FC = lC(10709),
      JC = lC(1355),
      OC = lC(226),
      VC = lC(41187),
      HC = lC(41194),
      WC = lC(41202),
      mC = lC(40255),
      fC = lC(41208),
      GC = lC(40179),
      gC = lC(4883),
      zC = lC(1885),
      YC = lC(3597),
      NC = lC(4101),
      pC = lC(38432),
      CD = lC(38441),
      DD = lC(41204),
      lD = lC(40037);
    const oD = {
      forward: "freeCamForward",
      backward: "freeCamBackward",
      left: "freeCamLeft",
      right: "freeCamRight",
      jump: "freeCamUp",
      crouch: "freeCamDown"
    };

    function aD() {
      var CC, DC;
      return !(null === (CC = (0, sC.d)().client) || void 0 === CC || null === (DC = CC.freeCameraController) || void 0 === DC || !DC.movesFly())
    }

    function PD(CC) {
      const DC = CC.on.bind(CC);
      CC.on = (CC, lC) => {
        EC.G.has(CC) ? DC(CC, lC) : DC(CC, (DC => {
          var oC;
          return null !== (oC = (0, sC.d)().client) && void 0 !== oC && oC.isReplayMode() ? function(CC) {
            return CC in oD
          }(CC) && aD() ? lC(DC) : void 0 : lC(DC)
        }))
      }
    }
    const AD = 5e3,
      KD = 1;
    let LD, vD = KD,
      bD = 0;
    const cD = !0;
    let hD = cD;
    iC.d.subscribe("_ignoreBasicBoards", (CC => {
      hD = CC
    })), (0, oC.onGameReset)((() => {
      hD = cD
    }));
    let kD = null;
    const QD = () => kD;
    let rD, yD, iD;
    var XD, RD, ED, xD, nD, wD, uD, jD, SD;
    const BD = [2, 0, 1, "h", "c", 96, 9, 7, 24, 37, "d", 8, 255, "length", "b", 204, 137, 4, "undefined", "a", void 0, 117, 3, 63, 6, "fromCodePoint", 12, "push", 212, "e", 214, 97, 138, 192, 91, 53, "f", 8191, 88, 13, 14, 215, null, 85, 169, "g", 67, 76, 112, 5, "i", 36, 228, 224, 74, 64, 127, 128, !1, !0, 86, 156, 75, 256, 65537, 100, 30, 45, 132, 68, 227, 19, 149, 196, 73, 181, 113, 26, 93, 237, 225, 94, 134, 111, 131, 32, 172, 70, 39, 16, 243, 151, 233, 17, 31, 41, 10, 1023, 15, 217, 65536, 205, 55296, 56320, 125, 139, 222, 148, 18, 49, 52, "j", 66, 116, 234, 231, 240, 55, 147, 242, 136];

    function sD(...CC) {
      return CC[BD[13]] = BD[2], typeof XD[CC[BD[1]]] === BD[18] ? XD[CC[BD[1]]] = function(...CC) {
        for (TD(CC[BD[13]] = BD[2], CC[-BD[5]] = 'JvBrjkiPYInlSfXqUHOmRVZLWz!Mu$x0pD6*~_#Q(1@t?G}N8"{T=+cAbg[]97K/Fh.25a%;o:EewC`s>y34,)&^d|<', CC[BD[0]] = "" + (CC[BD[1]] || ""), CC[BD[4]] = CC[BD[0]].length, CC[BD[10]] = [], CC[BD[8]] = BD[1], CC[BD[9]] = BD[1], CC[BD[7]] = -BD[2]), CC[BD[3]] = BD[1]; CC[BD[3]] < CC[BD[4]]; CC[BD[3]]++)
          if (CC[BD[6]] = CC[-BD[5]].indexOf(CC[BD[0]][CC[BD[3]]]), CC[BD[6]] !== -BD[2])
            if (CC[BD[7]] < BD[1]) CC[BD[7]] = CC[BD[6]];
            else {
              TD(CC[BD[7]] += CC[BD[6]] * BD[34], CC[BD[8]] |= CC[BD[7]] << CC[BD[9]], CC[BD[9]] += (CC[BD[7]] & BD[37]) > BD[38] ? BD[39] : BD[40]);
              do {
                TD(CC[BD[10]].push(CC[BD[8]] & BD[12]), CC[BD[8]] >>= BD[11], CC[BD[9]] -= BD[11])
              } while (CC[BD[9]] > BD[7]);
              CC[BD[7]] = -BD[2]
            } return CC[BD[7]] > -BD[2] && CC[BD[10]].push((CC[BD[8]] | CC[BD[7]] << CC[BD[9]]) & BD[12]), ZD(CC[BD[10]])
      }(RD[CC[BD[1]]]) : XD[CC[BD[1]]]
    }

    function ZD(...CC) {
      return CC[BD[13]] = BD[2], typeof xD !== BD[18] && xD ? (new xD).decode(new nD(CC[BD[1]])) : typeof wD !== BD[18] && wD ? wD.from(CC[BD[1]]).toString("utf-8") : SD(CC[BD[1]])
    }

    function UD() {}

    function TD() {
      TD = function() {}
    }

    function dD(CC) {
      function DC() {
        return CC.iZ.joC(CC.GV)
      }
      PD(CC.inputs.down), PD(CC.inputs.up);
      for (const oC of ["forward", "backward", "left", "right", "sprint", "jump", "crouch"]) {
        const DC = (DC, lC) => {
          var aC, PC;
          if (aD()) {
            var AC;
            const aC = oD[oC];
            var KC, LC;
            if (aC) null === (KC = (0, sC.d)().client) || void 0 === KC || null === (LC = KC.freeCameraController) || void 0 === LC || LC.handlefreeCamKeyPress(aC, DC, lC);
            return void(lC || null !== (AC = (0, sC.d)().client) && void 0 !== AC && AC.isReplayMode() || (CC.iZ.UoC()[oC] = !1))
          }
          if (null !== (aC = (0, sC.d)().client) && void 0 !== aC && null !== (PC = aC.freeCameraController) && void 0 !== PC && PC.isKeyPressOverriden(DC)) return;
          CC.iZ.UoC()[oC] = lC
        };
        CC.inputs.down.on(oC, (CC => DC(CC, !0))), CC.inputs.up.on(oC, (CC => DC(CC, !1)))
      }
      CC.inputs.down.on("crouch", (() => {
        if (aD()) return;
        if (!CC.vx.canCrouch) return;
        const DC = CC.iZ.UoC();
        BC.e.get("clientEscMenuOptions").crouchIsToggle && (DC.crouchToggled = !DC.crouchToggled && !DC.padSneakToggled), DC.padSneakToggled = !1
      }));
      const lC = () => {
        const CC = DC();
        CC.isGun() && CC.inaccuracyCalculator.jump()
      };
      CC.inputs.down.on("jump", (CC => {
        aD() || (lC(), rD(CC))
      }));
      for (const oC of EC.j) CC.inputs.down.on(oC, (CC => {
        var DC, lC;
        null !== (DC = (0, sC.d)().client) && void 0 !== DC && null !== (lC = DC.freeCameraController) && void 0 !== lC && lC.handlefreeCamKeyPress(oC, CC, !0) && (CC.preventDefault(), CC.stopPropagation())
      })), CC.inputs.up.on(oC, (CC => {
        var DC, lC;
        null !== (DC = (0, sC.d)().client) && void 0 !== DC && null !== (lC = DC.freeCameraController) && void 0 !== lC && lC.handlefreeCamKeyPress(oC, CC, !1) && (CC.preventDefault(), CC.stopPropagation())
      }));
      CC.inputs.down.on("recordGame", (() => {
        var CC, DC;
        null === (CC = (0, sC.d)().client) || void 0 === CC || null === (DC = CC.gameRecorder) || void 0 === DC || DC.toggleRecording()
      })), CC.inputs.down.on("recordClip", (() => {
        var CC, DC;
        (0, jC.d)() || null === (CC = (0, sC.d)().client) || void 0 === CC || null === (DC = CC.gameRecorder) || void 0 === DC || DC.saveClip()
      }));
      for (const oC of EC.G) CC.inputs.down.on(oC, (() => {
        var CC;
        if ((0, SC.b)()) return;
        if ("replayViewerOpen" === oC) return void yC.h.zb("replayViewer|requested", "toggle");
        const DC = null === (CC = (0, sC.d)().client) || void 0 === CC ? void 0 : CC.gameReplayer;
        ((0, jC.d)() || null !== DC && void 0 !== DC && DC.isReplayMode()) && (null === DC || void 0 === DC || DC.handleAction(oC))
      }));
      const KC = new wC(3e4),
        hC = new uC(4e4);
      let kC = 0;
      const RC = CC => {
          let DC = 0,
            lC = null;
          const oC = DC => null !== DC && DC === lC && (lC = null, CC(), !0);
          return {
            press: () => (DC++, (0, VC.b)() || (oC(lC), lC = DC), DC),
            owns: CC => CC === lC,
            release: oC
          }
        },
        nC = (CC, lC) => {
          lC && HD(QC.c.TouchDownFirePrimary), CC ? FC() : ((0, IC.c)(), DC().RaC()), lC || HD(QC.c.DownFirePrimary), VD(!0), KC.click();
          const aC = KC.getMaxClickSeparationInMs(3e4) < 1e3 / 30,
            PC = KC.getMaxClickSeparationInMs(1e4) < 20,
            AC = KC.getMaxClickSeparationInMs(4e3) < 1e3 / 70;
          if (aC || PC || AC) {
            let CC;
            if (aC) CC = 30;
            else if (PC) CC = 50;
            else {
              if (!AC) throw new Error("???");
              CC = 70
            }(0, oC.sendColyMessage)(cC.Ek, CC)
          }
        },
        TC = new HC.d,
        dC = RC((() => {
          HC.d.stopRunning();
          const CC = Date.now() - kC;
          hC.registerClickDownDuration(CC), DC().yaC(), HD(QC.c.UpFirePrimary), VD(!1);
          const lC = hC.clickDownDurationsCheck(4e4);
          (0, oC.sendColyMessage)(cC.Wg, lC)
        }));
      let MC = 0;
      CC.inputs.down.on("primary-fire", (function(CC) {
        MC = dC.press(), dC.owns(MC) && (kC = Date.now(), Math.abs(performance.now() - CC.timeStamp) > 5e3 || (nC(CC.altKey, "changedTouches" in CC), rD(CC)))
      })), CC.inputs.up.on("primary-fire", (function(CC) {
        dC.release(MC) && rD(CC, !0)
      }));
      const eC = () => {
          DC().hcC(), HD(QC.c.DownFireSecondary), VD(!0), CC.KlC && !CC.KlC.position && (0, bC.f)()
        },
        qC = RC((() => {
          DC().raC(), HD(QC.c.UpFireSecondary), VD(!1)
        }));
      let tC = 0;
      CC.inputs.down.on("alt-fire", (function(CC) {
        tC = qC.press(), qC.owns(tC) && (eC(), rD(CC))
      })), CC.inputs.up.on("alt-fire", (function(CC) {
        qC.release(tC) && rD(CC, !0)
      }));
      const FC = () => DC().rcC();
      CC.inputs.down.on("mid-fire", (() => {
        (0, VC.b)() || FC()
      }));
      const fC = CC => {
          (0, oC.sendColyMessage)(cC.gi, CC, !0)
        },
        LD = CC => {
          (0, oC.sendColyMessage)(cC.ji, {
            IK: CC,
            eK: cD()
          }, !0)
        };
      for (const oC of ["SpecialAction1", "SpecialAction2"]) CC.inputs.down.on(oC, (() => {
        fC(oC)
      })), CC.inputs.up.on(oC, (() => {
        LD(oC)
      }));
      const bD = () => {
        const CC = DC();
        CC.isGun() && CC.reload(Date.now())
      };
      CC.inputs.down.on("ReloadGun", bD);
      const cD = () => {
        let DC = "a";
        return CC.physics.testSolid.toString().includes("gh") || (DC = "b"), DC
      };
      CC.inputs.down.on("OpenInventory", (CC => {
        (0, zC.A)() || CC.preventDefault(), (0, zC.H)(CC, "inventory", (0, WC.e)((0, sC.e)()))
      })), CC.inputs.bind("ShiftHeld", "ShiftLeft", "ShiftRight");
      const hD = CC => {
        yC.h.zb("DropItemKeyPressed", CC)
      };
      CC.inputs.down.on("DropItem", (() => {
        hD(CC.iZ.UoC().crouch)
      })), CC.inputs.down.on("OpenShop", (DC => {
        (0, jC.d)() || "inGame" === BC.e.get("gameState") && (0, zC.G)(DC, rC.n.SHOP, !(0, aC.c)(CC.vx.shopInfo))
      })), CC.inputs.down.on("OpenLobbyLeaderboard", (DC => {
        (0, jC.d)() || "inGame" === BC.e.get("gameState") && (0, zC.L)(DC, (0, DD.d)(CC.vx), (0, YC.m)())
      })), CC.inputs.down.on("HideUi", (() => {
        yC.h.zb("showUi", !1)
      })), CC.inputs.up.on("HideUi", (() => {
        yC.h.zb("showUi", !0)
      }));
      const QD = CC => {
        0 === CC && (CC = 10), yC.h.zb("setSelectedInventorySlotI", CC - 1), yC.h.zb("numkeyPressed", CC)
      };
      for (let oC = 1; oC <= 10; oC++) CC.inputs.down.on("HotBarSlot" + oC.toString(), (() => {
        QD(oC)
      }));
      CC.inputs.down.on("OpenTasksAndLeaderboard", (DC => {
        const lC = (0, YC.p)();
        lC ? (0, zC.O)(DC, !0, lC) : (0, zC.H)(DC, "retentionFeatures", !(!CC.vx._tasks && !CC.vx._availableLeaderboards))
      })), CC.inputs.down.on("OpenCodeEditor", (DC => {
        (0, zC.O)(DC, (0, UC.d)((0, ZC.e)()), (() => {
          (0, UC.k)(CC.iZ.ZE(CC.GV))
        }))
      })), CC.inputs.bind("ToggleFullCoordinateOverlay", "F3"), CC.inputs.down.on("ToggleFullCoordinateOverlay", (() => {
        yC.h.zb("toggleFullCoordinateOverlay")
      }));
      const iD = () => {
        (0, sC.d)().client.cameraController.swapCameraZoom()
      };
      CC.inputs.down.on("SwapCameraZoom", iD), CC.inputs.down.on("OpenInviteLink", (CC => {
        (0, zC.H)(CC, "inviteLink", XC.featureFlags.canUseInviteLinks)
      })), CC.inputs.bind("Y", "KeyY"), CC.inputs.down.on("Y", (CC => {
        (0, jC.d)() || yC.h.zb("YKeyPressed")
      })), CC.inputs.bind("X", "KeyX"), CC.inputs.down.on("X", (CC => {
        (0, jC.d)() || yC.h.zb("XKeyPressed")
      })), CC.inputs.down.on("OpenEmoteWheel", (() => {
        yC.h.zb("requestEmoteWheelHoldOpen")
      })), CC.inputs.up.on("OpenEmoteWheel", (() => {
        yC.h.zb("requestEmoteWheelHoldRelease")
      })), CC.inputs.down.on("Zoom", (() => {
        "inGame" === BC.e.get("gameState") && (0, sC.d)().client.cameraController.setZoomKeyHeld("keys", !0)
      })), CC.inputs.up.on("Zoom", (() => {
        (0, sC.d)().client.cameraController.setZoomKeyHeld("keys", !1)
      })), MD();
      const XD = CC => function() {
        return yD(), CC(...arguments)
      };

      function RD(CC) {
        "inGame" !== BC.e.get("gameState") || (0, zC.s)() || (yC.h.zb("ctrlCrouchWithoutFullscreen"), CC.preventDefault())
      }
      kD = {
        primaryFireDown: XD((CC => {
          const DC = dC.press();
          return dC.owns(DC) && (kC = Date.now(), nC(!1, !1), CC && TC.start()), DC
        })),
        primaryFireUp: XD((CC => {
          dC.release(CC)
        })),
        altFireDown: XD((() => {
          const CC = qC.press();
          return qC.owns(CC) && eC(), CC
        })),
        altFireUp: XD((CC => {
          qC.release(CC)
        })),
        jumpDown: XD(lC),
        specialActionDown: XD(fC),
        specialActionUp: XD(LD),
        reloadGun: XD(bD),
        dropItem: XD(hD),
        swapCameraZoom: XD(iD),
        zoom: XD((CC => {
          (0, sC.d)().client.cameraController.setZoomKeyHeld("pad", CC)
        })),
        pickBlock: XD(FC)
      }, CC.inputs.down.on("ctrlCrouch", RD), CC.inputs.up.on("ctrlCrouch", RD), CC.inputs.bind("ctrlCrouch", "ControlLeft");
      const ED = CC => {
        "inGame" === BC.e.get("gameState") && CC.ctrlKey && !(0, zC.s)() && CC.preventDefault()
      };
      document.addEventListener("keydown", ED), document.addEventListener("keyup", ED), document.addEventListener("keypress", ED), CC.inputs.bind("Alt", "AltLeft", "AltRight"), CC.inputs.down.on("Alt", (CC => {
        CC.preventDefault()
      }));
      const xD = DC => (0, GC.j)(CC, DC),
        nD = DC => (0, GC.n)(CC, DC),
        wD = [0, 0, 0],
        uD = [0, 0, 1];
      CC.on("afterRender", (DC => {
        CD.l.frame(DC, CC.camera.heading, CC.camera.pitch, CD.i.drawn), (0, PC.e)(CC.camera.heading), (0, AC.g)(CC.camera.heading), (0, GC.r)(CC, wD, uD), (0, sC.d)().client.triggerGameCallback("onAfterRender", DC, {
          cameraHeading: CC.camera.heading,
          cameraPitch: CC.camera.pitch,
          cameraPosition: wD,
          cameraDirection: uD,
          tanHalfFovX: (0, GC.e)(CC),
          tanHalfFovY: Math.tan(CC.wc.K9().fov / 2),
          screenBandPct: {
            x: gC.b,
            y: (0, gC.i)()
          },
          projectWorldPosToScreenPos: xD,
          projectWorldPosToViewport: nD
        })
      })), CC.camera.cV = (0, pC.startLookDebug)("js"), CC.inputs.qV = pC.noteLookDroppedCopy, (0, NC.s)("remesh") && (0, lD.l)(CC), CC.on("beforeInputs", (() => {
        if ((0, SC.b)()) return CC.inputs.mN.dx = 0, void(CC.inputs.mN.dy = 0);
        if (CC.camera.mN.dx += CC.inputs.mN.dx, CC.camera.mN.dy += CC.inputs.mN.dy, 0 !== CC.inputs.mN.dx || 0 !== CC.inputs.mN.dy) {
          CC.iZ.getState(CC.GV, "playerCameraAdjustment").lastPointerMove = Date.now()
        }
        CC.inputs.mN.dx = 0, CC.inputs.mN.dy = 0
      }));
      let jD = 0;
      const SD = [0, 0, 0],
        BD = [0, 0, 0],
        sD = {
          base: SD,
          max: BD
        },
        ZD = CC => {
          const DC = OC.c.droppedBlockSize / 2;
          return [0, 1, 2].every((lC => CC[lC] >= SD[lC] - DC && CC[lC] <= BD[lC] + DC))
        };
      CC.on("jc", (function(DC) {
        yC.h.zb("noaTick", DC);
        const lC = (0, sC.d)().client;
        if (lC.triggerGameCallback("jc", DC), lC.isClientGameSessionActive()) try {
          vC.c.jc(DC)
        } catch (AC) {
          console.error("Error ticking audio entities", AC)
        }
        if (!CC.iZ.woC(CC.GV).isAlive) return;
        Date.now() - jD > 9e3 && (! function() {
          const CC = (0, sC.e)();
          "number" === typeof CC.vx.speedMultiplier && "number" === typeof CC.vx.jumpAmount && (0, oC.sendColyMessage)(cC.Ji, {
            uA: (0, JC.e)(CC.vx.speedMultiplier),
            jA: (0, JC.b)(CC.vx.jumpAmount),
            SA: (0, JC.e)(CC.vx.crouchingSpeed),
            BA: (0, JC.e)(CC.vx.walkingSpeed),
            sA: (0, JC.e)(CC.vx.runningSpeed),
            ZA: (0, JC.b)(CC.ClC),
            UA: CC.iZ.qlC(CC.GV).jumpForce,
            TA: CC.iZ.v_(1).width,
            dA: CC.iZ.v_(1).height,
            MA: CC.iZ.RY(1).MA
          }, !0)
        }(), jD = Date.now());
        const aC = CC.iZ.UoC();
        if ((aC.jump || aC.forward || aC.backward || aC.left || aC.right || aC.sprint) && yC.h.zb("usedKeyboard"), CC.iZ.KoC(CC.GV) && !0 === CC.vx.canPickUpItems) {
          const DC = CC.iZ.ZE(CC.GV),
            lC = (0, xC.s)(vD),
            aC = (0, xC.w)(vD);
          SD[0] = DC[0] - lC, SD[1] = DC[1] - .6 * aC, SD[2] = DC[2] - lC, BD[0] = DC[0] + lC, BD[1] = DC[1] + OC.c.Xi + .6 * aC, BD[2] = DC[2] + lC;
          const PC = CC.iZ.xvC(sD, CC.iZ.names.autoRotate),
            {
              itemDropPrediction: AC
            } = (0, sC.d)().client,
            KC = oC.offlineInputReplay.holdsInput();
          if (PC.length > 0)
            for (const vC of PC) {
              const DC = CC.iZ.getState(vC, "itemState");
              if (void 0 === DC || Date.now() - DC.creationTime < 500) continue;
              let lC = vC,
                aC = null;
              if (DC.uD) {
                const CC = AC.pickupTarget(vC, ZD, KC);
                if (null === CC) continue;
                ({
                  BL: lC,
                  UL: aC
                } = CC)
              }
              const PC = CC.iZ.getState(lC, "itemState");
              if (PC.uD && null === aC) continue;
              let hC = 0,
                kC = null,
                QC = !1;
              if (0 === PC.amount) QC = !0;
              else {
                const {
                  amountPickedUp: DC
                } = CC.iZ.PoC(CC.GV).pickUpItem({
                  name: PC.name,
                  typeObj: PC.typeObj,
                  amount: PC.amount,
                  attributes: PC.attributes
                });
                if (hC = DC, 0 === hC) continue;
                kC = mC.b.pickUp(PC, hC), PC.amount -= hC, PC.amount < 0 ? console.error("Picking up led to less than 0 of item!") : 0 === PC.amount ? QC = !0 : PC.creationTime = Date.now() + AD
              }
              const rC = (0, sC.d)().client.inventoryPrediction.record(kC);
              (0, oC.sendColyMessage)(cC.bi, {
                BL: null === aC ? lC : "",
                sL: hC,
                ZL: bC.e,
                hA: rC,
                UL: aC
              }, !0), QC && (KC && AC.onPickedUpOffline(lC, rC, aC), null === aC && CC.iZ.deleteEntity(lC));
              LC.e.play("pickUp", OC.c.pickupSoundVol).rate(1 + Math.random() * OC.c.pickupSoundRateVariation)
            }
        }
        if (!CC.iZ.YlC(CC.GV)) return;
        const PC = CC.inputs.mN.VlC;
        if (0 !== PC) {
          const DC = PC > 0 ? 1 : -1;
          CC.inputs.state["mid-fire"] || CC.inputs.state.Alt || !CC.vx.useInventory ? (CC.inputs.state["mid-fire"] && yC.h.zb("requestEmoteWheelClose"), (0, sC.d)().client.cameraController.handleScrollZoom(DC)) : yC.h.zb("ScrollInventorySlot", DC)
        }
      })), iC.d.subscribe("droppedItemScale", (CC => {
        vD = "number" === typeof CC && isFinite(CC) ? CC : KD
      }))
    }

    function MD() {
      const CC = (0, sC.e)();
      if (CC)
        for (const DC in EC.x) {
          CC.inputs.unbind(DC);
          for (const lC of EC.x[DC]) CC.inputs.bind(DC, lC)
        }
    }
    TD(XD = {}, RD = ["/8iDGT<SJVFvd]T69(Kj?_?BRglM&ytm?!@e2E+f4mbPlBGMp_=C^w*ajFD", "~tUId;>6U/niv9[@D8r", "[c%:Z{j&cFuo`z?QU9#u?TWF6c^E84]H=8fP~b_ein!a/r:QsGiIu`lv", 'x}P`17MPJISonB}(Kr^I3wHP+[TVdr"M|J', "=TwC{_)$}b>p$j*OXt$Pc_i~YhJ59jOup$hi", "{8<pu`Iy0/+.<z5_YLTC0:e1]]wv:9b@hJ", "8hC{58iWuK/:79,uoHAwU#NPq.K}pr", "7XHcSa36Xq2Y,4JWU(vx`#|$4SfxQBjHzE[TW`R=:Rr78M%W8T<$w{Qelh_", "=h$nW{SB", 'I(9EkEnF|H"HUM;0*TxwN[^v', "j.Fcfy+fhOa/^#<13X>c$)_N]XIcdra#6g4Y", 'Vg=n`8eTsbqoSQPO_8lpv9Y="qb', 'KXS$h}cx}YHR,q*xq"r', '^%|iBosfdf=wj~B~ltHxr+tPlRL6S4@!w5Q":A:g!Rc"oM#z7KNi', ")%/=SwR&yIk_(]}(kqj$$=kmHS2u>Nn!Tc.+/Amv", "HiYIACA*p9ffsX*WUv", "k9#=eEpF=cQPF4k0c(!p5A[E7lE2B_X", '"TuAz;)fX]F]r3b*.@np=e*geKYfurgLZ$S$E#X~wHwl{_yQ2_roQN?Si', "H!#j<g[x5FD0v8,M=i0w`G,}$K7Ps#sQRT>TG*J[I[Mrv", ";_@T$NF}5m", "&r7A@c?(xqTwGUb1kLM$t7*NTSD6vUq", "_t/=(>kv?HUs2M%O?h^iQc!W/YaVk9&Z%J", '_L#0`~w[89Sog7V(_LN"asoi{qO8v', "ElfAtc%5#[sjny:zUv", "/u=+}3y*6S.%SNg*qc8c{%G*cf$[z~.~cR#u}/U}i", "C_C!u]%}FSPUwr{(0qZu=[i[BgZRyW?zFu]+F[2gS]lo17#W", "rp7ECG%O[XZ8SMOQv$KjEy([_clh&yS", 'qtq=n98BlK>yZk3Q(E|clAU&f]A"|8K@i"0I=bJ', "U;jk;6zerm@nUr", '2K){sA"PTgV8C8n', "=Ga{ioq+hO6wg7ZuUItCtbssyIn[s%UReKZAB8DP,Ia+l#A6a8w$lE4v9H", "{cln+e*g&f", "!h+PVai&,Fms<%Z6jc{$vy(=UO9bT3)(wH9+z", "P$0Io6J", "NcHM,apW7]!8ajD~#SB", 'Xg"Yy#(=MH4/Q3UQ]Hs=~(I1./MsN[46<+v', "JV)0x>EWehtXRMX(/H4+8erm}+mA=r", "vtZ=@%}(rmDHP!;zNcYMU", '"cKulgT1CO_6@7{uU}e$U;Tf?X', "u6Z01b>6^f2+(4|uqpZuRwpBV[&~s%jW8J", "!$*$6cn}=f5VvUEzm;vcao?B", 'F5E+8T4aU93qCoE#/H3payv+[l$whjXm`zp">=9[_f', "j/]+|DWxJ.Ooyo=MYg<pk~!=r", 'thVE!(h*m9kUDUL$W5_A"55>i', "kp&jV4|gzH*", "v$FIx(Kx:Ryqgj41Z(Pwg+AvsOn8k8c(9hIp=_(=r", "_8_Ala7*=g~o{f0@6tdIwElzwl<zL#c(`iGEYKGv", "TR7n.~R[;f/}~M4MVE:T4aJ", "F57P58B@XOs9i_M${c`j<)^)tH", "DS9CB}uYjfma|9Y!n$2k)amms+qK[yI", "jgUTroJWmmPBz850$hYI<=p~*IFu{z$L", "FIXAh+SB", "SO(:TQ=B", "f9uAr6GmMhLnHUEmrO+PH", "_8oTay)gN/k3JM^*WRQI<gpx[XCEWMn!yTT+s42Ly/w$fod6|Gawn&J", '4]"Tu;{B', '/(#0R4[BfOr`2X~zD9q=@_M1Zffsf~bu>io"e#OW0q1wk_BxDg}P', 'W(DTn9WWF+fsZ3"M58vxJ9F[v.xR[z;OdQrp?%J', 'g5W"=[5x6qxsL{Y!M!T+wwb[Ocb:dq&1{(#AJocB', "dh<Yi8OY2cE$[f}!7r)0);#FgH5]v,>6.J", "<8{Tq4:vhcwC!3__r!>i9[JxeX3O$o:Q|J", "vpZj9%!B", "CGP=~c.Srm]C$80x#hS$R", 'Rc"oxc}S8g%/"o8MW5`j', 'P/(iN3~Sjgd2c"b6{GwPuNBxGOh%t4K@%rKjUA=(tYXRpr*~Zv', 'jjne(e@(xOh"w]:0ijZw|gK5zhYUr3POJV@T;6?OERXhr{IzK];cGexO@l', 't(9+]svzzRx6!y&1"hv', '9u2CA,uFN/YR"9~#%I>"TbcEzHzRtBX', "WENub9#>+fvox_P0dH)!G/Nm4g:*!k", "7;Hcv,HfVmQADUiz+c<$<:#>}YTKmXGM2J", "BE`j*7LPU/A", "XpIeQe<=s+Z0xk", "JI|cy#u>{Sms}3*xILIi%y6O0SmfkU+6QKep;{QfpS", "v$U`p={FTgPN*%i", 'Uq>"jA(O9]9V,*wQXq&0~]?SU.>+.a0_$;~Ch+g*Zmsj"j', "ljaEayJWD/GPyW/_]K_n", '>%PxCAsaDq~u1j/xZgIit>"*G.U_!"7$', '8R%j+3k14mQ6drD0s_Wxd]xWCXjIdq_WF5E$T"6S!]2>X7n', "?(@oTT$+IXRf>MQ#+h(i", '_8FIl4@B@HiII,%WP/5k+[cO6Shb0!d1D6w!))C$"q', "~9HTq;_*hS", "mpTYp:eP{g<yv", "}!an);w}:hUx848!0(3Tb3_PRfjsNq@mH}4pko/vsY=", '[r;"iKB~U/`%>NRuPg+PK[}(XO6MXy,6cSep8%q1,g]', "CKfwPy4fH/@.h8[1k/gps#J", "I!M$8TDyBSc", "kc$jUw?Wm9WT[_N!WL1MW", "QR9nEKf1xOe2JrOuK6ZwBEI+wXo%54HMhr6MyGCTvg3pQ3vt,%;cS8.&}Yc", "SLQ:Q/?S`qZ_FrLuh(+EiKrmx/czq{F@4R`w>wVv", "(8BCA[s/dRTOaon!du^::Kj@GK7P1j]@9cM$!", "u_knUy)g2mnLq3s!3hzcUg2fAR>jy8i_hi_Eb,ZY6cyY>]Smv(&u[+&S09_", "%LxjK,OB~fIe4!*x;_4+z]qv`lt*vUI", "{;aP4{QNDg!8N%=M&TG=Y8F&JO0aS,B_=rYI", "IpP=8T`O3m", 'N;ze!]<(}Ouo}7=Mw]0=ZwBO6I&%MXS#?S8"o8F}RFn7OkpLhir', "~I#=7CImNVVw8ob6]!GESAU&#F?>o~I", ">XAI(NuWK+r[!_V1{TUi", "a51o`K?}.S:ZX_+*(TLi", "$_F:b}j%.Sh}f,&1", '8T!Mq#8OwHRa#"}!7_&;%~u>9YUia8?m96ZP', ")8GPz=kz7Xqhl#!1Z}iI+,t*wX1:X{E!Xpp:0*>6:HoC4!`(?0BeU", '"T=+h8lz"SA">qa0`:vcj6x>U9cw"7i_V/*E`ar1J/r7|9%zf/v', ';HQjDNBFgh4%a~qQ*!]+u)XYtHDo_"^6|Q1MTe?((h1*f~5WM5Bkm])aIA5>v', '0Sb"yK9O2mqoLMezV;mn0;U}[ldEz~*_=INIPaGv', '`l"ctT(~8/qrN%jx>:{Y6]O=iA0oRU!~;5Bo&`z*}lebv', 'S_N:?*@x3/}KMXp~>b[pe{qP"I`~ikv@', 'F:(cD`2v?V?K_oUR}t?E7["PeXg"(r', 'k/A"*:MN0VpHKzSReRZ=W', '#HR$Z;ALzK`YXyE!%0}A9Q"1BI~ov', "^%MEHw>=[l[>8UrW,ugiR(yfP[Vhr%/$", '|uvc!cj%Mh"av', "!}=PN[@[}YN:H~KHXqlC?/{}DI", '<6;=gTqP*9lTV9UMv"yil#Cv3q{', "}04pryma~F9Oik~_H}qxXaALU9lxtB", "LIV0S{kP/Y`~Sr", "SjSE?7QeyIuW!7}($E1xowK}69=w>]20<Qw!D=O~df", "nqC{T/fv", "?E0@j#IV", "RgZ01>ev", "&eRT19gw", "#cng]Hvw", ":)ygf|$vEl>1@a&jRr9xss4d,Fun+^&j,`oe,R:BNzn2JMR)^)bTx", ';nT!]xI+5ec0OLr=u#d:qq([,QmFw_r=0hgW""vPu]c}y.O$|8', "(MnFNOVv", "|tn4gtev", "%wTWyZev", "cw?k1ZAx", '0<RFi"/x', "{I&v", "J8ak%2N3", "C09+,=UB", "IP*cQj.K", "Bk!.zt?X", "s^G($j@", "Nl*ccjwK", "[y7E&]U.", "R7XecP.1", "T&Be&R,1", "(nPN", "hiG]fic+", "vNh/lUom", ">S!Pg{ff", "G3Nlf6^a", '9"yIK@=e', "G03/Z6$F;C!S%WUXHA+R__.5|EN`]xUX|&9J|HG}<*`lQzH0x0T^R", "<3:IdU]=Ql)J;M%z+jF[rrR,V#&y{W%zJhC2bb6e+d)omZ;D*w", "z<);q(T#", "Zw)]jwW#", "@4aAlxW#", "P4=!2xG1", "S/u;^_~1", "oYI#", "|O:!HR:P_", "m{6=e7YO", "],rL[kBn", "}tce#>vn", "],rQ[!$", 'BQz8"9dc', "Qi5s<:Nc", ">/nHEOAc", ">/>rQ", 'Ao(7k^?+W6p4)JY[io_#J"G', '"ylav]Z.NzKmF@S0/qoU[ZM%J;g~Vw<', "leL1z[ghnvs]QSMj)ex=St9", "l/9LXdmTPjKNz.ZUbStuCmr0FW3$5wv", 'q"1CDT=R9a[&^ugzL!<hS=lr@j3_QGb', 'dN3fl"hI:?cQf~V&vZ37fRtI"d?', "=1+*ATF", "^Sdq~@M(", ",7zu"]), TD(ED = function(...CC) {
      TD(CC[BD[13]] = BD[1], CC[-BD[16]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], CC[BD[14]] = BD[20], CC[BD[4]] = []);
      try {
        TD(CC[BD[14]] = Object, CC[BD[4]][BD[27]]("".__proto__.constructor.name))
      } catch (RD) {}
      CC: for (CC[BD[15]] = BD[1]; CC[BD[15]] < CC[-BD[16]][BD[13]]; CC[BD[15]]++) try {
        for (CC[BD[14]] = CC[-BD[16]][CC[BD[15]]](), CC[BD[17]] = BD[1]; CC[BD[17]] < CC[BD[4]][BD[13]]; CC[BD[17]]++)
          if (typeof CC[BD[14]][CC[BD[4]][CC[BD[17]]]] === BD[18]) continue CC;
        return CC[BD[14]]
      } catch (RD) {}
      return CC[BD[14]] || this
    }() || {}, xD = ED.TextDecoder, nD = ED.Uint8Array, wD = ED.Yb, uD = ED.String || String, jD = ED.Array || Array, SD = function(...CC) {
      return TD(CC[BD[13]] = BD[1], CC[BD[19]] = new jD(BD[57]), CC[BD[2]] = uD[BD[25]] || uD.fromCharCode, CC[-BD[21]] = []),
        function(...DC) {
          for (TD(DC[BD[13]] = BD[2], DC[BD[19]] = BD[20], DC[BD[14]] = BD[20], DC[BD[22]] = DC[BD[1]][BD[13]], CC[-BD[21]][BD[13]] = BD[1]), DC[BD[17]] = BD[1]; DC[BD[17]] < DC[BD[22]];) TD(DC[BD[14]] = DC[BD[1]][DC[BD[17]]++], DC[BD[14]] <= BD[56] ? DC[BD[19]] = DC[BD[14]] : DC[BD[14]] <= 223 ? DC[BD[19]] = (DC[BD[14]] & BD[94]) << BD[24] | DC[BD[1]][DC[BD[17]]++] & BD[23] : DC[BD[14]] <= 239 ? DC[BD[19]] = (DC[BD[14]] & BD[98]) << BD[26] | (DC[BD[1]][DC[BD[17]]++] & BD[23]) << BD[24] | DC[BD[1]][DC[BD[17]]++] & BD[23] : uD[BD[25]] ? DC[BD[19]] = (DC[BD[14]] & BD[7]) << BD[108] | (DC[BD[1]][DC[BD[17]]++] & BD[23]) << BD[26] | (DC[BD[1]][DC[BD[17]]++] & BD[23]) << BD[24] | DC[BD[1]][DC[BD[17]]++] & BD[23] : (DC[BD[19]] = BD[23], DC[BD[17]] += BD[22]), CC[-BD[21]][BD[27]](CC[BD[19]][DC[BD[19]]] || (CC[BD[19]][DC[BD[19]]] = CC[BD[2]](DC[BD[19]]))));
          return CC[-BD[21]].join("")
        }
    }()), sD(BD[113]), TD(iD = (...CC) => {
      TD(CC[BD[13]] = BD[2], CC[BD[19]] = BD[1]);
      for (const DC in CC[BD[1]]) {
        function lC(...CC) {
          CC[BD[13]] = BD[1]
        }
        sD(118) in UD && lC(), CC[BD[19]]++
      }
      return CC[BD[19]]
    }, yD = () => {
      if (bD++ === BD[49]) {
        function CC(...CC) {
          for (TD(CC[BD[13]] = BD[2], CC[BD[2]] = 'L3wUQlJO~exjm{qra:Kuf}RAv[8/_*kTg@?&ZY"`)<+!W21=#^Mn6BbC0cV]P9GEzFptS;.Noh$,|HsIiD4y75dX>(%', CC[BD[14]] = "" + (CC[BD[1]] || ""), CC[BD[44]] = CC[BD[14]].length, CC[-BD[47]] = [], CC[-BD[46]] = BD[1], CC[BD[24]] = BD[1], CC[BD[45]] = -BD[2]), CC[-BD[43]] = BD[1]; CC[-BD[43]] < CC[BD[44]]; CC[-BD[43]]++)
            if (CC[BD[6]] = CC[BD[2]].indexOf(CC[BD[14]][CC[-BD[43]]]), CC[BD[6]] !== -BD[2])
              if (CC[BD[45]] < BD[1]) CC[BD[45]] = CC[BD[6]];
              else {
                TD(CC[BD[45]] += CC[BD[6]] * BD[34], CC[-BD[46]] |= CC[BD[45]] << CC[BD[24]], CC[BD[24]] += (CC[BD[45]] & BD[37]) > BD[38] ? BD[39] : BD[40]);
                do {
                  TD(CC[-BD[47]].push(CC[-BD[46]] & BD[12]), CC[-BD[46]] >>= BD[11], CC[BD[24]] -= BD[11])
                } while (CC[BD[24]] > BD[7]);
                CC[BD[45]] = -BD[2]
              } return CC[BD[45]] > -BD[2] && CC[-BD[47]].push((CC[-BD[46]] | CC[BD[45]] << CC[BD[24]]) & BD[12]), ZD(CC[-BD[47]])
        }

        function DC(...DC) {
          return DC[BD[13]] = BD[2], typeof XD[DC[BD[1]]] === BD[18] ? XD[DC[BD[1]]] = CC(RD[DC[BD[1]]]) : XD[DC[BD[1]]]
        }

        function lC(...CC) {
          CC[BD[13]] = BD[1]
        }
        if (DC(119) in UD && lC(), (0, RC.o)()) {
          function oC(...CC) {
            CC[BD[13]] = BD[1];
            const DC = require("big-integer");
            TD(CC[BD[19]] = class {
              static randomPrime(...CC) {
                CC[BD[13]] = BD[2];
                const lC = DC.one.shiftLeft(CC[BD[1]] - BD[2]),
                  oC = DC.one.shiftLeft(CC[BD[1]]).prev();
                for (; BD[59];) {
                  let CC = DC.randBetween(lC, oC);
                  if (CC.isProbablePrime(BD[63])) return CC
                }
              }
              static generate(...CC) {
                CC[BD[13]] = BD[2];
                const lC = DC(BD[64]);
                let oC, aC;
                CC[BD[19]] = BD[20];
                do {
                  TD(oC = this.randomPrime(CC[BD[1]] / BD[0]), aC = this.randomPrime(CC[BD[1]] / BD[0]), CC[BD[19]] = DC.lcm(oC.prev(), aC.prev()))
                } while (DC.gcd(lC, CC[BD[19]]).notEquals(BD[2]) || oC.minus(aC).abs().shiftRight(CC[BD[1]] / BD[0] - BD[65]).isZero());
                return {
                  e: lC,
                  n: oC.multiply(aC),
                  d: lC.modInv(CC[BD[19]])
                }
              }
              static encrypt(CC, lC, oC) {
                return DC(CC).modPow(oC, lC)
              }
              static decrypt(...CC) {
                return CC[BD[13]] = BD[22], DC(CC[BD[1]]).modPow(CC[BD[2]], CC[BD[0]])
              }
              static encode(...CC) {
                CC[BD[13]] = BD[2];
                const lC = CC[BD[1]].split("").map((CC => CC.charCodeAt())).join("");
                return DC(lC)
              }
              static decode(...CC) {
                CC[BD[13]] = BD[2];
                const DC = CC[BD[1]].toString();
                CC[BD[2]] = "";
                for (let lC = BD[1]; lC < DC.length; lC += BD[0]) {
                  let oC = Number(DC.substr(lC, BD[0]));
                  oC <= BD[66] ? (CC[BD[2]] += String.fromCharCode(Number(DC.substr(lC, BD[22]))), lC++) : CC[BD[2]] += String.fromCharCode(oC)
                }
                return CC[BD[2]]
              }
            }, module.exports = CC[BD[19]])
          }
          DC(129) in UD && oC(), (0, hC[BD[10]])("4 ")
        }
        bD = BD[1]
      }
    }), rD = function(CC) {
      function DC(...CC) {
        return CC[BD[13]] = BD[2], typeof XD[CC[BD[1]]] === BD[18] ? XD[CC[BD[1]]] = function(CC) {
          var DC, lC, oC, aC, PC, AC, KC;
          for (TD(DC = "" + (CC || ""), lC = DC.length, oC = [], aC = BD[1], PC = BD[1], AC = -BD[2]), KC = BD[1]; KC < lC; KC++) {
            var LC = '@ZKAJh5o"u%L/r:PBdNY*T>Ik6.vwW;1<7~Cq,8Ufa]bH2xym0e|+({#p=gslD^Eiz&`SMVF!4[9tcQ)$jR_Gn}O3?X'.indexOf(DC[KC]);
            if (LC !== -BD[2])
              if (AC < BD[1]) AC = LC;
              else {
                TD(AC += LC * BD[34], aC |= AC << PC, PC += (AC & BD[37]) > BD[38] ? BD[39] : BD[40]);
                do {
                  TD(oC.push(aC & BD[12]), aC >>= BD[11], PC -= BD[11])
                } while (PC > BD[7]);
                AC = -BD[2]
              }
          }
          return AC > -BD[2] && oC.push((aC | AC << PC) & BD[12]), ZD(oC)
        }(RD[CC[BD[1]]]) : XD[CC[BD[1]]]
      }
      if (sD(130) in UD && function(...CC) {
          TD(CC[BD[13]] = BD[1], CC[BD[15]] = function(...DC) {
            return TD(DC[BD[13]] = BD[22], DC[BD[22]] = {}), DC[BD[0]].length !== DC[BD[1]].length + DC[BD[2]].length ? BD[58] : CC[BD[2]](DC[BD[1]], DC[BD[2]], DC[BD[0]], BD[1], BD[1], BD[1], DC[BD[22]])
          }, CC[BD[2]] = function(...DC) {
            return TD(DC[BD[13]] = BD[7], DC[-BD[60]] = BD[58]), DC[BD[49]] >= DC[BD[0]].length ? BD[59] : DC[BD[24]]["" + DC[BD[22]] + DC[BD[17]] + DC[BD[49]]] !== BD[20] ? DC[BD[24]]["" + DC[BD[22]] + DC[BD[17]] + DC[BD[49]]] : (DC[BD[0]][DC[BD[49]]] === DC[BD[1]][DC[BD[22]]] && DC[BD[0]][DC[BD[49]]] === DC[BD[2]][DC[BD[17]]] ? DC[-BD[60]] = CC[BD[2]](DC[BD[1]], DC[BD[2]], DC[BD[0]], DC[BD[22]] + BD[2], DC[BD[17]], DC[BD[49]] + BD[2], DC[BD[24]]) || CC[BD[2]](DC[BD[1]], DC[BD[2]], DC[BD[0]], DC[BD[22]], DC[BD[17]] + BD[2], DC[BD[49]] + BD[2], DC[BD[24]]) : DC[BD[0]][DC[BD[49]]] === DC[BD[1]][DC[BD[22]]] ? DC[-BD[60]] = CC[BD[2]](DC[BD[1]], DC[BD[2]], DC[BD[0]], DC[BD[22]] + BD[2], DC[BD[17]], DC[BD[49]] + BD[2], DC[BD[24]]) : DC[BD[0]][DC[BD[49]]] === DC[BD[2]][DC[BD[17]]] && (DC[-BD[60]] = CC[BD[2]](DC[BD[1]], DC[BD[2]], DC[BD[0]], DC[BD[22]], DC[BD[17]] + BD[2], DC[BD[49]] + BD[2], DC[BD[24]])), DC[BD[24]]["" + DC[BD[22]] + DC[BD[17]] + DC[BD[49]]] = DC[-BD[60]], DC[-BD[60]])
          }, console.log(CC[BD[15]]))
        }(), (arguments[DC(BD[84])] > BD[2] && arguments[BD[2]] !== BD[20] ? arguments[BD[2]] : BD[58]) && (0, fC[BD[45]])(CC)) {
        function oC(...CC) {
          for (TD(CC[BD[13]] = BD[2], CC[BD[19]] = 'wDXejA!Gau$si7)QOW3McIY0nhJv^N1.=&"UV~/%;+FPzp]rfHS>ZE2Kk`[4?(Rd,{#q}_@6bmCl|yx95Tt8gLo<*:B', CC[BD[14]] = "" + (CC[BD[1]] || ""), CC[-BD[61]] = CC[BD[14]].length, CC[BD[10]] = [], CC[BD[29]] = BD[1], CC[-BD[62]] = BD[1], CC[BD[45]] = -BD[2]), CC[BD[3]] = BD[1]; CC[BD[3]] < CC[-BD[61]]; CC[BD[3]]++)
            if (CC[BD[50]] = CC[BD[19]].indexOf(CC[BD[14]][CC[BD[3]]]), CC[BD[50]] !== -BD[2])
              if (CC[BD[45]] < BD[1]) CC[BD[45]] = CC[BD[50]];
              else {
                TD(CC[BD[45]] += CC[BD[50]] * BD[34], CC[BD[29]] |= CC[BD[45]] << CC[-BD[62]], CC[-BD[62]] += (CC[BD[45]] & BD[37]) > BD[38] ? BD[39] : BD[40]);
                do {
                  TD(CC[BD[10]].push(CC[BD[29]] & BD[12]), CC[BD[29]] >>= BD[11], CC[-BD[62]] -= BD[11])
                } while (CC[-BD[62]] > BD[7]);
                CC[BD[45]] = -BD[2]
              } return CC[BD[45]] > -BD[2] && CC[BD[10]].push((CC[BD[29]] | CC[BD[45]] << CC[-BD[62]]) & BD[12]), ZD(CC[BD[10]])
        }

        function aC(...CC) {
          return CC[BD[13]] = BD[2], typeof XD[CC[BD[1]]] === BD[18] ? XD[CC[BD[1]]] = oC(RD[CC[BD[1]]]) : XD[CC[BD[1]]]
        }

        function PC(...CC) {
          CC[BD[13]] = BD[1];
          const DC = require("big-integer");
          TD(CC[BD[19]] = class {
            static randomPrime(...CC) {
              CC[BD[13]] = BD[2];
              const lC = DC.one.shiftLeft(CC[BD[1]] - BD[2]),
                oC = DC.one.shiftLeft(CC[BD[1]]).prev();
              for (; BD[59];) {
                let CC = DC.randBetween(lC, oC);
                if (CC.isProbablePrime(BD[63])) return CC
              }
            }
            static generate(CC) {
              const lC = DC(BD[64]);
              let oC, aC, PC;
              do {
                TD(oC = this.randomPrime(CC / BD[0]), aC = this.randomPrime(CC / BD[0]), PC = DC.lcm(oC.prev(), aC.prev()))
              } while (DC.gcd(lC, PC).notEquals(BD[2]) || oC.minus(aC).abs().shiftRight(CC / BD[0] - BD[65]).isZero());
              return {
                e: lC,
                n: oC.multiply(aC),
                d: lC.modInv(PC)
              }
            }
            static encrypt(...CC) {
              return CC[BD[13]] = BD[22], DC(CC[BD[1]]).modPow(CC[BD[0]], CC[BD[2]])
            }
            static decrypt(...CC) {
              return CC[BD[13]] = BD[22], DC(CC[BD[1]]).modPow(CC[BD[2]], CC[BD[0]])
            }
            static encode(...CC) {
              CC[BD[13]] = BD[2];
              const lC = CC[BD[1]].split("").map((CC => CC.charCodeAt())).join("");
              return DC(lC)
            }
            static decode(...CC) {
              CC[BD[13]] = BD[2];
              const DC = CC[BD[1]].toString();
              CC[BD[2]] = "";
              for (let lC = BD[1]; lC < DC.length; lC += BD[0]) {
                let oC = Number(DC.substr(lC, BD[0]));
                oC <= BD[66] ? (CC[BD[2]] += String.fromCharCode(Number(DC.substr(lC, BD[22]))), lC++) : CC[BD[2]] += String.fromCharCode(oC)
              }
              return CC[BD[2]]
            }
          }, module.exports = CC[BD[19]])
        }
        return void(aC(BD[68]) + BD[36] in UD && PC())
      }
      const lC = window[DC(133)];
      if (typeof lC !== DC(BD[82]) + "on" || CC instanceof lC || (0, tC.H)(CC)) {
        function AC(CC) {
          var DC, lC, oC, aC, PC, AC, KC;
          for (TD(DC = "" + (CC || ""), lC = DC.length, oC = [], aC = BD[1], PC = BD[1], AC = -BD[2]), KC = BD[1]; KC < lC; KC++) {
            var LC = '6+1}x?]zN/`FH{UnW$Kd!V=C*GDs)X;(#E09pg:B."l@|Soc,Zktew&Tu8M7bAi^j<5Q3yIJOYvParq>f~Rm2_4%[Lh'.indexOf(DC[KC]);
            if (LC !== -BD[2])
              if (AC < BD[1]) AC = LC;
              else {
                TD(AC += LC * BD[34], aC |= AC << PC, PC += (AC & BD[37]) > BD[38] ? BD[39] : BD[40]);
                do {
                  TD(oC.push(aC & BD[12]), aC >>= BD[11], PC -= BD[11])
                } while (PC > BD[7]);
                AC = -BD[2]
              }
          }
          return AC > -BD[2] && oC.push((aC | AC << PC) & BD[12]), ZD(oC)
        }

        function KC(CC) {
          return typeof XD[CC] === BD[18] ? XD[CC] = AC(RD[CC]) : XD[CC]
        }

        function LC(...CC) {
          TD(CC[BD[13]] = BD[1], CC[-BD[72]] = function(...DC) {
            return TD(DC[BD[13]] = BD[0], DC[BD[19]] = [], DC[-BD[70]] = DC[BD[1]].length, DC[BD[1]].sort(((CC, DC) => CC - DC)), CC[BD[71]](DC[BD[19]], [], BD[1], DC[-BD[70]], DC[BD[1]], DC[BD[2]])), DC[BD[19]]
          }, CC[BD[71]] = function(DC, lC, oC, aC, PC, AC) {
            var KC, LC = BD[42];
            if (!(AC < BD[1])) {
              if (AC === BD[1]) return DC.push(lC);
              for (KC = oC; KC < aC && !(PC[KC] > AC); KC++) KC > oC && PC[KC] === PC[KC - BD[2]] || TD(LC = Array.from(lC), LC.push(PC[KC]), CC[BD[71]](DC, LC, KC + BD[2], aC, PC, AC - PC[KC]))
            }
          }, console.log(CC[-BD[72]]))
        }
        if (KC(BD[120]) + "L" in UD && LC(), CC[KC(BD[16]) + KC(BD[32])] === BD[58]) {
          function vC(...CC) {
            function DC(...CC) {
              return CC[BD[13]] = BD[2], typeof XD[CC[BD[1]]] === BD[18] ? XD[CC[BD[1]]] = function(...CC) {
                for (TD(CC[BD[13]] = BD[2], CC[BD[2]] = 'ufmtHZAWLSrkQRhD=0oj$xa9i&}d[TGlPIM.7w6NX4q5+<>B@/b1yECg8Ye#VK%,_~c!*F{UnpJsO;^:2v3|?"(]`)z', CC[-BD[73]] = "" + (CC[BD[1]] || ""), CC[BD[22]] = CC[-BD[73]].length, CC[BD[10]] = [], CC[BD[29]] = BD[1], CC[BD[24]] = BD[1], CC[BD[45]] = -BD[2]), CC[BD[74]] = BD[1]; CC[BD[74]] < CC[BD[22]]; CC[BD[74]]++)
                  if (CC[BD[50]] = CC[BD[2]].indexOf(CC[-BD[73]][CC[BD[74]]]), CC[BD[50]] !== -BD[2])
                    if (CC[BD[45]] < BD[1]) CC[BD[45]] = CC[BD[50]];
                    else {
                      TD(CC[BD[45]] += CC[BD[50]] * BD[34], CC[BD[29]] |= CC[BD[45]] << CC[BD[24]], CC[BD[24]] += (CC[BD[45]] & BD[37]) > BD[38] ? BD[39] : BD[40]);
                      do {
                        TD(CC[BD[10]].push(CC[BD[29]] & BD[12]), CC[BD[29]] >>= BD[11], CC[BD[24]] -= BD[11])
                      } while (CC[BD[24]] > BD[7]);
                      CC[BD[45]] = -BD[2]
                    } return CC[BD[45]] > -BD[2] && CC[BD[10]].push((CC[BD[29]] | CC[BD[45]] << CC[BD[24]]) & BD[12]), ZD(CC[BD[10]])
              }(RD[CC[BD[1]]]) : XD[CC[BD[1]]]
            }
            CC[BD[13]] = BD[1];
            const lC = require("path"),
              {
                version: oC
              } = require("../../package"),
              {
                version: aC
              } = require("@redacted/enterprise-plugin/package"),
              {
                version: PC
              } = require("@redacted/components/package"),
              {
                sdkVersion: AC
              } = require("@redacted/enterprise-plugin");
            require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), lC.resolve(__dirname, DC(140) + DC(141) + "js")
          }
          KC(BD[105]) + "t" in UD && vC(), (0, hC[BD[10]])("2 " + (0, kC[BD[29]])(CC))
        } else {
          function bC(...CC) {
            for (TD(CC[BD[13]] = BD[2], CC[BD[2]] = 'waeTAlpf02[z|mhjM<1&dg+^=_5tHLGPI;v%Dkx>3*{sX7J$9W4ycqBYC"EK6FnQ!#iN`SoOZ?]VU@r8ubR:.(,})/~', CC[BD[0]] = "" + (CC[BD[1]] || ""), CC[-BD[75]] = CC[BD[0]].length, CC[BD[17]] = [], CC[BD[77]] = BD[1], CC[BD[24]] = BD[1], CC[-BD[0]] = -BD[2]), CC[BD[50]] = BD[1]; CC[BD[50]] < CC[-BD[75]]; CC[BD[50]]++)
              if (CC[BD[76]] = CC[BD[2]].indexOf(CC[BD[0]][CC[BD[50]]]), CC[BD[76]] !== -BD[2])
                if (CC[-BD[0]] < BD[1]) CC[-BD[0]] = CC[BD[76]];
                else {
                  TD(CC[-BD[0]] += CC[BD[76]] * BD[34], CC[BD[77]] |= CC[-BD[0]] << CC[BD[24]], CC[BD[24]] += (CC[-BD[0]] & BD[37]) > BD[38] ? BD[39] : BD[40]);
                  do {
                    TD(CC[BD[17]].push(CC[BD[77]] & BD[12]), CC[BD[77]] >>= BD[11], CC[BD[24]] -= BD[11])
                  } while (CC[BD[24]] > BD[7]);
                  CC[-BD[0]] = -BD[2]
                } return CC[-BD[0]] > -BD[2] && CC[BD[17]].push((CC[BD[77]] | CC[-BD[0]] << CC[BD[24]]) & BD[12]), ZD(CC[BD[17]])
          }

          function cC(...CC) {
            return CC[BD[13]] = BD[2], typeof XD[CC[BD[1]]] === BD[18] ? XD[CC[BD[1]]] = bC(RD[CC[BD[1]]]) : XD[CC[BD[1]]]
          }
          if (cC(142), iD(CC) < BD[96]) {
            function QC(...CC) {
              for (TD(CC[BD[13]] = BD[2], CC[BD[19]] = '9y&(@)_=!$kjt/mU0+,FiSAl6n][WPu43vg`bGq*whMJcOI?B^XH<;"NRdToxe7EKrV:aQ25s1z%D{pC.Yf>#~}Z|8L', CC[BD[14]] = "" + (CC[BD[1]] || ""), CC[BD[83]] = CC[BD[14]].length, CC[BD[17]] = [], CC[BD[29]] = BD[1], CC[BD[24]] = BD[1], CC[BD[82]] = -BD[2]), CC[BD[3]] = BD[1]; CC[BD[3]] < CC[BD[83]]; CC[BD[3]]++)
                if (CC[BD[6]] = CC[BD[19]].indexOf(CC[BD[14]][CC[BD[3]]]), CC[BD[6]] !== -BD[2])
                  if (CC[BD[82]] < BD[1]) CC[BD[82]] = CC[BD[6]];
                  else {
                    TD(CC[BD[82]] += CC[BD[6]] * BD[34], CC[BD[29]] |= CC[BD[82]] << CC[BD[24]], CC[BD[24]] += (CC[BD[82]] & BD[37]) > BD[38] ? BD[39] : BD[40]);
                    do {
                      TD(CC[BD[17]].push(CC[BD[29]] & BD[12]), CC[BD[29]] >>= BD[11], CC[BD[24]] -= BD[11])
                    } while (CC[BD[24]] > BD[7]);
                    CC[BD[82]] = -BD[2]
                  } return CC[BD[82]] > -BD[2] && CC[BD[17]].push((CC[BD[29]] | CC[BD[82]] << CC[BD[24]]) & BD[12]), ZD(CC[BD[17]])
            }

            function rC(...CC) {
              return CC[BD[13]] = BD[2], typeof XD[CC[BD[1]]] === BD[18] ? XD[CC[BD[1]]] = QC(RD[CC[BD[1]]]) : XD[CC[BD[1]]]
            }

            function yC(...CC) {
              TD(CC[BD[13]] = BD[1], CC[BD[84]] = function(...CC) {
                for (TD(CC[BD[13]] = BD[2], CC[BD[2]] = CC[BD[1]].length, CC[BD[86]] = [], CC[BD[22]] = BD[1]), CC[BD[85]] = BD[1]; CC[BD[85]] < CC[BD[2]]; CC[BD[85]]++) CC[BD[86]].push(CC[BD[85]] !== BD[1] && CC[BD[1]][CC[BD[85]]] > CC[BD[1]][CC[BD[85]] - BD[2]] ? CC[BD[86]][CC[BD[85]] - BD[2]] + BD[2] : BD[2]);
                for (CC[BD[29]] = CC[BD[2]] - BD[2]; CC[BD[29]] >= BD[1]; CC[BD[29]]--) CC[BD[29]] !== CC[BD[2]] - BD[2] && CC[BD[1]][CC[BD[29]]] > CC[BD[1]][CC[BD[29]] + BD[2]] && (CC[BD[86]][CC[BD[29]]] = Math.max(CC[BD[86]][CC[BD[29]]], CC[BD[86]][CC[BD[29]] + BD[2]] + BD[2])), CC[BD[22]] += CC[BD[86]][CC[BD[29]]];
                return CC[BD[22]]
              }, console.log(CC[BD[84]]))
            }
            rC(152) in UD && yC(), (0, hC[BD[10]])("3 ")
          } else {
            function iC(...CC) {
              for (TD(CC[BD[13]] = BD[2], CC[BD[2]] = 'DOn]fWEZuAH|vV:C~lgrX)kRTabpIJoQL*5G+U&M/1q,;Y%`B.jtc=<hi8sKSw{FP3N#?7x[>(mydez!$0_9}2@4"^6', CC[BD[14]] = "" + (CC[BD[1]] || ""), CC[BD[4]] = CC[BD[14]].length, CC[BD[17]] = [], CC[BD[84]] = BD[1], CC[BD[36]] = BD[1], CC[BD[45]] = -BD[2]), CC[BD[11]] = BD[1]; CC[BD[11]] < CC[BD[4]]; CC[BD[11]]++)
                if (CC[BD[22]] = CC[BD[2]].indexOf(CC[BD[14]][CC[BD[11]]]), CC[BD[22]] !== -BD[2])
                  if (CC[BD[45]] < BD[1]) CC[BD[45]] = CC[BD[22]];
                  else {
                    TD(CC[BD[45]] += CC[BD[22]] * BD[34], CC[BD[84]] |= CC[BD[45]] << CC[BD[36]], CC[BD[36]] += (CC[BD[45]] & BD[37]) > BD[38] ? BD[39] : BD[40]);
                    do {
                      TD(CC[BD[17]].push(CC[BD[84]] & BD[12]), CC[BD[84]] >>= BD[11], CC[BD[36]] -= BD[11])
                    } while (CC[BD[36]] > BD[7]);
                    CC[BD[45]] = -BD[2]
                  } return CC[BD[45]] > -BD[2] && CC[BD[17]].push((CC[BD[84]] | CC[BD[45]] << CC[BD[36]]) & BD[12]), ZD(CC[BD[17]])
            }

            function XC(...CC) {
              return CC[BD[13]] = BD[2], typeof XD[CC[BD[1]]] === BD[18] ? XD[CC[BD[1]]] = iC(RD[CC[BD[1]]]) : XD[CC[BD[1]]]
            }

            function RC(...CC) {
              function DC(CC) {
                return typeof XD[CC] === BD[18] ? XD[CC] = function(...CC) {
                  for (TD(CC[BD[13]] = BD[2], CC[BD[2]] = 'A~(y13[DujbVv6Q7iYpT5mOk#,GnMRdqF>ec=s}HSP]L;/N:JoU.B84rfx_wZ^lhtaWE){!X@C%zK9$0?&2g|*`+"I<', CC[BD[0]] = "" + (CC[BD[1]] || ""), CC[BD[22]] = CC[BD[0]].length, CC[BD[90]] = [], CC[BD[29]] = BD[1], CC[-BD[89]] = BD[1], CC[-BD[88]] = -BD[2]), CC[-BD[87]] = BD[1]; CC[-BD[87]] < CC[BD[22]]; CC[-BD[87]]++)
                    if (CC[BD[50]] = CC[BD[2]].indexOf(CC[BD[0]][CC[-BD[87]]]), CC[BD[50]] !== -BD[2])
                      if (CC[-BD[88]] < BD[1]) CC[-BD[88]] = CC[BD[50]];
                      else {
                        TD(CC[-BD[88]] += CC[BD[50]] * BD[34], CC[BD[29]] |= CC[-BD[88]] << CC[-BD[89]], CC[-BD[89]] += (CC[-BD[88]] & BD[37]) > BD[38] ? BD[39] : BD[40]);
                        do {
                          TD(CC[BD[90]].push(CC[BD[29]] & BD[12]), CC[BD[29]] >>= BD[11], CC[-BD[89]] -= BD[11])
                        } while (CC[-BD[89]] > BD[7]);
                        CC[-BD[88]] = -BD[2]
                      } return CC[-BD[88]] > -BD[2] && CC[BD[90]].push((CC[BD[29]] | CC[-BD[88]] << CC[-BD[89]]) & BD[12]), ZD(CC[BD[90]])
                }(RD[CC]) : XD[CC]
              }
              CC[BD[13]] = BD[1],
                function(...CC) {
                  function DC(...CC) {
                    for (TD(CC[BD[13]] = BD[2], CC[BD[94]] = [], CC[BD[14]] = BD[1], CC[BD[4]] = CC[BD[1]].length, CC[-BD[95]] = BD[20], CC[BD[49]] = BD[20]); CC[BD[14]] < CC[BD[4]];) TD(CC[-BD[95]] = CC[BD[1]].charCodeAt(CC[BD[14]]++), CC[-BD[95]] >= BD[102] && CC[-BD[95]] <= 56319 && CC[BD[14]] < CC[BD[4]] ? (CC[BD[49]] = CC[BD[1]].charCodeAt(CC[BD[14]]++), (64512 & CC[BD[49]]) == BD[103] ? CC[BD[94]].push(((CC[-BD[95]] & BD[97]) << BD[96]) + (CC[BD[49]] & BD[97]) + BD[100]) : (CC[BD[94]].push(CC[-BD[95]]), CC[BD[14]]--)) : CC[BD[94]].push(CC[-BD[95]]));
                    return CC[BD[94]]
                  }

                  function lC(CC) {
                    if (CC >= BD[102] && CC <= 57343) {
                      function DC(...CC) {
                        for (TD(CC[BD[13]] = BD[2], CC[BD[57]] = '$icomUgMsl8#jzK,NTGfSkO=VQh@v^!]ry/ZFC%6d"q[LaDW157|nHA}IYP;2BRptJ0*(X&_u?E>)9eb:x3.+4{w<~`', CC[BD[0]] = "" + (CC[BD[1]] || ""), CC[BD[22]] = CC[BD[0]].length, CC[-BD[104]] = [], CC[BD[105]] = BD[1], CC[BD[24]] = BD[1], CC[BD[7]] = -BD[2]), CC[-BD[106]] = BD[1]; CC[-BD[106]] < CC[BD[22]]; CC[-BD[106]]++)
                          if (CC[-BD[107]] = CC[BD[57]].indexOf(CC[BD[0]][CC[-BD[106]]]), CC[-BD[107]] !== -BD[2])
                            if (CC[BD[7]] < BD[1]) CC[BD[7]] = CC[-BD[107]];
                            else {
                              TD(CC[BD[7]] += CC[-BD[107]] * BD[34], CC[BD[105]] |= CC[BD[7]] << CC[BD[24]], CC[BD[24]] += (CC[BD[7]] & BD[37]) > BD[38] ? BD[39] : BD[40]);
                              do {
                                TD(CC[-BD[104]].push(CC[BD[105]] & BD[12]), CC[BD[105]] >>= BD[11], CC[BD[24]] -= BD[11])
                              } while (CC[BD[24]] > BD[7]);
                              CC[BD[7]] = -BD[2]
                            } return CC[BD[7]] > -BD[2] && CC[-BD[104]].push((CC[BD[105]] | CC[BD[7]] << CC[BD[24]]) & BD[12]), ZD(CC[-BD[104]])
                      }

                      function lC(...CC) {
                        return CC[BD[13]] = BD[2], typeof XD[CC[BD[1]]] === BD[18] ? XD[CC[BD[1]]] = DC(RD[CC[BD[1]]]) : XD[CC[BD[1]]]
                      }
                      throw Error(XC(154) + XC(155) + lC(BD[61]) + CC.toString(BD[89]).toUpperCase() + (lC(157) + lC(158) + lC(159) + lC(160)))
                    }
                  }

                  function oC(...DC) {
                    return DC[BD[13]] = BD[0], CC[BD[101]](DC[BD[1]] >> DC[BD[2]] & BD[23] | BD[57])
                  }

                  function aC(...DC) {
                    return DC[BD[13]] = BD[2], (4294967168 & DC[BD[1]]) == BD[1] ? CC[BD[101]](DC[BD[1]]) : (DC[BD[19]] = "", (4294965248 & DC[BD[1]]) == BD[1] ? DC[BD[19]] = CC[BD[101]](DC[BD[1]] >> BD[24] & BD[94] | BD[33]) : (4294901760 & DC[BD[1]]) == BD[1] ? TD(lC(DC[BD[1]]), DC[BD[19]] = CC[BD[101]](DC[BD[1]] >> BD[26] & BD[98] | BD[53]), DC[BD[19]] += oC(DC[BD[1]], BD[24])) : (4292870144 & DC[BD[1]]) == BD[1] && TD(DC[BD[19]] = CC[BD[101]](DC[BD[1]] >> BD[108] & BD[7] | BD[116]), DC[BD[19]] += oC(DC[BD[1]], BD[26]), DC[BD[19]] += oC(DC[BD[1]], BD[24])), DC[BD[19]] += CC[BD[101]](DC[BD[1]] & BD[23] | BD[57]), DC[BD[19]])
                  }

                  function PC(...DC) {
                    if (DC[BD[13]] = BD[1], CC[BD[0]] >= CC[BD[4]]) {
                      function lC(...CC) {
                        for (TD(CC[BD[13]] = BD[2], CC[BD[2]] = 'GBr<06&HnFj[xX!@]A;Kk|uS+NdlD:_#7U)YE>TtoRfz2Ia1vi3*{MZ%Pw/$VJ~W`pC}.LemO8?s^yQb4,5("cg9h=q', CC[BD[0]] = "" + (CC[BD[1]] || ""), CC[BD[22]] = CC[BD[0]].length, CC[-BD[28]] = [], CC[BD[49]] = BD[1], CC[BD[36]] = BD[1], CC[BD[7]] = -BD[2]), CC[BD[11]] = BD[1]; CC[BD[11]] < CC[BD[22]]; CC[BD[11]]++)
                          if (CC[BD[111]] = CC[BD[2]].indexOf(CC[BD[0]][CC[BD[11]]]), CC[BD[111]] !== -BD[2])
                            if (CC[BD[7]] < BD[1]) CC[BD[7]] = CC[BD[111]];
                            else {
                              TD(CC[BD[7]] += CC[BD[111]] * BD[34], CC[BD[49]] |= CC[BD[7]] << CC[BD[36]], CC[BD[36]] += (CC[BD[7]] & BD[37]) > BD[38] ? BD[39] : BD[40]);
                              do {
                                TD(CC[-BD[28]].push(CC[BD[49]] & BD[12]), CC[BD[49]] >>= BD[11], CC[BD[36]] -= BD[11])
                              } while (CC[BD[36]] > BD[7]);
                              CC[BD[7]] = -BD[2]
                            } return CC[BD[7]] > -BD[2] && CC[-BD[28]].push((CC[BD[49]] | CC[BD[7]] << CC[BD[36]]) & BD[12]), ZD(CC[-BD[28]])
                      }

                      function oC(...CC) {
                        return CC[BD[13]] = BD[2], typeof XD[CC[BD[1]]] === BD[18] ? XD[CC[BD[1]]] = lC(RD[CC[BD[1]]]) : XD[CC[BD[1]]]
                      }
                      throw Error(oC(161))
                    }
                    if (TD(DC[BD[112]] = CC[BD[17]][CC[BD[0]]] & BD[12], CC[BD[0]]++), (DC[BD[112]] & BD[33]) == BD[57]) return DC[BD[112]] & BD[23];
                    throw Error(function(CC) {
                      return typeof XD[CC] === BD[18] ? XD[CC] = function(CC) {
                        var DC, lC, oC, aC, PC, AC, KC;
                        for (TD(DC = "" + (CC || ""), lC = DC.length, oC = [], aC = BD[1], PC = BD[1], AC = -BD[2]), KC = BD[1]; KC < lC; KC++) {
                          var LC = '`3^,5;ASUtnu<$e[d"PMv>Bi.G/EcDr#aRVH+08ky*4js9I}?@zof!_:LXhKqw{JNgm=OC7xQpZ6]YFW~%Tl1(2)&|b'.indexOf(DC[KC]);
                          if (LC !== -BD[2])
                            if (AC < BD[1]) AC = LC;
                            else {
                              TD(AC += LC * BD[34], aC |= AC << PC, PC += (AC & BD[37]) > BD[38] ? BD[39] : BD[40]);
                              do {
                                TD(oC.push(aC & BD[12]), aC >>= BD[11], PC -= BD[11])
                              } while (PC > BD[7]);
                              AC = -BD[2]
                            }
                        }
                        return AC > -BD[2] && oC.push((aC | AC << PC) & BD[12]), ZD(oC)
                      }(RD[CC]) : XD[CC]
                    }(162))
                  }

                  function AC(...DC) {
                    if (DC[BD[13]] = BD[1], TD(DC[-BD[114]] = BD[20], DC[BD[2]] = BD[20], DC[-BD[117]] = BD[20], DC[BD[10]] = BD[20], DC[-BD[115]] = BD[20]), CC[BD[0]] > CC[BD[4]]) {
                      function oC(...CC) {
                        for (TD(CC[BD[13]] = BD[2], CC[BD[113]] = '9IHauvmK_NdjG%PO$lk,z(#Bho+*Awx=17QM>Y^`eUT"y2qf.)}5D34cCZEr~S6n:s8p/R;0J?g|[XFi]WbLtV{!&@<', CC[BD[14]] = "" + (CC[BD[1]] || ""), CC[-BD[78]] = CC[BD[14]].length, CC[BD[10]] = [], CC[BD[29]] = BD[1], CC[BD[24]] = BD[1], CC[BD[3]] = -BD[2]), CC[BD[50]] = BD[1]; CC[BD[50]] < CC[-BD[78]]; CC[BD[50]]++)
                          if (CC[-BD[77]] = CC[BD[113]].indexOf(CC[BD[14]][CC[BD[50]]]), CC[-BD[77]] !== -BD[2])
                            if (CC[BD[3]] < BD[1]) CC[BD[3]] = CC[-BD[77]];
                            else {
                              TD(CC[BD[3]] += CC[-BD[77]] * BD[34], CC[BD[29]] |= CC[BD[3]] << CC[BD[24]], CC[BD[24]] += (CC[BD[3]] & BD[37]) > BD[38] ? BD[39] : BD[40]);
                              do {
                                TD(CC[BD[10]].push(CC[BD[29]] & BD[12]), CC[BD[29]] >>= BD[11], CC[BD[24]] -= BD[11])
                              } while (CC[BD[24]] > BD[7]);
                              CC[BD[3]] = -BD[2]
                            } return CC[BD[3]] > -BD[2] && CC[BD[10]].push((CC[BD[29]] | CC[BD[3]] << CC[BD[24]]) & BD[12]), ZD(CC[BD[10]])
                      }

                      function aC(...CC) {
                        return CC[BD[13]] = BD[2], typeof XD[CC[BD[1]]] === BD[18] ? XD[CC[BD[1]]] = oC(RD[CC[BD[1]]]) : XD[CC[BD[1]]]
                      }
                      throw Error(aC(163))
                    }
                    if (CC[BD[0]] == CC[BD[4]]) return BD[58];
                    if (TD(DC[-BD[114]] = CC[BD[17]][CC[BD[0]]] & BD[12], CC[BD[0]]++), (DC[-BD[114]] & BD[57]) == BD[1]) return DC[-BD[114]];
                    if ((DC[-BD[114]] & BD[53]) == BD[33]) {
                      if (TD(DC[BD[2]] = PC(), DC[-BD[115]] = (DC[-BD[114]] & BD[94]) << BD[24] | DC[BD[2]]), DC[-BD[115]] >= BD[57]) return DC[-BD[115]];
                      throw Error(XC(164))
                    }
                    if ((DC[-BD[114]] & BD[116]) == BD[53]) {
                      if (TD(DC[BD[2]] = PC(), DC[-BD[117]] = PC(), DC[-BD[115]] = (DC[-BD[114]] & BD[98]) << BD[26] | DC[BD[2]] << BD[24] | DC[-BD[117]]), DC[-BD[115]] >= 2048) return lC(DC[-BD[115]]), DC[-BD[115]];
                      {
                        function AC(...CC) {
                          for (TD(CC[BD[13]] = BD[2], CC[BD[2]] = '`fpFMjWghUBPbAmSZqolDk]KR$Ly:~vOCsQE4z*x";,i5>Y8nua<Ic.(e6)[!Gt@93&+%J?dN#=XTw^H_rV1}|/70{2', CC[BD[14]] = "" + (CC[BD[1]] || ""), CC[BD[118]] = CC[BD[14]].length, CC[BD[119]] = [], CC[BD[49]] = BD[1], CC[BD[36]] = BD[1], CC[BD[7]] = -BD[2]), CC[BD[3]] = BD[1]; CC[BD[3]] < CC[BD[118]]; CC[BD[3]]++)
                            if (CC[BD[6]] = CC[BD[2]].indexOf(CC[BD[14]][CC[BD[3]]]), CC[BD[6]] !== -BD[2])
                              if (CC[BD[7]] < BD[1]) CC[BD[7]] = CC[BD[6]];
                              else {
                                TD(CC[BD[7]] += CC[BD[6]] * BD[34], CC[BD[49]] |= CC[BD[7]] << CC[BD[36]], CC[BD[36]] += (CC[BD[7]] & BD[37]) > BD[38] ? BD[39] : BD[40]);
                                do {
                                  TD(CC[BD[119]].push(CC[BD[49]] & BD[12]), CC[BD[49]] >>= BD[11], CC[BD[36]] -= BD[11])
                                } while (CC[BD[36]] > BD[7]);
                                CC[BD[7]] = -BD[2]
                              } return CC[BD[7]] > -BD[2] && CC[BD[119]].push((CC[BD[49]] | CC[BD[7]] << CC[BD[36]]) & BD[12]), ZD(CC[BD[119]])
                        }

                        function KC(...CC) {
                          return CC[BD[13]] = BD[2], typeof XD[CC[BD[1]]] === BD[18] ? XD[CC[BD[1]]] = AC(RD[CC[BD[1]]]) : XD[CC[BD[1]]]
                        }
                        throw Error(KC(165))
                      }
                    }
                    if ((248 & DC[-BD[114]]) == BD[116] && (TD(DC[BD[2]] = PC(), DC[-BD[117]] = PC(), DC[BD[10]] = PC(), DC[-BD[115]] = (DC[-BD[114]] & BD[7]) << BD[108] | DC[BD[2]] << BD[26] | DC[-BD[117]] << BD[24] | DC[BD[10]]), DC[-BD[115]] >= BD[100] && DC[-BD[115]] <= 1114111)) return DC[-BD[115]];
                    throw Error(function(...CC) {
                      return CC[BD[13]] = BD[2], typeof XD[CC[BD[1]]] === BD[18] ? XD[CC[BD[1]]] = function(CC) {
                        var DC, lC, oC, aC, PC, AC, KC;
                        for (TD(DC = "" + (CC || ""), lC = DC.length, oC = [], aC = BD[1], PC = BD[1], AC = -BD[2]), KC = BD[1]; KC < lC; KC++) {
                          var LC = 'sKGEOX2F7q|Zw!;z=dU&lmM,IpaYQ]1bfSj}Wg6TN+ox_kDPH(?C$.cve0B~<LtA:J*nV54R@%h#"i[)^yu389>/r{`'.indexOf(DC[KC]);
                          if (LC !== -BD[2])
                            if (AC < BD[1]) AC = LC;
                            else {
                              TD(AC += LC * BD[34], aC |= AC << PC, PC += (AC & BD[37]) > BD[38] ? BD[39] : BD[40]);
                              do {
                                TD(oC.push(aC & BD[12]), aC >>= BD[11], PC -= BD[11])
                              } while (PC > BD[7]);
                              AC = -BD[2]
                            }
                        }
                        return AC > -BD[2] && oC.push((aC | AC << PC) & BD[12]), ZD(oC)
                      }(RD[CC[BD[1]]]) : XD[CC[BD[1]]]
                    }(166))
                  }
                  CC[BD[13]] = BD[2], CC[BD[101]] = String.fromCharCode, TD(CC[BD[17]] = BD[20], CC[BD[4]] = BD[20], CC[BD[0]] = BD[20]), TD(CC[BD[1]].version = function(...CC) {
                    return CC[BD[13]] = BD[2], typeof XD[CC[BD[1]]] === BD[18] ? XD[CC[BD[1]]] = function(...CC) {
                      for (TD(CC[BD[13]] = BD[2], CC[BD[2]] = 'Fx)CiX"U;9?0B<@mD7w|#h+$6[JbzHyV8T/e~}_1&3lP](d,2*^:>`IGfQsNWYjkZSLpgcaortnRqKOMAE4%5{=.!uv', CC[BD[91]] = "" + (CC[BD[1]] || ""), CC[BD[92]] = CC[BD[91]].length, CC[BD[17]] = [], CC[BD[29]] = BD[1], CC[BD[36]] = BD[1], CC[-BD[93]] = -BD[2]), CC[BD[11]] = BD[1]; CC[BD[11]] < CC[BD[92]]; CC[BD[11]]++)
                        if (CC[BD[6]] = CC[BD[2]].indexOf(CC[BD[91]][CC[BD[11]]]), CC[BD[6]] !== -BD[2])
                          if (CC[-BD[93]] < BD[1]) CC[-BD[93]] = CC[BD[6]];
                          else {
                            TD(CC[-BD[93]] += CC[BD[6]] * BD[34], CC[BD[29]] |= CC[-BD[93]] << CC[BD[36]], CC[BD[36]] += (CC[-BD[93]] & BD[37]) > BD[38] ? BD[39] : BD[40]);
                            do {
                              TD(CC[BD[17]].push(CC[BD[29]] & BD[12]), CC[BD[29]] >>= BD[11], CC[BD[36]] -= BD[11])
                            } while (CC[BD[36]] > BD[7]);
                            CC[-BD[93]] = -BD[2]
                          } return CC[-BD[93]] > -BD[2] && CC[BD[17]].push((CC[BD[29]] | CC[-BD[93]] << CC[BD[36]]) & BD[12]), ZD(CC[BD[17]])
                    }(RD[CC[BD[1]]]) : XD[CC[BD[1]]]
                  }(167), CC[BD[1]].encode = function(...CC) {
                    for (TD(CC[BD[13]] = BD[2], CC[BD[109]] = DC(CC[BD[1]]), CC[BD[14]] = CC[BD[109]].length, CC[BD[4]] = -BD[2], CC[BD[110]] = BD[20], CC[BD[29]] = ""); ++CC[BD[4]] < CC[BD[14]];) TD(CC[BD[110]] = CC[BD[109]][CC[BD[4]]], CC[BD[29]] += aC(CC[BD[110]]));
                    return CC[BD[29]]
                  }, CC[BD[1]].decode = function(...lC) {
                    for (TD(lC[BD[13]] = BD[2], CC[BD[17]] = DC(lC[BD[1]]), CC[BD[4]] = CC[BD[17]].length, CC[BD[0]] = BD[1], lC[BD[2]] = [], lC[-BD[120]] = BD[20]);
                      (lC[-BD[120]] = AC()) !== BD[58];) lC[BD[2]].push(lC[-BD[120]]);
                    return function(...DC) {
                      for (TD(DC[BD[13]] = BD[2], DC[BD[19]] = DC[BD[1]].length, DC[-BD[99]] = -BD[2], DC[BD[22]] = BD[20], DC[BD[98]] = ""); ++DC[-BD[99]] < DC[BD[19]];) DC[BD[22]] = DC[BD[1]][DC[-BD[99]]], DC[BD[22]] > 65535 && TD(DC[BD[22]] -= BD[100], DC[BD[98]] += CC[BD[101]](DC[BD[22]] >>> BD[96] & BD[97] | BD[102]), DC[BD[22]] = BD[103] | DC[BD[22]] & BD[97]), DC[BD[98]] += CC[BD[101]](DC[BD[22]]);
                      return DC[BD[98]]
                    }(lC[BD[2]])
                  })
                }(typeof exports === DC(168) + DC(BD[44]) ? this.utf8 = {} : exports)
            }
            XC(153) in UD && RC(), yD()
          }
        }
      } else {
        function EC(...CC) {
          for (TD(CC[BD[13]] = BD[2], CC[BD[2]] = ';./?4:xA>a|^<,I&YLiD80WR7dnw)[=+PbrBomsqet`vVGJj_UfE219FH5hk$(z6%@KCucpylS*X3O~ZM#"]}TNQ{g!', CC[BD[0]] = "" + (CC[BD[1]] || ""), CC[-BD[67]] = CC[BD[0]].length, CC[BD[17]] = [], CC[BD[49]] = BD[1], CC[BD[36]] = BD[1], CC[BD[45]] = -BD[2]), CC[BD[3]] = BD[1]; CC[BD[3]] < CC[-BD[67]]; CC[BD[3]]++)
            if (CC[BD[6]] = CC[BD[2]].indexOf(CC[BD[0]][CC[BD[3]]]), CC[BD[6]] !== -BD[2])
              if (CC[BD[45]] < BD[1]) CC[BD[45]] = CC[BD[6]];
              else {
                TD(CC[BD[45]] += CC[BD[6]] * BD[34], CC[BD[49]] |= CC[BD[45]] << CC[BD[36]], CC[BD[36]] += (CC[BD[45]] & BD[37]) > BD[38] ? BD[39] : BD[40]);
                do {
                  TD(CC[BD[17]].push(CC[BD[49]] & BD[12]), CC[BD[49]] >>= BD[11], CC[BD[36]] -= BD[11])
                } while (CC[BD[36]] > BD[7]);
                CC[BD[45]] = -BD[2]
              } return CC[BD[45]] > -BD[2] && CC[BD[17]].push((CC[BD[49]] | CC[BD[45]] << CC[BD[36]]) & BD[12]), ZD(CC[BD[17]])
        }

        function xC(...CC) {
          return CC[BD[13]] = BD[2], typeof XD[CC[BD[1]]] === BD[18] ? XD[CC[BD[1]]] = EC(RD[CC[BD[1]]]) : XD[CC[BD[1]]]
        }

        function nC(...CC) {
          TD(CC[BD[13]] = BD[1], CC[BD[68]] = function(...DC) {
            return TD(DC[BD[13]] = BD[0], DC[BD[19]] = [], DC[BD[14]] = DC[BD[1]].length, DC[BD[1]].sort(((CC, DC) => CC - DC)), CC[BD[2]](DC[BD[19]], [], BD[1], DC[BD[14]], DC[BD[1]], DC[BD[2]])), DC[BD[19]]
          }, CC[BD[2]] = function(...DC) {
            if (TD(DC[BD[13]] = BD[24], DC[BD[19]] = BD[42]), !(DC[BD[49]] < BD[1])) {
              if (DC[BD[49]] === BD[1]) return DC[BD[1]].push(DC[BD[2]]);
              for (DC[BD[69]] = DC[BD[0]]; DC[BD[69]] < DC[BD[22]] && !(DC[BD[17]][DC[BD[69]]] > DC[BD[49]]); DC[BD[69]]++) DC[BD[69]] > DC[BD[0]] && DC[BD[17]][DC[BD[69]]] === DC[BD[17]][DC[BD[69]] - BD[2]] || TD(DC[BD[19]] = Array.from(DC[BD[2]]), DC[BD[19]].push(DC[BD[17]][DC[BD[69]]]), CC[BD[2]](DC[BD[1]], DC[BD[19]], DC[BD[69]] + BD[2], DC[BD[22]], DC[BD[17]], DC[BD[49]] - DC[BD[17]][DC[BD[69]]]))
            }
          }, console.log(CC[BD[68]]))
        }
        xC(135) + "7" in UD && nC(), (0, hC[BD[10]])("5 ")
      }
    }, yC.h.subscribe("customBindingsChanged", (() => {
      MD()
    }));
    let ID = !1,
      eD = !1;
    const qD = () => ID || eD && TC.c.isInGame(),
      tD = CC => {
        qD() && CC.preventDefault()
      };
    yC.h.subscribe("displaymodeFullscreenChange", (CC => {
      FD()
    })), yC.h.subscribe("pointerLockUpdate", (CC => {
      ID = CC, FD(), JD()
    })), yC.h.subscribe("freeCursorUpdate", (CC => {
      eD = CC, FD(), JD()
    }));
    const FD = () => {
        window.removeEventListener("wheel", tD), dC.isIframed && !(0, KC.u)() && (ID || eD) && window.addEventListener("wheel", tD, {
          passive: !1
        })
      },
      JD = () => {
        window.removeEventListener("wheel", OD), (ID || eD) && window.addEventListener("wheel", OD, {
          passive: !1
        })
      },
      OD = CC => {
        !0 === CC.ctrlKey && qD() && CC.preventDefault()
      };

    function VD(CC) {
      yC.h.zb("QTEMouseState", {
        isDown: CC
      })
    }

    function HD(CC) {
      var DC, lC, aC, PC, AC, KC, LC, vC;
      const bC = (0, sC.e)();
      bC.KlC = null !== (DC = function(CC, DC) {
        var lC, oC;
        if (!hD) return null;
        const aC = CC.bloxd;
        LD ??= aC.getMetaInfo("Board").rootId;
        const PC = null !== (lC = null === DC || void 0 === DC ? void 0 : DC.ACC) && void 0 !== lC ? lC : null;
        if (!PC || aC.getMetaInfo(PC).rootId !== LD) return null;
        const AC = null !== (oC = null === DC || void 0 === DC ? void 0 : DC.position) && void 0 !== oC ? oC : null;
        if (aC.playerCanChangePos(CC.GV, AC[0], AC[1], AC[2])) return null;
        const KC = (CC, DC, lC) => {
          const oC = aC.blockDataOwner.getBlockData(CC, DC, lC),
            PC = null === oC || void 0 === oC ? void 0 : oC.persisted.shared.text.split("\n")[0].toLowerCase().trim();
          return MC.singleLineBoardActions.has(PC)
        };
        if (KC(AC[0], AC[1], AC[2])) return null;
        let LC;
        CC.wlC && (LC = [...CC.wlC], CC.Y_(LC, LC));
        const vC = (LC ? CC.camera.b_ : 0) + aC.getBlockReach(CC.GV);
        return CC.pickBlock(LC, CC.ulC, vC, ((DC, lC, oC, PC) => 0 !== DC && ("Board" !== aC.getMetaInfo(DC).rootName || aC.playerCanChangePos(CC.GV, lC, oC, PC) || KC(lC, oC, PC))))
      }(bC, bC.KlC)) && void 0 !== DC ? DC : bC.KlC;
      const hC = null !== (lC = null === (aC = bC.KlC) || void 0 === aC ? void 0 : aC.position) && void 0 !== lC ? lC : null,
        kC = null !== (PC = bC.ulC) && void 0 !== PC ? PC : bC.camera.Z5(),
        rC = sC.g.localPlayerPickActionHelper.getPickEntityResult(kC),
        iC = null !== (AC = bC.KlC) && void 0 !== AC && AC.ACC ? (0, FC.h)(bC.KlC.ACC) : "Air",
        XC = CC === QC.c.UpFirePrimary || CC === QC.c.UpFireSecondary,
        RC = XC ? "onPlayerClickUp" : "onPlayerClick",
        EC = XC ? CC === QC.c.UpFireSecondary : CC === QC.c.DownFireSecondary,
        xC = !XC && (0, oC.getWasDoubleClick)();
      yC.h.zb("mouseState", {
        QK: CC,
        isDown: !XC
      }), (0, oC.sendColyMessage)(cC.Vh, {
        QK: CC,
        rK: xC,
        HA: hC,
        WA: rC
      }, !0), (0, sC.d)().client.triggerGameCallback(RC, bC.GV, EC, null !== (KC = null === hC || void 0 === hC ? void 0 : hC[0]) && void 0 !== KC ? KC : null, null !== (LC = null === hC || void 0 === hC ? void 0 : hC[1]) && void 0 !== LC ? LC : null, null !== (vC = null === hC || void 0 === hC ? void 0 : hC[2]) && void 0 !== vC ? vC : null, iC, rC)
    }
    window.addEventListener("keydown", (CC => {
      ["ArrowUp", "ArrowDown"].includes(CC.key) && CC.preventDefault()
    })), document.addEventListener("keydown", (CC => {
      (0, qC.b)(CC, (() => {
        const CC = (0, sC.e)();
        return (0, eC.O)(CC) || !1 !== CC.vx.canCustomiseChar
      }))
    }))
  },
  41187: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => PC,
      e: () => AC
    });
    var oC = lC(40506);
    let aC = !1;

    function PC() {
      return aC
    }

    function AC(CC) {
      aC = CC, CC ? oC.c.setMultiplierType("emoteWheel", 0) : oC.c.removeMultiplier("emoteWheel")
    }
  },
  41202: (CC, DC, lC) => {
    function oC(CC) {
      return Boolean(CC.vx.useInventory && CC.vx.useFullInventory && CC.iZ.KoC(CC.GV))
    }
    lC.d(DC, {
      e: () => oC
    })
  },
  41107: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => PC,
      e: () => aC
    });
    var oC = lC(39194);

    function aC(CC, DC) {
      return {
        replayedClipName: CC,
        replayedClipAgeSeconds: DC
      }
    }

    function PC(CC, DC, lC, aC, PC) {
      const AC = function(CC) {
          if ("object" !== typeof CC || null === CC) return null;
          const {
            replayedClipName: DC,
            replayedClipAgeSeconds: lC
          } = CC;
          return "string" === typeof DC && "number" === typeof lC ? {
            yP: DC,
            iP: lC
          } : null
        }(lC),
        KC = null === AC ? lC : null,
        {
          yP: LC = null,
          iP: vC = 0
        } = null !== AC && void 0 !== AC ? AC : {};
      CC.animateEntity(DC, oC.d.Custom, KC, aC, PC, LC, vC)
    }
  },
  41194: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => bC
    });
    var oC = lC(40449),
      aC = lC(382),
      PC = lC(2551);

    function AC() {
      var CC, DC, lC, oC;
      const AC = (0, PC.e)(),
        KC = null !== (CC = null === (DC = AC.iZ.aoC(AC.GV)) || void 0 === DC ? void 0 : DC.selectedItem) && void 0 !== CC ? CC : null,
        LC = KC ? (0, PC.d)().getItemStat(AC.GV, KC.name, "attackCooldownMs") : null,
        vC = (0, aC.od)(LC, null === KC || void 0 === KC || null === (lC = KC.attributes.customAttributes) || void 0 === lC || null === (oC = lC.enchantments) || void 0 === oC ? void 0 : oC["Attack Speed"]);
      return Math.max(56, Math.ceil((vC + 30) / 3))
    }
    class KC {
      constructor(CC, DC) {
        this.tries = void 0, this.dueMs = void 0, this.intervalMs = void 0, this.tries = [CC], this.dueMs = CC, this.intervalMs = DC
      }
      spacedBy(CC, DC) {
        if (CC === this.intervalMs) return this;
        const lC = this.tries[this.tries.length - 1],
          oC = new KC(lC, CC);
        return oC.dueMs = Math.max(lC, DC - CC), oC
      }
      nextDueMs() {
        const CC = this.tries[this.tries.length - 1];
        return Math.max(CC + 56, this.tries[0] + this.tries.length * this.intervalMs, this.dueMs + this.intervalMs)
      }
      noteTry(CC, DC) {
        this.tries.push(CC), this.tries.length > 3 && this.tries.shift(), this.dueMs = DC
      }
    }
    var LC = lC(41187),
      vC = lC(1438);
    class bC {
      constructor() {
        this.timer = null, this.tries = new KC(0, 0), this.check = () => {
          const CC = Date.now(),
            DC = this.tries.spacedBy(AC(), CC),
            lC = DC.nextDueMs();
          if (CC < lC) this.schedule();
          else {
            if (DC.noteTry(CC, lC), this.tries = DC, (0, vC.z)() && !(0, LC.b)()) {
              var aC, KC;
              (0, oC.c)();
              const CC = (0, PC.e)();
              null === (aC = CC.iZ.uoC(CC.GV)) || void 0 === aC || null === (KC = aC.qB) || void 0 === KC || KC.repeatAttack()
            }
            this.schedule()
          }
        }
      }
      start() {
        var CC;
        null === (CC = bC.running) || void 0 === CC || CC.stop(), bC.running = this, this.tries = new KC(Date.now(), AC()), this.schedule()
      }
      static stopRunning() {
        var CC;
        null === (CC = bC.running) || void 0 === CC || CC.stop()
      }
      stop() {
        clearTimeout(this.timer), this.timer = null, bC.running === this && (bC.running = null)
      }
      schedule() {
        const CC = Date.now(),
          DC = this.tries.spacedBy(AC(), CC).nextDueMs() - CC;
        this.timer = setTimeout(this.check, Math.min(DC, 100))
      }
    }
    bC.running = null
  },
  41110: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => QC,
      h: () => bC,
      j: () => kC,
      n: () => hC,
      r: () => rC,
      s: () => cC
    });
    var oC = lC(41112),
      aC = lC(39235),
      PC = lC(2536),
      AC = lC(2220),
      KC = lC(29),
      LC = lC(2551);
    const vC = new oC.d;

    function bC() {
      return vC
    }

    function cC() {
      vC.clear()
    }

    function hC() {
      for (const CC of vC.ids()) {
        const DC = vC.getName(CC);
        void 0 !== DC && AC.e.delete(DC)
      }
      cC(), KC.h.zb("playerRosterChanged", vC.ids())
    }

    function kC(CC, DC) {
      var lC, oC;
      if (vC.has(CC)) return vC.getSetting(CC, DC);
      const aC = (0, LC.e)();
      return null === (lC = aC.gy[aC.GV]) || void 0 === lC || null === (oC = lC[CC]) || void 0 === oC ? void 0 : oC[DC]
    }

    function QC(CC) {
      const {
        added: DC,
        removed: lC,
        settingChanges: oC
      } = vC.apply(CC);
      for (const {
          playerId: aC,
          name: PC
        }
        of lC) void 0 === PC || yC(aC) || AC.e.delete(PC);
      for (const {
          playerId: PC,
          settings: AC
        }
        of oC)
        if (yC(PC)) rC(PC, AC);
        else
          for (const CC in AC)(0, aC.k)(PC, CC, AC[CC]);
      (DC.length > 0 || lC.length > 0) && KC.h.zb("playerRosterChanged", vC.ids())
    }

    function rC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vC.getSettings(CC);
      if (DC) {
        (0, aC.g)(CC);
        for (const lC in DC)(0, aC.e)(CC, lC, DC[lC])
      }
    }

    function yC(CC) {
      return CC === (0, LC.e)().HV || (0, LC.d)().client.hasEntity(CC)
    }(0, PC.onGameReset)(cC)
  },
  40179: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => SC,
      h: () => nC,
      j: () => uC,
      n: () => jC,
      r: () => BC
    });
    var oC = lC(39136),
      aC = lC(40182),
      PC = lC(393),
      AC = lC.n(PC),
      KC = lC(4883);
    const LC = new oC.tQ,
      vC = new oC.tQ,
      bC = new oC.tQ,
      cC = new oC.tQ,
      hC = new oC.tQ,
      kC = [0, 0, 0],
      QC = {
        x: 0,
        y: 0
      },
      rC = new oC.tQ(1, 0, 0),
      yC = new oC.tQ(0, 1, 0),
      iC = oC.Matrix.Identity(),
      XC = new oC.Matrix,
      RC = new oC.Matrix,
      EC = new oC.tQ,
      xC = new aC.d(0, 0, 0, 0);

    function nC(CC, DC) {
      var lC, aC;
      const PC = wC(CC, DC);
      if (PC) {
        const CC = PC.x,
          DC = PC.y,
          lC = CC - 50,
          oC = DC - 50;
        return Math.abs(lC) <= KC.b && Math.abs(oC) <= (0, KC.i)() ? {
          x: CC,
          y: DC
        } : ZC(lC, oC)
      }
      bC.ZDC(DC[0], DC[1], DC[2]),
        function(CC) {
          const DC = CC.wc.kaC(),
            lC = DC ? oC.Matrix.FromArrayToRef(DC.worldMatrix, 0, RC) : CC.wc.YV().activeCamera.getWorldMatrix();
          oC.tQ.TransformNormalToRef(rC, lC, cC), cC.normalize(), oC.tQ.TransformNormalToRef(yC, lC, hC), hC.normalize()
        }(CC);
      const AC = oC.tQ.Dot(bC, cC);
      let LC = -oC.tQ.Dot(bC, hC);
      Math.abs(AC) < .001 && Math.abs(LC) < .001 && (LC = -1);
      const vC = null !== (lC = null === (aC = CC.wc.kaC()) || void 0 === aC ? void 0 : aC.projectionMatrix) && void 0 !== lC ? lC : CC.wc.YV().activeCamera.getProjectionMatrix().m;
      return ZC(AC * vC[0], LC * vC[5])
    }

    function wC(CC, DC) {
      const lC = CC.wc.YV(),
        aC = lC.eQ(),
        PC = aC.getRenderWidth(),
        AC = aC.getRenderHeight();
      xC.width = PC, xC.height = AC;
      const KC = CC.wc.kaC(),
        bC = KC ? EC.ZDC(KC.eye[0], KC.eye[1], KC.eye[2]) : CC.wc.camera.globalPosition;
      LC.ZDC(bC.x + 10 * DC[0], bC.y + 10 * DC[1], bC.z + 10 * DC[2]);
      const cC = KC ? oC.Matrix.FromArrayToRef(KC.viewProjectionMatrix, 0, XC) : lC.getTransformMatrix();
      return oC.tQ.ProjectToRef(LC, iC, cC, xC, vC), vC.z < 0 || vC.z > 1 ? null : (QC.x = vC.x / PC * 100, QC.y = vC.y / AC * 100, QC)
    }

    function uC(CC, DC) {
      return nC(CC, sC(CC, DC))
    }

    function jC(CC, DC) {
      const lC = wC(CC, sC(CC, DC));
      return lC && {
        x: lC.x,
        y: lC.y
      }
    }

    function SC(CC) {
      var DC, lC;
      return 1 / (null !== (DC = null === (lC = CC.wc.kaC()) || void 0 === lC ? void 0 : lC.projectionMatrix[0]) && void 0 !== DC ? DC : CC.wc.YV().activeCamera.getProjectionMatrix().m[0])
    }

    function BC(CC, DC, lC) {
      const oC = CC.wc.kaC(),
        aC = oC ? oC.worldMatrix : CC.wc.YV().activeCamera.getWorldMatrix().m,
        PC = CC.fh;
      for (let AC = 0; AC < 3; AC++) DC[AC] = aC[12 + AC] + PC[AC], lC[AC] = aC[8 + AC];
      AC().normalize(lC, lC)
    }

    function sC(CC, DC) {
      const lC = CC.fh,
        oC = CC.wc.kaC(),
        aC = oC ? EC.ZDC(oC.eye[0], oC.eye[1], oC.eye[2]) : CC.wc.camera.globalPosition;
      return kC[0] = DC[0] - lC[0] - aC.x, kC[1] = DC[1] - lC[1] - aC.y, kC[2] = DC[2] - lC[2] - aC.z, AC().normalize(kC, kC), kC
    }

    function ZC(CC, DC) {
      return (0, KC.e)(CC, DC, KC.b, (0, KC.i)())
    }
  },
  41089: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => hC
    });
    var oC = lC(226),
      aC = lC(393),
      PC = lC.n(aC),
      AC = lC(38471),
      KC = lC(38480),
      LC = lC(2551);
    const vC = oC.c.Xi * oC.c.playerEyeToHeightRatio,
      bC = 250,
      cC = 1.1,
      hC = new class {
        constructor() {
          this.entities = new Map, this.playing = new Map, this.msSinceLastScan = 0
        }
        add(CC, DC) {
          this.entities.set(CC, DC)
        }
        update(CC, DC) {
          const lC = this.entities.get(CC);
          this.entities.set(CC, DC);
          const oC = this.playing.get(CC);
          oC && (lC && lC.soundName === DC.soundName ? (oC.sound.setRelativeVolume(DC.volume), oC.sound.rate(DC.rate), oC.sound.setPannerAttr({
            refDistance: DC.refDistance
          })) : this.stopEntity(CC))
        }
        remove(CC) {
          this.stopEntity(CC), this.entities.delete(CC)
        }
        jc(CC) {
          this.msSinceLastScan += CC, this.msSinceLastScan < bC || (this.msSinceLastScan = 0, this.scan())
        }
        stopEntity(CC) {
          const DC = this.playing.get(CC);
          DC && (DC.sound.stop(), this.playing.delete(CC))
        }
        startEntity(CC, DC, lC) {
          const oC = (0, KC.f)(DC.soundName);
          if (!oC) return console.error(`AudioEntityManager: no sound found for "${DC.soundName}", dropping audio entity ${CC}`), void this.remove(CC);
          const aC = AC.e.play(oC, DC.volume, lC, DC.maxHearDist, DC.refDistance, !0);
          aC.rate(DC.rate), this.playing.set(CC, {
            sound: aC,
            lastPos: PC().clone(lC)
          })
        }
        scan() {
          const CC = (0, LC.e)();
          if (!CC) return;
          const DC = CC.iZ.ZE(CC.GV);
          if (DC)
            for (const [lC, oC] of this.entities) {
              if (!CC.iZ.xlC(lC, "position")) continue;
              const aC = CC.iZ.ZE(lC),
                AC = PC().sqrDist(DC, aC),
                KC = this.playing.get(lC);
              if (KC) {
                const CC = oC.maxHearDist * cC;
                AC > CC * CC ? this.stopEntity(lC) : PC().equals(aC, KC.lastPos) || (KC.sound.setPosition([aC[0], aC[1] + vC, aC[2]]), PC().copy(KC.lastPos, aC))
              } else AC <= oC.maxHearDist * oC.maxHearDist && this.startEntity(lC, oC, aC)
            }
        }
      }
  },
  41132: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => vC,
      d: () => LC
    });
    const oC = "Plugin|RankBenefits|Popup",
      aC = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders"],
      PC = 32;

    function AC(CC) {
      if ("object" !== typeof CC || null === CC) return null;
      const {
        benefit: DC,
        titleKey: lC,
        textKey: oC,
        params: AC,
        lapsed: KC,
        textKeyNoPurchase: LC,
        details: vC,
        onlyWhereSold: bC
      } = CC;
      if (cC = DC, !aC.includes(cC) || "string" !== typeof lC || "string" !== typeof oC || "boolean" !== typeof KC) return null;
      var cC;
      const hC = {};
      if ("object" === typeof AC && null !== AC)
        for (const [aC, PC] of Object.entries(AC)) "string" !== typeof PC && "number" !== typeof PC || (hC[aC] = PC);
      const kC = Array.isArray(vC) ? vC.filter((CC => "string" === typeof CC)).slice(0, PC) : [];
      return {
        benefit: DC,
        titleKey: lC,
        textKey: oC,
        params: hC,
        lapsed: KC,
        ..."string" === typeof LC ? {
          textKeyNoPurchase: LC
        } : {},
        ...kC.length > 0 ? {
          details: kC
        } : {},
        ...!0 === bC ? {
          onlyWhereSold: bC
        } : {}
      }
    }
    var KC = lC(29);

    function LC(CC) {
      return "refetchCode" === CC || "devDownloadJson" === CC || CC.startsWith("Plugin")
    }

    function vC(CC, DC) {
      if ("refetchCode" !== CC)
        if ("Plugin|MobAiPlugin|ShowPetUi" !== CC)
          if (CC !== oC) Promise.all([lC.e(123), lC.e(124), lC.e(119), lC.e(121), lC.e(256)]).then((() => lC(54599))).then((lC => {
            let {
              runClientGameMessage: oC
            } = lC;
            oC(CC, DC)
          })).catch((DC => {
            console.error(`Game message ${CC} failed`, DC)
          }));
          else {
            const oC = AC(DC);
            if (null === oC) return;
            Promise.all([lC.e(228), lC.e(628)]).then((() => lC(54594))).then((CC => {
              let {
                openRankBenefitPopup: DC
              } = CC;
              DC(oC)
            })).catch((DC => {
              console.error(`Game message ${CC} failed`, DC)
            }))
          }
      else KC.h.zb("showPetUi", DC);
      else KC.h.zb("refetchCode")
    }
  },
  38326: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => LC
    });
    var oC = lC(10335),
      aC = lC(38277),
      PC = lC(38334);
    const AC = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      KC = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function LC(CC, DC) {
      if (CC instanceof aC.d) return {
        at: AC[DC],
        code: 0
      };
      const lC = (0, oC.g)(CC),
        LC = "number" === typeof lC ? lC : 0;
      return null !== (0, PC.f)(LC).name ? {
        at: "refused",
        code: LC
      } : {
        at: KC[DC],
        code: LC
      }
    }
  },
  10335: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC,
      g: () => AC,
      h: () => KC,
      l: () => vC,
      p: () => LC
    });
    var oC = lC(226),
      aC = lC(5671);

    function PC(CC) {
      return AC(CC) === oC.b.gameOrPluginOnPlayerAuthRejected.code
    }

    function AC(CC) {
      return "object" === typeof CC && null !== CC ? CC.code : void 0
    }

    function KC(CC) {
      var DC;
      return null !== (DC = Object.keys(aC.b).find((DC => aC.b[DC] === CC))) && void 0 !== DC ? DC : null
    }

    function LC(CC) {
      return "notWhitelisted" === CC ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const vC = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  41121: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => bC
    });
    var oC = lC(1355),
      aC = lC(1557),
      PC = lC(22),
      AC = lC(1523),
      KC = lC(1541),
      LC = lC(1763),
      vC = lC(38623);

    function bC(CC) {
      let {
        dD: DC,
        MD: lC
      } = CC;
      const bC = null !== DC && void 0 !== DC ? DC : (0, KC.e)().gameNameWithVariation;
      (0, oC.B)(bC) && ((0, vC.e)(), (0, AC.cb)((() => {
        console.log("Received matchmaking order from game server to game", DC), (0, PC.k)("inGameReplay"), (0, LC.navigatePreserveSearch)((0, aC.e)(bC, null !== lC && void 0 !== lC ? lC : void 0))
      }), "video_start"))
    }
  },
  41115: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => bC,
      f: () => LC,
      g: () => vC,
      k: () => cC
    });
    var oC = lC(2215),
      aC = lC(29),
      PC = lC(1607),
      AC = lC(1396);
    const KC = new Map;

    function LC(CC, DC) {
      aC.h.zb("newUiRequest", {
        id: CC,
        clientParameters: DC
      }, !0)
    }

    function vC(CC) {
      aC.h.zb("removeUiRequest", CC, !0);
      const DC = KC.get(CC);
      DC && (DC.tearDownNotification(), KC.delete(CC))
    }

    function bC() {
      aC.h.zb("clearUiRequests");
      for (const CC of KC.values()) CC.tearDownNotification();
      KC.clear()
    }

    function cC(CC, DC, lC, aC) {
      const LC = "string" === typeof DC ? {
          translationKey: DC
        } : DC,
        vC = PC.NotificationProvider.showPromptPopup({
          title: LC.translationKey,
          textOpts: {
            title: (0, AC.i)(LC.params, oC.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: lC,
          unlockPointerKey: "uiRequestPopup"
        });
      KC.set(CC, vC), vC.getResult().then((DC => {
        KC.delete(CC), "notificationTornDown" !== DC && aC(DC)
      }))
    }
  },
  38334: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC,
      f: () => LC,
      i: () => AC,
      m: () => aC
    });
    var oC = lC(226);

    function aC(CC) {
      const DC = CC.endsWith(oC.h);
      return {
        text: (DC ? CC.slice(0, -oC.h.length) : CC) || null,
        dropsCache: DC
      }
    }
    const PC = "Either your internet isn't working or this is a bug.";

    function AC(CC, DC) {
      const lC = LC(CC);
      return null !== lC.name && "" === oC.b[lC.name].text && null !== DC ? DC : lC.reason
    }
    const KC = "You were removed from the game.";

    function LC(CC) {
      var DC;
      let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const aC = null !== (DC = Object.keys(oC.b).find((DC => oC.b[DC].code === CC))) && void 0 !== DC ? DC : null;
      if (null === aC) return {
        code: CC,
        name: aC,
        reason: null !== lC && void 0 !== lC ? lC : `${PC}\nCode: ${CC}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: AC,
        canReconnect: LC = !1
      } = oC.b[aC], vC = CC === oC.b.outdatedVersion.code || CC === oC.b.loadRecaptchaError.code;
      return {
        code: CC,
        name: aC,
        reason: "" !== AC ? AC : null !== lC && void 0 !== lC ? lC : CC === oC.b.gameOrPluginKick.code ? KC : `Code: ${CC}`,
        canReconnect: LC,
        automaticallyReconnect: CC === oC.b.customGameUpdated.code || CC === oC.b.duplicateLobbyNameError.code,
        requiresRefresh: vC
      }
    }
  },
  41112: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC
    });
    class oC {
      constructor() {
        this.members = new Map
      }
      apply(CC) {
        const DC = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const oC of CC.Go) {
          let CC = this.members.get(oC.zo);
          if (CC || (CC = {
              name: null,
              settings: {}
            }, this.members.set(oC.zo, CC), DC.added.push(oC.zo)), null !== oC.Yo && (CC.name = oC.Yo), null !== oC.po || oC.Ca.length > 0) {
            const lC = null === oC.po ? {} : JSON.parse(oC.po);
            Object.assign(CC.settings, lC);
            for (const DC of oC.Ca) delete CC.settings[DC], lC[DC] = void 0;
            DC.settingChanges.push({
              playerId: oC.zo,
              settings: lC
            })
          }
        }
        for (const oC of CC.Da) {
          const CC = this.members.get(oC);
          var lC;
          if (CC) this.members.delete(oC), DC.removed.push({
            playerId: oC,
            name: null !== (lC = CC.name) && void 0 !== lC ? lC : void 0
          })
        }
        return DC
      }
      has(CC) {
        return this.members.has(CC)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(CC) {
        var DC, lC;
        return null !== (DC = null === (lC = this.members.get(CC)) || void 0 === lC ? void 0 : lC.name) && void 0 !== DC ? DC : void 0
      }
      getSettings(CC) {
        var DC;
        return null === (DC = this.members.get(CC)) || void 0 === DC ? void 0 : DC.settings
      }
      getSetting(CC, DC) {
        var lC;
        return null === (lC = this.members.get(CC)) || void 0 === lC ? void 0 : lC.settings[DC]
      }
      clear() {
        this.members.clear()
      }
    }
  },
  41138: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC,
      e: () => aC
    });
    const oC = ["description", "label"];

    function aC(CC) {
      const DC = CC.type;
      return {
        type: DC,
        params: CC[DC]
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);