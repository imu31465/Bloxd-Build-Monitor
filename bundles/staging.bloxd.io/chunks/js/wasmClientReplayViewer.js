export const id = 82;
export const ids = [82];
export const modules = {
  40781: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ke,
      e: () => ie
    });
    var le = je(735),
      Me = je(42),
      ae = je(11323);
    const Re = "replayFileKeptForReload",
      ne = "replayFileKeptForReloadAt",
      Ye = "replayFileKeptForReloadTab",
      re = 3e5,
      oe = 5e3;
    async function Ke(ee, Qe) {
      const je = Date.now(),
        ae = {
          at: je,
          bytes: ee,
          source: Qe
        },
        re = await Promise.race([(async () => await Me.f.setItem(ne, je) && Me.f.setItem(Re, ae))(), (0, le.P)(oe).then((() => !1))]);
      re || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const Ke = {
        at: je,
        fK: re
      };
      Me.k.setItem(Ye, Ke)
    }
    async function ie() {
      var ee;
      const Qe = Me.k.getItem(Ye);
      null !== Qe && Me.k.removeItem(Ye);
      const je = Date.now(),
        le = await Me.f.getItem(ne),
        oe = null !== Qe && je - Qe.at <= re,
        Ke = null !== Qe && le === Qe.at;
      let ie = null;
      if (null !== le && (Ke || ("number" !== typeof le || je - le > re)) && (ie = oe && Ke && Qe.fK ? await Me.f.getItem(Re) : null, await Promise.all([Me.f.removeItem(ne), Me.f.removeItem(Re)])), !oe) return null;
      if ((null === (ee = ie) || void 0 === ee ? void 0 : ee.at) !== Qe.at) throw new Error(ae.e.replayNotKept.text);
      return {
        bytes: ie.bytes,
        source: ie.source
      }
    }
  },
  40758: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => le,
      f: () => ae,
      h: () => Me
    });
    const le = [9];

    function Me(ee) {
      return le.includes(ee)
    }

    function ae(ee) {
      return null !== ee && ee >= 3 && ee < le[0]
    }
  },
  40792: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => le,
      g: () => Me
    });
    const le = "data-replay-ui-active",
      Me = [{
        group: "middleTextTop",
        dataAttr: "data-replay-hide-middle-text-top",
        label: "Middle text top"
      }, {
        group: "middleTextUpper",
        dataAttr: "data-replay-hide-middle-text-upper",
        label: "Middle text upper"
      }, {
        group: "middleTextLower",
        dataAttr: "data-replay-hide-middle-text-lower",
        label: "Middle text lower"
      }, {
        group: "rightInfoText",
        dataAttr: "data-replay-hide-right-info-text",
        label: "Right info text"
      }, {
        group: "crosshair",
        dataAttr: "data-replay-hide-crosshair",
        label: "Crosshair"
      }, {
        group: "flyingMiddleText",
        dataAttr: "data-replay-hide-flying-middle-text",
        label: "Flying middle text"
      }, {
        group: "hotbar",
        dataAttr: "data-replay-hide-hotbar",
        label: "Hotbar (shop, inventory, item name)"
      }, {
        group: "auraBar",
        dataAttr: "data-replay-hide-aura-bar",
        label: "Aura XP bar"
      }, {
        group: "healthAndShield",
        dataAttr: "data-replay-hide-health-and-shield",
        label: "Health bar and shield bar"
      }, {
        group: "effectInfo",
        dataAttr: "data-replay-hide-effect-info",
        label: "Effect info"
      }, {
        group: "nametag",
        dataAttr: null,
        label: "Nametags"
      }, {
        group: "everythingElse",
        dataAttr: "data-replay-hide-everything-else",
        label: "Everything else"
      }]
  },
  40797: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => re,
      h: () => Ke,
      j: () => oe
    });
    var le = je(20),
      Me = je(28),
      ae = je(40792);

    function Re() {
      const ee = {};
      for (const {
          group: Qe
        }
        of ae.g) ee[Qe] = !0;
      return ee
    }
    let ne = Re();

    function Ye() {
      Me.i.iK("replayViewer|uiVisibilityChanged")
    }

    function re() {
      return ne
    }

    function oe(ee, Qe) {
      ne[ee] !== Qe && (ne = {
        ...ne,
        [ee]: Qe
      }, "nametag" === ee && le.d.set({
        areNametagsHidden: !Qe
      }), Ye())
    }

    function Ke() {
      ne = Re(), le.d.set({
        areNametagsHidden: !1
      }), Ye()
    }
  },
  68126: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      HOLD_TIMEOUT_MS: () => re,
      ReplayViewer: () => Ke
    });
    var le = je(11323),
      Me = je(40781),
      ae = je(40758),
      Re = je(40797),
      ne = je(6834),
      Ye = je(54893);
    const re = 1e4,
      oe = new Set(["Uw"]);
    class Ke {
      constructor(ee) {
        var Qe;
        this.deps = ee, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0, this.pendingSave = null, this.pendingOpen = null, this.saveRefused = !1, this.edits = 0, this.editsAtSave = null, this.lastView = null, this.now = void 0, this.now = null !== (Qe = ee.now) && void 0 !== Qe ? Qe : () => performance.now()
      }
      get inPlayback() {
        return this.playback
      }
      get view() {
        return this.lastView
      }
      get isOpen() {
        return null !== this.lastView && this.lastView.state !== ne.nd.None
      }
      get keyframes() {
        return this.deps.client.keyframes()
      }
      get held() {
        return [...this.holds.keys()]
      }
      get savePending() {
        return null !== this.pendingSave
      }
      get saveRefusal() {
        return this.cropping ? le.e.cropBusy.text : null
      }
      get cropping() {
        return this.cropAsked || this.cropRunning
      }
      async open(ee, Qe) {
        var je, ae, Re, Ye;
        const {
          client: re
        } = this.deps;
        if (!this.playback) {
          if (!re.setPlayback(!0)) throw new Error(le.e.cantOpen.text);
          this.playback = !0, this.deps.onChange()
        }
        this.hold("opening"), this.loadingOpens++;
        const oe = this.epoch;
        let Ke;
        try {
          Ke = await re.open(ee, (() => (0, Me.d)(ee, Qe)))
        } finally {
          this.loadingOpens--
        }
        if (oe !== this.epoch && "reloading" !== Ke) throw new Error(le.e.coreStopped.text);
        if ("opening" !== Ke) {
          this.opening || 0 !== this.loadingOpens || this.release("opening");
          const ee = function(ee) {
            switch (ee) {
              case "reloading":
                return null;
              case "stopped":
              case ne.bd.ModuleTrap:
                return le.e.coreStopped;
              case ne.bd.ModuleLoad:
                return le.e.viewerLoadFailed;
              case ne.bd.TooLarge:
                return le.e.cantOpen
            }
          }(Ke);
          if (null === ee) return;
          throw new Error(ee.text)
        }
        return this.rejectSave(new Error(le.e.saveClosed.text)), this.fileName = null !== (je = null !== (ae = Qe.fileName) && void 0 !== ae ? ae : null === (Re = Qe.fileHandle) || void 0 === Re ? void 0 : Re.name) && void 0 !== je ? je : null, this.fileHandle = null !== (Ye = Qe.fileHandle) && void 0 !== Ye ? Ye : null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.opening = !0, this.cropAsked = !1, this.cropRunning = !1, this.seekAsked = !1, this.hold("opening"), this.id++, this.deps.onChange(), this.settleOpen(null), new Promise(((ee, Qe) => {
          this.pendingOpen = {
            resolve: ee,
            reject: Qe
          }
        }))
      }
      play() {
        this.holds.has("Uw") || this.deps.client.play()
      }
      pause() {
        this.deps.client.pause()
      }
      holdForShaderPackFailure() {
        this.isOpen && this.pause(), this.hold("Uw")
      }
      seek(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const je = this.lastView;
        null !== je && (Qe || ee < je.IK) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(ee, Qe)
      }
      setSpeed(ee) {
        this.deps.client.setSpeed(ee)
      }
      setCameraMode(ee) {
        this.deps.client.setCameraMode(ee)
      }
      cycleCameraMode() {
        const ee = this.lastView;
        null !== ee && ee.state !== ne.nd.None && this.setCameraMode(Ye.e[(Ye.e.indexOf(ee.cameraMode) + 1) % Ye.e.length])
      }
      addKeyframe() {
        this.edited(this.deps.client.addKeyframe())
      }
      setKeyframe(ee) {
        this.edited(this.deps.client.setKeyframe(ee))
      }
      moveKeyframe(ee, Qe) {
        this.edited(this.deps.client.moveKeyframe(ee, Qe))
      }
      deleteKeyframes(ee, Qe) {
        this.edited(this.deps.client.deleteKeyframes(ee, Qe))
      }
      setMark(ee) {
        this.edited(this.deps.client.setMark(ee))
      }
      crop(ee, Qe) {
        return !(Qe <= ee) && (null !== this.pendingSave ? (this.deps.notify(le.e.saveBusy), !1) : !!this.deps.client.crop(ee, Qe) && (this.cropAsked = !0, this.hold("crop"), !0))
      }
      save() {
        return null !== this.pendingSave ? Promise.reject(new Error(le.e.saveBusy.text)) : new Promise(((ee, Qe) => {
          const je = {
            resolve: ee,
            reject: Qe
          };
          this.pendingSave = je, this.editsAtSave = this.edits, this.deps.client.save((0, Ye.f)()).then((ee => {
            this.pendingSave === je && this.saveStarted(ee)
          }), (ee => {
            this.pendingSave === je && this.rejectSave(ee instanceof Error ? ee : new Error(String(ee)))
          }))
        }))
      }
      saveStarted(ee) {
        switch (ee) {
          case "sealing":
            return;
          case "busy":
            return void this.saveFailed(!0);
          case "refused":
            return void(this.saveRefused = !0);
          case "tooLarge":
            return void this.saveFailed(!1)
        }
      }
      markSaved(ee, Qe) {
        var je, le;
        this.fileHandle = ee, this.fileName = null !== (je = null !== (le = null === ee || void 0 === ee ? void 0 : ee.name) && void 0 !== le ? le : Qe) && void 0 !== je ? je : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this.editsAtSave = null, this.suggestSaveAs = !1, this.deps.onChange()
      }
      end() {
        this.epoch++, this.resetInFlight(), this.releaseAll(), this.settleOpen(new Error(le.e.coreStopped.text)), this.rejectSave(new Error(le.e.saveClosed.text)), this.lastView = null, this.deps.onChange()
      }
      afterFrame() {
        var ee, Qe, je;
        const le = this.deps.client.view(),
          Me = le !== this.lastView;
        this.lastView = le, this.opening && null !== le && le.state !== ne.nd.None && le.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, Re.h)()), this.cropAsked ? (this.cropAsked = !1, null !== le && le.state === ne.nd.Cropping ? this.cropRunning = !0 : this.cropped()) : this.cropRunning && null !== le && le.state !== ne.nd.Cropping && (this.cropRunning = !1, this.cropped()), this.seekAsked && (this.seekAsked = !1, this.settleFrames = 2), this.settleFrames > 0 && this.settleFrames--;
        const ae = 0 === this.settleFrames && 0 === (null !== (ee = null === (Qe = (je = this.deps).meshPending) || void 0 === Qe ? void 0 : Qe.call(je)) && void 0 !== ee ? ee : 0);
        this.holds.has("opening") && !this.opening && 0 === this.loadingOpens && ae && this.release("opening"), this.holds.has("seek") && ae && this.release("seek"), this.holds.has("crop") && !this.cropRunning && ae && this.release("crop");
        const Ye = this.now();
        for (const [Re, ne] of this.holds) !oe.has(Re) && Ye - ne >= re && this.release(Re);
        this.saveRefused && !this.cropping && this.saveFailed(!1), Me && this.deps.onChange()
      }
      cropped() {
        (0, Re.h)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
      }
      onFailed(ee) {
        switch (ee.reason) {
          case ne.bd.TooLarge:
            break;
          case ne.bd.Open:
          case ne.bd.NothingStaged: {
            this.opening = !1, this.release("opening");
            const Qe = (0, ae.f)(ee.version) ? le.e.replayTooOld : le.e.cantOpen;
            null === this.pendingOpen && this.deps.notify(Qe), this.settleOpen(new Error(Qe.text));
            break
          }
          case ne.bd.Crop:
            if (ee.code === ne.$c.Busy) {
              this.cropBusy();
              break
            }
            if (!this.cropping && this.saveRefused) {
              this.saveFailed(!1);
              break
            }
            this.cropAsked = !1, this.cropRunning = !1, this.release("crop"), this.deps.notify(le.e.cropFailed);
            break;
          case ne.bd.ModuleTrap:
          case ne.bd.ModuleLoad:
          case ne.bd.Port:
            this.moduleEnded(ee.reason === ne.bd.ModuleTrap ? le.e.coreStopped : le.e.cantOpen);
            break;
          case ne.bd.NotLive:
            console.warn("[bloxd-wasm-client] the core refused a recorder command in playback");
            break;
          default:
            console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${ee.reason})`), this.seekAsked = !1, this.release("seek")
        }
        this.deps.onChange()
      }
      moduleEnded(ee) {
        this.resetInFlight(), this.release("opening"), this.release("seek"), this.release("crop"), null === this.pendingOpen && this.deps.notify(ee), this.settleOpen(new Error(ee.text))
      }
      saveDone(ee) {
        const Qe = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Qe || void 0 === Qe || Qe.resolve(ee)
      }
      saveFailed(ee) {
        this.rejectSave(new Error(ee ? le.e.saveBusy.text : "The replay couldn't be saved"))
      }
      edited(ee) {
        ee && !this.cropping && (this.edits++, this.unsavedChanges = !0, this.deps.onChange())
      }
      cropBusy() {
        null !== this.pendingSave && this.saveRefused ? this.rejectSave(new Error(le.e.cropBusy.text)) : this.deps.notify(le.e.cropBusy)
      }
      resetInFlight() {
        this.opening = !1, this.seekAsked = !1, this.cropAsked = !1, this.cropRunning = !1, this.settleFrames = 0
      }
      settleOpen(ee) {
        const Qe = this.pendingOpen;
        this.pendingOpen = null, null === ee ? null === Qe || void 0 === Qe || Qe.resolve() : null === Qe || void 0 === Qe || Qe.reject(ee)
      }
      rejectSave(ee) {
        const Qe = this.pendingSave;
        this.pendingSave = null, this.saveRefused = !1, null === Qe || void 0 === Qe || Qe.reject(ee)
      }
      hold(ee) {
        const Qe = 0 === this.holds.size;
        this.holds.set(ee, this.now()), Qe && this.deps.setHoldDraws(!0)
      }
      release(ee) {
        this.holds.delete(ee) && 0 === this.holds.size && this.deps.setHoldDraws(!1)
      }
      releaseAll() {
        this.holds.size > 0 && (this.holds.clear(), this.deps.setHoldDraws(!1))
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);