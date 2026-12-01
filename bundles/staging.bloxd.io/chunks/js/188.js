export const id = 188;
export const ids = [188];
export const modules = {
  41683: (ee, Me, Pe) => {
    function Be(ee) {
      return !(!ee.lobbyLeaderboardInfo && !ee.lobbyManage)
    }
    Pe.d(Me, {
      e: () => Be
    })
  },
  41613: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee
    });
    var Be = Pe(26),
      fe = Pe(2293);

    function Ee(ee) {
      let {
        taskId: Me,
        progress: Pe
      } = ee;
      const Be = fe.e.get("_tasks");
      null !== Be && void 0 !== Be && Be[Me] && fe.e.apply({
        _tasks: {
          ...Be,
          [Me]: {
            ...Be[Me],
            progress: Pe
          }
        }
      })
    }
    Be.i.subscribe("clientTaskProgress", (ee => {
      Ee(ee)
    }))
  },
  41553: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => BP,
      h: () => MP,
      i: () => PP
    });
    var Be = Pe(2588),
      fe = Pe(177),
      Ee = Pe(219),
      Ne = Pe(669),
      Qe = Pe(36),
      Fe = Pe(2595),
      ge = Pe(2680),
      Ue = Pe(2662),
      Ke = Pe(1394);
    const ke = new WeakMap;
    class ie {
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
          qKe: !0
        };
        this.callbacks = Me, this.options = Pe, this.yfe = void 0, this.sessionId = void 0, this.jD = [], this.zKe = !1, this.Jd = !1, this.pKe = void 0, this.zD = 0, this.TQe = 0, this.cKe = (ee, Me) => {
          if (this.Jd) return;
          const Pe = Number(ee);
          this.zKe ? this.jKe(Pe, Me) : this.jD.push({
            id: Pe,
            payload: Me
          })
        }, this.dispose = () => {
          this.Jd || (this.Jd = !0, ke.delete(this), this.jD.length = 0, this.pKe())
        }, this.yfe = ee, this.sessionId = ee.sessionId, ke.set(this, []), this.pKe = this.sKe()
      }
      hKe(ee) {
        this.pKe(), this.yfe = ee, this.sessionId = ee.sessionId, this.zD = 0, this.TQe = 0, this.pKe = this.sKe()
      }
      get lD() {
        return this.TQe
      }
      sKe() {
        const ee = this.yfe.WO("*", this.cKe);
        return this.options.qKe && this.yfe.mD(this.dispose), ee
      }
      jKe(ee, Me) {
        try {
          (0, ge.oc)(ee) && (Me = (0, ge.b)(ee, Ue.jU.from(Me)));
          const Pe = ke.get(this)[ee];
          if ("function" !== typeof Pe) {
            if (this.callbacks.tKe) return void this.callbacks.tKe(ee, Me);
            throw new Error(`No onMessage handler registered for message id ${ee}`)
          }
          Pe(Me)
        } catch (Pe) {
          this.callbacks.eke(`Error in onMessage ${ee} with payload ${JSON.stringify(Me)}`, Pe)
        } finally {
          this.zD++
        }
      }
      Mke() {
        for (const {
            id: ee,
            payload: Me
          }
          of this.jD) {
          if (this.Jd) break;
          this.jKe(ee, Me)
        }
        this.jD.length = 0
      }
      mG() {
        return this.Jd
      }
      Pke() {
        if (this.zKe || this.Jd) throw new Error("Trying to getOnMessageRegistrationHandler after registration finished");
        return {
          WO: (ee, Me) => {
            if (this.zKe || this.Jd) throw new Error("Trying to call onMessage after registration finished");
            this.WO(ee, Me)
          },
          finishRegistration: () => {
            if (this.Jd) throw new Error("Cannot finish message registration after disposal");
            this.zKe = !0, this.Mke()
          }
        }
      }
      WO(ee, Me) {
        var Pe, Be;
        null === (Pe = (Be = this.callbacks).Bke) || void 0 === Pe || Pe.call(Be);
        const fe = ke.get(this);
        for (; ee > fe.length;) fe[fe.length] = null;
        fe[ee] = Me
      }
      send(ee, Me) {
        this.fke(), (0, Ke.y)(Me) ? this.yfe.HA(ee, Me) : this.yfe.send(ee, Me)
      }
      fke() {
        var ee, Me;
        (this.TQe++, 5 === de++) && (!1 !== (null === (ee = (Me = this.callbacks).Bke) || void 0 === ee ? void 0 : ee.call(Me)) && (de = 0))
      }
      YO() {
        this.dispose(), this.yfe.YO()
      }
      leave() {
        this.dispose(), this.yfe.leave()
      }
    }
    let de = 0;
    var me = Pe(2601);
    class Oe extends ie {
      constructor(ee) {
        super(ee, {
          Bke: () => ((0, Qe.q)(!0) && (0, Be.bD)(), !Qe.o),
          eke: (ee, Me) => {
            var Pe;
            null === (Pe = (0, Fe.h)()) || void 0 === Pe || Pe.Vm(ee, Me)
          }
        }, {
          qKe: !1
        }), (0, me.d)(ee)
      }
      Qv(ee, Me) {
        return !!(0, me.h)((0, me.b)(), this.yfe, ee, Me) && (this.fke(), !0)
      }
      hKe(ee) {
        this.Eke(), super.hKe(ee), (0, me.d)(ee)
      }
      YO() {
        super.YO(), this.Eke()
      }
      Eke() {
        this.yfe.xZ.fK.rC = void 0
      }
    }
    var Re = Pe(26),
      ue = Pe(2293),
      Ze = Pe(2034),
      Se = Pe(38984),
      re = Pe(41555),
      Ie = Pe(40553),
      De = Pe(40292),
      be = Pe(666),
      ve = Pe(40952);

    function ne(ee, Me, Pe) {
      const Be = function(ee) {
          const Me = new Int32Array(ee.length * ve.c);
          return ee.forEach(((ee, Pe) => {
            const Be = Pe * ve.c;
            if (4 === ee.length) {
              const [Pe, fe, Ee, Ne] = ee;
              Me.set([Pe, fe, Ee, Pe, fe, Ee, Ne], Be)
            } else {
              const [Pe, fe, Ee, Ne, Qe, Fe, ge] = ee;
              Me.set([Pe, Ee, Qe, fe, Ne, Fe, ge], Be)
            }
          })), Me
        }(Pe),
        fe = (Me, Pe, Be, fe) => {
          ee.setBlockNoMulti(Me, Pe, Be, fe, !0)
        };
      ee.client.gameRecorder.isCapturing() ? (0, ve.wb)(Be, (0, ve.sb)(Be), fe) : ee.Ik.nK.yG(Be, {
        i4: fe,
        isHookId: Me => ee.blockChangeHasHooks(Me),
        watched: () => function(ee, Me, Pe) {
          const Be = [],
            fe = (ee, Me, Pe) => {
              Be.push(ee, Me, Pe)
            },
            Ee = new Set;
          for (let Ne = 0; Ne < Pe.length; Ne += ve.c)
            for (let Me = (0, be.U)(Pe[Ne]); Me <= (0, be.U)(Pe[Ne + 3]); Me++)
              for (let Be = (0, be.U)(Pe[Ne + 1]); Be <= (0, be.U)(Pe[Ne + 4]); Be++)
                for (let Qe = (0, be.U)(Pe[Ne + 2]); Qe <= (0, be.U)(Pe[Ne + 5]); Qe++) {
                  const Pe = `${Me}|${Be}|${Qe}`;
                  Ee.has(Pe) || (Ee.add(Pe), ee.blockDataOwner.forEachDataCell(Me, Be, Qe, fe))
                }
          return Me.forEachCell(fe), Int32Array.from(Be)
        }(ee, Me, Be)
      }), ee.Ik.CPe()
    }

    function Ae(ee) {
      ee.nfe = new Set, ee.ofe = new Set, ee.Afe = new Set, ee.wfe = new Set, ee.afe = [], ee.Jfe = [], ee.Yz = new Set, ee.ae = [], ee.kp = []
    }
    class ae {
      constructor(ee) {
        this.Ik = ee
      }
      register(ee) {
        const Me = this.Ik,
          Pe = (0, Fe.d)();
        ee.WO(ge.V, (ee => {
          Me.nK.nfe.add(ee), Me.nK.ofe.delete(ee)
        })), ee.WO(ge.Z, (ee => {
          Me.nK.ofe.add(ee), Me.nK.nfe.delete(ee)
        })), ee.WO(ge.ee, (ee => {
          Me.nK.ofe.delete(ee), Me.nK.nfe.delete(ee)
        })), ee.WO(ge.Y, (ee => {
          Me.nK.Afe.add(ee), Me.nK.wfe.delete(ee)
        })), ee.WO(ge.bb, (ee => {
          Me.nK.wfe.add(ee), Me.nK.Afe.delete(ee)
        })), ee.WO(ge.ie, (ee => {
          Me.nK.wfe.delete(ee), Me.nK.Afe.delete(ee)
        })), ee.WO(ge.X, (ee => {
          (0, Ke.ab)(ee, Me.nK.Jfe), (0, Ke.ab)(ee, Me.nK.afe), Me.nK.afe.push(ee)
        })), ee.WO(ge.ab, (ee => {
          (0, Ke.ab)(ee, Me.nK.afe), (0, Ke.ab)(ee, Me.nK.Jfe), Me.nK.Jfe.push(ee)
        })), ee.WO(ge.he, (ee => {
          (0, Ke.ab)(ee, Me.nK.afe), (0, Ke.ab)(ee, Me.nK.Jfe)
        })), ee.WO(ge.sf, (ee => {
          let {
            ze: Pe,
            pe: Be
          } = ee;
          Be ? Me.nK.Yz.delete(Pe) : Me.nK.Yz.add(Pe)
        })), ee.WO(ge.qf, (ee => {
          let {
            ae: Be,
            oe: fe
          } = ee;
          Pe.updateWalkThroughRect(Me.rW, Be, fe)
        })), (0, Be.onGameResetOnce)((() => {
          Ae(Me.nK)
        })), ee.WO(ge.lc, (ee => {
          Ie.c.applyServerUpdate(ee)
        })), ee.WO(ge.gb, (ee => {
          Pe.applyServerBlocks((() => {
            ! function(ee, Me) {
              for (const {
                  JP: Pe,
                  XP: Be
                }
                of Me) {
                const Me = De.b[Be];
                if (Me) {
                  const {
                    compX: Be,
                    compY: fe,
                    compZ: Ee,
                    mainMultiblock: Ne
                  } = Me;
                  ee.HO(Pe[0] - Be, Pe[1] - fe, Pe[2] - Ee, Ne)
                }
              }
              for (const {
                  JP: Pe,
                  XP: Be,
                  lP: fe
                }
                of Me) ee.setBlockNoMulti(Pe[0], Pe[1], Pe[2], Be, !0), ee.blockDataOwner.setBlockData(Pe[0], Pe[1], Pe[2], null === fe ? void 0 : JSON.parse(fe)), ee.blockAdded(Pe[0], Pe[1], Pe[2], Be)
            }(Pe, ee)
          })), Re.i.cU("changeBlockFail", ee), Re.i.cU("blockChangeRefused"), Pe.client.triggerGameCallback("onChangeBlockFail", ee), Re.i.cU("EditBoard", {
            pos: null
          }), Re.i.cU("EditCodeBlock", {
            pos: null,
            canChangePos: null
          })
        }));
        const fe = ee => {
          Pe.applyServerBlocks((() => {
            ne(Pe, Ie.c, ee)
          }))
        };
        ee.WO(ge.Lb, fe), ee.WO(ge.ac, fe), ee.WO(ge.lf, (ee => {
          let {
            Nf: Me,
            Qf: Be
          } = ee;
          if (Pe.b_(Me[0], Me[1], Me[2])) {
            const ee = (0, Fe.d)().bI(Me[0], Me[1], Me[2]);
            (0, Fe.d)().updateMailboxContents(Me[0], Me[1], Me[2], ee, Be)
          }
        })), ee.WO(ge.Ee, (ee => {
          let {
            pos: Me,
            data: Be
          } = ee;
          Pe.blockDataOwner.setBlockData(Me[0], Me[1], Me[2], Be), Pe.blockAdded(Me[0], Me[1], Me[2], Pe.bI(Me[0], Me[1], Me[2]))
        }))
      }
    }
    var oe = Pe(39617),
      we = Pe(38867),
      Je = Pe(40587),
      Xe = Pe(40403),
      le = Pe(40604);
    class Ge {
      constructor(ee, Me) {
        this.Ik = ee, this.setUpQueuedEntity = Me
      }
      register(ee) {
        const Me = this.Ik,
          Pe = (0, Fe.d)();
        ee.WO(ge.T, (ee => {
          let {
            ee: Me,
            Me: Pe
          } = ee;
          this.setUpQueuedEntity(Me), Me = (0, we.e)(Me), (0, Fe.d)().client.gameRecorder.recordBulletShot(Me, Pe), Re.i.cU(`bulletShot|${Me}`, {
            bulletDirections: Pe
          })
        })), ee.WO(ge.nc, (ee => {
          let {
            gM: Me,
            UM: Pe
          } = ee;
          Re.i.cU("damagedByOtherPlayer", {
            gM: Me,
            direction: Pe
          }, !0)
        })), ee.WO(ge.Ad, (ee => {
          Re.i.cU("playerKilled", ee, !0), (0, we.m)(ee.killerEId) && !(0, we.m)(ee.deadEId) && Re.i.cU("sessionReplayPlayerKill", {
            killstreak: ee.killstreak
          }), (0, Fe.d)().client.gameRecorder.recordPlayerKilled(ee.deadEId, ee.killerEId, ee.withItem, ee.killstreak)
        })), ee.WO(ge.Qb, (ee => {
          Re.i.cU("customKillfeed", ee, !0), (0, Fe.d)().client.gameRecorder.recordCustomKillfeed(ee.killer, ee.victim, ee.withItem)
        })), ee.WO(ge.Kd, (ee => {
          let {
            Re: Pe,
            ue: Be
          } = ee;
          this.setUpQueuedEntity(Pe);
          const fe = Me.KJ.Pfe(Pe);
          null !== fe && void 0 !== fe && fe.isGun() && fe.reload(Date.now(), Be)
        })), ee.WO(ge.Be, (ee => {
          let {
            fM: Pe,
            EM: Be
          } = ee;
          const fe = Be ? (0, le.f)(Me, Be) : void 0;
          Re.i.cU("sendHitmarker", {
            fM: Pe,
            screenPos: fe
          }, !0)
        })), ee.WO(ge.Qc, (ee => {
          let {
            bf: Be,
            vf: fe,
            Af: Ee,
            af: Ne,
            wf: Qe,
            Jf: Fe,
            Xf: ge
          } = ee;
          this.setUpQueuedEntity(Be), Be = (0, we.e)(Be);
          const Ue = Me.KJ.cBe(Be);
          if (Ue && (Ue.lastHurtTime = performance.now()), (0, Je.playRigHurt)(Me, Be, Fe), Re.i.cU("lifeformHurt", {
              eId: Be,
              Xf: ge
            }), fe) {
            const ee = (0, le.f)(Me, fe.EM);
            Re.i.cU("yourAttackHit", {
              fM: Ne,
              screenPos: ee,
              hitSelf: Be === Me.rW
            })
          }
          Be === Me.rW && (Pe.shakePlayerCamera(Be, Qe / 40, 200), Re.i.cU("closeShopOnDamaged", null), Re.i.cU("damagedByOtherPlayer", {
            gM: null,
            direction: Fe,
            wf: Qe
          }, !0));
          const Ke = Me.KJ.pI(Be);
          if (Ke && (Ee || Ne)) {
            const ee = [Ke[0], Ke[1] + 1, Ke[2]];
            Ee && (0, Xe.i)(Me, Xe.z, ee, 15), Ne && (0, Xe.i)(Me, Xe.p, ee, 10)
          }
        })), ee.WO(ge.Pc, (ee => {
          let {
            CP: Pe,
            WP: Be,
            YP: fe
          } = ee;
          (0, oe.b)(Me).setHealthFrac((0, we.e)(Pe), fe), Re.i.cU("lifeformHealthChanged", {
            eId: (0, we.e)(Pe),
            WP: Be,
            YP: fe
          })
        })), ee.WO(ge.O, (ee => {
          let {
            NM: Pe,
            QM: Be
          } = ee;
          (0, Fe.d)().playerAttacked(Me.rW, Pe, Be)
        })), ee.WO(ge.mb, (() => {
          const ee = Me.KJ.Pfe(Me.rW);
          null !== ee && void 0 !== ee && ee.isChargeable() && ee.finishCharging(!1, Date.now())
        })), ee.WO(ge.Xb, (ee => {
          let {
            Ue: Me,
            Ke: Pe,
            ke: Be,
            ie: fe,
            de: Ee,
            Oe: Ne
          } = ee;
          Me = (0, we.e)(Me), (0, Fe.d)().client.updateEffect(Me, Pe, {
            displayName: Be,
            icon: fe,
            duration: Ee,
            level: Ne
          })
        })), ee.WO(ge.Od, (ee => {
          let {
            Ue: Me,
            Ke: Pe
          } = ee;
          Me = (0, we.e)(Me), (0, Fe.d)().client.removeEffect(Me, Pe)
        })), ee.WO(ge.if, (ee => {
          Re.i.cU("ttbEffectMultiplier", ee)
        }))
      }
    }
    var Ve = Pe(41578),
      ye = Pe(39608),
      Le = Pe(3118),
      Ce = Pe(40615),
      We = Pe(38853),
      Ye = Pe(38855),
      Te = Pe(39529),
      xe = Pe(39638),
      He = Pe(40620),
      qe = Pe(41581);
    class ze {
      constructor(ee, Me) {
        this.Ik = ee, this.setUpQueuedEntity = Me
      }
      register(ee) {
        const Me = this.Ik,
          Pe = (0, Fe.d)();
        ee.WO(ge.$c, (ee => {
          let {
            eId: Pe,
            settings: Be
          } = ee;
          (0, xe.h)(Pe);
          for (const Me in Be)(0, xe.d)(Pe, Me, Be[Me]);
          if ("canSee" in Be && Me.KJ.hPe(Pe, "hidingMeshManager")) {
            const ee = Me.KJ.getState(Pe, "hidingMeshManager");
            ee.canSee = (0, He.b)("canSee", Be.canSee), ee._forceUpdate = !0
          }
        })), ee.WO(ge.F, (ee => {
          let {
            WE: Pe,
            YE: Be,
            animationScript: fe,
            TE: Ee,
            xE: Ne,
            qE: Qe,
            zE: ge
          } = ee;
          Pe = (0, we.e)(Pe);
          const Ue = null === fe && null !== Qe ? (0, Ve.h)(Qe, ge) : fe;
          (0, Fe.d)().client.gameRecorder.recordAnimateEntity(Pe, Be, Ue, Ee, Ne), (0, oe.b)(Me).animations.animateEntity(Pe, Be, fe, Ee, Ne, Qe, ge), null !== fe || Pe === Me.rW && Be === ye.g.Emote && (0, Fe.d)().client.cameraController.endTemporaryThirdPerson()
        })), ee.WO(ge.xe, (ee => {
          (0, qe.e)(ee)
        })), ee.WO(ge.yd, (ee => {
          for (const Me of ee)(0, Ce.x)(Me);
          Re.i.cU("playerCosmeticsUpdated", ee, !0)
        })), ee.WO(ge.K, (ee => {
          for (const Pe of ee)(0, Te.f)(Me, Pe)
        })), ee.WO(ge.ad, (ee => {
          (0, Xe.l)(Me, (0, Ke.q)(ee))
        })), ee.WO(ge.cd, (ee => {
          Le.h[ee.eE] ? (0, Xe.l)(Me, {
            ...Le.h[ee.eE],
            pos1: ee.pos1,
            pos2: ee.pos2
          }) : console.error(`Unknown preset id: ${ee.eE}`)
        })), ee.WO(ge.ud, (ee => {
          var Me, Pe;
          let {
            SE: Be,
            rE: fe,
            IE: Ee,
            DE: Ne
          } = ee, {
            vE: Qe,
            nE: ge
          } = null !== Ne && void 0 !== Ne ? Ne : {};
          const {
            bE: Ue
          } = null !== Ne && void 0 !== Ne ? Ne : {};
          Qe = null !== (Me = Qe) && void 0 !== Me ? Me : void 0, ge = null !== (Pe = ge) && void 0 !== Pe ? Pe : void 0, "string" === typeof Ue && this.setUpQueuedEntity(Ue), (0, Fe.d)().client.gameRecorder.recordPlaySound(Be, fe, Ee, Ne), We.b.play((0, Ye.f)(Be), fe, Ue, Qe, ge).rate(Ee)
        })), ee.WO(ge.of, (ee => {
          for (const Me in ee) {
            const Be = ee[Me];
            for (const ee in Be) Pe.client.meshCreator.handleParticleSystemUpdate(Me, ee, Be[ee])
          }
        }))
      }
    }
    var pe = Pe(40278),
      ce = Pe(40239);
    class je {
      constructor(ee) {
        this.Ik = ee
      }
      register(ee) {
        const Me = this.Ik,
          Pe = (0, Fe.d)();

        function Be() {
          return Me.KJ.GBe(Me.rW)
        }
        ee.WO(ge.yc, (ee => {
          let {
            lf: Pe,
            Gf: Be,
            Vf: fe,
            yf: Ee,
            Lf: Ne,
            Cf: Qe,
            Wf: Fe,
            Yf: ge,
            Tf: Ue
          } = ee;
          if (!Me.KJ.hPe(Pe, "itemState")) return void(0, pe.m)(Me, Pe, [Ne, Qe, Fe], Be, {
            amount: fe,
            attributes: JSON.parse(Ee),
            Yf: ge,
            size: Ue
          });
          const Ke = Me.KJ.getState(Pe, "itemState");
          Ke.amount = fe, Ke.Yf = ge, Ke.creationTime = Date.now(), (0, ce.setServerPosition)(Me.KJ.getState(Pe, "smoothToServerPos"), Ne, Qe, Fe)
        })), ee.WO(ge.db, (ee => {
          (0, oe.b)(Me).setCantPickUp(ee, !0), Me.KJ.hPe(ee, "itemState") && (Me.KJ.getState(ee, "itemState").Yf = !0)
        })), ee.WO(ge.ce, (ee => {
          (0, oe.b)(Me).setCantPickUp(ee, !1), Me.KJ.hPe(ee, "itemState") && (Me.KJ.getState(ee, "itemState").Yf = !1)
        })), ee.WO(ge.pd, (ee => {
          let {
            pickUpItems: Me,
            pickUpAckSeq: Pe
          } = ee;
          for (const {
              name: fe,
              amount: Ee,
              attributes: Ne
            }
            of Me) Be().pickUpItem({
            name: fe,
            amount: Ee,
            typeObj: pe.z[fe],
            attributes: Ne
          });
          (0, Fe.d)().client.inventoryPrediction.serverChangeApplied(Pe)
        })), ee.WO(ge.Te, (ee => {
          let {
            index: Pe,
            name: Be,
            amount: fe,
            attributes: Ee,
            setSlotAckSeq: Ne
          } = ee;
          const Qe = Me.KJ.VBe(Me.rW);
          (Pe < Qe.playerInventory.numSlots || Qe.QP || Qe.inCreative) && Qe.setItemSlot(Pe, Be, fe, Ee), (0, Fe.d)().client.inventoryPrediction.serverChangeApplied(Ne)
        })), ee.WO(ge.xc, (ee => {
          (0, Fe.d)().client.inventoryPrediction.acknowledge(ee)
        })), ee.WO(ge.D, (ee => {
          let {
            TP: Me,
            xP: Pe,
            HP: Be,
            qP: fe
          } = ee;
          (0, Fe.d)().client.itemDropPrediction.onActionItemDrops(Me, Pe, Be, fe)
        })), ee.WO(ge.Eb, (ee => {
          Be().clearInventory(), (0, Fe.d)().client.inventoryPrediction.serverChangeApplied(ee)
        })), ee.WO(ge.Ue, (ee => {
          Re.i.cU("setSelectedInventorySlotI", ee, !0)
        })), ee.WO(ge.vb, (ee => {
          let {
            zB: Pe,
            pB: Be,
            cB: fe,
            jB: Ee,
            sB: Ne,
            hB: Qe,
            tB: ge,
            ef: Ue
          } = ee;
          const Ke = Me.KJ.VBe(Me.rW);
          if (Qe) {
            const {
              NP: ee,
              kP: Me
            } = Ue;
            return (0, Fe.d)().client.inventoryPrediction.QPe(Me, (() => {
              Ke.chestRefreshed(Be, fe, Ee, ge, ee)
            })) && Re.i.cU("chestToggleFromServer", !1, !0), void Re.i.cU("chestRefreshedFromServer")
          }(Pe || Ke.QP) && (Pe ? (Ke.chestOpened(Be, fe, Ee, Ne, ge), null !== Ne && (0, Fe.d)().client.ironChestPasskeyCache.onChestOpened(Ee, Ne)) : Ke.chestClosed(), Re.i.cU("chestToggleFromServer", Pe, !0))
        })), ee.WO(ge.Tb, (ee => {
          let {
            craftingRecipeItemName: Be,
            recipesForItem: fe
          } = ee;
          Be ? Pe.craftingManager.editRecipesForPlayer(Me.rW, Be, fe) : Pe.craftingManager.resetAllPlayerRecipes(Me.rW), Re.i.cU("craftingRecipesEdited", {
            itemName: Be,
            recipesForItem: fe
          })
        })), ee.WO(ge.Rd, (ee => {
          let {
            Pe: Me,
            Be: Pe,
            fe: fe
          } = ee;
          Be().removeItemName(Me, Pe), (0, Fe.d)().client.inventoryPrediction.serverChangeApplied(fe)
        })), ee.WO(ge.Pd, (ee => {
          let {
            ZE: Be
          } = ee;
          Pe.craftingManager.removeRecipes(Me.rW, Be), Re.i.cU("craftingRecipesEdited", {
            itemName: Be,
            recipesForItem: []
          })
        }))
      }
    }
    var se = Pe(7631),
      he = Pe(40084),
      te = Pe(359),
      eM = Pe.n(te),
      MM = Pe(5509),
      PM = Pe(40172),
      BM = Pe(40782),
      fM = Pe(40080);
    class EM {
      constructor(ee, Me) {
        this.Ik = ee, this.setUpQueuedEntity = Me
      }
      register(ee) {
        const Me = this.Ik,
          Pe = (0, Fe.d)();
        ee.WO(ge.ff, (ee => {
          let {
            eM: Pe,
            MM: fe,
            PM: Ee,
            BM: Ne
          } = ee;
          const Qe = [fe, Ee, Ne];
          Me.KJ.setPosition(Me.rW, Qe), (0, Be.sendColyMessage)(ge.Ig, {
            dQ: Pe,
            mQ: MM.h
          }), Re.i.cU("localPlayerTeleported", {
            pos: Qe,
            isCorrection: !1
          })
        })), ee.WO(ge.ld, (ee => {
          let {
            VE: Me,
            yE: Pe,
            LE: Be,
            CE: fe
          } = ee;
          this.setUpQueuedEntity(Me);
          const Ee = [Pe, Be, fe];
          Re.i.cU(`otherPlayerTeleported|${Me}`, {
            pos: Ee
          })
        })), ee.WO(ge.Bd, (ee => {
          let {
            Ff: Pe,
            gf: fe,
            Uf: Ee,
            Kf: Ne,
            kf: Qe,
            df: Fe,
            mf: Ue,
            Rf: Ke,
            Of: ke,
            Sf: ie
          } = ee;
          const de = [fe, Ee, Ne];
          Me.KJ.setPosition(Me.rW, de);
          const me = Me.KJ.iBe(Me.rW),
            Oe = Me.KJ.Ip(Me.rW);
          eM().set(Oe.mq, 0, 0, 0), eM().set(Oe.Iq, 0, 0, 0), eM().set(Oe.SO, Qe, Fe, Ue), Oe.bq(), me._flying = null !== ie, ie ? (me.flyAccel.rf = ie.rf, me.flyAccel.Df = ie.Df) : me.flyAccel.reset(), Ke && me.movementType === se.n.GLIDING && (me.uf = Ke.uf, eM().copy(me.Zf, Ke.Zf)), (0, Be.sendColyMessage)(ge.Ig, {
            dQ: Pe,
            mQ: MM.h
          }), Re.i.cU("localPlayerTeleported", {
            pos: de,
            isCorrection: !0
          })
        })), ee.WO(ge.Xe, (ee => {
          let {
            vehicleEId: Me,
            overrides: Pe
          } = ee;
          (0, Fe.d)().applyRiddenVehicleSettingOverrides(Me, Pe)
        })), ee.WO(ge.pf, (ee => {
          let {
            Ee: Pe,
            Ne: Be,
            Qe: fe
          } = ee;
          const Ee = Me.KJ.iBe(Me.rW).physicsState.type === se.o.SLEEPING && Pe === se.o.DEFAULT;
          (0, Fe.d)().updatePositionAndPhysics(Me.rW, {
            type: Pe,
            tier: Be
          }, !0, fe), Ee && (0, Fe.d)().updateHeldVehicleStatus()
        })), ee.WO(ge.jb, (ee => {
          let {
            KM: Pe,
            kM: Be
          } = ee;
          Me.KJ.XBe(Me.rW).setPose(Pe, Be)
        })), ee.WO(ge.Ge, (ee => {
          const {
            eK: Pe,
            dfe: Be
          } = (0, he.e)([ee[0], ee[1], ee[2]]);
          fM.e.setLookDirection(Me, Pe, Be), (0, PM.u)(Pe, Be);
          const fe = Me.KJ.XBe(Me.rW);
          fe && (fe.heading = Pe)
        })), ee.WO(ge.Ie, (ee => {
          Pe.client.cameraController.setCameraZoom(ee)
        })), ee.WO(ge.$e, (ee => {
          let {
            Fe: Be,
            ge: fe
          } = ee;
          Pe.shakePlayerCamera(Me.rW, Be, fe)
        })), ee.WO(ge.Fc, (ee => {
          Me.KJ.XBe(Me.rW).jumpMultiplier.setMultiplierType("jumpEffectAmount", ee)
        })), (0, Be.onGameResetOnce)((() => {
          Me.KJ.XBe(Me.rW).jumpMultiplier.setMultiplierType("jumpEffectAmount", 1)
        })), ee.WO(ge.G, (ee => {
          Me.KJ.Ip(Me.rW).applyImpulse(ee)
        })), ee.WO(ge.Ze, (ee => {
          const Pe = Me.KJ.Ip(Me.rW);
          eM().set(Pe.mq, 0, 0, 0), eM().set(Pe.Iq, 0, 0, 0), eM().copy(Pe.SO, ee), Pe.bq()
        })), (0, Be.onGameResetOnce)((() => {
          (0, BM.setFloatingYValue)(Me.KJ.getState(Me.rW, "physics"), Me.KJ.h_(Me.rW), null)
        })), ee.WO(ge._b, (ee => {
          let {
            aP: Pe,
            oP: Be,
            wP: fe
          } = ee;
          const Ee = (0, we.e)(Pe);
          if (Ee === Me.rW) {
            const ee = Me.KJ.h_(Me.rW).position;
            fe ??= Math.floor(ee[1]) - 1, (0, BM.setFloatingYValue)(Me.KJ.getState(Me.rW, "physics"), Me.KJ.h_(Me.rW), Be ? fe : null)
          }(0, oe.b)(Me).setFloating(Ee, Be, fe);
          const Ne = Me.KJ.getState(Ee, "floating");
          Ne && (Ne.isFloating = Be, Ne.wP = Be ? fe : null)
        }))
      }
    }

    function NM(ee, Me, Pe, Be, fe) {
      let Ee = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!ee.KJ.lBe(ee.rW)) return console.log("Got resync inven but don't have inven component"), void Me.acknowledge(Be);
      Ee && console.error("Had to sync inven"), Me.QPe(Be, fe) && Pe.cU("chestToggleFromServer", !1, !0), Pe.cU("syncedInvenFromServer")
    }
    var QM = Pe(41594),
      FM = Pe(10391),
      gM = Pe(41603),
      UM = Pe(2298);
    var KM = Pe(5495);

    function kM(ee) {
      const Me = ee.nK;
      let Pe = 0,
        fe = -1,
        Ne = -1 / 0,
        Qe = null,
        Fe = !0;
      const Ue = () => {
        if (++Pe % 10 !== 0) return;
        const Ue = (0, Be.getLastReceivedPacketId)();
        if (Ue <= fe) return;
        const [Ke, ke, ie] = ee.KJ.pI(ee.rW), de = ! function(ee) {
          var Me;
          let Pe = null === (Me = ee.KJ.ufe(ee.rW)) || void 0 === Me ? void 0 : Me.Dd;
          if (void 0 === Pe) return !1;
          const Be = new Set;
          for (; void 0 !== Pe && !Be.has(Pe);) {
            var fe;
            Be.add(Pe);
            const Me = ee.KJ.getState(Pe, "smoothToServerPos"),
              Ee = Array.isArray(Me) ? null : null === Me || void 0 === Me ? void 0 : Me.serverPosition;
            if (Ee) {
              const Me = ee.KJ.pI(Pe);
              if (Math.abs(Me[0] - Ee[0]) > 10 || Math.abs(Me[1] - Ee[1]) > 10 || Math.abs(Me[2] - Ee[2]) > 10) return !0
            }
            Pe = null === (fe = ee.KJ.ufe(Pe)) || void 0 === fe ? void 0 : fe.Dd
          }
          return !1
        }(ee) && function(ee, Me, Pe, Be) {
          const fe = Ee.e.UK;
          for (let Ee = 0; Ee < ee.length; Ee++) {
            const Ne = ee[Ee];
            if (!(0, KM.f)(Me, Pe, Be, Ne[0] * fe, Ne[1] * fe, Ne[2] * fe)) return !1
          }
          return !0
        }(Me.kO.MK, Ke, ke, ie), me = null === Qe || Math.abs(Ke - Qe[0]) > 8 || Math.abs(ke - Qe[1]) > 8 || Math.abs(ie - Qe[2]) > 8, Oe = !Fe || me || performance.now() - Ne >= 1e4;
        Fe = de, de && Oe && (fe = Ue, Ne = performance.now(), Qe = [Ke, ke, ie], (0, Be.sendColyMessage)(ge.og, {
          JU: Ue
        }))
      };
      return ee.on("IK", Ue), () => {
        ee.off("IK", Ue)
      }
    }
    var iM = Pe(41605),
      dM = Pe(1769),
      mM = Pe(4020),
      OM = Pe(2139),
      RM = Pe(4178),
      uM = Pe(5928);
    class ZM {
      constructor(ee, Me, Pe) {
        this.Ik = ee, this.gameNameWithVariation = Me, this.connectionResume = Pe, this.stopChunkReports = () => {}, this.replayResume = null
      }
      clearUiRequestsAndQTEs() {
        uM.e.reset(), (0, QM.d)()
      }
      startChunkReports() {
        const ee = function(ee) {
            let Me = null,
              Pe = -1 / 0,
              fe = null;
            const Ee = () => {
                fe = null;
                const Ee = Math.ceil(ee.jy[0]),
                  Ne = Math.ceil(ee.jy[1]);
                Me && Me[0] === Ee && Me[1] === Ne || (Me = [Ee, Ne], Pe = performance.now(), (0, Be.sendColyMessage)(ge.ng, {
                  vU: Ee,
                  nU: Ne
                }))
              },
              Ne = () => {
                null === fe && (fe = setTimeout(Ee, Math.max(0, Pe + 250 - performance.now())))
              };
            return Ee(), ee.on("addRemoveDistanceChanged", Ne), () => {
              ee.off("addRemoveDistanceChanged", Ne), null !== fe && (clearTimeout(fe), fe = null)
            }
          }(this.Ik.nK),
          Me = kM(this.Ik);
        this.stopChunkReports = () => {
          ee(), Me()
        }
      }
      restartChunkStreaming() {
        (0, PM.j)(this.Ik, (0, Fe.d)().recentChunkEdits.chunksEditedSince(this.connectionResume.getDroppedAt() - iM.c)), this.startChunkReports()
      }
      register(ee) {
        const Me = this.Ik,
          Pe = (0, Fe.d)();
        ee.WO(ge._c, (ee => {
          ue.e.applyNewClientOptions(ee)
        })), ee.WO(ge.sd, (ee => {
          mM.d.onReceiveColyseusPing(ee)
        })), ee.WO(ge.Ke, (ee => {
          let {
            key: Me,
            value: Pe
          } = ee;
          (0, Ze.setCookie)(this.gameNameWithVariation, Me, Pe)
        })), ee.WO(ge.Pe, (ee => {
          Re.i.cU("setDiscordReportKey", ee)
        })), (0, Be.onGameResetOnce)((() => {
          this.stopChunkReports()
        })), ee.WO(ge.sc, (fe => {
          const {
            uP: Ee,
            ZP: Ne
          } = fe;
          if ((0, Be.setAdjustment)(Ne), this.connectionResume.onInitialInfo(fe.SP, fe.rP), Be.offlineInputReplay.qD(fe.IP), this.connectionResume.isResuming()) {
            console.log("Resumed the connection as eId", Ee);
            try {
              null === fe.DP && (0, Fe.d)().client.inventoryPrediction.dropPending(), this.stopChunkReports(), Ae(Me.nK), ue.e.apply({
                shopInfo: null,
                _shopVersion: UM.c
              });
              const Pe = Me.KJ.VBe(Me.rW);
              Pe.QP && (Pe.chestClosed(), Re.i.cU("chestToggleFromServer", !1, !0)), this.clearUiRequestsAndQTEs(), Re.i.cU("initInfoReceived", ee)
            } finally {
              const ee = null === fe.DP ? null : {
                sync: null,
                endSeq: null
              };
              this.replayResume = ee, this.connectionResume.onResumeInitialInfo(fe.DP, (() => {
                ee.endSeq = (0, Fe.d)().client.inventoryPrediction.lastActionSeq
              })), null === ee && this.restartChunkStreaming()
            }
          } else console.log("Local client is eId", Ee), Re.i.cU("sessionReplayJoinTicket", fe.AP), OM.e.markAdmitted(), (0, PM.k)(Me), Re.i.cU("loadingScreenState", "loadingPage:loadingWorld"), Me.OW = Ee, Me.KJ.hPe(Me.rW, Me.KJ.names.entityName) && Me.KJ.bY(Me.rW, Me.KJ.names.entityName), (0, Fe.d)().setEntityName(Me.OW, (0, Fe.d)().getRawEntityName(Me.rW)), Me.xO[Me.OW] = {}, Me.KJ.rY(Me.rW, Me.KJ.names.entityName), Re.i.cU("initInfoReceived", ee), this.startChunkReports(), Pe.client.onServerConnectionFinalised()
        })), ee.WO(ge.ve, (() => {
          this.connectionResume.isResuming() ? this.connectionResume.onResumed((() => {
            const ee = this.replayResume;
            if (this.replayResume = null, !ee) return;
            this.restartChunkStreaming();
            const {
              inventoryPrediction: Pe
            } = (0, Fe.d)().client, {
              sync: fe
            } = ee, Ee = new Set(Be.offlineInputReplay.takeDroppedActions());
            if (fe) {
              var Ne;
              const Be = null !== (Ne = ee.endSeq) && void 0 !== Ne ? Ne : Pe.lastActionSeq;
              Pe.forget((ee => ee > fe.kP && ee <= Be || Ee.has(ee))), NM(Me, Pe, Re.i, fe.kP, fe.load)
            } else Pe.dropPending(), Pe.askForSnapshot()
          })) : console.warn("ResumeComplete arrived without a resume")
        })), ee.WO(ge.df, (ee => {
          let {
            EP: Pe,
            KP: Be,
            kP: fe
          } = ee;
          const {
            inventoryPrediction: Ee
          } = (0, Fe.d)().client, Ne = () => {
            Me.KJ.VBe(Me.rW).loadFromString(Pe)
          };
          this.replayResume && (this.replayResume.sync = {
            kP: fe,
            load: Ne
          }), NM(Me, Ee, Re.i, fe, Ne, Be)
        })), ee.WO(ge.Gd, (ee => {
          let {
            type: Me,
            location1: Pe,
            location2: Be,
            location3: fe,
            score: Ee
          } = ee;
          (0, RM.logProgressionEvent)({
            type: Me,
            location1: Pe,
            location2: Be,
            location3: fe,
            score: Ee
          })
        })), ee.WO(ge.te, (ee => {
          let {
            type: Me,
            resourceType: Pe,
            amount: Be,
            category: fe,
            itemName: Ee
          } = ee;
          (0, RM.logResourceEvent)({
            type: Me,
            resourceType: Pe,
            amount: Be,
            category: fe,
            itemName: Ee
          })
        })), ee.WO(ge.Lc, (ee => {
          let {
            leaveEventType: Me,
            category: Pe,
            subCategory: Be,
            value: fe
          } = ee;
          (0, RM.updateLeaveValue)({
            leaveEventType: Me,
            category: Pe,
            subCategory: Be,
            value: fe
          })
        })), ee.WO(ge.Pb, (ee => {
          let {
            cat1: Me,
            cat2: Pe,
            cat3: Be,
            value: fe
          } = ee;
          (0, RM.logCustomAnalyticsEvent)({
            cat1: Me,
            cat2: Pe,
            cat3: Be,
            value: fe
          })
        })), ee.WO(ge.Gc, (ee => {
          (0, Fe.d)().client.leaveGameUnwanted({
            reason: (0, FM.d)(ee),
            requiresRefresh: !1,
            canReconnect: !1,
            automaticallyReconnect: !1
          }), (0, dM.navigatePreserveSearch)("/")
        })), ee.WO(ge.Ce, (ee => {
          Re.i.cU("serverUpdating", Date.now() + ee, !0)
        })), ee.WO(ge.Xc, gM.e), ee.WO(ge.Tc, (ee => {
          console.error(`[logErrorToConsole]: ${ee}`)
        }))
      }
    }
    var SM = Pe(41613),
      rM = Pe(41616),
      IM = Pe(1211),
      DM = Pe(39303),
      bM = Pe(3520),
      vM = Pe(5097);
    class nM {
      constructor(ee, Me) {
        this.Ik = ee, this.clientApi = Me
      }
      register(ee) {
        const Me = this.Ik,
          Pe = (0, Fe.d)();
        ee.WO(ge.sb, (ee => {
          let {
            chatMsgId: Me,
            worldCodeLineId: Pe,
            content: Be,
            chatterEId: fe,
            chatterObjectsToReplay: Ee
          } = ee;
          Re.i.cU("chat", {
            serverChatMsgId: Me,
            worldCodeLineId: Pe,
            content: Be,
            chatterEId: fe,
            chatterObjectsToReplay: Ee
          }, !0)
        })), ee.WO(ge.ob, (ee => {
          let {
            chatMsgId: Me
          } = ee;
          Re.i.cU("chatRemoved", Me, !0)
        })), ee.WO(ge.hf, (ee => {
          Re.i.cU("TopRightHelper", ee, !0)
        })), ee.WO(ge.ef, (ee => {
          (0, SM.d)(ee)
        })), ee.WO(ge.Hc, (ee => {
          let {
            category: Me,
            timeframe: Pe,
            data: Be
          } = ee;
          Re.i.cU("leaderboardResponse", {
            category: Me,
            timeframe: Pe,
            data: Be
          })
        })), ee.WO(ge.cf, (() => {
          Re.i.cU("showShopTutorial", null, !0)
        })), ee.WO(ge.Fd, (ee => {
          Re.i.cU("progressBarUpdate", ee, !0)
        })), ee.WO(ge.tc, (ee => {
          Re.i.cU("middleScreenBarInitiate", {
            duration: ee.GP,
            yP: ee.yP,
            horizBarRemOffset: ee.LP
          }, !0)
        })), ee.WO(ge.Vd, (() => {
          Re.i.cU("middleScreenBarRemove", !0)
        })), ee.WO(ge.Le, (ee => {
          let {
            id: Me,
            position: Pe,
            style: Be,
            ME: fe,
            fE: Ee
          } = ee;
          Re.i.cU("setDirectionArrow", {
            id: Me,
            position: Pe,
            style: Be,
            text: (0, ge.w)(fe),
            fE: Ee
          }, !0)
        })), ee.WO(ge.Ab, (ee => {
          let {
            id: Me
          } = ee;
          Re.i.cU("clearDirectionArrow", {
            id: Me
          }, !0)
        })), ee.WO(ge.Mb, (ee => {
          (0, vM.onCosmeticPackGranted)(ee)
        })), ee.WO(ge.gd, (ee => {
          let {
            id: Me,
            uB: Pe
          } = ee;
          const {
            type: fe,
            params: Ee
          } = (0, rM.i)(Pe), Ne = {
            ...Ee
          };
          for (const Be of rM.e) Be in Ne && Ne[Be] && (Ne[Be] = (0, ge.w)(Ne[Be]));
          uM.e.queueQTE(Me, fe, Ne).getResult().then((ee => {
            "boolean" === typeof ee && (0, Be.sendColyMessage)(ge.ri, {
              qteId: Me,
              qteResponse: ee
            })
          }))
        })), ee.WO(ge.Wd, (ee => {
          uM.e.cancelQTE(ee)
        })), (0, Be.onGameResetOnce)((() => {
          uM.e.reset()
        })), ee.WO(ge.jd, (ee => {
          let {
            id: Me,
            clientParameters: Pe
          } = ee;
          (0, QM.h)(Me, Pe)
        })), ee.WO(ge._d, (ee => {
          (0, QM.l)(ee)
        })), ee.WO(ge.jf, (ee => {
          let {
            text: Me,
            id: Pe,
            destructive: fe
          } = ee;
          (0, QM.o)(Pe, Me, fe, (ee => {
            (0, Be.sendColyMessage)(ge.Fj, {
              vQ: Pe,
              nQ: ee,
              AQ: 5
            })
          }))
        })), ee.WO(ge.nd, (ee => {
          let {
            info: Me
          } = ee;
          Re.i.cU("overShopInfo", Me, !0)
        })), ee.WO(ge.hc, (ee => {
          let {
            Ce: Pe,
            Ye: Be
          } = ee;
          this.clientApi.openShop(Me.rW, Pe, Be)
        })), ee.WO(ge.dc, (ee => {
          let {
            ce: Me,
            he: Pe,
            te: Be
          } = ee;
          Re.i.cU("flyingMiddleMessage", {
            content: (0, ge.w)(Me),
            he: Pe,
            te: Be
          }, !0)
        })), ee.WO(ge.uf, (ee => {
          const Me = ee === IM.h ? null : {
            message: `Currently loaded as variation: ${ee}`,
            type: "Warning"
          };
          Re.i.cU("showPermanentBottomMessage", Me, !0)
        })), ee.WO(ge.jc, (ee => {
          let {
            messageType: Me,
            data: Be
          } = ee;
          (0, DM.e)(Me) ? (0, DM.c)(Me, Be) : ("freeCamPerms" === Me && Pe.client.freeCameraController.setPerms(Be.key, Be.value), Pe.client.triggerGameCallback("onReceivedMessageFromServer", Me, Be))
        })), ee.WO(ge.Hb, bM.o)
      }
    }
    class AM {
      constructor(ee, Me, Pe, Be) {
        this.gameNameWithVariation = ee, this.Ik = Pe, this.connectionResume = Be, this.stateReplicationHandler = void 0, this.stateReplicationHandler = new re.c(Me, this.Ik)
      }
      setupStateReplicationHandlers() {
        this.stateReplicationHandler.setup(), (0, Be.onGameResetOnce)((() => {
          this.stateReplicationHandler.dispose()
        }))
      }
      hKe(ee) {
        this.stateReplicationHandler.dispose(), this.stateReplicationHandler = new re.c(ee, this.Ik), this.stateReplicationHandler.setup()
      }
      setupOnMessageListeners(ee, Me) {
        const Pe = this.Ik,
          Be = ee => {
            this.stateReplicationHandler.setUpIfQueued(ee)
          };
        new ZM(Pe, this.gameNameWithVariation, this.connectionResume).register(ee), new ae(Pe).register(ee), new je(Pe).register(ee), new Ge(Pe, Be).register(ee), new ze(Pe, Be).register(ee), new nM(Pe, Me).register(ee), new EM(Pe, Be).register(ee)
      }
    }
    window.addEventListener("beforeunload", (() => {}));
    var aM = Pe(41621),
      oM = Pe(41629),
      wM = Pe(712),
      JM = Pe(2070);
    class XM {
      constructor(ee, Me, Pe, Be) {
        this.msgHandler = Pe, this.listener = Be, this.session = void 0, this.attachedRoom = null, this.detachRoomListeners = null, this.suspended = !1, this.droppedAt = 0, this.session = new aM.e({
          reconnect: ee,
          isLive: () => Be.isLive(),
          onReconnected: ee => {
            this.resumeOnRoom(ee)
          },
          onGaveUp: (ee, Me) => {
            Be.onGaveUp(ee, Me)
          },
          freeze: Me,
          releaseSeat: Me => {
            ee(Me).then((ee => {
              ee.leave(!0)
            }), (ee => {
              console.warn("Couldn't release the held seat of a game left while reconnecting", ee)
            }))
          }
        })
      }
      onInitialInfo(ee, Me) {
        this.session.onInitialInfo(ee, Me)
      }
      isResuming() {
        return this.session.isResuming()
      }
      getDroppedAt() {
        return this.droppedAt
      }
      onResumeInitialInfo(ee, Me) {
        if (this.session.onResuming(), null === ee) {
          try {
            (0, Fe.d)().client.itemDropPrediction.reset()
          } catch (Pe) {
            console.error("Error dropping the item drop predictions on resuming", Pe)
          }
          return Be.offlineInputReplay.discard(), void this.setSuspended(!1)
        }(0, Fe.d)().client.itemDropPrediction.onResumeReplayOffered(), Be.offlineInputReplay.replayFrom(ee.vP, Me)
      }
      onResumed(ee) {
        this.setSuspended(!1), (0, Be.resendBeacons)();
        try {
          ee()
        } catch (Me) {
          console.error("Error completing the resume", Me)
        } finally {
          this.session.onResumed()
        }
      }
      attachRoom(ee) {
        const Me = (0, wM.onVisitSessionGameServerConnected)((() => ee.connection.isOpen));
        ee.mD(Me);
        const Pe = new oM.e((() => {
          this.session.canHoldSeat() && this.listener.isLive() && (console.warn("The game server went silent, reconnecting"), this.onConnectionDropped(ee, "silent"), ee.leave(!1))
        }));
        ee.onStateChange((() => {
          Pe.heard()
        }));
        const Be = Me => {
          Me.persisted || ee.leave(!0)
        };
        window.addEventListener("pagehide", Be), ee.mD(((Me, Pe) => {
          if (ee === this.attachedRoom && this.listener.isLive()) return (0, Ee.i)(Me) && this.session.canHoldSeat() ? (console.warn(`Connection to the game server dropped with code ${Me}, reconnecting`), this.listener.onDropped(Me, Pe), void this.onConnectionDropped(ee, String(Me))) : void this.listener.onRoomLeft(Me, Pe)
        })), this.attachedRoom = ee, this.detachRoomListeners = () => {
          Me(), Pe.dispose(), window.removeEventListener("pagehide", Be)
        }
      }
      dispose() {
        this.detachRoom(), this.session.leave(), this.setSuspended(!1)
      }
      setSuspended(ee) {
        ee !== this.suspended && (this.suspended = ee, (0, Be.setConnectionSuspended)(ee), (0, Fe.d)().client.itemDropPrediction.setSuspended(ee))
      }
      detachRoom() {
        var ee;
        null === (ee = this.detachRoomListeners) || void 0 === ee || ee.call(this), this.detachRoomListeners = null, this.attachedRoom = null
      }
      onConnectionDropped(ee, Me) {
        (0, JM.reportClientError)("disconnect", "Left room", Me), this.isResuming() || (this.droppedAt = Date.now()), this.detachRoom(), Be.offlineInputReplay.onConnectionLost(), this.setSuspended(!0), this.session.onConnectionLost(ee.reconnectionToken)
      }
      resumeOnRoom(ee) {
        if (!this.listener.isLive()) return console.warn("Left the game while reconnecting, leaving the resumed room"), ee.leave(!0), void this.dispose();
        console.log("Reconnected to the game server, waiting for the game to resume"), (0, qe.r)(), Be.offlineInputReplay.onConnectionReplaced(), this.msgHandler.hKe(ee), this.listener.onReconnected(ee), this.attachRoom(ee)
      }
    }
    var lM = Pe(2672),
      GM = Pe(2674),
      VM = Pe(1551),
      yM = Pe(1471),
      LM = Pe(5754),
      CM = Pe(4601),
      WM = Pe(1478),
      YM = Pe(40200),
      TM = Pe(41635),
      xM = Pe(10404),
      HM = Pe(41639),
      qM = Pe(1378),
      zM = Pe(7661),
      pM = Pe(38730),
      cM = Pe(2003),
      jM = Pe(4026),
      sM = Pe(1560),
      hM = Pe(1754);

    function tM(ee) {
      var Me, Pe;
      if ("object" !== typeof ee || null === ee) return {
        errType: typeof ee
      };
      const Be = ee;
      return {
        errType: null !== (Me = null === (Pe = ee.constructor) || void 0 === Pe ? void 0 : Pe.name) && void 0 !== Me ? Me : "",
        errName: "string" === typeof Be.name ? Be.name : "",
        eventType: "string" === typeof Be.type ? Be.type : "",
        errStack: "string" === typeof Be.stack ? Be.stack.split("\n").slice(1).join(" | ") : ""
      }
    }

    function eP(ee) {
      if ("undefined" !== typeof ProgressEvent && ee instanceof ProgressEvent) return !0;
      if (!(ee instanceof Error)) return !1;
      const Me = ee.code;
      return "ServerError" === ee.name && void 0 === Me || "AbortError" === ee.name || "seat reservation expired." === ee.message || "early_leave" === ee.message
    }(0, me.k)((ee => {
      (0, JM.reportClientError)("wasm_net", ee)
    }));
    let MP = !0;

    function PP() {
      MP = !1
    }
    class BP {
      constructor(ee) {
        this.gameNameWithVariation = void 0, this.lobbyName = void 0, this.colyClient = void 0, this.userContext = void 0, this.joinedAt = null, this.joinAdHold = !1, this.checkSendPath = () => {}, this.Ik = void 0, this.connectionResume = void 0, this.incomingMsgInitialisor = void 0, this.gameNameWithVariation = ee.gameNameWithVariation, this.lobbyName = ee.lobbyName, this.colyClient = ee.colyClient, this.userContext = ee.userContext
      }
      async connectToServer(ee, Me, Pe) {
        ue.e.reset(), ee.xO = {
          [ee.rW]: {}
        }, ee.OW = void 0, (0, qe.r)(), (0, Fe.d)().removeAllEntityNames(), (0, Fe.d)().setEntityName(ee.rW, this.userContext.getPlayerName()), (0, VM.q)({
          lobbyName: this.lobbyName
        }), console.log("Waiting for clientConnection passed promise to resolve"), this.joinAdHold = (0, cM.f)(), console.log("joining server with game", this.gameNameWithVariation, "lobbyName", this.lobbyName);
        const Ne = performance.now();
        Pe.aborted || (0, yM.F)("wasm_core_ready", Ne);
        const Qe = (0, HM.f)(this.userContext, (() => {
          const {
            roomName: Be,
            joinOptions: fe
          } = (0, Se.f)(this.userContext, this.gameNameWithVariation, this.lobbyName, Me, (ee => CM.e.isUsingCustomGameTexturePack(ee)));
          return fe.joinAdHold = this.joinAdHold, fe.renderBackend = (0, jM.c)(ee.SK), (0, sM.l)((() => (0, jM.c)(ee.SK))), (0, TM.c)((() => this.colyClient.joinOrCreateUntil(Pe, Be, fe)), Pe)
        }));
        return Re.i.cU("loadingScreenState", "loadingPage:joiningLobby"), await Qe.then((Me => {
          if (this.joinedAt = performance.now(), (0, yM.F)("wasm_joined", this.joinedAt), this.Ik = ee, this.joinAdHold) {
            const ee = (0, cM.q)((() => {
              Me.send(fe.i), (0, yM.B)(), OM.e.markJoinAdEnded()
            }));
            Me.mD(ee), (0, Be.onGameResetOnce)(ee)
          }
          const Pe = new Oe(Me);
          this.connectionResume = new XM((ee => this.colyClient.reconnect(ee)), (Me => {
            ee.Wy(Me)
          }), Pe, {
            isLive: () => (0, Fe.d)().client.getMsgHandler() === Pe,
            onDropped: (ee, Me) => {
              (0, GM.g)(ee) || this.logUnrecognisedConnectionLoss(ee, void 0, {
                site: "drop",
                closeReason: null !== Me && void 0 !== Me ? Me : "",
                sinceJoined: this.sinceJoined()
              })
            },
            onRoomLeft: (ee, Me) => {
              this.onRoomLeft(ee, Me)
            },
            onReconnected: ee => {
              this.incomingMsgInitialisor.hKe(ee), this.checkSendPath = (0, YM.g)(Pe, ee, me.n)
            },
            onGaveUp: (ee, Me) => {
              this.onResumeGaveUp(ee, Me)
            }
          }), this.connectionResume.attachRoom(Me), (0, Be.onGameResetOnce)((() => {
            this.connectionResume.dispose()
          }));
          const Ee = Pe.send,
            Ne = Pe.WO,
            Qe = Pe.yfe.send,
            ge = Pe.yfe.WO,
            Ue = Pe.jKe;
          this.checkSendPath = (0, YM.g)(Pe, Me, me.n);
          const Ke = setInterval((() => {
            Ee === Pe.send && Ne === Pe.WO && Qe === Pe.yfe.send && ge === Pe.yfe.WO && Ue === Pe.jKe || PP(), this.checkSendPath()
          }), 1e4);
          return (0, Be.onGameResetOnce)((() => {
            clearInterval(Ke)
          })), {
            success: !0,
            successDetails: Pe
          }
        })).catch((Me => {
          if (Pe.aborted && Me === (0, qM.f)(Pe)) return {
            success: !1,
            failDetails: {
              reason: "Left the game while it loaded",
              requiresRefresh: !1,
              canReconnect: !1
            }
          };
          if (Me instanceof zM.i) return console.warn("Seat request timed out", this.lobbyName, this.gameNameWithVariation), {
            success: !1,
            failDetails: {
              reason: Me.message,
              requiresRefresh: !1,
              canReconnect: !1,
              gameServerUnreachable: "timedOut",
              joinFailure: (0, pM.e)(Me, Me.leg)
            }
          };
          ee.Vm(`Failed to connect to bloxd room, check your internet connection. lobbyName: ${this.lobbyName}, gameNameWithVariation: ${this.gameNameWithVariation} code: ${Me.code}\n`, Me);
          const Be = Me.code;
          return Be === Ee.c.serverUpdating.code ? (this.goToUpdateWaiting(), {
            success: !1,
            failDetails: {
              reason: Ee.c.serverUpdating.text,
              requiresRefresh: !1,
              canReconnect: !0,
              goesToUpdateWaiting: !0
            }
          }) : {
            success: !1,
            failDetails: {
              ...this.onConnectionToServerLost(Be, Me.message, {
                site: "join",
                sinceJoinStart: (0, GM.b)(performance.now() - Ne),
                ...tM(Me)
              }, eP(Me)),
              rematch: (0, TM.b)(Me),
              gameRefused: (0, xM.c)(Me),
              joinFailure: (0, pM.e)(Me, this.colyClient.legReached())
            }
          }
        }))
      }
      setupServerListeners(ee, Me, Pe) {
        Re.i.cU("loadingScreenState", "loadingPage:loadingPlayerInfo"), this.incomingMsgInitialisor = new AM(this.gameNameWithVariation, Me.yfe, ee, this.connectionResume), this.incomingMsgInitialisor.setupStateReplicationHandlers();
        const fe = Me.Pke();
        this.incomingMsgInitialisor.setupOnMessageListeners(fe, Pe), (0, Be.onConnectionToServerReady)(fe, Me), this.joinAdHold && OM.e.markAdmissionAwaited(), fe.finishRegistration()
      }
      dispose() {
        this.connectionResume.dispose()
      }
      onResumeGaveUp(ee, Me) {
        (0, WM.ym)(new Error("Reconnect failed"), {
          ...(0, lM.o)(Me),
          game: this.gameNameWithVariation
        }), (0, JM.reportClientError)("disconnect", "Reconnect failed", Me.reason), (0, Fe.d)().client.leaveGameUnwanted({
          reason: {
            translationKey: "general:lostConnection"
          },
          canReconnect: !ee,
          canPlayAgain: ee,
          requiresRefresh: !1,
          automaticallyReconnect: !1
        }), (0, dM.navigatePreserveSearch)("/")
      }
      sinceJoined() {
        return null === this.joinedAt ? "" : (0, GM.b)(performance.now() - this.joinedAt)
      }
      onRoomLeft(ee, Me) {
        var Pe;
        if (ee === Ee.c.gameOrPluginKick.code) return;
        if (console.log(`Left room with code ${ee}`), ee === Ee.c.serverUpdating.code) return (0, JM.reportClientError)("disconnect", "Left room", "serverUpdating"), (0, Fe.d)().client.leaveGame(this.getUpdateWaitingUrl()), void this.goToUpdateWaiting();
        this.Ik.Vm(`Kicked from server with code ${ee}`, new Error);
        const Be = Object.keys(Ee.c).find((Me => Ee.c[Me].code === ee));
        (0, JM.reportClientError)("disconnect", "Left room", null !== Be && void 0 !== Be ? Be : String(ee)), hM.e.leftGame(this.gameNameWithVariation, ee);
        const fe = this.onConnectionToServerLost(ee, void 0, {
          site: "leave",
          closeReason: null !== Me && void 0 !== Me ? Me : "",
          sinceJoined: this.sinceJoined()
        });
        (0, Fe.d)().client.leaveGameUnwanted({
          reason: `You have disconnected from the server.\n${fe.reason}`,
          canReconnect: fe.canReconnect,
          requiresRefresh: fe.requiresRefresh,
          automaticallyReconnect: null !== (Pe = fe.automaticallyReconnect) && void 0 !== Pe && Pe
        }), (0, dM.navigatePreserveSearch)("/")
      }
      getUpdateWaitingUrl() {
        return (0, LM.s)(this.gameNameWithVariation, this.lobbyName)
      }
      goToUpdateWaiting() {
        (0, dM.navigatePreserveSearch)(this.getUpdateWaitingUrl())
      }
      onConnectionToServerLost(ee, Me, Pe) {
        var Be;
        let fe = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null !== (Be = Me) && void 0 !== Be && Be.endsWith(Ee.l) && (this.userContext.invalidateTrafficCode(), Me = Me.replace(Ee.l, "")), ee === Ee.c.outdatedVersion.code) return console.error("Outdated client with version ", Ne.d, ", refreshing page"), (0, Ze.reloadBloxd)(), {
          reason: "Outdated client",
          requiresRefresh: !0,
          canReconnect: !1
        };
        if (ee === Ee.c.loadRecaptchaError.code) return console.error("Load recaptcha error, refreshing page"), (0, Ze.reloadBloxd)(), {
          reason: "Failed to load recaptcha",
          requiresRefresh: !0,
          canReconnect: !1
        };
        for (const Ne in Ee.c) {
          const {
            code: Pe,
            text: Be,
            canReconnect: fe
          } = Ee.c[Ne];
          if (Pe === ee) {
            console.log("matched known error", ee, "leaving game");
            return {
              reason: "" !== Be ? Be : Me || `Code: ${ee}`,
              requiresRefresh: !1,
              canReconnect: fe,
              automaticallyReconnect: Pe === Ee.c.customGameUpdated.code || Pe === Ee.c.duplicateLobbyNameError.code
            }
          }
        }
        return console.log("Didn't match known error, leaving game"), (0, GM.d)(ee) || fe ? console.warn("Connection lost", ee, Me) : this.logUnrecognisedConnectionLoss(ee, Me, Pe), {
          reason: `Either your internet isn't working or this is a bug.\nCode: ${ee}`,
          requiresRefresh: !1,
          canReconnect: !1,
          gameServerUnreachable: fe ? "failed" : void 0
        }
      }
      logUnrecognisedConnectionLoss(ee, Me, Pe) {
        (0, WM.ym)(new Error("Unrecognised connection loss"), {
          code: String(ee),
          cause: null !== Me && void 0 !== Me ? Me : "",
          ...Pe,
          game: this.gameNameWithVariation,
          ...(0, GM.k)()
        })
      }
    }
  },
  41555: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => zP,
      e: () => tP
    });
    var Be, fe, Ee, Ne, Qe, Fe, ge, Ue, Ke, ke, ie, de, me, Oe, Re, ue, Ze, Se, re, Ie, De, be, ve, ne, Ae, ae, oe, we, Je, Xe, le, Ge, Ve, ye, Le, Ce, We, Ye, Te, xe, He, qe, ze, pe, ce, je, se, he, te, eM, MM, PM, BM, fM, EM, NM, QM, FM, gM, UM, KM, kM, iM, dM, mM, OM, RM, uM, ZM, SM, rM, IM, DM, bM, vM, nM, AM, aM, oM, wM, JM, XM, lM, GM, VM, yM, LM, CM, WM, YM, TM, xM, HM, qM, zM, pM, cM, jM, sM, hM = Pe(26),
      tM = Pe(39617),
      eP = Pe(41568),
      MP = Pe(41574),
      PP = Pe(10628),
      BP = Pe(663),
      fP = Pe(659),
      EP = Pe(38919);
    let NP = (Be = (0, PP.type)("number"), fe = (0, PP.type)("number"), Ee = (0, PP.type)("number"), Ne = (0, PP.type)("number"), Qe = (0, PP.type)("number"), Fe = (0, PP.type)("number"), ge = (0, PP.type)("string"), Ue = class extends PP.Schema {
        constructor() {
          super(...arguments), (0, eP.e)(this, "id", Ke, this), (0, eP.e)(this, "amount", ke, this), (0, eP.e)(this, "x", ie, this), (0, eP.e)(this, "y", de, this), (0, eP.e)(this, "z", me, this), (0, eP.e)(this, "size", Oe, this), (0, eP.e)(this, "attributes", Re, this)
        }
      }, Ke = (0, MP.c)(Ue.prototype, "id", [Be], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), ke = (0, MP.c)(Ue.prototype, "amount", [fe], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), ie = (0, MP.c)(Ue.prototype, "x", [Ee], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), de = (0, MP.c)(Ue.prototype, "y", [Ne], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), me = (0, MP.c)(Ue.prototype, "z", [Qe], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Oe = (0, MP.c)(Ue.prototype, "size", [Fe], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), Re = (0, MP.c)(Ue.prototype, "attributes", [ge], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "{}"
        }
      }), Ue),
      QP = (ue = (0, PP.type)("string"), Ze = (0, PP.type)("string"), Se = class extends PP.Schema {
        constructor() {
          super(...arguments), (0, eP.e)(this, "itemName", re, this), (0, eP.e)(this, "enchantmentTier", Ie, this)
        }
      }, re = (0, MP.c)(Se.prototype, "itemName", [ue], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), Ie = (0, MP.c)(Se.prototype, "enchantmentTier", [Ze], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), Se),
      FP = (De = (0, PP.type)("string"), be = (0, PP.type)("string"), ve = (0, PP.type)("number"), ne = (0, PP.type)("number"), Ae = (0, PP.type)("number"), ae = (0, PP.type)("float32"), oe = (0, PP.type)("float32"), we = (0, PP.type)("float32"), Je = (0, PP.type)("string"), Xe = (0, PP.type)(["number"]), le = (0, PP.type)("boolean"), Ge = class extends PP.Schema {
        constructor() {
          super(...arguments), (0, eP.e)(this, "type", Ve, this), (0, eP.e)(this, "name", ye, this), (0, eP.e)(this, "x", Le, this), (0, eP.e)(this, "y", Ce, this), (0, eP.e)(this, "z", We, this), (0, eP.e)(this, "xRotation", Ye, this), (0, eP.e)(this, "yRotation", Te, this), (0, eP.e)(this, "zRotation", xe, this), (0, eP.e)(this, "followingEId", He, this), (0, eP.e)(this, "followingOffset", qe, this), (0, eP.e)(this, "shouldMatchFollowingEntityRotation", ze, this)
        }
      }, Ve = (0, MP.c)(Ge.prototype, "type", [De], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), ye = (0, MP.c)(Ge.prototype, "name", [be], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), Le = (0, MP.c)(Ge.prototype, "x", [ve], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Ce = (0, MP.c)(Ge.prototype, "y", [ne], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), We = (0, MP.c)(Ge.prototype, "z", [Ae], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Ye = (0, MP.c)(Ge.prototype, "xRotation", [ae], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Te = (0, MP.c)(Ge.prototype, "yRotation", [oe], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), xe = (0, MP.c)(Ge.prototype, "zRotation", [we], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), He = (0, MP.c)(Ge.prototype, "followingEId", [Je], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), qe = (0, MP.c)(Ge.prototype, "followingOffset", [Xe], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new PP.ArraySchema(0, 0, 0)
        }
      }), ze = (0, MP.c)(Ge.prototype, "shouldMatchFollowingEntityRotation", [le], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !0
        }
      }), Ge),
      gP = (pe = (0, PP.type)("float32"), ce = (0, PP.type)("float32"), je = (0, PP.type)("boolean"), se = (0, PP.type)("boolean"), he = (0, PP.type)("float32"), te = (0, PP.type)("boolean"), eM = (0, PP.type)("string"), MM = (0, PP.type)("string"), PM = (0, PP.type)("string"), BM = (0, PP.type)("string"), fM = (0, PP.type)(["number"]), EM = (0, PP.type)("number"), NM = (0, PP.type)({
        map: QP
      }), QM = class extends FP {
        constructor() {
          super(...arguments), (0, eP.e)(this, "scale", FM, this), (0, eP.e)(this, "speed", gM, this), (0, eP.e)(this, "jumping", UM, this), (0, eP.e)(this, "crouching", KM, this), (0, eP.e)(this, "cameraPitch", kM, this), (0, eP.e)(this, "armSwinging", iM, this), (0, eP.e)(this, "heldItemName", dM, this), (0, eP.e)(this, "heldItemEnchantmentTier", mM, this), (0, eP.e)(this, "pose", OM, this), (0, eP.e)(this, "ridingVehicleEId", RM, this), (0, eP.e)(this, "meshOffset", uM, this), (0, eP.e)(this, "baseRenderHeading", ZM, this), (0, eP.e)(this, "armour", SM, this)
        }
      }, FM = (0, MP.c)(QM.prototype, "scale", [pe], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), gM = (0, MP.c)(QM.prototype, "speed", [ce], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), UM = (0, MP.c)(QM.prototype, "jumping", [je], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), KM = (0, MP.c)(QM.prototype, "crouching", [se], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), kM = (0, MP.c)(QM.prototype, "cameraPitch", [he], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), iM = (0, MP.c)(QM.prototype, "armSwinging", [te], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), dM = (0, MP.c)(QM.prototype, "heldItemName", [eM], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), mM = (0, MP.c)(QM.prototype, "heldItemEnchantmentTier", [MM], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), OM = (0, MP.c)(QM.prototype, "pose", [PM], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "standing"
        }
      }), RM = (0, MP.c)(QM.prototype, "ridingVehicleEId", [BM], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), uM = (0, MP.c)(QM.prototype, "meshOffset", [fM], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new PP.ArraySchema(0, 0, 0)
        }
      }), ZM = (0, MP.c)(QM.prototype, "baseRenderHeading", [EM], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), SM = (0, MP.c)(QM.prototype, "armour", [NM], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new PP.MapSchema
        }
      }), QM),
      UP = (rM = (0, PP.type)("string"), IM = (0, PP.type)("string"), DM = (0, PP.type)("string"), bM = (0, PP.type)("uint8"), vM = class extends gP {
        constructor() {
          super(...arguments), (0, eP.e)(this, "variation", nM, this), (0, eP.e)(this, "ownerDbId", AM, this), (0, eP.e)(this, "metaInfo", aM, this), (0, eP.e)(this, "aiState", oM, this)
        }
      }, nM = (0, MP.c)(vM.prototype, "variation", [rM], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "default"
        }
      }), AM = (0, MP.c)(vM.prototype, "ownerDbId", [IM], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), aM = (0, MP.c)(vM.prototype, "metaInfo", [DM], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), oM = (0, MP.c)(vM.prototype, "aiState", [bM], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), vM);
    wM = (0, PP.type)("string"), JM = (0, PP.type)("string"), XM = (0, PP.type)("string"), lM = (0, PP.type)("string"), GM = class extends FP {
      constructor() {
        super(...arguments), (0, eP.e)(this, "meshKind", VM, this), (0, eP.e)(this, "meshOpts", yM, this), (0, eP.e)(this, "pose", LM, this), (0, eP.e)(this, "leaderboardTop", CM, this)
      }
    }, VM = (0, MP.c)(GM.prototype, "meshKind", [wM], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), yM = (0, MP.c)(GM.prototype, "meshOpts", [JM], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), LM = (0, MP.c)(GM.prototype, "pose", [XM], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), CM = (0, MP.c)(GM.prototype, "leaderboardTop", [lM], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    });

    function KP(ee) {
      return Object.keys(PP.Metadata.getFields(ee))
    }
    const kP = KP(UP);
    for (const eB of BP.t)
      if (!kP.includes(eB)) throw new Error(`Mob Schema is missing a networked property: "${eB}"`);
    const iP = KP((WM = (0, PP.type)("string"), YM = (0, PP.type)("float32"), TM = (0, PP.type)("float32"), xM = (0, PP.type)("float32"), HM = (0, PP.type)("float32"), qM = class extends FP {
      constructor() {
        super(...arguments), (0, eP.e)(this, "soundName", zM, this), (0, eP.e)(this, "volume", pM, this), (0, eP.e)(this, "refDistance", cM, this), (0, eP.e)(this, "maxHearDist", jM, this), (0, eP.e)(this, "rate", sM, this)
      }
    }, zM = (0, MP.c)(qM.prototype, "soundName", [WM], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return ""
      }
    }), pM = (0, MP.c)(qM.prototype, "volume", [YM], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), cM = (0, MP.c)(qM.prototype, "refDistance", [TM], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return EP.h
      }
    }), jM = (0, MP.c)(qM.prototype, "maxHearDist", [xM], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return EP.e
      }
    }), sM = (0, MP.c)(qM.prototype, "rate", [HM], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), qM));
    for (const eB of fP.e)
      if (!iP.includes(eB)) throw new Error(`AudioEntity Schema is missing a replicated property: "${eB}"`);
    var dP = Pe(40983),
      mP = Pe(1408),
      OP = Pe(666),
      RP = Pe(40737),
      uP = Pe(3133),
      ZP = Pe(349),
      SP = Pe(39666),
      rP = Pe(40615),
      IP = Pe(3248),
      DP = Pe(39638),
      bP = Pe(41004),
      vP = Pe(40072),
      nP = Pe(359),
      AP = Pe.n(nP),
      aP = Pe(40429),
      oP = Pe(39535),
      wP = Pe(40592),
      JP = Pe(40637);
    class XP {
      constructor(ee, Me) {
        this.bloxd = ee, this.eId = Me, this.Ik = void 0, this.colyseusEntity = void 0, this.canSeeSub = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.overlayColourSub = void 0, this.opacitySub = void 0, this.zIndexSub = void 0, this.multilineTextBoxSub = void 0, this.previousHidingMeshManagerState = void 0, this.meshKind = void 0, this.meshOpts = void 0, this.leaderboardTop = void 0, this.meshRebuildQueued = !1, this.Jd = !1, this.Ik = ee.Ik
      }
      initClient(ee) {
        var Me, Pe, Be;
        this.colyseusEntity = ee, this.meshKind = ee.meshKind, this.meshOpts = ee.meshOpts, this.leaderboardTop = ee.leaderboardTop, this.Ik.KJ.add([ee.x, ee.y, ee.z], 1, 1, null, null, !1, !1, this.eId), this.Ik.KJ.rY(this.eId, "smoothToServerPos");
        const fe = "Person" === this.meshKind;
        this.Ik.KJ.rY(this.eId, "meshRotation", {
          isServerControlled: !0,
          ...fe ? {
            defaultRotationsPerSecond: .5
          } : {},
          childrenNodeParams: fe ? [{
            nodeName: "HeadMesh",
            softTolerance: bP.m,
            hardTolerance: null
          }] : []
        }), this.updateHidingMeshMgr(), this.canSeeSub = hM.i.subscribe(`otherEntitySettings|${this.eId}|canSee`, (ee => {
          this.updateHidingMeshMgr()
        }));
        const Ee = () => {
          const ee = this.Ik.KJ.nBe(this.eId);
          if (!ee) return;
          const Me = (0, vP.i)(this.eId);
          if ("number" === typeof ee.jW) {
            var Pe, Be, fe, Ee;
            const Ne = null === (Pe = (0, IP.p)("head", null === (fe = this.getSpec()) || void 0 === fe || null === (Ee = fe.opts.textures) || void 0 === Ee ? void 0 : Ee.head)) || void 0 === Pe || null === (Be = Pe.personModel) || void 0 === Be ? void 0 : Be.fullBody;
            return this.Ik.SK.cW.setPickable(ee.jW, Me && !Ne), void(0, oP.updatePersonAttachmentPickability)(this.Ik, this.eId, Me)
          }
          const Ne = ee.mesh;
          if (Ne)
            for (const Qe of [Ne, ...Ne.getChildMeshes(!1)]) "fO" in Qe && !Qe.name.startsWith("Cape|") && (Qe.fO = Me)
        };
        this.canAttackSub = hM.i.subscribe(`otherEntitySettings|${this.eId}|canAttack`, Ee), this.interactableSub = hM.i.subscribe(`otherEntitySettings|${this.eId}|interactable`, Ee), this.overlayColourSub = hM.i.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|overlayColour`, (ee => {
          this.updateOverlayColour(ee)
        })), this.opacitySub = hM.i.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|opacity`, (ee => {
          this.updateOpacity(ee)
        })), this.zIndexSub = hM.i.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|zIndex`, (ee => {
          this.updateZIndex(ee)
        }));
        const Ne = this.Ik.xO[this.Ik.rW][this.eId];
        this.updateOverlayColour(null !== (Me = null === Ne || void 0 === Ne ? void 0 : Ne.overlayColour) && void 0 !== Me ? Me : null), this.updateOpacity(null !== (Pe = null === Ne || void 0 === Ne ? void 0 : Ne.opacity) && void 0 !== Pe ? Pe : 1), this.updateZIndex(null !== (Be = null === Ne || void 0 === Ne ? void 0 : Ne.zIndex) && void 0 !== Be ? Be : 0), this.multilineTextBoxSub = (0, DP.u)(this.Ik, this.eId)
      }
      onChangeClient(ee, Me) {
        if ("xRotation" === ee || "yRotation" === ee || "zRotation" === ee)(0, DP.v)(this.Ik, this.eId, ee, Me);
        else if ("pose" === ee) {
          const ee = this.Ik.KJ.XBe(this.eId);
          ee && (ee.pose = Me || "standing")
        } else "meshKind" === ee || "meshOpts" === ee ? (this[ee] = Me, this.queueMeshRebuild()) : "name" === ee && "" !== Me ? this.updateHidingMeshMgr() : "leaderboardTop" === ee && (this.leaderboardTop = Me, hM.i.cU(`leaderboardTop|${this.eId}`, Me))
      }
      disposeClient() {
        this.Jd = !0, this.Ik.KJ.deleteEntity(this.eId), hM.i.unsubscribe(this.canSeeSub), hM.i.unsubscribe(this.canAttackSub), hM.i.unsubscribe(this.interactableSub), hM.i.unsubscribe(this.overlayColourSub), hM.i.unsubscribe(this.opacitySub), hM.i.unsubscribe(this.zIndexSub), hM.i.unsubscribe(this.multilineTextBoxSub)
      }
      getCurrentHidingMeshMgrState() {
        var ee, Me;
        return {
          canSee: null !== (ee = null === (Me = this.Ik.xO[this.Ik.rW][this.eId]) || void 0 === Me ? void 0 : Me.canSee) && void 0 !== ee && ee,
          name: this.colyseusEntity.name,
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        }
      }
      updateHidingMeshMgr() {
        var ee, Me, Pe;
        const {
          Ik: Be
        } = this, {
          KJ: fe
        } = Be, Ee = this.getCurrentHidingMeshMgrState();
        if ((0, ZP.ke)(this.previousHidingMeshManagerState, Ee)) return;
        if (this.previousHidingMeshManagerState = Ee, fe.bY(this.eId, "hidingMeshManager"), null === (ee = Be.xO[Be.rW][this.eId]) || void 0 === ee || !ee.canSee) return;
        const Ne = this.getSpec();
        if (!Ne) return;
        const {
          type: Qe,
          opts: Fe
        } = Ne;
        "Person" === Qe && (Fe.textures = (0, IP.s)(Fe.textures)), Fe.eId = this.eId, fe.rY(this.eId, "hidingMeshManager", {
          addMeshComponent: () => {
            var ee, Me, Pe;
            "Leaderboard" === Qe && (Fe.leaderboardTop = this.leaderboardTop);
            const Ee = this.bloxd.client.meshCreator.getEntityMesh(Qe, Fe, (ee => {
              var Me, Pe;
              if ("number" === typeof ee) {
                var fe, Ee, Ne;
                const Me = Be.SK.cW;
                Me.setEntityId(ee, this.eId);
                const Pe = "Person" === Qe && (null === (fe = (0, IP.p)("head", null === (Ne = Fe.textures) || void 0 === Ne ? void 0 : Ne.head)) || void 0 === fe || null === (Ee = fe.personModel) || void 0 === Ee ? void 0 : Ee.fullBody);
                return void Me.setPickable(ee, (0, vP.i)(this.eId) && !Pe)
              }
              const ge = ee;
              for (const Qe of [ge, ...ge.getChildMeshes(!1)]) void 0 === Qe.fO || Qe.name.startsWith("Cape|") || (Qe.fO = (0, vP.i)(this.eId), Qe.metadata ??= new Be.SK.EO, Qe.metadata.eId = this.eId);
              this.updateOpacity(null !== (Me = null === (Pe = Be.xO[Be.rW][this.eId]) || void 0 === Pe ? void 0 : Pe.opacity) && void 0 !== Me ? Me : 1)
            }));
            if (!Ee) return;
            const {
              jW: Ne,
              mesh: ge,
              meshOffset: Ue,
              nameYOffset: Ke,
              modelLoaded: ke
            } = Ee;
            null === ke || void 0 === ke || ke.then((() => {
              var ee;
              (null === (ee = fe.nBe(this.eId)) || void 0 === ee ? void 0 : ee.mesh) === ge && (this.previousHidingMeshManagerState = null, this.updateHidingMeshMgr())
            }));
            const ie = null === Ne ? null : Be.SK.cW.EEe(Ne, 0);
            if (fe.rY(this.eId, fe.names.mesh, {
                jW: Ne,
                Tfe: ie,
                mesh: ge,
                Dge: !1,
                bge: "Leaderboard" !== Qe,
                offset: Ue.slice(),
                Ige: "ParticleEmitter" === Qe && Fe.followTargetMeshOffset ? ee => {
                  var Me;
                  AP().copy(ee, Ue);
                  const Pe = null === (Me = fe.ufe(this.eId)) || void 0 === Me ? void 0 : Me.Dd,
                    Be = void 0 === Pe ? null : fe.XBe(Pe);
                  if (Be) {
                    var Ee, Ne;
                    const Me = this.bloxd.getEntityHeading(null !== (Ee = Be.ridingVehicleEId) && void 0 !== Ee ? Ee : Pe, !0),
                      fe = Math.sin(Me),
                      Qe = Math.cos(Me);
                    ee[0] += Be.meshOffset[0] * Qe + Be.meshOffset[2] * fe, ee[1] += Be.meshOffset[1], ee[2] += Be.meshOffset[2] * Qe - Be.meshOffset[0] * fe;
                    const Fe = null !== (Ne = Be.ridingVehicleEId) && void 0 !== Ne ? Ne : null;
                    null !== Fe && (0, JP.b)(this.Ik, Fe, ee)
                  }
                } : null
              }), "Person" === Qe) {
              var de, me, Oe, Re;
              fe.rY(this.eId, fe.names.meshAttachments, {
                personFullBody: null !== (de = null === (me = (0, IP.p)("head", null === (Re = Fe.textures) || void 0 === Re ? void 0 : Re.head)) || void 0 === me || null === (Oe = me.personModel) || void 0 === Oe ? void 0 : Oe.fullBody) && void 0 !== de && de
              });
              for (const ee of mP.u) {
                var ue, Ze, Se;
                const Me = null === (ue = Fe.textures) || void 0 === ue ? void 0 : ue[ee];
                Me && null !== (Ze = (0, IP.p)(ee, Me)) && void 0 !== Ze && null !== (Se = Ze.attachments) && void 0 !== Se && Se.length && rP.e.Player.meshApi.updatePlayerCosmetic(this.eId, Ne, ee, Me)
              }
              fe.rY(this.eId, fe.names.moveState), fe.rY(this.eId, "updateWalkingState", {
                jW: Ne,
                Tfe: ie,
                walkingLegSwingDuration: bP.r
              }), fe.rY(this.eId, "humanoidMesh", {
                jW: Ne,
                Tfe: ie,
                heldItemPositionParams: {},
                maxWalkingAngleOverride: null
              }), fe.rY(this.eId, "animator", {
                jW: Ne,
                Tfe: ie,
                modelLifeformType: "Player"
              }), wP.f.hasAnimation("Person") && fe.rY(this.eId, "rigAnimation", {
                target: "Person",
                jW: Ne
              }), fe.XBe(this.eId).pose = this.colyseusEntity.pose || "standing"
            } else if ("BloxdBlock" === Qe && null !== Ne) {
              fe.rY(this.eId, "animator", {
                jW: Ne,
                Tfe: ie,
                modelLifeformType: null
              });
              const ee = (0, RP.u)(Fe.blockName);
              null !== ee && fe.rY(this.eId, "rigAnimation", {
                target: ee,
                jW: Ne
              })
            }
            fe.jge(this.eId, "entityName", {
              name: this.colyseusEntity.name,
              nameYOffset: Ke
            }), this.bloxd.setEntityName(this.eId, this.colyseusEntity.name), !0 === Fe.autoRotate && (fe.bY(this.eId, "meshRotation"), fe.rY(this.eId, "autoRotate"));
            const {
              lineToEId: re
            } = Fe;
            (0, OP.M)(re) || fe.rY(this.eId, "lineToEntity", {
              lineToEId: re
            });
            const Ie = Be.xO[Be.rW][this.eId];
            this.updateOverlayColour(null !== (ee = null === Ie || void 0 === Ie ? void 0 : Ie.overlayColour) && void 0 !== ee ? ee : null), this.updateOpacity(null !== (Me = null === Ie || void 0 === Ie ? void 0 : Ie.opacity) && void 0 !== Me ? Me : 1), this.updateZIndex(null !== (Pe = null === Ie || void 0 === Ie ? void 0 : Ie.zIndex) && void 0 !== Pe ? Pe : 0)
          },
          removeMeshComponent: () => {
            "Person" !== Qe && "BloxdBlock" !== Qe || fe.bY(this.eId, "rigAnimation"), fe.bY(this.eId, fe.names.mesh), fe.hPe(this.eId, fe.names.meshAttachments) && fe.bY(this.eId, fe.names.meshAttachments), fe.bY(this.eId, "entityName"), fe.bY(this.eId, "autoRotate"), fe.bY(this.eId, "lineToEntity"), "Person" === Qe ? (fe.bY(this.eId, fe.names.moveState), fe.bY(this.eId, "updateWalkingState"), fe.bY(this.eId, "humanoidMesh"), fe.bY(this.eId, "animator")) : "BloxdBlock" === Qe && fe.bY(this.eId, "animator")
          },
          hideDist: null !== (Me = Fe.hideDist) && void 0 !== Me ? Me : 80,
          movingHideDist: null !== (Pe = Fe.hideDist) && void 0 !== Pe ? Pe : 120,
          displayOutsideLoadedChunk: Fe.hideDist > 100,
          immediatelyUpdate: !0,
          iN: "BloxdBlock" === Qe ? Fe.blockName : Qe
        })
      }
      queueMeshRebuild() {
        this.meshRebuildQueued || (this.meshRebuildQueued = !0, queueMicrotask((() => {
          this.meshRebuildQueued = !1, this.Jd || this.updateHidingMeshMgr()
        })))
      }
      getSpec() {
        return (0, uP.k)({
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        })
      }
      updateOverlayColour(ee) {
        var Me, Pe;
        if ("Person" !== this.meshKind) return;
        let Be = new SP.d(0, 0, 0, 0);
        if (null !== ee) {
          const Me = (0, ZP.S)(ee);
          Be = new SP.d(Me[0] / 255, Me[1] / 255, Me[2] / 255, .5)
        }
        const fe = null !== (Me = null === (Pe = this.Ik.KJ.nBe(this.eId)) || void 0 === Pe ? void 0 : Pe.jW) && void 0 !== Me ? Me : null;
        null !== fe && rP.e.Player.meshApi.updateMeshOverlayColour(fe, Be)
      }
      updateZIndex(ee) {
        var Me;
        if ("Person" !== this.meshKind) return;
        const Pe = null === (Me = this.Ik.KJ.nBe(this.eId)) || void 0 === Me ? void 0 : Me.jW;
        "number" === typeof Pe && this.Ik.SK.cW.setRenderingGroupId(Pe, ee)
      }
      updateOpacity(ee) {
        const Me = this.Ik.KJ.nBe(this.eId);
        Me && ("number" !== typeof Me.jW ? Me.mesh && "ParticleEmitter" !== this.meshKind && (0, aP.e)(Me.mesh, ee) : rP.e.Player.meshApi.updateMeshOpacity(Me.jW, ee))
      }
    }
    var lP = Pe(41559);
    class GP {
      constructor(ee, Me) {
        this.eId = Me, this.Ik = void 0, this.schema = void 0, this.Ik = ee.Ik
      }
      initClient(ee) {
        this.schema = ee, this.Ik.KJ.add([ee.x, ee.y, ee.z], .1, .1, null, null, !1, !1, this.eId), this.Ik.KJ.rY(this.eId, "smoothToServerPos"), lP.c.add(this.eId, this.copyOpts())
      }
      onChangeClient(ee) {
        fP.e.includes(ee) && lP.c.update(this.eId, this.copyOpts())
      }
      disposeClient() {
        lP.c.remove(this.eId), this.Ik.KJ.deleteEntity(this.eId)
      }
      copyOpts() {
        const {
          soundName: ee,
          volume: Me,
          refDistance: Pe,
          maxHearDist: Be,
          rate: fe
        } = this.schema;
        return {
          soundName: ee,
          volume: Me,
          refDistance: Pe,
          maxHearDist: Be,
          rate: fe
        }
      }
    }
    var VP = Pe(2588),
      yP = Pe(38867),
      LP = Pe(7631),
      CP = Pe(40278),
      WP = Pe(2595),
      YP = Pe(40670),
      TP = Pe(10586),
      xP = Pe(41017),
      HP = Pe(40239),
      qP = Pe(2070);
    class zP {
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
          Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now();
        this.yfe = ee, this.Ik = Me, this.setupBudgetMs = Pe, this.now = Be, this.createStateCallbacks = void 0, this.roomStateCallbacks = void 0, this.allItems = {}, this.detachers = new Map, this.deferredSetups = new Map, this.queuedSetups = new Map, this.promotedSetups = new Set, this.setupBudgetLeftMs = void 0, this.lastRefillMs = void 0, this.roomState = void 0, this.Jd = !1, this.onFrame = () => {
          this.setUpQueuedEntities(!0)
        }, this.JI = () => {
          this.setUpQueuedEntities(this.now() - this.lastRefillMs > 100)
        }, this.setUpPromoted = () => {
          for (const ee of this.promotedSetups) {
            this.promotedSetups.delete(ee);
            const Me = this.queuedSetups.get(ee);
            Me && (this.queuedSetups.delete(ee), this.timedSetup(Me, ee))
          }
        }, this.createStateCallbacks = (0, TP.getStateCallbacks)(ee), this.roomStateCallbacks = this.createStateCallbacks(ee.state), this.roomState = ee.state, this.setupBudgetLeftMs = Pe, this.lastRefillMs = Be()
      }
      setup() {
        this.setupEntityHandlers(), this.setupItemHandlers(), this.yfe.onStateChange(this.setUpPromoted), this.Ik.on("beforeInputs", this.onFrame), this.Ik.on("IK", this.JI)
      }
      setUpQueuedEntities(ee) {
        var Me;
        if ((null === (Me = (0, WP.d)().client.getMsgHandler()) || void 0 === Me ? void 0 : Me.yfe) !== this.yfe) return this.Ik.off("beforeInputs", this.onFrame), this.Ik.off("IK", this.JI), this.queuedSetups.clear(), void this.promotedSetups.clear();
        if (ee && (this.setupBudgetLeftMs = this.setupBudgetMs, this.lastRefillMs = this.now()), this.setUpPromoted(), 0 !== this.queuedSetups.size)
          for (AP().copy(pP, this.Ik.KJ.pI(this.Ik.rW)); this.setupBudgetLeftMs > 0;) {
            const ee = this.nearestQueued(pP);
            if (null === ee) return;
            this.setUpIfQueued(ee), this.setUpPromoted()
          }
      }
      nearestQueued(ee) {
        let Me = null,
          Pe = 1 / 0;
        return this.queuedSetups.forEach(((Be, fe) => {
          const Ee = function(ee, Me) {
            return (Me.x - ee[0]) ** 2 + (Me.y - ee[1]) ** 2 + (Me.z - ee[2]) ** 2
          }(ee, Be);
          (null === Me || Ee < Pe) && (Me = fe, Pe = Ee)
        })), Me
      }
      setUpOrQueue(ee, Me) {
        0 === this.queuedSetups.size && this.setupBudgetLeftMs > 0 || this.mustSetUpNow(ee, Me) ? this.timedSetup(ee, Me) : this.queuedSetups.set(Me, ee)
      }
      mustSetUpNow(ee, Me) {
        const Pe = this.Ik.OW;
        if (Me === Pe) return !0;
        const Be = this.roomState.entities.get(Pe);
        return !(!Be || Be.ridingVehicleEId !== Me && Be.followingEId !== Me) || (cP(ee.type) === dP.c || (0, WP.d)().getFollowingEntities(Me).length > 0)
      }
      setUpIfQueued(ee) {
        const Me = this.queuedSetups.get(ee);
        Me && (this.queuedSetups.delete(ee), this.timedSetup(Me, ee))
      }
      promoteIfQueued(ee) {
        null !== ee && this.queuedSetups.has(ee) && this.promotedSetups.add(ee)
      }
      timedSetup(ee, Me) {
        const Pe = this.now();
        this.setupEntity(ee, Me), this.setupBudgetLeftMs -= this.now() - Pe
      }
      setupEntityHandlers() {
        this.roomStateCallbacks.entities.gJ(((ee, Me) => {
          this.Ik.OW ? this.setUpOrQueue(ee, Me) : this.deferEntitySetupUntilInitInfo(ee, Me)
        })), this.roomStateCallbacks.entities.sL(((ee, Me) => {
          const Pe = this.deferredSetups.get(Me);
          Pe && (hM.i.unsubscribe(Pe), this.deferredSetups.delete(Me)), this.queuedSetups.delete(Me), this.detach(Me), (0, WP.d)().client.disposeEntity(Me)
        }))
      }
      deferEntitySetupUntilInitInfo(ee, Me) {
        const Pe = hM.i.iZ("initInfoReceived", (() => {
          this.deferredSetups.delete(Me), this.setUpOrQueue(ee, Me)
        }));
        this.deferredSetups.set(Me, Pe), (0, VP.onGameResetOnce)((() => {
          this.deferredSetups.get(Me) === Pe && (hM.i.unsubscribe(Pe), this.deferredSetups.delete(Me)), (0, WP.d)().updatePositionAndPhysics(this.Ik.rW, {
            type: LP.o.DEFAULT,
            tier: null
          }, !0), (0, WP.d)().takeHeldPlayerBodySize(this.Ik.rW);
          const ee = this.Ik.KJ.iBe(this.Ik.rW);
          ee && (ee.movementType = LP.n.NORMAL)
        }))
      }
      setupEntity(ee, Me) {
        const Pe = Me === this.Ik.OW;
        if (Pe)(0, WP.d)().client.j_(this.Ik.rW, null, null);
        else {
          const {
            type: Pe
          } = ee, Be = cP(Pe);
          if (void 0 === Be) return void
          function(ee, Me) {
            const Pe = String(ee);
            if (jP.has(Pe)) return;
            jP.add(Pe);
            const Be = Pe.length > 80 ? `${Pe.slice(0,80)}...` : Pe,
              fe = `No client handler for entity type ${JSON.stringify(Be)}, so entity ${Me} is not set up`;
            console.warn(fe), (0, qP.reportClientError)("uncaught", fe, "unknown_entity_type")
          }(Pe, Me);
          (0, WP.d)().client.j_(Me, ee, new Be((0, WP.d)(), Me, Pe))
        }
        const Be = this.createStateCallbacks(ee);
        if (Pe) return this.setupMapSchemaCallbacks(Me, ee, Be, "armour"), this.setupScalarField(Me, ee, Be, "scale"), this.setupScalarField(Me, ee, Be, "ridingVehicleEId"), this.setupScalarField(Me, ee, Be, "followingEId"), this.setupScalarField(Me, ee, Be, "followingOffset"), void this.setupScalarField(Me, ee, Be, "shouldMatchFollowingEntityRotation");
        for (const fe of KP(ee.constructor)) ee[fe] instanceof PP.MapSchema ? this.setupMapSchemaCallbacks(Me, ee, Be, fe) : this.setupScalarField(Me, ee, Be, fe)
      }
      setupMapSchemaCallbacks(ee, Me, Pe, Be) {
        const fe = Pe[Be],
          Ee = new Map;
        fe.gJ(((Pe, fe) => {
          if (this.onEntityFieldChange(ee, Me, Be, {
              key: fe,
              value: Pe
            }), !(Pe instanceof PP.Schema)) return;
          const Ne = this.createStateCallbacks(Pe),
            Qe = [];
          for (const Ee of KP(Pe.constructor)) Qe.push(this.listenForFutureChanges(Ne, Ee, (() => {
            this.onEntityFieldChange(ee, Me, Be, {
              key: fe,
              value: Pe
            })
          })));
          Ee.set(fe, (() => {
            for (const ee of Qe) ee()
          }))
        })), fe.sL(((Pe, fe) => {
          var Ne;
          null === (Ne = Ee.get(fe)) || void 0 === Ne || Ne(), Ee.delete(fe), this.onEntityFieldChange(ee, Me, Be, {
            key: fe,
            value: null
          })
        })), this.addDetacher(ee, (() => {
          for (const ee of Ee.values()) ee();
          Ee.clear()
        }))
      }
      setupScalarField(ee, Me, Pe, Be) {
        this.onEntityFieldChange(ee, Me, Be, Me[Be]);
        const fe = this.listenForFutureChanges(Pe, Be, (Pe => {
          this.onEntityFieldChange(ee, Me, Be, Pe)
        }));
        this.addDetacher(ee, fe)
      }
      addDetacher(ee, Me) {
        let Pe = this.detachers.get(ee);
        Pe || (Pe = [], this.detachers.set(ee, Pe)), Pe.push(Me)
      }
      detach(ee) {
        for (const Pe of null !== (Me = this.detachers.get(ee)) && void 0 !== Me ? Me : []) {
          var Me;
          Pe()
        }
        this.detachers.delete(ee)
      }
      listenForFutureChanges(ee, Me, Pe) {
        return ee.listen(Me, Pe, !1)
      }
      onEntityFieldChange(ee, Me, Pe, Be) {
        switch (Pe) {
          case "ridingVehicleEId": {
            this.promoteIfQueued(Be);
            const Me = this.Ik.KJ.XBe((0, yP.e)(ee));
            Me && (Me.ridingVehicleEId = Be);
            break
          }
          case "armour":
            this.handleArmourChange(ee, Be);
            break;
          case "followingEId":
            this.promoteIfQueued(Be), this.handleFollowingEIdChange(ee, Me, Be);
            break;
          case "xRotation":
          case "yRotation":
          case "zRotation":
            this.handleRotationChange(ee, Pe, Be);
            break;
          case "scale":
            this.handleScaleChange(ee, Be);
            break;
          case "baseRenderHeading":
            this.handleBaseRenderHeadingChange(ee, Be);
            break;
          case "followingOffset":
            this.handleFollowingOffsetChange(ee, Be);
            break;
          case "shouldMatchFollowingEntityRotation":
            this.handleShouldMatchFollowingEntityRotationChange(ee, Be);
            break;
          case "x":
          case "y":
          case "z":
            return void this.handlePositionChange(ee, Pe, Be)
        }(0, WP.d)().client.updateEntityField(ee, Pe, Be)
      }
      handleArmourChange(ee, Me) {
        var Pe, Be;
        const {
          key: fe,
          value: Ee
        } = Me;
        (0, rP.t)(ee, fe, null !== (Pe = null === Ee || void 0 === Ee ? void 0 : Ee.itemName) && void 0 !== Pe ? Pe : null, null !== (Be = null === Ee || void 0 === Ee ? void 0 : Ee.enchantmentTier) && void 0 !== Be ? Be : null)
      }
      handleFollowingEIdChange(ee, Me, Pe) {
        const Be = (0, yP.e)(ee),
          fe = Be === this.Ik.rW;
        if (this.Ik.KJ.bY(Be, this.Ik.KJ.names.QJ), Pe) this.Ik.KJ.bY(Be, "smoothToServerPos"), this.Ik.KJ.rY(Be, this.Ik.KJ.names.QJ, {
          Dd: (0, yP.e)(Pe),
          offset: Array.from(Me.followingOffset),
          Zfe: Me.shouldMatchFollowingEntityRotation,
          Dfe: !0,
          bfe: (ee, Be) => {
            if (AP().copy(ee, Me.followingOffset), Me.ridingVehicleEId === Pe) {
              const Me = (0, yP.e)(Pe),
                fe = (0, WP.d)().getEntityHeading(Me, Be);
              AP().wi(ee, ee, AP().ZERO, fe)
            }
          }
        });
        else if (!fe) {
          this.Ik.KJ.hPe(Be, "smoothToServerPos") || this.Ik.KJ.rY(Be, "smoothToServerPos");
          const ee = this.Ik.KJ.getState(Be, "smoothToServerPos"),
            Me = this.Ik.KJ.h_(Be).position;
          (0, HP.setServerPosition)(ee, Me[0], Me[1], Me[2])
        }
      }
      handleRotationChange(ee, Me, Pe) {
        const Be = "xRotation" === Me ? 0 : "yRotation" === Me ? 1 : 2;
        for (const fe of (0, WP.d)().getFollowingEntities(ee)) {
          const ee = this.Ik.KJ.getState(fe, "meshRotation"),
            Me = this.Ik.KJ.ufe(fe);
          ee && Me.Zfe && (ee.serverSetRotation[Be] = Pe)
        }
      }
      handleScaleChange(ee, Me) {
        const Pe = (0, yP.e)(ee);
        if (hM.i.cU(`entityScale|${Pe}`, Me), Pe === this.Ik.rW) {
          var Be;
          (0, WP.d)().removeFromEyeHeightCache(Pe);
          const ee = this.Ik.KJ.iBe(this.Ik.rW),
            Me = null !== (Be = null === ee || void 0 === ee ? void 0 : ee.physicsState) && void 0 !== Be ? Be : {
              type: LP.o.DEFAULT,
              tier: null
            };
          return void(0, WP.d)().updatePositionAndPhysics(this.Ik.rW, Me, !1)
        }
        const fe = (0, WP.d)().getLifeformType(Pe);
        if (null === fe) return;
        const {
          physicsBodyWidth: Ee,
          physicsBodyHeight: Ne
        } = (0, xP.g)(Me, fe);
        this.Ik.KJ.Ofe(Pe, Ee, Ne, Ee)
      }
      handleBaseRenderHeadingChange(ee, Me) {
        const Pe = this.Ik.KJ.getState(ee, "meshRotation");
        Pe && (Pe.baseRenderRotation[1] = Me);
        for (const Be of (0, WP.d)().getFollowingEntities(ee)) {
          const ee = this.Ik.KJ.getState(Be, "meshRotation"),
            Pe = this.Ik.KJ.ufe(Be);
          ee && Pe.Zfe && (ee.baseRenderRotation[1] = Me)
        }
      }
      handleFollowingOffsetChange(ee, Me) {
        const Pe = this.Ik.KJ.ufe((0, yP.e)(ee));
        if (Pe && Pe.offset) {
          const ee = Me ? Array.from(Me) : AP().ZERO;
          Pe.offset[0] = ee[0], Pe.offset[1] = ee[1], Pe.offset[2] = ee[2]
        }
      }
      handleShouldMatchFollowingEntityRotationChange(ee, Me) {
        const Pe = this.Ik.KJ.ufe((0, yP.e)(ee));
        Pe && (Pe.Zfe = null === Me || void 0 === Me || Me)
      }
      handlePositionChange(ee, Me, Pe) {
        if (this.Ik.KJ.hPe(ee, "smoothToServerPos")) {
          const Be = this.Ik.KJ.getState(ee, "smoothToServerPos");
          (0, HP.setServerPositionAxis)(Be, sP[Me], Pe)
        }
      }
      setupItemHandlers() {
        this.roomStateCallbacks.items.gJ(((ee, Me) => {
          this.allItems[Me] = ee, (0, CP.m)(this.Ik, Me, [ee.x, ee.y, ee.z], ee.id, {
            amount: ee.amount,
            attributes: JSON.parse(ee.attributes),
            Yf: (0, tM.b)(this.Ik).cantPickUpItem(Me),
            size: ee.size,
            predictedAt: (0, WP.d)().client.itemDropPrediction.onServerItemAdded(Me)
          });
          const Pe = this.createStateCallbacks(ee);
          for (const Be of KP(NP)) this.onItemFieldChange(Me, Be, ee[Be]), this.addDetacher(Me, this.listenForFutureChanges(Pe, Be, (ee => {
            this.onItemFieldChange(Me, Be, ee)
          })))
        })), this.roomStateCallbacks.items.sL(((ee, Me) => {
          delete this.allItems[Me], this.detach(Me), (0, WP.d)().client.itemDropPrediction.onServerItemRemoved(Me), this.Ik.KJ.hPe(Me, this.Ik.KJ.names.itemState) && this.Ik.KJ.deleteEntity(Me), (0, tM.b)(this.Ik).disposeEntity(Me)
        }))
      }
      onItemFieldChange(ee, Me, Pe) {
        if (Me in sP) {
          if (this.Ik.KJ.hPe(ee, "itemState")) {
            const Be = this.Ik.KJ.getState(ee, "smoothToServerPos");
            (0, HP.setServerPositionAxis)(Be, sP[Me], Pe), (0, WP.d)().client.itemDropPrediction.onServerItemMoved(ee)
          }
          return
        }
        if (!this.Ik.KJ.hPe(ee, "itemState")) return;
        const Be = this.Ik.KJ.getState(ee, "itemState");
        "amount" === Me && Pe !== Be.amount && (Be.creationTime = Date.now()), Be[Me] = "attributes" === Me ? JSON.parse(Pe) : Pe
      }
      dispose() {
        if (!this.Jd) {
          this.Jd = !0, this.Ik.off("beforeInputs", this.onFrame), this.Ik.off("IK", this.JI), this.queuedSetups.clear(), this.promotedSetups.clear();
          for (const ee of this.deferredSetups.values()) hM.i.unsubscribe(ee);
          this.deferredSetups.clear(), this.Ik.KJ.bY(this.Ik.rW, this.Ik.KJ.names.QJ);
          for (const ee in this.allItems) this.Ik.KJ.deleteEntity(ee), delete this.allItems[ee];
          for (const ee of [...this.detachers.keys()]) this.detach(ee);
          (0, tM.b)(this.Ik).clear();
          for (const ee of (0, WP.d)().client.iterateEntityIds())(0, WP.d)().client.disposeEntity(ee)
        }
      }
    }
    const pP = [0, 0, 0];

    function cP(ee) {
      if ("string" !== typeof ee) return;
      const Me = ee.indexOf("|"),
        Pe = -1 === Me ? ee : ee.slice(0, Me),
        Be = tP();
      return Object.hasOwn(Be, Pe) ? Be[Pe] : void 0
    }
    const jP = new Set;
    const sP = {
      x: 0,
      y: 1,
      z: 2
    };
    let hP = null;

    function tP() {
      return null !== hP || (hP = {
        ...Object.fromEntries(fP.g.map((ee => {
          const {
            iN: Me
          } = (0, YP.c)(ee);
          return [ee, Me]
        }))),
        Pebble: dP.c,
        Snowball: dP.c,
        "Snowball Launcher": dP.c,
        "Reinforced Pebble": dP.c,
        Bullet: dP.c,
        "Reinforced Ball": dP.c,
        Ball: dP.c,
        Mango: dP.c,
        "Moonstone Orb": dP.c,
        ...Object.fromEntries(BP.w.map((ee => [(0, ZP.Zb)(ee), dP.c]))),
        Arrow: dP.c,
        "Arrow of Speed": dP.c,
        "Arrow of Poison": dP.c,
        "Arrow of Slowness": dP.c,
        "Arrow of Weakness": dP.c,
        "Arrow of Knockback": dP.c,
        "Arrow of Strength": dP.c,
        "Arrow of Invisibility": dP.c,
        "Arrow of Jumping": dP.c,
        "Arrow of Defense": dP.c,
        "Arrow of Instant Healing": dP.c,
        "Arrow of Instant Damage": dP.c,
        "Arrow of Regeneration": dP.c,
        "Arrow of Haste": dP.c,
        "Arrow of Shield": dP.c,
        "Arrow of Double Jump": dP.c,
        "Arrow of Heat Resistance": dP.c,
        "Arrow of X-Ray Vision": dP.c,
        "Arrow of Mining Yield": dP.c,
        "Arrow of Brain Rot": dP.c,
        "Arrow of Milk": dP.c,
        Fireball: dP.c,
        "Bouncy Bomb": dP.c,
        RPG: dP.c,
        "Obby RPG": dP.c,
        "Super RPG": dP.c,
        "Grenade Launcher": dP.c,
        Iceball: dP.c,
        Coconut: dP.c,
        "Splash Speed Potion": dP.c,
        "Splash Defense Potion": dP.c,
        "Splash Strength Potion": dP.c,
        "Splash Invisibility Potion": dP.c,
        "Splash Jump Potion": dP.c,
        "Splash Knockback Potion": dP.c,
        "Splash Poison Potion": dP.c,
        "Splash Speed Potion II": dP.c,
        "Splash Defense Potion II": dP.c,
        "Splash Strength Potion II": dP.c,
        "Splash Jump Potion II": dP.c,
        "Splash Knockback Potion II": dP.c,
        "Splash Poison Potion II": dP.c,
        "Splash Slowness Potion": dP.c,
        "Splash Slowness Potion II": dP.c,
        "Splash Weakness Potion": dP.c,
        "Splash Weakness Potion II": dP.c,
        "Splash Milk Potion": dP.c,
        "Splash Instant Damage Potion": dP.c,
        "Splash Instant Damage Potion II": dP.c,
        "Splash Instant Healing Potion": dP.c,
        "Splash Instant Healing Potion II": dP.c,
        "Splash Regeneration Potion": dP.c,
        "Splash Regeneration Potion II": dP.c,
        "Splash Haste Potion": dP.c,
        "Splash Haste Potion II": dP.c,
        "Splash Shield Potion": dP.c,
        "Splash Shield Potion II": dP.c,
        "Splash Double Jump Potion": dP.c,
        "Splash Heat Resistance Potion": dP.c,
        "Splash X-Ray Vision Potion": dP.c,
        "Splash Mining Yield Potion": dP.c,
        "Splash Mining Yield Potion II": dP.c,
        "Splash Brain Rot Potion": dP.c,
        "Yellow Paintball Gun": dP.c,
        "White Paintball Gun": dP.c,
        "Red Paintball Gun": dP.c,
        "Purple Paintball Gun": dP.c,
        "Pink Paintball Gun": dP.c,
        "Orange Paintball Gun": dP.c,
        "Magenta Paintball Gun": dP.c,
        "Lime Paintball Gun": dP.c,
        "Light Gray Paintball Gun": dP.c,
        "Light Blue Paintball Gun": dP.c,
        "Green Paintball Gun": dP.c,
        "Gray Paintball Gun": dP.c,
        "Cyan Paintball Gun": dP.c,
        "Brown Paintball Gun": dP.c,
        "Blue Paintball Gun": dP.c,
        "Black Paintball Gun": dP.c,
        "Yellow Heavy Paintball Gun": dP.c,
        "White Heavy Paintball Gun": dP.c,
        "Red Heavy Paintball Gun": dP.c,
        "Purple Heavy Paintball Gun": dP.c,
        "Pink Heavy Paintball Gun": dP.c,
        "Orange Heavy Paintball Gun": dP.c,
        "Magenta Heavy Paintball Gun": dP.c,
        "Lime Heavy Paintball Gun": dP.c,
        "Light Gray Heavy Paintball Gun": dP.c,
        "Light Blue Heavy Paintball Gun": dP.c,
        "Green Heavy Paintball Gun": dP.c,
        "Gray Heavy Paintball Gun": dP.c,
        "Cyan Heavy Paintball Gun": dP.c,
        "Brown Heavy Paintball Gun": dP.c,
        "Blue Heavy Paintball Gun": dP.c,
        "Black Heavy Paintball Gun": dP.c,
        "Toxin Ball": dP.c,
        "Splash Aura XP Potion": dP.c,
        "Splash Aura XP Potion II": dP.c,
        "Arrow of Aura XP": dP.c,
        Firecracker: dP.c,
        "Rainbow Firecracker": dP.c,
        "White Firecracker": dP.c,
        "Orange Firecracker": dP.c,
        "Magenta Firecracker": dP.c,
        "Light Blue Firecracker": dP.c,
        "Yellow Firecracker": dP.c,
        "Lime Firecracker": dP.c,
        "Pink Firecracker": dP.c,
        "Gray Firecracker": dP.c,
        "Light Gray Firecracker": dP.c,
        "Cyan Firecracker": dP.c,
        "Purple Firecracker": dP.c,
        "Blue Firecracker": dP.c,
        "Brown Firecracker": dP.c,
        "Green Firecracker": dP.c,
        "Red Firecracker": dP.c,
        "Black Firecracker": dP.c,
        "Firecracker Pebble": dP.c,
        "Rainbow Firecracker Pebble": dP.c,
        "White Firecracker Pebble": dP.c,
        "Orange Firecracker Pebble": dP.c,
        "Magenta Firecracker Pebble": dP.c,
        "Light Blue Firecracker Pebble": dP.c,
        "Yellow Firecracker Pebble": dP.c,
        "Lime Firecracker Pebble": dP.c,
        "Pink Firecracker Pebble": dP.c,
        "Gray Firecracker Pebble": dP.c,
        "Light Gray Firecracker Pebble": dP.c,
        "Cyan Firecracker Pebble": dP.c,
        "Purple Firecracker Pebble": dP.c,
        "Blue Firecracker Pebble": dP.c,
        "Brown Firecracker Pebble": dP.c,
        "Green Firecracker Pebble": dP.c,
        "Red Firecracker Pebble": dP.c,
        "Black Firecracker Pebble": dP.c,
        "Blinding Pebble": dP.c,
        Poop: dP.c,
        "Wood Boomerang": dP.c,
        "Stone Boomerang": dP.c,
        "Iron Boomerang": dP.c,
        "Gold Boomerang": dP.c,
        "Diamond Boomerang": dP.c,
        "Amethite Boomerang": dP.c,
        "Magmasteel Boomerang": dP.c,
        "Rubellite Boomerang": dP.c,
        "Serpentite Boomerang": dP.c,
        "Moonstone Boomerang": dP.c,
        "67 Base Projectile": dP.c,
        "67 Boosted Projectile": dP.c,
        "Capitano Grenade": dP.c,
        "Scatter Pellet": dP.c,
        "Lucky Bomb": dP.c,
        "Unlucky Bomb": dP.c,
        "Swap Orb": dP.c,
        Mesh: XP,
        AudioEntity: GP
      }), hP
    }
  },
  41605: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ee,
      f: () => Ne
    });
    var Be = Pe(666),
      fe = Pe(40205);
    const Ee = 4e4;
    class Ne {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now;
        this.now = ee, this.editedAt = new Map, this.lastChunkX = NaN, this.lastChunkY = NaN, this.lastChunkZ = NaN, this.lastChunkId = ""
      }
      noteEdit(ee, Me, Pe) {
        const Ee = (0, Be.U)(ee),
          Ne = (0, Be.U)(Me),
          Qe = (0, Be.U)(Pe),
          Fe = this.now();
        if (Ee !== this.lastChunkX || Ne !== this.lastChunkY || Qe !== this.lastChunkZ) {
          this.lastChunkX = Ee, this.lastChunkY = Ne, this.lastChunkZ = Qe, this.lastChunkId = (0, fe.c)(Ee, Ne, Qe), this.editedAt.delete(this.lastChunkId), this.editedAt.set(this.lastChunkId, Fe);
          for (const [ee, Me] of this.editedAt) {
            if (Me >= Fe - 3e5) break;
            this.editedAt.delete(ee)
          }
        } else this.editedAt.set(this.lastChunkId, Fe)
      }
      chunksEditedSince(ee) {
        const Me = [];
        for (const [Pe, Be] of this.editedAt) Be >= ee && Me.push(Pe);
        return Me
      }
    }
  },
  41642: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => dM,
      h: () => TM,
      l: () => XM,
      m: () => xM
    });
    var Be = Pe(2588),
      fe = Pe(10208),
      Ee = Pe(39187),
      Ne = Pe(39193),
      Qe = Pe(1692),
      Fe = Pe(38853),
      ge = Pe(41559),
      Ue = Pe(41553),
      Ke = Pe(2680),
      ke = Pe(40352),
      ie = Pe(41650),
      de = Pe(1408),
      me = Pe(340),
      Oe = Pe(26),
      Re = Pe(2293),
      ue = Pe(105),
      Ze = Pe(36),
      Se = Pe(2329),
      re = Pe(2239),
      Ie = Pe(4264);
    class De {
      constructor(ee) {
        this.storeForMs = ee, this.clicks = new Ie.c
      }
      click() {
        this.clicks.enqueue(Date.now());
        const ee = Date.now() - this.storeForMs;
        for (; this.clicks.size > 0 && this.clicks.peek() < ee;) this.clicks.dequeue()
      }
      getNumClicksInMs(ee) {
        let Me = 0;
        return this.clicks.forEach((Pe => {
          Pe > Date.now() - ee && Me++
        })), Me
      }
      getMaxClickSeparationInMs(ee) {
        if (0 === this.clicks.size) return this.storeForMs;
        let Me = 0,
          Pe = Date.now() - ee;
        this.clicks.forEach((Be => {
          Be < Date.now() - ee || (Me = Math.max(Me, Math.abs(Be - Pe)), Pe = Be)
        }));
        const Be = Math.abs(Date.now() - Pe);
        return Math.max(Me, Be)
      }
    }
    class be {
      constructor(ee) {
        this.storeForMs = ee, this.clickDownDurations = new Ie.c
      }
      registerClickDownDuration(ee) {
        this.clickDownDurations.enqueue({
          dur: ee,
          atTime: Date.now()
        });
        const Me = Date.now() - this.storeForMs;
        for (; this.clickDownDurations.size > 0 && this.clickDownDurations.peek().atTime < Me;) this.clickDownDurations.dequeue()
      }
      clickDownDurationsCheck(ee) {
        if (ee > this.storeForMs) return console.error("overDuration is greater than storeForMs"), "0:0";
        let Me = 0,
          Pe = 0;
        return this.clickDownDurations.forEach((Be => {
          Be.atTime > Date.now() - ee && (Me++, Pe = Math.max(Pe, Be.dur))
        })), `${Me}:${Pe}`
      }
    }
    var ve = Pe(39017),
      ne = Pe(41652),
      Ae = Pe(24),
      ae = Pe(2595),
      oe = Pe(1551),
      we = Pe(3520),
      Je = Pe(5426),
      Xe = Pe(151),
      le = Pe(40678),
      Ge = Pe(40921),
      Ve = Pe(666),
      ye = Pe(39010),
      Le = Pe(11),
      Ce = Pe(10699),
      We = Pe(1394),
      Ye = Pe(219),
      Te = Pe(41661),
      xe = Pe(41668),
      He = Pe(41674),
      qe = Pe(40710),
      ze = Pe(41687),
      pe = Pe(40604),
      ce = Pe(4853),
      je = Pe(1901),
      se = Pe(3547),
      he = Pe(4115),
      te = Pe(38826),
      eM = Pe(38830),
      MM = Pe(41683),
      PM = Pe(40435);
    const BM = {
      forward: "freeCamForward",
      backward: "freeCamBackward",
      left: "freeCamLeft",
      right: "freeCamRight",
      jump: "freeCamUp",
      crouch: "freeCamDown"
    };

    function fM() {
      var ee, Me;
      return !(null === (ee = (0, ae.d)().client) || void 0 === ee || null === (Me = ee.freeCameraController) || void 0 === Me || !Me.movesFly())
    }

    function EM(ee) {
      const Me = ee.on.bind(ee);
      ee.on = (ee, Pe) => {
        Se.B.has(ee) ? Me(ee, Pe) : Me(ee, (Me => {
          var Be;
          return null !== (Be = (0, ae.d)().client) && void 0 !== Be && Be.isReplayMode() ? function(ee) {
            return ee in BM
          }(ee) && fM() ? Pe(Me) : void 0 : Pe(Me)
        }))
      }
    }
    const NM = 5e3,
      QM = 1;
    let FM, gM = QM,
      UM = 0;
    const KM = !0;
    let kM = KM;
    Re.e.subscribe("_ignoreBasicBoards", (ee => {
      kM = ee
    })), (0, Be.onGameReset)((() => {
      kM = KM
    }));
    let iM = null;
    const dM = () => iM;
    let mM, OM, RM;
    var uM, ZM, SM, rM, IM, DM, bM, vM, nM;
    const AM = ["b", 157, 0, 1, 8, "a", 9, 3, 88, 19, 255, "length", 2, 4, "undefined", void 0, 188, "d", 62, 63, 6, "fromCodePoint", 7, 12, "push", 66, "h", "c", "i", 91, 10, "f", 8191, 13, 14, 194, 60, 42, 128, "g", 5, 242, 100, 181, 123, 111, 25, 78, !1, 197, 49, "=", ";", 16, "e", 173, 243, 132, 120, 59, !0, null, 195, 201, 119, 33, 213, 144, 54, 153, 167, 187, 180, 64, 222, 232, 237, 219, 168, 133, 249, 212, 94, 83, 99, 129, 40, 204, 1023, 223, 65536, 55296, 56320, 231, 22, 229, 31, 15, 18, 208, 192, 224, 240, 124];

    function aM(...ee) {
      return ee[AM[11]] = AM[3], typeof uM[ee[AM[2]]] === AM[14] ? uM[ee[AM[2]]] = function(...ee) {
        for (JM(ee[AM[11]] = AM[3], ee[AM[5]] = '%DcdpWLBbFieqOYMjkzH~@IC$a`/9S]AQ+?E(.X6_y#J"G^;,5}UKr[gxw78mvN&T1n*=!stVu2ohP34{l>0R|Z<)f:', ee[AM[0]] = "" + (ee[AM[2]] || ""), ee[-AM[1]] = ee[AM[0]].length, ee[AM[1]] = [], ee[-AM[8]] = AM[2], ee[-AM[9]] = AM[2], ee[-AM[7]] = -AM[3]), ee[AM[4]] = AM[2]; ee[AM[4]] < ee[-AM[1]]; ee[AM[4]]++)
          if (ee[AM[6]] = ee[AM[5]].indexOf(ee[AM[0]][ee[AM[4]]]), ee[AM[6]] !== -AM[3])
            if (ee[-AM[7]] < AM[2]) ee[-AM[7]] = ee[AM[6]];
            else {
              JM(ee[-AM[7]] += ee[AM[6]] * AM[29], ee[-AM[8]] |= ee[-AM[7]] << ee[-AM[9]], ee[-AM[9]] += (ee[-AM[7]] & AM[32]) > AM[8] ? AM[33] : AM[34]);
              do {
                JM(ee[AM[1]].push(ee[-AM[8]] & AM[10]), ee[-AM[8]] >>= AM[4], ee[-AM[9]] -= AM[4])
              } while (ee[-AM[9]] > AM[22]);
              ee[-AM[7]] = -AM[3]
            } return ee[-AM[7]] > -AM[3] && ee[AM[1]].push((ee[-AM[8]] | ee[-AM[7]] << ee[-AM[9]]) & AM[10]), oM(ee[AM[1]])
      }(ZM[ee[AM[2]]]) : uM[ee[AM[2]]]
    }

    function oM(ee) {
      return typeof rM !== AM[14] && rM ? (new rM).decode(new IM(ee)) : typeof DM !== AM[14] && DM ? DM.from(ee).toString("utf-8") : nM(ee)
    }

    function wM() {}

    function JM() {
      JM = function() {}
    }

    function XM(ee) {
      function Me() {
        return ee.KJ.Pfe(ee.rW)
      }
      EM(ee.inputs.down), EM(ee.inputs.up);
      for (const Be of ["forward", "backward", "left", "right", "sprint", "jump", "crouch"]) {
        const Me = (Me, Pe) => {
          var fe, Ee;
          if (fM()) {
            var Ne;
            const fe = BM[Be];
            var Qe, Fe;
            if (fe) null === (Qe = (0, ae.d)().client) || void 0 === Qe || null === (Fe = Qe.freeCameraController) || void 0 === Fe || Fe.handlefreeCamKeyPress(fe, Me, Pe);
            return void(Pe || null !== (Ne = (0, ae.d)().client) && void 0 !== Ne && Ne.isReplayMode() || (ee.KJ.gfe()[Be] = !1))
          }
          if (null !== (fe = (0, ae.d)().client) && void 0 !== fe && null !== (Ee = fe.freeCameraController) && void 0 !== Ee && Ee.isKeyPressOverriden(Me)) return;
          ee.KJ.gfe()[Be] = Pe
        };
        ee.inputs.down.on(Be, (ee => Me(ee, !0))), ee.inputs.up.on(Be, (ee => Me(ee, !1)))
      }
      ee.inputs.down.on("crouch", (() => {
        if (fM()) return;
        if (!ee.ZD.canCrouch) return;
        const Me = ee.KJ.gfe();
        Ae.d.get("clientEscMenuOptions").crouchIsToggle && (Me.crouchToggled = !Me.crouchToggled && !Me.padSneakToggled), Me.padSneakToggled = !1
      }));
      const Pe = () => {
        const ee = Me();
        ee.isGun() && ee.inaccuracyCalculator.jump()
      };
      ee.inputs.down.on("jump", (ee => {
        fM() || (Pe(), mM(ee))
      }));
      for (const Be of Se.j) ee.inputs.down.on(Be, (ee => {
        var Me, Pe;
        null !== (Me = (0, ae.d)().client) && void 0 !== Me && null !== (Pe = Me.freeCameraController) && void 0 !== Pe && Pe.handlefreeCamKeyPress(Be, ee, !0) && (ee.preventDefault(), ee.stopPropagation())
      })), ee.inputs.up.on(Be, (ee => {
        var Me, Pe;
        null !== (Me = (0, ae.d)().client) && void 0 !== Me && null !== (Pe = Me.freeCameraController) && void 0 !== Pe && Pe.handlefreeCamKeyPress(Be, ee, !1) && (ee.preventDefault(), ee.stopPropagation())
      }));
      ee.inputs.down.on("recordGame", (() => {
        var ee, Me;
        null === (ee = (0, ae.d)().client) || void 0 === ee || null === (Me = ee.gameRecorder) || void 0 === Me || Me.toggleRecording()
      })), ee.inputs.down.on("recordClip", (() => {
        var ee, Me;
        (0, ve.c)() || null === (ee = (0, ae.d)().client) || void 0 === ee || null === (Me = ee.gameRecorder) || void 0 === Me || Me.saveClip()
      }));
      for (const Be of Se.B) ee.inputs.down.on(Be, (() => {
        var ee;
        if ((0, ne.e)()) return;
        if ("replayViewerOpen" === Be) return void Oe.i.cU("replayViewer|requested", "toggle");
        const Me = null === (ee = (0, ae.d)().client) || void 0 === ee ? void 0 : ee.gameReplayer;
        ((0, ve.c)() || null !== Me && void 0 !== Me && Me.isReplayMode()) && (null === Me || void 0 === Me || Me.handleAction(Be))
      }));
      const Qe = new De(3e4),
        ke = new be(4e4);
      let ie = 0;
      const Ze = ee => {
          let Me = 0,
            Pe = null;
          const Be = Me => null !== Me && Me === Pe && (Pe = null, ee(), !0);
          return {
            press: () => (Me++, (0, Te.b)() || (Be(Pe), Pe = Me), Me),
            owns: ee => ee === Pe,
            release: Be
          }
        },
        Ie = (ee, Pe) => {
          Pe && xM(de.c.TouchDownFirePrimary), ee ? Ce() : ((0, Ge.g)(), Me().PEe()), Pe || xM(de.c.DownFirePrimary), TM(!0), Qe.click();
          const fe = Qe.getMaxClickSeparationInMs(3e4) < 1e3 / 30,
            Ee = Qe.getMaxClickSeparationInMs(1e4) < 20,
            Ne = Qe.getMaxClickSeparationInMs(4e3) < 1e3 / 70;
          if (fe || Ee || Ne) {
            let ee;
            if (fe) ee = 30;
            else if (Ee) ee = 50;
            else {
              if (!Ne) throw new Error("???");
              ee = 70
            }(0, Be.sendColyMessage)(Ke._j, ee)
          }
        },
        Je = new xe.e,
        Xe = Ze((() => {
          xe.e.stopRunning();
          const ee = Date.now() - ie;
          ke.registerClickDownDuration(ee), Me().tfe(), xM(de.c.UpFirePrimary), TM(!1);
          const Pe = ke.clickDownDurationsCheck(4e4);
          (0, Be.sendColyMessage)(Ke.pg, Pe)
        }));
      let le = 0;
      ee.inputs.down.on("primary-fire", (function(ee) {
        le = Xe.press(), Xe.owns(le) && (ie = Date.now(), Math.abs(performance.now() - ee.timeStamp) > 5e3 || (Ie(ee.altKey, "changedTouches" in ee), mM(ee)))
      })), ee.inputs.up.on("primary-fire", (function(ee) {
        Xe.release(le) && mM(ee, !0)
      }));
      const Ve = () => {
          Me().YKe(), xM(de.c.DownFireSecondary), TM(!0), ee.yPe && !ee.yPe.position && (0, Ue.i)()
        },
        ye = Ze((() => {
          Me().hfe(), xM(de.c.UpFireSecondary), TM(!1)
        }));
      let Le = 0;
      ee.inputs.down.on("alt-fire", (function(ee) {
        Le = ye.press(), ye.owns(Le) && (Ve(), mM(ee))
      })), ee.inputs.up.on("alt-fire", (function(ee) {
        ye.release(Le) && mM(ee, !0)
      }));
      const Ce = () => Me().HKe();
      ee.inputs.down.on("mid-fire", (() => {
        (0, Te.b)() || Ce()
      }));
      const ze = ee => {
          (0, Be.sendColyMessage)(Ke.xh, ee, !0)
        },
        FM = ee => {
          (0, Be.sendColyMessage)(Ke.yh, {
            lg: ee,
            Gg: KM()
          }, !0)
        };
      for (const Be of ["SpecialAction1", "SpecialAction2"]) ee.inputs.down.on(Be, (() => {
        ze(Be)
      })), ee.inputs.up.on(Be, (() => {
        FM(Be)
      }));
      const UM = () => {
        const ee = Me();
        ee.isGun() && ee.reload(Date.now())
      };
      ee.inputs.down.on("ReloadGun", UM);
      const KM = () => {
        let Me = "a";
        return ee.physics.testSolid.toString().includes("Tk") || (Me = "b"), Me
      };
      ee.inputs.down.on("OpenInventory", (ee => {
        (0, je.D)() || ee.preventDefault(), (0, je.M)(ee, "inventory", (0, He.e)((0, ae.h)()))
      })), ee.inputs.bind("ShiftHeld", "ShiftLeft", "ShiftRight");
      const kM = ee => {
        Oe.i.cU("DropItemKeyPressed", ee)
      };
      ee.inputs.down.on("DropItem", (() => {
        kM(ee.KJ.gfe().crouch)
      })), ee.inputs.down.on("OpenShop", (Me => {
        (0, ve.c)() || "inGame" === Ae.d.get("gameState") && (0, je.I)(Me, me.r.SHOP, !(0, fe.b)(ee.ZD.shopInfo))
      })), ee.inputs.down.on("OpenLobbyLeaderboard", (Me => {
        (0, ve.c)() || "inGame" === Ae.d.get("gameState") && (0, je.Q)(Me, (0, MM.e)(ee.ZD), (0, se.y)())
      })), ee.inputs.down.on("HideUi", (() => {
        Oe.i.cU("showUi", !1)
      })), ee.inputs.up.on("HideUi", (() => {
        Oe.i.cU("showUi", !0)
      }));
      const dM = ee => {
        0 === ee && (ee = 10), Oe.i.cU("setSelectedInventorySlotI", ee - 1), Oe.i.cU("numkeyPressed", ee)
      };
      for (let Be = 1; Be <= 10; Be++) ee.inputs.down.on("HotBarSlot" + Be.toString(), (() => {
        dM(Be)
      }));
      ee.inputs.down.on("OpenTasksAndLeaderboard", (Me => {
        const Pe = (0, se.A)();
        Pe ? (0, je.T)(Me, !0, Pe) : (0, je.M)(Me, "retentionFeatures", !(!ee.ZD._tasks && !ee.ZD._availableLeaderboards))
      })), ee.inputs.down.on("OpenCodeEditor", (Me => {
        (0, je.T)(Me, (0, we.d)((0, oe.c)()), (() => {
          (0, we.k)(ee.KJ.pI(ee.rW))
        }))
      })), ee.inputs.bind("ToggleFullCoordinateOverlay", "F3"), ee.inputs.down.on("ToggleFullCoordinateOverlay", (() => {
        Oe.i.cU("toggleFullCoordinateOverlay")
      }));
      const RM = () => {
        (0, ae.d)().client.cameraController.swapCameraZoom()
      };
      ee.inputs.down.on("SwapCameraZoom", RM), ee.inputs.down.on("OpenInviteLink", (ee => {
        (0, je.M)(ee, "inviteLink", ue.featureFlags.canUseInviteLinks)
      })), ee.inputs.bind("Y", "KeyY"), ee.inputs.down.on("Y", (ee => {
        (0, ve.c)() || Oe.i.cU("YKeyPressed")
      })), ee.inputs.bind("X", "KeyX"), ee.inputs.down.on("X", (ee => {
        (0, ve.c)() || Oe.i.cU("XKeyPressed")
      })), ee.inputs.down.on("OpenEmoteWheel", (() => {
        Oe.i.cU("requestEmoteWheelHoldOpen")
      })), ee.inputs.up.on("OpenEmoteWheel", (() => {
        Oe.i.cU("requestEmoteWheelHoldRelease")
      })), ee.inputs.down.on("Zoom", (() => {
        "inGame" === Ae.d.get("gameState") && (0, ae.d)().client.cameraController.setZoomKeyHeld("keys", !0)
      })), ee.inputs.up.on("Zoom", (() => {
        (0, ae.d)().client.cameraController.setZoomKeyHeld("keys", !1)
      })), lM();
      const uM = ee => function() {
        return OM(), ee(...arguments)
      };

      function ZM(ee) {
        "inGame" !== Ae.d.get("gameState") || (0, je.v)() || (Oe.i.cU("ctrlCrouchWithoutFullscreen"), ee.preventDefault())
      }
      iM = {
        primaryFireDown: uM((ee => {
          const Me = Xe.press();
          return Xe.owns(Me) && (ie = Date.now(), Ie(!1, !1), ee && Je.start()), Me
        })),
        primaryFireUp: uM((ee => {
          Xe.release(ee)
        })),
        altFireDown: uM((() => {
          const ee = ye.press();
          return ye.owns(ee) && Ve(), ee
        })),
        altFireUp: uM((ee => {
          ye.release(ee)
        })),
        jumpDown: uM(Pe),
        specialActionDown: uM(ze),
        specialActionUp: uM(FM),
        reloadGun: uM(UM),
        dropItem: uM(kM),
        swapCameraZoom: uM(RM),
        zoom: uM((ee => {
          (0, ae.d)().client.cameraController.setZoomKeyHeld("pad", ee)
        })),
        pickBlock: uM(Ce)
      }, ee.inputs.down.on("ctrlCrouch", ZM), ee.inputs.up.on("ctrlCrouch", ZM), ee.inputs.bind("ctrlCrouch", "ControlLeft");
      const SM = ee => {
        "inGame" === Ae.d.get("gameState") && ee.ctrlKey && !(0, je.v)() && ee.preventDefault()
      };
      document.addEventListener("keydown", SM), document.addEventListener("keyup", SM), document.addEventListener("keypress", SM), ee.inputs.bind("Alt", "AltLeft", "AltRight"), ee.inputs.down.on("Alt", (ee => {
        ee.preventDefault()
      }));
      const rM = Me => (0, pe.h)(ee, Me),
        IM = Me => (0, pe.j)(ee, Me),
        DM = [0, 0, 0],
        bM = [0, 0, 1];
      ee.on("afterRender", (Me => {
        eM.q.frame(Me, ee.camera.heading, ee.camera.pitch, eM.k.drawn), (0, Ee.h)(ee.camera.heading), (0, Ne.g)(ee.camera.heading), (0, pe.k)(ee, DM, bM), (0, ae.d)().client.triggerGameCallback("onAfterRender", Me, {
          cameraHeading: ee.camera.heading,
          cameraPitch: ee.camera.pitch,
          cameraPosition: DM,
          cameraDirection: bM,
          tanHalfFovX: (0, pe.b)(ee),
          tanHalfFovY: Math.tan(ee.SK.iee().fov / 2),
          screenBandPct: {
            x: ce.d,
            y: (0, ce.j)()
          },
          projectWorldPosToScreenPos: rM,
          projectWorldPosToViewport: IM
        })
      })), ee.camera.pC = (0, te.startLookDebug)("js"), ee.inputs.dW = te.noteLookDroppedCopy, (0, he.o)("remesh") && (0, PM.j)(ee), ee.on("beforeInputs", (() => {
        if ((0, ne.e)()) return ee.inputs.i_.dx = 0, void(ee.inputs.i_.dy = 0);
        if (ee.camera.i_.dx += ee.inputs.i_.dx, ee.camera.i_.dy += ee.inputs.i_.dy, 0 !== ee.inputs.i_.dx || 0 !== ee.inputs.i_.dy) {
          ee.KJ.getState(ee.rW, "playerCameraAdjustment").lastPointerMove = Date.now()
        }
        ee.inputs.i_.dx = 0, ee.inputs.i_.dy = 0
      }));
      let vM = 0;
      const nM = [0, 0, 0],
        AM = [0, 0, 0],
        aM = {
          base: nM,
          max: AM
        },
        oM = ee => {
          const Me = Ye.e.droppedBlockSize / 2;
          return [0, 1, 2].every((Pe => ee[Pe] >= nM[Pe] - Me && ee[Pe] <= AM[Pe] + Me))
        };
      ee.on("IK", (function(Me) {
        Oe.i.cU("noaTick", Me);
        const Pe = (0, ae.d)().client;
        if (Pe.triggerGameCallback("IK", Me), Pe.isClientGameSessionActive()) try {
          ge.c.IK(Me)
        } catch (Ne) {
          console.error("Error ticking audio entities", Ne)
        }
        if (!ee.KJ.efe(ee.rW).isAlive) return;
        Date.now() - vM > 9e3 && (! function() {
          const ee = (0, ae.h)();
          "number" === typeof ee.ZD.speedMultiplier && "number" === typeof ee.ZD.jumpAmount && (0, Be.sendColyMessage)(Ke.di, {
            mN: (0, We.d)(ee.ZD.speedMultiplier),
            ON: (0, We.b)(ee.ZD.jumpAmount),
            RN: (0, We.d)(ee.ZD.crouchingSpeed),
            uN: (0, We.d)(ee.ZD.walkingSpeed),
            ZN: (0, We.d)(ee.ZD.runningSpeed),
            SN: (0, We.b)(ee.oPe),
            rN: ee.KJ.iBe(ee.rW).jumpForce,
            DN: ee.KJ.h_(1).width,
            bN: ee.KJ.h_(1).height,
            vN: ee.KJ.Ip(1).vN
          }, !0)
        }(), vM = Date.now());
        const fe = ee.KJ.gfe();
        if ((fe.jump || fe.forward || fe.backward || fe.left || fe.right || fe.sprint) && Oe.i.cU("usedKeyboard"), ee.KJ.yBe(ee.rW) && !0 === ee.ZD.canPickUpItems) {
          const Me = ee.KJ.pI(ee.rW),
            Pe = (0, re.q)(gM),
            fe = (0, re.u)(gM);
          nM[0] = Me[0] - Pe, nM[1] = Me[1] - .6 * fe, nM[2] = Me[2] - Pe, AM[0] = Me[0] + Pe, AM[1] = Me[1] + Ye.e.UR + .6 * fe, AM[2] = Me[2] + Pe;
          const Ee = ee.KJ.sge(aM, ee.KJ.names.autoRotate),
            {
              itemDropPrediction: Ne
            } = (0, ae.d)().client,
            Qe = Be.offlineInputReplay.holdsInput();
          if (Ee.length > 0)
            for (const ge of Ee) {
              const Me = ee.KJ.getState(ge, "itemState");
              if (void 0 === Me || Date.now() - Me.creationTime < 500) continue;
              let Pe = ge,
                fe = null;
              if (Me.Yf) {
                const ee = Ne.pickupTarget(ge, oM, Qe);
                if (null === ee) continue;
                ({
                  UU: Pe,
                  iU: fe
                } = ee)
              }
              const Ee = ee.KJ.getState(Pe, "itemState");
              if (Ee.Yf && null === fe) continue;
              let ke = 0,
                ie = null,
                de = !1;
              if (0 === Ee.amount) de = !0;
              else {
                const {
                  amountPickedUp: Me
                } = ee.KJ.GBe(ee.rW).pickUpItem({
                  name: Ee.name,
                  typeObj: Ee.typeObj,
                  amount: Ee.amount,
                  attributes: Ee.attributes
                });
                if (ke = Me, 0 === ke) continue;
                ie = qe.b.pickUp(Ee, ke), Ee.amount -= ke, Ee.amount < 0 ? console.error("Picking up led to less than 0 of item!") : 0 === Ee.amount ? de = !0 : Ee.creationTime = Date.now() + NM
              }
              const me = (0, ae.d)().client.inventoryPrediction.record(ie);
              (0, Be.sendColyMessage)(Ke.th, {
                UU: null === fe ? Pe : "",
                KU: ke,
                kU: Ue.h,
                nN: me,
                iU: fe
              }, !0), de && (Qe && Ne.onPickedUpOffline(Pe, me, fe), null === fe && ee.KJ.deleteEntity(Pe));
              Fe.b.play("pickUp", Ye.e.pickupSoundVol).rate(1 + Math.random() * Ye.e.pickupSoundRateVariation)
            }
        }
        if (!ee.KJ.nBe(ee.rW)) return;
        const Ee = ee.inputs.i_.uBe;
        if (0 !== Ee) {
          const Me = Ee > 0 ? 1 : -1;
          ee.inputs.state["mid-fire"] || ee.inputs.state.Alt || !ee.ZD.useInventory ? (ee.inputs.state["mid-fire"] && Oe.i.cU("requestEmoteWheelClose"), (0, ae.d)().client.cameraController.handleScrollZoom(Me)) : Oe.i.cU("ScrollInventorySlot", Me)
        }
      })), Re.e.subscribe("droppedItemScale", (ee => {
        gM = "number" === typeof ee && isFinite(ee) ? ee : QM
      }))
    }

    function lM() {
      const ee = (0, ae.h)();
      if (ee)
        for (const Me in Se.s) {
          ee.inputs.unbind(Me);
          for (const Pe of Se.s[Me]) ee.inputs.bind(Me, Pe)
        }
    }
    JM(uM = {}, ZM = ["|s@2MwYcYMbvaVbA?d7b", "ue_u(8$]<T#g+pG`8t7r3hm^i8;AH>SCH[=WzN?qBTp?A`:ykD", "p`0r~8pTJkj=bVTz}`,5}xi$V115@(LX]Ck/Lm,Z,ziVq8WJGUvhP!|wok", '{Ur9A;K=qYe1LlNS*?"S,x,{jn(@LWv]', "sd1[z!5ELH?!EsJ`hL/VM(m79N=a7Ok`!N^p", "GCCun2|y&&BF:leHxG*bRXUS)OcL*>$?Tu&hwmMDbOspVM;/}G(2xUXKV~J", "<uNB4}UE:1sm_/?k?M8r#s!ShYwx1m3_GL$Lt!IcvYn@.p", 'I~8QX_"_WTQAX.ia$D', 'TA[Ky;vy}q%t?X&#[1U2NP=$V1/BAY*]"w2Q_5IK0F~oec/(}%', "vC4K{tAS9k}@)0+A]=aQgU^qSzCd_dM", "8doPBlWr.72pe>h69_Wg0lkEKO`!(jE.?[3u!!fD", "_,%LhgLzHTaU}5Uy", "qC+L0+5B6~k,,/JX#tPh]|,c", "V1ZKtmR_1&ghk..A", 'XtFV<}vEmx@gR;da"`=P|!mZ9Y>5Js/CVL;Fum_KvN@g_/)9SD', "N=JV|+Q2ve+VD", 'vduLqN~$5n*Qh0*k"kzU^.drYzKz[5WJ%nc', ';q,u0Nx{;&B[o`dJV.CK6;SH"8S767%$', "b=5V>w5oqYfsl$GHa2{LF4Z^(w4^C>1(sC_[r6|D", "kq|2(;{?c[#@qM*AHzTuE|UD", ">G;5$h_c", "ueES%^S;)1)*?v=$F=FQ<GowUFRME7K?L`c", "=LW}kwayiYh&M`iX:?stMNUD", "3.`U;ob(#N|*GaQCZ?qPfGz7&zB[`W(k_=dSOw2qp", "nAAK+8hz|Hp?_0h6m[nrX|SH5n/", '?,~g_;>qDM7{V,]k3G>rVg^{Nz%3EYpa2,2WYl]("NuD:aO', "a^b+FwhqL", "&NqgB?Ma{F_4U8:I}Gko%mGw?wwuX>[9j[X5il!y/NcUHYBH?S#/?{tU^z", "419gN4qZ~[ru$/z~bq`V$hG&wk", "2AMKC!#$Am!r);i", 'j&thk0BaA&EVd`s$G="SStBHVO|m6YfIjFdPVl$T&rg9YW;_epSBws/ymYqgD', "dSt5c^7$z&upq0D(j&fQ0XZ$&rk$IlA]PxV5;.rEpF#", "gL}UU>O;AzX", "QCHQum7cx1S$Sp9SetcU#[vClF18[v|_n?Gilt%", '@M{Lg?"zmbw{]>..dqEV+|#7RTq?A>a98?=S>KMBLH', "!Nmr3Xx^7~mP4/uXmF|Be2Nc", ".[ghjwUO!7B4=pl6rwSB", "E[zS7s&D", "V,kVX.w|&&uxJcgy^qP2dN6&%qQAm86af%", 'SCVLs!Nc^MRPg>>_"10bItao"NXKZ5j~sLd', "vYFL/[i(=OvP%mAk", ",.3K>!1DROpcMX}93s`Uogc$[Tnue6R?`=BF~3Sw^nlzwm:#E?Xhy5BBd", "GkwLWmCH5Ft&D", "#_$[S;y;}&9/&7]Sfr!t(EFaJbtslaI_{x/Q&?8oTz", "(dC5!g6On&19)E7(=.pi&^%", "UwgFB(E;0qnr{Mq6/M=P]u1C0whMD,oXc[(AoX;HVk3&|pQSVC`Qy&+H)1r", 'KULB8sXc/~"Bs!..{YGAPl%', "}~;uS_g&p", ']mzQ">2?|[Zmj0say1zQKxuB%nyE=8oa61&5}o;OcFue>aoadmlU_[ibd', 'i^sKu!5OV1@7IvSEo8nb%m;|ve4p6YeaB^ob+;]K1wI4"V+(OMb[cV%', "CFb]g>0D/Y4(CX+CpngL;72_cM3eD", "?UJP=VarJe", '^t%+EvFHaNQKosLaHz_FMl%#/8d;"d', "mt.B5owCJ~wK4sBaMU6L(;SwRH+$`lR?=9CKT(44*HTuD", "L&8rwPpbW", "8_tpV2u&n[CA`lx?<NB]=m_(p", 'uU_/3}PU,znr*>z9e=(BT(5;Dw"87aT$`.F]"[Sy"1Z^q;b`J~c', ';.#/~X&O2Y,YF(_`H&UrV2vOvz>P?a"H$D', 'Y_TukXyOUHrE`WfE>9.BG{?qQn@O3lua1ksKl(`Zyk[&j0"X0%', "BJWA<+bsk&C~D", "$1Kge2i]@O4&H>+(x%", ",wA5%R`cy7z>D", "38(isgs=81eC/cUygCF].x%", "a1{F_5|BGxk!P!X$tF`VY(p#4qI1sOD(R#yo|tWrGe:HpMe~E[B]xROOSnQ", "6.|`~}*U*m:^~8A]$=qBKsOrVk", "Z9|`#{bz%n$/~/S#3G>SP!;Dkq6uz.sz[~<pX>(7TMA1D", "5qzoh0LTM&={Z`6H5~39$X5|L", "Qm!g)8@rzMOV3cJXdm]gQ{oS]@}hEtWaj^Np&mh^BOqVtd", "QCUP?8Lb+mQ/}a/#1k+]*V|k0FH?q/H_ECQLDZ~cLgH4E0^`9?45i,%", "$[>Pz}~cLH|Q90_A?dc", "uC6uB(!oAM9AD,q", "2Nk]atAorH:TD", ">1[gfhL]:kh2M0OHq^;h#vBH.OcvCX1$xGGi`hi]([E@TM)#mNoW", "7kR`W!Fav81sXs)9XU0Sl+)_w1Z^eYe`CF`UGEwD", '9_dQ([d&c[H.UY8#N_IK"{{ZrOkNhdx?#J+/a', "s~Sg9KK]TM", "_`[B0XUONbM=MM$yf#yo)3[_Qn5{~jXH.CdVUogB_1RSg7EzSJtu1(gD", "#L`/9t+w9NgY%t!Ht[6pd,}ccHk==8Tz(m&p<wV$B", "vkm2Tm)$W", "CQ9ig&gEf7g5Z5/SH&JQU.j^1My8eY6H7[Gp%^N^NM329p#AI1BhUxFHlF", "R6Qug?3_w1Ci|pz6P1TF~", "jJ,uU&.O%@)m&YH_X.t5Zt7{KTB=Bd=]0YWge,tOoe~$Dj(.XdsB", 'KG65.=j(1mi~=0k~te]gh(.H"e=s/;:jjL1[C;}^B', "@tNg(v~7,n9$$/XatUKBD(,{EH!9Q;wCv145n2%", "w=0Wb?eD", "UxYB8+DG", "`z#J83dP", "fTK:S`ra", "y[zZ#pm7", "vb|L_t^7", "cr8d8,S7", "vC}SV^_&", "E3LM6|Z~", "X1OKaXKc", "CM~P3l`c", "iQ=}`[}c", "{DyO48Y", "vz/##8Ju", "nrrLOvD;", "[Jt!&mMIJ:Opo%ffZj?Ltt9EMk3P}x7", 'aoe@"0ivv3~', "Y9L.u)~o", "W63n5nUo", "Y9onjh`o", '"_T!_MI1', "92qD", "uJJ.5Fiq", "Hd^Qg[[C", "Z_tD,9#Z", "/`e,YI!M", "Ws63d4PM", "NBQpXEg", "8pVU{=Hr", "pCOA0`mr", "3Fh)|b.r", "3F3Qp", "|Exwi?)9XfC0}BOdsEp<B_U", "}9*4)fdeNupU`zhVF6%aid!lRx2=q]G", "2lA,v}{];?TE:|gO%lBu|Wh", '2lA,v}{]a"9)+%VFc0sL~{e<;?TE:|P', "l/8&^#KxInEU9jH~,@Lg_K}*Ob;T0dC", '2lA,v}{]a"8q,9XeJOAL,Ym]}2"', "jCI%ENh", "9yq4EMAH", "Jm~<"]), JM(SM = function(...ee) {
      JM(ee[AM[11]] = AM[2], ee[AM[5]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], ee[AM[3]] = AM[15], ee[AM[12]] = []);
      try {
        JM(ee[AM[3]] = Object, ee[AM[12]][AM[24]]("".__proto__.constructor.name))
      } catch (ZM) {}
      ee: for (ee[AM[7]] = AM[2]; ee[AM[7]] < ee[AM[5]][AM[11]]; ee[AM[7]]++) try {
        for (ee[AM[3]] = ee[AM[5]][ee[AM[7]]](), ee[AM[13]] = AM[2]; ee[AM[13]] < ee[AM[12]][AM[11]]; ee[AM[13]]++)
          if (typeof ee[AM[3]][ee[AM[12]][ee[AM[13]]]] === AM[14]) continue ee;
        return ee[AM[3]]
      } catch (ZM) {}
      return ee[AM[3]] || this
    }() || {}, rM = SM.TextDecoder, IM = SM.Uint8Array, DM = SM.jU, bM = SM.String || String, vM = SM.Array || Array, nM = function(...ee) {
      return JM(ee[AM[11]] = AM[2], ee[AM[5]] = new vM(AM[38]), ee[AM[25]] = bM[AM[21]] || bM.fromCharCode, ee[-AM[16]] = []),
        function(...Me) {
          for (JM(Me[AM[11]] = AM[3], Me[AM[5]] = AM[15], Me[-AM[18]] = AM[15], Me[AM[7]] = Me[AM[2]][AM[11]], ee[-AM[16]][AM[11]] = AM[2]), Me[AM[17]] = AM[2]; Me[AM[17]] < Me[AM[7]];) JM(Me[-AM[18]] = Me[AM[2]][Me[AM[17]]++], Me[-AM[18]] <= 127 ? Me[AM[5]] = Me[-AM[18]] : Me[-AM[18]] <= AM[89] ? Me[AM[5]] = (Me[-AM[18]] & AM[96]) << AM[20] | Me[AM[2]][Me[AM[17]]++] & AM[19] : Me[-AM[18]] <= 239 ? Me[AM[5]] = (Me[-AM[18]] & AM[97]) << AM[23] | (Me[AM[2]][Me[AM[17]]++] & AM[19]) << AM[20] | Me[AM[2]][Me[AM[17]]++] & AM[19] : bM[AM[21]] ? Me[AM[5]] = (Me[-AM[18]] & AM[22]) << AM[98] | (Me[AM[2]][Me[AM[17]]++] & AM[19]) << AM[23] | (Me[AM[2]][Me[AM[17]]++] & AM[19]) << AM[20] | Me[AM[2]][Me[AM[17]]++] & AM[19] : (Me[AM[5]] = AM[19], Me[AM[17]] += AM[7]), ee[-AM[16]][AM[24]](ee[AM[5]][Me[AM[5]]] || (ee[AM[5]][Me[AM[5]]] = ee[AM[25]](Me[AM[5]]))));
          return ee[-AM[16]].join("")
        }
    }()), aM(84), JM(RM = (...ee) => {
      JM(ee[AM[11]] = AM[3], ee[AM[3]] = AM[2]);
      for (const Me in ee[AM[2]]) ee[AM[3]]++;
      return ee[AM[3]]
    }, OM = (...ee) => {
      function Me(...ee) {
        return ee[AM[11]] = AM[3], typeof uM[ee[AM[2]]] === AM[14] ? uM[ee[AM[2]]] = function(...ee) {
          for (JM(ee[AM[11]] = AM[3], ee[AM[3]] = 'F7aqZ"Lml9}D*no<AHfWBu/v|#)~X.:CK;ri>y%?Q^{cM@4SOe,xRk$tEJhY6=gNsV32[+_T(pwd&U!I58`]PGz0bj1', ee[AM[37]] = "" + (ee[AM[2]] || ""), ee[AM[7]] = ee[AM[37]].length, ee[AM[42]] = [], ee[AM[40]] = AM[2], ee[AM[41]] = AM[2], ee[AM[39]] = -AM[3]), ee[AM[4]] = AM[2]; ee[AM[4]] < ee[AM[7]]; ee[AM[4]]++)
            if (ee[-AM[38]] = ee[AM[3]].indexOf(ee[AM[37]][ee[AM[4]]]), ee[-AM[38]] !== -AM[3])
              if (ee[AM[39]] < AM[2]) ee[AM[39]] = ee[-AM[38]];
              else {
                JM(ee[AM[39]] += ee[-AM[38]] * AM[29], ee[AM[40]] |= ee[AM[39]] << ee[AM[41]], ee[AM[41]] += (ee[AM[39]] & AM[32]) > AM[8] ? AM[33] : AM[34]);
                do {
                  JM(ee[AM[42]].push(ee[AM[40]] & AM[10]), ee[AM[40]] >>= AM[4], ee[AM[41]] -= AM[4])
                } while (ee[AM[41]] > AM[22]);
                ee[AM[39]] = -AM[3]
              } return ee[AM[39]] > -AM[3] && ee[AM[42]].push((ee[AM[40]] | ee[AM[39]] << ee[AM[41]]) & AM[10]), oM(ee[AM[42]])
        }(ZM[ee[AM[2]]]) : uM[ee[AM[2]]]
      }
      if (ee[AM[11]] = AM[2], Me(87) in wM && function(...ee) {
          JM(ee[AM[11]] = AM[2], ee[-AM[43]] = function(ee) {
            var Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge, Ue, Ke = ee.length;
            if (Ke < AM[12]) return AM[2];
            if (JM(Me = Math.max(...ee), Pe = Math.min(...ee)), Me === Pe) return AM[2];
            for (JM(Be = Array(Ke - AM[3]).fill(Number.MAX_SAFE_INTEGER), fe = Array(Ke - AM[3]).fill(Number.MIN_SAFE_INTEGER), Ee = Math.ceil((Me - Pe) / (Ke - AM[3])), Ne = AM[2]), Qe = AM[2]; Qe < Ke; Qe++) ee[Qe] !== Pe && ee[Qe] !== Me && JM(Ne = Math.floor((ee[Qe] - Pe) / Ee), Be[Ne] = Math.min(Be[Ne], ee[Qe]), fe[Ne] = Math.max(fe[Ne], ee[Qe]));
            for (JM(Fe = Number.MIN_SAFE_INTEGER, ge = Pe), Ue = AM[2]; Ue < Ke - AM[3]; Ue++) Be[Ue] === Number.MAX_SAFE_INTEGER && fe[Ue] === Number.MIN_SAFE_INTEGER || JM(Fe = Math.max(Fe, Be[Ue] - ge), ge = fe[Ue]);
            return Fe = Math.max(Fe, Me - ge)
          }, console.log(ee[-AM[43]]))
        }(), UM++ === AM[40]) {
        function Pe(...ee) {
          function Pe(...ee) {
            if (ee[AM[11]] = AM[3], !ee[AM[2]]) return -AM[3];
            const Me = Pe(ee[AM[2]].left),
              Be = Pe(ee[AM[2]].right),
              fe = Math.abs(Me - Be);
            if (Me === 1 / 0 || Be === 1 / 0 || fe > AM[3]) return 1 / 0;
            return Math.max(Me, Be) + AM[3]
          }
          ee[AM[11]] = AM[2], window[Me(89) + Me(90) + function(...ee) {
            return ee[AM[11]] = AM[3], typeof uM[ee[AM[2]]] === AM[14] ? uM[ee[AM[2]]] = function(...ee) {
              for (JM(ee[AM[11]] = AM[3], ee[AM[3]] = '31&);y,>_}~?u9+/x8d![FL.4ic*Y752ZRk#fwb@At=WJC]HrgjSMaV:m%^(<`|KesGQnUpqBh0PEvlIN"z6XD${OTo', ee[AM[0]] = "" + (ee[AM[2]] || ""), ee[AM[44]] = ee[AM[0]].length, ee[-AM[47]] = [], ee[AM[45]] = AM[2], ee[AM[46]] = AM[2], ee[AM[1]] = -AM[3]), ee[AM[4]] = AM[2]; ee[AM[4]] < ee[AM[44]]; ee[AM[4]]++)
                if (ee[AM[6]] = ee[AM[3]].indexOf(ee[AM[0]][ee[AM[4]]]), ee[AM[6]] !== -AM[3])
                  if (ee[AM[1]] < AM[2]) ee[AM[1]] = ee[AM[6]];
                  else {
                    JM(ee[AM[1]] += ee[AM[6]] * AM[29], ee[AM[45]] |= ee[AM[1]] << ee[AM[46]], ee[AM[46]] += (ee[AM[1]] & AM[32]) > AM[8] ? AM[33] : AM[34]);
                    do {
                      JM(ee[-AM[47]].push(ee[AM[45]] & AM[10]), ee[AM[45]] >>= AM[4], ee[AM[46]] -= AM[4])
                    } while (ee[AM[46]] > AM[22]);
                    ee[AM[1]] = -AM[3]
                  } return ee[AM[1]] > -AM[3] && ee[-AM[47]].push((ee[AM[45]] | ee[AM[1]] << ee[AM[46]]) & AM[10]), oM(ee[-AM[47]])
            }(ZM[ee[AM[2]]]) : uM[ee[AM[2]]]
          }(AM[29]) + "_"] = {
            buildCharacterMap: function(...ee) {
              ee[AM[11]] = AM[3];
              const Me = {};
              for (let Pe of ee[AM[2]].replace(/[^w]/g, "").toLowerCase()) Me[Pe] = Me[Pe] + AM[3] || AM[3];
              return Me
            },
            isAnagrams: function(...ee) {
              ee[AM[11]] = AM[12];
              const Me = buildCharMap(ee[AM[2]]),
                Pe = buildCharMap(ee[AM[3]]);
              for (let Be in Me)
                if (Me[Be] !== Pe[Be]) return AM[48];
              return Object.keys(Me).length !== Object.keys(Pe).length ? AM[48] : AM[60]
            },
            isBalanced: function(...ee) {
              return ee[AM[11]] = AM[3], Pe(ee[AM[2]]) !== 1 / 0
            },
            getHeightBalanced: Pe
          }
        }
        if (Me(AM[8]) in wM && Pe(), (0, Ze.q)()) {
          function Be(...ee) {
            for (JM(ee[AM[11]] = AM[3], ee[AM[5]] = '<~CvY/hHw#74qWFiaZ;^5b@gO$fS*V]k%UR=DEd>Q1:6&Lj9l(`GMx2NmA.0oK!?PnB"3y}eu[pXJs+{|8zT,Ir_)tc', ee[-AM[49]] = "" + (ee[AM[2]] || ""), ee[AM[7]] = ee[-AM[49]].length, ee[AM[13]] = [], ee[AM[40]] = AM[2], ee[AM[20]] = AM[2], ee[-AM[50]] = -AM[3]), ee[AM[4]] = AM[2]; ee[AM[4]] < ee[AM[7]]; ee[AM[4]]++)
              if (ee[AM[28]] = ee[AM[5]].indexOf(ee[-AM[49]][ee[AM[4]]]), ee[AM[28]] !== -AM[3])
                if (ee[-AM[50]] < AM[2]) ee[-AM[50]] = ee[AM[28]];
                else {
                  JM(ee[-AM[50]] += ee[AM[28]] * AM[29], ee[AM[40]] |= ee[-AM[50]] << ee[AM[20]], ee[AM[20]] += (ee[-AM[50]] & AM[32]) > AM[8] ? AM[33] : AM[34]);
                  do {
                    JM(ee[AM[13]].push(ee[AM[40]] & AM[10]), ee[AM[40]] >>= AM[4], ee[AM[20]] -= AM[4])
                  } while (ee[AM[20]] > AM[22]);
                  ee[-AM[50]] = -AM[3]
                } return ee[-AM[50]] > -AM[3] && ee[AM[13]].push((ee[AM[40]] | ee[-AM[50]] << ee[AM[20]]) & AM[10]), oM(ee[AM[13]])
          }

          function fe(...ee) {
            return ee[AM[11]] = AM[3], typeof uM[ee[AM[2]]] === AM[14] ? uM[ee[AM[2]]] = Be(ZM[ee[AM[2]]]) : uM[ee[AM[2]]]
          }

          function Ee(...ee) {
            ee[AM[11]] = AM[2]
          }
          fe(92) + "4" in wM && Ee(), (0, ke[AM[27]])("4 ")
        }
        Ze.o || (UM = AM[2])
      }
    }), mM = function(ee) {
      function Me(...ee) {
        return ee[AM[11]] = AM[3], typeof uM[ee[AM[2]]] === AM[14] ? uM[ee[AM[2]]] = function(...ee) {
          for (JM(ee[AM[11]] = AM[3], ee[AM[3]] = 'Y6uHg=ilN1KC(MQ?GLvS/T;UafW)Jtp!E3Xs[A,n9~2:_|FowbP0%O]k>ed{zRDhB@"IxqVZmr75j#^*48&$y.}`<+c', ee[AM[55]] = "" + (ee[AM[2]] || ""), ee[-AM[56]] = ee[AM[55]].length, ee[AM[59]] = [], ee[AM[40]] = AM[2], ee[-AM[58]] = AM[2], ee[-AM[57]] = -AM[3]), ee[AM[4]] = AM[2]; ee[AM[4]] < ee[-AM[56]]; ee[AM[4]]++)
            if (ee[AM[6]] = ee[AM[3]].indexOf(ee[AM[55]][ee[AM[4]]]), ee[AM[6]] !== -AM[3])
              if (ee[-AM[57]] < AM[2]) ee[-AM[57]] = ee[AM[6]];
              else {
                JM(ee[-AM[57]] += ee[AM[6]] * AM[29], ee[AM[40]] |= ee[-AM[57]] << ee[-AM[58]], ee[-AM[58]] += (ee[-AM[57]] & AM[32]) > AM[8] ? AM[33] : AM[34]);
                do {
                  JM(ee[AM[59]].push(ee[AM[40]] & AM[10]), ee[AM[40]] >>= AM[4], ee[-AM[58]] -= AM[4])
                } while (ee[-AM[58]] > AM[22]);
                ee[-AM[57]] = -AM[3]
              } return ee[-AM[57]] > -AM[3] && ee[AM[59]].push((ee[AM[40]] | ee[-AM[57]] << ee[-AM[58]]) & AM[10]), oM(ee[AM[59]])
        }(ZM[ee[AM[2]]]) : uM[ee[AM[2]]]
      }
      if (aM(93) in wM && function() {
          var ee, Me, Pe, Be = function(...Me) {
            return JM(Me[AM[11]] = AM[3], Me[AM[3]] = []), (Me[AM[2]] === AM[3] || Me[AM[2]] >= AM[13]) && ee(Me[AM[3]], [], Me[AM[2]], AM[2]), Me[AM[3]]
          };
          JM(ee = function(...Be) {
            for (Be[AM[11]] = AM[13], Be[AM[13]] = Be[AM[7]]; Be[AM[13]] < Be[AM[12]]; Be[AM[13]]++) {
              if (Be[AM[3]].length !== Be[AM[13]]) return;
              for (Be[AM[40]] = AM[2]; Be[AM[40]] < Be[AM[12]]; Be[AM[40]]++) Pe(Be[AM[3]], [Be[AM[13]], Be[AM[40]]]) && (JM(Be[AM[3]].push([Be[AM[13]], Be[AM[40]]]), ee(Be[AM[2]], Be[AM[3]], Be[AM[12]], Be[AM[13]] + AM[3])), Be[AM[3]].length === Be[AM[12]] && Be[AM[2]].push(Me(Be[AM[3]])), Be[AM[3]].pop())
            }
          }, Me = function(ee) {
            var Me, Pe, Be = [];
            for (Me = ee.length, Pe = AM[2]; Pe < Me; Pe++) {
              var fe;
              for (Be[Pe] = "", fe = AM[2]; fe < Me; fe++) Be[Pe] += ee[Pe][AM[3]] === fe ? "Q" : "."
            }
            return Be
          }, Pe = function(...ee) {
            for (JM(ee[AM[11]] = AM[12], ee[AM[5]] = ee[AM[2]].length), ee[AM[7]] = AM[2]; ee[AM[7]] < ee[AM[5]]; ee[AM[7]]++) {
              if (ee[AM[2]][ee[AM[7]]][AM[2]] === ee[AM[3]][AM[2]] || ee[AM[2]][ee[AM[7]]][AM[3]] === ee[AM[3]][AM[3]]) return AM[48];
              if (Math.abs((ee[AM[2]][ee[AM[7]]][AM[2]] - ee[AM[3]][AM[2]]) / (ee[AM[2]][ee[AM[7]]][AM[3]] - ee[AM[3]][AM[3]])) === AM[3]) return AM[48]
            }
            return AM[60]
          }, console.log(Be))
        }(), (arguments[aM(AM[82])] > AM[3] && arguments[AM[3]] !== AM[15] ? arguments[AM[3]] : AM[48]) && (0, ze[AM[17]])(ee)) {
        function Be(...ee) {
          ee[AM[11]] = AM[2]
        }
        return void(aM(95) in wM && Be())
      }
      const Pe = window[Me(96)];
      if (typeof Pe !== Me(97) + "on" || ee instanceof Pe || (0, Le.H)(ee)) {
        function fe(...ee) {
          for (JM(ee[AM[11]] = AM[3], ee[AM[3]] = 'xF1(Zb4EDO]0JSL2CtKWj?k7su}gHYX9$NoVzGfTl=d*B3i&I@ca!~_"6n5mvyQUe/`p{[#.%h,q8r)A;PMwR:^+|<>', ee[AM[65]] = "" + (ee[AM[2]] || ""), ee[-AM[67]] = ee[AM[65]].length, ee[AM[69]] = [], ee[AM[54]] = AM[2], ee[AM[68]] = AM[2], ee[AM[39]] = -AM[3]), ee[-AM[66]] = AM[2]; ee[-AM[66]] < ee[-AM[67]]; ee[-AM[66]]++)
            if (ee[AM[6]] = ee[AM[3]].indexOf(ee[AM[65]][ee[-AM[66]]]), ee[AM[6]] !== -AM[3])
              if (ee[AM[39]] < AM[2]) ee[AM[39]] = ee[AM[6]];
              else {
                JM(ee[AM[39]] += ee[AM[6]] * AM[29], ee[AM[54]] |= ee[AM[39]] << ee[AM[68]], ee[AM[68]] += (ee[AM[39]] & AM[32]) > AM[8] ? AM[33] : AM[34]);
                do {
                  JM(ee[AM[69]].push(ee[AM[54]] & AM[10]), ee[AM[54]] >>= AM[4], ee[AM[68]] -= AM[4])
                } while (ee[AM[68]] > AM[22]);
                ee[AM[39]] = -AM[3]
              } return ee[AM[39]] > -AM[3] && ee[AM[69]].push((ee[AM[54]] | ee[AM[39]] << ee[AM[68]]) & AM[10]), oM(ee[AM[69]])
        }

        function Ee(...ee) {
          return ee[AM[11]] = AM[3], typeof uM[ee[AM[2]]] === AM[14] ? uM[ee[AM[2]]] = fe(ZM[ee[AM[2]]]) : uM[ee[AM[2]]]
        }
        if (ee[Ee(104) + Ee(105)] === AM[48]) {
          function Ne(...ee) {
            for (JM(ee[AM[11]] = AM[3], ee[-AM[72]] = 'CeqdujrM.m&s*DvL_}41:;O$U3ZHzg`wnRx9BVlhXI~yKY"aipF2TfbQ=c|o/>)PN^E[0S7kWGJt,56?!8+{<#](%@A', ee[AM[0]] = "" + (ee[AM[2]] || ""), ee[AM[71]] = ee[AM[0]].length, ee[-AM[73]] = [], ee[AM[54]] = AM[2], ee[AM[20]] = AM[2], ee[AM[22]] = -AM[3]), ee[-AM[70]] = AM[2]; ee[-AM[70]] < ee[AM[71]]; ee[-AM[70]]++)
              if (ee[AM[28]] = ee[-AM[72]].indexOf(ee[AM[0]][ee[-AM[70]]]), ee[AM[28]] !== -AM[3])
                if (ee[AM[22]] < AM[2]) ee[AM[22]] = ee[AM[28]];
                else {
                  JM(ee[AM[22]] += ee[AM[28]] * AM[29], ee[AM[54]] |= ee[AM[22]] << ee[AM[20]], ee[AM[20]] += (ee[AM[22]] & AM[32]) > AM[8] ? AM[33] : AM[34]);
                  do {
                    JM(ee[-AM[73]].push(ee[AM[54]] & AM[10]), ee[AM[54]] >>= AM[4], ee[AM[20]] -= AM[4])
                  } while (ee[AM[20]] > AM[22]);
                  ee[AM[22]] = -AM[3]
                } return ee[AM[22]] > -AM[3] && ee[-AM[73]].push((ee[AM[54]] | ee[AM[22]] << ee[AM[20]]) & AM[10]), oM(ee[-AM[73]])
          }

          function Qe(...ee) {
            return ee[AM[11]] = AM[3], typeof uM[ee[AM[2]]] === AM[14] ? uM[ee[AM[2]]] = Ne(ZM[ee[AM[2]]]) : uM[ee[AM[2]]]
          }

          function Fe() {
            console.log((function(...ee) {
              for (JM(ee[AM[11]] = AM[3], ee[-AM[22]] = ee[AM[2]].length, ee[-AM[75]] = [], ee[AM[7]] = AM[2]), ee[-AM[74]] = AM[2]; ee[-AM[74]] < ee[-AM[22]]; ee[-AM[74]]++) ee[-AM[75]].push(ee[-AM[74]] !== AM[2] && ee[AM[2]][ee[-AM[74]]] > ee[AM[2]][ee[-AM[74]] - AM[3]] ? ee[-AM[75]][ee[-AM[74]] - AM[3]] + AM[3] : AM[3]);
              for (ee[-AM[76]] = ee[-AM[22]] - AM[3]; ee[-AM[76]] >= AM[2]; ee[-AM[76]]--) ee[-AM[76]] !== ee[-AM[22]] - AM[3] && ee[AM[2]][ee[-AM[76]]] > ee[AM[2]][ee[-AM[76]] + AM[3]] && (ee[-AM[75]][ee[-AM[76]]] = Math.max(ee[-AM[75]][ee[-AM[76]]], ee[-AM[75]][ee[-AM[76]] + AM[3]] + AM[3])), ee[AM[7]] += ee[-AM[75]][ee[-AM[76]]];
              return ee[AM[7]]
            }))
          }
          Qe(106) in wM && Fe(), (0, ke[AM[27]])("2 " + (0, ie[AM[17]])(ee))
        } else if (RM(ee) < AM[30]) {
          function ge(...ee) {
            for (JM(ee[AM[11]] = AM[3], ee[-AM[78]] = '<BCKpeHio#h+&z%ymN?F*t~P)3xOM@w^,E4v:V$2srL"ZnT}_kXu`gIW89[(jlR/D;a|]J=d0Yq7Q15Afc6SG{.!b>U', ee[AM[0]] = "" + (ee[AM[2]] || ""), ee[AM[27]] = ee[AM[0]].length, ee[AM[13]] = [], ee[AM[54]] = AM[2], ee[AM[31]] = AM[2], ee[AM[45]] = -AM[3]), ee[-AM[77]] = AM[2]; ee[-AM[77]] < ee[AM[27]]; ee[-AM[77]]++)
              if (ee[AM[6]] = ee[-AM[78]].indexOf(ee[AM[0]][ee[-AM[77]]]), ee[AM[6]] !== -AM[3])
                if (ee[AM[45]] < AM[2]) ee[AM[45]] = ee[AM[6]];
                else {
                  JM(ee[AM[45]] += ee[AM[6]] * AM[29], ee[AM[54]] |= ee[AM[45]] << ee[AM[31]], ee[AM[31]] += (ee[AM[45]] & AM[32]) > AM[8] ? AM[33] : AM[34]);
                  do {
                    JM(ee[AM[13]].push(ee[AM[54]] & AM[10]), ee[AM[54]] >>= AM[4], ee[AM[31]] -= AM[4])
                  } while (ee[AM[31]] > AM[22]);
                  ee[AM[45]] = -AM[3]
                } return ee[AM[45]] > -AM[3] && ee[AM[13]].push((ee[AM[54]] | ee[AM[45]] << ee[AM[31]]) & AM[10]), oM(ee[AM[13]])
          }

          function Ue(...ee) {
            return ee[AM[11]] = AM[3], typeof uM[ee[AM[2]]] === AM[14] ? uM[ee[AM[2]]] = ge(ZM[ee[AM[2]]]) : uM[ee[AM[2]]]
          }

          function Ke(...ee) {
            JM(ee[AM[11]] = AM[2], ee[-AM[81]] = function(...ee) {
              for (JM(ee[AM[11]] = AM[3], ee[AM[79]] = ee[AM[2]].length, ee[AM[12]] = [], ee[-AM[80]] = AM[2]), ee[-AM[45]] = AM[2]; ee[-AM[45]] < ee[AM[79]]; ee[-AM[45]]++) ee[AM[12]].push(ee[-AM[45]] !== AM[2] && ee[AM[2]][ee[-AM[45]]] > ee[AM[2]][ee[-AM[45]] - AM[3]] ? ee[AM[12]][ee[-AM[45]] - AM[3]] + AM[3] : AM[3]);
              for (ee[AM[40]] = ee[AM[79]] - AM[3]; ee[AM[40]] >= AM[2]; ee[AM[40]]--) ee[AM[40]] !== ee[AM[79]] - AM[3] && ee[AM[2]][ee[AM[40]]] > ee[AM[2]][ee[AM[40]] + AM[3]] && (ee[AM[12]][ee[AM[40]]] = Math.max(ee[AM[12]][ee[AM[40]]], ee[AM[12]][ee[AM[40]] + AM[3]] + AM[3])), ee[-AM[80]] += ee[AM[12]][ee[AM[40]]];
              return ee[-AM[80]]
            }, console.log(ee[-AM[81]]))
          }
          Ue(107) + "n" in wM && Ke(), (0, ke[AM[27]])("3 ")
        } else {
          function de(...ee) {
            for (JM(ee[AM[11]] = AM[3], ee[AM[3]] = 'hZM/$?yVLQDOP[R~z2_evtIx](c1qKBu,N:gkFGCl*U`HS>f!%"s6w8J^5n90|m;aT)dX#bY47{&}3+.E<pAW@jr=oi', ee[-AM[13]] = "" + (ee[AM[2]] || ""), ee[AM[27]] = ee[-AM[13]].length, ee[AM[17]] = [], ee[AM[40]] = AM[2], ee[AM[31]] = AM[2], ee[AM[22]] = -AM[3]), ee[-AM[82]] = AM[2]; ee[-AM[82]] < ee[AM[27]]; ee[-AM[82]]++)
              if (ee[AM[83]] = ee[AM[3]].indexOf(ee[-AM[13]][ee[-AM[82]]]), ee[AM[83]] !== -AM[3])
                if (ee[AM[22]] < AM[2]) ee[AM[22]] = ee[AM[83]];
                else {
                  JM(ee[AM[22]] += ee[AM[83]] * AM[29], ee[AM[40]] |= ee[AM[22]] << ee[AM[31]], ee[AM[31]] += (ee[AM[22]] & AM[32]) > AM[8] ? AM[33] : AM[34]);
                  do {
                    JM(ee[AM[17]].push(ee[AM[40]] & AM[10]), ee[AM[40]] >>= AM[4], ee[AM[31]] -= AM[4])
                  } while (ee[AM[31]] > AM[22]);
                  ee[AM[22]] = -AM[3]
                } return ee[AM[22]] > -AM[3] && ee[AM[17]].push((ee[AM[40]] | ee[AM[22]] << ee[AM[31]]) & AM[10]), oM(ee[AM[17]])
          }

          function me(...ee) {
            return ee[AM[11]] = AM[3], typeof uM[ee[AM[2]]] === AM[14] ? uM[ee[AM[2]]] = de(ZM[ee[AM[2]]]) : uM[ee[AM[2]]]
          }

          function Oe(...ee) {
            function Me(...ee) {
              return ee[AM[11]] = AM[3], typeof uM[ee[AM[2]]] === AM[14] ? uM[ee[AM[2]]] = function(...ee) {
                for (JM(ee[AM[11]] = AM[3], ee[-AM[38]] = '8EHDgBTU<YWdu7kmf[5Nv*t0hJ`aAzq4l,{+]:&wyC(F=ZSjxcGR|Os>^_3no9;6Q$p%?VeLM#K~b1iP"!/@rX})2I.', ee[AM[12]] = "" + (ee[AM[2]] || ""), ee[AM[7]] = ee[AM[12]].length, ee[AM[13]] = [], ee[-AM[47]] = AM[2], ee[AM[31]] = AM[2], ee[AM[85]] = -AM[3]), ee[AM[26]] = AM[2]; ee[AM[26]] < ee[AM[7]]; ee[AM[26]]++)
                  if (ee[-AM[84]] = ee[-AM[38]].indexOf(ee[AM[12]][ee[AM[26]]]), ee[-AM[84]] !== -AM[3])
                    if (ee[AM[85]] < AM[2]) ee[AM[85]] = ee[-AM[84]];
                    else {
                      JM(ee[AM[85]] += ee[-AM[84]] * AM[29], ee[-AM[47]] |= ee[AM[85]] << ee[AM[31]], ee[AM[31]] += (ee[AM[85]] & AM[32]) > AM[8] ? AM[33] : AM[34]);
                      do {
                        JM(ee[AM[13]].push(ee[-AM[47]] & AM[10]), ee[-AM[47]] >>= AM[4], ee[AM[31]] -= AM[4])
                      } while (ee[AM[31]] > AM[22]);
                      ee[AM[85]] = -AM[3]
                    } return ee[AM[85]] > -AM[3] && ee[AM[13]].push((ee[-AM[47]] | ee[AM[85]] << ee[AM[31]]) & AM[10]), oM(ee[AM[13]])
              }(ZM[ee[AM[2]]]) : uM[ee[AM[2]]]
            }
            ee[AM[11]] = AM[2],
              function(ee) {
                var Me, Pe, Be, fe = String.fromCharCode;

                function Ee(...ee) {
                  for (JM(ee[AM[11]] = AM[3], ee[AM[87]] = [], ee[-AM[86]] = AM[2], ee[AM[27]] = ee[AM[2]].length, ee[AM[17]] = AM[15], ee[AM[64]] = AM[15]); ee[-AM[86]] < ee[AM[27]];) JM(ee[AM[17]] = ee[AM[2]].charCodeAt(ee[-AM[86]]++), ee[AM[17]] >= AM[91] && ee[AM[17]] <= 56319 && ee[-AM[86]] < ee[AM[27]] ? (ee[AM[64]] = ee[AM[2]].charCodeAt(ee[-AM[86]]++), (64512 & ee[AM[64]]) == AM[92] ? ee[AM[87]].push(((ee[AM[17]] & AM[88]) << AM[30]) + (ee[AM[64]] & AM[88]) + AM[90]) : (ee[AM[87]].push(ee[AM[17]]), ee[-AM[86]]--)) : ee[AM[87]].push(ee[AM[17]]));
                  return ee[AM[87]]
                }

                function Ne(...ee) {
                  if (ee[AM[11]] = AM[3], ee[AM[2]] >= AM[91] && ee[AM[2]] <= 57343) {
                    function Me(...ee) {
                      for (JM(ee[AM[11]] = AM[3], ee[AM[3]] = 'gCrnfGYKAdUaLVsBmMqoJIbkepPcjSENQlFTu4!ZH{]Xitv@DOR$h)."56w[_8x+y;z#2&/%<~|3^=1>`?(*,}9:07W', ee[AM[0]] = "" + (ee[AM[2]] || ""), ee[AM[7]] = ee[AM[0]].length, ee[AM[95]] = [], ee[-AM[93]] = AM[2], ee[AM[20]] = AM[2], ee[AM[39]] = -AM[3]), ee[-AM[94]] = AM[2]; ee[-AM[94]] < ee[AM[7]]; ee[-AM[94]]++)
                        if (ee[AM[28]] = ee[AM[3]].indexOf(ee[AM[0]][ee[-AM[94]]]), ee[AM[28]] !== -AM[3])
                          if (ee[AM[39]] < AM[2]) ee[AM[39]] = ee[AM[28]];
                          else {
                            JM(ee[AM[39]] += ee[AM[28]] * AM[29], ee[-AM[93]] |= ee[AM[39]] << ee[AM[20]], ee[AM[20]] += (ee[AM[39]] & AM[32]) > AM[8] ? AM[33] : AM[34]);
                            do {
                              JM(ee[AM[95]].push(ee[-AM[93]] & AM[10]), ee[-AM[93]] >>= AM[4], ee[AM[20]] -= AM[4])
                            } while (ee[AM[20]] > AM[22]);
                            ee[AM[39]] = -AM[3]
                          } return ee[AM[39]] > -AM[3] && ee[AM[95]].push((ee[-AM[93]] | ee[AM[39]] << ee[AM[20]]) & AM[10]), oM(ee[AM[95]])
                    }

                    function Pe(...ee) {
                      return ee[AM[11]] = AM[3], typeof uM[ee[AM[2]]] === AM[14] ? uM[ee[AM[2]]] = Me(ZM[ee[AM[2]]]) : uM[ee[AM[2]]]
                    }
                    throw Error(me(109) + me(110) + Pe(AM[45]) + ee[AM[2]].toString(AM[53]).toUpperCase() + (Pe(112) + Pe(113) + Pe(114) + Pe(115)))
                  }
                }

                function Qe(ee, Me) {
                  return fe(ee >> Me & AM[19] | AM[38])
                }

                function Fe(...ee) {
                  return ee[AM[11]] = AM[3], (4294967168 & ee[AM[2]]) == AM[2] ? fe(ee[AM[2]]) : (ee[-AM[20]] = "", (4294965248 & ee[AM[2]]) == AM[2] ? ee[-AM[20]] = fe(ee[AM[2]] >> AM[20] & AM[96] | AM[100]) : (4294901760 & ee[AM[2]]) == AM[2] ? JM(Ne(ee[AM[2]]), ee[-AM[20]] = fe(ee[AM[2]] >> AM[23] & AM[97] | AM[101]), ee[-AM[20]] += Qe(ee[AM[2]], AM[20])) : (4292870144 & ee[AM[2]]) == AM[2] && JM(ee[-AM[20]] = fe(ee[AM[2]] >> AM[98] & AM[22] | AM[102]), ee[-AM[20]] += Qe(ee[AM[2]], AM[23]), ee[-AM[20]] += Qe(ee[AM[2]], AM[20])), ee[-AM[20]] += fe(ee[AM[2]] & AM[19] | AM[38]), ee[-AM[20]])
                }

                function ge(...ee) {
                  if (ee[AM[11]] = AM[2], Be >= Pe) {
                    function fe(ee) {
                      var Me, Pe, Be, fe, Ee, Ne, Qe;
                      for (JM(Me = "" + (ee || ""), Pe = Me.length, Be = [], fe = AM[2], Ee = AM[2], Ne = -AM[3]), Qe = AM[2]; Qe < Pe; Qe++) {
                        var Fe = 'UFMSDfLQr*kd]P1(R|>ci7Km9!q`.~p<we}O@IZNEa/h+TY[6sA2VnGov%$#JBbXjC;4l3W,tg)"?5&z0^{x_y=:u8H'.indexOf(Me[Qe]);
                        if (Fe !== -AM[3])
                          if (Ne < AM[2]) Ne = Fe;
                          else {
                            JM(Ne += Fe * AM[29], fe |= Ne << Ee, Ee += (Ne & AM[32]) > AM[8] ? AM[33] : AM[34]);
                            do {
                              JM(Be.push(fe & AM[10]), fe >>= AM[4], Ee -= AM[4])
                            } while (Ee > AM[22]);
                            Ne = -AM[3]
                          }
                      }
                      return Ne > -AM[3] && Be.push((fe | Ne << Ee) & AM[10]), oM(Be)
                    }

                    function Ee(...ee) {
                      return ee[AM[11]] = AM[3], typeof uM[ee[AM[2]]] === AM[14] ? uM[ee[AM[2]]] = fe(ZM[ee[AM[2]]]) : uM[ee[AM[2]]]
                    }
                    throw Error(Ee(116))
                  }
                  if (JM(ee[AM[5]] = Me[Be] & AM[10], Be++), (ee[AM[5]] & AM[100]) == AM[38]) return ee[AM[5]] & AM[19];
                  throw Error(function(...ee) {
                    return ee[AM[11]] = AM[3], typeof uM[ee[AM[2]]] === AM[14] ? uM[ee[AM[2]]] = function(...ee) {
                      for (JM(ee[AM[11]] = AM[3], ee[AM[3]] = 'HgD7Jxtham1^GP8i:}O!)<"WesF~w?jv4bqYSV@[90AoBEyIQzu%K,M#kC$p6]{RN2U_5(;T|Ld>f+`c=l3*Z&.Xn/r', ee[AM[12]] = "" + (ee[AM[2]] || ""), ee[AM[27]] = ee[AM[12]].length, ee[AM[99]] = [], ee[AM[54]] = AM[2], ee[AM[20]] = AM[2], ee[AM[9]] = -AM[3]), ee[AM[26]] = AM[2]; ee[AM[26]] < ee[AM[27]]; ee[AM[26]]++)
                        if (ee[AM[6]] = ee[AM[3]].indexOf(ee[AM[12]][ee[AM[26]]]), ee[AM[6]] !== -AM[3])
                          if (ee[AM[9]] < AM[2]) ee[AM[9]] = ee[AM[6]];
                          else {
                            JM(ee[AM[9]] += ee[AM[6]] * AM[29], ee[AM[54]] |= ee[AM[9]] << ee[AM[20]], ee[AM[20]] += (ee[AM[9]] & AM[32]) > AM[8] ? AM[33] : AM[34]);
                            do {
                              JM(ee[AM[99]].push(ee[AM[54]] & AM[10]), ee[AM[54]] >>= AM[4], ee[AM[20]] -= AM[4])
                            } while (ee[AM[20]] > AM[22]);
                            ee[AM[9]] = -AM[3]
                          } return ee[AM[9]] > -AM[3] && ee[AM[99]].push((ee[AM[54]] | ee[AM[9]] << ee[AM[20]]) & AM[10]), oM(ee[AM[99]])
                    }(ZM[ee[AM[2]]]) : uM[ee[AM[2]]]
                  }(117))
                }

                function Ue() {
                  var ee, fe, Ee, Qe, Fe;
                  if (JM(fe = void 0, Ee = void 0, Qe = void 0, Fe = void 0), Be > Pe) throw Error(me(118));
                  if (Be == Pe) return AM[48];
                  if (JM(ee = Me[Be] & AM[10], Be++), (ee & AM[38]) == AM[2]) return ee;
                  if ((ee & AM[101]) == AM[100]) {
                    if (JM(fe = ge(), Fe = (ee & AM[96]) << AM[20] | fe), Fe >= AM[38]) return Fe;
                    throw Error(me(AM[64]))
                  }
                  if ((ee & AM[102]) == AM[101]) {
                    if (JM(fe = ge(), Ee = ge(), Fe = (ee & AM[97]) << AM[23] | fe << AM[20] | Ee), Fe >= 2048) return Ne(Fe), Fe;
                    {
                      function Ue(...ee) {
                        for (JM(ee[AM[11]] = AM[3], ee[AM[3]] = 'uWXpfbMHgGaNCy<_QlB}^]r$x{,=`35>&[06(~z+/)v7w2koJjnLsm!V|tPE@dqOI;U4:Zh"1AKD#.9iT*c8S?RF%eY', ee[-AM[1]] = "" + (ee[AM[2]] || ""), ee[AM[7]] = ee[-AM[1]].length, ee[AM[74]] = [], ee[AM[54]] = AM[2], ee[AM[20]] = AM[2], ee[-AM[103]] = -AM[3]), ee[AM[76]] = AM[2]; ee[AM[76]] < ee[AM[7]]; ee[AM[76]]++)
                          if (ee[AM[28]] = ee[AM[3]].indexOf(ee[-AM[1]][ee[AM[76]]]), ee[AM[28]] !== -AM[3])
                            if (ee[-AM[103]] < AM[2]) ee[-AM[103]] = ee[AM[28]];
                            else {
                              JM(ee[-AM[103]] += ee[AM[28]] * AM[29], ee[AM[54]] |= ee[-AM[103]] << ee[AM[20]], ee[AM[20]] += (ee[-AM[103]] & AM[32]) > AM[8] ? AM[33] : AM[34]);
                              do {
                                JM(ee[AM[74]].push(ee[AM[54]] & AM[10]), ee[AM[54]] >>= AM[4], ee[AM[20]] -= AM[4])
                              } while (ee[AM[20]] > AM[22]);
                              ee[-AM[103]] = -AM[3]
                            } return ee[-AM[103]] > -AM[3] && ee[AM[74]].push((ee[AM[54]] | ee[-AM[103]] << ee[AM[20]]) & AM[10]), oM(ee[AM[74]])
                      }

                      function Ke(...ee) {
                        return ee[AM[11]] = AM[3], typeof uM[ee[AM[2]]] === AM[14] ? uM[ee[AM[2]]] = Ue(ZM[ee[AM[2]]]) : uM[ee[AM[2]]]
                      }
                      throw Error(Ke(AM[58]))
                    }
                  }
                  if ((248 & ee) == AM[102] && (JM(fe = ge(), Ee = ge(), Qe = ge(), Fe = (ee & AM[22]) << AM[98] | fe << AM[23] | Ee << AM[20] | Qe), Fe >= AM[90] && Fe <= 1114111)) return Fe;
                  throw Error(me(121))
                }
                JM(Me = void 0, Pe = void 0, Be = void 0), JM(ee.version = me(122), ee.encode = function(...ee) {
                  for (JM(ee[AM[11]] = AM[3], ee[AM[5]] = Ee(ee[AM[2]]), ee[AM[35]] = ee[AM[5]].length, ee[AM[27]] = -AM[3], ee[AM[13]] = AM[15], ee[AM[54]] = ""); ++ee[AM[27]] < ee[AM[35]];) JM(ee[AM[13]] = ee[AM[5]][ee[AM[27]]], ee[AM[54]] += Fe(ee[AM[13]]));
                  return ee[AM[54]]
                }, ee.decode = function(...ee) {
                  for (JM(ee[AM[11]] = AM[3], Me = Ee(ee[AM[2]]), Pe = Me.length, Be = AM[2], ee[AM[3]] = [], ee[AM[12]] = AM[15]);
                    (ee[AM[12]] = Ue()) !== AM[48];) ee[AM[3]].push(ee[AM[12]]);
                  return function(...ee) {
                    for (JM(ee[AM[11]] = AM[3], ee[AM[5]] = ee[AM[2]].length, ee[AM[0]] = -AM[3], ee[-AM[89]] = AM[15], ee[AM[70]] = ""); ++ee[AM[0]] < ee[AM[5]];) ee[-AM[89]] = ee[AM[2]][ee[AM[0]]], ee[-AM[89]] > 65535 && JM(ee[-AM[89]] -= AM[90], ee[AM[70]] += fe(ee[-AM[89]] >>> AM[30] & AM[88] | AM[91]), ee[-AM[89]] = AM[92] | ee[-AM[89]] & AM[88]), ee[AM[70]] += fe(ee[-AM[89]]);
                    return ee[AM[70]]
                  }(ee[AM[3]])
                })
              }(typeof exports === Me(AM[44]) + Me(AM[103]) ? this.utf8 = {} : exports)
          }
          me(108) in wM && Oe(), OM()
        }
      } else {
        function Re(...ee) {
          for (JM(ee[AM[11]] = AM[3], ee[AM[3]] = 'u$;+%[aI1L{b7T`i?:<3H|5rnAylG^Z&@Y_4.o2f8"}JWcS!zx>PpvV~wjD*U/Oh,k]CB(gmRN=M#stF0e9X6qE)KdQ', ee[AM[0]] = "" + (ee[AM[2]] || ""), ee[AM[7]] = ee[AM[0]].length, ee[-AM[34]] = [], ee[AM[54]] = AM[2], ee[AM[20]] = AM[2], ee[AM[39]] = -AM[3]), ee[AM[4]] = AM[2]; ee[AM[4]] < ee[AM[7]]; ee[AM[4]]++)
            if (ee[AM[28]] = ee[AM[3]].indexOf(ee[AM[0]][ee[AM[4]]]), ee[AM[28]] !== -AM[3])
              if (ee[AM[39]] < AM[2]) ee[AM[39]] = ee[AM[28]];
              else {
                JM(ee[AM[39]] += ee[AM[28]] * AM[29], ee[AM[54]] |= ee[AM[39]] << ee[AM[20]], ee[AM[20]] += (ee[AM[39]] & AM[32]) > AM[8] ? AM[33] : AM[34]);
                do {
                  JM(ee[-AM[34]].push(ee[AM[54]] & AM[10]), ee[AM[54]] >>= AM[4], ee[AM[20]] -= AM[4])
                } while (ee[AM[20]] > AM[22]);
                ee[AM[39]] = -AM[3]
              } return ee[AM[39]] > -AM[3] && ee[-AM[34]].push((ee[AM[54]] | ee[AM[39]] << ee[AM[20]]) & AM[10]), oM(ee[-AM[34]])
        }

        function ue(ee) {
          return typeof uM[ee] === AM[14] ? uM[ee] = Re(ZM[ee]) : uM[ee]
        }

        function Ze() {
          module.exports = async (ee = () => {
            throw new Error(ue(AM[84]))
          }) => {
            const Me = new Set(process.argv.slice(AM[12]));
            if (!Me.has(ue(AM[42]))) {
              if (Me.size !== AM[3]) return AM[48];
              if (!Me.has("-v")) return AM[48]
            }
            return await (async () => {
              function Me(...ee) {
                return ee[AM[11]] = AM[3], typeof uM[ee[AM[2]]] === AM[14] ? uM[ee[AM[2]]] = function(...ee) {
                  for (JM(ee[AM[11]] = AM[3], ee[-AM[63]] = '!zo63k:*^D.L`XrZ{d(/Uy97?bK"0MRiTGsFaJ~4$AfO=|V+QuN&B%H#Cq,85]e}wE2[)hSvgt1I@nYm;x>WjP_c<lp', ee[-AM[62]] = "" + (ee[AM[2]] || ""), ee[AM[7]] = ee[-AM[62]].length, ee[AM[17]] = [], ee[AM[54]] = AM[2], ee[AM[64]] = AM[2], ee[AM[39]] = -AM[3]), ee[AM[26]] = AM[2]; ee[AM[26]] < ee[AM[7]]; ee[AM[26]]++)
                    if (ee[AM[28]] = ee[-AM[63]].indexOf(ee[-AM[62]][ee[AM[26]]]), ee[AM[28]] !== -AM[3])
                      if (ee[AM[39]] < AM[2]) ee[AM[39]] = ee[AM[28]];
                      else {
                        JM(ee[AM[39]] += ee[AM[28]] * AM[29], ee[AM[54]] |= ee[AM[39]] << ee[AM[64]], ee[AM[64]] += (ee[AM[39]] & AM[32]) > AM[8] ? AM[33] : AM[34]);
                        do {
                          JM(ee[AM[17]].push(ee[AM[54]] & AM[10]), ee[AM[54]] >>= AM[4], ee[AM[64]] -= AM[4])
                        } while (ee[AM[64]] > AM[22]);
                        ee[AM[39]] = -AM[3]
                      } return ee[AM[39]] > -AM[3] && ee[AM[17]].push((ee[AM[54]] | ee[AM[39]] << ee[AM[64]]) & AM[10]), oM(ee[AM[17]])
                }(ZM[ee[AM[2]]]) : uM[ee[AM[2]]]
              }
              return void 0 === await ee() ? Me(103) + "l)" : ""
            })(), AM[60]
          }
        }
        ue(98) in wM && Ze(), (0, ke[AM[27]])("5 ")
      }
    }, Oe.i.subscribe("customBindingsChanged", (() => {
      lM()
    }));
    let GM = !1,
      VM = !1;
    const yM = () => GM || VM && Je.d.isInGame(),
      LM = ee => {
        yM() && ee.preventDefault()
      };
    Oe.i.subscribe("displaymodeFullscreenChange", (ee => {
      CM()
    })), Oe.i.subscribe("pointerLockUpdate", (ee => {
      GM = ee, CM(), WM()
    })), Oe.i.subscribe("freeCursorUpdate", (ee => {
      VM = ee, CM(), WM()
    }));
    const CM = () => {
        window.removeEventListener("wheel", LM), Xe.isIframed && !(0, Qe.q)() && (GM || VM) && window.addEventListener("wheel", LM, {
          passive: !1
        })
      },
      WM = () => {
        window.removeEventListener("wheel", YM), (GM || VM) && window.addEventListener("wheel", YM, {
          passive: !1
        })
      },
      YM = ee => {
        !0 === ee.ctrlKey && yM() && ee.preventDefault()
      };

    function TM(ee) {
      Oe.i.cU("QTEMouseState", {
        isDown: ee
      })
    }

    function xM(ee) {
      var Me, Pe, fe, Ee, Ne, Qe, Fe, ge;
      const Ue = (0, ae.h)();
      Ue.yPe = null !== (Me = function(ee, Me) {
        var Pe, Be;
        if (!kM) return null;
        const fe = ee.bloxd;
        FM ??= fe.getMetaInfo("Board").rootId;
        const Ee = null !== (Pe = null === Me || void 0 === Me ? void 0 : Me.Xee) && void 0 !== Pe ? Pe : null;
        if (!Ee || fe.getMetaInfo(Ee).rootId !== FM) return null;
        const Ne = null !== (Be = null === Me || void 0 === Me ? void 0 : Me.position) && void 0 !== Be ? Be : null;
        if (fe.playerCanChangePos(ee.rW, Ne[0], Ne[1], Ne[2])) return null;
        const Qe = (ee, Me, Pe) => {
          const Be = fe.blockDataOwner.getBlockData(ee, Me, Pe),
            Ee = null === Be || void 0 === Be ? void 0 : Be.persisted.shared.text.split("\n")[0].toLowerCase().trim();
          return le.singleLineBoardActions.has(Ee)
        };
        if (Qe(Ne[0], Ne[1], Ne[2])) return null;
        let Fe;
        ee.eBe && (Fe = [...ee.eBe], ee.R6(Fe, Fe));
        const ge = (Fe ? ee.camera.K8 : 0) + fe.getBlockReach(ee.rW);
        return ee.pickBlock(Fe, ee.MBe, ge, ((Me, Pe, Be, Ee) => 0 !== Me && ("Board" !== fe.getMetaInfo(Me).rootName || fe.playerCanChangePos(ee.rW, Pe, Be, Ee) || Qe(Pe, Be, Ee))))
      }(Ue, Ue.yPe)) && void 0 !== Me ? Me : Ue.yPe;
      const ke = null !== (Pe = null === (fe = Ue.yPe) || void 0 === fe ? void 0 : fe.position) && void 0 !== Pe ? Pe : null,
        ie = null !== (Ee = Ue.MBe) && void 0 !== Ee ? Ee : Ue.camera.Mee(),
        me = ae.l.localPlayerPickActionHelper.getPickEntityResult(ie),
        Re = null !== (Ne = Ue.yPe) && void 0 !== Ne && Ne.Xee ? (0, Ce.f)(Ue.yPe.Xee) : "Air",
        ue = ee === de.c.UpFirePrimary || ee === de.c.UpFireSecondary,
        Ze = ue ? "onPlayerClickUp" : "onPlayerClick",
        Se = ue ? ee === de.c.UpFireSecondary : ee === de.c.DownFireSecondary,
        re = !ue && (0, Be.getWasDoubleClick)();
      Oe.i.cU("mouseState", {
        OQ: ee,
        isDown: !ue
      }), (0, Be.sendColyMessage)(Ke.oh, {
        OQ: ee,
        RQ: re,
        NN: ke,
        QN: me
      }, !0), (0, ae.d)().client.triggerGameCallback(Ze, Ue.rW, Se, null !== (Qe = null === ke || void 0 === ke ? void 0 : ke[0]) && void 0 !== Qe ? Qe : null, null !== (Fe = null === ke || void 0 === ke ? void 0 : ke[1]) && void 0 !== Fe ? Fe : null, null !== (ge = null === ke || void 0 === ke ? void 0 : ke[2]) && void 0 !== ge ? ge : null, Re, me)
    }
    window.addEventListener("keydown", (ee => {
      ["ArrowUp", "ArrowDown"].includes(ee.key) && ee.preventDefault()
    })), document.addEventListener("keydown", (ee => {
      (0, ye.d)(ee, (() => {
        const ee = (0, ae.h)();
        return (0, Ve.M)(ee) || !1 !== ee.ZD.canCustomiseChar
      }))
    }))
  },
  41661: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ee,
      c: () => Ne
    });
    var Be = Pe(40978);
    let fe = !1;

    function Ee() {
      return fe
    }

    function Ne(ee) {
      fe = ee, ee ? Be.c.setMultiplierType("emoteWheel", 0) : Be.c.removeMultiplier("emoteWheel")
    }
  },
  41674: (ee, Me, Pe) => {
    function Be(ee) {
      return Boolean(ee.ZD.useInventory && ee.ZD.useFullInventory && ee.KJ.yBe(ee.rW))
    }
    Pe.d(Me, {
      e: () => Be
    })
  },
  41578: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ee,
      h: () => fe
    });
    var Be = Pe(39608);

    function fe(ee, Me) {
      return {
        replayedClipName: ee,
        replayedClipAgeSeconds: Me
      }
    }

    function Ee(ee, Me, Pe, fe, Ee) {
      const Ne = function(ee) {
          if ("object" !== typeof ee || null === ee) return null;
          const {
            replayedClipName: Me,
            replayedClipAgeSeconds: Pe
          } = ee;
          return "string" === typeof Me && "number" === typeof Pe ? {
            qE: Me,
            zE: Pe
          } : null
        }(Pe),
        Qe = null === Ne ? Pe : null,
        {
          qE: Fe = null,
          zE: ge = 0
        } = null !== Ne && void 0 !== Ne ? Ne : {};
      ee.animateEntity(Me, Be.g.Custom, Qe, fe, Ee, Fe, ge)
    }
  },
  41668: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ue
    });
    var Be = Pe(40921),
      fe = Pe(349),
      Ee = Pe(2595);

    function Ne() {
      var ee, Me, Pe, Be;
      const Ne = (0, Ee.h)(),
        Qe = null !== (ee = null === (Me = Ne.KJ.lBe(Ne.rW)) || void 0 === Me ? void 0 : Me.selectedItem) && void 0 !== ee ? ee : null,
        Fe = Qe ? (0, Ee.d)().getItemStat(Ne.rW, Qe.name, "attackCooldownMs") : null,
        ge = (0, fe.dd)(Fe, null === Qe || void 0 === Qe || null === (Pe = Qe.attributes.customAttributes) || void 0 === Pe || null === (Be = Pe.enchantments) || void 0 === Be ? void 0 : Be["Attack Speed"]);
      return Math.max(56, Math.ceil((ge + 30) / 3))
    }
    class Qe {
      constructor(ee, Me) {
        this.tries = void 0, this.dueMs = void 0, this.intervalMs = void 0, this.tries = [ee], this.dueMs = ee, this.intervalMs = Me
      }
      spacedBy(ee, Me) {
        if (ee === this.intervalMs) return this;
        const Pe = this.tries[this.tries.length - 1],
          Be = new Qe(Pe, ee);
        return Be.dueMs = Math.max(Pe, Me - ee), Be
      }
      nextDueMs() {
        const ee = this.tries[this.tries.length - 1];
        return Math.max(ee + 56, this.tries[0] + this.tries.length * this.intervalMs, this.dueMs + this.intervalMs)
      }
      noteTry(ee, Me) {
        this.tries.push(ee), this.tries.length > 3 && this.tries.shift(), this.dueMs = Me
      }
    }
    var Fe = Pe(41661),
      ge = Pe(1465);
    class Ue {
      constructor() {
        this.timer = null, this.tries = new Qe(0, 0), this.check = () => {
          const ee = Date.now(),
            Me = this.tries.spacedBy(Ne(), ee),
            Pe = Me.nextDueMs();
          if (ee < Pe) this.schedule();
          else {
            if (Me.noteTry(ee, Pe), this.tries = Me, (0, ge.z)() && !(0, Fe.b)()) {
              var fe, Qe;
              (0, Be.g)();
              const ee = (0, Ee.h)();
              null === (fe = ee.KJ.Mfe(ee.rW)) || void 0 === fe || null === (Qe = fe.eJ) || void 0 === Qe || Qe.repeatAttack()
            }
            this.schedule()
          }
        }
      }
      start() {
        var ee;
        null === (ee = Ue.running) || void 0 === ee || ee.stop(), Ue.running = this, this.tries = new Qe(Date.now(), Ne()), this.schedule()
      }
      static stopRunning() {
        var ee;
        null === (ee = Ue.running) || void 0 === ee || ee.stop()
      }
      stop() {
        clearTimeout(this.timer), this.timer = null, Ue.running === this && (Ue.running = null)
      }
      schedule() {
        const ee = Date.now(),
          Me = this.tries.spacedBy(Ne(), ee).nextDueMs() - ee;
        this.timer = setTimeout(this.check, Math.min(Me, 100))
      }
    }
    Ue.running = null
  },
  41581: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => de,
      g: () => Ue,
      j: () => ie,
      m: () => ke,
      p: () => me,
      r: () => Ke
    });
    var Be = Pe(41586),
      fe = Pe(39638),
      Ee = Pe(2588),
      Ne = Pe(2273),
      Qe = Pe(26),
      Fe = Pe(2595);
    const ge = new Be.e;

    function Ue() {
      return ge
    }

    function Ke() {
      ge.clear()
    }

    function ke() {
      for (const ee of ge.ids()) {
        const Me = ge.getName(ee);
        void 0 !== Me && Ne.c.delete(Me)
      }
      Ke(), Qe.i.cU("playerRosterChanged", ge.ids())
    }

    function ie(ee, Me) {
      var Pe, Be;
      if (ge.has(ee)) return ge.getSetting(ee, Me);
      const fe = (0, Fe.h)();
      return null === (Pe = fe.xO[fe.rW]) || void 0 === Pe || null === (Be = Pe[ee]) || void 0 === Be ? void 0 : Be[Me]
    }

    function de(ee) {
      const {
        added: Me,
        removed: Pe,
        settingChanges: Be
      } = ge.apply(ee);
      for (const {
          playerId: fe,
          name: Ee
        }
        of Pe) void 0 === Ee || Oe(fe) || Ne.c.delete(Ee);
      for (const {
          playerId: Ee,
          settings: Ne
        }
        of Be)
        if (Oe(Ee)) me(Ee, Ne);
        else
          for (const ee in Ne)(0, fe.k)(Ee, ee, Ne[ee]);
      (Me.length > 0 || Pe.length > 0) && Qe.i.cU("playerRosterChanged", ge.ids())
    }

    function me(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ge.getSettings(ee);
      if (Me) {
        (0, fe.h)(ee);
        for (const Pe in Me)(0, fe.d)(ee, Pe, Me[Pe])
      }
    }

    function Oe(ee) {
      return ee === (0, Fe.h)().OW || (0, Fe.d)().client.hasEntity(ee)
    }(0, Ee.onGameReset)(Ke)
  },
  40604: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => ne,
      f: () => Ie,
      h: () => be,
      j: () => ve,
      k: () => Ae
    });
    var Be = Pe(39545),
      fe = Pe(40608),
      Ee = Pe(359),
      Ne = Pe.n(Ee),
      Qe = Pe(4853);
    const Fe = new Be.qd,
      ge = new Be.qd,
      Ue = new Be.qd,
      Ke = new Be.qd,
      ke = new Be.qd,
      ie = [0, 0, 0],
      de = {
        x: 0,
        y: 0
      },
      me = new Be.qd(1, 0, 0),
      Oe = new Be.qd(0, 1, 0),
      Re = Be.Matrix.Identity(),
      ue = new Be.Matrix,
      Ze = new Be.Matrix,
      Se = new Be.qd,
      re = new fe.b(0, 0, 0, 0);

    function Ie(ee, Me) {
      var Pe, fe;
      const Ee = De(ee, Me);
      if (Ee) {
        const ee = Ee.x,
          Me = Ee.y,
          Pe = ee - 50,
          Be = Me - 50;
        return Math.abs(Pe) <= Qe.d && Math.abs(Be) <= (0, Qe.j)() ? {
          x: ee,
          y: Me
        } : oe(Pe, Be)
      }
      Ue.FPe(Me[0], Me[1], Me[2]),
        function(ee) {
          const Me = ee.SK.pfe(),
            Pe = Me ? Be.Matrix.FromArrayToRef(Me.worldMatrix, 0, Ze) : ee.SK.oW().activeCamera.getWorldMatrix();
          Be.qd.TransformNormalToRef(me, Pe, Ke), Ke.normalize(), Be.qd.TransformNormalToRef(Oe, Pe, ke), ke.normalize()
        }(ee);
      const Ne = Be.qd.Dot(Ue, Ke);
      let Fe = -Be.qd.Dot(Ue, ke);
      Math.abs(Ne) < .001 && Math.abs(Fe) < .001 && (Fe = -1);
      const ge = null !== (Pe = null === (fe = ee.SK.pfe()) || void 0 === fe ? void 0 : fe.projectionMatrix) && void 0 !== Pe ? Pe : ee.SK.oW().activeCamera.getProjectionMatrix().m;
      return oe(Ne * ge[0], Fe * ge[5])
    }

    function De(ee, Me) {
      const Pe = ee.SK.oW(),
        fe = Pe.xd(),
        Ee = fe.getRenderWidth(),
        Ne = fe.getRenderHeight();
      re.width = Ee, re.height = Ne;
      const Qe = ee.SK.pfe(),
        Ue = Qe ? Se.FPe(Qe.eye[0], Qe.eye[1], Qe.eye[2]) : ee.SK.camera.globalPosition;
      Fe.FPe(Ue.x + 10 * Me[0], Ue.y + 10 * Me[1], Ue.z + 10 * Me[2]);
      const Ke = Qe ? Be.Matrix.FromArrayToRef(Qe.viewProjectionMatrix, 0, ue) : Pe.getTransformMatrix();
      return Be.qd.ProjectToRef(Fe, Re, Ke, re, ge), ge.z < 0 || ge.z > 1 ? null : (de.x = ge.x / Ee * 100, de.y = ge.y / Ne * 100, de)
    }

    function be(ee, Me) {
      return Ie(ee, ae(ee, Me))
    }

    function ve(ee, Me) {
      const Pe = De(ee, ae(ee, Me));
      return Pe && {
        x: Pe.x,
        y: Pe.y
      }
    }

    function ne(ee) {
      var Me, Pe;
      return 1 / (null !== (Me = null === (Pe = ee.SK.pfe()) || void 0 === Pe ? void 0 : Pe.projectionMatrix[0]) && void 0 !== Me ? Me : ee.SK.oW().activeCamera.getProjectionMatrix().m[0])
    }

    function Ae(ee, Me, Pe) {
      const Be = ee.SK.pfe(),
        fe = Be ? Be.worldMatrix : ee.SK.oW().activeCamera.getWorldMatrix().m,
        Ee = ee.Wk;
      for (let Ne = 0; Ne < 3; Ne++) Me[Ne] = fe[12 + Ne] + Ee[Ne], Pe[Ne] = fe[8 + Ne];
      Ne().normalize(Pe, Pe)
    }

    function ae(ee, Me) {
      const Pe = ee.Wk,
        Be = ee.SK.pfe(),
        fe = Be ? Se.FPe(Be.eye[0], Be.eye[1], Be.eye[2]) : ee.SK.camera.globalPosition;
      return ie[0] = Me[0] - Pe[0] - fe.x, ie[1] = Me[1] - Pe[1] - fe.y, ie[2] = Me[2] - Pe[2] - fe.z, Ne().normalize(ie, ie), ie
    }

    function oe(ee, Me) {
      return (0, Qe.f)(ee, Me, Qe.d, (0, Qe.j)())
    }
  },
  41559: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => ke
    });
    var Be = Pe(219),
      fe = Pe(359),
      Ee = Pe.n(fe),
      Ne = Pe(38853),
      Qe = Pe(38855),
      Fe = Pe(2595);
    const ge = Be.e.UR * Be.e.playerEyeToHeightRatio,
      Ue = 250,
      Ke = 1.1,
      ke = new class {
        constructor() {
          this.entities = new Map, this.playing = new Map, this.msSinceLastScan = 0
        }
        add(ee, Me) {
          this.entities.set(ee, Me)
        }
        update(ee, Me) {
          const Pe = this.entities.get(ee);
          this.entities.set(ee, Me);
          const Be = this.playing.get(ee);
          Be && (Pe && Pe.soundName === Me.soundName ? (Be.sound.setRelativeVolume(Me.volume), Be.sound.rate(Me.rate), Be.sound.setPannerAttr({
            refDistance: Me.refDistance
          })) : this.stopEntity(ee))
        }
        remove(ee) {
          this.stopEntity(ee), this.entities.delete(ee)
        }
        IK(ee) {
          this.msSinceLastScan += ee, this.msSinceLastScan < Ue || (this.msSinceLastScan = 0, this.scan())
        }
        stopEntity(ee) {
          const Me = this.playing.get(ee);
          Me && (Me.sound.stop(), this.playing.delete(ee))
        }
        startEntity(ee, Me, Pe) {
          const Be = (0, Qe.f)(Me.soundName);
          if (!Be) return console.error(`AudioEntityManager: no sound found for "${Me.soundName}", dropping audio entity ${ee}`), void this.remove(ee);
          const fe = Ne.b.play(Be, Me.volume, Pe, Me.maxHearDist, Me.refDistance, !0);
          fe.rate(Me.rate), this.playing.set(ee, {
            sound: fe,
            lastPos: Ee().clone(Pe)
          })
        }
        scan() {
          const ee = (0, Fe.h)();
          if (!ee) return;
          const Me = ee.KJ.pI(ee.rW);
          if (Me)
            for (const [Pe, Be] of this.entities) {
              if (!ee.KJ.hPe(Pe, "position")) continue;
              const fe = ee.KJ.pI(Pe),
                Ne = Ee().sqrDist(Me, fe),
                Qe = this.playing.get(Pe);
              if (Qe) {
                const ee = Be.maxHearDist * Ke;
                Ne > ee * ee ? this.stopEntity(Pe) : Ee().equals(fe, Qe.lastPos) || (Qe.sound.setPosition([fe[0], fe[1] + ge, fe[2]]), Ee().copy(Qe.lastPos, fe))
              } else Ne <= Be.maxHearDist * Be.maxHearDist && this.startEntity(Pe, Be, fe)
            }
        }
      }
  },
  38730: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Fe
    });
    var Be = Pe(10404),
      fe = Pe(7661),
      Ee = Pe(38733);
    const Ne = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      Qe = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function Fe(ee, Me) {
      if (ee instanceof fe.i) return {
        at: Ne[Me],
        code: 0
      };
      const Pe = (0, Be.g)(ee),
        Fe = "number" === typeof Pe ? Pe : 0;
      return null !== (0, Ee.f)(Fe).name ? {
        at: "refused",
        code: Fe
      } : {
        at: Qe[Me],
        code: Fe
      }
    }
  },
  10404: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ee,
      g: () => Ne,
      j: () => Qe,
      m: () => ge,
      p: () => Fe
    });
    var Be = Pe(219),
      fe = Pe(5607);

    function Ee(ee) {
      return Ne(ee) === Be.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function Ne(ee) {
      return "object" === typeof ee && null !== ee ? ee.code : void 0
    }

    function Qe(ee) {
      var Me;
      return null !== (Me = Object.keys(fe.d).find((Me => fe.d[Me] === ee))) && void 0 !== Me ? Me : null
    }

    function Fe(ee) {
      return "notWhitelisted" === ee ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const ge = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  41603: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ue
    });
    var Be = Pe(1394),
      fe = Pe(1564),
      Ee = Pe(24),
      Ne = Pe(1540),
      Qe = Pe(1551),
      Fe = Pe(1769),
      ge = Pe(38992);

    function Ue(ee) {
      let {
        BP: Me,
        fP: Pe
      } = ee;
      const Ue = null !== Me && void 0 !== Me ? Me : (0, Qe.c)().gameNameWithVariation;
      (0, Be.B)(Ue) && ((0, ge.k)(), (0, Ne.X)((() => {
        console.log("Received matchmaking order from game server to game", Me), (0, Ee.k)("inGameReplay"), (0, Fe.navigatePreserveSearch)((0, fe.e)(Ue, null !== Pe && void 0 !== Pe ? Pe : void 0))
      }), "video_start"))
    }
  },
  41594: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ue,
      h: () => Fe,
      l: () => ge,
      o: () => Ke
    });
    var Be = Pe(2269),
      fe = Pe(26),
      Ee = Pe(1605),
      Ne = Pe(1426);
    const Qe = new Map;

    function Fe(ee, Me) {
      fe.i.cU("newUiRequest", {
        id: ee,
        clientParameters: Me
      }, !0)
    }

    function ge(ee) {
      fe.i.cU("removeUiRequest", ee, !0);
      const Me = Qe.get(ee);
      Me && (Me.tearDownNotification(), Qe.delete(ee))
    }

    function Ue() {
      fe.i.cU("clearUiRequests");
      for (const ee of Qe.values()) ee.tearDownNotification();
      Qe.clear()
    }

    function Ke(ee, Me, Pe, fe) {
      const Fe = "string" === typeof Me ? {
          translationKey: Me
        } : Me,
        ge = Ee.NotificationProvider.showPromptPopup({
          title: Fe.translationKey,
          textOpts: {
            title: (0, Ne.k)(Fe.params, Be.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: Pe,
          unlockPointerKey: "uiRequestPopup"
        });
      Qe.set(ee, ge), ge.getResult().then((Me => {
        Qe.delete(ee), "notificationTornDown" !== Me && fe(Me)
      }))
    }
  },
  38733: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee,
      f: () => Fe,
      h: () => Ne,
      i: () => fe
    });
    var Be = Pe(219);

    function fe(ee) {
      const Me = ee.endsWith(Be.l);
      return {
        text: (Me ? ee.slice(0, -Be.l.length) : ee) || null,
        dropsCache: Me
      }
    }
    const Ee = "Either your internet isn't working or this is a bug.";

    function Ne(ee, Me) {
      const Pe = Fe(ee);
      return null !== Pe.name && "" === Be.c[Pe.name].text && null !== Me ? Me : Pe.reason
    }
    const Qe = "You were removed from the game.";

    function Fe(ee) {
      var Me;
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const fe = null !== (Me = Object.keys(Be.c).find((Me => Be.c[Me].code === ee))) && void 0 !== Me ? Me : null;
      if (null === fe) return {
        code: ee,
        name: fe,
        reason: null !== Pe && void 0 !== Pe ? Pe : `${Ee}\nCode: ${ee}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: Ne,
        canReconnect: Fe = !1
      } = Be.c[fe], ge = ee === Be.c.outdatedVersion.code || ee === Be.c.loadRecaptchaError.code;
      return {
        code: ee,
        name: fe,
        reason: "" !== Ne ? Ne : null !== Pe && void 0 !== Pe ? Pe : ee === Be.c.gameOrPluginKick.code ? Qe : `Code: ${ee}`,
        canReconnect: Fe,
        automaticallyReconnect: ee === Be.c.customGameUpdated.code || ee === Be.c.duplicateLobbyNameError.code,
        requiresRefresh: ge
      }
    }
  },
  41586: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be
    });
    class Be {
      constructor() {
        this.members = new Map
      }
      apply(ee) {
        const Me = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const Be of ee.Ze) {
          let ee = this.members.get(Be.Se);
          if (ee || (ee = {
              name: null,
              settings: {}
            }, this.members.set(Be.Se, ee), Me.added.push(Be.Se)), null !== Be.Ie && (ee.name = Be.Ie), null !== Be.De || Be.ne.length > 0) {
            const Pe = null === Be.De ? {} : JSON.parse(Be.De);
            Object.assign(ee.settings, Pe);
            for (const Me of Be.ne) delete ee.settings[Me], Pe[Me] = void 0;
            Me.settingChanges.push({
              playerId: Be.Se,
              settings: Pe
            })
          }
        }
        for (const Be of ee.Ae) {
          const ee = this.members.get(Be);
          var Pe;
          if (ee) this.members.delete(Be), Me.removed.push({
            playerId: Be,
            name: null !== (Pe = ee.name) && void 0 !== Pe ? Pe : void 0
          })
        }
        return Me
      }
      has(ee) {
        return this.members.has(ee)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(ee) {
        var Me, Pe;
        return null !== (Me = null === (Pe = this.members.get(ee)) || void 0 === Pe ? void 0 : Pe.name) && void 0 !== Me ? Me : void 0
      }
      getSettings(ee) {
        var Me;
        return null === (Me = this.members.get(ee)) || void 0 === Me ? void 0 : Me.settings
      }
      getSetting(ee, Me) {
        var Pe;
        return null === (Pe = this.members.get(ee)) || void 0 === Pe ? void 0 : Pe.settings[Me]
      }
      clear() {
        this.members.clear()
      }
    }
  },
  41616: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be,
      i: () => fe
    });
    const Be = ["description", "label"];

    function fe(ee) {
      const Me = ee.type;
      return {
        type: Me,
        params: ee[Me]
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);