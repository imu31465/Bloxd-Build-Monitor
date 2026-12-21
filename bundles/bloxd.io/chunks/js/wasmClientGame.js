export const id = 84;
export const ids = [84];
export const modules = {
  39153: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => yk,
      e: () => ck,
      i: () => Tk
    });
    var rk = jk(163);
    const Yk = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let Qk = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      wk = Yk;
    new Map, new Map, new Map;

    function Tk(kk) {
      var Rk;
      return null !== (Rk = (0, rk.b)(Qk, kk)) && void 0 !== Rk ? Rk : null
    }

    function ck(kk) {
      var Rk;
      return null !== (Rk = (0, rk.b)(wk, kk)) && void 0 !== Rk ? Rk : null
    }

    function yk(kk, Rk) {
      const jk = kk[Rk];
      return void 0 === jk || null === ("pet" === Rk ? Tk(jk) : ck(jk)) ? null : jk
    }
  },
  46392: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Qk,
      f: () => wk
    });
    var rk = jk(163),
      Yk = jk(39153);

    function Qk(kk, Rk) {
      return "pet" === kk || "aura" === kk ? (0, Yk.c)(Rk, kk) : null
    }

    function wk(kk, Rk) {
      var jk, Qk, wk;
      return null !== (jk = null !== (Qk = (0, rk.b)(kk, Rk)) && void 0 !== Qk ? Qk : null === (wk = (0, Yk.e)(Rk)) || void 0 === wk ? void 0 : wk.ownInFirstPerson) && void 0 !== jk && jk
    }
  },
  42267: (kk, Rk, jk) => {
    function rk(kk, Rk, jk, rk) {
      return !(jk && !kk.aimable) && (!Rk || kk.gun && "head" !== rk)
    }

    function Yk(kk) {
      return Math.max(.1 * kk, 1)
    }

    function Qk(kk, Rk) {
      return !kk && Rk
    }
    jk.d(Rk, {
      d: () => Qk,
      g: () => Yk,
      j: () => rk
    })
  },
  42272: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Tk,
      d: () => wk
    });
    let rk = null;
    const Yk = {
        crosshairAccuracy: [],
        turnDamageIndicators: [],
        turnSoundCues: []
      },
      Qk = {
        crosshairAccuracy: kk => {
          const Rk = Yk.crosshairAccuracy.at(-1);
          Rk ? Rk.hook(kk) : rk = kk
        },
        turnDamageIndicators: kk => {
          var Rk;
          null === (Rk = Yk.turnDamageIndicators.at(-1)) || void 0 === Rk || Rk.hook(kk)
        },
        turnSoundCues: kk => {
          var Rk;
          null === (Rk = Yk.turnSoundCues.at(-1)) || void 0 === Rk || Rk.hook(kk)
        }
      };

    function wk(kk, Rk) {
      const jk = {
          hook: Rk
        },
        wk = Yk[kk];
      if (wk.push(jk), "crosshairAccuracy" === kk && null !== rk) {
        const kk = rk;
        rk = null, Qk.crosshairAccuracy(kk)
      }
      return () => {
        const kk = wk.indexOf(jk); - 1 !== kk && wk.splice(kk, 1)
      }
    }

    function Tk() {
      return Qk
    }
  },
  39074: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Qk,
      h: () => wk,
      l: () => ck,
      n: () => yk,
      r: () => Tk
    });
    var rk = jk(117),
      Yk = jk(2385);
    const Qk = ".bloxdreplay",
      wk = "application/octet-stream";

    function Tk() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Qk}`
    }

    function ck() {
      return !(0, rk.isMobileApp)()
    }

    function yk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tk();
      return (0, Yk.c)(new Blob([kk], {
        type: wk
      }), Rk), Rk
    }
  },
  39299: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => wk,
      g: () => Qk
    });
    var rk = jk(12916);
    let Yk = {
      open: async () => {
        throw new Error(rk.b.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Qk(kk) {
      Yk = kk
    }

    function wk() {
      return Yk
    }
  },
  55196: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Qk,
      g: () => Yk
    });
    const rk = new Map;

    function Yk(kk, Rk) {
      rk.set(kk, Rk)
    }

    function Qk(kk) {
      return kk ? rk.get(kk) : void 0
    }
  },
  12916: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk,
      c: () => yk,
      f: () => Uk,
      i: () => ck
    });
    var rk = jk(29);
    const Yk = 1500,
      Qk = 1e3,
      wk = {
        recordingStarted: {
          text: "Started recording",
          type: "Success"
        },
        recordingStopped: {
          text: "Stopped recording",
          type: "Success"
        },
        recordingSaved: {
          text: "Recording saved",
          type: "Success"
        },
        clipSaved: {
          text: "Clip saved",
          type: "Success"
        },
        limitReached: {
          text: "Your recording reached its size limit, so it was saved.",
          type: "Warning"
        },
        recordingDiscarded: {
          text: "Your recording stopped and couldn't be saved.",
          type: "Error"
        },
        recordingTurnedOff: {
          text: "This game turned off recording, so your recording was discarded",
          type: "Error",
          timeoutMs: 3e3
        },
        recordingFailed: {
          text: "Your recording couldn't be saved, so try again.",
          type: "Error"
        },
        clipFailed: {
          text: "Your clip couldn't be saved, so try again.",
          type: "Error"
        },
        clipEmpty: {
          text: "Clip buffer is empty",
          type: "Error"
        },
        clippingNotOn: {
          text: "Clipping is not enabled",
          type: "Error"
        },
        disallowed: {
          text: "Recording is turned off in this game",
          type: "Error"
        },
        closeViewerFirst: {
          text: "Close Replay Mode to start recording",
          type: "Error"
        },
        appCantSave: {
          text: "Saving replays and videos isn't in the app yet, so use bloxd.io in a browser.",
          type: "Error",
          timeoutMs: 3e3
        },
        saveBusy: {
          text: "Wait for the last save to finish, then try again.",
          type: "Error"
        },
        saveClosed: {
          text: "The replay closed or changed before it was saved, so save it again.",
          type: "Error"
        },
        cantOpen: {
          text: "This replay can't be opened, so try a different file.",
          type: "Error"
        },
        replayTooOld: {
          text: "This replay was made with an older version of Bloxd and can't be opened.",
          type: "Error"
        },
        replayNotKept: {
          text: "Bloxd updated as your replay opened, so open it again.",
          type: "Error"
        },
        matchDownloading: {
          text: "Loading the match's replay",
          type: "Success",
          timeoutMs: 12e4
        },
        matchNotKept: {
          text: "This match's replay is no longer kept.",
          type: "Error"
        },
        matchDownloadFailed: {
          text: "The match's replay didn't load, so try again shortly.",
          type: "Error"
        },
        cropFailed: {
          text: "The crop didn't work, so try again.",
          type: "Error"
        },
        cropBusy: {
          text: "Wait for the crop to finish, then try again.",
          type: "Error"
        },
        viewerLoadFailed: {
          text: "The replay viewer didn't load, so try again.",
          type: "Error"
        },
        coreStopped: {
          text: "Reload the page to watch another replay.",
          type: "Error"
        }
      },
      Tk = new Set(Object.values(wk).filter((kk => "Error" === kk.type)).map((kk => kk.text)));

    function ck(kk) {
      return kk instanceof Error && Tk.has(kk.message) ? kk.message : void 0
    }

    function yk(kk) {
      rk.l.EA("hideBottomMessage", kk.text)
    }

    function Uk(kk) {
      var Rk;
      const jk = null !== (Rk = kk.timeoutMs) && void 0 !== Rk ? Rk : "Error" === kk.type ? Yk : Qk;
      rk.l.EA("showBottomMessage", {
        message: kk.text,
        timeoutLength: jk,
        type: kk.type
      })
    }
  },
  39035: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Qk,
      g: () => Yk
    });
    var rk = jk(21);

    function Yk(kk, Rk) {
      return kk && !Rk
    }

    function Qk() {
      return Yk(rk.c.get("isTouchScreen"), rk.c.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  41856: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Uk,
      g: () => Tk,
      k: () => yk,
      o: () => ck,
      p: () => Ik
    });
    var rk = jk(778),
      Yk = jk(2385),
      Qk = jk(7802);
    class wk {
      constructor(kk, Rk) {
        this.width = kk, this.capacity = Rk, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(kk * Rk)
      }
      push(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const jk = this.data,
          rk = this.next * this.width;
        for (let Yk = 0; Yk < this.width; Yk++) jk[rk + Yk] = kk[Rk + Yk];
        this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
      }
      rows() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
        const jk = [],
          rk = (this.next - this.size + this.capacity) % this.capacity;
        for (let Yk = 0; Yk < this.size; Yk++) {
          const Qk = (rk + Yk) % this.capacity * this.width;
          this.data[Qk + kk] >= Rk && jk.push(Array.from(this.data.subarray(Qk, Qk + this.width)))
        }
        return jk
      }
      lines() {
        return this.rows().map((kk => kk.join(",")))
      }
    }
    const Tk = 16,
      ck = {
        idle: 0,
        DA: 1,
        Ajk: 2,
        Cjk: 3,
        TE: 4
      },
      yk = {
        none: 0,
        skipped: 1,
        paced: 2,
        drawn: 3
      },
      Uk = {
        lockGained: 1,
        lockLost: 2,
        lockError: 3,
        visible: 4,
        hidden: 5,
        focus: 6,
        blur: 7,
        jsClient: 8,
        wasmClient: 9,
        droppedCopies: 10,
        stepsLost: 11,
        cameraSetsLost: 12
      },
      Ak = 12e3,
      Ck = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
      Ek = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
      Gk = ["nowMs", "dtMs", "heading", "pitch", "kind"],
      Lk = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
      Dk = ["nowMs", "change", "count"];

    function bk(kk) {
      return "js" === kk ? Uk.jsClient : Uk.wasmClient
    }
    class Bk {
      constructor() {
        this.steps = new wk(Tk, Ak), this.events = new wk(Ek.length, Ak), this.frames = new wk(Gk.length, Ak), this.cameraSets = new wk(Qk.d, 256), this.changes = new wk(Dk.length, 256)
      }
    }
    const Ik = new class {
      constructor() {
        this.rings = null, this.sample = new Float64Array(Ek.length), this.startedClient = null, this.startedAtMs = 0
      }
      get client() {
        return this.startedClient
      }
      start(kk, Rk) {
        this.startedClient = kk, this.startedAtMs = performance.now(), null !== this.rings ? this.change(bk(kk)) : Rk && this.allocate()
      }
      lockGained() {
        this.allocate(), this.change(Uk.lockGained)
      }
      allocate() {
        null === this.rings && (this.rings = new Bk, null !== this.startedClient && this.changeAt(this.startedAtMs, bk(this.startedClient), 1))
      }
      step(kk, Rk) {
        var jk;
        kk[Rk + 6] !== ck.TE && (null === (jk = this.rings) || void 0 === jk || jk.steps.push(kk, Rk))
      }
      cameraSet(kk, Rk) {
        var jk;
        null === (jk = this.rings) || void 0 === jk || jk.cameraSets.push(kk, Rk)
      }
      mouseMove(kk, Rk) {
        const jk = this.rings;
        if (null === jk) return;
        const rk = this.sample;
        rk[0] = kk.timeStamp, rk[1] = performance.now(), rk[2] = kk.movementX, rk[3] = kk.movementY, rk[4] = Rk ? 1 : 0, jk.events.push(rk)
      }
      frame(kk, Rk, jk, rk) {
        const Yk = this.rings;
        if (null === Yk || rk === yk.none) return;
        const Qk = this.sample;
        Qk[0] = performance.now(), Qk[1] = kk, Qk[2] = Rk, Qk[3] = jk, Qk[4] = rk, Yk.frames.push(Qk)
      }
      change(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.changeAt(performance.now(), kk, Rk)
      }
      changeAt(kk, Rk, jk) {
        const rk = this.rings;
        if (null === rk) return;
        const Yk = this.sample;
        Yk[0] = kk, Yk[1] = Rk, Yk[2] = jk, rk.changes.push(Yk)
      }
      dumpText() {
        var kk, Rk;
        const jk = this.rings;
        return [`look records (${this.startedClient}): ${Ck.join(",")}`, ...null !== (kk = null === jk || void 0 === jk ? void 0 : jk.steps.lines()) && void 0 !== kk ? kk : [], `mousemove events: ${Ek.join(",")}`, ...null !== (Rk = null === jk || void 0 === jk ? void 0 : jk.events.lines()) && void 0 !== Rk ? Rk : []].join("\n")
      }
      toJson(kk, Rk) {
        var jk;
        const Yk = kk - 6e4,
          Qk = this.rings,
          wk = function(kk, Rk) {
            var jk;
            let rk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Qk = null !== (jk = null === kk || void 0 === kk ? void 0 : kk.rows(rk, Yk)) && void 0 !== jk ? jk : [];
            return {
              columns: Rk,
              fromMs: 0 === Qk.length ? null : Qk[0][rk],
              rows: Qk
            }
          };
        return {
          version: rk.d,
          client: null !== (jk = this.startedClient) && void 0 !== jk ? jk : "not started",
          savedAt: (new Date).toISOString(),
          savedAtMs: kk,
          keptMs: 6e4,
          page: window.location.href,
          userAgent: navigator.userAgent,
          devicePixelRatio: window.devicePixelRatio,
          screen: {
            width: window.screen.width,
            height: window.screen.height
          },
          jE: null !== document.pointerLockElement,
          visibility: document.visibilityState,
          ...Rk,
          outcomes: ck,
          frameKinds: yk,
          changes: Uk,
          lookSteps: wk(null === Qk || void 0 === Qk ? void 0 : Qk.steps, Ck),
          mouseMoves: wk(null === Qk || void 0 === Qk ? void 0 : Qk.events, Ek, 1),
          frames: wk(null === Qk || void 0 === Qk ? void 0 : Qk.frames, Gk),
          cameraSets: wk(null === Qk || void 0 === Qk ? void 0 : Qk.cameraSets, Lk),
          pageChanges: wk(null === Qk || void 0 === Qk ? void 0 : Qk.changes, Dk)
        }
      }
      save(kk) {
        const Rk = JSON.stringify(this.toJson(performance.now(), kk));
        (0, Yk.c)(new Blob([Rk], {
          type: "application/json"
        }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
      }
    }
  },
  46387: (kk, Rk, jk) => {
    function rk(kk) {
      switch (kk.kind) {
        case void 0:
        case "flatEmissive":
          return !1;
        case "chevronPath":
        case "furnaceFire":
          return !0
      }
    }
    jk.d(Rk, {
      b: () => Qk,
      d: () => wk,
      f: () => Yk,
      j: () => rk
    });
    const Yk = 8,
      Qk = 4,
      wk = 3
  },
  12951: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk
    });
    var rk = jk(21),
      Yk = jk(1175),
      Qk = jk(117);

    function wk() {
      const kk = rk.c.get("clientEscMenuOptions");
      return rk.c.get("isTouchScreen") || (0, Qk.isMobile)() ? (0, Yk.t)(kk) : kk.mouseSensitivity
    }
  },
  12784: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Yk,
      e: () => wk,
      g: () => Tk,
      h: () => ck
    });
    var rk = jk(29);
    const Yk = "touchSprintChanged";
    let Qk = !0;

    function wk() {
      return Qk
    }

    function Tk(kk) {
      kk !== Qk && (Qk = kk, rk.l.EA(Yk, kk))
    }

    function ck(kk, Rk) {
      return null !== kk && null !== Rk && kk > Rk
    }
  },
  55194: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => rk,
      g: () => Yk
    });
    const rk = ["recording", "freecam", "keyframe"];

    function Yk() {
      const kk = crypto.getRandomValues(new Uint32Array(2));
      return BigInt(kk[1]) << 32n | BigInt(kk[0])
    }
  },
  43879: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => yk,
      g: () => ck,
      k: () => Tk
    });
    var rk = jk(1593),
      Yk = jk(43858);
    const Qk = new TextDecoder,
      wk = new TextEncoder;

    function Tk(kk, Rk) {
      const jk = kk.queries.entityName(Rk);
      if (jk === Yk.Sc) return;
      const wk = kk.memoryData(kk.scratch(), 4 + jk, 4, "entity_name's answer");
      if (!wk) return;
      const Tk = wk.getUint32(0, !0),
        ck = Qk.decode(new Uint8Array(wk.buffer, wk.byteOffset + 4, jk));
      return (0, rk.d)(ck, !1, Tk === Yk.le ? null : Tk)
    }

    function ck(kk, Rk, jk) {
      const rk = wk.encode(jk);
      if (rk.length > Yk.Fb) return !1;
      const Qk = kk.memoryView(Uint8Array, kk.scratch(), rk.length, "has_effect's name");
      return !!Qk && (Qk.set(rk), 1 === kk.queries.hasEffect(Rk, rk.length))
    }

    function yk(kk, Rk, jk, rk) {
      const wk = kk.queries.blockData(Rk, jk, rk);
      if (wk === Yk.Sc) return;
      const Tk = kk.memoryView(Uint8Array, kk.scratch(), wk, "block_data's answer");
      return Tk ? JSON.parse(Qk.decode(Tk)) : void 0
    }
  },
  39019: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Tk,
      g: () => ck
    });
    var rk = jk(21);
    const Yk = 24,
      Qk = "farNametags",
      wk = 1e5;

    function Tk() {
      var kk;
      return null === (kk = rk.c.get("showDistantNametags")) || void 0 === kk || kk
    }

    function ck() {
      var kk;
      return null !== (kk = function() {
        const kk = new URLSearchParams(window.location.search).get(Qk),
          Rk = null === kk || "" === kk ? NaN : Number(kk);
        return Number.isFinite(Rk) && Rk >= 0 ? Math.min(Rk, wk) : null
      }()) && void 0 !== kk ? kk : Tk() ? 0 : Yk
    }
  },
  46384: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      blockIdOf: () => DC,
      clearWasmCameraScreen: () => Fw,
      creativeItemIds: () => BQ.creativeItemIds,
      decodeMapSettings: () => IC,
      drainTextRerasters: () => aU.c,
      enchantmentPerksOf: () => BQ.enchantmentPerksOf,
      endGameHost: () => HC,
      followCursorAim: () => BC,
      followMenuPrefs: () => ZT,
      loadAudio: () => KC,
      loadClientGame: () => nC,
      loadTextIcons: () => aU.g,
      rasterText: () => KU.d,
      readBoardToEdit: () => LC,
      readDrawCensus: () => dC.h,
      setTextHost: () => aU.n,
      setTextLocalPlayer: () => aU.r,
      showInCreativeInvenOf: () => BQ.showInCreativeInvenOf,
      startGameHost: () => FC,
      startShellAnalytics: () => OA,
      startSkyFeed: () => YA,
      textChanged: () => aU.x,
      warmText: () => KU.h,
      wasmCameraScreen: () => zw,
      watchTouchWalkKeys: () => EC
    });
    jk(42018);
    var rk = jk(1386),
      Yk = jk(42357),
      Qk = jk(472);
    const wk = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", "secretSanta", "shooting", "skyIslands", "skyblock", "snowballForts", "tsunami"]);
    var Tk = jk(29),
      ck = jk(6419),
      yk = jk(42354),
      Uk = jk(1650),
      Ak = jk(768),
      Ck = jk(45401),
      Ek = jk(7800),
      Gk = jk(41673),
      Lk = jk(43858);
    const Dk = Lk.Lb / 4,
      bk = Lk.n.PlaySound,
      Bk = Lk.n.SoundReset,
      Ik = Ek.R.ReplayFailed,
      dk = Ek.R.RecorderEvent;
    class lk {
      constructor(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.core = kk, this.memory = Rk, this.audio = jk, this.serverIds = new Int32Array(256).fill(Lk.kd), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.view = new DataView(new ArrayBuffer(Lk.s.BYTES)), this.renderPtr = 0, this.capacity = 0, this.renderCapacity = 0, this.render = new Float32Array(0), this.visPtr = 0, this.vis = new Uint8Array(0), this.renderBuffer = null, this.eventsBuffer = null, this.eventsPtr = 0, this.eventsLen = 0, this.events = new DataView(new ArrayBuffer(0)), this.audioView = null, this.scratchPtr = -1, this.scratchView = null, this.corruption = null, this.replay = null, this.queries = new Lk._(kk, (() => {
          this.scratchPtr = -1, this.ensureViews()
        }))
      }
      scratch() {
        return this.scratchPtr < 0 && (this.scratchPtr = this.core.CRk(), this.ensureViews()), this.scratchPtr
      }
      eventBytes(kk, Rk) {
        const jk = this.eventView();
        return new Uint8Array(jk.buffer, jk.byteOffset + kk, Rk)
      }
      get apiView() {
        return this.ensureViews(), this.view
      }
      ensureViews() {
        this.memory().buffer !== this.buffer && this.reView()
      }
      get localId() {
        return Lk.s.localId(this.apiView, 0)
      }
      localDeaths() {
        return Lk.s.localDeaths(this.apiView, 0)
      }
      rereadDirectory() {
        const kk = this.apiView,
          Rk = Lk.s.entRenderPtr(kk, 0),
          jk = Lk.s.entVisPtr(kk, 0),
          rk = Lk.s.entCapacity(kk, 0);
        if (Rk !== this.renderPtr || jk !== this.visPtr || rk !== this.capacity || this.renderBuffer !== this.buffer) {
          this.renderPtr = Rk, this.visPtr = jk, this.capacity = rk, this.renderBuffer = this.buffer;
          const kk = this.memoryView(Float32Array, Rk, rk * Dk, "the render array"),
            Yk = this.memoryView(Uint8Array, jk, rk, "the visibility array");
          this.renderCapacity = kk && Yk ? rk : 0, this.render = kk && Yk ? kk : new Float32Array(0), this.vis = kk && Yk ? Yk : new Uint8Array(0)
        }
      }
      memoryView(kk, Rk, jk, rk) {
        try {
          return (0, Gk.p)(kk, this.memory().buffer, Rk, jk, rk)
        } catch (Yk) {
          return this.keepCorruption(Yk), null
        }
      }
      memoryData(kk, Rk, jk, rk) {
        try {
          return (0, Gk.g)(this.memory().buffer, kk, Rk, jk, rk)
        } catch (Yk) {
          return this.keepCorruption(Yk), null
        }
      }
      scratchData(kk, Rk) {
        const jk = this.scratch(),
          rk = this.scratchView;
        return (null === rk || void 0 === rk ? void 0 : rk.buffer) === this.memory().buffer && rk.byteOffset === jk && rk.byteLength >= kk ? rk : (this.scratchView = this.memoryData(jk, kk, 8, Rk), this.scratchView)
      }
      reportCorruption(kk) {
        this.keepCorruption(new Gk.e(kk))
      }
      keepCorruption(kk) {
        if (!(kk instanceof Gk.e)) throw kk;
        this.corruption ??= kk
      }
      throwCorruption() {
        if (this.corruption) throw this.corruption
      }
      walk(kk, Rk, jk) {
        this.rereadDirectory(), this.throwCorruption();
        const {
          ptr: rk,
          len: Yk
        } = kk;
        this.eventsPtr = rk, this.eventsLen = Yk, this.eventsBuffer = null;
        const Qk = this.eventView();
        for (let yk = 0; yk < Yk;) {
          const kk = Qk.getUint32(yk, !0),
            jk = 65535 & kk,
            rk = kk >>> 16,
            Yk = yk + Ek.Q;
          if (jk === Lk.n.EntitySpawned) {
            var wk;
            if (rk !== Lk.Tb.BYTES) throw ak(jk, yk, rk);
            const kk = Lk.Tb.serverId(Qk, Yk);
            this.spawned(kk, Lk.Tb.index(Qk, Yk), Lk.Tb.kind(Qk, Yk)), null === (wk = Rk.entityAdded) || void 0 === wk || wk.call(Rk, kk)
          } else if ((jk === Lk.n.ChunkSlot || jk === Lk.n.EntityInfoChanged) && !(0, Lk.Ge)(jk, Qk, Yk, rk, Rk)) throw ak(jk, yk, rk);
          yk = Yk + (0, Ek.te)(rk)
        }
        try {
          var Tk;
          null === (Tk = Rk.afterPrescan) || void 0 === Tk || Tk.call(Rk), this.throwCorruption(), !jk() && this.dispatch(kk, Rk, jk) && (this.throwCorruption(), this.applyListener(), Rk.afterWalk(kk.kind)), this.throwCorruption()
        } catch (ck) {
          throw ck instanceof Gk.e && (this.corruption ??= ck), ck
        } finally {
          jk() || null !== this.corruption || this.applyDespawns(Yk, Rk)
        }
      }
      applyDespawns(kk, Rk) {
        const jk = this.eventView();
        for (let Yk = 0; Yk < kk;) {
          const kk = jk.getUint32(Yk, !0),
            Qk = Yk + Ek.Q;
          if ((65535 & kk) === Lk.n.EntityDespawned && kk >>> 16 === Lk.Tb.BYTES) {
            const kk = Lk.Tb.serverId(jk, Qk);
            var rk;
            if (this.despawned(kk, Lk.Tb.index(jk, Qk))) null === (rk = Rk.entityRemoved) || void 0 === rk || rk.call(Rk, kk)
          }
          Yk = Qk + (0, Ek.te)(kk >>> 16)
        }
        this.rereadDirectory()
      }
      dispatch(kk, Rk, jk) {
        const {
          len: rk,
          net: Yk,
          netOffsets: Qk
        } = kk;
        let wk = this.eventView(),
          Tk = 0;
        for (let qk = 0; qk < rk;) {
          const kk = wk.getUint32(qk, !0),
            rk = 65535 & kk,
            nk = kk >>> 16,
            pk = qk + Ek.Q;
          let zk = !1;
          if (Tk < Yk.length && Qk[Tk] === qk) Rk.netEvent(Yk[Tk]), Tk++, zk = !0;
          else if (rk === Ek.R.LocalPlayerBound) {
            var ck;
            if (nk !== Ek.Db) throw ak(rk, qk, nk);
            null === (ck = Rk.localPlayerBound) || void 0 === ck || ck.call(Rk, wk.getInt32(pk, !0)), zk = !0
          } else if (rk === Ek.R.LocalHurt) {
            var yk;
            if (nk !== Ek.Cb) throw ak(rk, qk, nk);
            null === (yk = Rk.localHurt) || void 0 === yk || yk.call(Rk, wk.getInt32(pk, !0), wk.getFloat32(pk + 4, !0), wk.getUint32(pk + 8, !0)), zk = !0
          } else if (rk === Ek.R.AttackHit) {
            var Uk;
            if (nk !== Ek.c) throw ak(rk, qk, nk);
            const kk = wk.getFloat32(pk, !0),
              jk = wk.getFloat32(pk + 4, !0),
              Yk = wk.getFloat32(pk + 8, !0),
              Qk = wk.getUint32(pk + 12, !0);
            null === (Uk = Rk.attackHit) || void 0 === Uk || Uk.call(Rk, kk, jk, Yk, 0 !== (Qk & Ek.i.Crit), 0 !== (Qk & Ek.i.HitSelf))
          } else if (rk === Ek.R.PhysicsType) {
            var Ak;
            if (nk !== Ek.fc) throw ak(rk, qk, nk);
            null === (Ak = Rk.physicsType) || void 0 === Ak || Ak.call(Rk, wk.getUint32(pk, !0), wk.getInt32(pk + 4, !0)), zk = !0
          } else if (rk === Ek.R.VehicleEffect) {
            var Ck;
            const kk = Kk(wk, pk, nk);
            if (null === kk) throw ak(rk, qk, nk);
            null === (Ck = Rk.vehicleEffect) || void 0 === Ck || Ck.call(Rk, kk.op, kk.name, kk.icon, kk.level, kk.durationMs), zk = !0
          } else if (rk === Ek.R.ZoomChanged) {
            var Gk;
            if (nk !== Ek.Zd) throw ak(rk, qk, nk);
            null === (Gk = Rk.zoomChanged) || void 0 === Gk || Gk.call(Rk, wk.getFloat32(pk, !0), wk.getUint8(pk + 4)), zk = !0
          } else if (rk === Ek.R.ZoomDisabled) {
            var Dk;
            if (0 !== nk) throw ak(rk, qk, nk);
            null === (Dk = Rk.zoomDisabled) || void 0 === Dk || Dk.call(Rk), zk = !0
          } else if (rk === Ek.R.BhopDisabled) {
            var lk;
            if (0 !== nk) throw ak(rk, qk, nk);
            null === (lk = Rk.bhopDisabled) || void 0 === lk || lk.call(Rk), zk = !0
          } else if (rk === Ek.R.GameCamera) {
            var Sk;
            null === (Sk = Rk.gameCamera) || void 0 === Sk || Sk.call(Rk, new Uint8Array(wk.buffer, wk.byteOffset + pk, nk).slice()), zk = !0
          } else if (rk === Lk.n.ChunkSlot || rk === Lk.n.EntityInfoChanged);
          else if (rk >= bk && rk <= Bk) {
            if (this.audio && !this.audio.onAudioEvent(rk, wk, pk, nk)) throw ak(rk, qk, nk)
          } else if (rk >= Ik && rk <= dk) {
            if (this.replay) {
              if (!this.replay.onReplayEvent(rk, wk, pk, nk)) throw ak(rk, qk, nk);
              zk = !0
            }
          } else if (rk >= Lk.Fd && rk <= Lk.Hd && rk !== Ek.R.EnvLighting) {
            if (!(0, Lk.Ge)(rk, wk, pk, nk, Rk)) throw ak(rk, qk, nk);
            zk = !0
          }
          if (zk) {
            if (jk()) return !1;
            wk = this.eventView()
          }
          qk = pk + (0, Ek.te)(nk)
        }
        return !jk()
      }
      applyListener() {
        var kk;
        if (!this.audio) return;
        const Rk = Lk.s.audioViewPtr(this.apiView, 0),
          jk = this.memory().buffer;
        let rk = this.audioView;
        (null === (kk = rk) || void 0 === kk ? void 0 : kk.buffer) === jk && rk.byteOffset === Rk || (rk = (0, Gk.g)(jk, Rk, Lk.u.BYTES, 8, "the audio view"), this.audioView = rk), rk && this.audio.applyListener(rk)
      }
      indexOf(kk) {
        return this.indexById.get("number" === typeof kk ? kk : +kk)
      }
      isLocal(kk) {
        return kk !== Lk.kd && kk === Lk.s.localId(this.apiView, 0)
      }
      kS(kk) {
        const Rk = [0, 0, 0];
        return this.readPosition("number" === typeof kk ? kk : +kk, Rk) ? Rk : null
      }
      readPosition(kk, Rk) {
        const jk = this.apiView;
        if (void 0 !== this.indexById.get(kk) && this.isLocal(kk)) {
          for (let kk = 0; kk < 3; kk++) Rk[kk] = Lk.s.localPos(jk, 0, kk);
          return !0
        }
        return this.readDrawnPosition(kk, Rk)
      }
      readDrawnPosition(kk, Rk) {
        const jk = this.apiView,
          rk = this.indexById.get(kk);
        if (void 0 === rk || rk >= this.renderCapacity) return Rk[0] = Rk[1] = Rk[2] = NaN, !1;
        const Yk = rk * Dk;
        for (let Qk = 0; Qk < 3; Qk++) Rk[Qk] = this.render[Yk + Qk] + Lk.s.origin(jk, 0, Qk);
        return !0
      }
      checkValid(kk) {
        return void 0 !== this.indexOf(kk)
      }
      isAlive(kk) {
        const Rk = this.indexOf(kk);
        if (void 0 === Rk) return null;
        if (this.ensureViews(), Rk >= this.renderCapacity) return null;
        const jk = this.vis[Rk];
        return 0 === jk ? null : 0 !== (jk & Lk.De.Alive)
      }
      getEntityType(kk) {
        const Rk = this.indexOf(kk);
        return void 0 === Rk ? this.isLocal("number" === typeof kk ? kk : +kk) ? "Player" : null : qk(this.kinds[Rk])
      }
      spawned(kk, Rk, jk) {
        if (Rk >= 1048576) throw new Gk.e(`entity ${kk} spawned at index ${Rk}`);
        this.ensureIndex(Rk), this.serverIds[Rk] === kk && null !== this.idStr[Rk] || (this.idStr[Rk] = String(kk)), this.serverIds[Rk] = kk, this.kinds[Rk] = jk, this.indexById.set(kk, Rk)
      }
      despawned(kk, Rk) {
        let jk = !1;
        return this.indexById.get(kk) === Rk && (this.indexById.delete(kk), jk = !0), Rk < this.serverIds.length && this.serverIds[Rk] === kk && (this.serverIds[Rk] = Lk.kd, this.kinds[Rk] = 0, this.idStr[Rk] = null), jk
      }
      ensureIndex(kk) {
        const Rk = this.serverIds.length;
        if (kk < Rk) return;
        let jk = 2 * Rk;
        for (; jk <= kk;) jk *= 2;
        const rk = new Int32Array(jk).fill(Lk.kd);
        rk.set(this.serverIds), this.serverIds = rk;
        const Yk = new Uint16Array(jk);
        Yk.set(this.kinds), this.kinds = Yk;
        for (let Qk = Rk; Qk < jk; Qk++) this.idStr.push(null)
      }
      eventView() {
        const kk = this.memory().buffer;
        return kk !== this.eventsBuffer && (this.eventsBuffer = kk, this.events = new DataView(kk, this.eventsPtr, this.eventsLen)), this.events
      }
      reView() {
        const kk = this.memory().buffer;
        this.buffer = kk, this.viewPtr < 0 && (this.viewPtr = this.core.wkk()), this.view = new DataView(kk, this.viewPtr, Lk.s.BYTES), this.rereadDirectory()
      }
    }

    function Sk(kk) {
      return kk >>> Lk.b === Lk.q.Item
    }

    function qk(kk) {
      var Rk, jk;
      const rk = kk & Lk.e;
      switch (kk >>> Lk.b) {
        case Lk.q.Lifeform:
          return null !== (Rk = Ak.h[rk]) && void 0 !== Rk ? Rk : null;
        case Lk.q.Throwable:
          return null !== (jk = Ck.h[rk]) && void 0 !== jk ? jk : null;
        case Lk.q.Mesh:
          return "Mesh";
        case Lk.q.Audio:
          return "AudioEntity";
        case Lk.q.Item:
          return "Item";
        default:
          return null
      }
    }
    const nk = new TextDecoder;

    function Kk(kk, Rk, jk) {
      if (jk < Ek.Cd.HEAD_BYTES) return null;
      const rk = kk.getUint32(Rk, !0),
        Yk = kk.getUint32(Rk + 20, !0),
        Qk = kk.getUint32(Rk + 24, !0),
        wk = Ek.Cd.HEAD_BYTES + (0, Ek.te)(Yk);
      if (rk !== Ek.Cd.UPDATE && rk !== Ek.Cd.REMOVE || Yk > jk || wk + Qk > jk) return null;
      const Tk = (jk, rk) => nk.decode(new Uint8Array(kk.buffer, kk.byteOffset + Rk + jk, rk)),
        ck = kk.getFloat64(Rk + 12, !0);
      return {
        op: rk,
        level: kk.getFloat64(Rk + 4, !0),
        durationMs: Number.isNaN(ck) ? null : ck,
        name: Tk(Ek.Cd.HEAD_BYTES, Yk),
        icon: Tk(wk, Qk)
      }
    }

    function ak(kk, Rk, jk) {
      return new Gk.e(`event ${kk} at ${Rk} of ${jk} bytes`)
    }
    var pk = jk(9500),
      zk = jk(446);
    var Fk = jk(5853),
      Hk = jk(42379),
      Zk = jk(2623),
      tk = jk(12591),
      Xk = jk(44235),
      xk = jk(2567),
      Jk = jk(42283);
    const Nk = ["linear", "easeIn", "easeOut", "easeInOut"],
      vk = ["feet", "eye"],
      fk = ["movement", "camera", "cursor"],
      ik = ["targets", "playerFacing", "blendInMs", "blendEasing", "transition", "letterbox", "hideHud"];

    function Vk(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      if (kk === Rk || Number.isNaN(kk) && Number.isNaN(Rk)) return !0;
      if ("object" !== typeof kk || "object" !== typeof Rk || null === kk || null === Rk || Array.isArray(kk) !== Array.isArray(Rk)) return !1;
      const rk = kk,
        Yk = Rk;
      for (const Qk of new Set([...Object.keys(rk), ...Object.keys(Yk)]))
        if (!jk.includes(Qk) && !Vk(rk[Qk], Yk[Qk])) return !1;
      return !0
    }
    const sk = 1e4,
      uk = 10,
      Pk = 120,
      mk = 128,
      hk = 5e3,
      gk = 1e4,
      ek = 5e3,
      Wk = 200,
      Ok = 333,
      Mk = 180,
      kR = 64,
      RR = 6e5,
      jR = 64,
      rR = 128,
      YR = 360,
      QR = 90,
      wR = 1e6,
      TR = 1e-6,
      cR = -1,
      yR = 2,
      UR = "#000000";
    var AR = jk(42571);

    function CR(kk, Rk, jk, rk) {
      if (!(rk > 0)) return Rk;
      const Yk = Rk > kk ? Math.min(Rk, kk + jk / rk) : Math.max(Rk, kk - jk / rk);
      return Math.abs(Rk - Yk) < 1e-9 ? Rk : Yk
    }
    class ER {
      constructor() {
        this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.xJ = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
          colour: UR,
          alpha: 0
        }
      }
      getScreen() {
        return this.screen
      }
      fadeOut(kk) {
        !this.isGoingOut() && this.sinceTurnMs < Ok ? this.waiting = {
          turn: "out",
          transition: kk
        } : (this.waiting = null, this.startOut(kk))
      }
      fadeIn(kk) {
        this.isGoingOut() ? this.sinceTurnMs < Ok ? this.waiting = {
          turn: "in",
          minMs: kk
        } : (this.waiting = null, this.startIn(kk)) : this.waiting = null
      }
      advance(kk) {
        const Rk = this.waiting;
        if (null === Rk) return this.step(kk);
        const jk = Ok - this.sinceTurnMs;
        if (jk > kk) return this.step(kk);
        const rk = this.step(jk);
        return this.waiting = null, "out" === Rk.turn ? this.startOut(Rk.transition) : this.startIn(Rk.minMs), this.step(kk - jk) || rk
      }
      isGoingOut() {
        return "out" === this.phase || "hold" === this.phase
      }
      startOut(kk) {
        ("in" === this.phase || null === this.phase && this.clearMs < Ok) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = kk.colour), this.outMs = kk.outMs, this.holdMs = kk.holdMs, this.inMs = kk.inMs
      }
      startIn(kk) {
        this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(kk, this.inMs)
      }
      step(kk) {
        const Rk = this.screen;
        this.sinceTurnMs += kk, null === this.phase && (this.clearMs += kk);
        let jk = !1,
          rk = kk;
        if ("out" === this.phase) {
          const Yk = (1 - Rk.alpha) * this.outMs;
          if (Rk.alpha = CR(Rk.alpha, 1, kk, this.outMs), Rk.alpha < 1) return !1;
          this.phase = "hold", this.xJ = 0, rk = Math.max(0, kk - Yk), jk = !0
        }
        let Yk = kk;
        if ("hold" === this.phase) {
          this.xJ += rk;
          const kk = Math.min(this.xJ - this.holdMs, this.sinceTurnMs - Ok);
          if (kk < 0 || jk) return jk;
          this.phase = "in", this.sinceTurnMs = kk, Yk = kk
        }
        return "in" === this.phase && (Rk.alpha = CR(Rk.alpha, 0, Yk, this.inMs), Rk.alpha <= 0 && (this.phase = null, this.clearMs = 0)), jk
      }
    }
    const GR = {
      KJ: 0,
      HJ: 0
    };

    function LR(kk, Rk) {
      return Rk[0] = kk[0], Rk[1] = kk[1], Rk[2] = kk[2], Rk
    }

    function DR(kk, Rk) {
      return LR(kk.position, Rk.position), Rk.heading = kk.heading, Rk.pitch = kk.pitch, Rk.fov = kk.fov, Rk
    }

    function bR(kk, Rk) {
      return Array.isArray(kk) && kk.length === Rk && kk.every(Number.isFinite)
    }

    function BR(kk) {
      return bR(kk.position, 3) && Number.isFinite(kk.heading) && Number.isFinite(kk.pitch) && Number.isFinite(kk.fov)
    }
    const IR = Nk,
      dR = fk,
      lR = vk;

    function SR(kk, Rk, jk, rk) {
      return Number.isFinite(kk) ? Math.min(jk, Math.max(Rk, kk)) : rk
    }

    function qR(kk, Rk, jk) {
      return void 0 !== kk && Number.isFinite(kk) ? Math.min(jk, Math.max(Rk, kk)) : void 0
    }

    function nR(kk) {
      const Rk = wR;
      return [Math.min(Rk, Math.max(-Rk, kk[0])), Math.min(Rk, Math.max(-Rk, kk[1])), Math.min(Rk, Math.max(-Rk, kk[2]))]
    }

    function KR(kk) {
      return "string" === typeof kk ? kk : bR(kk, 3) ? nR(kk) : void 0
    }
    const aR = new RegExp("^-[1-9][0-9]*$");

    function pR(kk) {
      return "string" === typeof kk && aR.test(kk)
    }

    function zR(kk) {
      const Rk = [];
      if (!Array.isArray(kk)) return Rk;
      for (const jk of kk.slice(0, jR)) {
        const kk = KR(jk);
        void 0 === kk || "string" === typeof kk && !pR(kk) || Rk.push(kk)
      }
      return Rk
    }

    function FR(kk) {
      if (!bR(kk, 3)) return;
      const Rk = Math.max(Math.abs(kk[0]), Math.abs(kk[1]), Math.abs(kk[2])),
        jk = Math.hypot(kk[0] / Rk, kk[1] / Rk, kk[2] / Rk);
      return 0 === Rk || Rk * jk < TR ? void 0 : [kk[0] / Rk / jk, kk[1] / Rk / jk, kk[2] / Rk / jk]
    }

    function HR(kk) {
      if (void 0 !== kk) return "string" === typeof kk ? IR.includes(kk) ? kk : void 0 : bR(kk, 4) ? [SR(kk[0], 0, 1, 0), SR(kk[1], cR, yR, 0), SR(kk[2], 0, 1, 1), SR(kk[3], cR, yR, 1)] : "linear"
    }

    function ZR(kk) {
      if (kk) return {
        maxYaw: SR(kk.maxYaw, 0, Mk, 0),
        maxPitch: SR(kk.maxPitch, 0, Mk, 0),
        returnMs: qR(kk.returnMs, 0, gk)
      }
    }
    const oR = new RegExp("^#[0-9a-fA-F]{6}$");

    function tR(kk) {
      var Rk;
      if ("object" !== typeof kk || null === kk) return;
      const jk = ek,
        rk = Wk;
      return {
        colour: "string" === typeof kk.colour && oR.test(kk.colour) ? kk.colour : UR,
        outMs: SR(kk.outMs, rk, jk, rk),
        holdMs: SR(null !== (Rk = kk.holdMs) && void 0 !== Rk ? Rk : 0, 0, jk, 0),
        inMs: SR(kk.inMs, rk, jk, rk)
      }
    }

    function XR(kk) {
      return !0 === kk || void 0
    }

    function xR(kk) {
      if ("object" !== typeof kk || null === kk) return !1;
      const Rk = kk.lookAt;
      return Number.isFinite(kk.timeMs) && bR(kk.position, 3) && (void 0 === Rk || "string" === typeof Rk || bR(Rk, 3))
    }

    function JR(kk) {
      return {
        ...kk,
        timeMs: SR(kk.timeMs, 0, RR, 0),
        position: nR(kk.position),
        lookAt: KR(kk.lookAt),
        lookDirection: FR(kk.lookDirection),
        fov: qR(kk.fov, uk, Pk),
        easing: HR(kk.easing)
      }
    }

    function NR(kk) {
      const Rk = [];
      if (!Array.isArray(kk)) return Rk;
      for (const jk of kk.slice(0, kR)) {
        if (!xR(jk)) continue;
        const kk = JR(jk);
        (0 === Rk.length || kk.timeMs > Rk[Rk.length - 1].timeMs) && Rk.push(kk)
      }
      return Rk
    }
    var vR = jk(42573),
      fR = jk(42090);

    function iR(kk, Rk) {
      for (let jk = 0; jk < Rk.length; jk++) Rk[jk] = kk[jk]
    }

    function VR(kk, Rk) {
      var jk;
      return null !== (jk = kk.fov) && void 0 !== jk ? jk : Rk.getDefaultFov()
    }

    function sR(kk, Rk, jk, rk, Yk) {
      const Qk = 2 / rk,
        wk = Math.exp(-Qk * Yk);
      for (let Tk = 0; Tk < kk.length; Tk++) {
        const rk = kk[Tk] - jk[Tk],
          ck = (Rk[Tk] + Qk * rk) * Yk;
        kk[Tk] = jk[Tk] + (rk + ck) * wk, Rk[Tk] = (Rk[Tk] - Qk * ck) * wk
      }
    }
    class uR {
      constructor(kk, Rk, jk, rk) {
        var Yk, Qk, wk, Tk, ck;
        this.settings = kk, this.uA = Rk, this.targets = jk, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.RD = [0, 0, 0, 0, 0, 0], this.started = !1, this.angles = {
          heading: 0,
          pitch: 0
        }, this.points = [], this.forward = [0, 0, 0], this.base = {
          heading: (0, Jk.z)((0, xk.j)(null !== (Yk = kk.viewHeading) && void 0 !== Yk ? Yk : 0)),
          pitch: (0, Jk.l)((0, xk.j)(null !== (Qk = kk.viewElevation) && void 0 !== Qk ? Qk : 45))
        }, this.closestDistance = null !== (wk = kk.closestDistance) && void 0 !== wk ? wk : Math.min(6, null !== (Tk = kk.furthestDistance) && void 0 !== Tk ? Tk : 1 / 0), this.furthestDistance = null !== (ck = kk.furthestDistance) && void 0 !== ck ? ck : Math.max(64, this.closestDistance);
        const yk = (0, Jk.j)(this.base.heading, this.base.pitch, this.forward),
          Uk = rk.position,
          Ak = this.closestDistance;
        this.goal = [Uk[0] + yk[0] * Ak, Uk[1] + yk[1] * Ak, Uk[2] + yk[2] * Ak, Ak, this.base.heading, this.base.pitch]
      }
      update(kk, Rk, jk) {
        var rk, Yk;
        this.placeGoal(null !== (rk = this.settings.fov) && void 0 !== rk ? rk : this.uA.getBaseFov()), this.goal[4] = (0, Jk.F)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
        const Qk = null !== (Yk = this.settings.smoothMs) && void 0 !== Yk ? Yk : 400;
        !this.started || Qk < 1 ? (iR(this.goal, this.smoothed), this.RD.fill(0), this.started = !0) : sR(this.smoothed, this.RD, this.goal, Qk, kk), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, Jk.l)(this.smoothed[5]), Rk.apply(this.angles, jk);
        const wk = (0, Jk.j)(jk.heading, jk.pitch, this.forward);
        for (let Tk = 0; Tk < 3; Tk++) jk.position[Tk] = this.smoothed[Tk] - wk[Tk] * this.smoothed[3];
        jk.fov = VR(this.settings, this.uA)
      }
      continueFrom(kk) {
        kk instanceof uR && (iR(kk.goal, this.goal), iR(kk.smoothed, this.smoothed), iR(kk.RD, this.RD), this.framedTargets = kk.framedTargets, this.started = kk.started)
      }
      reset() {
        this.RD.fill(0), this.started = !1
      }
      placeGoal(kk) {
        var Rk;
        let jk = 0;
        for (const yk of this.settings.targets) {
          const kk = this.targets.currentAimPoint(yk);
          kk && LR(kk, this.pointAt(jk++))
        }
        if (jk > 0) this.framedTargets = !0;
        else if (!this.framedTargets) {
          const kk = this.targets.aimPoint(this.uA.localPlayerId);
          kk && LR(kk, this.pointAt(jk++))
        }
        const rk = this.goal;
        if (0 === jk) return void(rk[3] = this.withinDistances(rk[3]));
        for (let yk = 0; yk < 3; yk++) {
          let kk = 1 / 0,
            Rk = -1 / 0;
          for (let rk = 0; rk < jk; rk++) kk = Math.min(kk, this.points[rk][yk]), Rk = Math.max(Rk, this.points[rk][yk]);
          rk[yk] = (kk + Rk) / 2
        }
        let Yk = 0;
        for (let yk = 0; yk < jk; yk++) {
          const kk = this.points[yk];
          Yk = Math.max(Yk, Math.hypot(kk[0] - rk[0], kk[1] - rk[1], kk[2] - rk[2]))
        }
        const Qk = Math.tan((0, xk.j)(kk) / 2),
          wk = Math.atan(Qk * (!0 === this.settings.letterbox ? fR.f : 1)),
          Tk = Math.atan(Qk * this.uA.getAspectRatio()),
          ck = (Yk + (null !== (Rk = this.settings.padding) && void 0 !== Rk ? Rk : 2)) / Math.sin(Math.min(wk, Tk));
        rk[3] = this.withinDistances(ck)
      }
      withinDistances(kk) {
        return Math.min(this.furthestDistance, Math.max(this.closestDistance, kk))
      }
      pointAt(kk) {
        return kk === this.points.length && this.points.push([0, 0, 0]), this.points[kk]
      }
    }
    class PR {
      constructor(kk) {
        this.limits = kk, this.yawOffset = 0, this.pitchOffset = 0, this.GE = 0, this.pointedAt = null
      }
      continueFrom(kk) {
        this.limits && (this.yawOffset = kk.yawOffset, this.pitchOffset = kk.pitchOffset, this.GE = kk.GE)
      }
      update(kk, Rk) {
        const jk = this.limits;
        if (!jk) return;
        const rk = Number.isFinite(Rk.KJ) ? Rk.KJ : 0,
          Yk = Number.isFinite(Rk.HJ) ? Rk.HJ : 0;
        if (Rk.pointedAt) this.GE = 0, this.pointedAt = {
          heading: Rk.pointedAt.heading,
          pitch: Rk.pointedAt.pitch
        };
        else if (0 !== rk || 0 !== Yk) this.GE = 0, this.yawOffset += rk, this.pitchOffset += Yk;
        else {
          const Rk = Math.max(0, this.GE + kk - 200) - Math.max(0, this.GE - 200);
          if (this.GE += kk, void 0 !== jk.returnMs && Rk > 0) {
            const kk = jk.returnMs > 0 ? Math.exp(-3 * Rk / jk.returnMs) : 0;
            this.yawOffset *= kk, this.pitchOffset *= kk
          }
        }
        this.clampOffsets(jk)
      }
      clampOffsets(kk) {
        if (kk.maxYaw >= 180) this.yawOffset = (0, Jk.D)(0, this.yawOffset);
        else {
          const Rk = (0, xk.j)(kk.maxYaw);
          this.yawOffset = Math.max(-Rk, Math.min(Rk, this.yawOffset))
        }
        const Rk = (0, xk.j)(kk.maxPitch);
        this.pitchOffset = Math.max(-Rk, Math.min(Rk, this.pitchOffset))
      }
      apply(kk, Rk) {
        this.pointedAt && this.limits && (this.yawOffset = (0, Jk.D)(kk.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - kk.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
        const jk = (0, Jk.l)(kk.pitch + this.pitchOffset);
        this.pitchOffset = jk - kk.pitch, Rk.heading = (0, Jk.z)(kk.heading + this.yawOffset), Rk.pitch = jk
      }
      unapply(kk, Rk) {
        Rk.heading = (0, Jk.z)(kk.heading - this.yawOffset), Rk.pitch = (0, Jk.l)(kk.pitch - this.pitchOffset)
      }
    }
    const mR = 1e-6;

    function hR(kk) {
      return Math.sqrt(kk[0] * kk[0] + kk[1] * kk[1] + kk[2] * kk[2])
    }

    function gR(kk, Rk, jk, rk, Yk) {
      const Qk = Yk * Yk,
        wk = Qk * Yk;
      return (2 * wk - 3 * Qk + 1) * kk + (wk - 2 * Qk + Yk) * Rk + (-2 * wk + 3 * Qk) * jk + (wk - Qk) * rk
    }

    function eR(kk, Rk, jk, rk, Yk) {
      const Qk = Yk * Yk;
      return (6 * Qk - 6 * Yk) * kk + (3 * Qk - 4 * Yk + 1) * Rk + (-6 * Qk + 6 * Yk) * jk + (3 * Qk - 2 * Yk) * rk
    }

    function WR(kk, Rk) {
      const jk = Rk[0] - kk[0],
        rk = Rk[1] - kk[1],
        Yk = Rk[2] - kk[2];
      return Math.sqrt(jk * jk + rk * rk + Yk * Yk)
    }

    function OR(kk, Rk, jk, rk, Yk, Qk) {
      for (let wk = 0; wk < 3; wk++) Qk[wk] = Yk ? kk[wk] * rk : jk[wk] - Rk[wk];
      return Yk && function(kk, Rk) {
        const jk = hR(kk);
        if (jk > Rk) {
          const rk = Rk / jk;
          kk[0] *= rk, kk[1] *= rk, kk[2] *= rk
        }
      }(Qk, 3 * WR(Rk, jk)), Qk
    }

    function MR(kk, Rk, jk, rk) {
      for (let Yk = 0; Yk < 3; Yk++) rk[Yk] = 6 * (Rk[Yk] - kk[Yk]) - 2 * jk[Yk];
      if (hR(rk) < mR)
        for (let Yk = 0; Yk < 3; Yk++) rk[Yk] = Rk[Yk] - kk[Yk];
      return rk
    }

    function kj(kk, Rk) {
      return [2 * Rk[0] - kk[0], 2 * Rk[1] - kk[1], 2 * Rk[2] - kk[2]]
    }

    function Rj(kk, Rk, jk, rk, Yk, Qk, wk) {
      if (!Qk && !wk) return 0;
      const Tk = Qk ? kk : 2 * Rk - jk,
        ck = wk ? jk : 2 * Rk - kk,
        yk = Qk ? rk : Yk,
        Uk = wk ? Yk : rk,
        Ak = (Rk - Tk) / yk,
        Ck = (ck - Rk) / Uk;
      if (Ak * Ck <= 0) return 0;
      const Ek = (ck - Tk) / (yk + Uk),
        Gk = 3 * Math.min(Math.abs(Ak), Math.abs(Ck));
      return Math.max(-Gk, Math.min(Gk, Ek))
    }

    function jj(kk, Rk, jk, rk, Yk, Qk, wk) {
      const {
        u: Tk,
        segmentMs: ck
      } = kk;
      if (!kk.curved) return jk + (rk - jk) * Tk;
      return gR(jk, Rj(Rk, jk, rk, kk.beforeMs, ck, Qk, !0) * ck, rk, Rj(jk, rk, Yk, ck, kk.afterMs, !0, wk) * ck, Tk)
    }

    function rj(kk) {
      return Math.abs(kk.pitch) >= Jk.e
    }
    class Yj {
      constructor(kk, Rk, jk, rk, Yk) {
        this.nodes = kk, this.prevNodes = jk, this.nextNodes = rk, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
          heading: 0,
          pitch: 0
        }, this.fromAngles = {
          heading: 0,
          pitch: 0
        }, this.toAngles = {
          heading: 0,
          pitch: 0
        }, this.afterAngles = {
          heading: 0,
          pitch: 0
        }, this.borrowedAngles = {
          heading: 0,
          pitch: 0
        }, this.tangents = kk.map(((kk, jk) => this.nodeTangent(Rk, Yk, jk)))
      }
      sample(kk, Rk, jk) {
        const {
          index: rk,
          toIndex: Yk,
          segmentMs: Qk,
          curved: wk
        } = kk, Tk = this.fromAngles, ck = this.toAngles, yk = this.nodeAngles(rk, jk.position, Rk, Tk), Uk = this.nodeAngles(Yk, jk.position, Rk, ck);
        if (Qk > 0 && "aim" !== yk && "aim" !== Uk && this.liveTangent(kk, Tk)) return jk.heading = (0, Jk.z)(Tk.heading), void(jk.pitch = Tk.pitch);
        if ("none" === yk && "none" === Uk) return;
        !wk && Qk > 0 && ("tangent" === yk && this.liveTangent(kk, Tk), "tangent" === Uk && this.liveTangent(kk, ck)), "none" === yk ? (0, Jk.o)(ck, Tk) : "none" === Uk && (0, Jk.o)(Tk, ck);
        const Ak = wk && kk.beforeIndex >= 0 && "none" !== this.nodeAngles(kk.beforeIndex, jk.position, Rk, this.beforeAngles),
          Ck = wk && kk.afterIndex >= 0 && "none" !== this.nodeAngles(kk.afterIndex, jk.position, Rk, this.afterAngles),
          Ek = (0, Jk.F)(Tk.heading, ck.heading),
          Gk = jj(kk, Ak ? (0, Jk.F)(Tk.heading, this.beforeAngles.heading) : 0, Tk.heading, Ek, Ck ? (0, Jk.F)(Ek, this.afterAngles.heading) : 0, Ak, Ck);
        jk.heading = (0, Jk.z)(Gk), jk.pitch = (0, Jk.l)(jj(kk, this.beforeAngles.pitch, Tk.pitch, ck.pitch, this.afterAngles.pitch, Ak, Ck))
      }
      nodeAngles(kk, Rk, jk, rk) {
        const Yk = this.rawNodeAngles(kk, Rk, jk, rk);
        return "none" !== Yk && rj(rk) && !this.borrowHeading(this.prevNodes[kk], Rk, jk, rk) && this.borrowHeading(this.nextNodes[kk], Rk, jk, rk), Yk
      }
      borrowHeading(kk, Rk, jk, rk) {
        const Yk = this.borrowedAngles;
        return !(kk < 0 || "none" === this.rawNodeAngles(kk, Rk, jk, Yk) || rj(Yk)) && (rk.heading = Yk.heading, !0)
      }
      rawNodeAngles(kk, Rk, jk, rk) {
        const Yk = this.nodes[kk].keyframe;
        if (Yk.lookDirection) return (0, Jk.s)(Yk.lookDirection, rk), "aim";
        if (void 0 !== Yk.lookAt) {
          const kk = jk(Yk.lookAt);
          if (kk) return (0, Jk.v)(Rk, kk, rk), "aim"
        }
        const Qk = this.tangents[kk];
        return Qk ? ((0, Jk.o)(Qk, rk), "tangent") : "none"
      }
      liveTangent(kk, Rk) {
        const jk = this.nodes[kk.index].position,
          rk = this.nodes[kk.toIndex].position,
          Yk = this.derivative;
        for (let Qk = 0; Qk < 3; Qk++) Yk[Qk] = eR(jk[Qk], kk.fromTangent[Qk], rk[Qk], kk.toTangent[Qk], kk.u);
        return hR(Yk) > 1e-9 ? ((0, Jk.s)(Yk, Rk), !0) : !(WR(jk, rk) < mR) && ((0, Jk.s)(MR(jk, rk, kk.u < .5 ? kk.toTangent : kk.fromTangent, Yk), Rk), !0)
      }
      nodeTangent(kk, Rk, jk) {
        var rk;
        const Yk = kk[jk];
        if (hR(Yk) > 1e-9) return (0, Jk.s)(Yk, {
          heading: 0,
          pitch: 0
        });
        const Qk = null !== (rk = this.restDirectionTo(jk, jk + 1, kk, Rk)) && void 0 !== rk ? rk : this.restDirectionTo(jk, jk - 1, kk, Rk);
        return Qk ? (0, Jk.s)(Qk, {
          heading: 0,
          pitch: 0
        }) : null
      }
      restDirectionTo(kk, Rk, jk, rk) {
        const Yk = this.nodes[kk],
          Qk = this.nodes[Rk];
        if (!Qk || WR(Yk.position, Qk.position) < mR) return null;
        const [wk, Tk] = Rk > kk ? [Yk, Qk] : [Qk, Yk], ck = OR(jk[Rk], wk.position, Tk.position, Tk.timeMs - wk.timeMs, rk, [0, 0, 0]);
        return MR(wk.position, Tk.position, ck, [0, 0, 0])
      }
    }

    function Qj(kk, Rk) {
      const jk = kk.lookDirection || Rk.lookDirection ? function(kk, Rk) {
        if (!kk || !Rk) return kk === Rk;
        const jk = hR(kk),
          rk = hR(Rk);
        return Math.hypot(kk[0] / jk - Rk[0] / rk, kk[1] / jk - Rk[1] / rk, kk[2] / jk - Rk[2] / rk) < mR
      }(kk.lookDirection, Rk.lookDirection) : (rk = kk.lookAt, Yk = Rk.lookAt, "object" !== typeof rk || "object" !== typeof Yk ? rk === Yk : WR(rk, Yk) < mR);
      var rk, Yk;
      return WR(kk.position, Rk.position) < mR && kk.fov === Rk.fov && jk
    }
    class wj {
      constructor(kk, Rk, jk) {
        if (this.smooth = Rk, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
            index: 0,
            toIndex: 0,
            u: 0,
            segmentMs: 0,
            curved: !1,
            beforeIndex: -1,
            afterIndex: -1,
            beforeMs: 0,
            afterMs: 0,
            fromTangent: [0, 0, 0],
            toTangent: [0, 0, 0]
          }, 0 === kk.length) throw new Error("A camera path needs at least one keyframe");
        for (let wk = 1; wk < kk.length; wk++)
          if (!(kk[wk].timeMs > kk[wk - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
        this.nodes = kk.map((kk => {
          var Rk;
          return {
            timeMs: kk.timeMs,
            position: [...kk.position],
            keyframe: kk,
            easing: (0, AR.p)(null !== (Rk = kk.easing) && void 0 !== Rk ? Rk : "linear")
          }
        }));
        const rk = this.nodes[0],
          Yk = this.nodes[this.nodes.length - 1],
          Qk = jk && this.nodes.length > 1;
        Qk && !Qj(rk.keyframe, Yk.keyframe) && this.nodes.push({
          ...rk,
          timeMs: Yk.timeMs + (Yk.timeMs - rk.timeMs) / (this.nodes.length - 1)
        }), this.loopMs = Qk ? this.nodes[this.nodes.length - 1].timeMs - rk.timeMs : 0, this.prevNodes = this.nodes.map(((kk, Rk) => this.neighbour(Rk, -1))), this.nextNodes = this.nodes.map(((kk, Rk) => this.neighbour(Rk, 1))), this.prevGaps = this.prevNodes.map(((kk, Rk) => kk >= 0 ? this.gapMs(Rk, -1) : 0)), this.nextGaps = this.nextNodes.map(((kk, Rk) => kk >= 0 ? this.gapMs(Rk, 1) : 0)), this.velocities = this.nodes.map(((kk, Rk) => {
          const jk = this.prevNodes[Rk],
            rk = this.nextNodes[Rk];
          return function(kk, Rk, jk, rk, Yk, Qk) {
            if (Qk[0] = 0, Qk[1] = 0, Qk[2] = 0, !kk && !jk) return Qk;
            const wk = null !== kk && void 0 !== kk ? kk : kj(null !== jk && void 0 !== jk ? jk : Rk, Rk),
              Tk = null !== jk && void 0 !== jk ? jk : kj(null !== kk && void 0 !== kk ? kk : Rk, Rk),
              ck = kk ? rk : Yk,
              yk = jk ? Yk : rk,
              Uk = WR(wk, Rk),
              Ak = WR(Rk, Tk);
            if (Uk < mR || Ak < mR) return Qk;
            const Ck = Math.sqrt(Uk),
              Ek = Math.sqrt(Ak),
              Gk = (Ck + Ek) / (ck + yk);
            for (let Lk = 0; Lk < 3; Lk++) {
              const kk = (Rk[Lk] - wk[Lk]) / Ck - (Tk[Lk] - wk[Lk]) / (Ck + Ek) + (Tk[Lk] - Rk[Lk]) / Ek;
              Qk[Lk] = kk * Gk
            }
            return Qk
          }(jk >= 0 ? this.nodes[jk].position : null, kk.position, rk >= 0 ? this.nodes[rk].position : null, this.prevGaps[Rk], this.nextGaps[Rk], [0, 0, 0])
        })), this.aim = new Yj(this.nodes, this.velocities, this.prevNodes, this.nextNodes, Rk)
      }
      sample(kk, Rk, jk, rk) {
        const Yk = this.findSegment(this.pathTime(kk));
        this.samplePosition(Yk, rk.position), this.aim.sample(Yk, Rk, rk);
        const {
          beforeIndex: Qk,
          afterIndex: wk
        } = Yk;
        rk.fov = jj(Yk, Qk >= 0 ? this.fovAt(Qk, jk) : 0, this.fovAt(Yk.index, jk), this.fovAt(Yk.toIndex, jk), wk >= 0 ? this.fovAt(wk, jk) : 0, Qk >= 0, wk >= 0)
      }
      pathTime(kk) {
        const Rk = this.nodes[0].timeMs;
        if (this.loopMs <= 0 || kk <= Rk) return kk;
        const jk = kk - Rk;
        return Rk + jk - this.loopMs * Math.floor(jk / this.loopMs)
      }
      findSegment(kk) {
        const Rk = this.nodes,
          jk = this.segment;
        let rk = jk.index;
        for (kk < Rk[rk].timeMs && (rk = 0); rk < Rk.length - 2 && Rk[rk + 1].timeMs <= kk;) rk++;
        const Yk = Math.min(rk + 1, Rk.length - 1),
          Qk = Rk[Yk].timeMs - Rk[rk].timeMs;
        return jk.index = rk, jk.toIndex = Yk, jk.segmentMs = Qk, jk.u = Qk > 0 ? (0, AR.m)((kk - Rk[rk].timeMs) / Qk, Rk[rk].easing) : 1, jk.curved = this.smooth && Qk > 0, jk.beforeIndex = this.prevNodes[rk], jk.afterIndex = this.nextNodes[Yk], jk.beforeMs = this.prevGaps[rk], jk.afterMs = this.nextGaps[Yk], jk
      }
      samplePosition(kk, Rk) {
        const {
          fromTangent: jk,
          toTangent: rk,
          curved: Yk
        } = kk, Qk = this.nodes[kk.index].position, wk = this.nodes[kk.toIndex].position;
        OR(this.velocities[kk.index], Qk, wk, kk.segmentMs, Yk, jk), OR(this.velocities[kk.toIndex], Qk, wk, kk.segmentMs, Yk, rk);
        const Tk = kk.u;
        for (let ck = 0; ck < 3; ck++) Rk[ck] = Yk ? gR(Qk[ck], jk[ck], wk[ck], rk[ck], Tk) : Qk[ck] + (wk[ck] - Qk[ck]) * Tk
      }
      fovAt(kk, Rk) {
        var jk;
        return null !== (jk = this.nodes[kk].keyframe.fov) && void 0 !== jk ? jk : Rk
      }
      neighbour(kk, Rk) {
        const jk = this.nodes.length - 1,
          rk = kk + Rk;
        return rk >= 0 && rk <= jk ? rk : this.loopMs <= 0 || jk < 2 ? -1 : rk < 0 ? jk - 1 : 1
      }
      gapMs(kk, Rk) {
        const jk = this.nodes.length - 1;
        if (1 === Rk) {
          const Rk = kk === jk ? 0 : kk;
          return this.nodes[Rk + 1].timeMs - this.nodes[Rk].timeMs
        }
        const rk = 0 === kk ? jk : kk;
        return this.nodes[rk].timeMs - this.nodes[rk - 1].timeMs
      }
    }

    function Tj(kk, Rk, jk) {
      return null !== jk && Number.isFinite(jk) ? (kk.set(Rk, jk), jk) : kk.get(Rk)
    }
    class cj {
      constructor(kk) {
        this.uA = kk, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = Rk => kk.getEntityPosition(Rk), this.readAimPoint = Rk => kk.getEntityAimPoint(Rk)
      }
      aimPoint(kk) {
        return "string" !== typeof kk ? bR(kk, 3) ? kk : null : this.resolve(kk, this.readAimPoint, this.lastAimPoints)
      }
      currentAimPoint(kk) {
        const Rk = "string" === typeof kk ? this.uA.getEntityAimPoint(kk) : kk;
        return Rk && bR(Rk, 3) ? Rk : null
      }
      feetPosition(kk) {
        return this.resolve(kk, this.readFeet, this.lastFeet)
      }
      heading(kk) {
        const Rk = Tj(this.lastHeadings, kk, this.uA.getEntityHeading(kk));
        return void 0 !== Rk ? Rk : kk === this.uA.localPlayerId ? 0 : this.heading(this.uA.localPlayerId)
      }
      pitch(kk) {
        var Rk;
        return null !== (Rk = Tj(this.lastPitches, kk, this.uA.getEntityPitch(kk))) && void 0 !== Rk ? Rk : 0
      }
      lookHeading(kk) {
        var Rk;
        return null !== (Rk = Tj(this.lastLookHeadings, kk, this.uA.getEntityLookHeading(kk))) && void 0 !== Rk ? Rk : this.heading(kk)
      }
      resolve(kk, Rk, jk) {
        const rk = Rk(kk);
        let Yk = jk.get(kk);
        return rk && bR(rk, 3) ? (Yk || (Yk = [0, 0, 0], jk.set(kk, Yk)), Yk[0] = rk[0], Yk[1] = rk[1], Yk[2] = rk[2], Yk) : Yk || (kk === this.uA.localPlayerId ? null : this.resolve(this.uA.localPlayerId, Rk, jk))
      }
    }
    const yj = 20 * Math.PI / 180,
      Uj = Math.cos(yj);
    class Aj {
      constructor() {
        this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
      }
      update(kk, Rk, jk, rk) {
        this.advance(rk);
        const Yk = this.slice;
        kk < Rk && (kk < this.nearest[Yk] || !this.holdsAlong(Yk, jk)) && (this.nearest[Yk] = kk, this.nearestDir.set(jk, 3 * Yk));
        let Qk = Math.min(kk, Rk);
        for (let ck = 0; ck < 8; ck++) this.nearest[ck] < Qk && this.holdsAlong(ck, jk) && (Qk = this.nearest[ck]);
        const wk = this.distance,
          Tk = wk < 0 || Qk <= wk ? Qk : Qk + (wk - Qk) * Math.exp(-rk / 150);
        return Rk - Tk < .001 ? (this.reset(), Rk) : (this.distance = Tk, Tk)
      }
      reset() {
        this.distance = -1, this.clearHold()
      }
      U_(kk) {
        this.distance = kk.distance, this.nearest.set(kk.nearest), this.nearestDir.set(kk.nearestDir), this.slice = kk.slice, this.sliceLeftMs = kk.sliceLeftMs
      }
      clearHold() {
        this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
      }
      holdsAlong(kk, Rk) {
        const jk = 3 * kk;
        return Rk[0] * this.nearestDir[jk] + Rk[1] * this.nearestDir[jk + 1] + Rk[2] * this.nearestDir[jk + 2] >= Uj
      }
      advance(kk) {
        if (kk >= 400) this.clearHold();
        else
          for (this.sliceLeftMs -= kk; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
      }
    }

    function Cj(kk) {
      return {
        heading: kk.heading,
        pitch: kk.pitch
      }
    }

    function Ej(kk, Rk) {
      Number.isFinite(kk.heading) && Number.isFinite(kk.pitch) || (0, Jk.o)(Rk, kk)
    }

    function Gj(kk, Rk, jk, rk, Yk) {
      if (Rk) return void(0, Jk.s)(Rk, Yk);
      const Qk = rk.aimPoint(jk);
      Qk && (0, Jk.v)(kk, Qk, Yk)
    }
    class Lj {
      constructor(kk, Rk, jk, rk) {
        this.settings = kk, this.uA = Rk, this.targets = jk, this.base = void 0, this.base = Cj(rk)
      }
      update(kk, Rk, jk) {
        var rk;
        const Yk = this.settings;
        LR(Yk.position, jk.position), Gj(Yk.position, Yk.lookDirection, null !== (rk = Yk.lookAt) && void 0 !== rk ? rk : this.uA.localPlayerId, this.targets, this.base), Rk.apply(this.base, jk), jk.fov = VR(Yk, this.uA)
      }
      continueFrom(kk) {
        kk instanceof Lj && (0, Jk.o)(kk.base, this.base)
      }
      reset(kk) {
        Ej(this.base, kk)
      }
    }
    class Dj {
      constructor(kk, Rk, jk, rk) {
        this.settings = kk, this.uA = Rk, this.targets = jk, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.RD = [0, 0, 0], this.started = !1, this.pull = new Aj, this.toCamera = [0, 0, 0], this.aimOrigin = [0, 0, 0], this.eyeHeading = NaN, this.eyePitch = NaN, this.drag = new vR.b, this.dragged = {
          heading: 0,
          pitch: 0
        }, this.base = Cj(rk), this.goal = [...rk.position]
      }
      update(kk, Rk, jk, rk) {
        var Yk, Qk;
        const wk = this.settings,
          Tk = null !== (Yk = wk.target) && void 0 !== Yk ? Yk : this.uA.localPlayerId,
          ck = this.targets.feetPosition(Tk),
          yk = "eye" === wk.anchor,
          Uk = yk && !wk.lookDirection && void 0 === wk.lookAt;
        this.drag.update(rk);
        let Ak = !1;
        var Ck, Ek;
        ck && (Ak = this.foundFeet && WR(this.lastFeet, ck) > 32 + .1 * kk, LR(ck, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (Ck = yk ? this.targets.aimPoint(Tk) : null) && void 0 !== Ck ? Ck : ck, Tk), Uk || this.drag.orbit(this.goal, null !== (Ek = this.targets.aimPoint(Tk)) && void 0 !== Ek ? Ek : ck));
        const Gk = null !== (Qk = wk.smoothMs) && void 0 !== Qk ? Qk : 0;
        !this.started || Gk < 1 || Ak ? (LR(this.goal, this.smoothed), this.RD.fill(0), this.started = !0) : sR(this.smoothed, this.RD, this.goal, Gk, kk), Ak && this.pull.reset(), LR(this.smoothed, jk.position);
        const Lk = !0 === wk.avoidTerrain ? this.pullIn(Tk, kk, jk) : 1;
        let Dk = this.goal;
        if ("target" === wk.offsetSpace) Dk = jk.position;
        else if (Lk < 1) {
          Dk = this.aimOrigin;
          for (let kk = 0; kk < 3; kk++) Dk[kk] = jk.position[kk] + (this.goal[kk] - this.smoothed[kk]) * Lk
        }
        if (Uk) {
          const Rk = this.targets.lookHeading(Tk),
            jk = this.targets.pitch(Tk),
            rk = 1 - Math.exp(-kk / 50),
            Yk = (0, Jk.z)(this.eyeHeading + (0, Jk.D)(this.eyeHeading, Rk) * rk),
            Qk = this.eyePitch + (jk - this.eyePitch) * rk,
            wk = Tk !== this.uA.localPlayerId && Number.isFinite(Yk) && Number.isFinite(Qk) && !Ak;
          this.eyeHeading = wk ? Yk : (0, Jk.z)(Rk), this.eyePitch = wk ? Qk : jk, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
        } else {
          var bk;
          this.eyeHeading = NaN, this.eyePitch = NaN, Gj(Dk, wk.lookDirection, null !== (bk = wk.lookAt) && void 0 !== bk ? bk : Tk, this.targets, this.base)
        }
        Rk.apply(Uk && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, jk), jk.fov = VR(wk, this.uA)
      }
      continueFrom(kk) {
        kk instanceof Dj && Vk(kk.settings.target, this.settings.target) && ((0, Jk.o)(kk.base, this.base), LR(kk.goal, this.goal), LR(kk.lastFeet, this.lastFeet), this.foundFeet = kk.foundFeet, LR(kk.smoothed, this.smoothed), LR(kk.RD, this.RD), this.started = kk.started, this.eyeHeading = kk.eyeHeading, this.eyePitch = kk.eyePitch, kk.settings.anchor === this.settings.anchor && this.drag.U_(kk.drag), !0 === kk.settings.avoidTerrain && this.pull.U_(kk.pull))
      }
      reset(kk) {
        Ej(this.base, kk), this.RD.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
      }
      pullIn(kk, Rk, jk) {
        const rk = this.targets.aimPoint(kk),
          Yk = jk.position,
          Qk = rk ? WR(rk, Yk) : NaN;
        if (!rk || !(Qk > 0)) return this.pull.reset(), 1;
        const wk = this.toCamera;
        for (let ck = 0; ck < 3; ck++) wk[ck] = (Yk[ck] - rk[ck]) / Qk;
        const Tk = this.pull.update(function(kk, Rk, jk, rk) {
          const Yk = kk.raycastTerrain(Rk, jk, rk);
          return null !== Yk && Number.isFinite(Yk) ? Math.min(rk, Math.max(0, Yk - .2)) : rk
        }(this.uA, rk, wk, Qk), Qk, wk, Rk);
        if (Tk >= Qk) return 1;
        for (let ck = 0; ck < 3; ck++) Yk[ck] = rk[ck] + wk[ck] * Tk;
        return Tk / Qk
      }
      placeGoal(kk, Rk) {
        const jk = this.settings.offset;
        let rk = jk[0],
          Yk = jk[2];
        if ("target" === this.settings.offsetSpace) {
          const kk = this.targets.heading(Rk),
            Qk = Math.cos(kk),
            wk = Math.sin(kk);
          rk = jk[0] * Qk + jk[2] * wk, Yk = -jk[0] * wk + jk[2] * Qk
        }
        this.goal[0] = kk[0] + rk, this.goal[1] = kk[1] + jk[1], this.goal[2] = kk[2] + Yk
      }
    }
    class bj {
      constructor(kk, Rk, jk, rk) {
        var Yk, Qk;
        this.settings = kk, this.uA = Rk, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = kk.keyframes.length > 0 ? new wj(kk.keyframes, null === (Yk = kk.smooth) || void 0 === Yk || Yk, null !== (Qk = kk.loop) && void 0 !== Qk && Qk) : null, this.base = DR(rk, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.resolveTarget = kk => jk.aimPoint(kk)
      }
      update(kk, Rk, jk) {
        this.elapsedMs += kk;
        const rk = VR(this.settings, this.uA);
        this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, rk, this.base) : this.base.fov = rk, LR(this.base.position, jk.position), jk.fov = this.base.fov, Rk.apply(this.base, jk)
      }
      continueFrom(kk) {
        kk instanceof bj && Vk(kk.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = kk.elapsedMs, DR(kk.base, this.base))
      }
      reset(kk) {
        Ej(this.base, kk), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
      }
    }

    function Bj(kk, Rk) {
      return function(kk, Rk) {
        return Vk(kk, Rk, ik)
      }(kk, Rk)
    }
    class Ij {
      constructor(kk, Rk, jk) {
        var rk;
        this.settings = kk, this.uA = Rk, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
        const Yk = null !== jk && jk.settings.mode === kk.mode,
          Qk = Yk ? jk.pose : Rk.getDefaultPose();
        this.pose = DR(Qk, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.lastGoodPose = DR(Yk ? jk.lastGoodPose : Qk, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }), this.look = new PR(kk.playerLook), this.targets = null !== (rk = null === jk || void 0 === jk ? void 0 : jk.targets) && void 0 !== rk ? rk : new cj(Rk);
        const wk = DR(Qk, {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        });
        Yk && jk.look.unapply(wk, wk), this.mode = function(kk, Rk, jk, rk) {
          switch (kk.mode) {
            case "fixed":
              return new Lj(kk, Rk, jk, rk);
            case "follow":
              return new Dj(kk, Rk, jk, rk);
            case "path":
              return new bj(kk, Rk, jk, rk);
            case "frame":
              return new uR(kk, Rk, jk, rk)
          }
        }(kk, Rk, this.targets, wk), Yk && (this.look.continueFrom(jk.look), this.mode.continueFrom(jk.mode))
      }
      update(kk, Rk) {
        return this.look.update(kk, Rk), this.mode.update(kk, this.look, this.pose, Rk), BR(this.pose) ? DR(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), DR(this.lastGoodPose, this.pose), this.mode.reset(BR(this.lastGoodPose) ? this.lastGoodPose : this.uA.getDefaultPose())), this.pose
      }
    }

    function dj(kk) {
      return [0, 0, kk[2], kk[3]]
    }
    class lj {
      constructor(kk) {
        this.uA = kk, this.settings = {
          mode: "default"
        }, this.pending = null, this.fade = new ER, this.shot = null, this.blend = null, this.mixed = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.output = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.hasOutput = !1, this.loadingPositions = [], this.loadingSlots = Array.from({
          length: 3
        }, (() => [0, 0, 0]))
      }
      setSettings(kk) {
        const Rk = function(kk) {
          if ("object" !== typeof kk || null === kk) return {
            mode: "default"
          };
          const Rk = {
              blendInMs: qR(kk.blendInMs, 0, sk),
              blendEasing: HR(kk.blendEasing),
              transition: tR(kk.transition),
              letterbox: XR(kk.letterbox),
              hideHud: XR(kk.hideHud)
            },
            jk = {
              mode: "default",
              ...Rk
            };
          if ("default" === kk.mode || "fixed" === kk.mode && !bR(kk.position, 3)) return jk;
          const rk = {
            ...Rk,
            fov: qR(kk.fov, uk, Pk),
            playerFacing: (Yk = kk.playerFacing, dR.includes(Yk) ? Yk : void 0),
            playerLook: ZR(kk.playerLook)
          };
          var Yk, Qk, wk;
          switch (kk.mode) {
            case "fixed":
              return {
                ...kk, ...rk, position: nR(kk.position), lookAt: KR(kk.lookAt), lookDirection: FR(kk.lookDirection)
              };
            case "follow":
              return {
                ...kk, ...rk, target: "string" === typeof kk.target ? kk.target : void 0, anchor: (wk = kk.anchor, lR.includes(wk) ? wk : void 0), lookAt: KR(kk.lookAt), offset: (Qk = kk.offset, Array.isArray(Qk) ? [SR(Qk[0], -mk, mk, 0), SR(Qk[1], -mk, mk, 0), SR(Qk[2], -mk, mk, 0)] : [0, 0, 0]), lookDirection: FR(kk.lookDirection), smoothMs: qR(kk.smoothMs, 0, hk)
              };
            case "path":
              return {
                ...kk, ...rk, keyframes: NR(kk.keyframes)
              };
            case "frame":
              return {
                ...kk, ...rk, targets: zR(kk.targets), viewHeading: qR(kk.viewHeading, -YR, YR), viewElevation: qR(kk.viewElevation, 0, QR), padding: qR(kk.padding, 0, rR), closestDistance: qR(kk.closestDistance, 0, rR), furthestDistance: qR(kk.furthestDistance, 0, rR), smoothMs: qR(kk.smoothMs, 0, hk)
              };
            default:
              return jk
          }
        }(kk);
        if (Vk(Rk, this.pending ? this.pending.settings : this.settings)) return;
        const jk = Bj(this.settings, Rk);
        if (void 0 !== Rk.transition && !jk) return this.pending = {
          settings: Rk,
          shot: "default" === Rk.mode ? null : new Ij(Rk, this.uA, null)
        }, void this.fade.fadeOut(Rk.transition);
        const rk = null !== this.pending;
        this.pending = null, !rk && jk || this.fade.fadeIn(Wk), this.show(Rk, !1)
      }
      show(kk, Rk) {
        var jk, rk;
        if (Vk(kk, this.settings)) return;
        const Yk = !Rk && Bj(this.settings, kk);
        this.settings = kk;
        const Qk = null !== this.blend && this.blend.elapsedMs > 0,
          wk = DR(this.hasOutput ? this.output : this.uA.getDefaultPose(), {
            position: [0, 0, 0],
            heading: 0,
            pitch: 0,
            fov: 0
          });
        if (this.shot = "default" === kk.mode ? null : new Ij(kk, this.uA, Rk ? null : this.shot), Yk) return;
        const Tk = Rk || !this.shot && !this.hasOutput ? 0 : null !== (jk = kk.blendInMs) && void 0 !== jk ? jk : 0;
        if (Tk <= 0) return void(this.blend = null);
        const ck = (0, AR.p)(null !== (rk = kk.blendEasing) && void 0 !== rk ? rk : "easeInOut");
        this.blend = {
          from: wk,
          fromScripted: this.hasOutput,
          headingDelta: NaN,
          elapsedMs: 0,
          durationMs: Tk,
          easing: Qk ? dj(ck) : ck
        }
      }
      getSettings() {
        return this.settings
      }
      getScreenFade() {
        return this.fade.getScreen()
      }
      getLoadingPositions() {
        return this.loadingPositions
      }
      isActive() {
        return null !== this.shot || null !== this.blend
      }
      update(kk, Rk) {
        const jk = Number.isFinite(kk) && kk > 0 ? kk : 0;
        if (this.fade.advance(jk) && null !== this.pending) {
          const {
            settings: kk
          } = this.pending;
          this.pending = null, this.show(kk, !0)
        }
        this.loadingPositions.length = 0;
        const rk = this.pending;
        if (null !== rk && void 0 !== rk && rk.shot) {
          const kk = "path" === rk.settings.mode ? 0 : jk;
          this.noteLoadingPosition(rk.shot.update(kk, GR).position)
        }
        if (!this.isActive()) return this.hasOutput = !1, null;
        const Yk = this.shot ? this.shot.update(jk, Rk) : this.uA.getDefaultPose();
        this.shot && this.noteLoadingPosition(Yk.position);
        const Qk = this.blend;
        if (!Qk) return this.writeOutput(Yk);
        Qk.elapsedMs += jk;
        const wk = Math.min(1, Qk.elapsedMs / Qk.durationMs);
        if (Qk.headingDelta = Number.isFinite(Qk.headingDelta) ? (0, Jk.F)(Qk.headingDelta, Yk.heading - Qk.from.heading) : (0, Jk.D)(Qk.from.heading, Yk.heading), function(kk, Rk, jk, rk, Yk) {
            for (let Qk = 0; Qk < 3; Qk++) Yk.position[Qk] = kk.position[Qk] + (Rk.position[Qk] - kk.position[Qk]) * rk;
            Yk.heading = (0, Jk.z)(kk.heading + jk * rk), Yk.pitch = kk.pitch + (Rk.pitch - kk.pitch) * rk, Yk.fov = kk.fov + (Rk.fov - kk.fov) * rk
          }(Qk.from, Yk, Qk.headingDelta, (0, AR.m)(wk, Qk.easing), this.mixed), wk >= 1) {
          if (this.blend = null, !this.shot) return this.hasOutput = !1, null
        } else Qk.fromScripted && this.noteLoadingPosition(Qk.from.position);
        return this.writeOutput(this.mixed)
      }
      noteLoadingPosition(kk) {
        if (kk.every(Number.isFinite)) {
          const Rk = this.loadingPositions;
          Rk.push(LR(kk, this.loadingSlots[Rk.length]))
        }
      }
      writeOutput(kk) {
        const Rk = this.output;
        BR(kk) ? DR(kk, Rk) : this.hasOutput || DR(this.uA.getDefaultPose(), Rk), Rk.pitch = (0, Jk.l)(Rk.pitch);
        const jk = this.uA.getDefaultFov(),
          rk = Number.isFinite(jk) && jk > 0 && jk < 180,
          Yk = rk ? Math.min(uk, jk) : uk,
          Qk = rk ? Math.max(Pk, jk) : Pk;
        return Rk.fov = Number.isFinite(Rk.fov) ? Math.min(Qk, Math.max(Yk, Rk.fov)) : Qk, this.hasOutput = !0, Rk
      }
    }
    var Sj = jk(43901),
      qj = jk(4290);

    function nj(kk) {
      if (!pR(kk)) return null;
      const Rk = Number(kk);
      return (0 | Rk) === Rk ? Rk : null
    }
    class Kj {
      constructor(kk) {
        this.api = kk, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fov: 0
        }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.zQ = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localId = Lk.kd, this.localName = String(Lk.kd)
      }
      readView() {
        this.defaultPoseRead = !1, this.zQ = null;
        const kk = this.api.queries.directorView() >= Lk.Bb.BYTES ? this.api.scratchData(Lk.Bb.BYTES, "the director's view") : null;
        null !== kk && (this.defaultFov = (0, xk.v)(Lk.Bb.fov(kk, 0)), this.baseFov = (0, xk.v)(Lk.Bb.baseFov(kk, 0)), this.aspect = Lk.Bb.aspect(kk, 0), this.bodyHeading = Lk.Bb.bodyHeading(kk, 0))
      }
      getViewHeading() {
        return this.viewHeading
      }
      setViewHeading(kk) {
        this.viewHeading = kk
      }
      get localPlayerId() {
        const kk = Lk.s.localId(this.api.apiView, 0);
        return kk !== this.localId && (this.localId = kk, this.localName = String(kk)), this.localName
      }
      getEntityPosition(kk) {
        return this.readEntity(kk) ? this.entityFeet : null
      }
      getEntityAimPoint(kk) {
        return this.readEntity(kk) ? this.entityAim : null
      }
      getEntityHeading(kk) {
        const Rk = nj(kk);
        if (null === Rk) return null;
        const jk = Lk.s.localId(this.api.apiView, 0);
        return Rk === jk && jk !== Lk.kd ? this.viewHeading : this.readEntity(kk) ? this.entityHeading : null
      }
      getEntityPitch(kk) {
        return this.readEntity(kk) ? this.entityPitch : null
      }
      getEntityLookHeading(kk) {
        return this.readEntity(kk) ? this.entityLookHeading : null
      }
      raycastTerrain(kk, Rk, jk) {
        const rk = this.api.queries.cameraSweep(kk[0], kk[1], kk[2], Rk[0], Rk[1], Rk[2], jk);
        return rk < jk - 1e-6 ? rk : null
      }
      getDefaultPose() {
        if (this.defaultPoseRead) return this.defaultPose;
        this.defaultPoseRead = !0;
        const kk = this.defaultPose;
        kk.fov = this.defaultFov;
        const Rk = this.api.queries.directorDefaultPose() >= Lk.ub.BYTES ? this.api.scratchData(Lk.ub.BYTES, "the director's default pose") : null;
        if (null === Rk) return kk;
        for (let jk = 0; jk < 3; jk++) kk.position[jk] = Lk.ub.eye(Rk, 0, jk);
        return kk.heading = Lk.ub.heading(Rk, 0), kk.pitch = Lk.ub.pitch(Rk, 0), kk
      }
      getDefaultFov() {
        return this.defaultFov
      }
      getBaseFov() {
        return this.baseFov
      }
      getAspectRatio() {
        return this.aspect
      }
      readEntity(kk) {
        const Rk = nj(kk);
        if (null === Rk) return !1;
        if (Rk === this.zQ) return this.entityLive;
        this.zQ = Rk;
        const jk = this.api.queries.directorEntity(Rk) >= Lk.xb.BYTES ? this.api.scratchData(Lk.xb.BYTES, "the director's entity") : null;
        if (this.entityLive = null !== jk, null === jk) return !1;
        for (let Qk = 0; Qk < 3; Qk++) this.entityFeet[Qk] = Lk.xb.feet(jk, 0, Qk), this.entityAim[Qk] = this.entityFeet[Qk];
        this.entityAim[1] += Lk.xb.eyeHeight(jk, 0), this.entityHeading = Lk.xb.heading(jk, 0);
        const rk = Lk.xb.pitch(jk, 0);
        this.entityPitch = Number.isNaN(rk) ? null : rk;
        const Yk = Lk.xb.lookHeading(jk, 0);
        return this.entityLookHeading = Number.isNaN(Yk) ? null : Yk, !0
      }
    }
    const aj = {
        mode: "default"
      },
      pj = {
        show: () => {},
        clear: () => {}
      };

    function zj() {
      return "undefined" !== typeof document && "hidden" === document.visibilityState
    }
    class Fj {
      constructor(kk) {
        this.options = kk, this.uA = void 0, this.director = void 0, this.latest = aj, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
          KJ: 0,
          HJ: 0
        }, this.pointedAt = {
          heading: 0,
          pitch: 0
        }, this.engaged = !1, this.calledThisFrame = !1, this.holding = !1, this.lastPose = {
          position: [0, 0, 0],
          heading: 0,
          pitch: 0,
          fovRadians: 0
        }, this.lastAnswer = Lk.rb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.EE = new Int32Array(3 * Lk.ie), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * Lk.ie), this.uA = new Kj(kk.api), this.director = new lj(this.uA)
      }
      settingsChanged(kk) {
        let Rk = aj;
        if (kk.length > 0) try {
          Rk = (0, Sj.e)(kk)
        } catch {}
        this.latest = Rk, this.pending = Rk
      }
      call(kk, Rk, jk, rk, Yk, Qk) {
        var wk, Tk;
        this.holding = !1;
        const ck = this.answeredPose && 0 === (rk & Lk.Ab.Held);
        let yk;
        try {
          yk = this.answer(kk, Rk, jk, rk, Yk, Qk), this.threw = !1
        } catch (Uk) {
          this.options.reportError(Uk);
          yk = !this.threw && this.answeredPose && !ck ? this.sendLastPose() : Lk.rb.None, this.threw = !0
        }
        return this.answeredPose = yk !== Lk.rb.None, this.holding = this.answeredPose && !ck, null === (wk = (Tk = this.options).showFacing) || void 0 === wk || wk.call(Tk, this.holding ? this.facing : null), yk
      }
      holdsView() {
        return this.holding
      }
      answer(kk, Rk, jk, rk, Yk, Qk) {
        this.calledThisFrame = !0, this.engaged = !0, this.lastCallMs = this.now();
        const {
          uA: wk
        } = this;
        wk.readView();
        if (0 !== (rk & Lk.Ab.Held) || wk.setViewHeading((0, Jk.z)(wk.bodyHeading)), void 0 !== this.pending) {
          const kk = this.pending;
          this.pending = void 0, this.director.setSettings(kk), this.syncShownSettings()
        }
        this.readLook((0, qj.b)(Rk), (0, qj.b)(jk), rk, (0, qj.b)(Yk), (0, qj.b)(Qk));
        const Tk = this.director.update(kk / 1e3, this.look);
        if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !Tk) return Lk.rb.None;
        const ck = this.lastPose;
        return LR(Tk.position, ck.position), ck.heading = (0, Jk.z)(Tk.heading), ck.pitch = (0, Jk.l)(Tk.pitch), ck.fovRadians = (0, xk.j)(Tk.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
      }
      facingAnswer() {
        if ("default" === this.director.getSettings().mode) return Lk.rb.Pose;
        switch (this.facing) {
          case "camera":
            return Lk.rb.FaceCamera;
          case "cursor":
            return Lk.rb.FaceCursor;
          default:
            return Lk.rb.FaceMovement
        }
      }
      sendLastPose() {
        const {
          position: kk,
          heading: Rk,
          pitch: jk,
          fovRadians: rk
        } = this.lastPose;
        return 0 === this.options.api.queries.directorPose(kk[0], kk[1], kk[2], Rk, jk, rk) ? Lk.rb.None : this.lastAnswer
      }
      afterFrame(kk) {
        kk ? (this.calledThisFrame || (this.holding = !1, this.engaged && this.idle()), this.calledThisFrame = !1) : this.centresLen > 0 && this.hidden() && this.now() - this.lastCallMs > 1e3 && this.setCentres(0), this.centresUnsent && this.sendCentres()
      }
      reset() {
        this.latest = aj, this.idle()
      }
      restart() {
        const kk = this.holding;
        this.idle(), this.holding = kk
      }
      idle() {
        var kk, Rk;
        this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new lj(this.uA), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (kk = (Rk = this.options).showFacing) || void 0 === kk || kk.call(Rk, null), this.setCentres(0)
      }
      syncShownSettings() {
        const kk = this.director.getSettings();
        if (kk === this.shownSettings) return;
        this.shownSettings = kk;
        const Rk = function(kk) {
          var Rk;
          const jk = "default" === kk.mode ? "movement" : null !== (Rk = kk.playerFacing) && void 0 !== Rk ? Rk : "movement";
          return "cursor" === jk ? {
            facing: jk,
            mouseTurns: null
          } : {
            facing: jk,
            mouseTurns: "default" !== kk.mode && void 0 !== kk.playerLook ? "look" : "view"
          }
        }(kk);
        this.facing = Rk.facing, this.mouseTurns = Rk.mouseTurns
      }
      readLook(kk, Rk, jk, rk, Yk) {
        const Qk = this.look;
        (0, vR.i)(Qk);
        const wk = 0 !== (jk & Lk.Ab.LookPointed);
        if (null === this.mouseTurns && !wk) return Qk.KJ = 0, Qk.HJ = 0, void(Qk.pointedAt = void 0);
        let Tk;
        wk && (this.pointedAt.heading = rk, this.pointedAt.pitch = Yk, Tk = this.pointedAt);
        const {
          uA: ck
        } = this;
        ck.setViewHeading(function(kk, Rk, jk, rk, Yk, Qk) {
          return Qk.KJ = 0, Qk.HJ = 0, Qk.pointedAt = void 0, void 0 !== rk ? Yk ? (Qk.pointedAt = rk, kk) : (0, Jk.z)(rk.heading) : Yk ? (Qk.KJ = Rk, Qk.HJ = jk, kk) : (0, Jk.z)(kk + Rk)
        }(ck.getViewHeading(), kk, Rk, Tk, "look" === this.mouseTurns, Qk))
      }
      writeCentres(kk) {
        const Rk = this.next,
          jk = Math.min(kk.length, Lk.ie);
        for (let rk = 0; rk < jk; rk++)
          for (let jk = 0; jk < 3; jk++) Rk[3 * rk + jk] = Math.floor(kk[rk][jk] / Lk.C);
        this.setCentres(jk)
      }
      setCentres(kk) {
        const {
          EE: Rk,
          next: jk
        } = this;
        let rk = kk === this.centresLen;
        for (let Yk = 0; rk && Yk < 3 * kk; Yk++) rk = Rk[Yk] === jk[Yk];
        rk || (Rk.fill(0), Rk.set(jk.subarray(0, 3 * kk)), this.centresLen = kk, this.centresUnsent = !0, this.sendCentres())
      }
      sendCentres() {
        const kk = this.options.cmd();
        null !== kk && (0, Lk._f)(kk, 0, this.EE, this.centresLen) && (this.centresUnsent = !1)
      }
      screen() {
        var kk, Rk, jk;
        return null !== (kk = null === (Rk = (jk = this.options).screen) || void 0 === Rk ? void 0 : Rk.call(jk)) && void 0 !== kk ? kk : pj
      }
      hidden() {
        var kk;
        return (null !== (kk = this.options.isPageHidden) && void 0 !== kk ? kk : zj)()
      }
      now() {
        var kk, Rk, jk;
        return null !== (kk = null === (Rk = (jk = this.options).now) || void 0 === Rk ? void 0 : Rk.call(jk)) && void 0 !== kk ? kk : performance.now()
      }
    }
    var Hj = jk(933);
    var Zj = jk(41685);
    const oj = Lk.C * Lk.C * Lk.C,
      tj = Math.log2(Lk.C),
      Xj = Lk.C - 1,
      xj = 65535,
      Jj = Lk.P.BYTES / 4,
      Nj = new Uint16Array(oj);

    function vj(kk, Rk, jk) {
      return kk * Lk.C * Lk.C + Rk * Lk.C + jk
    }
    class fj {
      constructor(kk) {
        this.chunk = kk
      }
      get data() {
        return this.chunk.gameVoxels()
      }
      index(kk, Rk, jk) {
        return vj(kk, Rk, jk)
      }
    }
    class ij {
      constructor() {
        this.ids = new Map, this.cleared = new Set, this.layers = 0, this.patched = null, this.from = null
      }
    }
    class Vj {
      constructor(kk, Rk, jk, rk) {
        this.table = kk, this.slot = Rk, this.generation = jk, this.epoch = rk, this.tC = new fj(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = Nj, this.dataPtr = 0, this.dataBuffer = null, this.dataStamp = -1, this.version = 0, this.layers = null, this.layersVersion = -1, this.layersPtr = -1, this.staleLayers = 0
      }
      get Gjk() {
        return this.voxelData(), this.version === this.shownCore && this.writeCount === this.shownWrites || (this.shownCore = this.version, this.shownWrites = this.writeCount, this.shownVersion = this.table.nextVersion()), this.shownVersion
      }
      get pL() {
        const kk = this.gameVoxels(),
          Rk = this.layers ??= new Uint16Array(Lk.C);
        this.layersVersion === this.version && this.layersPtr === this.dataPtr || (this.layersVersion = this.version, this.layersPtr = this.dataPtr, this.staleLayers = -1);
        for (let jk = 0; 0 !== this.staleLayers; jk++) {
          const rk = 1 << jk;
          0 !== (this.staleLayers & rk) && (this.staleLayers &= ~rk, Rk[jk] = sj(kk, jk))
        }
        return Rk
      }
      voxelData() {
        return this.dataStamp === this.table.stamp && 0 !== this.data.length ? this.data : this.reread()
      }
      gameVoxels() {
        const kk = this.voxelData(),
          Rk = this.writes;
        if (null === Rk || 0 === Rk.ids.size) return kk;
        if (Rk.from !== kk) {
          const jk = Rk.patched ??= new Uint16Array(oj);
          jk.set(kk);
          for (const [kk, rk] of Rk.ids) jk[kk] = rk;
          Rk.from = kk
        }
        return Rk.patched
      }
      written(kk) {
        var Rk;
        return null === (Rk = this.writes) || void 0 === Rk ? void 0 : Rk.ids.get(kk)
      }
      hasWrites() {
        return null !== this.writes && 0 !== this.writes.ids.size
      }
      write(kk, Rk, jk) {
        const rk = this.writes ??= new ij;
        rk.ids.set(kk, Rk), jk && rk.cleared.add(kk), null !== rk.from && (rk.patched[kk] = Rk);
        const Yk = 1 << (kk >> tj & Xj);
        rk.layers |= Yk, this.staleLayers |= Yk, this.writeCount++
      }
      clearWrites() {
        const kk = this.writes;
        null !== kk && (this.staleLayers |= kk.layers, kk.ids.clear(), kk.cleared.clear(), kk.layers = 0, kk.from = null)
      }
      dataCleared(kk) {
        var Rk;
        return !0 === (null === (Rk = this.writes) || void 0 === Rk ? void 0 : Rk.cleared.has(kk))
      }
      reread() {
        this.dataStamp = this.table.stamp;
        const kk = this.table.slotWords(),
          Rk = this.slot * Jj;
        if (this.epoch !== this.table.epoch || Rk + Jj > kk.length || 0 === kk[Rk + 3] || kk[Rk + 2] !== this.generation) return this.data = Nj, this.dataPtr = 0, Nj;
        this.version = kk[Rk + 1];
        const jk = kk[Rk + 0],
          rk = kk.buffer;
        return jk === this.dataPtr && rk === this.dataBuffer || (this.dataPtr = jk, this.dataBuffer = rk, this.data = this.table.voxelsAt(rk, jk)), this.data
      }
    }

    function sj(kk, Rk) {
      const jk = kk[Rk * Lk.C];
      for (let rk = 0; rk < Lk.C; rk++) {
        const Yk = vj(rk, Rk, 0);
        for (let Rk = 0; Rk < Lk.C; Rk++)
          if (kk[Yk + Rk] !== jk) return xj
      }
      return jk
    }
    const uj = new Uint32Array(0);

    function Pj(kk, Rk, jk) {
      return vj(kk & Xj, Rk & Xj, jk & Xj)
    }
    class mj {
      constructor(kk, Rk) {
        this.memory = kk, this.apiView = Rk, this.chunks = new Map, this.written = [], this.lastKey = -1, this.lastChunk = void 0, this.slotsPtr = 0, this.slotsLen = 0, this.slotsBuffer = null, this.slots = uj, this.walkPtr = 0, this.walkLen = 0, this.walkBuffer = null, this.walk = uj, this.epoch = 0, this.stamp = 0, this.versions = 0, this.corruption = null
      }
      apply(kk, Rk, jk, rk, Yk, Qk) {
        if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, Qk === Lk.S.ResetAll) return this.chunks.clear(), this.epoch++, "reset";
        if (Qk !== Lk.S.Stored && Qk !== Lk.S.Unloaded) throw new Gk.e(`ChunkSlot flags ${Qk}`);
        const wk = (0, Zj.d)(kk, Rk, jk);
        if (wk < 0) return null;
        if (Qk === Lk.S.Unloaded) return this.chunks.delete(wk), null;
        const Tk = this.chunks.get(wk);
        return (null === Tk || void 0 === Tk ? void 0 : Tk.slot) === rk && Tk.generation === Yk || this.chunks.set(wk, new Vj(this, rk, Yk, this.epoch)), void 0 === Tk ? "arrived" : null
      }
      touch() {
        this.stamp++, this.clearOverlay(), this.viewWalkThrough()
      }
      refresh() {
        if (this.stamp++, this.corruption) throw this.corruption;
        const kk = this.apiView(),
          Rk = Lk.s.chunkSlotsPtr(kk, 0),
          jk = Lk.s.chunkSlotsLen(kk, 0);
        Rk === this.slotsPtr && jk === this.slotsLen || (this.slotsPtr = Rk, this.slotsLen = jk, this.slotsBuffer = null, this.slotWords()), this.viewWalkThrough(), this.clearOverlay()
      }
      viewWalkThrough() {
        const kk = this.apiView(),
          Rk = Lk.s.walkThroughPtr(kk, 0),
          jk = Lk.s.walkThroughLen(kk, 0);
        Rk === this.walkPtr && jk === this.walkLen || (this.walkPtr = Rk, this.walkLen = jk, this.walkBuffer = null, this.walkWords())
      }
      clearOverlay() {
        for (const kk of this.written) kk.clearWrites();
        this.written.length = 0
      }
      nextVersion() {
        return ++this.versions
      }
      slotWords() {
        const kk = this.memory().buffer;
        var Rk;
        kk !== this.slotsBuffer && (this.slotsBuffer = kk, this.slots = null !== (Rk = (0, Gk.p)(Uint32Array, kk, this.slotsPtr, this.slotsLen * Jj, "the chunk directory")) && void 0 !== Rk ? Rk : uj);
        return this.slots
      }
      voxelsAt(kk, Rk) {
        try {
          var jk;
          return null !== (jk = (0, Gk.p)(Uint16Array, kk, Rk, oj, "a chunk's voxels")) && void 0 !== jk ? jk : Nj
        } catch (rk) {
          if (!(rk instanceof Gk.e)) throw rk;
          return this.corruption ??= rk, Nj
        }
      }
      chunk(kk, Rk, jk) {
        var rk;
        return null !== (rk = this.chunks.get((0, Zj.d)(kk, Rk, jk))) && void 0 !== rk ? rk : null
      }
      isLoaded(kk, Rk, jk) {
        return void 0 !== this.chunkAt(Math.floor(kk), Math.floor(Rk), Math.floor(jk))
      }
      wT(kk, Rk, jk) {
        var rk;
        const Yk = Math.floor(kk),
          Qk = Math.floor(Rk),
          wk = Math.floor(jk),
          Tk = this.chunkAt(Yk, Qk, wk);
        if (!Tk) return 0;
        const ck = Pj(Yk, Qk, wk);
        return null !== (rk = Tk.written(ck)) && void 0 !== rk ? rk : Tk.voxelData()[ck]
      }
      setOverlay(kk, Rk, jk, rk) {
        let Yk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Qk = this.chunkAt(kk, Rk, jk);
        return !!Qk && (Qk.hasWrites() || this.written.push(Qk), Qk.write(Pj(kk, Rk, jk), rk, Yk), !0)
      }
      version(kk, Rk, jk) {
        var rk, Yk;
        return null !== (rk = null === (Yk = this.chunks.get((0, Zj.d)(kk, Rk, jk))) || void 0 === Yk ? void 0 : Yk.Gjk) && void 0 !== rk ? rk : null
      }
      scan(kk, Rk, jk, rk, Yk, Qk, wk, Tk) {
        const ck = Lk.C;
        let yk = 0;
        for (let Uk = Math.floor(Rk / ck); Uk * ck < Yk; Uk++) {
          const Ak = Uk * ck,
            Ck = Math.min(Yk - Ak, ck);
          for (let Yk = Math.floor(kk / ck); Yk * ck < rk; Yk++) {
            const Ek = Yk * ck,
              Gk = Math.min(rk - Ek, ck);
            for (let rk = Math.floor(jk / ck); rk * ck < Qk; rk++) {
              const Lk = this.chunks.get((0, Zj.d)(Yk, Uk, rk));
              if (!Lk) continue;
              const Dk = rk * ck,
                bk = Math.max(jk - Dk, 0),
                Bk = Math.min(Qk - Dk, ck),
                Ik = Lk.pL,
                dk = Lk.gameVoxels();
              for (let jk = Math.max(Rk - Ak, 0); jk < Ck; jk++) {
                const Rk = Ik[jk];
                if (Rk === xj || 0 !== wk[Rk]) {
                  yk++;
                  for (let Rk = Math.max(kk - Ek, 0); Rk < Gk; Rk++) {
                    const kk = vj(Rk, jk, 0);
                    for (let rk = bk; rk < Bk; rk++) {
                      const Yk = dk[kk + rk];
                      0 !== wk[Yk] && Tk.push(Ek + Rk, Ak + jk, Dk + rk, Yk)
                    }
                  }
                }
              }
            }
          }
        }
        return yk
      }
      columnTops(kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck) {
        ! function(kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck, yk, Uk) {
          const Ak = Hj.e.zA,
            Ck = Yk - jk;
          let Ek = Ck * (Qk - rk);
          yk.fill(0, 0, Ek);
          for (let Gk = Math.floor((Tk - 1) / Ak);
            (Gk + 1) * Ak > wk; Gk--) {
            const Lk = Gk * Ak;
            for (let Dk = Math.floor(jk / Ak); Dk * Ak < Yk; Dk++) {
              const bk = Dk * Ak,
                Bk = Math.max(jk - bk, 0),
                Ik = Math.min(Yk - bk, Ak);
              for (let Yk = Math.floor(rk / Ak); Yk * Ak < Qk; Yk++) {
                const dk = kk(Dk, Gk, Yk);
                if (!dk) continue;
                const lk = Yk * Ak,
                  Sk = Math.max(rk - lk, 0),
                  qk = Math.min(Qk - lk, Ak),
                  nk = dk.pL,
                  Kk = dk.tC,
                  ak = Kk.data;
                for (let kk = Math.min(Tk - 1 - Lk, Ak - 1); kk >= Math.max(wk - Lk, 0); kk--) {
                  const Yk = nk[kk],
                    Qk = Yk === Rk;
                  if (Qk || 0 !== ck[Yk]) {
                    for (let Rk = Bk; Rk < Ik; Rk++)
                      for (let wk = Sk; wk < qk; wk++) {
                        const Tk = (lk + wk - rk) * Ck + bk + Rk - jk;
                        if (0 !== yk[Tk]) continue;
                        const Ak = Qk ? ak[Kk.index(Rk, kk, wk)] : Yk;
                        0 !== ck[Ak] && (yk[Tk] = Ak, Uk[Tk] = Lk + kk, Ek--)
                      }
                    if (0 === Ek) return
                  }
                }
              }
            }
          }
        }(((kk, Rk, jk) => {
          var rk;
          return null !== (rk = this.chunks.get((0, Zj.d)(kk, Rk, jk))) && void 0 !== rk ? rk : null
        }), xj, kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck)
      }
      dataCleared(kk, Rk, jk) {
        var rk;
        const Yk = Math.floor(kk),
          Qk = Math.floor(Rk),
          wk = Math.floor(jk);
        return !0 === (null === (rk = this.chunkAt(Yk, Qk, wk)) || void 0 === rk ? void 0 : rk.dataCleared(Pj(Yk, Qk, wk)))
      }
      isWalkThrough(kk) {
        if (!Number.isInteger(kk) || kk < 0 || kk > 65535) return !1;
        const Rk = this.walkWords(),
          jk = kk >>> 5;
        return jk < Rk.length && 1 === (Rk[jk] >>> (31 & kk) & 1)
      }
      walkWords() {
        const kk = this.memory().buffer;
        var Rk;
        kk !== this.walkBuffer && (this.walkBuffer = kk, this.walk = null !== (Rk = (0, Gk.p)(Uint32Array, kk, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== Rk ? Rk : uj);
        return this.walk
      }
      chunkAt(kk, Rk, jk) {
        if ((0 | kk) !== kk || (0 | Rk) !== Rk || (0 | jk) !== jk) return;
        const rk = (0, Zj.d)(kk >> tj, Rk >> tj, jk >> tj);
        return rk !== this.lastKey && (this.lastKey = rk, this.lastChunk = this.chunks.get(rk)), this.lastChunk
      }
    }
    var hj = jk(46387),
      gj = jk(45286),
      ej = jk(45385),
      Wj = jk(38757),
      Oj = jk(21),
      Mj = jk(46392),
      kr = jk(42267),
      Rr = jk(39035),
      jr = jk(46397);
    const rr = {
        now: () => performance.now(),
        after: (kk, Rk) => {
          const jk = setTimeout(Rk, kk);
          return () => {
            clearTimeout(jk)
          }
        }
      },
      Yr = jr.e / jr.i * 1e3 + 200;
    class Qr {
      constructor(kk, Rk, jk) {
        this.send = kk, this.isSuspended = Rk, this.clock = jk, this.sentAt = [], this.held = [], this.cancelFlush = null
      }
      push(kk, Rk) {
        const jk = (0, jr.l)(kk, Rk);
        null !== jk && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(kk)}: 100 are already waiting to be sent`) : (this.held.push({
          message: jk,
          heldAt: this.clock.now()
        }), this.scheduleFlush()) : this.sendNow(jk))
      }
      clear() {
        this.held.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
      }
      canSend() {
        return this.sentAt.length < jr.e || this.clock.now() - this.sentAt[0] >= Yr
      }
      sendNow(kk) {
        this.sentAt.push(this.clock.now()), this.sentAt.length > jr.e && this.sentAt.shift(), this.send(kk)
      }
      dropIfExpired() {
        if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= jr.f) return;
        const kk = this.held.map((kk => {
          let {
            message: Rk
          } = kk;
          return Rk.Rc
        }));
        this.held.length = 0, console.warn(`Dropping ${kk.length} game messages, the oldest held over ${jr.f} ms: ${JSON.stringify(kk)}`)
      }
      scheduleFlush() {
        if (null !== this.cancelFlush) return;
        const kk = this.isSuspended() ? 250 : this.sentAt[0] + Yr - this.clock.now();
        this.cancelFlush = this.clock.after(kk, (() => {
          for (this.cancelFlush = null, this.dropIfExpired(); this.held.length > 0 && !this.isSuspended() && this.canSend();) {
            const kk = this.held[0];
            this.held.shift(), this.sendNow(kk.message)
          }
          this.held.length > 0 && this.scheduleFlush()
        }))
      }
    }
    var wr = jk(4368),
      Tr = jk.n(wr);
    const cr = [1, 1, 1];

    function yr(kk) {
      if (!kk) return [...cr];
      try {
        const [Rk, jk, rk] = Tr()(kk).rgb().array();
        return [Rk / 255, jk / 255, rk / 255]
      } catch (Rk) {
        return console.warn(`Invalid groundArrowPath colour "${kk}":`, Rk), [...cr]
      }
    }
    var Ur = jk(38751),
      Ar = jk(38736);
    const Cr = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", "mobGolem", "mobGorilla", "mobHorse", "mobKnight", "mobPig", "mobReaver", "mobSheep", "mobSkeleton", "mobStag", "mobStalker", "mobWarper", "mobWraith", "mobZombie", "note", "phoneAndMoney", "police", "randomBeep", "randomCannon", "randomCash", "randomExp", "randomFallsmall", "randomFire", "randomFirecracker", "randomItems", "randomLaugh", "randomMagic", "randomSplash", "rpg", "step", "survivalFactory", "town", "weather"],
      Er = [
        ["ZombieGrunt1", 34],
        ["ZombieGrunt2", 34],
        ["ZombieGrunt3", 34],
        ["ZombieHurt1", 34],
        ["ZombieHurt2", 34],
        ["ZombieHurt3", 34],
        ["ZombieHurt4", 34],
        ["bass", 35],
        ["bassattack", 35],
        ["bd", 35],
        ["bearRoar1", 15],
        ["bearRoar2", 15],
        ["bearRoar3", 15],
        ["bearRoar4", 15],
        ["bearRoar5", 15],
        ["beep", 38],
        ["bigDrumSwish1", 35],
        ["bigDrumSwish2", 35],
        ["bigDrumSwish3", 35],
        ["bow", 45],
        ["bucketEmpty1", 45],
        ["bucketEmpty2", 45],
        ["bucketEmpty3", 45],
        ["bucketFill1", 45],
        ["bucketFill2", 45],
        ["bucketFill3", 45],
        ["bullet_shell_bounce_general_07", 8],
        ["bullet_shell_bounce_general_08", 8],
        ["burp", 45],
        ["cameraShutter", 36],
        ["cannonFire1", 39],
        ["cannonFire2", 39],
        ["cannonFire3", 39],
        ["carCrash", 1],
        ["carDoorClose", 1],
        ["carDoorOpen", 1],
        ["carDriveLoop", 1],
        ["carEngineStart", 1],
        ["carHorn", 1],
        ["carIdleLoop", 1],
        ["carLockChirp", 1],
        ["cashRegister", 40],
        ["catHiss1", 16],
        ["catHiss2", 16],
        ["catHiss3", 16],
        ["catHiss4", 16],
        ["catHurt1", 16],
        ["catHurt2", 16],
        ["catHurt3", 16],
        ["catMeow1", 16],
        ["catMeow2", 16],
        ["catMeow3", 16],
        ["catMeow4", 16],
        ["catMeow5", 16],
        ["caughtFish", 6],
        ["chestClose", 45],
        ["chestOpen", 45],
        ["cloth1", 4],
        ["cloth2", 4],
        ["cloth3", 4],
        ["cloth4", 4],
        ["coinsDrop", 36],
        ["cowHurt1", 17],
        ["cowMoo1", 17],
        ["cowMoo2", 17],
        ["cowMoo3", 17],
        ["croneAttack1", 18],
        ["croneHurt1", 18],
        ["croneIdle1", 18],
        ["crowdAmbience", 2],
        ["crowdCheer", 2],
        ["crowdMurmur", 52],
        ["cryptWhoosh", 3],
        ["deerGrunt1", 19],
        ["deerHurt1", 19],
        ["dogBark1", 20],
        ["dogBark2", 20],
        ["dogBark3", 20],
        ["dogGrowl1", 20],
        ["dogGrowl2", 20],
        ["dogGrowl3", 20],
        ["dogHurt1", 20],
        ["dogHurt2", 20],
        ["doorClose", 45],
        ["doorClose2", 45],
        ["doorKnock", 3],
        ["doorOpen-bloxd1", 45],
        ["doorOpen-bloxd2", 45],
        ["doorbell", 52],
        ["drink", 45],
        ["drumSwish1", 35],
        ["drumSwish2", 35],
        ["eat1", 45],
        ["equip_leather1", 45],
        ["exp_collect", 41],
        ["exp_levelup", 41],
        ["extinguisherSpray", 5],
        ["fallsmall", 42],
        ["fennecYip1", 21],
        ["fennecYip2", 21],
        ["fennecYip3", 21],
        ["fireAlarmBell", 5],
        ["fireBurn", 43],
        ["fireCrackle", 5],
        ["fireTruckHorn", 5],
        ["firecracker1", 44],
        ["firecracker2", 44],
        ["firecracker3", 44],
        ["firecracker4", 44],
        ["futureStrangePulse", 3],
        ["game_start_countdown_01", 7],
        ["game_start_countdown_02", 7],
        ["game_start_countdown_03", 7],
        ["game_start_countdown_final", 7],
        ["gateCreak", 52],
        ["glass1", 4],
        ["glass2", 4],
        ["glass3", 4],
        ["golemGrunt1", 22],
        ["golemGrunt2", 22],
        ["gorillaIdle1", 23],
        ["gorillaIdle2", 23],
        ["gorillaIdle3", 23],
        ["gorillaIdle4", 23],
        ["gorillaRoar1", 23],
        ["grass1", 4],
        ["grass2", 4],
        ["grass3", 4],
        ["grass4", 4],
        ["gravel1", 4],
        ["gravel2", 4],
        ["gravel3", 4],
        ["gravel4", 4],
        ["handcuffsLock", 37],
        ["harp_pling", 35],
        ["hat", 35],
        ["hauntedHorrorImpact", 3],
        ["headshot_04", 8],
        ["headshot_06", 8],
        ["headshot_08", 8],
        ["headshot_11", 8],
        ["hit1", 50],
        ["hit2", 50],
        ["hit3", 50],
        ["hoeTill1", 45],
        ["hoeTill2", 45],
        ["hoeTill3", 45],
        ["hoeTill4", 45],
        ["horrorAccent1", 3],
        ["horrorFright", 3],
        ["horrorMaleDrone", 3],
        ["horseHurt1", 24],
        ["horseHurt2", 24],
        ["horseIdle1", 24],
        ["horseIdle2", 24],
        ["horseIdle3", 24],
        ["indicatorTick", 1],
        ["intensiveRainLoop", 3],
        ["jobComplete", 36],
        ["keysJingle", 52],
        ["kidsPlaying", 52],
        ["knightGrunt1", 25],
        ["knightGrunt2", 25],
        ["knightGrunt3", 25],
        ["laugh1", 46],
        ["laugh2", 46],
        ["laugh3", 46],
        ["lavaEnter", 14],
        ["lavaExit", 14],
        ["lavaFlow", 0],
        ["lavaNear", 14],
        ["lavaPop1", 14],
        ["lavaPop2", 14],
        ["lavaPop3", 14],
        ["levelup", 35],
        ["lowDrum1", 35],
        ["lowDrum2", 35],
        ["lowDrum3", 35],
        ["magicAccent1", 47],
        ["magicAccent2", 47],
        ["magicAccent3", 47],
        ["magicAccent4", 47],
        ["messageReceive", 36],
        ["metalDoorKnock", 3],
        ["ominousBellHit", 3],
        ["parkBirds", 52],
        ["phoneNotify", 36],
        ["phoneTap", 36],
        ["phoneVibrate", 36],
        ["pickUp", 4],
        ["pigHurt1", 26],
        ["pigHurt2", 26],
        ["pigHurt3", 26],
        ["pigOink1", 26],
        ["pigOink2", 26],
        ["pigOink3", 26],
        ["pigOink4", 26],
        ["pigOink5", 26],
        ["pistol_cock_01", 9],
        ["pistol_cock_02", 9],
        ["pistol_cock_03", 9],
        ["pistol_cock_06", 9],
        ["pistol_magazine_load_01", 9],
        ["pistol_magazine_load_02", 9],
        ["pistol_magazine_load_03", 9],
        ["pistol_magazine_unload_01", 9],
        ["pistol_magazine_unload_02", 9],
        ["pistol_magazine_unload_03", 9],
        ["pistol_shot_01", 9],
        ["pistol_shot_02", 9],
        ["pistol_shot_03", 9],
        ["pistol_shot_04", 9],
        ["pistol_shot_05", 9],
        ["pulseFromTheDark", 3],
        ["radioBeep", 37],
        ["radioChatter", 37],
        ["rainLoop", 53],
        ["rainOnRoofLoop", 53],
        ["reaverAttack1", 27],
        ["reaverAttack2", 27],
        ["reaverAttack3", 27],
        ["reaverGrunt1", 27],
        ["reaverGrunt2", 27],
        ["reaverGrunt3", 27],
        ["reel", 6],
        ["refereeWhistle", 2],
        ["reverseBeep", 1],
        ["rifle_cock_01", 10],
        ["rifle_cock_02", 10],
        ["rifle_magazine_load_01", 10],
        ["rifle_magazine_load_02", 10],
        ["rifle_magazine_load_03", 10],
        ["rifle_magazine_unload_01", 10],
        ["rifle_magazine_unload_02", 10],
        ["rifle_magazine_unload_04", 10],
        ["rifle_shot_01", 10],
        ["rifle_shot_02", 10],
        ["rifle_shot_03", 10],
        ["rifle_shot_04", 10],
        ["rocketEngineLoop", 51],
        ["rpgBeltCloth1", 49],
        ["rpgBeltCloth2", 49],
        ["rpgBeltHandle1", 49],
        ["rpgBeltHandle2", 49],
        ["rpgBookClose", 49],
        ["rpgBookFlip1", 49],
        ["rpgBookFlip2", 49],
        ["rpgBookFlip3", 49],
        ["rpgBookOpen", 49],
        ["rpgBookPlace1", 49],
        ["rpgBookPlace2", 49],
        ["rpgBookPlace3", 49],
        ["rpgChop", 49],
        ["rpgCloth1", 49],
        ["rpgCloth2", 49],
        ["rpgCloth3", 49],
        ["rpgCloth4", 49],
        ["rpgCreak1", 49],
        ["rpgCreak2", 49],
        ["rpgCreak3", 49],
        ["rpgDoorClose1", 49],
        ["rpgDoorClose2", 49],
        ["rpgDoorClose3", 49],
        ["rpgDoorClose4", 49],
        ["rpgDoorOpen1", 49],
        ["rpgDoorOpen2", 49],
        ["rpgDrawKnife1", 49],
        ["rpgDrawKnife2", 49],
        ["rpgDrawKnife3", 49],
        ["rpgDropLeather", 49],
        ["rpgFootstep00", 49],
        ["rpgFootstep01", 49],
        ["rpgFootstep02", 49],
        ["rpgFootstep03", 49],
        ["rpgFootstep04", 49],
        ["rpgFootstep05", 49],
        ["rpgFootstep06", 49],
        ["rpgFootstep07", 49],
        ["rpgFootstep08", 49],
        ["rpgFootstep09", 49],
        ["rpgHandleCoins1", 49],
        ["rpgHandleCoins2", 49],
        ["rpgHandleSmallLeather1", 49],
        ["rpgHandleSmallLeather2", 49],
        ["rpgKnifeSlice1", 49],
        ["rpgKnifeSlice2", 49],
        ["rpgMetalClick", 49],
        ["rpgMetalLatch", 49],
        ["rpgMetalPot1", 49],
        ["rpgMetalPot2", 49],
        ["rpgMetalPot3", 49],
        ["runningSteps", 37],
        ["sand1", 4],
        ["sand2", 4],
        ["sand3", 4],
        ["sand4", 4],
        ["seatbeltClick", 1],
        ["semiAuto_cock_01", 11],
        ["semiAuto_cock_02", 11],
        ["semiAuto_cock_03", 11],
        ["semiAuto_cock_04", 11],
        ["semiAuto_cock_05", 11],
        ["semiAuto_first_shot_01", 11],
        ["semiAuto_magazine_load_01", 11],
        ["semiAuto_magazine_load_02", 11],
        ["semiAuto_magazine_load_03", 11],
        ["semiAuto_magazine_load_04", 11],
        ["semiAuto_magazine_load_05", 11],
        ["semiAuto_magazine_unload_01", 11],
        ["semiAuto_magazine_unload_02", 11],
        ["semiAuto_magazine_unload_03", 11],
        ["semiAuto_magazine_unload_04", 11],
        ["semiAuto_shot_01", 11],
        ["semiAuto_shot_02", 11],
        ["semiAuto_shot_03", 11],
        ["semiAuto_shot_04", 11],
        ["semiAuto_shot_05", 11],
        ["semiAuto_shot_06", 11],
        ["semiAuto_shot_07", 11],
        ["semiAuto_shot_08", 11],
        ["semiAuto_tail_only_shot_01", 11],
        ["sheepBaa1", 28],
        ["sheepBaa2", 28],
        ["sheepBaa3", 28],
        ["sheepBaa4", 28],
        ["sheepHurt1", 28],
        ["shopDoorbell", 52],
        ["shotgun_cock_01", 12],
        ["shotgun_cock_02", 12],
        ["shotgun_cock_03", 12],
        ["shotgun_cock_04", 12],
        ["shotgun_cock_05", 12],
        ["shotgun_load_bullet_01", 12],
        ["shotgun_load_bullet_02", 12],
        ["shotgun_load_bullet_03", 12],
        ["shotgun_load_bullet_04", 12],
        ["shotgun_load_bullet_05", 12],
        ["shotgun_load_bullet_06", 12],
        ["shotgun_load_bullet_07", 12],
        ["shotgun_load_bullet_08", 12],
        ["shotgun_shot_01", 12],
        ["shotgun_shot_02", 12],
        ["shotgun_shot_03", 12],
        ["shotgun_shot_04", 12],
        ["sirenChirp", 37],
        ["sirenWail", 37],
        ["sirenYelp", 37],
        ["skeletonRattle1", 29],
        ["skeletonRattle2", 29],
        ["skeletonRattle3", 29],
        ["skeletonRattle4", 29],
        ["snare", 35],
        ["snow1", 4],
        ["snow2", 4],
        ["snow3", 4],
        ["snow4", 4],
        ["sonarBeep", 35],
        ["splash1", 48],
        ["stagGrunt1", 30],
        ["stagHurt1", 30],
        ["stalkerAttack1", 31],
        ["stalkerIdle1", 31],
        ["step_cloth1", 50],
        ["step_cloth2", 50],
        ["step_cloth3", 50],
        ["step_cloth4", 50],
        ["step_grass1", 50],
        ["step_grass2", 50],
        ["step_grass3", 50],
        ["step_grass4", 50],
        ["step_grass5", 50],
        ["step_gravel1", 50],
        ["step_gravel2", 50],
        ["step_gravel3", 50],
        ["step_gravel4", 50],
        ["step_sand2", 50],
        ["step_sand3", 50],
        ["step_sand4", 50],
        ["step_sand5", 50],
        ["step_snow1", 50],
        ["step_snow2", 50],
        ["step_snow3", 50],
        ["step_snow4", 50],
        ["step_stone1", 50],
        ["step_stone2", 50],
        ["step_stone3", 50],
        ["step_stone4", 50],
        ["step_stone5", 50],
        ["step_stone6", 50],
        ["step_wood1", 50],
        ["step_wood2", 50],
        ["step_wood3", 50],
        ["step_wood4", 50],
        ["step_wood5", 50],
        ["step_wood6", 50],
        ["stone1", 4],
        ["stone2", 4],
        ["stone3", 4],
        ["stone4", 4],
        ["stunZap", 37],
        ["submachine_cock_01", 13],
        ["submachine_cock_02", 13],
        ["submachine_cock_03", 13],
        ["submachine_cock_04", 13],
        ["submachine_first_shot_01", 13],
        ["submachine_magazine_load_01", 13],
        ["submachine_magazine_load_02", 13],
        ["submachine_magazine_load_03", 13],
        ["submachine_magazine_load_04", 13],
        ["submachine_magazine_unload_01", 13],
        ["submachine_magazine_unload_02", 13],
        ["submachine_magazine_unload_03", 13],
        ["submachine_shot_01", 13],
        ["submachine_shot_02", 13],
        ["submachine_shot_03", 13],
        ["submachine_shot_04", 13],
        ["submachine_shot_05", 13],
        ["submachine_shot_06", 13],
        ["submachine_shot_07", 13],
        ["submachine_shot_08", 13],
        ["submachine_shot_09", 13],
        ["submachine_tail_only_shot_01", 13],
        ["successfulBowHit", 45],
        ["suspenseRiser", 3],
        ["sweep6", 50],
        ["thunderRain", 53],
        ["tillPurchase", 36],
        ["trapdoorOpen", 45],
        ["trumpetFlare", 35],
        ["trumpetNote1", 35],
        ["trumpetNote2", 35],
        ["trumpetNote3", 35],
        ["tyreScreech", 1],
        ["uiClick", 36],
        ["vanIdleLoop", 1],
        ["warperGrunt1", 32],
        ["warperGrunt2", 32],
        ["warperGrunt3", 32],
        ["warperGrunt4", 32],
        ["warperGrunt5", 32],
        ["warperPhase1", 32],
        ["warperPhase2", 32],
        ["waterBubble1", 14],
        ["waterBubble2", 14],
        ["waterBubble3", 14],
        ["waterDive", 14],
        ["waterEnter1", 14],
        ["waterEnter2", 14],
        ["waterMove", 14],
        ["waterSwim1", 14],
        ["waterSwim2", 14],
        ["waterSwim3", 14],
        ["waterSwim4", 14],
        ["waterUnder", 14],
        ["whistle", 37],
        ["wood1", 4],
        ["wood2", 4],
        ["wood3", 4],
        ["wood4", 4],
        ["wraithGrunt1", 33],
        ["wraithGrunt2", 33],
        ["wraithHurt", 33],
        ["zapAccent1", 3],
        ["zapAccent2", 3]
      ],
      Gr = Er.map((kk => {
        let [Rk] = kk;
        return Rk
      })),
      Lr = Uint8Array.from(Er, (kk => {
        let [, Rk] = kk;
        return Rk
      })),
      Dr = {
        semi_automatic: 11,
        submachine: 13,
        rifle: 10,
        pistol: 9,
        shotgun: 12
      },
      br = 8,
      Br = [
        [20, 3],
        [23, 3],
        [26, 2],
        [30, 3],
        [57, 4],
        [83, 2],
        [86, 2],
        [115, 3],
        [125, 4],
        [129, 4],
        [137, 4],
        [171, 3],
        [198, 4],
        [202, 3],
        [205, 3],
        [208, 5],
        [227, 2],
        [229, 3],
        [232, 3],
        [235, 4],
        [292, 4],
        [297, 5],
        [303, 5],
        [308, 4],
        [312, 8],
        [327, 5],
        [332, 8],
        [340, 4],
        [352, 4],
        [362, 4],
        [366, 5],
        [371, 4],
        [375, 4],
        [379, 4],
        [383, 6],
        [389, 6],
        [395, 4],
        [400, 4],
        [405, 4],
        [409, 3],
        [412, 9],
        [442, 3],
        [446, 2],
        [449, 4],
        [455, 4]
      ];
    var Ir = jk(13239),
      dr = jk(38711),
      lr = jk(1720),
      Sr = jk(38745);
    const qr = "waterEnter",
      nr = "waterDive",
      Kr = "waterSwim",
      ar = "waterUnder",
      pr = "waterMove",
      zr = "waterBubble",
      Fr = [ar, pr],
      Hr = [qr, nr, Kr, zr, ...Fr];
    var Zr = jk(38705),
      or = jk(961);
    class tr {
      constructor(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : or.d;
        this.sound = kk, this.onError = Rk, this.idle = jk, this.queue = [], this.asked = new Set, this.cancelIdle = null, this.gen = 0, this.onIdle = kk => {
          this.cancelIdle = null;
          try {
            if (kk.timeRemaining() >= 1) {
              let kk = this.queue.shift();
              for (; void 0 !== kk && !this.load(kk);) kk = this.queue.shift()
            }
          } catch (Rk) {
            this.onError(Rk)
          } finally {
            this.schedule()
          }
        }
      }
      preload(kk) {
        const Rk = [...kk].sort(((kk, Rk) => kk - Rk));
        for (const jk of Rk) this.asked.has(jk) || (this.asked.add(jk), this.queue.push(jk));
        this.schedule()
      }
      cancel() {
        var kk;
        this.queue.length = 0, this.asked.clear(), this.gen++, null === (kk = this.cancelIdle) || void 0 === kk || kk.call(this), this.cancelIdle = null
      }
      schedule() {
        null === this.cancelIdle && this.queue.length > 0 && (this.cancelIdle = this.idle(this.onIdle))
      }
      load(kk) {
        const Rk = this.sound(kk, !1),
          jk = this.sound(kk, !0),
          [rk, Yk] = "unloaded" === Rk.state() && "unloaded" !== jk.state() ? [jk, Rk] : [Rk, jk],
          Qk = this.gen,
          wk = () => {
            try {
              Qk === this.gen && "unloaded" === Yk.state() && Yk.load()
            } catch (kk) {
              this.onError(kk)
            }
          },
          Tk = rk.state();
        return "unloaded" === Tk ? (rk.once("load", wk), rk.load(), !0) : "unloaded" === Yk.state() && ("loading" === Tk ? (rk.once("load", wk), !1) : (Yk.load(), !0))
      }
    }
    var Xr = jk(44075);

    function xr(kk) {
      var Rk;
      const jk = function(kk) {
        let Rk = 0,
          jk = Gr.length;
        for (; Rk < jk;) {
          const rk = Rk + jk >>> 1;
          Gr[rk] < kk ? Rk = rk + 1 : jk = rk
        }
        return Rk
      }(kk);
      if ("" === kk || null === (Rk = Gr[jk]) || void 0 === Rk || !Rk.startsWith(kk)) return null;
      if (Gr[jk] === kk) return [jk, 1];
      let rk = jk + 1;
      for (; rk < Gr.length && Gr[rk].startsWith(kk);) rk++;
      return [jk, rk - jk]
    }

    function Jr(kk) {
      let [Rk, jk] = kk, rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
      return 1 === jk ? Rk : Rk + Math.floor(rk() * jk)
    }

    function Nr(kk) {
      for (const Rk of Br)
        if (Rk[0] <= kk && kk < Rk[0] + Rk[1]) return Rk;
      return null
    }

    function vr(kk) {
      const Rk = [];
      for (const jk of kk) {
        const kk = xr(jk);
        if (null !== kk)
          for (let jk = kk[0]; jk < kk[0] + kk[1]; jk++) Rk.push(jk)
      }
      return Rk
    }

    function fr(kk) {
      const Rk = [];
      for (let jk = 0; jk < Lr.length; jk++) Lr[jk] === kk && Rk.push(jk);
      return Rk
    }
    const ir = {
        coneInnerAngle: 360,
        coneOuterAngle: 360,
        coneOuterGain: 0,
        distanceModel: "inverse",
        maxDistance: 1e3,
        panningModel: "HRTF",
        rolloffFactor: 1
      },
      Vr = Hj.e.yE * Hj.e.playerEyeToHeightRatio,
      sr = [0, 0, -1, 0, 1, 0],
      ur = Cr.indexOf("note");

    function Pr(kk) {
      return kk >= 0 ? Math.min(1, kk) : 0
    }
    class mr {
      constructor(kk, Rk, jk, rk, Yk) {
        this.group = kk, this.loudness = Rk, this.startMs = jk, this.howl = rk, this.host = Yk, this.id = 0, this.direct = !1
      }
      getDurationMs() {
        const kk = this.host.alive(this.id);
        return kk ? 1e3 * this.howl.duration(this.id) / kk.rate : 0
      }
      isAlive() {
        return void 0 !== this.host.alive(this.id)
      }
      canStop() {
        return this.isAlive() && (this.direct || this.host.started(this.id)) && this.howl.playing(this.id) && !this.howl._playLock
      }
      stop() {
        this.host.drop(this.id)
      }
    }
    class hr {
      constructor(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          rk = arguments.length > 3 ? arguments[3] : void 0;
        this.createHowl = kk, this.listener = Rk, this.now = jk, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwater = !1, this.waterNear = !1, this.loader = void 0, this.voices = new Zr.b, this.failed = new Set, this.started = new Set, this.voiceHost = {
          alive: kk => this.aliveVoice(kk),
          started: kk => this.started.has(kk),
          drop: kk => {
            var Rk;
            null === (Rk = this.live.get(kk)) || void 0 === Rk || Rk.howl.stop(kk), this.forget(kk)
          }
        }, this.handlers = {
          playSound: (kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck) => {
            if (rk >= Gr.length) return;
            const yk = 0 !== (Yk & Lk.ve.Loop);
            (0, lr.s)("audio") && Gr[rk].startsWith("water") && (0, lr.k)("audio", `water: play ${Gr[rk]} volume ${wk.toFixed(2)}${yk?" loop":""}${Yk&Lk.ve.TwoD?"":" spatial (not the local player's)"}`), Yk & Lk.ve.TwoD ? this.start(rk, !1, wk, Qk, Tk, yk, Nr(rk)) : this.startSpatial(rk, wk, Qk, Tk, yk, kk, Rk, jk, ck, this.earDistSq(kk, Rk, jk), Nr(rk))
          },
          soundPos: (kk, Rk, jk, rk) => {
            const Yk = this.core.get(rk);
            var Qk;
            void 0 !== Yk && (null === (Qk = this.live.get(Yk)) || void 0 === Qk || Qk.howl.pos(jk, Rk, kk, Yk))
          },
          soundSet: (kk, Rk, jk, rk) => {
            const Yk = this.core.get(kk),
              Qk = void 0 === Yk ? void 0 : this.live.get(Yk);
            void 0 !== Yk && Qk && (this.setRel(Yk, Rk), Qk.rate = jk, Qk.howl.rate(jk, Yk), Qk.spatial && Qk.howl.pannerAttr({
              refDistance: rk
            }, Yk))
          },
          soundFade: (kk, Rk, jk, rk) => {
            const Yk = this.core.get(kk);
            void 0 !== Yk && this.fade(Yk, Rk, jk, 0 !== (rk & Lk.se.StopAfter))
          },
          soundStop: kk => {
            const Rk = this.core.get(kk);
            var jk;
            void 0 !== Rk && (null === (jk = this.live.get(Rk)) || void 0 === jk || jk.howl.stop(Rk), this.forget(Rk))
          },
          soundReset: () => {
            this.stopCore()
          }
        }, this.loader = new tr(((kk, Rk) => this.howl(kk, Rk)), (kk => {
          this.errors++, console.error("Audio preload failed", kk)
        }), rk)
      }
      preload(kk) {
        this.loader.preload(kk)
      }
      cancelPreload() {
        this.loader.cancel()
      }
      freeSoundsAfterGame() {
        for (let kk = 0; kk < Gr.length; kk++) {
          if (dr.e.has(Cr[Lr[kk]])) continue;
          const Rk = [];
          for (const jk of [!1, !0]) {
            const rk = gr(kk, jk),
              Yk = this.howls.get(rk);
            void 0 !== Yk && "loading" !== Yk.state() && Rk.push({
              key: rk,
              howl: Yk
            })
          }
          if (Rk.some((kk => {
              let {
                howl: Rk
              } = kk;
              return "loaded" === Rk.state()
            })))
            for (const {
                key: kk,
                howl: jk
              }
              of Rk) this.howls.delete(kk), "loaded" === jk.state() ? (0, Ir.i)(jk) : jk.unload()
        }
      }
      onAudioEvent(kk, Rk, jk, rk) {
        if (kk < Lk.n.PlaySound || kk > Lk.n.SoundReset) return !1;
        try {
          return (0, Lk.Ge)(kk, Rk, jk, rk, this.handlers)
        } catch (Yk) {
          return this.errors++, console.error("Audio event failed", Yk), !0
        }
      }
      applyListener(kk) {
        const Rk = 0 !== Lk.u.underwater(kk, 0);
        Rk !== this.underwater && (this.underwater = Rk, this.listener.muffle(Rk));
        const jk = 0 !== Lk.u.waterNear(kk, 0);
        if (jk !== this.waterNear && (this.waterNear = jk, jk)) try {
          for (const kk of vr(Fr)) {
            const Rk = this.howl(kk, !1);
            "unloaded" === Rk.state() && Rk.load()
          }
        } catch (Qk) {
          this.errors++, console.error("Audio preload failed", Qk)
        }
        const rk = this.nextPose;
        for (let wk = 0; wk < 3; wk++) rk[2 - wk] = Lk.u.listener(kk, 0, wk), rk[5 - wk] = Lk.u.forward(kk, 0, wk), rk[8 - wk] = Lk.u.up(kk, 0, wk);
        0 === rk[3] && 0 === rk[4] && 0 === rk[5] && rk.set(this.posed ? this.pose.subarray(3) : sr, 3);
        for (let wk = 0; wk < 9; wk++)
          if (!Number.isFinite(rk[wk])) return;
        const Yk = this.pose;
        if (this.posed) {
          let kk = !0;
          for (let Rk = 0; Rk < 9 && kk; Rk++) kk = rk[Rk] === Yk[Rk];
          if (kk) return
        }
        this.listener.apply(rk) && (Yk.set(rk), this.posed = !0)
      }
      playGame(kk, Rk, jk, rk, Yk, Qk, wk) {
        const Tk = xr(kk);
        if (null === Tk) return Xr.c;
        const ck = Jr(Tk),
          yk = Tk[1] > 1 ? Tk : null;
        if (!jk) {
          const {
            howl: kk,
            id: jk
          } = this.start(ck, !1, Rk, 0, 1, wk, yk);
          return this.gameSound(kk, jk, !1)
        }
        const Uk = jk[0],
          Ak = jk[1] + Vr,
          Ck = jk[2];
        if (!Number.isFinite(Uk) || !Number.isFinite(Ak) || !Number.isFinite(Ck)) return Xr.c;
        let Ek;
        if (rk) {
          const kk = Uk - rk[0],
            Rk = Ak - rk[1],
            jk = Ck - rk[2];
          if (Ek = kk * kk + Rk * Rk + jk * jk, Ek > Yk * Yk) return Xr.c
        } else Ek = this.earDistSq(Uk, Ak, Ck);
        const Gk = this.startSpatial(ck, Rk, 0, 1, wk, Uk, Ak, Ck, Qk, Ek, yk);
        return Gk ? this.gameSound(Gk.howl, Gk.id, !0) : Xr.c
      }
      setMaster(kk, Rk) {
        this.level = Pr(kk);
        const jk = Rk ? this.level : 0;
        if (jk !== this.master) {
          this.master = jk;
          for (const [kk, Rk] of this.live) Rk.fadeMs = 0, Rk.gain = Rk.rel * this.master, (0, Ir.f)(Rk.howl, Rk.gain, kk)
        }
      }
      liftMuffle() {
        this.underwater = !1, this.waterNear = !1, this.listener.muffle(!1)
      }
      stopCore() {
        for (const Rk of [...this.core.values()]) {
          var kk;
          null === (kk = this.live.get(Rk)) || void 0 === kk || kk.howl.stop(Rk)
        }
        this.core.clear()
      }
      stopAll() {
        this.liftMuffle(), this.cancelPreload();
        for (const [kk, Rk] of [...this.live]) Rk.howl.stop(kk), this.forget(kk);
        this.core.clear()
      }
      gameSound(kk, Rk, jk) {
        const rk = {
          stop: () => (this.live.has(Rk) && kk.stop(Rk), rk),
          fade: (kk, jk, Yk) => {
            var Qk, wk;
            const Tk = this.level > 0 ? jk / this.level : jk > 0 && null !== (Qk = null === (wk = this.live.get(Rk)) || void 0 === wk ? void 0 : wk.rel) && void 0 !== Qk ? Qk : 0;
            return this.fade(Rk, Tk, Yk, !1), rk
          },
          rate: jk => {
            const Yk = this.live.get(Rk);
            return Yk && (Yk.rate = function(kk) {
              return kk > 0 && kk < 1 / 0 ? kk : 1
            }(jk), kk.rate(Yk.rate, Rk)), rk
          },
          getVolume: () => {
            var kk, jk;
            return (null !== (kk = null === (jk = this.live.get(Rk)) || void 0 === jk ? void 0 : jk.rel) && void 0 !== kk ? kk : 0) * this.level
          },
          getRelativeVolume: () => {
            var kk, jk;
            return null !== (kk = null === (jk = this.live.get(Rk)) || void 0 === jk ? void 0 : jk.rel) && void 0 !== kk ? kk : 0
          },
          setRelativeVolume: kk => (this.setRel(Rk, kk), rk),
          setPannerAttr: Yk => {
            if (jk && this.live.has(Rk)) {
              const jk = {
                ...ir,
                refDistance: Wj.g
              };
              for (const [kk, Rk] of Object.entries(Yk)) "number" !== typeof Rk && "string" !== typeof Rk || (jk[kk] = Rk);
              kk.pannerAttr({
                coneOuterAngle: jk.coneOuterAngle
              }, Rk), kk.pannerAttr(jk, Rk)
            }
            return rk
          },
          setPosition: Yk => (jk && this.live.has(Rk) && Number.isFinite(Yk[0] + Yk[1] + Yk[2]) && kk.pos(Yk[2], Yk[1], Yk[0], Rk), rk),
          setMuffle: jk => (this.live.has(Rk) && this.listener.muffleSound(kk, Rk, jk), rk)
        };
        return rk
      }
      startSpatial(kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck, yk, Uk) {
        const Ak = this.howl(kk, !0);
        let Ck = null;
        if (!Yk) {
          if (this.failed.has(Ak)) return null;
          const jk = Lr[kk] === ur ? null : (0, Zr.d)(Gr[kk]),
            rk = (0, Zr.c)(Pr(Rk), Math.sqrt(yk), ck);
          if (Ck = new mr(jk, rk, this.now(), Ak, this.voiceHost), !this.voices.admit(Ck)) return null
        }
        this.loadOnFirstPlay(Ak, Uk, !0);
        const Ek = function(kk, Rk, jk, rk, Yk) {
          if ("loaded" !== kk.state() || 0 !== kk._queue.length || !Number.isFinite(Rk + jk + rk)) return Yk();
          kk._pos = [rk, jk, Rk];
          try {
            return Yk()
          } finally {
            kk._pos = null
          }
        }(Ak, Qk, wk, Tk, (() => this.start(kk, !0, Rk, jk, rk, Yk, Uk)));
        return Ck && (Ck.id = Ek.id, Ck.direct = "loaded" === Ak.state() && !Ak._playLock), Ak.pannerAttr({
          coneOuterAngle: 360
        }, Ek.id), Ak.pannerAttr({
          ...ir,
          refDistance: ck
        }, Ek.id), Ak.pos(Tk, wk, Qk, Ek.id), !Yk && this.posed && (0, Sr.h)() && (0, Sr.d)(Cr[Lr[kk]], Gr[kk], Qk - this.pose[2], Tk - this.pose[0]), Ek
      }
      aliveVoice(kk) {
        const Rk = this.live.get(kk);
        if (!Rk) return;
        const jk = Rk.howl._soundById(kk);
        if (jk && !jk._ended) return Rk;
        this.forget(kk)
      }
      earDistSq(kk, Rk, jk) {
        if (!this.posed) return 0;
        const rk = kk - this.pose[2],
          Yk = Rk - this.pose[1],
          Qk = jk - this.pose[0];
        return rk * rk + Yk * Yk + Qk * Qk
      }
      start(kk, Rk, jk, rk, Yk, Qk, wk) {
        const Tk = Pr(jk),
          ck = this.howl(kk, Rk);
        this.loadOnFirstPlay(ck, wk, Rk);
        const yk = ck.play(Ir.d),
          Uk = Tk * this.master;
        return (0, Ir.f)(ck, Uk, yk), this.live.set(yk, {
          howl: ck,
          rel: Tk,
          gain: Uk,
          fadeFrom: Uk,
          fadeAt: 0,
          fadeMs: 0,
          rate: Yk,
          handle: rk,
          spatial: Rk,
          stopTimer: void 0
        }), 0 !== rk && this.core.set(rk, yk), 1 !== Yk && ck.rate(Yk, yk), Qk && ck.loop(!0, yk), {
          howl: ck,
          id: yk
        }
      }
      loadOnFirstPlay(kk, Rk, jk) {
        "unloaded" === kk.state() && (kk.load(), null !== Rk && this.loadPick(Rk, jk))
      }
      loadPick(kk, Rk) {
        let [jk, rk] = kk;
        for (let Qk = jk; Qk < jk + rk; Qk++) {
          var Yk;
          const kk = this.howl(Qk, Rk);
          "unloaded" === kk.state() && "loading" !== (null === (Yk = this.howls.get(gr(Qk, !Rk))) || void 0 === Yk ? void 0 : Yk.state()) && kk.load()
        }
      }
      howl(kk, Rk) {
        const jk = gr(kk, Rk);
        let rk = this.howls.get(jk);
        if (!rk) {
          const Yk = this.createHowl(Gr[kk], Rk);
          Yk.on("end", (kk => {
            Yk.loop(kk) || this.forget(kk)
          })), Yk.on("stop", (kk => {
            this.forget(kk)
          })), Yk.on("play", (kk => {
            this.live.has(kk) && this.started.add(kk)
          })), Yk.on("loaderror", (kk => {
            if ("loaded" !== Yk.state()) {
              this.failed.add(Yk);
              for (const [kk, Rk] of this.live) Rk.howl === Yk && this.forget(kk)
            } else "number" === typeof kk && this.forget(kk)
          })), this.howls.set(jk, Yk), rk = Yk
        }
        return rk
      }
      setRel(kk, Rk) {
        const jk = this.live.get(kk);
        jk && (er(jk), jk.fadeMs = 0, jk.rel = Pr(Rk), jk.gain = jk.rel * this.master, (0, Ir.f)(jk.howl, jk.gain, kk))
      }
      fade(kk, Rk, jk, rk) {
        const Yk = this.live.get(kk);
        if (!Yk) return;
        er(Yk);
        const {
          howl: Qk
        } = Yk, wk = this.gainNow(Yk);
        Yk.rel = Pr(Rk), Yk.gain = Yk.rel * this.master;
        const Tk = jk > 0 ? Math.min(jk, 65535) : 0,
          ck = "loaded" !== Qk.state() || Qk._playLock,
          yk = 0 === Tk || wk === Yk.gain || ck && Qk._queue.some((kk => "fade" === kk.event));
        Yk.fadeMs = yk ? 0 : Tk, yk ? (0, Ir.f)(Qk, Yk.gain, kk) : (Yk.fadeFrom = wk, Yk.fadeAt = this.now(), Qk.fade(wk, Yk.gain, Tk, kk)), rk && (yk ? Qk.stop(kk) : Yk.stopTimer = setTimeout((() => {
          Yk.stopTimer = void 0, Qk.stop(kk)
        }), Tk))
      }
      gainNow(kk) {
        if (kk.fadeMs > 0) {
          const Rk = (this.now() - kk.fadeAt) / kk.fadeMs;
          if (Rk < 1) return kk.fadeFrom + (kk.gain - kk.fadeFrom) * Math.max(0, Rk);
          kk.fadeMs = 0
        }
        return kk.gain
      }
      forget(kk) {
        this.started.delete(kk);
        const Rk = this.live.get(kk);
        Rk && (er(Rk), this.live.delete(kk), 0 !== Rk.handle && this.core.get(Rk.handle) === kk && this.core.delete(Rk.handle))
      }
    }

    function gr(kk, Rk) {
      return 2 * kk + (Rk ? 1 : 0)
    }

    function er(kk) {
      void 0 !== kk.stopTimer && (clearTimeout(kk.stopTimer), kk.stopTimer = void 0)
    }
    var Wr = jk(43879);

    function Or(kk, Rk) {
      return Rk.set(kk), Rk
    }
    class Mr {
      constructor(kk, Rk, jk, rk) {
        this.key = kk, this.model = Rk, this.host = rk, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.pM = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, this.tailView = void 0, this.tailCut = new Uint8Array(0), this.made = !1, this.dE = !1, this.capacity = Math.max(1, Math.ceil(jk)), this.records = new Float32Array(this.capacity * hj.b), this.isDirty = new Uint8Array(this.capacity), this.tail = new Uint8Array(this.capacity * Lk.xc.Bytes), this.tailView = new DataView(this.tail.buffer), this.make(rk.cmd())
      }
      setOrigin(kk, Rk, jk) {
        this.origin[0] = kk, this.origin[1] = Rk, this.origin[2] = jk
      }
      markDirty(kk) {
        !this.dE && kk >= 0 && kk < this.capacity && kk < Lk.xc.Max && this.Cx(kk, kk + 1)
      }
      commit(kk) {
        if (this.dE) return;
        (kk = Math.min(Math.max(Math.floor(kk), 0), this.capacity, Lk.xc.Max)) > this.count && this.Cx(this.count, kk), this.count = kk;
        const {
          origin: Rk,
          sentOrigin: jk,
          dirtyList: rk
        } = this, Yk = this.pM !== kk, Qk = jk[0] !== Rk[0] || jk[1] !== Rk[1] || jk[2] !== Rk[2];
        if (0 === rk.length && !Yk && !Qk) return;
        const wk = this.host.cmd();
        if (!wk || !this.make(wk)) return;
        const Tk = rk.length,
          {
            records: ck,
            tailView: yk
          } = this;
        for (let Uk = 0; Uk < Tk; Uk++) {
          const kk = rk[Uk],
            Rk = kk * hj.b,
            jk = Uk * Lk.xc.Bytes,
            Yk = 0 !== ck[Rk + hj.d] ? Lk.xc.Hidden : 0;
          yk.setUint32(jk, (kk | Yk) >>> 0, !0), yk.setFloat32(jk + 4, ck[Rk], !0), yk.setFloat32(jk + 8, ck[Rk + 1], !0), yk.setFloat32(jk + 12, ck[Rk + 2], !0)
        }
        if ((0, Lk.if)(wk, 0, this.key, kk, Rk, Tk, this.tailOf(Tk))) {
          for (let kk = 0; kk < Tk; kk++) this.isDirty[rk[kk]] = 0;
          rk.length = 0, this.pM = kk, jk[0] = Rk[0], jk[1] = Rk[1], jk[2] = Rk[2]
        }
      }
      grow(kk) {
        (kk = Math.ceil(kk)) <= this.capacity || this.dE || (this.records = Or(this.records, new Float32Array(kk * hj.b)), this.isDirty = Or(this.isDirty, new Uint8Array(kk)), this.tail = new Uint8Array(kk * Lk.xc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capacity = kk)
      }
      dispose() {
        this.dE || (this.dE = !0, this.host.dE(this, this.made ? this.key : null))
      }
      make(kk) {
        if (!this.made && kk) {
          const {
            item: Rk,
            scale: jk,
            yaw: rk
          } = this.model;
          this.made = (0, Lk.nf)(kk, 0, this.key, Rk, jk, rk)
        }
        return this.made
      }
      tailOf(kk) {
        const Rk = kk * Lk.xc.Bytes;
        return this.tailCut.buffer === this.tail.buffer && this.tailCut.length === Rk || (this.tailCut = this.tail.subarray(0, Rk)), this.tailCut
      }
      Cx(kk, Rk) {
        const {
          dirtyList: jk,
          isDirty: rk
        } = this;
        for (let Yk = kk; Yk < Rk; Yk++) 0 === rk[Yk] && (rk[Yk] = 1, jk.push(Yk))
      }
    }
    var kY = jk(774),
      RY = jk(46400);
    const jY = new TextEncoder,
      rY = new Uint8Array(0),
      YY = [0, 0, 0];
    class QY {
      constructor(kk, Rk) {
        this.keys = 0, this.live = new Set, this.owing = new Set, this.host = void 0, this.host = {
          cmd: kk,
          serverId: Rk,
          owes: kk => {
            this.owing.add(kk)
          },
          settled: (kk, Rk) => {
            this.owing.delete(kk), Rk && this.live.delete(kk)
          }
        }
      }
      create(kk, Rk) {
        return jk = kk, kY.p.includes(jk) ? this.add({
          lifeform: Ak.h.indexOf(kk)
        }, Rk) : null;
        var jk
      }
      createCosmetic(kk, Rk) {
        const jk = RY.COSMETIC_MODEL_KEYS.get(kk);
        return void 0 === jk ? null : this.add({
          attachment: jk
        }, Rk)
      }
      add(kk, Rk) {
        const jk = new wY(++this.keys, kk, Rk, this.host);
        return this.live.add(jk), jk
      }
      disposeAll() {
        for (const kk of [...this.live]) kk.dispose()
      }
      flush() {
        if (0 === this.owing.size) return;
        const kk = this.host.cmd();
        for (const Rk of this.owing)
          if (!Rk.sync(kk)) return
      }
    }
    class wY {
      constructor(kk, Rk, jk, rk) {
        this.key = kk, this.source = Rk, this.scale = jk, this.host = rk, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = rY, this.perch = null, this.opacity = 1, this.owed = 1, this.dE = !1, this.sync()
      }
      setPose(kk, Rk) {
        this.dE || (this.feet[0] = kk[0], this.feet[1] = kk[1], this.feet[2] = kk[2], this.yaw = Rk, this.owed |= 2, this.sync())
      }
      setVisible(kk) {
        this.dE || kk === this.visible || (this.visible = kk, this.owed |= 4, this.sync())
      }
      setClip(kk) {
        this.dE || kk === this.clip || (this.clip = kk, this.clipBytes = null === kk ? rY : jY.encode(kk), this.owed |= 16, this.sync())
      }
      setPerch(kk) {
        this.dE || (this.perch = kk, this.owed |= 32, this.sync())
      }
      setOpacity(kk) {
        !this.dE && kk !== this.opacity && Number.isFinite(kk) && (this.opacity = kk, this.owed |= 64, this.sync())
      }
      dispose() {
        this.dE || (this.dE = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
      }
      sync() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.host.cmd();
        return this.write(kk) ? (this.host.settled(this, this.dE), !0) : (this.host.owes(this), !1)
      }
      write(kk) {
        if (!kk) return this.owed = 0, !0;
        if (1 & this.owed) {
          if (!("lifeform" in this.source ? (0, Lk.sf)(kk, 0, this.key, this.source.lifeform, this.scale) : (0, Lk.Ve)(kk, 0, this.key, this.source.attachment, this.scale))) return !1;
          this.owed &= -2
        }
        const {
          owed: Rk,
          perch: jk
        } = this, rk = (2 & Rk ? Lk.bd.Pose : 0) | (4 & Rk ? Lk.bd.Visible : 0) | (16 & Rk ? Lk.bd.Clip : 0) | (32 & Rk ? Lk.bd.Perch : 0) | (64 & Rk ? Lk.bd.Opacity : 0);
        if (0 !== rk) {
          var Yk, Qk;
          if (!(0, Lk.qf)(kk, 0, this.key, rk, this.visible ? 1 : 0, jk ? 1 : 0, this.feet, this.yaw, jk ? this.host.serverId(jk.zQ) : 0, null !== (Yk = null === jk || void 0 === jk ? void 0 : jk.offset) && void 0 !== Yk ? Yk : YY, null !== (Qk = null === jk || void 0 === jk ? void 0 : jk.yaw) && void 0 !== Qk ? Qk : 0, this.opacity, 16 & Rk ? this.clipBytes : rY)) return !1;
          this.owed &= -119
        }
        if (8 & this.owed) {
          if (!(0, Lk.of)(kk, 0, this.key)) return !1;
          this.owed = 0
        }
        return !0
      }
    }
    var TY = jk(44208);

    function cY(kk, Rk, jk, rk) {
      return (0, TY.b)(), (0, Lk.bg)(kk, Rk, jk, rk)
    }
    var yY = jk(43867),
      UY = jk(44229);
    const AY = [0, 0, 0],
      CY = [0, 0, 0],
      EY = [0, 0, 0],
      GY = [0, 0, 0],
      LY = {
        origin: [0, 0, 0],
        direction: [0, 0, 1]
      },
      DY = [0, 0, 0],
      bY = [0, 0],
      BY = [1, 1, 1],
      IY = 1 / 3;
    const dY = gj.f;

    function lY(kk) {
      const Rk = gj.b[kk],
        jk = Rk && gj.f[Rk.mainMultiblock];
      return jk && {
        main: jk,
        x: Rk.compX,
        y: Rk.compY,
        z: Rk.compZ
      }
    }

    function SY(kk) {
      if (null === kk || void 0 === kk) return Lk.kd;
      const Rk = +kk;
      return Number.isInteger(Rk) && Rk >= -2147483648 && Rk <= 2147483647 && String(Rk) === String(kk) ? Rk : Lk.kd
    }

    function qY(kk, Rk, jk) {
      return (0, Lk.gg)(kk, 0, Rk, null !== jk && void 0 !== jk ? jk : Number.NaN)
    }
    class nY {
      constructor(kk) {
        this.deps = kk, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new QY((() => this.deps.cmd()), SY), this.owedFrees = [], this.pendingStyle = void 0, this.pendingLava = new Float32Array(4 * hj.f), this.lavaOwed = !1, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
          uvOffset: [0, 0]
        }, this.gameMessages = new Qr((kk => {
          const Rk = this.deps.sendCmd();
          null !== Rk && cY(Rk, 0, yY.c.GameCodeMessage, (0, Sj.f)((0, yY.s)(kk)))
        }), (() => this.deps.connectionSuspended()), rr), this.poolHost = {
          cmd: () => this.deps.cmd(),
          dE: (kk, Rk) => {
            this.livePools.delete(kk), null !== Rk && (this.owedFrees.push(Rk), this.flushOwed())
          }
        }, this.api = kk.api, this.live = kk.live, this.chunks = kk.chunks, this.items = kk.items, this.tables = kk.tables
      }
      isLocal(kk) {
        return null !== kk && void 0 !== kk && +kk === this.api.localId
      }
      assertLocal(kk, Rk) {
        if (!this.isLocal(kk)) throw new Error(`Attempted to ${Rk} for a player that is not the local player`)
      }
      kS(kk) {
        const Rk = this.api.kS(kk);
        if (!Rk) throw new Error(`Entity ${kk} has no replicated position`);
        return Rk
      }
      checkValid(kk) {
        return !!this.deps.isSessionLive() && (null === kk || void 0 === kk || this.api.checkValid(kk))
      }
      isAlive(kk) {
        return !1 !== this.api.isAlive(kk)
      }
      getItemStat(kk, Rk, jk) {
        return this.isLocal(kk) || null !== kk && "Player" === this.api.getEntityType(kk) ? this.tables.getItemStat(Rk, jk) : this.tables.getDefaultItemStat(Rk, jk)
      }
      getClientOption(kk, Rk) {
        return this.assertLocal(kk, "get a client option"), this.tables.getClientOption(Rk)
      }
      openShop(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          jk = arguments.length > 2 ? arguments[2] : void 0;
        this.assertLocal(kk, "open shop"), Tk.l.EA("showShopFromServer", {
          toggle: Rk,
          nY: jk
        }, !0)
      }
      sendMessage(kk, Rk, jk) {
        this.assertLocal(kk, "send a message");
        const rk = "string" === typeof Rk ? [{
          str: Rk,
          style: jk
        }] : Rk;
        Tk.l.EA("chat", {
          content: rk
        }, !0)
      }
      getEntityType(kk) {
        return this.api.getEntityType(kk)
      }
      getEntityName(kk) {
        const Rk = SY(kk);
        return Rk === Lk.kd ? void 0 : (0, Wr.k)(this.api, Rk)
      }
      hasEffect(kk, Rk) {
        const jk = SY(kk);
        return jk !== Lk.kd && (0, Wr.g)(this.api, jk, Rk)
      }
      getMetaInfo(kk) {
        return this.tables.getMetaInfo(kk)
      }
      getPlayerDbId(kk) {
        return this.assertLocal(kk, "get a DB ID"), this.deps.playerDbId()
      }
      getBlockData(kk, Rk, jk) {
        if (!this.chunks.dataCleared(kk, Rk, jk)) return (0, Wr.c)(this.api, kk, Rk, jk)
      }
      DC(kk, Rk, jk, rk) {
        this.setBlockId(kk, Rk, jk, this.tables.getItemId(rk))
      }
      setOtherEntitySetting(kk, Rk, jk, rk) {
        if (!this.isLocal(kk)) throw new Error("Attempted to set an other-entity setting for a player that is not the local player");
        if (!Object.hasOwn(Lk.Bd, jk)) throw new Error(`Unknown other-entity setting ${jk}`);
        const Yk = Lk.Bd[jk],
          Qk = SY(Rk);
        if (Qk === Lk.kd || !this.deps.beforeWrite()) return;
        const wk = (0, Sj.f)(rk);
        if (wk.length > 16384) throw new Error(`The other-entity setting ${jk}'s value is over 16384 bytes`);
        const Tk = this.api.memoryView(Uint8Array, this.api.scratch(), wk.length, "set_other_entity_setting's value");
        Tk && (Tk.set(wk), this.api.queries.setOtherEntitySetting(Qk, Yk, wk.length))
      }
      getPositionView(kk) {
        return this.live.position(+kk)
      }
      readDrawnPosition(kk, Rk) {
        return this.api.readDrawnPosition(SY(kk), Rk)
      }
      getDrawnHeading(kk) {
        const Rk = this.drawnEntity(kk);
        if (!Rk) return null;
        if (1 === Lk.xb.headingIsDrawn(Rk, 0)) return Lk.xb.heading(Rk, 0);
        const jk = this.api.apiView;
        return this.isLocal(kk) && 0 === (Lk.s.playerFlags(jk, 0) & Lk.$d.FreeCam) ? Lk.s.heading(jk, 0) : null
      }
      getDrawnEyeHeight(kk) {
        const Rk = this.drawnEntity(kk),
          jk = Rk ? Lk.xb.eyeHeight(Rk, 0) : 0;
        return jk > 0 ? jk : null
      }
      getServerOpacity(kk) {
        const Rk = this.drawnEntity(kk);
        return Rk ? Lk.xb.opacity(Rk, 0) : 1
      }
      isArmourPartWorn(kk, Rk) {
        const jk = this.drawnEntity(kk);
        return null !== jk && 0 !== (Lk.xb.armourWorn(jk, 0) & 1 << Ak.b.indexOf(Rk))
      }
      drawnEntity(kk) {
        const Rk = SY(kk);
        return Rk === Lk.kd || this.api.queries.directorEntity(Rk) < Lk.xb.BYTES ? null : this.api.scratchData(Lk.xb.BYTES, "the drawn DirectorEntity")
      }
      isEntityDrawn(kk) {
        const Rk = SY(kk);
        return Rk !== Lk.kd && 1 === this.api.queries.entityDrawn(Rk)
      }
      getPlayerIds() {
        return UY.g.ids()
      }
      getPlayerCosmetics(kk) {
        var Rk;
        return null !== (Rk = (0, UY.i)(kk)) && void 0 !== Rk ? Rk : null
      }
      getLocalPlayerMovement() {
        const kk = Lk.s.playerFlags(this.api.apiView, 0);
        return 0 === (kk & Lk.$d.Replay) && this.api.readDrawnPosition(this.api.localId, EY) ? {
          onGround: 0 !== (kk & Lk.$d.OnGround),
          jumpHeld: 0 !== (kk & Lk.$d.JumpHeld)
        } : null
      }
      isLocalPlayerInVehicle() {
        return (0, ej.f)(this.deps.localPhysicsType())
      }
      YV(kk) {
        return this.isLocal(kk) ? this.items.held() : null
      }
      getInventoryItems() {
        return this.items.playerItems()
      }
      getHeldGunInaccuracy() {
        var kk, Rk;
        return "Gun" === (null === (kk = this.aliveHeld()) || void 0 === kk || null === (Rk = kk.typeObj) || void 0 === Rk ? void 0 : Rk.type) ? this.items.inaccuracy : null
      }
      aliveHeld() {
        return !1 === this.api.isAlive(this.api.localId) ? null : this.items.held()
      }
      isCrosshairShown() {
        var kk, Rk;
        const jk = (0, kr.d)(Oj.c.get("crosshairGameView"), Oj.c.get("crosshairShownOverride"));
        if (null !== jk) return jk;
        const rk = null === (kk = this.aliveHeld()) || void 0 === kk ? void 0 : kk.typeObj,
          Yk = "Gun" === (null === rk || void 0 === rk ? void 0 : rk.type),
          Qk = Yk || !0 === (null === rk || void 0 === rk ? void 0 : rk.showsAimingUi),
          wk = 0 === (Lk.s.playerFlags(this.api.apiView, 0) & Lk.$d.ZoomFirstPerson),
          Tk = null !== (Rk = this.tables.getClientOption("gunshotOrigin")) && void 0 !== Rk ? Rk : null;
        return (0, kr.j)({
          gun: Yk,
          aimable: Qk
        }, wk, (0, Rr.e)(), Tk)
      }
      setCrosshairShown(kk) {
        Oj.c.set({
          crosshairShownOverride: kk
        })
      }
      getInventoryFreeSlotCount(kk) {
        return this.isLocal(kk) ? this.items.freeSlots() : null
      }
      getSelectedInventorySlotI(kk) {
        return this.isLocal(kk) ? this.items.selectedSlot : null
      }
      getItemSlot(kk, Rk) {
        return this.isLocal(kk) ? this.items.slot(Rk) : null
      }
      swapInventorySlots(kk, Rk) {
        return this.items.swap(kk, Rk)
      }
      isPlayerCrouching(kk) {
        if (this.isLocal(kk)) return 0 !== (Lk.s.playerFlags(this.api.apiView, 0) & Lk.$d.Crouching);
        const Rk = SY(kk);
        return Rk !== Lk.kd && 1 === this.api.queries.entityCrouching(Rk)
      }
      getMiningBlock() {
        return this.live.breakingPosition()
      }
      isMining() {
        return 0 !== (Lk.s.playerFlags(this.api.apiView, 0) & Lk.$d.AttemptingBreak)
      }
      getTargetedBlock() {
        return this.live.yV()
      }
      getActionRay() {
        const kk = this.api.apiView;
        for (let Rk = 0; Rk < 3; Rk++) LY.origin[Rk] = Lk.s.Djk(kk, 0, Rk), LY.direction[Rk] = Lk.s.actionDir(kk, 0, Rk);
        return LY
      }
      canModifyBlockAt(kk, Rk, jk) {
        return 1 === this.api.queries.canModify(kk, Rk, jk)
      }
      isSolidToPlayerBlockId(kk) {
        return this.tables.isSolidBlockId(kk) && !this.chunks.isWalkThrough(kk)
      }
      blockNameToBlockId(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.tables.blockNameToBlockId(kk, Rk)
      }
      blockIdToBlockName(kk) {
        return this.tables.nameOfId(kk)
      }
      bjk(kk, Rk, jk, rk, Yk) {
        return 1 === this.api.queries.terrainBlocked(rk, kk, Rk, jk, SY(null !== Yk && void 0 !== Yk ? Yk : null))
      }
      getChunkVersion(kk, Rk, jk) {
        return this.chunks.version(kk, Rk, jk)
      }
      scanBlocks(kk, Rk, jk, rk, Yk, Qk, wk, Tk) {
        return this.chunks.scan(kk, Rk, jk, rk, Yk, Qk, wk, Tk)
      }
      readColumnTops(kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck) {
        this.chunks.columnTops(kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck)
      }
      drawsLoweredFluidTops() {
        return !0
      }
      isBlockInLoadedChunk(kk, Rk, jk) {
        return this.chunks.isLoaded(kk, Rk, jk)
      }
      getBlockId(kk, Rk, jk) {
        return this.chunks.wT(kk, Rk, jk)
      }
      playSound(kk, Rk, jk, rk, Yk) {
        let Qk = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        if (!this.isLocal(kk)) return null;
        const wk = this.playSoundFrom(Rk, jk, Yk, Qk);
        return 1 === rk ? wk : wk.rate(rk)
      }
      preloadSounds(kk) {
        var Rk, jk;
        null === (Rk = (jk = this.deps).preloadSounds) || void 0 === Rk || Rk.call(jk, kk)
      }
      prepareSoundMuffle(kk) {
        (0, Ur.e)(kk)
      }
      setLavaMuffle(kk) {
        (0, Ar.h)(kk)
      }
      playSoundFrom(kk, Rk, jk, rk) {
        var Yk, Qk;
        const wk = this.deps.playSound;
        if (!wk) return Xr.c;
        const Tk = null === jk || void 0 === jk ? void 0 : jk.lk,
          ck = null !== (Yk = null === jk || void 0 === jk ? void 0 : jk.maxHearDist) && void 0 !== Yk ? Yk : Wj.d,
          yk = null !== (Qk = null === jk || void 0 === jk ? void 0 : jk.refDistance) && void 0 !== Qk ? Qk : Wj.g;
        let Uk = null;
        if (Array.isArray(Tk)) AY[0] = Tk[0], AY[1] = Tk[1], AY[2] = Tk[2], Uk = AY;
        else if (void 0 !== Tk && null !== Tk) {
          const kk = SY(Tk);
          if (!this.api.isLocal(kk)) {
            if (!this.api.readPosition(kk, AY)) return Xr.c;
            Uk = AY
          }
        }
        return wk(kk, Rk, Uk, Uk && this.ear(), ck, yk, rk)
      }
      ear() {
        if (this.api.readPosition(this.api.localId, CY)) CY[1] += Vr;
        else {
          const kk = this.api.apiView;
          if (0 === Lk.s.viewProj(kk, 0, 3) && 0 === Lk.s.viewProj(kk, 0, 7) && 0 === Lk.s.viewProj(kk, 0, 11)) return null;
          for (let Rk = 0; Rk < 3; Rk++) CY[Rk] = Lk.s.eye(kk, 0, Rk)
        }
        return Number.isFinite(CY[0] + CY[1] + CY[2]) ? CY : null
      }
      setBlockId(kk, Rk, jk, rk) {
        if (!Number.isInteger(rk) || rk < 0 || rk > 65535) throw new Error(`Invalid block id ${rk}`);
        if (!this.deps.beforeWrite() || !this.chunks.isLoaded(kk, Rk, jk)) return;
        const Yk = Math.floor(kk),
          Qk = Math.floor(Rk),
          wk = Math.floor(jk),
          Tk = this.predictedCells(Yk, Qk, wk, rk);
        if (1 === this.api.queries.DC(Yk, Qk, wk, rk)) {
          for (let kk = 0; kk < Tk.length; kk += 5) this.chunks.setOverlay(Tk[kk], Tk[kk + 1], Tk[kk + 2], Tk[kk + 3], 1 === Tk[kk + 4]);
          this.live.refreshTarget()
        }
      }
      particlesEnabled() {
        return this.deps.particles.enabled()
      }
      showOwnInFirstPerson(kk) {
        return (0, Mj.f)(Oj.c.get("clientEscMenuOptions").ownCosmeticsInFirstPerson, kk)
      }
      createParticles(kk, Rk) {
        return this.deps.particles.create(kk, Rk)
      }
      playParticleEffect(kk) {
        this.deps.particles.playEffect(kk)
      }
      burstParticlePreset(kk, Rk, jk) {
        this.deps.particles.burstPreset(kk, Rk, jk)
      }
      createGameMesh(kk, Rk, jk) {
        const rk = ++this.meshKeys,
          Yk = this.deps.cmd();
        if (!Yk) return rk;
        const {
          look: Qk,
          colour: wk
        } = function(kk) {
          switch (kk.kind) {
            case void 0:
            case "flatEmissive":
              return kk.onTop ? {
                look: Lk.ec.FlatOnTop,
                colour: [...kk.rgb, kk.alpha]
              } : kk.opaque ? {
                look: Lk.ec.FlatOpaque,
                colour: [...kk.rgb, 1]
              } : {
                look: Lk.ec.Flat,
                colour: [...kk.rgb, kk.alpha]
              };
            case "chevronPath":
              return {
                look: Lk.ec.Chevrons, colour: [...yr(kk.colour), kk.alpha]
              };
            case "furnaceFire":
              return {
                look: Lk.ec.FurnaceFire, colour: [1, 1, 1, 1]
              }
          }
        }(Rk), Tk = Math.floor(kk.positions.length / 3), ck = function(kk, Rk) {
          const jk = Math.floor(kk.positions.length / 3),
            rk = kk.indices.length,
            Yk = jk * (Rk ? 5 : 3),
            Qk = new Uint8Array(4 * (Yk + rk)),
            wk = new DataView(Qk.buffer);
          for (let yk = 0; yk < 3 * jk; yk++) wk.setFloat32(4 * yk, kk.positions[yk], !0);
          if (Rk) {
            var Tk;
            const Rk = null !== (Tk = kk.uvs) && void 0 !== Tk ? Tk : [];
            for (let kk = 0; kk < 2 * jk; kk++) {
              var ck;
              wk.setFloat32(4 * (3 * jk + kk), null !== (ck = Rk[kk]) && void 0 !== ck ? ck : 0, !0)
            }
          }
          for (let yk = 0; yk < rk; yk++) wk.setUint32(4 * (Yk + yk), kk.indices[yk], !0);
          return Qk
        }(kk, (0, hj.j)(Rk));
        return (0, Lk.af)(Yk, 0, rk, Qk, wk, jk, Tk, kk.indices.length, ck) && this.liveMeshes.add(rk), rk
      }
      setGameMesh(kk, Rk) {
        var jk;
        const rk = this.deps.cmd();
        if (!rk) return;
        let Yk = 0;
        Rk.anchor && (Yk |= Lk.gc.Anchor, DY[0] = Rk.anchor[0], DY[1] = Rk.anchor[1], DY[2] = Rk.anchor[2]), void 0 !== Rk.visible && (Yk |= Lk.gc.Visible), Rk.uvOffset && (Yk |= Lk.gc.UvOffset, bY[0] = Rk.uvOffset[0], bY[1] = Rk.uvOffset[1]);
        const Qk = null !== (jk = Rk.visibility) && void 0 !== jk ? jk : 1;
        void 0 !== Rk.visibility && (Yk |= Lk.gc.Visibility), Rk.scale && (Yk |= Lk.gc.Scale, BY[0] = Rk.scale[0], BY[1] = Rk.scale[1], BY[2] = Rk.scale[2]), 0 !== Yk && (0, Lk.ff)(rk, 0, kk, Yk, Rk.visible ? 1 : 0, DY, bY, Qk, BY)
      }
      disposeGameMesh(kk) {
        const Rk = this.deps.cmd();
        Rk && !(0, Lk.df)(Rk, 0, kk) || this.liveMeshes.delete(kk)
      }
      hasPackModel(kk) {
        var Rk, jk, rk;
        return null !== (Rk = null === (jk = (rk = this.deps).hasPackModel) || void 0 === jk ? void 0 : jk.call(rk, kk)) && void 0 !== Rk && Rk
      }
      disposeGameOutput() {
        const kk = kk => {
          try {
            kk()
          } catch (Rk) {
            console.error("Error freeing client game output", Rk)
          }
        };
        for (const Rk of [...this.liveMeshes]) kk((() => {
          this.disposeGameMesh(Rk)
        }));
        for (const Rk of [...this.livePools]) kk((() => {
          Rk.dispose()
        }));
        kk((() => {
          this.mobModels.disposeAll()
        })), this.gameMessages.clear(), kk((() => {
          this.setGroundArrowStyle(null)
        })), kk((() => {
          this.setRouteChevrons(null), this.routeOffset = 0, this.routeLook = ""
        })), kk((() => {
          this.setCrosshairShown(null)
        })), kk((() => {
          this.writeTurn({
            direction: [0, 0, 0],
            ms: 0
          })
        })), kk((() => {
          this.farSet && (this.farSet = !1, this.setCameraFar(null))
        }))
      }
      createInstancePool(kk, Rk) {
        const jk = this.tables.idOf(kk.item);
        if (void 0 === jk) return null;
        const rk = new Mr(++this.poolKeys, {
          item: jk,
          scale: kk.scale,
          yaw: kk.yaw
        }, Rk, this.poolHost);
        return this.livePools.add(rk), rk
      }
      createMobModel(kk, Rk) {
        return this.mobModels.create(kk, Rk)
      }
      createCosmeticModel(kk, Rk) {
        return this.mobModels.createCosmetic(kk, Rk)
      }
      setRouteChevrons(kk) {
        if (0 !== this.routeMesh && (this.disposeGameMesh(this.routeMesh), this.routeMesh = 0), !kk || 0 === kk.cells.length) return;
        const Rk = `${kk.colour} ${kk.alpha}`;
        Rk !== this.routeLook && (this.routeLook = Rk, this.routeOffset = 0), this.routeMesh = this.createGameMesh(function(kk) {
          const [Rk, jk, rk] = kk[0].pos, Yk = [], Qk = [], wk = [];
          return kk.forEach(((kk, Tk) => {
            let {
              pos: ck,
              way: [yk, Uk]
            } = kk;
            const Ak = ck[0] - Rk + .5,
              Ck = ck[1] - jk + .04,
              Ek = ck[2] - rk + .5,
              [Gk, Lk] = [.35 * -Uk, .35 * yk],
              [Dk, bk] = [Tk * IY, (Tk + 1) * IY],
              Bk = Yk.length / 3;
            Yk.push(Ak - .5 * yk + Gk, Ck, Ek - .5 * Uk + Lk), Yk.push(Ak - .5 * yk - Gk, Ck, Ek - .5 * Uk - Lk), Yk.push(Ak + .5 * yk + Gk, Ck, Ek + .5 * Uk + Lk), Yk.push(Ak + .5 * yk - Gk, Ck, Ek + .5 * Uk - Lk), Qk.push(0, Dk, 1, Dk, 0, bk, 1, bk), wk.push(Bk, Bk + 1, Bk + 2, Bk + 1, Bk + 3, Bk + 2)
          })), {
            positions: Yk,
            uvs: Qk,
            indices: wk
          }
        }(kk.cells), {
          kind: "chevronPath",
          colour: kk.colour,
          alpha: kk.alpha
        }, kk.cells[0].pos), this.setRouteSlide()
      }
      slideRoute(kk) {
        0 !== this.routeMesh && (this.routeOffset = (this.routeOffset + Math.min(kk, 250) / 1e3 * 1.2 * IY) % 1, this.setRouteSlide())
      }
      setRouteSlide() {
        this.routeSlide.uvOffset[1] = -this.routeOffset, this.setGameMesh(this.routeMesh, this.routeSlide)
      }
      setGroundArrowStyle(kk) {
        this.pendingStyle = kk, this.flushOwed()
      }
      setLavaLights(kk, Rk) {
        const jk = 4 * Math.max(0, Math.min(Rk, hj.f));
        for (let rk = 0; rk < this.pendingLava.length; rk++) this.pendingLava[rk] = rk < jk ? kk[rk] : 0;
        this.lavaOwed = !0, this.flushOwed()
      }
      flushOwed() {
        this.mobModels.flush();
        const kk = this.owedFrees;
        if (0 === kk.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn && !this.lavaOwed) return;
        const Rk = this.deps.cmd();
        if (!Rk) return kk.length = 0, this.pendingFar = void 0, this.pendingTurn = void 0, void(this.lavaOwed = !1);
        let jk = 0;
        for (; jk < kk.length && (0, Lk.kf)(Rk, 0, kk[jk]);) jk++;
        kk.splice(0, jk);
        const rk = this.pendingStyle;
        if (void 0 !== rk) {
          (rk ? (0, Lk.hg)(Rk, 0, rk.width, rk.alpha, 1, rk.endAtSolidFace ? 1 : 0) : (0, Lk.hg)(Rk, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
        }
        const Yk = this.pendingFar;
        void 0 !== Yk && (0, Lk.eg)(Rk, 0, null !== Yk && void 0 !== Yk ? Yk : 0, null === Yk ? 1 : 0) && (this.pendingFar = void 0);
        const Qk = this.pendingTurn;
        void 0 !== Qk && (0, Lk.Ne)(Rk, 0, Qk.direction, Qk.ms) && (this.pendingTurn = void 0), this.lavaOwed && (0, Lk.lg)(Rk, 0, this.pendingLava) && (this.lavaOwed = !1)
      }
      setNametagOffset(kk, Rk) {
        const jk = this.deps.cmd(),
          rk = SY(kk);
        jk && rk !== Lk.kd && (0, Lk.og)(jk, 0, rk, Rk)
      }
      setFacingTolerance(kk, Rk) {
        const jk = this.deps.cmd(),
          rk = SY(kk);
        jk && rk !== Lk.kd && qY(jk, rk, Rk)
      }
      forEachEntity(kk) {
        const {
          api: Rk
        } = this;
        for (let jk = 0; jk < Rk.idStr.length; jk++) {
          const rk = Rk.idStr[jk];
          null === rk || Sk(Rk.kinds[jk]) || kk(rk)
        }
      }
      getEntityInfo(kk) {
        return this.deps.entityInfo.get(kk)
      }
      isEntityInteractable(kk) {
        const Rk = SY(kk);
        return Rk !== Lk.kd && 1 === this.api.queries.entityInteractable(Rk)
      }
      isLocalPlayer(kk) {
        return this.isLocal(kk)
      }
      getLineOwner(kk) {
        var Rk;
        const jk = null === (Rk = this.deps.entityInfo.get(kk)) || void 0 === Rk ? void 0 : Rk.meshOpts;
        if (!jk) return null;
        try {
          const {
            lineToEId: kk
          } = JSON.parse(jk);
          return null !== kk && void 0 !== kk ? kk : null
        } catch {
          return null
        }
      }
      getCameraPosition() {
        const kk = this.api.apiView;
        return GY[0] = Lk.s.eye(kk, 0, 0), GY[1] = Lk.s.eye(kk, 0, 1), GY[2] = Lk.s.eye(kk, 0, 2), GY
      }
      getCameraFar() {
        return Lk.s.cameraFar(this.api.apiView, 0)
      }
      setCameraFar(kk) {
        null !== kk && (this.farSet = !0), this.pendingFar = kk, this.flushOwed()
      }
      turnCamera(kk, Rk) {
        this.writeTurn({
          direction: [kk[0], kk[1], kk[2]],
          ms: Rk
        })
      }
      writeTurn(kk) {
        const Rk = this.deps.cmd();
        this.pendingTurn = Rk && !(0, Lk.Ne)(Rk, 0, kk.direction, kk.ms) ? kk : void 0
      }
      clearPickupDelay(kk) {
        const Rk = this.deps.cmd(),
          jk = SY(kk);
        Rk && jk !== Lk.kd && (0, Lk.Qe)(Rk, 0, jk)
      }
      sendChat(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        const jk = this.deps.sendCmd();
        return null !== jk && cY(jk, 0, yY.c.Chat, (0, Sj.f)((0, yY.j)({
          TT: kk,
          cT: Rk
        })))
      }
      sendMessageToServer(kk, Rk) {
        this.gameMessages.push(kk, Rk)
      }
      predictedCells(kk, Rk, jk, rk) {
        const Yk = this.chunks,
          Qk = [],
          wk = (kk, Rk, jk, rk, Yk) => {
            Qk.push(kk, Rk, jk, rk, this.tables.blockRootId(Yk) === this.tables.blockRootId(rk) ? 0 : 1)
          },
          Tk = Yk.wT(kk, Rk, jk),
          ck = lY(Tk);
        if (ck) {
          const [rk, Qk, yk] = [kk - ck.x, Rk - ck.y, jk - ck.z], Uk = dY[Yk.wT(rk, Qk, yk)], Ak = null === Uk || void 0 === Uk ? void 0 : Uk.positions.some((kk => kk.id === Tk && kk.x === ck.x && kk.y === ck.y && kk.z === ck.z));
          for (const kk of (Ak && Uk ? Uk : ck.main).positions) Yk.wT(rk + kk.x, Qk + kk.y, yk + kk.z) === kk.id && wk(rk + kk.x, Qk + kk.y, yk + kk.z, 0, kk.id)
        }
        const yk = lY(rk);
        if (yk)
          for (const Ak of yk.main.positions) {
            const [rk, Qk, Tk] = [kk + Ak.x - yk.x, Rk + Ak.y - yk.y, jk + Ak.z - yk.z];
            wk(rk, Qk, Tk, Ak.id, Yk.wT(rk, Qk, Tk))
          } else wk(kk, Rk, jk, rk, Tk);
        const Uk = this.tables;
        if ((0 !== Uk.attachedTopOf(Tk) || 0 !== Uk.attachedTopOf(rk)) && Yk.isLoaded(kk, Rk + 1, jk)) {
          let ck = Yk.wT(kk, Rk + 1, jk);
          for (let rk = 0; rk < Qk.length; rk += 5) Qk[rk] === kk && Qk[rk + 1] === Rk + 1 && Qk[rk + 2] === jk && (ck = Qk[rk + 3]);
          const yk = this.attachedTopWrite(Tk, rk, ck);
          void 0 !== yk && wk(kk, Rk + 1, jk, yk, ck)
        }
        return Qk
      }
      attachedTopWrite(kk, Rk, jk) {
        const rk = this.tables,
          Yk = rk.attachedTopOf(kk),
          Qk = rk.attachedTopOf(Rk),
          wk = 0 !== Yk && 0 !== jk && rk.blockRootId(jk) === rk.blockRootId(Yk);
        return 0 !== Yk && 0 !== Qk && rk.blockRootId(kk) === rk.blockRootId(Rk) ? wk && jk !== Qk ? Qk : void 0 : 0 === Qk || !wk && 0 !== jk ? wk ? 0 : void 0 : Qk
      }
    }
    const KY = Lk.tc + Lk.uc * Lk.Dc.BYTES,
      aY = 2147483647,
      pY = new TextDecoder,
      zY = new TextEncoder,
      FY = Object.freeze({
        RA: 0,
        uT: null,
        amountAddedToSlot: 0
      }),
      HY = new Proxy({}, {
        get: () => () => Lk.xd
      });

    function ZY(kk) {
      return Number.isInteger(kk) && kk >= 0 && kk <= 65535
    }

    function oY(kk) {
      return Number.isInteger(kk) && kk >= 0 && kk <= 4294967295
    }
    class tY {
      constructor(kk) {
        this.deps = kk, this.BR = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(Lk.uc), this.ids = new Uint16Array(Lk.uc), this.amounts = new Uint16Array(Lk.uc), this.attrRead = new Float64Array(Lk.uc).fill(-1), this.stale = new Uint16Array(Lk.uc), this.staleVersion = new Uint32Array(Lk.uc), this.instances = new Uint32Array(Lk.uc), this.viewPtr = 0, this.viewVersion = -1, this.len = 0, this.selected = 0, this.slotIconId = 0, this.stopped = !1, this.listeners = new Set
      }
      get length() {
        return this.len
      }
      get selectedSlot() {
        return this.selected
      }
      get slotIcon() {
        return this.slotIconId
      }
      get changes() {
        return this.version
      }
      slot(kk) {
        var Rk;
        return Number.isInteger(kk) && kk >= 0 && kk < this.len && 0 !== this.ids[kk] && null !== (Rk = this.facades[kk]) && void 0 !== Rk ? Rk : null
      }
      held() {
        return this.slot(this.selected)
      }
      playerItems() {
        const kk = [];
        for (let Rk = 0; Rk < Math.min(Lk.Ld, this.len); Rk++) kk.push(this.slot(Rk));
        return kk
      }
      freeSlots() {
        let kk = 0;
        for (let Rk = 0; Rk < Math.min(Lk.Ld - Lk.h, this.len); Rk++) 0 === this.ids[Rk] && kk++;
        return kk
      }
      amountOf(kk) {
        let Rk = 0;
        for (let rk = 0; rk < Math.min(Lk.Ld, this.len); rk++) {
          const Yk = this.slot(rk);
          var jk;
          if ((null === Yk || void 0 === Yk ? void 0 : Yk.name) === kk) Rk += null !== (jk = Yk.amount) && void 0 !== jk ? jk : 1
        }
        return Rk
      }
      instance(kk) {
        var Rk;
        return null !== (Rk = this.instances[kk]) && void 0 !== Rk ? Rk : 0
      }
      watch(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
      touch() {
        this.version++
      }
      flush(kk) {
        if (this.version !== this.notified || this.iconChanged) {
          this.notified = this.version, this.iconChanged = !1;
          for (const jk of [...this.listeners]) try {
            jk()
          } catch (Rk) {
            kk(Rk)
          }
        }
      }
      chestOpened(kk, Rk, jk) {
        this.BR[0] = kk, this.BR[1] = Rk, this.BR[2] = jk, this.version++
      }
      refresh() {
        const kk = this.deps.api.apiView,
          Rk = Lk.s.inventoryViewPtr(kk, 0),
          jk = Lk.s.inventoryVersion(kk, 0),
          rk = Lk.s.selectedSlot(kk, 0);
        rk !== this.selected && (this.selected = rk, this.version++);
        const Yk = Lk.s.slotIcon(kk, 0);
        if (Yk !== this.slotIconId && (this.slotIconId = Yk, this.iconChanged = !0), Rk === this.viewPtr && jk === this.viewVersion) return;
        this.viewPtr = Rk, this.viewVersion = jk;
        const Qk = this.deps.api.memoryData(Rk, KY, 4, "the inventory view"),
          wk = Qk ? Math.min(Qk.getUint32(0, !0), Lk.uc) : 0;
        wk !== this.len && (this.len = wk, this.version++);
        let Tk = 0;
        for (let ck = 0; ck < Lk.uc; ck++) {
          const kk = Lk.tc + ck * Lk.Dc.BYTES,
            Rk = null !== Qk && ck < wk ? Lk.Dc.item(Qk, kk) : 0;
          if (0 === Rk || null === Qk) {
            0 !== this.ids[ck] && (this.ids[ck] = 0, this.attrRead[ck] = -1, this.instances[ck]++, this.version++);
            continue
          }
          const jk = Lk.Dc.amount(Qk, kk),
            rk = Lk.Dc.attrVersion(Qk, kk);
          Rk === this.ids[ck] && jk === this.amounts[ck] || this.fill(ck, Rk, jk), rk !== this.attrRead[ck] && (this.stale[Tk] = ck, this.staleVersion[Tk] = rk, Tk++)
        }
        Tk > 0 && this.fetchAttributes(Tk)
      }
      fill(kk, Rk, jk) {
        const {
          tables: rk
        } = this.deps, Yk = Rk !== this.ids[kk];
        let Qk = this.facades[kk];
        Qk || (Qk = {
          name: "",
          amount: null,
          attributes: {
            customAttributes: {}
          },
          typeObj: null
        }, this.facades[kk] = Qk), Yk && (Qk.name = rk.nameOfId(Rk), Qk.typeObj = rk.itemType(Rk), Qk.attributes = {
          customAttributes: {}
        }, this.attrRead[kk] = -1, this.instances[kk]++), Qk.amount = 0 === jk ? null : jk, this.ids[kk] = Rk, this.amounts[kk] = jk, this.version++
      }
      fetchAttributes(kk) {
        const {
          api: Rk,
          onError: jk
        } = this.deps, rk = Rk.memoryView(Uint16Array, Rk.scratch(), kk, "item_attributes_batch's slots");
        if (!rk) return void this.markRead(kk);
        rk.set(this.stale.subarray(0, kk));
        const Yk = Rk.queries.itemAttributesBatch(kk),
          Qk = 4294967295 === Yk ? null : Rk.memoryData(Rk.scratch(), Yk, 4, "item_attributes_batch's answer");
        if (!Qk) return void this.markRead(kk);
        const wk = new Uint8Array(Qk.buffer, Qk.byteOffset, Yk);
        for (let ck = 0; ck + 8 <= Yk;) {
          const kk = Qk.getUint16(ck, !0),
            Rk = Qk.getUint32(ck + 4, !0),
            rk = wk.subarray(ck + 8, ck + 8 + Rk);
          ck += 8 + (0, Ek.te)(Rk);
          const Yk = this.facades[kk];
          if (Yk && 0 !== this.ids[kk] && 0 !== Rk) {
            try {
              Yk.attributes = JSON.parse(pY.decode(rk))
            } catch (Tk) {
              jk(Tk)
            }
            this.version++
          }
        }
        this.markRead(kk)
      }
      markRead(kk) {
        for (let Rk = 0; Rk < kk; Rk++) this.attrRead[this.stale[Rk]] = this.staleVersion[Rk]
      }
      swap(kk, Rk) {
        return ZY(kk) && ZY(Rk) && this.settle(this.queries().invSwap(kk, Rk))
      }
      move(kk, Rk, jk) {
        return ZY(kk) && ZY(Rk) && oY(jk) && this.settle(this.queries().invMove(kk, Rk, jk))
      }
      quickMove(kk, Rk, jk, rk) {
        var Yk, Qk;
        if (!ZY(kk) || !ZY(Rk) || !ZY(jk) || null !== rk && !oY(rk)) return null;
        const wk = this.queries().invQuickMove(kk, Rk, jk, null === rk ? -1 : Math.min(rk, aY)),
          Tk = wk === Lk.xd ? Lk.Pb : null !== (Yk = null === (Qk = this.extras()) || void 0 === Qk ? void 0 : Qk[1]) && void 0 !== Yk ? Yk : Lk.Pb;
        return this.settle(wk), Tk === Lk.Pb ? null : Tk
      }
      remove(kk, Rk, jk) {
        return ZY(kk) && oY(Rk) && this.settle(this.queries().invRemove(kk, Rk, jk ? 1 : 0))
      }
      selectSlot(kk) {
        return ZY(kk) && this.settle(this.queries().selectSlot(kk))
      }
      closeChest() {
        return this.settle(this.queries().closeChest())
      }
      enchant(kk, Rk, jk) {
        if (!ZY(kk) || !Number.isInteger(Rk)) return !1;
        const [rk, Yk, Qk] = jk;
        return this.settle(this.queries().invEnchant(kk, Rk, Math.floor(rk), Math.floor(Yk), Math.floor(Qk)))
      }
      craft(kk, Rk, jk) {
        let rk;
        try {
          rk = this.deps.tables.getItemId(kk)
        } catch {
          return FY
        }
        if (!ZY(Rk) || null !== jk && (Number.isNaN(jk) || jk < 0)) return FY;
        const Yk = null === jk || jk > aY ? -1 : Math.floor(jk),
          Qk = this.queries().craft(rk, Rk, Yk);
        let wk = FY;
        const Tk = Qk === Lk.xd ? null : this.extras();
        if (Tk) {
          const [kk, Rk, jk] = Tk;
          wk = {
            RA: kk,
            uT: Rk === Lk.Pb ? null : Rk,
            amountAddedToSlot: jk
          }
        }
        return this.settle(Qk), wk
      }
      salvage(kk, Rk, jk) {
        let rk;
        try {
          rk = this.deps.tables.getItemId(Rk)
        } catch {
          return !1
        }
        return ZY(kk) && Number.isInteger(jk) && this.settle(this.queries().salvage(kk, rk, Math.max(Math.min(jk, aY), -aY)))
      }
      craftingView(kk, Rk, jk) {
        var rk;
        if (this.stopped) return null;
        const {
          api: Yk,
          onError: Qk
        } = this.deps, wk = kk ? zY.encode(kk) : null;
        if (null !== wk) {
          if (wk.length > 1024) return Qk(new Error(`The crafting station ${kk}'s name is over 1024 bytes`)), null;
          const Rk = Yk.memoryView(Uint8Array, Yk.scratch(), wk.length, "crafting_view's station");
          if (!Rk) return null;
          Rk.set(wk)
        }
        const Tk = ZY(Rk) && ZY(jk),
          ck = Yk.queries.craftingView(null !== (rk = null === wk || void 0 === wk ? void 0 : wk.length) && void 0 !== rk ? rk : 0, Tk ? Rk : 0, Tk ? jk : 0);
        return ck < Lk.nb.BYTES ? (Yk.reportCorruption(`crafting_view's answer of ${ck} bytes`), null) : Yk.memoryData(Yk.scratch(), ck, 1, "crafting_view's answer")
      }
      queries() {
        var kk, Rk;
        return !1 === (null === (kk = (Rk = this.deps).beforeOp) || void 0 === kk ? void 0 : kk.call(Rk)) ? (this.stopped = !0, HY) : this.deps.api.queries
      }
      extras() {
        const {
          api: kk
        } = this.deps;
        return kk.memoryView(Uint32Array, kk.scratch(), 3, "a sync query's extra words")
      }
      settle(kk) {
        if (kk === Lk.td)(0, TY.b)();
        else if (kk !== Lk.xd) {
          const Rk = this.deps.cmd();
          Rk && function(kk, Rk, jk) {
            return (0, TY.b)(), (0, Lk.wg)(kk, Rk, jk)
          }(Rk, 0, kk) || this.deps.onError(new Error(`Sync op ${kk}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
        }
        return this.stopped || this.refresh(), kk !== Lk.xd
      }
    }
    const XY = 1 / .6,
      xY = [0, 1, 0],
      JY = [0, 0, 0],
      NY = new Uint8Array(0),
      vY = 1.2 * Hj.e.cE,
      fY = new TextEncoder,
      iY = [0, 0, 0],
      VY = [0, 0, 0],
      sY = new Map;

    function uY(kk) {
      let Rk = sY.get(kk);
      return Rk || (sY.size >= 64 && sY.clear(), Rk = fY.encode(`{"emitRate":${kk}}`), sY.set(kk, Rk)), Rk
    }

    function PY(kk) {
      return Number.isFinite(kk) && kk > 0 ? kk : 0
    }

    function mY(kk, Rk) {
      for (let jk = 0; jk < 3; jk++) {
        const rk = Math.abs(Rk[jk]);
        iY[jk] = kk[jk] - rk, VY[jk] = 2 * rk
      }
      return Number.isFinite(iY[0] + iY[1] + iY[2] + VY[0] + VY[1] + VY[2])
    }

    function hY(kk, Rk) {
      return "pos1" === kk || "pos2" === kk ? void 0 : Rk
    }

    function gY(kk, Rk, jk) {
      return kk.length > Lk.Zd.MaxOpts ? (jk(new Error(`${Rk}'s particle opts are over ${Lk.Zd.MaxOpts} bytes of JSON`)), null) : kk
    }
    const eY = {
      moveTo() {},
      setEmitRate() {},
      emit() {},
      emitPoints() {},
      setDirections() {},
      stop() {},
      dispose() {},
      isLive: () => !1
    };
    class WY {
      constructor(kk) {
        this.deps = kk, this.session = 0, this.nextKey = 1, this.live = 0, this.started = !1
      }
      enabled() {
        return null !== this.sink()
      }
      sink() {
        return this.deps.isSessionLive() ? this.deps.cmd() : null
      }
      create(kk, Rk) {
        var jk;
        const rk = this.sink(),
          Yk = null !== (jk = Rk.half) && void 0 !== jk ? jk : JY;
        if (!rk || this.live >= Lk.Zd.MaxLiveKeys || this.nextKey > Lk.Zd.MaxKey || !mY(Rk.pos, Yk)) return eY;
        const Qk = this.nextKey,
          wk = gY(function(kk) {
            var Rk, jk, rk;
            const Yk = JSON.stringify({
              texture: "string" === typeof kk.texture ? kk.texture : "smokePuff",
              capacity: kk.capacity,
              minLifeTime: kk.minLifeTime,
              maxLifeTime: kk.maxLifeTime,
              minSize: kk.minSize,
              maxSize: kk.maxSize,
              minEmitPower: kk.minEmitPower,
              maxEmitPower: kk.maxEmitPower,
              emitRate: PY(kk.emitRate),
              gravity: null !== (Rk = kk.gravity) && void 0 !== Rk ? Rk : JY,
              dir1: null !== (jk = kk.dir1) && void 0 !== jk ? jk : xY,
              dir2: null !== (rk = kk.dir2) && void 0 !== rk ? rk : xY,
              colorGradients: kk.colorGradients,
              blendMode: kk.blendMode
            });
            return fY.encode(Yk)
          }(kk), "createParticles", this.deps.onError),
          Tk = kk.isLocal ? Lk.Zd.Local : 0;
        return wk && (0, Lk.Bf)(rk, 0, Qk, 0, Lk.Zd.PresetNone, Tk, iY, VY, wk) ? (this.nextKey++, this.live++, this.started = !0, new OY(this, this.session, Qk, kk, Yk)) : eY
      }
      playEffect(kk) {
        const Rk = this.sink(),
          {
            pos1: jk,
            pos2: rk
          } = kk;
        if (!Rk || !jk || !rk) return;
        for (let Qk = 0; Qk < 3; Qk++) iY[Qk] = Math.min(jk[Qk], rk[Qk]), VY[Qk] = Math.abs(rk[Qk] - jk[Qk]);
        if (!Number.isFinite(iY[0] + iY[1] + iY[2] + VY[0] + VY[1] + VY[2])) return;
        const Yk = gY(fY.encode(JSON.stringify(kk, hY)), "playParticleEffect", this.deps.onError);
        Yk && (0, Lk.vf)(Rk, 0, 0, Lk.Zd.PresetNone, Lk.Zd.HasBox, 0, iY, VY, Yk)
      }
      burstPreset(kk, Rk, jk) {
        const rk = this.sink(),
          Yk = Math.min(Math.floor(jk), Lk.Zd.MaxBurst);
        if (!rk || !Object.hasOwn(Lk.ic, kk) || !(Yk > 0)) return;
        const Qk = vY;
        for (let wk = 0; wk < 3; wk++) iY[wk] = Rk[wk] - Qk / 2, VY[wk] = Qk;
        Number.isFinite(iY[0] + iY[1] + iY[2]) && (0, Lk.vf)(rk, 0, 0, Lk.ic[kk], Lk.Zd.HasBox, Yk, iY, VY, NY)
      }
      sessionEnded() {
        this.session++;
        const kk = this.started ? this.deps.cmd() : null;
        return this.started = !1, this.nextKey = 1, this.live = 0, !kk || (0, Lk.Ff)(kk, 0)
      }
      isSession(kk) {
        return kk === this.session
      }
      sinkFor(kk) {
        return this.isSession(kk) ? this.deps.cmd() : null
      }
      stop(kk, Rk) {
        const jk = this.sinkFor(kk);
        jk && (0, Lk.Hf)(jk, 0, Rk) && this.live--
      }
    }
    class OY {
      constructor(kk, Rk, jk, rk, Yk) {
        this.owner = kk, this.session = Rk, this.key = jk, this.half = void 0, this.rate = void 0, this.stopDelayMs = void 0, this.emitted = void 0, this.stopped = !1, this.freed = !1, this.half = [Math.abs(Yk[0]), Math.abs(Yk[1]), Math.abs(Yk[2])], this.rate = PY(rk.emitRate), this.emitted = this.rate > 0;
        const Qk = rk.maxLifeTime * XY * 1e3 + 250;
        this.stopDelayMs = Qk >= 0 ? Math.min(Qk, 2147483647) : 250
      }
      sink() {
        return this.stopped ? null : this.owner.sinkFor(this.session)
      }
      moveTo(kk, Rk) {
        const jk = this.sink();
        if (jk) {
          if (Rk)
            for (let kk = 0; kk < 3; kk++) this.half[kk] = Math.abs(Rk[kk]);
          mY(kk, this.half) && (0, Lk.If)(jk, 0, this.key, Lk.Zd.HasBox, iY, VY, NY)
        }
      }
      setEmitRate(kk) {
        const Rk = this.sink(),
          jk = PY(kk);
        Rk && jk !== this.rate && (0, Lk.If)(Rk, 0, this.key, 0, JY, JY, uY(jk)) && (this.rate = jk, this.emitted ||= jk > 0)
      }
      emit(kk) {
        const Rk = this.sink(),
          jk = Math.min(Math.floor(kk), Lk.Zd.MaxBurst);
        Rk && jk > 0 && (0, Lk.vf)(Rk, 0, this.key, Lk.Zd.PresetNone, 0, jk, JY, JY, NY) && (this.emitted = !0)
      }
      emitPoints(kk, Rk, jk) {
        const rk = this.sink(),
          Yk = Math.min(Math.floor(jk), Lk.Zd.MaxPoints, Math.floor(Rk.length / 4));
        if (!rk || !(Yk > 0) || !Number.isFinite(kk[0] + kk[1] + kk[2])) return;
        const Qk = new Uint8Array(Rk.buffer, Rk.byteOffset, Yk * Lk.Zd.PointBytes);
        (0, Lk.zf)(rk, 0, this.key, Yk, kk, Qk) && (this.emitted = !0)
      }
      setDirections(kk, Rk) {
        const jk = this.sink();
        if (!jk || !Number.isFinite(kk[0] + kk[1] + kk[2] + Rk[0] + Rk[1] + Rk[2])) return;
        const rk = fY.encode(JSON.stringify({
          dir1: [kk[0], kk[1], kk[2]],
          dir2: [Rk[0], Rk[1], Rk[2]]
        }));
        (0, Lk.If)(jk, 0, this.key, 0, JY, JY, rk)
      }
      stop() {
        const kk = this.sink();
        this.stopped = !0, kk && (this.emitted ? (this.rate > 0 && (0, Lk.If)(kk, 0, this.key, 0, JY, JY, uY(0)), setTimeout((() => {
          this.free()
        }), this.stopDelayMs)) : this.free())
      }
      isLive() {
        return !this.stopped && this.owner.isSession(this.session)
      }
      dispose() {
        this.stopped = !0, this.free()
      }
      free() {
        this.freed || (this.freed = !0, this.owner.stop(this.session, this.key))
      }
    }
    const MY = kY.q,
      kQ = new TextDecoder;

    function RQ(kk, Rk) {
      const {
        serverIds: jk,
        kinds: rk
      } = kk;
      let Yk = 0;
      for (let Qk = 0; Qk < jk.length; Qk++) {
        const kk = jk[Qk];
        if (kk !== Lk.kd && !Sk(rk[Qk])) {
          if (Yk === Rk.length) {
            const kk = new Int32Array(Math.max(64, 2 * Yk));
            kk.set(Rk), Rk = kk
          }
          Rk[Yk++] = kk
        }
      }
      return {
        ids: Rk,
        count: Yk
      }
    }

    function jQ(kk, Rk) {
      return kk.length >= Rk ? kk : new Int32Array(Math.max(Rk, 2 * kk.length))
    }

    function rQ(kk, Rk, jk, rk) {
      for (let Yk = 0; Yk < jk; Yk += 4096) {
        const Qk = Math.min(4096, jk - Yk),
          wk = kk.memoryView(Int32Array, kk.scratch(), Qk, "entity_info_batch's ids");
        if (!wk) return !1;
        wk.set(Rk.subarray(Yk, Yk + Qk));
        const Tk = kk.queries.entityInfoBatch(Qk),
          ck = 4294967295 === Tk ? null : kk.memoryData(kk.scratch(), Tk, 4, "entity_info_batch's records");
        if (!ck) return !1;
        for (let kk = 0; kk + Lk.Yb.BYTES <= Tk;) {
          const Rk = Lk.Yb.len(ck, kk);
          rk(Lk.Yb.serverId(ck, kk), YQ(ck, kk, Rk)), kk += Lk.Yb.BYTES + (0, Ek.te)(Rk)
        }
      }
      return !0
    }

    function YQ(kk, Rk, jk) {
      var rk, Yk, Qk;
      const wk = Lk.Yb.kind(kk, Rk),
        Tk = 0 === wk ? null : qk(wk);
      if (null === Tk) return null;
      const ck = Lk.Yb.variation(kk, Rk),
        yk = Lk.Yb.pose(kk, Rk),
        Uk = Lk.Yb.meta(kk, Rk),
        Ak = Lk.Yb.mesh(kk, Rk),
        Ck = 0 !== (Lk.Yb.flags(kk, Rk) & Lk.Ub.HasOpts),
        Ek = MY[Tk];
      return Object.freeze({
        type: Tk,
        variation: ck === Lk.pd ? void 0 : null !== (rk = null !== (Yk = null === Ek || void 0 === Ek ? void 0 : Ek[ck]) && void 0 !== Yk ? Yk : null === Ek || void 0 === Ek ? void 0 : Ek[0]) && void 0 !== rk ? rk : "default",
        pose: yk === Lk.rc ? void 0 : null !== (Qk = Lk.Ib[yk]) && void 0 !== Qk ? Qk : Lk.Ib[0],
        metaInfo: Uk === Lk.rc ? void 0 : Lk.Zc[Uk],
        meshKind: Ak === Lk.rc ? void 0 : Lk.Yc[Ak],
        meshOpts: Ck ? kQ.decode(new Uint8Array(kk.buffer, kk.byteOffset + Rk + Lk.Yb.BYTES, jk)) : void 0
      })
    }
    const QQ = 1,
      wQ = 2;
    class TQ {
      constructor(kk) {
        this.deps = kk, this.wanted = 0, this.held = !1, this.refused = !1
      }
      get on() {
        return this.held
      }
      want(kk, Rk) {
        this.wanted = Rk ? this.wanted | kk : this.wanted & ~kk;
        const jk = 0 !== this.wanted;
        if (jk === this.held) return;
        const rk = this.deps.cmd();
        null !== rk ? (0, Lk.Cg)(rk, 0, jk ? 1 : 0) ? (this.held = jk, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
      }
    }
    class cQ {
      constructor(kk) {
        this.deps = kk, this.entries = new Map, this.complete = !1, this.refill = !1, this.midFrame = !1, this.pending = new Int32Array(64), this.pendingCount = 0, this.ids = new Int32Array(64)
      }
      get(kk) {
        var Rk;
        return this.complete || this.fill(), null !== (Rk = this.entries.get("string" === typeof kk ? kk : String(kk))) && void 0 !== Rk ? Rk : null
      }
      inCoreCall() {
        this.midFrame = !0
      }
      stale(kk) {
        if (this.complete) {
          if (this.pendingCount === this.pending.length) {
            const kk = new Int32Array(2 * this.pending.length);
            kk.set(this.pending), this.pending = kk
          }
          this.pending[this.pendingCount++] = kk
        }
      }
      removed(kk) {
        this.entries.size > 0 && this.entries.delete(String(kk))
      }
      refresh() {
        const kk = this.pendingCount;
        if (this.pendingCount = 0, this.midFrame = !1, !this.deps.watch.on || this.refill) return this.complete = !1, void(this.refill = !1);
        if (kk > 0 && this.complete) {
          const {
            api: Rk
          } = this.deps;
          let jk = 0;
          const rk = this.ids = jQ(this.ids, kk);
          for (let Yk = 0; Yk < kk; Yk++) {
            const kk = this.pending[Yk],
              Qk = Rk.indexById.get(kk);
            void 0 === Qk || Sk(Rk.kinds[Qk]) ? this.entries.delete(String(kk)) : rk[jk++] = kk
          }
          jk > 0 && !this.batch(rk, jk) && (this.complete = !1)
        }
      }
      sessionEnded() {
        this.entries.clear(), this.complete = !1, this.refill = !1, this.midFrame = !1, this.pendingCount = 0, this.deps.watch.want(QQ, !1)
      }
      fill() {
        const {
          api: kk
        } = this.deps;
        if (this.complete = !0, this.pendingCount = 0, this.entries.clear(), this.deps.isSessionLive()) {
          const {
            watch: kk
          } = this.deps, Rk = kk.on;
          kk.want(QQ, !0), !Rk && kk.on && (this.refill = this.midFrame)
        }
        const {
          ids: Rk,
          count: jk
        } = RQ(kk, this.ids);
        this.ids = Rk, jk > 0 && !this.batch(Rk, jk) && (this.refill = !0)
      }
      batch(kk, Rk) {
        return rQ(this.deps.api, kk, Rk, ((kk, Rk) => {
          null === Rk ? this.entries.delete(String(kk)) : this.entries.set(String(kk), Rk)
        }))
      }
    }
    var yQ = jk(7802);

    function UQ(kk) {
      if ("message" !== kk.type || kk.TT !== yQ.Bc.NewClientOptions || kk.payloadKind !== Ek.jc.Msgpack) return null;
      const Rk = (0, Sj.e)(kk.payload);
      if (null === Rk || "object" !== typeof Rk || Array.isArray(Rk)) throw new Error("NewClientOptions whose body isn't an object of options");
      return Rk
    }
    var AQ = jk(791),
      CQ = jk(42272);

    function EQ(kk, Rk, jk, Yk, Qk, wk, ck) {
      var yk, Uk, Ak;
      switch (kk) {
        case Lk.we.ToggleMenu: {
          const kk = Lk.G[Rk];
          rk.g.toggleDialog("inventory", null !== kk && void 0 !== kk ? kk : null);
          break
        }
        case Lk.we.EditBoard:
          Tk.l.EA("EditBoard", {
            pos: 0 === Rk ? null : jk
          });
          break;
        case Lk.we.EditCodeBlock:
        case Lk.we.ViewCodeBlock:
          Tk.l.EA("EditCodeBlock", {
            pos: jk,
            canChangePos: kk === Lk.we.EditCodeBlock,
            source: "code_block"
          });
          break;
        case Lk.we.EditCustomLobbyBlock:
          Tk.l.EA("EditCustomLobbyBlock", {
            pos: jk
          });
          break;
        case Lk.we.OpenIronChest:
          Tk.l.EA("OpenIronChest", {
            pos: jk
          });
          break;
        case Lk.we.EditNameTag:
          Tk.l.EA("EditNameTag", null !== (yk = null === (Uk = Qk.held()) || void 0 === Uk || null === (Ak = Uk.attributes.customAttributes) || void 0 === Ak ? void 0 : Ak.text) && void 0 !== yk ? yk : "");
          break;
        case Lk.we.EditBook: {
          var Ck, Ek, Dk;
          const kk = null === (Ck = Qk.held()) || void 0 === Ck ? void 0 : Ck.attributes;
          Tk.l.EA("EditBook", {
            pages: (0, AQ.U)(null === kk || void 0 === kk || null === (Ek = kk.customAttributes) || void 0 === Ek ? void 0 : Ek.pages),
            title: null !== (Dk = null === kk || void 0 === kk ? void 0 : kk.customDisplayName) && void 0 !== Dk ? Dk : "Title",
            isPublished: !(null === kk || void 0 === kk || !kk.customDescription)
          });
          break
        }
        case Lk.we.CantChangeBlock:
          ! function(kk, Rk) {
            const jk = Rk.getClientOption("cantChangeError"),
              rk = Rk.getClientOption(kk ? "cantBuildError" : "cantBreakError"),
              Yk = kk ? jk : rk;
            (Rk.getClientOption("canChange") || Yk || "You cannot modify this block" !== jk) && Tk.l.EA("showBottomMessage", {
              message: rk || jk,
              type: "Error"
            })
          }(1 === Rk, wk);
          break;
        case Lk.we.MiddleBarStart:
          Tk.l.EA("middleScreenBarInitiate", {
            duration: Yk,
            jR: 1 === jk[0],
            horizBarRemOffset: Rk
          });
          break;
        case Lk.we.MiddleBarStop:
          Tk.l.EA("middleScreenBarRemove");
          break;
        case Lk.we.Hitmarker:
          Tk.l.EA("localGunHitmarker", {
            YR: 1 === Rk
          });
          break;
        case Lk.we.ShotsLeft:
          Tk.l.EA("localPlayerNewShotsLeft", Yk);
          break;
        case Lk.we.AimingOverlay:
          Tk.l.EA("aimingOverlay", 3 === (3 & Rk) ? "sniper" : "none");
          break;
        case Lk.we.BottomMessage:
          Tk.l.EA("showBottomMessage", JSON.parse(ck()));
          break;
        case Lk.we.Crosshair:
          Qk.inaccuracy = (0, qj.b)(Yk), (0, CQ.b)().crosshairAccuracy(Qk.inaccuracy);
          break;
        case Lk.we.ChargeStage:
          break;
        case Lk.we.EmoteWheelClose:
          Tk.l.EA("requestEmoteWheelClose");
          break;
        case Lk.we.BlockMined:
          Tk.l.EA("localBlockMined");
          break;
        default:
          throw new Gk.e(`UiEvent of no kind: what ${kk}`)
      }
    }
    var GQ = jk(45379),
      LQ = jk(39090),
      DQ = jk(2644),
      bQ = jk(42346),
      BQ = jk(39112),
      IQ = jk(7786);
    const dQ = 10,
      lQ = {
        player: [],
        chestOrCreative: [],
        chest: null,
        creative: !1,
        selectedSlot: 0,
        freeSlots: 0
      },
      SQ = {
        items: [],
        ammo: 0,
        selectedSlot: 0
      },
      qQ = {
        gun: !1,
        aimable: !1,
        chargeName: null,
        dashName: null
      };

    function nQ(kk, Rk) {
      let jk, rk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        Yk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const Qk = () => (jk = (0, DQ.q)(jk, Rk()), jk);
      return {
        current: Qk,
        watch(Rk) {
          const jk = () => {
              Rk(Qk())
            },
            wk = [kk.watch(jk)];
          return null !== rk && wk.push((0, DQ.u)((kk => {
            kk.some(rk) && jk()
          }))), null !== Yk && wk.push(Yk(jk)), () => {
            for (const kk of wk) kk()
          }
        }
      }
    }

    function KQ(kk) {
      return kk && {
        name: kk.name,
        amount: kk.amount,
        attributes: kk.attributes
      }
    }
    const aQ = new WeakMap;

    function pQ(kk) {
      let Rk = aQ.get(kk);
      return void 0 === Rk && (Rk = (0, BQ.creativeItemIds)().map((Rk => ({
        name: kk.nameOfId(Rk),
        amount: kk.isStackableId(Rk) ? 1 : null,
        attributes: (0, GQ.d)("Gun" === (0, BQ.itemTypeOf)(Rk) ? {
          type: "Gun",
          clipSize: (0, BQ.clipSizeOf)(Rk)
        } : void 0)
      }))), aQ.set(kk, Rk)), Rk
    }

    function zQ(kk, Rk, jk, rk) {
      const Yk = Rk => (kk.flush(rk), Rk),
        Qk = jk => {
          var rk, Yk, Qk, wk, Tk, ck, yk;
          const Uk = kk.slot(jk);
          if (!Uk) return null;
          const {
            rootName: Ak,
            metaStr: Ck
          } = Rk.getMetaInfo(Uk.name);
          return {
            name: Uk.name,
            amount: Uk.amount,
            attributes: Uk.attributes,
            instance: kk.instance(jk),
            displayName: null !== (rk = Uk.attributes.customDisplayName) && void 0 !== rk ? rk : Rk.getDisplayName(Ak),
            requiresAmmo: "RequiresAmmo" === Ck,
            clipSize: null !== (Yk = null !== (Qk = null === (wk = Uk.attributes.customAttributes) || void 0 === wk || null === (Tk = wk.gunStats) || void 0 === Tk ? void 0 : Tk.clipSize) && void 0 !== Qk ? Qk : null === (ck = Rk.getGunStats(Ak)) || void 0 === ck ? void 0 : ck.clipSize) && void 0 !== Yk ? Yk : null === (yk = Uk.typeObj) || void 0 === yk ? void 0 : yk.clipSize
          }
        },
        wk = function(kk, Rk) {
          let jk = null,
            rk = {
              focus: null,
              recipes: [],
              detail: null
            },
            Yk = -1,
            Qk = !1;
          const wk = new Set;
          return {
            read() {
              var wk, Tk, ck;
              if (null === jk) return null !== rk.focus && (rk = {
                ...rk,
                focus: null
              }), rk;
              const yk = Yk === kk.changes;
              if (rk.focus === jk && yk) return rk;
              const Uk = yk && Qk && (null === (wk = rk.focus) || void 0 === wk ? void 0 : wk.station) === jk.station ? rk.recipes : null;
              if (Yk = kk.changes, 0 === kk.length) return rk = {
                focus: jk,
                recipes: [],
                detail: null
              }, rk;
              let Ak = 0;
              if (null !== jk.recipe) try {
                Ak = Rk.getItemId(jk.recipe.name)
              } catch {}
              const Ck = kk.craftingView(jk.station, Ak, null !== (Tk = null === (ck = jk.recipe) || void 0 === ck ? void 0 : ck.kA) && void 0 !== Tk ? Tk : 0);
              return Qk = null !== Ck, rk = null === Ck ? {
                focus: jk,
                recipes: [],
                detail: null
              } : function(kk, Rk, jk, rk) {
                const Yk = null === rk ? function(kk, Rk) {
                    let jk = Lk.nb.BYTES;
                    const rk = [];
                    for (let Yk = Lk.nb.recipes(kk, 0); Yk > 0; Yk--) {
                      const Yk = Lk.gb.flags(kk, jk),
                        Qk = {
                          name: Rk.nameOfId(Lk.gb.item(kk, jk)),
                          kA: Lk.gb.recipe(kk, jk),
                          requires: [],
                          produces: Lk.gb.produces(kk, jk),
                          haveIngredients: 0 !== (Yk & Lk.cb.HaveIngredients),
                          listed: 0 !== (Yk & Lk.cb.Listed)
                        };
                      jk = tQ(kk, jk, ((jk, rk, Yk) => {
                        Qk.requires.push({
                          items: ZQ(kk, rk, jk, Rk),
                          amt: Yk
                        })
                      })), rk.push(Qk)
                    }
                    return {
                      recipes: rk,
                      at: jk
                    }
                  }(kk, Rk) : {
                    recipes: rk,
                    at: oQ(kk)
                  },
                  {
                    recipes: Qk
                  } = Yk;
                let {
                  at: wk
                } = Yk;
                const Tk = Lk.nb.flags(kk, 0);
                if (null === jk.recipe || 0 === (Tk & Lk.lb.Detail)) return {
                  focus: jk,
                  recipes: Qk,
                  detail: null
                };
                const ck = {},
                  yk = {};
                for (let Ck = Lk.nb.ingredients(kk, 0); Ck > 0; Ck--) {
                  const jk = Lk.$.item(kk, wk),
                    rk = Lk.$.from(kk, wk),
                    Yk = Lk.$.amount(kk, wk);
                  wk += Lk.$.BYTES;
                  const Qk = rk === Lk.D ? null : ZQ(kk, wk, rk, Rk);
                  if (null !== Qk && (wk += 2 * rk), 0 === jk) continue;
                  const Tk = Rk.nameOfId(jk);
                  ck[Tk] = Yk, null !== Qk && (yk[Tk] = Qk)
                }
                const {
                  name: Uk,
                  kA: Ak
                } = jk.recipe;
                return {
                  focus: jk,
                  recipes: Qk,
                  detail: {
                    name: Uk,
                    kA: Ak,
                    craftAllTimes: Lk.nb.craftAllTimes(kk, 0),
                    roomForOne: 0 !== (Tk & Lk.lb.RoomForOne),
                    resultStackable: Boolean(Rk.getItemStat(Uk, "stackable")),
                    amounts: ck,
                    ingredientsCraftedFrom: yk
                  }
                }
              }(Ck, Rk, jk, Uk), rk
            },
            setFocus(kk) {
              jk = kk;
              for (const Rk of [...wk]) Rk()
            },
            watchFocus: kk => (wk.add(kk), () => {
              wk.delete(kk)
            })
          }
        }(kk, Rk);
      return {
        states: {
          inventory: nQ(kk, (() => {
            const jk = kk.length;
            if (0 === jk) return lQ;
            const rk = [];
            for (let Rk = 0; Rk < Lk.Ld; Rk++) rk.push(KQ(kk.slot(Rk)));
            const Yk = kk.slotIcon,
              Qk = rk[kk.selectedSlot];
            0 !== Yk && Qk && (rk[kk.selectedSlot] = {
              ...Qk,
              icon: Rk.nameOfId(Yk)
            });
            const wk = !0 === Rk.getClientOption("creative");
            let Tk = [],
              ck = null;
            if (jk > Lk.Ld) {
              for (let Rk = Lk.Ld; Rk < jk; Rk++) Tk.push(KQ(kk.slot(Rk)));
              ck = {
                type: null,
                pos: [...kk.BR],
                numSlots: jk - Lk.Ld,
                ironChest: null
              }
            } else wk && (Tk = pQ(Rk));
            return {
              player: rk,
              chestOrCreative: Tk,
              chest: ck,
              creative: wk,
              selectedSlot: kk.selectedSlot,
              freeSlots: kk.freeSlots()
            }
          }), (0, DQ.i)("creative")),
          hotbar: nQ(kk, (() => {
            if (0 === kk.length) return SQ;
            const Rk = [];
            for (let kk = 0; kk < dQ; kk++) Rk.push(Qk(kk));
            return {
              items: Rk,
              ammo: kk.amountOf("Ammo"),
              selectedSlot: kk.selectedSlot
            }
          }), (0, DQ.f)("DisplayName", "GunStats")),
          crafting: nQ(kk, wk.read, null, wk.watchFocus),
          heldItemAim: nQ(kk, (() => {
            var rk;
            if (!jk()) return qQ;
            const Yk = null === (rk = kk.held()) || void 0 === rk ? void 0 : rk.typeObj,
              Qk = "Gun" === (null === Yk || void 0 === Yk ? void 0 : Yk.type),
              wk = void 0 !== Yk && void 0 !== Rk.getItemStat(Yk.name, "dashImpulse");
            return {
              gun: Qk,
              aimable: Qk || !0 === (null === Yk || void 0 === Yk ? void 0 : Yk.showsAimingUi),
              chargeName: "Chargeable" === (null === Yk || void 0 === Yk ? void 0 : Yk.type) ? Yk.name : null,
              dashName: wk ? Yk.name : null
            }
          }), null, (kk => function(kk, Rk) {
            let jk = kk();
            return (0, IQ.v)((() => {
              const rk = kk();
              rk !== jk && (jk = rk, Rk(rk))
            }))
          }(jk, kk)))
        },
        events: {
          hotbarSlotRequested: (0, DQ.b)("setSelectedInventorySlotI"),
          hotbarScrolled: (0, DQ.b)("ScrollInventorySlot"),
          numberKeyPressed: (0, DQ.b)("numkeyPressed"),
          inventoryDropRequested: (0, DQ.b)("DropInvenItem"),
          chestToggled: (0, DQ.b)("chestToggleFromServer"),
          chestRefreshed: (0, DQ.b)("chestRefreshedFromServer", HQ),
          inventorySynced: (0, DQ.b)("syncedInvenFromServer", HQ),
          enchantingTableOpened: (0, DQ.b)("enchantingTable", (kk => {
            let {
              position: jk,
              wT: rk
            } = kk;
            return {
              position: [...jk],
              blockName: Rk.getMetaInfo(rk).rootName
            }
          }))
        },
        commands: {
          selectHotbarSlot(Rk) {
            kk.selectSlot(Rk), kk.flush(rk)
          },
          removeInventoryItem(Rk) {
            let {
              slot: jk,
              amount: rk,
              drop: Qk
            } = Rk;
            return Yk(kk.remove(jk, rk, Qk))
          },
          swapInventorySlots(Rk) {
            let {
              a: jk,
              b: rk
            } = Rk;
            return Yk(kk.swap(jk, rk))
          },
          moveInventoryItem(Rk) {
            let {
              from: jk,
              to: rk,
              amount: Qk
            } = Rk;
            return Yk(kk.move(jk, rk, Qk))
          },
          quickMoveInventoryItem(Rk) {
            let {
              slot: jk,
              start: rk,
              end: Qk,
              amount: wk
            } = Rk;
            return Yk(kk.quickMove(jk, rk, Qk, wk))
          },
          closeChest() {
            kk.closeChest(), kk.flush(rk), Tk.l.EA("chestClosedByPlayer")
          },
          focusCrafting(kk) {
            wk.setFocus(kk)
          },
          craftRecipe(Rk) {
            let {
              name: jk,
              kA: rk,
              times: Qk
            } = Rk;
            return Yk(kk.craft(jk, rk, Qk))
          },
          salvageItem(Rk) {
            let {
              slot: jk,
              name: rk,
              amount: Qk
            } = Rk;
            return Yk(kk.salvage(jk, rk, Qk))
          },
          enchantItem(Rk) {
            let {
              slot: jk,
              level: rk,
              tablePos: Yk
            } = Rk;
            kk.enchant(jk, rk, Yk)
          }
        },
        queries: {
          enchantingOffer(jk) {
            let {
              slot: rk,
              blockName: Yk
            } = jk;
            return function(kk, Rk, jk, rk) {
              const Yk = kk.slot(jk);
              if (!Yk || !Rk.getClientOption("canCraft") || !(0, LQ.m)(rk) || (0, LQ.j)(Yk.attributes)) return FQ;
              const Qk = (0, BQ.enchantmentPerksOf)(Rk.getItemId(Yk.name));
              if (0 === Qk.length) return FQ;
              const wk = [];
              for (let Tk = 0; Tk < bQ.f; Tk++) {
                const {
                  commonProb: kk,
                  uncommonProb: Rk,
                  rareProb: jk,
                  epicProb: Yk,
                  legendaryProb: Qk,
                  level: ck
                } = (0, LQ.d)(rk, Tk);
                wk.push({
                  level: ck,
                  odds: [kk, Rk, jk, Yk, Qk].map((kk => 100 * kk))
                })
              }
              return {
                perks: [...Qk],
                options: wk
              }
            }(kk, Rk, rk, Yk)
          }
        }
      }
    }
    const FQ = Object.freeze({
      perks: [],
      options: []
    });

    function HQ() {
      return null
    }

    function ZQ(kk, Rk, jk, rk) {
      const Yk = [];
      for (let Qk = 0; Qk < jk; Qk++) {
        const jk = kk.getUint16(Rk + 2 * Qk, !0);
        0 !== jk && Yk.push(rk.nameOfId(jk))
      }
      return Yk
    }

    function oQ(kk) {
      let Rk = Lk.nb.BYTES;
      for (let jk = Lk.nb.recipes(kk, 0); jk > 0; jk--) Rk = tQ(kk, Rk);
      return Rk
    }

    function tQ(kk, Rk, jk) {
      let rk = Lk.gb.requires(kk, Rk);
      for (Rk += Lk.gb.BYTES; rk > 0; rk--) {
        const rk = Lk.jb.items(kk, Rk);
        null === jk || void 0 === jk || jk(rk, Rk + Lk.jb.BYTES, Lk.jb.amount(kk, Rk)), Rk += Lk.jb.BYTES + 2 * rk
      }
      return Rk
    }
    class XQ {
      constructor(kk) {
        this.api = kk, this.positions = new Map, this.targeted = {
          RP: 0,
          position: [0, 0, 0],
          normal: [0, 0, 0],
          KE: [0, 0, 0]
        }, this.hasTarget = !1, this.breaking = [0, 0, 0], this.isBreaking = !1
      }
      position(kk) {
        let Rk = this.positions.get(kk);
        return Rk || (this.api.checkValid(kk) || this.api.isLocal(kk) ? (Rk = [NaN, NaN, NaN], this.api.readPosition(kk, Rk), this.positions.set(kk, Rk), Rk) : null)
      }
      yV() {
        return this.hasTarget ? this.targeted : null
      }
      breakingPosition() {
        return this.isBreaking ? this.breaking : null
      }
      refresh() {
        for (const [Rk, jk] of this.positions) this.api.readPosition(Rk, jk) || this.api.checkValid(Rk) || this.api.isLocal(Rk) || this.positions.delete(Rk);
        const kk = this.api.apiView;
        if (this.refreshTarget(), this.isBreaking = 0 !== (Lk.s.playerFlags(kk, 0) & Lk.$d.Breaking) && Lk.s.breakingProgress(kk, 0) >= 0, this.isBreaking)
          for (let Rk = 0; Rk < 3; Rk++) this.breaking[Rk] = Lk.s.breakingPos(kk, 0, Rk)
      }
      refreshTarget() {
        const kk = this.api.apiView,
          Rk = Lk.s.targetBlockId(kk, 0);
        if (this.hasTarget = Rk !== Lk.md, this.hasTarget) {
          const jk = this.targeted;
          jk.RP = Rk;
          for (let Rk = 0; Rk < 3; Rk++) jk.position[Rk] = Lk.s.targetBlock(kk, 0, Rk), jk.normal[Rk] = Lk.s.targetNormal(kk, 0, Rk), jk.KE[Rk] = Lk.s.targetAdjacent(kk, 0, Rk)
        }
      }
      despawned(kk) {
        const Rk = this.positions.get(kk);
        Rk && !this.api.isLocal(kk) && (Rk.fill(NaN), this.positions.delete(kk))
      }
    }
    var xQ = jk(43906),
      JQ = jk(43886),
      NQ = jk(41856),
      vQ = jk(38761);
    const fQ = 1,
      iQ = 2;
    class VQ {
      constructor() {
        this.game = new vQ.c, this.client = new vQ.c, this.held = 0, this.movesFly = null
      }
      setGame(kk) {
        if (null === kk || "object" !== typeof kk) return !1;
        const {
          key: Rk,
          value: jk
        } = kk;
        return "string" === typeof Rk && (this.game.setBooleanType(Rk, Boolean(jk)), !0)
      }
      setClient(kk, Rk) {
        this.client.setBooleanType(kk, Rk)
      }
      clearGame() {
        this.game = new vQ.c, this.movesFly = null
      }
      setMovesFly(kk) {
        this.movesFly = kk
      }
      perms() {
        return (this.game._getTotalBooleanVal() ? fQ : 0) | (this.client._getTotalBooleanVal() ? iQ : 0)
      }
      write(kk) {
        const Rk = this.perms(),
          {
            movesFly: jk
          } = this;
        if (Rk === this.held && null === jk) return !0;
        let rk = Lk._b.Keep;
        return null !== jk && (rk = jk ? Lk._b.On : Lk._b.Off), !(!kk || !(0, Lk._e)(kk, 0, rk, Rk, jk ? 1 : 0)) && (this.held = Rk, this.movesFly = null, !0)
      }
    }
    var sQ = jk(44090);
    class uQ {
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 35;
        this.api = kk, this.screenBandPct = void 0, this.clipX = 0, this.clipY = 0, this.clipW = 0, this.eye = [0, 0, 0], this.forward = [0, 0, 1], this.along = [0, 0, 0], this.screenBandPct = {
          x: ck.b,
          get y() {
            return Rk()
          }
        }
      }
      get hasView() {
        const kk = this.api.apiView,
          Rk = Lk.s.viewProj;
        return 0 !== Rk(kk, 0, 3) || 0 !== Rk(kk, 0, 7) || 0 !== Rk(kk, 0, 11) || 0 !== Rk(kk, 0, 15)
      }
      get cameraPosition() {
        const kk = this.api.apiView,
          {
            eye: Rk
          } = this;
        for (let jk = 0; jk < 3; jk++) Rk[jk] = Lk.s.eye(kk, 0, jk);
        return Rk
      }
      get cameraDirection() {
        const kk = this.api.apiView,
          Rk = Lk.s.viewProj,
          jk = Rk(kk, 0, 3),
          rk = Rk(kk, 0, 7),
          Yk = Rk(kk, 0, 11),
          Qk = Math.hypot(jk, rk, Yk),
          {
            forward: wk
          } = this;
        return Qk > 0 && (wk[0] = jk / Qk, wk[1] = rk / Qk, wk[2] = Yk / Qk), wk
      }
      get cameraHeading() {
        return Lk.s.heading(this.api.apiView, 0)
      }
      get cameraPitch() {
        return Lk.s.pitch(this.api.apiView, 0)
      }
      get tanHalfFovX() {
        return Lk.s.tanHalfFovX(this.api.apiView, 0)
      }
      get tanHalfFovY() {
        return Lk.s.tanHalfFovY(this.api.apiView, 0)
      }
      projectWorldPosToScreenPos(kk) {
        return this.screenPos(kk, !0)
      }
      screenPos(kk, Rk) {
        this.clip(kk, Rk);
        const {
          clipX: jk,
          clipY: rk,
          clipW: Yk
        } = this;
        if (Yk > 0) {
          const kk = jk / Yk * 50,
            Rk = -rk / Yk * 50;
          return Math.abs(kk) <= this.screenBandPct.x && Math.abs(Rk) <= this.screenBandPct.y ? {
            x: 50 + kk,
            y: 50 + Rk
          } : this.clampToBand(kk, Rk)
        }
        const Qk = this.cameraPosition,
          wk = Math.hypot(kk[0] - Qk[0], kk[1] - Qk[1], kk[2] - Qk[2]),
          Tk = this.api.apiView,
          ck = Lk.s.viewProj,
          yk = wk > 0 ? jk / wk : 0,
          Uk = wk > 0 ? -rk / wk : 0,
          Ak = Math.hypot(ck(Tk, 0, 1), ck(Tk, 0, 5), ck(Tk, 0, 9)),
          Ck = yk / Math.hypot(ck(Tk, 0, 0), ck(Tk, 0, 4), ck(Tk, 0, 8)),
          Ek = Uk / Ak,
          Gk = !(Math.abs(Ck) >= .001 || Math.abs(Ek) >= .001);
        return this.clampToBand(yk, Gk ? -(Ak || 1) : Uk)
      }
      projectDirectionToScreenPos(kk) {
        if (!this.hasView) return;
        const Rk = this.cameraPosition,
          jk = this.along;
        for (let rk = 0; rk < 3; rk++) jk[rk] = Rk[rk] + 10 * kk[rk];
        return this.screenPos(jk, !1)
      }
      projectWorldPosToViewport(kk) {
        this.clip(kk, !0);
        const {
          clipX: Rk,
          clipY: jk,
          clipW: rk
        } = this;
        return rk > 0 ? {
          x: 50 + Rk / rk * 50,
          y: 50 - jk / rk * 50
        } : null
      }
      clip(kk, Rk) {
        Rk && (0, sQ.e)();
        const jk = this.api.apiView,
          rk = kk[0] - Lk.s.origin(jk, 0, 0),
          Yk = kk[1] - Lk.s.origin(jk, 0, 1),
          Qk = kk[2] - Lk.s.origin(jk, 0, 2),
          wk = Lk.s.viewProj;
        this.clipX = wk(jk, 0, 0) * rk + wk(jk, 0, 4) * Yk + wk(jk, 0, 8) * Qk + wk(jk, 0, 12), this.clipY = wk(jk, 0, 1) * rk + wk(jk, 0, 5) * Yk + wk(jk, 0, 9) * Qk + wk(jk, 0, 13), this.clipW = wk(jk, 0, 3) * rk + wk(jk, 0, 7) * Yk + wk(jk, 0, 11) * Qk + wk(jk, 0, 15)
      }
      clampToBand(kk, Rk) {
        return (0, ck.c)(kk, Rk, this.screenBandPct.x, this.screenBandPct.y)
      }
    }
    var PQ = jk(7813);
    const mQ = new TextEncoder,
      hQ = new Uint8Array(Lk.M * Lk.K);
    class gQ {
      constructor() {
        this.buttons = [], this.held = !0
      }
      set(kk) {
        this.buttons = kk, this.held = !1
      }
      attached() {
        this.held = 0 === this.buttons.length
      }
      write(kk) {
        if (this.held) return;
        const Rk = new Uint8Array(Lk.M),
          jk = new Uint8Array(Lk.M);
        let rk = 0,
          Yk = 0;
        for (const {
            id: Qk,
            keycode: wk
          }
          of this.buttons) {
          if (rk === Lk.M) break;
          const {
            read: kk,
            written: Tk
          } = mQ.encodeInto(Qk, hQ.subarray(Yk, Yk + Lk.K));
          if (kk < Qk.length) continue;
          const ck = PQ.e[wk];
          Rk[rk] = "number" === typeof ck ? ck : 0, jk[rk] = Tk, rk++, Yk += Tk
        }
        this.held = (0, Lk.Ke)(kk, 0, rk, Rk, jk, hQ.subarray(0, Yk))
      }
    }

    function eQ(kk, Rk, jk) {
      const rk = mQ.encode(Rk);
      return rk.length <= Lk.K && function(kk, Rk, jk, rk) {
        return (0, TY.b)(), (0, Lk.Kf)(kk, Rk, jk, rk)
      }(kk, 0, jk ? 1 : 0, rk)
    }
    const WQ = {
        message: [{
          translationKey: "general:bunnyHoppingDisabled"
        }],
        timeoutLength: 2e3,
        type: "Error"
      },
      OQ = new TextDecoder,
      MQ = new TextEncoder,
      kw = new Uint8Array(0),
      Rw = [0, 0, 0],
      jw = {
        off: Lk.ae.Off,
        key: Lk.ae.Key,
        touch: Lk.ae.Touch
      };
    class rw {
      constructor(kk) {
        var Rk;
        this.options = kk, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tickers = [], this.renderers = [], this.receivers = [], this.failures = [], this.vetoSet = !1, this.hooksSet = !1, this.writtenPublicLobby = !1, this.promptWatch = "off", this.promptWatchSent = "off", this.customButtons = new gQ, this.generation = 0, this.sessionLive = !1, this.boundId = 0, this.session = null, this.activeConn = 0, this.closedThrough = 0, this.openSocket = 0, this.socketLeftSinceAttach = !1, this.ticks = 0, this.zoomUnshown = !1, this.zoomHeld = !1, this.overflowGen = 0, this.resyncOwed = !1, this.zoom = 0, this.localPhysicsType = pk.p.DEFAULT, this.pendingZoom = null, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1, this.highlight = null, this.highlightOwed = !1, this.cmd = null, this.freeCam = new VQ, this.stopped = () => !1, this.onError = void 0, this.api = void 0, this.tables = void 0, this.itemSources = null, this.fault = void 0, this.lA = kk => {
          if ((0, Gk.j)(kk)) throw kk;
          this.onError(kk)
        }, this.api = kk.api, this.tables = kk.tables, this.onError = null !== (Rk = kk.onError) && void 0 !== Rk ? Rk : kk => {
          console.error("Error in client game callback", kk)
        }, this.renderFrame = new uQ(this.api, kk.screenBandY), this.live = new XQ(this.api), this.chunks = new mj(this.api.memory, (() => this.api.apiView)), this.items = new tY({
          api: this.api,
          tables: kk.tables,
          cmd: () => this.cmd,
          onError: this.onError,
          beforeOp: kk.beforeOp
        });
        const jk = () => this.stopped() ? null : this.cmd,
          rk = () => this.sessionLive;
        this.entityInfoWatch = new TQ({
          cmd: jk,
          onError: this.onError
        }), this.entityInfo = new cQ({
          api: this.api,
          watch: this.entityInfoWatch,
          isSessionLive: rk
        }), this.particles = new WY({
          cmd: jk,
          isSessionLive: rk,
          onError: this.onError
        }), this.clientApi = new nY({
          api: this.api,
          live: this.live,
          chunks: this.chunks,
          items: this.items,
          entityInfo: this.entityInfo,
          particles: this.particles,
          tables: kk.tables,
          cmd: jk,
          sendCmd: () => this.sendCmd(),
          isSessionLive: rk,
          beforeWrite: () => {
            var Rk;
            if (this.stopped()) return !1;
            const jk = this.generation;
            return !1 !== (null === (Rk = kk.beforeWrite) || void 0 === Rk ? void 0 : Rk.call(kk)) && jk === this.generation
          },
          playerDbId: () => {
            const kk = this.session;
            if (null === kk) throw new Error("No game session has started, so the local player has no DB id");
            return kk.playerDbId
          },
          playSound: kk.playSound,
          preloadSounds: kk.preloadSounds,
          hasPackModel: kk.hasPackModel,
          connectionSuspended: kk.connectionSuspended,
          localPhysicsType: () => this.localPhysicsType
        }), this.scriptedCamera = new Fj({
          api: this.api,
          reportError: Rk => {
            var jk;
            this.lA(Rk), null === (jk = kk.reportCameraFault) || void 0 === jk || jk.call(kk, Rk)
          },
          cmd: () => this.stopped() ? null : this.cmd,
          screen: kk.cameraScreen,
          showFacing: kk.showCameraFacing
        })
      }
      get itemBridgeSources() {
        return this.itemSources ??= zQ(this.items, this.tables, (() => this.localPlayerAlive()), this.lA), this.itemSources
      }
      get isSessionLive() {
        return this.sessionLive
      }
      get isCoreRunning() {
        return this.sessionLive && !this.stopped()
      }
      localPlayerAlive() {
        return !this.sessionLive || this.stopped() || !1 !== this.api.isAlive(this.boundId)
      }
      localDeaths() {
        return this.isCoreRunning ? this.api.localDeaths() : null
      }
      clickCodeBlock(kk) {
        const Rk = this.sessionLive ? this.sendCmd() : null;
        return null !== Rk && (jk = Rk, rk = 0, Yk = kk[0], Qk = kk[1], wk = kk[2], (0, TY.b)(), (0, Lk.Te)(jk, rk, Yk, Qk, wk));
        var jk, rk, Yk, Qk, wk
      }
      cameraZoom() {
        return this.zoom
      }
      setCameraZoom(kk) {
        const Rk = this.liveCmd();
        return null === Rk ? (this.pendingZoom = kk, !1) : (this.pendingZoom = null, (0, Lk.vg)(Rk, 0, kk, 1))
      }
      Nx(kk) {
        const Rk = this.stopped() ? null : this.cmd;
        return null !== Rk && (0, Lk.sg)(Rk, 0, kk ? 1 : 0)
      }
      respawn() {
        const kk = this.sessionLive ? this.sendCmd() : null;
        return null !== kk && (Rk = kk, jk = 0, (0, TY.b)(), (0, Lk.Xf)(Rk, jk));
        var Rk, jk
      }
      bindCustomButtonKeys(kk) {
        this.customButtons.set(kk)
      }
      pressCustomButton(kk, Rk) {
        const jk = this.sessionLive ? this.sendCmd() : null;
        return null !== jk && eQ(jk, kk, Rk)
      }
      padMove(kk, Rk, jk, rk, Yk, Qk) {
        const wk = this.liveCmd();
        return null !== wk && (0, Lk.tf)(wk, 0, kk, Rk, jk, rk, Yk, Qk)
      }
      thirdPersonFor(kk) {
        const Rk = this.liveCmd();
        return null !== Rk && (0, Lk.zg)(Rk, 0, null !== kk && void 0 !== kk ? kk : 1 / 0)
      }
      send(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const rk = 0 !== this.openSocket || this.sessionLive ? this.sendCmd() : null;
        return null !== rk && cY(rk, jk ? Ek.nd : 0, kk, (0, Sj.f)(Rk))
      }
      socketAttached(kk) {
        this.openSocket = kk, this.socketLeftSinceAttach = !1
      }
      socketDetached(kk) {
        this.openSocket === kk && (this.openSocket = 0)
      }
      socketLeft() {
        this.openSocket = 0, this.socketLeftSinceAttach = !0
      }
      sendCmd() {
        return this.socketLeftSinceAttach || this.stopped() ? null : this.cmd
      }
      liveCmd() {
        return this.isCoreRunning ? this.cmd : null
      }
      attach(kk) {
        const Rk = () => kk.isStopped;
        this.stopped = Rk, this.cmd = kk.rings.cmd, this.promptWatchSent = "off", this.writePromptWatch(), this.customButtons.attached(), this.writeCustomButtons();
        const jk = this.api.apiView;
        this.overflowGen = Lk.s.eventOverflowGen(jk, 0), this.resyncOwed = 0 !== Lk.s.eventOverflowMask(jk, 0), kk.setGameHost(this), kk.setEventWalker((kk => {
          this.api.walk(kk, this, Rk)
        }))
      }
      watchPromptPick(kk) {
        this.promptWatch = kk, this.writePromptWatch()
      }
      get promptEntity() {
        return "off" === this.promptWatch || this.stopped() ? null : Yw(Lk.s.promptEntity(this.api.apiView, 0))
      }
      get interactLabel() {
        return "touch" !== this.promptWatch || this.stopped() ? Lk.Bc.None : Lk.s.interactLabel(this.api.apiView, 0)
      }
      get interactIcon() {
        return "touch" !== this.promptWatch || this.stopped() ? 0 : Lk.s.interactIcon(this.api.apiView, 0)
      }
      closeGame() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        (0 === kk || kk >= this.openSocket) && (this.openSocket = 0), this.closedThrough = Math.max(this.closedThrough, kk, this.activeConn), this.activeConn = 0, this.endSession(), this.endGameGrants(), this.dropGameCamera()
      }
      gameCamera(kk) {
        0 !== this.activeConn && this.scriptedCamera.settingsChanged(kk)
      }
      netEvent(kk) {
        "connection" === kk.type ? kk.phase === Ek.w.Activated && kk.conn !== this.activeConn && kk.conn > this.closedThrough ? (this.endSession(), this.activeConn = kk.conn, this.endGameGrants(), this.dropGameCamera()) : kk.phase !== Ek.w.Left && kk.phase !== Ek.w.Closed || kk.conn !== this.activeConn ? kk.phase === Ek.w.Resumed && 0 !== this.activeConn && kk.conn > this.closedThrough && (this.activeConn = kk.conn) : this.closeGame() : kk.conn === this.activeConn && 0 !== kk.conn && (kk.TT === JQ.s ? this.gunHit(kk.payload) : kk.TT === yQ.Bc.EditItemCraftingRecipes || kk.TT === JQ.K ? this.items.touch() : (this.serverOptions(kk), this.gameMessage(kk)));
        const Rk = this.options.onNetEvent;
        Rk && this.guard((() => {
          Rk(kk)
        }))
      }
      serverOptions(kk) {
        const Rk = this.options.serverOptions,
          jk = Rk ? this.decoded(UQ, kk) : null;
        if (Rk && jk) {
          this.guard((() => {
            Rk.applyNewClientOptions(jk)
          }));
          const kk = jk.holdThirdPerson;
          void 0 !== kk && (this.thirdPersonWanted = kk, this.writeOwedThirdPerson())
        }
      }
      gameMessage(kk) {
        let Rk = null;
        try {
          Rk = function(kk) {
            if ("message" !== kk.type || kk.TT !== yQ.Bc.GameCodeMessage || kk.payloadKind !== Ek.jc.Msgpack) return null;
            const Rk = (0, Sj.e)(kk.payload);
            if (null === Rk || "object" !== typeof Rk || "string" !== typeof Rk.messageType) throw new Error("GameCodeMessage without a messageType");
            return Rk
          }(kk)
        } catch (jk) {
          this.sessionLive && this.onError(jk)
        }
        if (Rk) {
          const {
            messageType: kk,
            data: jk
          } = Rk;
          if ((0, Hk.f)(kk)) return void this.guard((() => {
            (0, Hk.d)(kk, jk)
          }));
          "freeCamPerms" === kk && this.freeCam.setGame(jk) && this.writeFreeCam(), this.sessionLive && this.round(this.receivers, (Rk => {
            Rk.onReceivedMessageFromServer(kk, jk)
          }))
        }
      }
      decoded(kk, Rk) {
        try {
          return kk(Rk)
        } catch (jk) {
          return this.onError(jk), null
        }
      }
      setClientFreeCameraGrant(kk, Rk) {
        this.freeCam.setClient(kk, Rk), this.writeFreeCam()
      }
      freeCameraAllowed() {
        return 0 !== this.freeCam.perms()
      }
      setFreeCameraMovesFly(kk) {
        this.freeCam.setMovesFly(kk), this.writeFreeCam()
      }
      setBlockHighlight(kk) {
        this.highlight = kk, this.highlightOwed = !0, this.writeOwedHighlight()
      }
      writeOwedThirdPerson() {
        const kk = this.thirdPersonWanted;
        kk !== this.thirdPersonHeld && this.thirdPersonFor(kk ? void 0 : 0) && (this.thirdPersonHeld = kk)
      }
      writeOwedHighlight() {
        const kk = this.liveCmd();
        if (null === kk || !this.highlightOwed) return;
        const Rk = this.highlight;
        this.highlightOwed = null === Rk ? !(0, Lk.hf)(kk, 0, Rw, Rw, 0) : !(0, Lk.hf)(kk, 0, Rk.pos, Rk.normal, 1)
      }
      localPlayerBound(kk) {
        var Rk, jk;
        if (0 === this.activeConn || this.sessionLive && kk === this.boundId) return;
        const rk = this.sessionLive;
        let Yk, wk, Tk, ck;
        this.endSession(), rk && this.restartGameCamera();
        try {
          var yk;
          this.session = null;
          const kk = this.options.sessionInfo(this.activeConn);
          if (this.session = kk, !kk) return;
          Yk = kk.gameNameWithVariation, wk = null !== (yk = (0, Qk.Qb)(Yk)) && void 0 !== yk ? yk : void 0, Tk = (0, zk.p)(kk.lobbyName), ck = (0, zk.F)(kk.lobbyName)
        } catch (Ik) {
          return void this.onError(Ik)
        }
        const Uk = {
          localPlayerId: String(kk)
        };
        let Ak = {},
          Ck = [];
        try {
          var Ek, Gk;
          Ak = null !== (Ek = null === (Gk = this.options.gameFactory((0, Qk.Tb)(Yk))) || void 0 === Gk ? void 0 : Gk(ck, Tk, wk, Uk)) && void 0 !== Ek ? Ek : {}
        } catch (Ik) {
          this.lA(Ik)
        }
        try {
          var Lk, Dk;
          Ck = function(kk, Rk) {
            return Object.values({
              ...kk,
              ...Rk
            }).filter((kk => null !== kk))
          }(null === (Lk = (Dk = this.options).defaultPlugins) || void 0 === Lk ? void 0 : Lk.call(Dk, ck, Tk, wk, Uk), Ak.plugins)
        } catch (Ik) {
          this.lA(Ik)
        }
        const bk = [Ak, ...Ck];
        this.owners = bk, this.tickers = bk.filter((kk => void 0 !== kk.vA)), this.renderers = bk.filter((kk => void 0 !== kk.onAfterRender)), this.receivers = bk.filter((kk => void 0 !== kk.onReceivedMessageFromServer)), this.writeAltVeto(bk), this.writeHooks(bk), this.writePublicLobby(ck), this.writeLocalDbId(null !== (Rk = null === (jk = this.session) || void 0 === jk ? void 0 : jk.playerDbId) && void 0 !== Rk ? Rk : null), this.boundId = kk, this.sessionLive = !0, this.generation++, null !== this.pendingZoom && this.setCameraZoom(this.pendingZoom), this.highlightOwed ||= null !== this.highlight, this.writeOwedHighlight(), this.round(bk, (kk => {
          var Rk;
          null === (Rk = kk.onCreate) || void 0 === Rk || Rk.call(kk, this.clientApi)
        }));
        const Bk = this.generation;
        setTimeout((() => {
          Bk === this.generation && !0 === this.tables.getClientOption("creative") && pQ(this.tables)
        }), 0)
      }
      chunkSlot(kk, Rk, jk, rk, Yk, Qk) {
        const wk = this.chunks.apply(kk, Rk, jk, rk, Yk, Qk);
        "arrived" === wk ? (0, Fk.e)() : "reset" === wk && (0, Fk.d)()
      }
      entityAdded(kk) {
        var Rk;
        this.entityInfo.stale(kk), null === (Rk = this.options.replayEntities) || void 0 === Rk || Rk.entityAdded(kk)
      }
      entityInfoChanged(kk) {
        var Rk;
        this.entityInfo.stale(kk), null === (Rk = this.options.replayEntities) || void 0 === Rk || Rk.entityInfoChanged(kk)
      }
      afterPrescan() {
        this.items.refresh(), this.entityInfo.refresh(), this.api.rereadDirectory(), this.chunks.refresh(), this.live.refresh()
      }
      tickEnd() {
        if (this.ticks++, this.tickers.length > 0) {
          const kk = performance.now();
          this.round(this.tickers, Qw), (0, IQ.c)(performance.now() - kk)
        }
      }
      afterWalk(kk) {
        this.ackEventOverflow(), this.clientApi.flushOwed(), this.writeOwedHighlight(), this.writeOwedThirdPerson();
        const Rk = this.options.replayEntities;
        Rk && this.guard((() => {
          this.entityInfoWatch.want(wQ, Rk.wantsWatch), Rk.flush(this.entityInfoWatch.on)
        }));
        const jk = this.api.apiView,
          rk = Lk.s.frameMs(jk, 0);
        NQ.p.frame(rk, Lk.s.heading(jk, 0), Lk.s.pitch(jk, 0), NQ.k[kk]);
        const Yk = (0, IQ.k)(kk, rk);
        if (null !== Yk) {
          const kk = this.renderFrame;
          this.guard((() => {
            (0, CQ.b)().turnDamageIndicators(kk.cameraHeading), (0, CQ.b)().turnSoundCues(kk.cameraHeading)
          })), this.guard((() => {
            this.clientApi.slideRoute(Yk)
          })), this.round(this.renderers, (Rk => {
            Rk.onAfterRender(Yk, kk)
          }))
        }
        this.writeFreeCam();
        try {
          this.scriptedCamera.afterFrame(null !== Yk)
        } catch (wk) {
          this.lA(wk)
        }
        this.showZoom(), this.items.flush(this.lA), this.writePromptWatch(), this.writeCustomButtons();
        const Qk = this.ticks;
        this.ticks = 0, (0, IQ.g)(Qk, kk, Yk, this.lA)
      }
      entityRemoved(kk) {
        this.live.despawned(kk), this.entityInfo.removed(kk)
      }
      ackEventOverflow() {
        const kk = this.api.apiView,
          Rk = Lk.s.eventOverflowGen(kk, 0),
          jk = Rk - this.overflowGen >>> 0;
        if (0 === jk && !this.resyncOwed) return;
        this.overflowGen = Rk;
        const rk = Lk.s.eventOverflowMask(kk, 0),
          Yk = this.cmd;
        0 === rk || null === Yk || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, Lk.Ze)(Yk, 0, rk);
        const Qk = this.options.onEventOverflow;
        0 !== jk && Qk && this.guard((() => {
          Qk(rk, jk)
        }))
      }
      gameCall(kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck) {
        if (kk === Lk.qc.Director) try {
          return this.scriptedCamera.call(Rk, jk, rk, Yk, Qk, wk)
        } catch (yk) {
          return this.lA(yk), Lk.rb.None
        }
        if (!this.sessionLive || void 0 !== this.fault) return kk === Lk.qc.AltVeto ? Lk.i.Allow : 0;
        try {
          return this.callGames(kk, Rk, jk, rk, Yk, Qk, wk, Tk)
        } catch (yk) {
          throw (0, Gk.j)(yk) && (this.fault = yk), yk
        }
      }
      takeFault() {
        const kk = this.fault;
        return this.fault = void 0, kk
      }
      callGames(kk, Rk, jk, rk, Yk, Qk, wk, Tk) {
        this.api.rereadDirectory(), this.chunks.touch(), this.items.refresh(), this.live.refresh(), this.entityInfo.inCoreCall();
        const {
          tables: ck
        } = this.options, yk = String(this.boundId);
        switch (kk) {
          case Lk.qc.AltVeto:
          case Lk.qc.AltAction: {
            const Tk = 0 !== wk,
              [Uk, Ak, Ck] = Tk ? [Rk, jk, rk] : [void 0, void 0, void 0],
              Ek = Tk ? ck.nameOfId(Yk) : "Air",
              Gk = Yw(Qk);
            if (kk === Lk.qc.AltAction) return this.first((kk => {
              var Rk;
              return null === (Rk = kk.onPlayerAltAction) || void 0 === Rk ? void 0 : Rk.call(kk, yk, Uk, Ak, Ck, Ek, Gk)
            })), 0;
            const Dk = this.first((kk => {
              var Rk;
              return null === (Rk = kk.onPlayerAttemptAltAction) || void 0 === Rk ? void 0 : Rk.call(kk, yk, Uk, Ak, Ck, Ek, Gk)
            }));
            return "preventAction" === Dk ? Lk.i.Prevent : "preventPlacement" === Dk ? Lk.i.PreventPlacement : Lk.i.Allow
          }
          case Lk.qc.Click: {
            const kk = Tk,
              Uk = 0 !== (kk & Lk.W.Alt),
              Ak = 0 !== (kk & Lk.W.HasPos),
              Ck = Ak ? ck.nameOfId(Yk) : "Air",
              [Ek, Gk, Dk] = Ak ? [Rk, jk, rk] : [null, null, null],
              bk = Yw(Qk),
              Bk = 0 !== (kk & Lk.W.Up),
              Ik = Yw(wk);
            if (0 === (kk & Lk.W.AttackOnly) && this.first((kk => {
                var Rk, jk;
                return Bk ? null === (Rk = kk.onPlayerClickUp) || void 0 === Rk ? void 0 : Rk.call(kk, yk, Uk, Ek, Gk, Dk, Ck, bk) : null === (jk = kk.onPlayerClick) || void 0 === jk ? void 0 : jk.call(kk, yk, Uk, Ek, Gk, Dk, Ck, bk)
              })), !Bk && !Uk && null !== Ik) {
              const kk = this.clientApi.getPositionView(Ik),
                Rk = kk ? [kk[0], kk[1], kk[2]] : [0, 0, 0];
              this.first((kk => {
                var jk;
                return null === (jk = kk.onPlayerAttackEntity) || void 0 === jk ? void 0 : jk.call(kk, yk, Ik, Rk)
              }))
            }
            return 0
          }
          case Lk.qc.ChangeBlock: {
            const kk = ck.nameOfId(Yk),
              wk = ck.nameOfId(Qk);
            return this.first((Yk => {
              var Qk;
              return null === (Qk = Yk.onPlayerChangeBlock) || void 0 === Qk ? void 0 : Qk.call(Yk, yk, Rk, jk, rk, kk, wk)
            })), 0
          }
          case Lk.qc.DropItem: {
            const kk = ck.nameOfId(Rk);
            return this.first((Rk => {
              var Yk;
              return null === (Yk = Rk.onPlayerDropItem) || void 0 === Yk ? void 0 : Yk.call(Rk, yk, kk, jk, rk)
            })), 0
          }
          default:
            return this.onError(new Error(`Unknown game call kind ${kk}`)), 0
        }
      }
      changeBlockFail(kk, Rk, jk, rk, Yk, Qk, wk) {
        const Tk = Yk === Lk.fd ? null : OQ.decode(this.api.eventBytes(Qk, Math.min(Yk, wk)));
        this.failures.push({
          Hk: [kk, Rk, jk],
          Zk: rk,
          tk: Tk
        })
      }
      changeBlockFailEnd() {
        const kk = this.failures;
        this.failures = [], this.sessionLive && this.round(this.owners, (Rk => {
          var jk;
          null === (jk = Rk.onChangeBlockFail) || void 0 === jk || jk.call(Rk, kk)
        })), this.EA("blockChangeRefused", null), this.EA("EditBoard", {
          pos: null
        }), this.EA("EditCodeBlock", {
          pos: null,
          canChangePos: null
        })
      }
      inventoryEvent(kk, Rk, jk, rk, Yk, Qk) {
        kk === Lk.Gc.ChestOpened ? this.items.chestOpened(jk, rk, Yk) : kk !== Lk.Gc.Synced && kk !== Lk.Gc.ChestClosed && kk !== Lk.Gc.ChestRefreshed || this.items.touch(), this.guard((() => {
          ! function(kk, Rk, jk, rk) {
            switch (kk) {
              case Lk.Gc.Synced:
                Tk.l.EA("syncedInvenFromServer");
                break;
              case Lk.Gc.ChestOpened:
              case Lk.Gc.ChestClosed:
                Tk.l.EA("chestToggleFromServer", kk === Lk.Gc.ChestOpened, !0);
                break;
              case Lk.Gc.ChestRefreshed:
                Tk.l.EA("chestRefreshedFromServer");
                break;
              case Lk.Gc.EnchantingTable:
                Tk.l.EA("enchantingTable", {
                  wT: rk,
                  position: jk
                });
                break;
              case Lk.Gc.HotbarRequest:
                Tk.l.EA("setSelectedInventorySlotI", Rk, !0);
                break;
              case Lk.Gc.Scrolled:
                Tk.l.EA("ScrollInventorySlot", Rk);
                break;
              case Lk.Gc.NumberKey:
                Tk.l.EA("numkeyPressed", Rk + 1);
                break;
              case Lk.Gc.DropRequested:
                Tk.l.EA("DropInvenItem", 0 !== Rk);
                break;
              default:
                throw new Gk.e(`InventoryEvent of no kind: what ${kk}`)
            }
          }(kk, Rk, [jk, rk, Yk], Qk)
        }))
      }
      heldItemChanged() {
        this.items.touch()
      }
      shotDamage(kk, Rk, jk, rk) {
        this.EA("shotPlayer", {
          playerId: String(kk),
          damage: Rk,
          wasCrit: 0 !== rk,
          distance: jk
        })
      }
      localHurt(kk, Rk, jk) {
        if (0 === (jk & Ek.Hb.Watched)) this.EA("closeShopOnDamaged", null);
        else if (!(0, tk.i)()) return;
        this.guard((() => {
          Tk.l.EA("damagedByOtherPlayer", {
            Mk: null,
            direction: Number.isNaN(Rk) ? null : Rk,
            er: kk
          })
        }))
      }
      attackHit(kk, Rk, jk, rk, Yk) {
        this.guard((() => {
          Tk.l.EA("yourAttackHit", {
            YR: rk,
            screenPos: this.renderFrame.projectDirectionToScreenPos([kk, Rk, jk]),
            hitSelf: Yk
          })
        }))
      }
      physicsType(kk) {
        this.localPhysicsType = kk, this.EA("PlayerPhysicsTypeUpdate", kk)
      }
      vehicleEffect(kk, Rk, jk, rk, Yk) {
        this.guard((() => {
          kk === Ek.Cd.UPDATE ? (0, Xk.h)(Rk, {
            icon: jk,
            level: rk,
            displayName: null,
            durationMs: Yk
          }) : Zk.b.remove(Rk)
        }))
      }
      zoomChanged(kk) {
        this.zoom = kk, this.zoomUnshown = !0
      }
      zoomDisabled() {
        this.EA("showBottomMessage", {
          message: "Zoom is disabled",
          timeoutLength: 2e3,
          type: "Error"
        })
      }
      bhopDisabled() {
        this.EA("showBottomMessage", WQ)
      }
      showZoom() {
        const kk = this.scriptedCamera.holdsView();
        !this.zoomUnshown || kk && this.zoomHeld || (this.zoomUnshown = !1, this.EA("cameraZoomSet", this.zoom)), this.zoomHeld = kk
      }
      gunHit(kk) {
        this.guard((() => {
          const {
            Mk: Rk,
            kR: jk
          } = (0, xQ.d)(JQ.s, kk);
          Tk.l.EA("damagedByOtherPlayer", {
            Mk: Rk,
            direction: jk
          })
        }))
      }
      uiEvent(kk, Rk, jk, rk, Yk, Qk, wk, Tk) {
        this.guard((() => {
          EQ(kk, Rk, [jk, rk, Yk], Qk, this.items, this.options.tables, (() => OQ.decode(this.api.eventBytes(wk, Tk))))
        }))
      }
      writeAltVeto(kk) {
        const Rk = this.cmd;
        if (!Rk) return;
        let jk;
        try {
          jk = function(kk, Rk) {
            const jk = new Set;
            let rk = !1;
            for (const Yk of kk)
              if (Yk.onPlayerAttemptAltAction) {
                if (rk = !0, !Yk.altVetoBlocks) return {
                  mode: Lk.Ae.All,
                  roots: []
                };
                for (const kk of Yk.altVetoBlocks) jk.add(Rk.getMetaInfo(kk).rootId)
              } return rk ? jk.size > Lk.Vc ? {
              mode: Lk.Ae.All,
              roots: []
            } : {
              mode: Lk.Ae.Filter,
              roots: [...jk]
            } : {
              mode: Lk.Ae.Off,
              roots: []
            }
          }(kk, this.options.tables)
        } catch (Yk) {
          this.onError(Yk), jk = {
            mode: Lk.Ae.All,
            roots: []
          }
        }
        if (jk.mode === Lk.Ae.Off && !this.vetoSet) return;
        const rk = new Uint8Array(new Uint32Array(jk.roots).buffer);
        (0, Lk.cg)(Rk, 0, jk.mode, jk.roots.length, rk) ? this.vetoSet = jk.mode !== Lk.Ae.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
      }
      endGameGrants() {
        this.freeCam.clearGame(), this.writeFreeCam()
      }
      writeFreeCam() {
        this.stopped() || this.freeCam.write(this.cmd)
      }
      writeHooks(kk) {
        const Rk = this.cmd;
        if (!Rk) return;
        const jk = function(kk) {
          let Rk = 0;
          for (const jk of kk) jk.onPlayerAltAction && (Rk |= 1 << Lk.qc.AltAction), (jk.onPlayerClick || jk.onPlayerClickUp || jk.onPlayerAttackEntity) && (Rk |= 1 << Lk.qc.Click), jk.onPlayerChangeBlock && (Rk |= 1 << Lk.qc.ChangeBlock), jk.onPlayerDropItem && (Rk |= 1 << Lk.qc.DropItem);
          return Rk
        }(kk);
        (0 !== jk || this.hooksSet) && ((0, Lk.ig)(Rk, 0, jk) ? this.hooksSet = 0 !== jk : this.onError(new Error("SetHooks didn't fit the command ring")))
      }
      writeCustomButtons() {
        const kk = this.cmd;
        kk && !this.stopped() && this.customButtons.write(kk)
      }
      writePromptWatch() {
        const kk = this.cmd,
          Rk = this.promptWatch;
        Rk !== this.promptWatchSent && kk && !this.stopped() && (0, Lk.Eg)(kk, 0, jw[Rk]) && (this.promptWatchSent = Rk)
      }
      writePublicLobby(kk) {
        const Rk = this.cmd;
        Rk && kk !== this.writtenPublicLobby && ((0, Lk.ug)(Rk, 0, kk ? 1 : 0) ? this.writtenPublicLobby = kk : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
      }
      writeLocalDbId(kk) {
        const Rk = this.cmd;
        Rk && ((0, Lk.mg)(Rk, 0, null === kk ? 0 : 1, null === kk ? kw : MQ.encode(kk)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
      }
      first(kk) {
        const Rk = this.generation;
        for (const rk of this.owners) {
          if (Rk !== this.generation) break;
          try {
            const Rk = kk(rk);
            if (void 0 !== Rk) return Rk
          } catch (jk) {
            this.lA(jk)
          }
        }
      }
      EA(kk, Rk) {
        this.guard((() => {
          Tk.l.EA(kk, Rk)
        }))
      }
      dropGameCamera() {
        try {
          this.scriptedCamera.reset()
        } catch (kk) {
          this.lA(kk)
        }
      }
      restartGameCamera() {
        try {
          this.scriptedCamera.restart()
        } catch (kk) {
          this.lA(kk)
        }
      }
      endSession() {
        if (!this.sessionLive) return;
        this.sessionLive = !1, this.localPhysicsType = pk.p.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
        const kk = this.owners;
        let Rk;
        if (this.owners = this.tickers = this.renderers = this.receivers = [], this.generation++, !this.stopped()) try {
          this.writeAltVeto([]), this.writeHooks([]), this.writePublicLobby(!1), this.writeLocalDbId(null)
        } catch (rk) {
          Rk = rk
        }
        try {
          this.entityInfo.sessionEnded()
        } catch (rk) {
          Rk ??= rk
        }
        this.round(kk, ww, !0);
        try {
          this.particles.sessionEnded() || this.onError(new Error("ParticleStopAll didn't fit the command ring"))
        } catch (rk) {
          Rk ??= rk
        }
        try {
          this.clientApi.disposeGameOutput()
        } catch (rk) {
          Rk ??= rk
        }
        const jk = this.options.onSessionEnd;
        if (jk) try {
          jk()
        } catch (rk) {
          this.onError(rk)
        }
        void 0 !== Rk && this.lA(Rk)
      }
      round(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const rk = this.generation;
        for (const Qk of kk) {
          if (rk !== this.generation) break;
          try {
            Rk(Qk)
          } catch (Yk) {
            jk ? this.onError(Yk) : this.lA(Yk)
          }
        }
      }
      guard(kk) {
        try {
          kk()
        } catch (Rk) {
          this.lA(Rk)
        }
      }
    }

    function Yw(kk) {
      return kk === Lk.gd ? null : String(kk)
    }

    function Qw(kk) {
      kk.vA(Ek.vd)
    }

    function ww(kk) {
      var Rk;
      null === (Rk = kk.onClose) || void 0 === Rk || Rk.call(kk)
    }

    function Tw(kk, Rk) {
      kk.watch((() => {
        const jk = function(kk) {
          const Rk = [],
            jk = Math.min(dQ, kk.length);
          for (let Yk = 0; Yk < jk; Yk++) {
            var rk;
            const jk = null === (rk = kk.slot(Yk)) || void 0 === rk ? void 0 : rk.typeObj,
              Qk = jk ? (0, BQ.gunTypeOf)(jk.id) : void 0;
            void 0 !== Qk && Rk.push(Dr[Qk])
          }
          return Rk
        }(kk);
        jk.length > 0 && (Rk.preload(jk.flatMap((kk => fr(kk)))), Rk.preload(fr(br)))
      }))
    }
    const yw = "lavaEnter",
      Uw = "lavaExit",
      Aw = "lavaPop",
      Cw = [yw, Uw, Aw];
    const Ew = [...Cw, ...Hr];
    var Gw = jk(38724),
      Lw = jk(38692),
      Dw = jk(7872),
      bw = jk(13244),
      Bw = jk(38730);

    function Iw(kk) {
      const Rk = (0, Lw.countDecodesAs)(new Dw.Howl({
          src: [...(0, bw.u)(kk).src],
          pool: 15,
          preload: !1
        }), "sound"),
        jk = Rk.load.bind(Rk);
      return Rk.load = () => (Rk._preload = !0, (0, Bw.b)(kk), jk()), Rk
    }

    function dw(kk, Rk, jk) {
      const rk = kk.listener;
      if (rk.positionX) lw(rk.positionX, Rk, jk, 0), lw(rk.positionY, Rk, jk, 1), lw(rk.positionZ, Rk, jk, 2), lw(rk.forwardX, Rk, jk, 3), lw(rk.forwardY, Rk, jk, 4), lw(rk.forwardZ, Rk, jk, 5), lw(rk.upX, Rk, jk, 6), lw(rk.upY, Rk, jk, 7), lw(rk.upZ, Rk, jk, 8);
      else {
        let kk = !1;
        for (let rk = 0; rk < 9; rk++) kk ||= Rk[rk] !== jk[rk];
        kk && (rk.setPosition(Rk[0], Rk[1], Rk[2]), rk.setOrientation(Rk[3], Rk[4], Rk[5], Rk[6], Rk[7], Rk[8]), jk.set(Rk))
      }
    }

    function lw(kk, Rk, jk, rk) {
      Rk[rk] !== jk[rk] && (kk.value = Rk[rk], jk[rk] = Rk[rk])
    }
    class Sw {
      constructor() {
        this.pose = new Float64Array(9), this.written = new Float64Array(9).fill(Number.NaN), this.watchedCtx = void 0
      }
      apply(kk) {
        this.pose.set(kk);
        const Rk = Dw.Howler.ctx;
        return !!Rk && (Rk !== this.watchedCtx && (this.watchedCtx = Rk, this.written.fill(Number.NaN), Rk.addEventListener("statechange", (() => {
          "running" === Rk.state && dw(Rk, this.pose, this.written)
        }))), "running" === Rk.state && dw(Rk, kk, this.written), !0)
      }
      muffle(kk) {
        (0, Ar.k)(kk)
      }
      muffleSound(kk, Rk, jk) {
        (0, Ur.d)(kk, Rk, jk)
      }
    }
    var qw = jk(42088);
    class nw {
      constructor(kk) {
        this.screen = kk, this.hidesHud = !1
      }
      show(kk, Rk) {
        this.screen.setFade(kk.colour, kk.alpha), this.screen.setLetterbox(!0 === Rk.letterbox, kk.alpha < 1), this.setHudHidden(!0 === Rk.hideHud)
      }
      clear() {
        this.screen.clear(), this.setHudHidden(!1)
      }
      setHudHidden(kk) {
        this.hidesHud !== kk && (this.hidesHud = kk, Oj.c.set({
          isUiHiddenByCamera: kk
        }))
      }
    }
    let Kw = null,
      aw = null;

    function pw() {
      return null === Kw && (Kw = document.createElement("div"), Kw.className = "WasmCameraLayer", Kw.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;pointer-events:none", document.body.append(Kw)), Kw
    }

    function zw() {
      return aw ??= new nw(new qw.f(pw)), aw
    }

    function Fw() {
      var kk;
      null === (kk = aw) || void 0 === kk || kk.clear(), Hw(null)
    }

    function Hw(kk) {
      Oj.c.get("scriptedCameraFacing") !== kk && Oj.c.set({
        scriptedCameraFacing: kk
      })
    }
    var Zw = jk(9791),
      ow = jk(9713),
      tw = jk(43938),
      Xw = jk(44281),
      xw = jk(6308);
    const Jw = Object.entries(Lk.mc).reduce(((kk, Rk) => {
      let [jk, rk] = Rk;
      return kk[rk] = jk, kk
    }), []);

    function Nw(kk, Rk) {
      var jk;
      return 0 !== ((null !== (jk = kk.itemFlags[Rk]) && void 0 !== jk ? jk : 0) & Lk.Ic.Stackable)
    }
    const vw = /^(0|[1-9][0-9]*)$/,
      fw = {
        displayName: (kk, Rk) => (0, BQ.displayNameOf)(Rk),
        description: (kk, Rk) => (0, BQ.descriptionOf)(Rk),
        type: (kk, Rk) => (0, BQ.itemTypeOf)(Rk),
        clipSize: (kk, Rk) => (0, BQ.clipSizeOf)(Rk),
        armourReduction: (kk, Rk) => (0, BQ.armourReductionOf)(Rk),
        dashImpulse: (kk, Rk) => (0, BQ.dashImpulseOf)(Rk),
        scopeType: (kk, Rk) => (0, BQ.scopeTypeOf)(Rk),
        stackable: Nw,
        harvestType: (kk, Rk) => Jw[kk.blockHarvestTypes[Rk]],
        harvestLevel: (kk, Rk) => {
          const jk = kk.blockHarvestLevels[Rk];
          return jk === Lk.Oc ? void 0 : jk
        },
        harvests: (kk, Rk) => {
          var jk;
          const rk = null !== (jk = kk.itemHarvests[Rk]) && void 0 !== jk ? jk : 0;
          return 0 !== rk ? Jw[rk] : void 0 === (0, BQ.harvestsNullLevelOf)(Rk) ? void 0 : null
        },
        level: (kk, Rk) => {
          var jk, rk;
          const Yk = null !== (jk = kk.itemLevels[Rk]) && void 0 !== jk ? jk : Lk.Oc;
          return Yk !== Lk.Oc ? Yk : null !== (rk = (0, BQ.harvestsNullLevelOf)(Rk)) && void 0 !== rk ? rk : void 0
        }
      };

    function iw(kk, Rk, jk) {
      return sw(new Uint8Array(Math.floor(kk.length / Rk)), kk, Rk, jk)
    }

    function Vw(kk, Rk, jk) {
      return sw(new Uint16Array(Math.floor(kk.length / Rk)), kk, Rk, jk)
    }

    function sw(kk, Rk, jk, rk) {
      const Yk = new DataView(Rk.buffer, Rk.byteOffset, Rk.byteLength);
      for (let Qk = 0; Qk < kk.length; Qk++) kk[Qk] = rk(Yk, Qk * jk);
      return kk
    }
    class uw {
      constructor(kk, Rk) {
        this.options = Rk, this.metas = [], this.types = new Map, this.props = void 0, this.rootIdOf = kk => {
          const Rk = this.idOf(kk);
          if (void 0 === Rk) throw new Error(`No item is named ${kk}, an item's root`);
          return Rk
        };
        const jk = Rk => {
            const jk = Rk();
            return new Uint8Array(kk.memory().buffer, kk.scratch(), jk).slice()
          },
          rk = (new TextDecoder).decode(jk((() => kk.queries.itemNames()))).split("\n"),
          Yk = jk((() => kk.queries.blockProps())),
          Qk = jk((() => kk.queries.itemProps()));
        this.props = {
          blockFlags: iw(Yk, Lk.A.BYTES, Lk.A.flags),
          blockHarvestTypes: iw(Yk, Lk.A.BYTES, Lk.A.harvestType),
          blockHarvestLevels: iw(Yk, Lk.A.BYTES, Lk.A.harvestLevel),
          blockAttachedTops: Vw(Yk, Lk.A.BYTES, Lk.A.attachedTop),
          itemFlags: iw(Qk, Lk.Kc.BYTES, Lk.Kc.flags),
          itemHarvests: iw(Qk, Lk.Kc.BYTES, Lk.Kc.harvests),
          itemLevels: iw(Qk, Lk.Kc.BYTES, Lk.Kc.level)
        }, (0, xw.m)(Object.freeze(rk)), (0, Xw.f)()
      }
      idOf(kk) {
        if ("number" === typeof kk) return void 0 === (0, xw.f)(kk) ? void 0 : kk;
        const Rk = (0, xw.d)(kk);
        return void 0 === Rk && vw.test(kk) ? void 0 === (0, xw.f)(+kk) ? void 0 : +kk : Rk
      }
      getMetaInfo(kk) {
        if (!kk || kk === Zw.b) return Zw.d;
        const Rk = this.idOf(kk);
        if (void 0 === Rk) throw new Error(`Item ${kk} not found in registry`);
        return this.metaOf(Rk)
      }
      blockRootId(kk) {
        return 0 !== kk && void 0 !== (0, xw.f)(kk) ? this.metaOf(kk).rootId : kk
      }
      metaOf(kk) {
        return this.metas[kk] ??= (0, ow.h)((0, xw.f)(kk), kk, this.rootIdOf, (0, BQ.rootMetaDescOf)(kk))
      }
      getItemId(kk) {
        if (!kk || kk === Zw.b) return 0;
        const Rk = this.idOf(kk);
        if (void 0 === Rk) throw new Error(`Invalid block name. You sent ${kk}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
        return Rk
      }
      getItemName(kk) {
        if (!kk || kk === Zw.b) return Zw.b;
        const Rk = this.idOf(kk);
        if (void 0 === Rk) throw new Error(`Item ${kk} not found in registry`);
        return (0, xw.f)(Rk)
      }
      blockNameToBlockId(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (kk === Zw.b) return 0;
        let jk = this.idOf(kk);
        if (void 0 === jk || !this.isBlockId(jk)) {
          const Rk = kk.indexOf("|"),
            rk = Rk > 0 ? (0, xw.d)(kk.slice(0, Rk)) : void 0;
          jk = void 0 !== rk && this.isBlockId(rk) && (0, BQ.rootMetaDescOf)(rk) === kk ? rk : void 0
        }
        if (void 0 !== jk) return jk;
        if (!Rk) throw new Error(`Invalid block name. You sent ${kk}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
        return null
      }
      isBlockId(kk) {
        return kk > 0 && kk < this.props.blockFlags.length
      }
      nameOfId(kk) {
        return 0 !== kk && (0, xw.f)(kk) || Zw.b
      }
      itemType(kk) {
        const Rk = kk ? this.idOf(kk) : void 0;
        if (!Rk) return null;
        let jk = this.types.get(Rk);
        return void 0 === jk && (jk = Object.freeze({
          id: Rk,
          name: (0, xw.f)(Rk),
          meta: this.getMetaInfo(Rk),
          stackable: Nw(this.props, Rk),
          type: (0, BQ.itemTypeNameOf)(Rk),
          clipSize: (0, BQ.clipSizeOf)(Rk),
          scopeType: (0, BQ.scopeTypeOf)(Rk),
          showsAimingUi: (0, BQ.showsAimingUi)(Rk)
        }), this.types.set(Rk, jk)), jk
      }
      getItemStat(kk, Rk) {
        if (tw.b.has(Rk)) {
          const jk = "minChargeStateToUse" === Rk ? this.getMetaInfo(kk).rootName : this.getItemName(kk),
            rk = this.options.get((0, tw.c)(jk, Rk));
          if (null !== rk && void 0 !== rk) return rk
        }
        return this.defaultStat(kk, Rk, this.statOf(Rk))
      }
      getDisplayName(kk) {
        return this.getItemStat(kk, "displayName")
      }
      getDefaultItemStat(kk, Rk) {
        return this.defaultStat(kk, Rk, this.statOf(Rk))
      }
      statOf(kk) {
        const Rk = fw[kk];
        return void 0 === Rk && function(kk, Rk) {
          throw new Error(`ClientApi.${kk} is not available yet in the wasm client (${Rk})`)
        }(`getItemStat("${kk}")`, `a table of the stat: the wasm client answers ${Object.keys(fw).join(", ")}`), Rk
      }
      defaultStat(kk, Rk, jk) {
        const rk = this.idOf(kk),
          Yk = void 0 === rk ? void 0 : jk(this.props, rk);
        return null !== Yk && void 0 !== Yk || "displayName" !== Rk ? Yk : this.getItemName(kk)
      }
      getClientOption(kk) {
        return this.options.get(kk)
      }
      getGunStats(kk) {
        return this.getClientOption(`${kk}GunStats`)
      }
      watchClientOption(kk, Rk) {
        return this.options.subscribe(kk, Rk)
      }
      isSolidBlockId(kk) {
        var Rk;
        return 0 !== ((null !== (Rk = this.props.blockFlags[kk]) && void 0 !== Rk ? Rk : 0) & Lk.y.Solid)
      }
      isStackableId(kk) {
        return Nw(this.props, kk)
      }
      isFluidBlockId(kk) {
        var Rk;
        return 0 !== ((null !== (Rk = this.props.blockFlags[kk]) && void 0 !== Rk ? Rk : 0) & Lk.y.Fluid)
      }
      canPlaceOverBlockId(kk) {
        var Rk;
        return 0 !== ((null !== (Rk = this.props.blockFlags[kk]) && void 0 !== Rk ? Rk : 0) & Lk.y.PlaceOver)
      }
      attachedTopOf(kk) {
        var Rk;
        return null !== (Rk = this.props.blockAttachedTops[kk]) && void 0 !== Rk ? Rk : 0
      }
      isDroplessBlockId(kk) {
        return (0, BQ.dropsNothing)(kk)
      }
    }

    function Pw(kk, Rk) {
      const jk = new Map;
      return (rk, Yk) => {
        const Qk = Rk.idOf(rk),
          wk = void 0 === Qk ? null : (rk => {
            let Yk = jk.get(rk);
            if (void 0 === Yk) {
              const Qk = kk.queries.salvageRecipe(rk),
                wk = new DataView(kk.memory().buffer, kk.scratch(), Qk),
                Tk = [];
              for (let kk = 0; kk + Lk.oe.BYTES <= Qk; kk += Lk.oe.BYTES) Tk.push(Object.freeze({
                item: Rk.nameOfId(Lk.oe.item(wk, kk)),
                amt: Lk.oe.amount(wk, kk)
              }));
              Yk = 0 === Tk.length ? null : Object.freeze(Tk), jk.set(rk, Yk)
            }
            return Yk
          })(Qk);
        if (null === wk || void 0 === Yk) return wk;
        const Tk = Yk <= 0 ? 1 : Yk;
        return wk.map((kk => {
          let {
            item: Rk,
            amt: jk
          } = kk;
          return {
            item: Rk,
            amt: jk * Tk
          }
        }))
      }
    }
    var mw = jk(41668),
      hw = jk(1663),
      gw = jk(39074),
      ew = jk(39299),
      Ww = jk(12916),
      Ow = jk(42003),
      Mw = jk(1239),
      kT = jk(6037),
      RT = jk(42742),
      jT = jk(55194);
    const rT = -1,
      YT = new Uint8Array(0),
      QT = new TextEncoder;

    function wT(kk) {
      if (null === kk) return null;
      const Rk = QT.encode(kk);
      return Rk.byteLength < Ek.Fc ? Rk : Rk.subarray(0, Ek.Fc - 1)
    }
    class TT {
      constructor(kk) {
        this.deps = kk, this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = rT, this.keyframesSettled = !1, this.reloadFrom = rT
      }
      reloadKeyframes() {
        var kk, Rk;
        this.keyframesVersion = rT, this.reloadFrom = null !== (kk = null === (Rk = this.view()) || void 0 === Rk ? void 0 : Rk.version) && void 0 !== kk ? kk : rT
      }
      setPlayback(kk) {
        const Rk = 1 === this.deps.core.lRk(kk);
        return Rk && (this.lastView = null, this.lastKeyframes = [], this.keyframesVersion = rT, this.reloadFrom = rT), Rk
      }
      async open(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const rk = await this.deps.replay.open(kk, Rk, jk);
        return "opening" === rk && (this.reloadKeyframes(), this.deps.recorder.prefetch()), rk
      }
      play() {
        this.deps.replay.play()
      }
      pause() {
        this.deps.replay.pause()
      }
      seek(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.deps.replay.seek(Math.max(0, Math.floor(kk)), Rk)
      }
      setSpeed(kk) {
        this.deps.replay.setSpeed(kk)
      }
      setCameraMode(kk) {
        this.deps.replay.setCameraMode(jT.e.indexOf(kk))
      }
      view() {
        var kk;
        const Rk = Lk.s.replayViewPtr(this.deps.apiView(), 0);
        if (0 === Rk) return this.lastView = null, null;
        const jk = new DataView(this.deps.buffer(), Rk, Lk.ge.BYTES),
          rk = Lk.ge.version(jk, 0),
          Yk = this.lastView;
        if (null !== Yk && Yk.version === rk) return Yk;
        const Qk = Lk.ge.markIn(jk, 0),
          wk = {
            version: rk,
            state: Lk.ge.state(jk, 0),
            cameraMode: null !== (kk = jT.e[Lk.ge.cameraMode(jk, 0)]) && void 0 !== kk ? kk : "recording",
            vA: Lk.ge.vA(jk, 0),
            totalTicks: Lk.ge.totalTicks(jk, 0),
            speed: Lk.ge.speed(jk, 0),
            mark: Qk === Lk.ee ? null : {
              inTick: Qk,
              outTick: Lk.ge.markOut(jk, 0)
            },
            editVersion: Lk.ge.editVersion(jk, 0)
          };
        return this.lastView = wk, wk
      }
      keyframes() {
        const kk = this.view();
        if (null === kk) return [];
        kk.version !== this.reloadFrom && (this.reloadFrom = rT);
        const Rk = this.reloadFrom === rT && kk.state !== Ek.kd.Cropping && kk.state !== Ek.kd.None,
          jk = Rk ? kk.editVersion : kk.version;
        if (jk === this.keyframesVersion && Rk === this.keyframesSettled) return this.lastKeyframes;
        const {
          core: rk
        } = this.deps, Yk = rk.rRk(), Qk = rk.OC(), wk = [];
        if (0 !== Qk && Yk > 0) {
          const kk = new DataView(this.deps.buffer(), Qk, Yk * Ek.sc);
          for (let Rk = 0; Rk < Yk; Rk++) {
            const jk = Rk * Ek.sc,
              rk = Rk => kk.getFloat64(jk + Rk, !0);
            wk.push({
              vA: kk.getUint32(jk + Ek.Dc, !0),
              position: [rk(Ek.Ac), rk(Ek.Ac + 8), rk(Ek.Ac + 16)],
              direction: [rk(Ek.wc), rk(Ek.wc + 8), rk(Ek.wc + 16)],
              easing: [rk(Ek.xc), rk(Ek.xc + 8), rk(Ek.xc + 16), rk(Ek.xc + 24)]
            })
          }
        }
        return this.keyframesVersion = jk, this.keyframesSettled = Rk, this.lastKeyframes = wk, wk
      }
      addKeyframe() {
        const kk = this.deps.apiView(),
          Rk = [Lk.s.eye(kk, 0, 0), Lk.s.eye(kk, 0, 1), Lk.s.eye(kk, 0, 2)];
        return this.deps.replay.addKeyframe(Rk, function(kk, Rk) {
          const jk = Math.cos(Rk);
          return [jk * Math.sin(kk), -Math.sin(Rk), jk * Math.cos(kk)]
        }(Lk.s.heading(kk, 0), Lk.s.pitch(kk, 0)))
      }
      setKeyframe(kk) {
        return this.deps.replay.setKeyframe(kk.vA, Float64Array.from([...kk.position, ...kk.direction, ...kk.easing]))
      }
      moveKeyframe(kk, Rk) {
        return this.deps.replay.moveKeyframe(kk, Rk)
      }
      deleteKeyframes(kk, Rk) {
        return this.deps.replay.deleteKeyframes(kk, Rk)
      }
      setMark(kk) {
        var Rk, jk;
        return this.deps.replay.setMark(null !== (Rk = null === kk || void 0 === kk ? void 0 : kk.inTick) && void 0 !== Rk ? Rk : -1, null !== (jk = null === kk || void 0 === kk ? void 0 : kk.outTick) && void 0 !== jk ? jk : -1)
      }
      crop(kk, Rk) {
        const jk = this.deps.replay.crop(kk, Rk);
        return jk && this.reloadKeyframes(), jk
      }
      save(kk) {
        return this.deps.replay.askSave(), this.deps.recorder.saveEdited(kk)
      }
      recorderControl(kk) {
        this.deps.recorder.control(kk)
      }
      recorderPrefs(kk, Rk) {
        this.deps.recorder.prefs(kk, Rk)
      }
      recorderOption(kk, Rk) {
        const jk = this.deps.cmd();
        return null !== jk && (0, Lk.Pf)(jk, 0, kk, null === Rk ? YT : QT.encode(Rk))
      }
      recordFlyingText(kk, Rk, jk, rk) {
        const Yk = this.deps.cmd(),
          Qk = Math.max(0, Math.min(4294967295, Math.round(rk)));
        return null !== Yk && (0, Lk.Mf)(Yk, 0, Rk, jk, Qk, QT.encode(kk))
      }
      recordPlayerKilled(kk, Rk, jk, rk) {
        const Yk = this.deps.cmd();
        return null !== Yk && (0, Lk.Tf)(Yk, 0, kk, Rk, Math.max(0, jk), QT.encode(rk))
      }
      recordKillfeed(kk, Rk, jk) {
        var rk, Yk;
        const Qk = this.deps.cmd(),
          wk = function(kk) {
            const Rk = kk.reduce(((kk, Rk) => {
                var jk;
                return kk + yQ.Gb + (null !== (jk = null === Rk || void 0 === Rk ? void 0 : Rk.byteLength) && void 0 !== jk ? jk : 0)
              }), 0),
              jk = new Uint8Array(Rk),
              rk = new DataView(jk.buffer);
            let Yk = 0;
            for (const wk of kk) {
              var Qk;
              rk.setUint16(Yk, null !== (Qk = null === wk || void 0 === wk ? void 0 : wk.byteLength) && void 0 !== Qk ? Qk : Ek.Fc, !0), Yk += yQ.Gb, null !== wk && (jk.set(wk, Yk), Yk += wk.byteLength)
            }
            return jk
          }([wT(kk.name), wT(kk.colour), wT(Rk.name), wT(Rk.colour), wT(jk)]);
        return null !== Qk && (0, Lk.Nf)(Qk, 0, null !== (rk = kk.id) && void 0 !== rk ? rk : Lk.kd, null !== (Yk = Rk.id) && void 0 !== Yk ? Yk : Lk.kd, wk)
      }
      recorderSession(kk, Rk) {
        this.deps.recorder.session({
          session: Rk,
          lobbyType: kk.lobbyType,
          game: kk.gameNameWithVariation,
          lobby: kk.lobbyName
        })
      }
      recorderClose() {
        this.deps.core.Mkk()
      }
      filePartDone(kk, Rk) {
        this.deps.recorder.filePartDone(kk, Rk)
      }
      fileDone(kk) {
        this.deps.recorder.fileDone(kk)
      }
    }
    const cT = -2147483648;
    class yT {
      constructor(kk) {
        var Rk;
        this.deps = kk, this.state = bQ.c, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (Rk = kk.now) && void 0 !== Rk ? Rk : () => performance.now()
      }
      get current() {
        return this.state
      }
      get live() {
        var kk, Rk, jk;
        return null === (kk = null === (Rk = (jk = this.deps).live) || void 0 === Rk ? void 0 : Rk.call(jk)) || void 0 === kk || kk
      }
      activated(kk) {
        var Rk, jk;
        this.live && (this.viewerShown(!0 === (null === (Rk = (jk = this.deps).viewerOpen) || void 0 === Rk ? void 0 : Rk.call(jk))), this.deps.client.recorderSession(kk, (0, jT.g)()))
      }
      closed() {
        this.deps.client.recorderClose()
      }
      toggleRecording() {
        var kk, Rk;
        this.live && (this.state.recording || !0 !== (null === (kk = (Rk = this.deps).viewerOpen) || void 0 === kk ? void 0 : kk.call(Rk))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(Ek.Wc.ToggleRecording)) : this.deps.notify(Ww.b.appCantSave) : this.deps.notify(Ww.b.closeViewerFirst)
      }
      saveClip() {
        this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(Ek.Wc.SaveClip) : this.deps.notify(Ww.b.appCantSave) : this.deps.notify(Ww.b.clippingNotOn)
      }
      viewerShown(kk) {
        this.live && this.deps.client.recorderControl(kk ? Ek.Wc.ViewerOpened : Ek.Wc.ViewerClosed)
      }
      setPrefs(kk, Rk) {
        if (this.live) {
          const jk = kk && this.deps.canDownload();
          jk && this.releaseOptions(), this.deps.client.recorderPrefs(jk, Rk)
        }
      }
      setAllOptions(kk) {
        var Rk;
        this.live && (null === (Rk = this.heldOptions) || void 0 === Rk || Rk.clear(), kk.forEach(((kk, Rk) => {
          this.sendOption(Rk, kk)
        })))
      }
      setOption(kk, Rk) {
        this.live && (this.heldOptions ? this.heldOptions.set(kk, Rk) : this.sendOption(kk, Rk))
      }
      releaseOptions() {
        const kk = this.heldOptions;
        if (kk) {
          this.heldOptions = null;
          for (const [Rk, jk] of kk) this.sendOption(Rk, jk)
        }
      }
      sendOption(kk, Rk) {
        var jk;
        this.deps.client.recorderOption(kk, void 0 === Rk || null === Rk ? null : null !== (jk = JSON.stringify(Rk)) && void 0 !== jk ? jk : null)
      }
      recordFlyingText(kk, Rk, jk, rk) {
        this.live && this.deps.client.recordFlyingText(kk, Rk, jk, rk)
      }
      recordPlayerKilled(kk, Rk, jk, rk) {
        this.live && this.deps.client.recordPlayerKilled(kk, Rk, jk, rk)
      }
      recordKillfeed(kk, Rk, jk) {
        this.live && this.deps.client.recordKillfeed(kk, Rk, jk)
      }
      vA() {
        let kk = this.state;
        if (this.clipTickPending && (this.clipTickPending = !1, kk = {
            ...kk,
            hasClipBuffer: !0
          }), null !== this.recordingSince) {
          const Rk = Math.floor((this.now() - this.recordingSince) / 1e3);
          Rk !== kk.seconds && (kk = {
            ...kk,
            seconds: Rk
          })
        }
        this.set(kk)
      }
      onEvent(kk) {
        var Rk, jk;
        const {
          notify: rk
        } = this.deps, Yk = Ww.b;
        switch (kk.what) {
          case Ek.Tc.RecordingStarted:
            this.recordingSince = this.now(), this.set({
              ...this.state,
              recording: !0,
              seconds: 0
            }), rk(Yk.recordingStarted);
            break;
          case Ek.Tc.RecordingStopped:
            this.stopRecording(), this.deps.canDownload() && rk(Yk.recordingStopped), this.saveState(Ek.dd.Recording, "saving");
            break;
          case Ek.Tc.RecordingDiscarded:
            this.stopRecording(), rk(Yk.recordingDiscarded);
            break;
          case Ek.Tc.RecordingTurnedOff:
            this.stopRecording(), rk(Yk.recordingTurnedOff);
            break;
          case Ek.Tc.LimitReached:
            this.deps.canDownload() && rk(Yk.limitReached);
            break;
          case Ek.Tc.ClipSaved:
            this.saveState(Ek.dd.Clip, "saving");
            break;
          case Ek.Tc.ClipEmpty:
            rk(Yk.clipEmpty);
            break;
          case Ek.Tc.ClippingNotOn:
            rk(Yk.clippingNotOn);
            break;
          case Ek.Tc.Disallowed:
            rk(Yk.disallowed);
            break;
          case Ek.Tc.ClippingOn:
            this.clipTickPending = !0, this.set({
              ...this.state,
              clipping: !0,
              hasClipBuffer: !1
            });
            break;
          case Ek.Tc.ClippingOff:
            this.clipTickPending = !1, this.set({
              ...this.state,
              clipping: !1,
              hasClipBuffer: !1
            });
            break;
          case Ek.Tc.ClipSettingsChanged:
            this.clipTickPending = this.state.clipping, this.set({
              ...this.state,
              hasClipBuffer: !1
            });
            break;
          case Ek.Tc.SaveBusy:
            null === (Rk = (jk = this.deps).onSaveState) || void 0 === Rk || Rk.call(jk, kk.kind, "busy"), rk(Yk.saveBusy);
            break;
          case Ek.Tc.CloseViewerFirst:
            rk(Yk.closeViewerFirst)
        }
      }
      fileReady(kk, Rk) {
        if (!this.deps.canDownload()) return this.saveState(kk, "failed"), void this.deps.notify(Ww.b.appCantSave);
        this.deps.download(Rk), this.saveState(kk, "done"), this.deps.notify(kk === Ek.dd.Clip ? Ww.b.clipSaved : Ww.b.recordingSaved)
      }
      failed(kk) {
        this.saveState(kk, "failed"), this.deps.notify(kk === Ek.dd.Clip ? Ww.b.clipFailed : Ww.b.recordingFailed)
      }
      stopped() {
        this.recordingSince = null, this.clipTickPending = !1, this.set(bQ.c)
      }
      stopRecording() {
        this.recordingSince = null, this.set({
          ...this.state,
          recording: !1,
          seconds: 0
        })
      }
      saveState(kk, Rk) {
        var jk, rk;
        null === (jk = (rk = this.deps).onSaveState) || void 0 === jk || jk.call(rk, kk, Rk)
      }
      set(kk) {
        kk !== this.state && (this.state = kk, this.deps.onState(kk))
      }
    }
    const UT = new TextDecoder;

    function AT(kk, Rk, jk, rk) {
      const Yk = [];
      for (let Qk = 0; Qk < rk; Qk++) {
        if (Rk + yQ.Gb > jk) return null;
        const rk = kk.getUint16(Rk, !0);
        if (Rk += yQ.Gb, rk !== Ek.Fc) {
          if (Rk + rk > jk) return null;
          Yk.push(UT.decode(new Uint8Array(kk.buffer, kk.byteOffset + Rk, rk))), Rk += rk
        } else Yk.push(null)
      }
      return Rk === jk ? Yk : null
    }

    function CT(kk, Rk) {
      let jk = new DataView(new ArrayBuffer(0)),
        rk = !0;
      const Yk = {
        replayFailed: (Rk, jk, rk) => {
          kk.replayFailed({
            reason: Rk,
            code: jk,
            version: rk
          })
        },
        replayOption: (Rk, Yk, Qk, wk) => {
          const Tk = function(kk, Rk, jk, rk) {
            switch (Rk) {
              case Ek.hd.Cleared:
                return 0 === rk ? null : void 0;
              case Ek.hd.Text:
                return UT.decode(new Uint8Array(kk.buffer, kk.byteOffset + jk, rk));
              case Ek.hd.Int:
                return rk === Int32Array.BYTES_PER_ELEMENT ? kk.getInt32(jk, !0) : void 0;
              case Ek.hd.Double:
                return rk === Float64Array.BYTES_PER_ELEMENT ? kk.getFloat64(jk, !0) : void 0;
              default:
                return
            }
          }(jk, Yk, Qk, wk);
          void 0 !== Tk ? kk.replayOption({
            key: Rk,
            value: Tk
          }) : rk = !1
        },
        replayUiEvent: (Rk, Yk, Qk, wk, Tk, ck) => {
          const yk = function(kk, Rk, jk, rk, Yk, Qk, wk) {
            const Tk = Qk + wk;
            switch (Rk) {
              case Ek.jd.FlyingText: {
                const wk = AT(kk, Qk, Tk, 1);
                return null !== wk && null !== wk[0] ? {
                  what: Rk,
                  AR: jk,
                  UR: rk,
                  angle: Yk,
                  contentJson: wk[0]
                } : null
              }
              case Ek.jd.PlayerKilled: {
                const rk = AT(kk, Qk, Tk, 3);
                return rk ? {
                  what: Rk,
                  killstreak: jk,
                  dead: rk[0],
                  killer: rk[1],
                  withItem: rk[2]
                } : null
              }
              case Ek.jd.Killfeed: {
                const jk = AT(kk, Qk, Tk, 7);
                return jk ? {
                  what: Rk,
                  killerId: jk[0],
                  killerName: jk[1],
                  killerColour: jk[2],
                  victimId: jk[3],
                  victimName: jk[4],
                  victimColour: jk[5],
                  withItem: jk[6]
                } : null
              }
              default:
                return null
            }
          }(jk, Rk, Yk, Qk, wk, Tk, ck);
          null !== yk ? kk.replayUiEvent(yk) : rk = !1
        },
        replayFilePart: (jk, Yk, Qk, wk) => {
          const Tk = Rk();
          Qk + wk > Tk.byteLength ? rk = !1 : kk.filePart(jk, Yk, new Uint8Array(Tk, Qk, wk).slice())
        },
        replayFileReady: (Rk, jk, rk, Yk) => {
          kk.fileReady({
            save: Rk,
            kind: jk,
            parts: rk,
            bytes: Yk
          })
        },
        recorderEvent: (Rk, jk, rk) => {
          kk.recorderEvent({
            what: Rk,
            kind: jk,
            save: rk
          })
        },
        replayOpened: (Rk, rk, Yk) => {
          kk.replayOpened(UT.decode(new Uint8Array(jk.buffer, jk.byteOffset + rk, Yk)))
        }
      };
      return (kk, Rk, Qk, wk) => !(kk < Ek.R.ReplayFailed || kk > Ek.R.RecorderEvent) && (jk = Rk, rk = !0, (0, Lk.Ge)(kk, Rk, Qk, wk, Yk) && rk)
    }

    function ET(kk) {
      let Rk = null;
      const jk = CT(kk, (() => {
        if (null === Rk) throw new Error("a recorder event read outside recorderEventReader's call");
        return Rk.buffer
      }));
      return (kk, rk) => {
        Rk = rk;
        try {
          ! function(kk, Rk) {
            const jk = kk.slice(),
              rk = new DataView(jk.buffer);
            for (let Yk = 0; Yk < jk.byteLength;) {
              if (Yk + Ek.Q > jk.byteLength) throw new Error(`the recorder module's events end mid-head at ${Yk}`);
              const kk = rk.getUint32(Yk, !0),
                Qk = 65535 & kk,
                wk = kk >>> 16,
                Tk = Yk + Ek.Q;
              if (Tk + wk > jk.byteLength || !Rk(Qk, rk, Tk, wk)) throw new Error(`the recorder module wrote a malformed event ${Qk} (${wk} bytes) at ${Yk}`);
              Yk = Tk + (0, Ek.te)(wk)
            }
          }(kk, jk)
        } finally {
          Rk = null
        }
      }
    }
    class GT {
      constructor(kk, Rk) {
        this.acks = kk, this.handlers = Rk, this.parts = new Map
      }
      onPart(kk, Rk, jk) {
        let rk = this.parts.get(kk);
        rk || (rk = [], this.parts.set(kk, rk)), rk[Rk] = jk, this.acks.filePartDone(kk, Rk)
      }
      onReady(kk) {
        var Rk;
        const jk = null !== (Rk = this.parts.get(kk.save)) && void 0 !== Rk ? Rk : [];
        this.parts.delete(kk.save);
        const rk = function(kk, Rk, jk) {
          if (kk.length !== Rk) return null;
          let rk = 0;
          for (let wk = 0; wk < Rk; wk++) {
            if (void 0 === kk[wk]) return null;
            rk += kk[wk].byteLength
          }
          if (rk !== jk) return null;
          if (1 === Rk) return kk[0];
          const Yk = new Uint8Array(jk);
          let Qk = 0;
          for (const wk of kk) Yk.set(wk, Qk), Qk += wk.byteLength;
          return Yk
        }(jk, kk.parts, kk.bytes);
        this.acks.fileDone(kk.save), null === rk ? this.handlers.fileIncomplete(kk.save, kk.kind) : this.handlers.fileReady(kk.save, kk.kind, rk)
      }
      onDiscarded(kk) {
        this.parts.delete(kk)
      }
    }

    function LT() {
      return jk.e(88).then((() => jk(66011)))
    }
    class DT {
      constructor(kk) {
        var Rk;
        this.deps = kk, this.sink = void 0, this.recorder = void 0, this.recorderEvents = void 0, this.parts = void 0, this.viewerChunk = null, this.viewer = null;
        const {
          client: jk
        } = kk;
        this.recorder = new yT({
          client: jk,
          live: () => {
            var kk;
            return !0 !== (null === (kk = this.viewer) || void 0 === kk ? void 0 : kk.inPlayback)
          },
          viewerOpen: kk.viewerOpen,
          notify: kk.notify,
          download: Rk => {
            var jk;
            null === (jk = kk.download) || void 0 === jk || jk.call(kk, Rk)
          },
          canDownload: null !== (Rk = kk.canDownload) && void 0 !== Rk ? Rk : () => !0,
          onState: kk.onRecorderState,
          onSaveState: kk.onSaveState
        }), this.parts = new GT(jk, {
          fileReady: (kk, Rk, jk) => {
            var rk;
            Rk === Ek.dd.Edited ? null === (rk = this.viewer) || void 0 === rk || rk.saveDone(jk) : this.recorder.fileReady(Rk, jk)
          },
          fileIncomplete: (kk, Rk) => {
            this.saveFailed(Rk)
          }
        });
        const rk = {
          replayFailed: kk => {
            var Rk;
            null === (Rk = this.viewer) || void 0 === Rk || Rk.onFailed(kk)
          },
          replayOption: Rk => {
            var jk;
            null === (jk = kk.onReplayOption) || void 0 === jk || jk.call(kk, Rk)
          },
          replayUiEvent: Rk => {
            var jk;
            null === (jk = kk.onReplayUiEvent) || void 0 === jk || jk.call(kk, Rk)
          },
          filePart: (kk, Rk, jk) => {
            this.parts.onPart(kk, Rk, jk)
          },
          fileReady: kk => {
            this.parts.onReady(kk)
          },
          replayOpened: Rk => {
            var jk;
            null === (jk = kk.onReplayOpened) || void 0 === jk || jk.call(kk, Rk)
          },
          recorderEvent: kk => {
            var Rk;
            switch (kk.what) {
              case Ek.Tc.FileDiscarded:
                this.parts.onDiscarded(kk.save);
                break;
              case Ek.Tc.SaveFailed:
                this.saveFailed(kk.kind);
                break;
              case Ek.Tc.SaveBusy:
                if (null !== (Rk = this.viewer) && void 0 !== Rk && Rk.savePending) {
                  this.viewer.saveFailed(!0);
                  break
                }
                this.recorder.onEvent(kk);
                break;
              default:
                this.recorder.onEvent(kk)
            }
          }
        };
        this.sink = function(kk, Rk) {
          return {
            onReplayEvent: CT(kk, Rk)
          }
        }(rk, kk.buffer), this.recorderEvents = ET(rk)
      }
      get currentViewer() {
        return this.viewer
      }
      loadViewer() {
        var kk;
        return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (kk = this.deps.loadViewer) && void 0 !== kk ? kk : LT)().catch((kk => {
          throw this.viewerChunk = null, kk
        })), this.viewerChunk.then((kk => (this.viewer ??= new kk.ReplayViewer({
          client: this.deps.client,
          setHoldDraws: this.deps.setHoldDraws,
          meshPending: this.deps.meshPending,
          notify: this.deps.notify,
          onChange: () => {
            var kk, Rk;
            null === (kk = (Rk = this.deps).onViewerChange) || void 0 === kk || kk.call(Rk)
          }
        }), this.viewer))))
      }
      activated(kk) {
        this.recorder.activated(kk)
      }
      afterFrame(kk) {
        try {
          kk > 0 && this.recorder.vA()
        } finally {
          var Rk;
          null === (Rk = this.viewer) || void 0 === Rk || Rk.afterFrame()
        }
      }
      end() {
        var kk;
        null === (kk = this.viewer) || void 0 === kk || kk.end()
      }
      saveFailed(kk) {
        var Rk;
        kk === Ek.dd.Edited ? null === (Rk = this.viewer) || void 0 === Rk || Rk.saveFailed(!1) : this.recorder.failed(kk)
      }
    }
    var bT = jk(43894),
      BT = jk(43912),
      IT = jk(7809),
      dT = jk(44097);
    class lT {
      constructor(kk) {
        this.deps = kk, this.analogue = [0, 0], this.keys = 0, this.unsent = !1
      }
      drag(kk, Rk) {
        if (!this.deps.live() || 0 === kk && 0 === Rk) return;
        const jk = (0, qj.n)(0, performance.now()),
          rk = this.deps.dragScale();
        (0, dT.i)((() => {
          (0, qj.t)(Ek.sb.MouseDown, 0, 0, 0, jk), (0, qj.t)(Ek.sb.MouseMove, 0, kk * rk, Rk * rk, 0), (0, qj.t)(Ek.sb.MouseUp, 0, 0, 0, jk)
        }))
      }
      move(kk) {
        var Rk, jk;
        this.analogue[0] = null !== (Rk = null === kk || void 0 === kk ? void 0 : kk.x) && void 0 !== Rk ? Rk : 0, this.analogue[1] = null !== (jk = null === kk || void 0 === kk ? void 0 : kk.y) && void 0 !== jk ? jk : 0, this.send()
      }
      holdVertical(kk, Rk) {
        const jk = "freeCamUp" === kk ? Lk.ac.Up : Lk.ac.Down;
        this.keys = Rk ? this.keys | jk : this.keys & ~jk, this.send()
      }
      flush() {
        this.unsent && this.send()
      }
      send() {
        const kk = this.deps.live() ? this.deps.cmd() : null;
        this.unsent = null !== kk && !(0, Lk.$e)(kk, 0, this.analogue, this.keys)
      }
    }
    var ST = jk(6580),
      qT = jk(1175),
      nT = jk(117),
      KT = jk(12951),
      aT = jk(39019),
      pT = jk(12784),
      zT = jk(5832);

    function FT() {
      const kk = Oj.c.get("clientEscMenuOptions"),
        Rk = (0, qT.t)(kk);
      return {
        mouse: (0, nT.isMobile)() ? Rk : kk.mouseSensitivity,
        touch: Rk,
        fovPercent: (0, qT.j)(kk)
      }
    }

    function HT() {
      const kk = (0, KT.b)(),
        Rk = FT().mouse;
      return Rk > 0 ? kk / Rk : 1
    }

    function ZT(kk) {
      const Rk = () => {
        kk.setSoundPrefs(Oj.c.get("soundVolume"), Oj.c.get("soundOnFromAd"))
      };
      let jk = null;
      const rk = () => {
        const {
          showFog: Rk,
          enableLighting: rk,
          fogChunkDistance: Yk,
          chunkFadeIn: Qk
        } = Oj.c.get("clientEscMenuOptions"), wk = {
          showFog: Rk,
          lighting: rk,
          fogChunks: Yk,
          chunkFade: Qk,
          cellLight: (0, ST.l)("cellLight") ? (0, ST.l)("cellLightUnlit") ? "all" : "lit" : "off"
        };
        jk && (0, Ek.ce)(jk) === (0, Ek.ce)(wk) && jk.fogChunks === Yk || (jk = wk, kk.setEnvPrefs(jk))
      };
      let Yk = null;
      const wk = () => {
        const Rk = function() {
          const kk = Oj.c.get("clientEscMenuOptions");
          return {
            nametagsHidden: Oj.c.get("areNametagsHidden"),
            crouchToggle: kk.crouchIsToggle,
            bhopDisabled: kk.disableBunnyHopping,
            disableBobbing: kk.disableBobbing,
            ezTowering: kk.ezTowering,
            ezBridging: kk.ezBridging,
            showChunkBorders: kk.showChunkBorders,
            touchWalk: !(0, pT.e)(),
            edgeGuard: kk.touchEdgeGuard,
            nametagCutDistance: (0, aT.g)(),
            plainOthers: (0, zT.n)()
          }
        }();
        (0, Qk.Dd)(Yk, Rk) || (Yk = Rk, kk.setUiPrefs(Rk))
      };
      let ck = null;
      const yk = () => {
        const Rk = FT();
        (0, Qk.Dd)(ck, Rk) || (ck = Rk, kk.setLookPrefs(Rk))
      };
      Rk(), rk(), wk(), yk();
      const Uk = [(0, Tk.p)("appManagerUpdated|soundVolume", Rk), (0, Tk.p)("appManagerUpdated|soundOnFromAd", Rk), (0, Tk.p)("appManagerUpdated|clientEscMenuOptions", (() => {
        rk(), wk(), yk()
      })), (0, Tk.p)(pT.d, wk), (0, Tk.p)("appManagerUpdated|enabledDebugFeatures", rk), (0, Tk.p)("appManagerUpdated|areNametagsHidden", wk), (0, Tk.p)("appManagerUpdated|showDistantNametags", wk), (0, qT.w)(yk)];
      return () => {
        for (const kk of Uk) kk()
      }
    }
    var oT = jk(44077),
      tT = jk(44081);
    var XT = (0, tT.e)("lend"),
      xT = (0, tT.e)("starting"),
      JT = (0, tT.e)("generation"),
      NT = (0, tT.e)("end");
    class vT {
      constructor(kk) {
        this.deps = kk, Object.defineProperty(this, NT, {
          value: fT
        }), Object.defineProperty(this, XT, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, xT, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, JT, {
          writable: !0,
          value: 0
        })
      }
      get active() {
        return null !== (0, oT.c)(this, XT)[XT] || (0, oT.c)(this, xT)[xT]
      }
      async start(kk) {
        if (this.active) return "busy";
        const Rk = (0, oT.c)(this, JT)[JT];
        (0, oT.c)(this, xT)[xT] = !0;
        try {
          if (!await this.deps.ensureLoaded()) return "refused"
        } finally {
          (0, oT.c)(this, xT)[xT] = !1
        }
        if (Rk !== (0, oT.c)(this, JT)[JT]) return "refused";
        const jk = this.deps.beginSave();
        if (!jk) return "refused";
        const rk = Number(BigInt.asUintN(32, kk)),
          Yk = Number(BigInt.asUintN(32, kk >> 32n));
        let Qk = "refused";
        return this.deps.recorderCall(((kk, Rk) => {
          const wk = jk.editState,
            Tk = kk.stage(wk.length);
          0 !== Tk ? (new Uint8Array(Rk.buffer, Tk, wk.length).set(wk), kk.djk(jk.headLen, rk, Yk) && (Qk = "sealing")) : Qk = "tooLarge"
        }), !0), "sealing" !== Qk ? (jk.end(), Qk) : ((0, oT.c)(this, XT)[XT] = jk, "sealing")
      }
      beforeRecorderStep() {
        const kk = (0, oT.c)(this, XT)[XT];
        if (!kk) return null;
        let Rk = -1,
          jk = 0;
        if (!this.deps.recorderCall((kk => {
            Rk = kk.ljk(), Rk > 0 && (jk = kk.Sjk())
          }))) return (0, oT.c)(this, NT)[NT](kk, "stopped");
        if (Rk < 0) return (0, oT.c)(this, NT)[NT](kk, "read");
        if (0 === Rk) return null;
        const rk = kk.head(jk, Rk);
        let Yk = !1;
        if (rk && this.deps.recorderCall(((kk, jk) => {
            const Qk = kk.stage(Rk);
            0 !== Qk && (new Uint8Array(jk.buffer, Qk, Rk).set(rk), Yk = !0)
          }), !0), Yk) return null;
        const Qk = kk.givenUp();
        this.deps.recorderCall((kk => {
          kk.qjk()
        }));
        const wk = (0, oT.c)(this, NT)[NT](kk, Qk ? "givenUp" : "stopped");
        return Qk && this.deps.givenUp("Reopen the replay you were editing to make your edits again, as they weren't saved when another replay opened."), wk
      }
      stop() {
        (0, oT.c)(this, JT)[JT]++;
        const kk = (0, oT.c)(this, XT)[XT];
        kk && (this.deps.recorderCall((kk => {
          kk.qjk()
        })), (0, oT.c)(this, NT)[NT](kk, "stopped"))
      }
    }

    function fT(kk, Rk) {
      return (0, oT.c)(this, XT)[XT] = null, kk.end(), Rk
    }

    function iT(kk, Rk) {
      const jk = new Uint8Array(4),
        rk = new DataView(jk.buffer);
      return rk.setUint8(0, kk ? 1 : 0), rk.setUint16(2, Math.max(0, Math.min(65535, Math.round(Rk))), !0), jk
    }

    function VT(kk, Rk) {
      return kk > function(kk) {
        return 16777216 + 314572.8 * Math.max(0, kk)
      }(Rk) + 33554432
    }
    let sT = null;

    function uT(kk) {
      return sT ??= async function(kk) {
        const Rk = kk.loadInFlight();
        Rk && await Rk.catch((() => {}));
        if (kk.trapped()) return "trapped";
        if (kk.busy() || !VT(kk.memoryBytes(), kk.clipSeconds())) return "DA";
        kk.unload();
        let jk = !1;
        try {
          jk = await kk.load()
        } catch {
          jk = !1
        }
        if (!jk) return kk.trapped() ? "trapped" : kk.dE() ? "dE" : "failed";
        return "recycled"
      }(kk).finally((() => {
        sT = null
      })), sT
    }
    const PT = "Replay recording couldn't load, so try again.",
      mT = "Replay recording stopped working, so reload the page to record replays again.",
      hT = new Set([Ek.Wc.ToggleRecording, Ek.Wc.SaveClip]);
    let gT = 0;
    const eT = new WeakSet;
    var WT = (0, tT.e)("bindings"),
      OT = (0, tT.e)("module"),
      MT = (0, tT.e)("memory"),
      kc = (0, tT.e)("trapped"),
      Rc = (0, tT.e)("busyAtStep"),
      jc = (0, tT.e)("dE"),
      rc = (0, tT.e)("recycleDue"),
      Yc = (0, tT.e)("loading"),
      Qc = (0, tT.e)("generation"),
      wc = (0, tT.e)("viewDrawn"),
      Tc = (0, tT.e)("refusedByGame"),
      cc = (0, tT.e)("loadedAhead"),
      yc = (0, tT.e)("clip"),
      Uc = (0, tT.e)("session"),
      Ac = (0, tT.e)("control"),
      Cc = (0, tT.e)("deferred"),
      Ec = (0, tT.e)("coreU8"),
      Gc = (0, tT.e)("coreU32"),
      Lc = (0, tT.e)("moduleU8"),
      Dc = (0, tT.e)("edited"),
      bc = (0, tT.e)("sendSession"),
      Bc = (0, tT.e)("checkNotInEvents"),
      Ic = (0, tT.e)("clipping"),
      dc = (0, tT.e)("busy"),
      lc = (0, tT.e)("useHeldClipping"),
      Sc = (0, tT.e)("loadAhead"),
      qc = (0, tT.e)("reportLoad"),
      nc = (0, tT.e)("unloadOvertaken"),
      Kc = (0, tT.e)("dropLoadAhead"),
      ac = (0, tT.e)("use"),
      pc = (0, tT.e)("ensureLoaded"),
      zc = (0, tT.e)("loadOnce"),
      Fc = (0, tT.e)("recycleAfterStep"),
      Hc = (0, tT.e)("settleRecycle"),
      Zc = (0, tT.e)("load"),
      oc = (0, tT.e)("attach"),
      tc = (0, tT.e)("resendHeld"),
      Xc = (0, tT.e)("recycle"),
      xc = (0, tT.e)("send"),
      Jc = (0, tT.e)("unload"),
      Nc = (0, tT.e)("moduleGone"),
      vc = (0, tT.e)("dropModule"),
      fc = (0, tT.e)("coreBytes"),
      ic = (0, tT.e)("coreWords"),
      Vc = (0, tT.e)("moduleBytes"),
      sc = (0, tT.e)("loadFailed"),
      uc = (0, tT.e)("call"),
      Pc = (0, tT.e)("guard"),
      mc = (0, tT.e)("trapOn");
    class hc {
      constructor(kk) {
        this.deps = kk, Object.defineProperty(this, mc, {
          value: qy
        }), Object.defineProperty(this, Pc, {
          value: Sy
        }), Object.defineProperty(this, uc, {
          value: ly
        }), Object.defineProperty(this, sc, {
          value: dy
        }), Object.defineProperty(this, Vc, {
          value: Iy
        }), Object.defineProperty(this, ic, {
          value: By
        }), Object.defineProperty(this, fc, {
          value: by
        }), Object.defineProperty(this, vc, {
          value: Dy
        }), Object.defineProperty(this, Nc, {
          value: Ly
        }), Object.defineProperty(this, Jc, {
          value: Gy
        }), Object.defineProperty(this, xc, {
          value: Ey
        }), Object.defineProperty(this, Xc, {
          value: Cy
        }), Object.defineProperty(this, tc, {
          value: Ay
        }), Object.defineProperty(this, oc, {
          value: Uy
        }), Object.defineProperty(this, Zc, {
          value: yy
        }), Object.defineProperty(this, Hc, {
          value: cy
        }), Object.defineProperty(this, Fc, {
          value: Ty
        }), Object.defineProperty(this, zc, {
          value: wy
        }), Object.defineProperty(this, pc, {
          value: Qy
        }), Object.defineProperty(this, ac, {
          value: Yy
        }), Object.defineProperty(this, Kc, {
          value: ry
        }), Object.defineProperty(this, nc, {
          value: jy
        }), Object.defineProperty(this, qc, {
          value: Ry
        }), Object.defineProperty(this, Sc, {
          value: ky
        }), Object.defineProperty(this, lc, {
          value: Mc
        }), Object.defineProperty(this, dc, {
          value: Oc
        }), Object.defineProperty(this, Ic, {
          value: Wc
        }), Object.defineProperty(this, Bc, {
          value: ec
        }), Object.defineProperty(this, bc, {
          value: gc
        }), Object.defineProperty(this, WT, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, OT, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, MT, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, kc, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Rc, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, jc, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, rc, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Yc, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Qc, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, wc, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, Tc, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, cc, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, yc, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Uc, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ac, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Cc, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ec, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Gc, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Lc, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Dc, {
          writable: !0,
          value: void 0
        }), (0, oT.c)(this, Dc)[Dc] = new vT({
          ensureLoaded: () => (0, oT.c)(this, pc)[pc]("edited"),
          recorderCall: (kk, Rk) => {
            Rk && (0, oT.c)(this, Bc)[Bc]("an edited save's stage");
            const jk = (0, oT.c)(this, uc)[uc](((Rk, jk) => (kk(Rk, jk), !0)));
            return null !== jk && void 0 !== jk && jk
          },
          beginSave: kk.beginSave,
          givenUp: kk.givenUp
        })
      }
      get active() {
        return null !== (0, oT.c)(this, OT)[OT]
      }
      get trapped() {
        return (0, oT.c)(this, kc)[kc]
      }
      get busy() {
        return (0, oT.c)(this, Rc)[Rc]
      }
      get loading() {
        return null !== (0, oT.c)(this, Yc)[Yc]
      }
      prefetch() {
        (0, oT.c)(this, jc)[jc] || (0, oT.c)(this, kc)[kc] || (0, oT.c)(this, OT)[OT] || (0, oT.c)(this, Yc)[Yc] || this.deps.prefetch()
      }
      viewDrawn() {
        (0, oT.c)(this, wc)[wc] = !0, (0, oT.c)(this, lc)[lc]("clip")
      }
      gateOpened() {
        (0, oT.c)(this, Tc)[Tc] && (0, oT.c)(this, lc)[lc]("gate")
      }
      gateClosed() {
        (0, oT.c)(this, Kc)[Kc]()
      }
      prefs(kk, Rk) {
        (0, oT.c)(this, yc)[yc] = {
          on: kk,
          seconds: Rk
        }, (0, oT.c)(this, xc)[xc](Ek.Pc.Prefs, iT(kk, Rk)), kk || (0, oT.c)(this, Kc)[Kc](), (0, oT.c)(this, lc)[lc]("clip")
      }
      control(kk) {
        const Rk = function(kk) {
          return new Uint8Array([kk, 0, 0, 0])
        }(kk);
        if (hT.has(kk)) {
          if (!(0, oT.c)(this, kc)[kc]) return (0, oT.c)(this, OT)[OT] ? void(0, oT.c)(this, xc)[xc](Ek.Pc.Control, Rk) : ((0, oT.c)(this, Ac)[Ac] = Rk, void(0, oT.c)(this, ac)[ac]("press"));
          this.deps.failed(mT)
        } else(0, oT.c)(this, jc)[jc] || this.deps.coreCommand(Ek.Pc.Control, Rk)
      }
      session(kk) {
        (0, oT.c)(this, Uc)[Uc] = kk, (0, oT.c)(this, bc)[bc](kk)
      }
      filePartDone(kk, Rk) {
        (0, oT.c)(this, xc)[xc](Ek.Pc.FilePartDone, function(kk, Rk) {
          const jk = new Uint8Array(8),
            rk = new DataView(jk.buffer);
          return rk.setUint32(0, kk, !0), rk.setUint32(4, Rk, !0), jk
        }(kk, Rk))
      }
      fileDone(kk) {
        return (0, oT.c)(this, xc)[xc](Ek.Pc.FileDone, function(kk) {
          const Rk = new Uint8Array(4);
          return new DataView(Rk.buffer).setUint32(0, kk, !0), Rk
        }(kk)), (0, oT.c)(this, Fc)[Fc]()
      }
      saveEdited(kk) {
        return (0, oT.c)(this, Bc)[Bc]("saveEdited"), (0, oT.c)(this, Dc)[Dc].start(kk)
      }
      afterFrame() {
        if (!(0, oT.c)(this, OT)[OT]) return;
        "read" === (0, oT.c)(this, Dc)[Dc].beforeRecorderStep() && (0, oT.c)(this, Fc)[Fc]();
        const kk = (0, oT.c)(this, rc)[rc];
        (0, oT.c)(this, rc)[rc] = null;
        const Rk = (0, oT.c)(this, OT)[OT],
          jk = (0, oT.c)(this, MT)[MT];
        if (!Rk || !jk) return void(null === kk || void 0 === kk || kk.resolve((0, oT.c)(this, kc)[kc] ? "trapped" : "DA"));
        const {
          core: rk
        } = this.deps, Yk = rk.ekk(2);
        let Qk, wk, Tk, ck, yk = 0,
          Uk = 0;
        if (0 !== Yk) {
          var Ak, Ck;
          const kk = (0, oT.c)(this, ic)[ic]();
          yk = null !== (Ak = kk[Yk >>> 2]) && void 0 !== Ak ? Ak : 0, Uk = null !== (Ck = kk[1 + (Yk >>> 2)]) && void 0 !== Ck ? Ck : 0
        }
        try {
          if (Uk > 0) {
            const kk = Rk.feed(Uk);
            0 !== kk && (0, oT.c)(this, Vc)[Vc](jk).set((0, oT.c)(this, fc)[fc]().subarray(yk, yk + Uk), kk)
          }
          Qk = Rk.step(), wk = Rk.pjk(), Tk = Rk.zjk(), ck = Rk.Fjk()
        } catch (Gk) {
          if (!(0, oT.c)(this, mc)[mc](Gk)) throw null === kk || void 0 === kk || kk.resolve("DA"), Gk;
          return void(null === kk || void 0 === kk || kk.resolve("trapped"))
        }
        if (Qk > 0) {
          const kk = rk.hkk(2, Qk);
          0 !== kk && (0, oT.c)(this, fc)[fc]().set((0, oT.c)(this, Vc)[Vc](jk).subarray(wk, wk + Qk), kk)
        }
        if (Tk > 0) {
          (0, oT.c)(this, Cc)[Cc] = [];
          try {
            this.deps.events(new Uint8Array(jk.buffer, ck, Tk), jk)
          } catch (Gk) {
            throw null === kk || void 0 === kk || kk.resolve("DA"), Gk
          } finally {
            const kk = (0, oT.c)(this, Cc)[Cc];
            (0, oT.c)(this, Cc)[Cc] = null;
            for (const [Rk, jk] of kk)(0, oT.c)(this, xc)[xc](Rk, jk)
          }
        }
        const Ek = (0, oT.c)(this, dc)[dc]();
        if (!(0, oT.c)(this, Ic)[Ic]() && !Ek) return (0, oT.c)(this, Jc)[Jc](), void(null === kk || void 0 === kk || kk.resolve("DA"));
        Ek !== (0, oT.c)(this, Rc)[Rc] && null !== (0, oT.c)(this, OT)[OT] && ((0, oT.c)(this, Rc)[Rc] = Ek, this.deps.busyOrModuleChanged()), null === kk || void 0 === kk || kk.resolve((0, oT.c)(this, Xc)[Xc]())
      }
      dispose() {
        (0, oT.c)(this, jc)[jc] = !0, (0, oT.c)(this, Jc)[Jc]()
      }
    }

    function gc(kk) {
      (0, oT.c)(this, xc)[xc](Ek.Pc.Session, function(kk) {
        const Rk = new TextEncoder,
          jk = Rk.encode(kk.game).subarray(0, 65535),
          rk = Rk.encode(kk.lobby).subarray(0, 65535),
          Yk = new Uint8Array(22 + jk.length + 2 + rk.length),
          Qk = new DataView(Yk.buffer);
        Qk.setFloat64(0, kk.unixMs, !0), Qk.setBigUint64(8, BigInt.asUintN(64, kk.session), !0), Qk.setUint8(16, kk.lobbyType);
        let wk = 20;
        for (const Tk of [jk, rk]) Qk.setUint16(wk, Tk.length, !0), Yk.set(Tk, wk + 2), wk += 2 + Tk.length;
        return Yk
      }({
        ...kk,
        unixMs: this.deps.unixNow()
      }))
    }

    function ec(kk) {
      false
    }

    function Wc() {
      var kk, Rk;
      return null !== (kk = null === (Rk = (0, oT.c)(this, yc)[yc]) || void 0 === Rk ? void 0 : Rk.on) && void 0 !== kk && kk
    }

    function Oc() {
      const kk = (0, oT.c)(this, OT)[OT];
      let Rk = !0;
      if (kk) try {
        Rk = kk.busy()
      } catch (jk) {
        if (!(0, oT.c)(this, mc)[mc](jk)) throw jk
      }
      return Rk || (0, oT.c)(this, Dc)[Dc].active
    }

    function Mc(kk) {
      (0, oT.c)(this, Ic)[Ic]() && ((0, oT.c)(this, wc)[wc] ? (0, oT.c)(this, ac)[ac](kk) : (0, oT.c)(this, Sc)[Sc]())
    }

    function ky() {
      if ((0, oT.c)(this, cc)[cc] || (0, oT.c)(this, jc)[jc] || (0, oT.c)(this, kc)[kc] || (0, oT.c)(this, OT)[OT] || (0, oT.c)(this, Yc)[Yc] || !this.deps.loadsAhead()) return;
      (0, oT.c)(this, cc)[cc] = !0;
      const kk = (0, oT.c)(this, Qc)[Qc],
        Rk = ++gT,
        jk = performance.now();
      this.deps.load().then((rk => {
        (0, oT.c)(this, qc)[qc](rk, "clip", "loading", jk), kk !== (0, oT.c)(this, Qc)[Qc] && (0, oT.c)(this, nc)[nc](Rk)
      }), (kk => {
        console.warn("[bloxd-wasm-client] the recorder module didn't load ahead of the first view, so the first view loads it:", kk)
      }))
    }

    function Ry(kk, Rk, jk, rk) {
      try {
        const Yk = kk.njk();
        if ("object" !== typeof Yk || null === Yk || eT.has(Yk)) return;
        eT.add(Yk), this.deps.loaded(Rk, jk, performance.now() - rk)
      } catch (Yk) {
        console.warn("[bloxd-wasm-client] recorder_load wasn't reported:", Yk)
      }
    }

    function jy(kk) {
      kk === gT && this.deps.unload()
    }

    function ry() {
      !(0, oT.c)(this, cc)[cc] || (0, oT.c)(this, OT)[OT] || (0, oT.c)(this, Yc)[Yc] || (0, oT.c)(this, Jc)[Jc]()
    }
    async function Yy(kk) {
      if (!(0, oT.c)(this, jc)[jc]) return this.deps.allowed() ? void await (0, oT.c)(this, pc)[pc](kk) : ((0, oT.c)(this, Ac)[Ac] = null, void((0, oT.c)(this, Tc)[Tc] = !0));
      (0, oT.c)(this, Ac)[Ac] = null
    }

    function Qy(kk) {
      return (0, oT.c)(this, kc)[kc] || (0, oT.c)(this, jc)[jc] ? Promise.resolve(!1) : (0, oT.c)(this, OT)[OT] ? Promise.resolve(!0) : ((0, oT.c)(this, Tc)[Tc] = !1, (0, oT.c)(this, Yc)[Yc] ??= (0, oT.c)(this, zc)[zc](kk), (0, oT.c)(this, Yc)[Yc])
    }
    async function wy(kk) {
      let Rk = !1;
      try {
        return Rk = await (0, oT.c)(this, Zc)[Zc](kk), Rk
      } finally {
        Rk || ((0, oT.c)(this, Ac)[Ac] = null), (0, oT.c)(this, Yc)[Yc] = null
      }
    }

    function Ty() {
      if (!(0, oT.c)(this, OT)[OT]) return Promise.resolve((0, oT.c)(this, kc)[kc] ? "trapped" : "DA");
      if (!(0, oT.c)(this, rc)[rc]) {
        let kk = () => {};
        const Rk = new Promise((Rk => {
          kk = Rk
        }));
        (0, oT.c)(this, rc)[rc] = {
          promise: Rk,
          resolve: kk
        }
      }
      return (0, oT.c)(this, rc)[rc].promise
    }

    function cy(kk) {
      const Rk = (0, oT.c)(this, rc)[rc];
      (0, oT.c)(this, rc)[rc] = null, null === Rk || void 0 === Rk || Rk.resolve(kk)
    }
    async function yy(kk) {
      let Rk = (0, oT.c)(this, WT)[WT];
      if (!Rk) {
        const jk = (0, oT.c)(this, Qc)[Qc],
          Yk = ++gT,
          Qk = (0, oT.c)(this, wc)[wc] ? "in_game" : "loading",
          wk = performance.now();
        try {
          Rk = await this.deps.load()
        } catch (rk) {
          return jk === (0, oT.c)(this, Qc)[Qc] && await (0, oT.c)(this, sc)[sc](rk), !1
        }
        if ((0, oT.c)(this, qc)[qc](Rk, kk, Qk, wk), jk !== (0, oT.c)(this, Qc)[Qc]) return (0, oT.c)(this, nc)[nc](Yk), !1;
        const Tk = Rk,
          ck = (0, oT.c)(this, Pc)[Pc]((() => Tk.YRk()));
        if (void 0 === ck) return !1;
        const yk = this.deps.core.QRk();
        if (ck !== yk) return await (0, oT.c)(this, sc)[sc](new Error(`recorder port version ${ck}, the core's ${yk}`)), !1;
        (0, oT.c)(this, WT)[WT] = Rk
      }
      const jk = Rk;
      try {
        if (!(0, oT.c)(this, Pc)[Pc]((() => ((0, oT.c)(this, OT)[OT] = new jk.ajk, (0, oT.c)(this, MT)[MT] = jk.njk(), !0)))) return !1;
        (0, oT.c)(this, tc)[tc]();
        const kk = (0, oT.c)(this, Ac)[Ac];
        return (0, oT.c)(this, Ac)[Ac] = null, kk && (0, oT.c)(this, xc)[xc](Ek.Pc.Control, kk), (0, oT.c)(this, oc)[oc]()
      } catch (rk) {
        return (0, oT.c)(this, Jc)[Jc](), await (0, oT.c)(this, sc)[sc](rk), !1
      }
    }

    function Uy() {
      return this.deps.core.gkk(0), 1 === this.deps.core.gkk(1) || ((0, oT.c)(this, Jc)[Jc](), this.deps.failed(PT), !1)
    }

    function Ay() {
      (0, oT.c)(this, yc)[yc] && (0, oT.c)(this, xc)[xc](Ek.Pc.Prefs, iT((0, oT.c)(this, yc)[yc].on, (0, oT.c)(this, yc)[yc].seconds)), (0, oT.c)(this, Uc)[Uc] && (0, oT.c)(this, bc)[bc]((0, oT.c)(this, Uc)[Uc])
    }

    function Cy() {
      return uT({
        memoryBytes: this.deps.memoryBytes,
        clipSeconds: () => {
          var kk, Rk;
          return null !== (kk = null === (Rk = (0, oT.c)(this, yc)[yc]) || void 0 === Rk ? void 0 : Rk.seconds) && void 0 !== kk ? kk : 0
        },
        trapped: () => (0, oT.c)(this, kc)[kc],
        busy: () => (0, oT.c)(this, dc)[dc](),
        loadInFlight: () => (0, oT.c)(this, Yc)[Yc],
        dE: () => (0, oT.c)(this, jc)[jc],
        unload: () => {
          (0, oT.c)(this, Jc)[Jc]()
        },
        load: () => (0, oT.c)(this, pc)[pc]("recycle")
      })
    }

    function Ey(kk, Rk) {
      (0, oT.c)(this, Cc)[Cc] ? (0, oT.c)(this, Cc)[Cc].push([kk, Rk]): (0, oT.c)(this, uc)[uc](((jk, rk) => {
        const Yk = jk.Kjk(Rk.length);
        0 !== Yk && (new Uint8Array(rk.buffer, Yk, Rk.length).set(Rk), jk.command(kk, Rk.length))
      }))
    }

    function Gy() {
      (0, oT.c)(this, Qc)[Qc]++, (0, oT.c)(this, cc)[cc] = !1, (0, oT.c)(this, Hc)[Hc]("DA"), (0, oT.c)(this, Dc)[Dc].stop(), this.deps.core.gkk(0), (0, oT.c)(this, vc)[vc](), (0, oT.c)(this, kc)[kc] || ((0, oT.c)(this, WT)[WT] = null, this.deps.unload()), (0, oT.c)(this, Nc)[Nc]()
    }

    function Ly() {
      (0, oT.c)(this, Rc)[Rc] = !1, this.deps.busyOrModuleChanged()
    }

    function Dy() {
      (0, oT.c)(this, uc)[uc]((kk => {
        kk.free()
      })), (0, oT.c)(this, OT)[OT] = null, (0, oT.c)(this, MT)[MT] = null, (0, oT.c)(this, Lc)[Lc] = null
    }

    function by() {
      var kk;
      const Rk = this.deps.coreBuffer();
      return (null === (kk = (0, oT.c)(this, Ec)[Ec]) || void 0 === kk ? void 0 : kk.buffer) !== Rk && ((0, oT.c)(this, Ec)[Ec] = new Uint8Array(Rk)), (0, oT.c)(this, Ec)[Ec]
    }

    function By() {
      var kk;
      const Rk = this.deps.coreBuffer();
      return (null === (kk = (0, oT.c)(this, Gc)[Gc]) || void 0 === kk ? void 0 : kk.buffer) !== Rk && ((0, oT.c)(this, Gc)[Gc] = new Uint32Array(Rk, 0, Rk.byteLength >>> 2)), (0, oT.c)(this, Gc)[Gc]
    }

    function Iy(kk) {
      var Rk;
      const jk = kk.buffer;
      return (null === (Rk = (0, oT.c)(this, Lc)[Lc]) || void 0 === Rk ? void 0 : Rk.buffer) !== jk && ((0, oT.c)(this, Lc)[Lc] = new Uint8Array(jk)), (0, oT.c)(this, Lc)[Lc]
    }
    async function dy(kk) {
      await this.deps.staleOr(kk, (() => {
        this.deps.failed(PT)
      }))
    }

    function ly(kk) {
      const Rk = (0, oT.c)(this, OT)[OT],
        jk = (0, oT.c)(this, MT)[MT];
      if (Rk && jk) return (0, oT.c)(this, Pc)[Pc]((() => kk(Rk, jk)))
    }

    function Sy(kk) {
      if (!(0, oT.c)(this, kc)[kc]) try {
        return kk()
      } catch (Rk) {
        if (!(0, oT.c)(this, mc)[mc](Rk)) throw Rk;
        return
      }
    }

    function qy(kk) {
      return kk instanceof WebAssembly.RuntimeError && ((0, oT.c)(this, kc)[kc] = !0, (0, oT.c)(this, OT)[OT] = null, (0, oT.c)(this, MT)[MT] = null, (0, oT.c)(this, Lc)[Lc] = null, (0, oT.c)(this, WT)[WT] = null, (0, oT.c)(this, Ac)[Ac] = null, (0, oT.c)(this, Nc)[Nc](), (0, oT.c)(this, Hc)[Hc]("trapped"), this.deps.core.gkk(0), (0, oT.c)(this, Dc)[Dc].stop(), this.deps.crash(this.deps.markTrapped(kk)), this.deps.failed(mT), !0)
    }
    var ny = jk(55196);
    const Ky = new Map([
      ["skyblock", () => jk.e(72).then((() => jk(66194)))]
    ]);

    function ay(kk) {
      const Rk = Ky.get(kk);
      return Rk ? Rk().then((() => {
        const Rk = (0, ny.c)(kk);
        if (!Rk) throw new Error(`${kk}'s replay hook module registered no hook`);
        return Rk
      })) : null
    }
    class py {
      constructor(kk) {
        this.deps = kk, this.game = null, this.hook = null, this.generation = 0, this.all = !1, this.pending = new Map, this.ids = new Int32Array(64)
      }
      get wantsWatch() {
        return null !== this.hook
      }
      opened(kk) {
        if (this.pending.clear(), kk === this.game && null !== this.hook) return void(this.all = !0);
        const Rk = ++this.generation;
        this.game = kk, this.hook = null, this.all = !1;
        const jk = this.deps.loadHook(kk);
        null === jk || void 0 === jk || jk.then((kk => {
          Rk === this.generation && (this.hook = kk, this.all = !0)
        }), (kk => {
          Rk === this.generation && this.deps.onError(kk)
        }))
      }
      ended() {
        this.generation++, this.game = null, this.hook = null, this.all = !1, this.pending.clear()
      }
      entityAdded(kk) {
        null === this.hook || this.all || this.pending.set(kk, !0)
      }
      entityInfoChanged(kk) {
        null === this.hook || this.all || this.pending.has(kk) || this.pending.set(kk, !1)
      }
      flush(kk) {
        const {
          hook: Rk
        } = this;
        if (null === Rk || !kk || !this.all && 0 === this.pending.size) return;
        const jk = this.deps.cmd();
        if (null === jk) return;
        const {
          api: rk
        } = this.deps;
        if (this.all) {
          this.all = !1, this.pending.clear();
          const {
            ids: kk,
            count: Rk
          } = RQ(rk, this.ids);
          this.ids = kk;
          for (let jk = 0; jk < Rk; jk++) this.pending.set(kk[jk], !0)
        }
        const Yk = this.ids = jQ(this.ids, this.pending.size);
        let Qk = 0;
        for (const yk of this.pending.keys()) Yk[Qk++] = yk;
        const wk = [],
          Tk = rQ(rk, Yk, Qk, ((kk, Rk) => {
            null !== Rk && wk.push({
              serverId: kk,
              info: Rk,
              spawned: !0 === this.pending.get(kk)
            })
          }));
        if (Tk) {
          this.pending.clear();
          for (const {
              serverId: kk,
              info: rk,
              spawned: Yk
            }
            of wk) try {
            Rk(rk, {
              setFacingTolerance: Rk => {
                null === Rk && Yk || qY(jk, kk, Rk) || this.pending.set(kk, Yk)
              }
            })
          } catch (ck) {
            this.deps.onError(ck)
          }
        }
      }
    }
    var zy = (0, tT.e)("bindings"),
      Fy = (0, tT.e)("module"),
      Hy = (0, tT.e)("memory"),
      Zy = (0, tT.e)("trapped"),
      oy = (0, tT.e)("generation"),
      ty = (0, tT.e)("loading"),
      Xy = (0, tT.e)("lend"),
      xy = (0, tT.e)("givenUp"),
      Jy = (0, tT.e)("afterSave"),
      Ny = (0, tT.e)("opens"),
      vy = (0, tT.e)("saveAskedAt"),
      fy = (0, tT.e)("unload"),
      iy = (0, tT.e)("dropModule"),
      Vy = (0, tT.e)("loadFailed"),
      sy = (0, tT.e)("saveReadsBody"),
      uy = (0, tT.e)("command"),
      Py = (0, tT.e)("call"),
      my = (0, tT.e)("guard"),
      hy = (0, tT.e)("trapOn");
    class gy {
      constructor(kk) {
        this.deps = kk, Object.defineProperty(this, hy, {
          value: rU
        }), Object.defineProperty(this, my, {
          value: jU
        }), Object.defineProperty(this, Py, {
          value: RU
        }), Object.defineProperty(this, uy, {
          value: kU
        }), Object.defineProperty(this, sy, {
          get: My,
          set: void 0
        }), Object.defineProperty(this, Vy, {
          value: Oy
        }), Object.defineProperty(this, iy, {
          value: Wy
        }), Object.defineProperty(this, fy, {
          value: ey
        }), Object.defineProperty(this, zy, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Fy, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Hy, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Zy, {
          writable: !0,
          value: !1
        }), Object.defineProperty(this, oy, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, ty, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, Xy, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, xy, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Jy, {
          writable: !0,
          value: null
        }), Object.defineProperty(this, Ny, {
          writable: !0,
          value: 0
        }), Object.defineProperty(this, vy, {
          writable: !0,
          value: null
        })
      }
      get active() {
        return null !== (0, oT.c)(this, Fy)[Fy] && null === (0, oT.c)(this, Jy)[Jy]
      }
      async open(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if ((0, oT.c)(this, Zy)[Zy]) return Ek.ad.ModuleTrap;
        let rk = (0, oT.c)(this, zy)[zy];
        if (!rk) {
          const kk = (0, oT.c)(this, oy)[oy];
          (0, oT.c)(this, ty)[ty]++;
          try {
            rk = await this.deps.load()
          } catch (Qk) {
            return (0, oT.c)(this, ty)[ty]--, kk !== (0, oT.c)(this, oy)[oy] ? "stopped" : (0, oT.c)(this, Vy)[Vy](Qk, Rk)
          }
          if ((0, oT.c)(this, ty)[ty]--, kk !== (0, oT.c)(this, oy)[oy]) return (0, oT.c)(this, zy)[zy] || 0 !== (0, oT.c)(this, ty)[ty] || (0, oT.c)(this, Zy)[Zy] || this.deps.unload(), "stopped";
          if ((0, oT.c)(this, Zy)[Zy]) return Ek.ad.ModuleTrap;
          const jk = rk.YRk(),
            Yk = this.deps.core.QRk();
          if (jk !== Yk) return (0, oT.c)(this, Vy)[Vy](new Error(`replay port version ${jk}, the core's ${Yk}`), Rk);
          (0, oT.c)(this, zy)[zy] = rk
        }
        if (!(0, oT.c)(this, Fy)[Fy]) {
          const kk = rk;
          if (!(0, oT.c)(this, my)[my]((() => {
              (0, oT.c)(this, Fy)[Fy] = new kk.Hjk, (0, oT.c)(this, Hy)[Hy] = kk.Zjk()
            }))) return Ek.ad.ModuleTrap
        }
        let Yk = !1;
        return (0, oT.c)(this, Py)[Py](((Rk, rk) => {
          null !== (0, oT.c)(this, Jy)[Jy] && Rk.step(0, 0);
          const Qk = Rk.stage(kk.length);
          0 !== Qk && (new Uint8Array(rk.buffer, Qk, kk.length).set(kk), Rk.open(), null !== jk && Rk.ojk(jk), (0, oT.c)(this, xy)[xy] = (0, oT.c)(this, Xy)[Xy], (0, oT.c)(this, Jy)[Jy] = null, (0, oT.c)(this, Ny)[Ny]++, Yk = !0)
        })) ? Yk ? "opening" : Ek.ad.TooLarge : Ek.ad.ModuleTrap
      }
      beforeFrame(kk) {
        const Rk = (0, oT.c)(this, Fy)[Fy],
          jk = (0, oT.c)(this, Hy)[Hy];
        if (!Rk || !jk || null !== (0, oT.c)(this, Jy)[Jy]) return;
        const {
          core: rk
        } = this.deps, Yk = rk.jRk(kk);
        if (Yk < 0) return;
        const Qk = Math.floor(Yk);
        let wk, Tk;
        try {
          wk = Rk.step(Qk, Yk - Qk), Tk = Rk.pjk()
        } catch (yk) {
          return void(0, oT.c)(this, hy)[hy](yk)
        }
        const ck = rk.hkk(1, wk);
        if (0 === ck) {
          const kk = (0, oT.c)(this, Py)[Py]((kk => {
            kk.close()
          }));
          if (!kk) return;
          return (0, oT.c)(this, sy)[sy] ? (0, oT.c)(this, Jy)[Jy] = "drop" : (0, oT.c)(this, iy)[iy](), void rk.RRk(Ek.ad.Port)
        }
        new Uint8Array(this.deps.coreBuffer(), ck, wk).set(new Uint8Array(jk.buffer, Tk, wk))
      }
      play() {
        (0, oT.c)(this, uy)[uy]((kk => {
          kk.play()
        }))
      }
      pause() {
        (0, oT.c)(this, uy)[uy]((kk => {
          kk.pause()
        }))
      }
      seek(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (0, oT.c)(this, uy)[uy]((jk => {
          jk.seek(kk, Rk)
        }))
      }
      setMark(kk, Rk) {
        return (0, oT.c)(this, uy)[uy]((jk => {
          jk.tjk(kk, Rk)
        }))
      }
      addKeyframe(kk, Rk) {
        return (0, oT.c)(this, uy)[uy]((jk => {
          jk.Xjk(kk[0], kk[1], kk[2], Rk[0], Rk[1], Rk[2])
        }))
      }
      setKeyframe(kk, Rk) {
        return (0, oT.c)(this, uy)[uy]((jk => {
          jk.xjk(kk, Rk)
        }))
      }
      moveKeyframe(kk, Rk) {
        return (0, oT.c)(this, uy)[uy]((jk => {
          jk.Jjk(kk, Rk)
        }))
      }
      deleteKeyframes(kk, Rk) {
        return (0, oT.c)(this, uy)[uy]((jk => {
          jk.Njk(kk, Rk)
        }))
      }
      crop(kk, Rk) {
        return null === (0, oT.c)(this, Xy)[Xy] && (0, oT.c)(this, uy)[uy]((jk => {
          jk.crop(kk, Rk)
        }))
      }
      beginSave() {
        const kk = (0, oT.c)(this, vy)[vy];
        if ((0, oT.c)(this, vy)[vy] = null, null !== kk && kk !== (0, oT.c)(this, Ny)[Ny]) return null;
        let Rk = 0,
          jk = null;
        if ((0, oT.c)(this, Py)[Py](((kk, rk) => {
            Rk = kk.save(), 0 !== Rk && (jk = new Uint8Array(rk.buffer, kk.vjk(), kk.fjk()).slice())
          })), 0 === Rk || !jk) return null;
        const rk = {
          headLen: Rk,
          editState: jk,
          givenUp: () => (0, oT.c)(this, xy)[xy] === rk,
          head: (kk, Rk) => {
            if ((0, oT.c)(this, Xy)[Xy] !== rk || !(0, oT.c)(this, sy)[sy]) return null;
            let jk = null;
            return (0, oT.c)(this, Py)[Py](((rk, Yk) => {
              const Qk = rk.ijk();
              0 !== Qk && kk >= 0 && Rk >= 0 && kk + Rk <= Qk && (jk = new Uint8Array(Yk.buffer, rk.Vjk() + kk, Rk))
            })), jk
          },
          end: () => {
            if ((0, oT.c)(this, Xy)[Xy] !== rk) return;
            (0, oT.c)(this, Xy)[Xy] = null, (0, oT.c)(this, xy)[xy] = null, (0, oT.c)(this, Py)[Py]((kk => {
              kk.sjk()
            }));
            const kk = (0, oT.c)(this, Jy)[Jy];
            (0, oT.c)(this, Jy)[Jy] = null, "unload" === kk ? (0, oT.c)(this, fy)[fy]() : "drop" === kk && (0, oT.c)(this, iy)[iy]()
          }
        };
        return (0, oT.c)(this, Xy)[Xy] = rk, rk
      }
      askSave() {
        (0, oT.c)(this, vy)[vy] = (0, oT.c)(this, Ny)[Ny]
      }
      setSpeed(kk) {
        (0, oT.c)(this, uy)[uy]((Rk => {
          Rk.ujk(kk)
        }))
      }
      setCameraMode(kk) {
        (0, oT.c)(this, uy)[uy]((Rk => {
          Rk.Pjk(kk)
        }))
      }
      close() {
        (0, oT.c)(this, uy)[uy]((kk => {
          kk.close()
        }))
      }
      stop() {
        (0, oT.c)(this, oy)[oy]++, (0, oT.c)(this, sy)[sy] && ((0, oT.c)(this, Py)[Py]((kk => {
          kk.close()
        })), (0, oT.c)(this, Fy)[Fy]) ? (0, oT.c)(this, Jy)[Jy] = "unload" : (0, oT.c)(this, fy)[fy]()
      }
    }

    function ey() {
      (0, oT.c)(this, iy)[iy](), (0, oT.c)(this, Zy)[Zy] || ((0, oT.c)(this, zy)[zy] = null, this.deps.unload())
    }

    function Wy() {
      (0, oT.c)(this, Py)[Py]((kk => {
        kk.free()
      })), (0, oT.c)(this, Fy)[Fy] = null, (0, oT.c)(this, Hy)[Hy] = null
    }
    async function Oy(kk, Rk) {
      return await this.deps.staleOr(kk, (() => {}), {
        beforeReload: Rk
      }) ? "reloading" : Ek.ad.ModuleLoad
    }

    function My() {
      return null !== (0, oT.c)(this, Xy)[Xy] && (0, oT.c)(this, xy)[xy] !== (0, oT.c)(this, Xy)[Xy]
    }

    function kU(kk) {
      return null === (0, oT.c)(this, Jy)[Jy] && (0, oT.c)(this, Py)[Py](kk)
    }

    function RU(kk) {
      const Rk = (0, oT.c)(this, Fy)[Fy],
        jk = (0, oT.c)(this, Hy)[Hy];
      return !(!Rk || !jk) && (0, oT.c)(this, my)[my]((() => {
        kk(Rk, jk)
      }))
    }

    function jU(kk) {
      if ((0, oT.c)(this, Zy)[Zy]) return !1;
      try {
        return kk(), !0
      } catch (Rk) {
        return (0, oT.c)(this, hy)[hy](Rk), !1
      }
    }

    function rU(kk) {
      if (!(kk instanceof WebAssembly.RuntimeError)) throw kk;
      (0, oT.c)(this, Zy)[Zy] = !0, (0, oT.c)(this, Fy)[Fy] = null, (0, oT.c)(this, Hy)[Hy] = null, (0, oT.c)(this, zy)[zy] = null, this.deps.crash(this.deps.markTrapped(kk)), this.deps.core.RRk(Ek.ad.ModuleTrap)
    }
    var YU = jk(9502),
      QU = jk(44267);
    const wU = "[bloxd-wasm-client]";
    const TU = String(cT);

    function cU(kk) {
      return null === kk || kk === TU ? void 0 : kk
    }

    function yU(kk) {
      var Rk, jk, rk, Yk, Qk, wk, ck;
      switch (kk.what) {
        case Ek.jd.FlyingText: {
          let Rk;
          try {
            Rk = JSON.parse(kk.contentJson)
          } catch (yk) {
            return void console.warn(`${wU} a replay's flying text isn't JSON`, yk)
          }
          Tk.l.EA("forceFlyingMiddleMessage", {
            content: Rk,
            UR: kk.UR,
            angle: kk.angle,
            AR: kk.AR
          });
          break
        }
        case Ek.jd.PlayerKilled:
          (0, QU.h)({
            kind: "killed",
            body: {
              deadEId: null !== (Rk = cU(kk.dead)) && void 0 !== Rk ? Rk : "",
              killerEId: cU(kk.killer),
              withItem: null !== (jk = kk.withItem) && void 0 !== jk ? jk : "",
              killstreak: kk.killstreak
            }
          });
          break;
        case Ek.jd.Killfeed:
          (0, QU.h)({
            kind: "custom",
            body: {
              killer: {
                eId: cU(kk.killerId),
                name: null !== (rk = kk.killerName) && void 0 !== rk ? rk : void 0,
                colour: null !== (Yk = kk.killerColour) && void 0 !== Yk ? Yk : void 0
              },
              victim: {
                eId: cU(kk.victimId),
                name: null !== (Qk = kk.victimName) && void 0 !== Qk ? Qk : void 0,
                colour: null !== (wk = kk.victimColour) && void 0 !== wk ? wk : void 0
              },
              withItem: null !== (ck = kk.withItem) && void 0 !== ck ? ck : ""
            }
          })
      }
    }
    const UU = "[bloxd-wasm-client]";

    function AU(kk) {
      if (void 0 === kk || null === kk || "" === kk) return null;
      const Rk = Number(kk);
      return Number.isInteger(Rk) && Rk > cT && Rk <= 2147483647 ? Rk : null
    }

    function CU(kk) {
      return {
        id: AU(kk.eId),
        name: "string" === typeof kk.name ? kk.name : null,
        colour: "string" === typeof kk.colour ? kk.colour : null
      }
    }

    function EU(kk) {
      const Rk = (0, BT.l)(yQ.Bc.PlayerKilled, (Rk => {
          var jk, rk;
          const Yk = (0, bT.g)(Rk);
          if (!(0, bT.b)(Yk)) return;
          const {
            deadEId: Qk,
            killerEId: wk,
            withItem: Tk,
            killstreak: ck
          } = Yk;
          kk.recordPlayerKilled(null !== (jk = AU(Qk)) && void 0 !== jk ? jk : cT, null !== (rk = AU(wk)) && void 0 !== rk ? rk : cT, "number" === typeof ck ? ck : 0, "string" === typeof Tk ? Tk : "")
        })),
        jk = (0, BT.l)(yQ.Bc.CustomKillfeed, (Rk => {
          const jk = (0, bT.g)(Rk);
          if (!(0, bT.b)(jk) || !(0, bT.b)(jk.killer) || !(0, bT.b)(jk.victim)) return;
          const {
            killer: rk,
            victim: Yk,
            withItem: Qk
          } = jk;
          kk.recordKillfeed(CU(rk), CU(Yk), "string" === typeof Qk ? Qk : null)
        }));
      return () => {
        Rk(), jk()
      }
    }

    function GU(kk) {
      let Rk = null;
      const jk = () => {
        const {
          enableClipping: jk,
          clipDurationSeconds: rk
        } = Oj.c.get("clientEscMenuOptions"), Yk = `${jk}:${rk}`;
        Yk !== Rk && (Rk = Yk, kk.recorder.setPrefs(jk, rk))
      };
      return jk(), (0, Tk.p)("appManagerUpdated|clientEscMenuOptions", jk)
    }

    function LU(kk) {
      return !0 === kk.get("canRecordReplays")
    }

    function DU(kk) {
      return !1 === kk.get("canRecordReplays")
    }
    const bU = "replayModule",
      BU = "recorderModule",
      IU = 64 << 20;

    function dU(kk, Rk, jk) {
      return function() {
        return kk.isStopped ? jk : Rk(...arguments)
      }
    }
    const lU = {
      open: () => Promise.reject(new Error(Ww.b.coreStopped.text)),
      replayKey: () => null,
      encode: () => Promise.resolve(null),
      fileHandle: () => null,
      markSaved: () => {}
    };

    function SU() {
      return jk.e(94).then((() => jk(66168)))
    }

    function qU(kk) {
      (0, Ww.f)({
        text: kk,
        type: "Error"
      })
    }
    class nU {
      constructor(kk) {
        this.deps = kk, this.runtime = void 0, this.entityHooks = void 0, this.recordedOptions = void 0, this.stops = void 0, this.activeConn = 0, this.stopped = !1, this.bench = null, this.replay = void 0, this.recorder = void 0, this.freecam = void 0, this.drawn = !1;
        const {
          running: Rk,
          api: rk,
          core: Yk
        } = kk, wk = () => kk.memory().buffer, Tk = () => Rk.isStopped ? null : Rk.rings.cmd, ck = dU(Rk, ((kk, Rk) => Yk.hkk(kk, Rk)), 0), yk = () => Yk.QRk();
        let Uk = null;
        this.replay = new gy({
          core: {
            jRk: dU(Rk, (kk => Yk.jRk(kk)), -1),
            hkk: ck,
            QRk: yk,
            RRk: dU(Rk, (kk => {
              Yk.RRk(kk)
            }), void 0)
          },
          coreBuffer: wk,
          load: async () => (Uk = await jk.e(95).then((() => jk(66179))), Uk.loadReplayModule()),
          unload: () => {
            var kk;
            null === (kk = Uk) || void 0 === kk || kk.unloadReplayModule()
          },
          markTrapped: kk => Uk ? Uk.markReplayTrapped(kk) : new Error(String(kk)),
          staleOr: (Rk, jk, rk) => kk.staleOr(bU, Rk, jk, rk),
          crash: Rk => {
            kk.reportFault(bU, Rk)
          }
        });
        let Ak = null;
        const Ck = () => {
          var kk, Rk;
          return null !== (kk = null === (Rk = Ak) || void 0 === Rk ? void 0 : Rk.recorderMemoryBytes()) && void 0 !== kk ? kk : 0
        };
        this.recorder = new hc({
          core: {
            gkk: dU(Rk, (kk => Yk.gkk(kk)), 0),
            ekk: dU(Rk, (kk => Yk.ekk(kk)), 0),
            hkk: ck,
            QRk: yk
          },
          coreCommand: (kk, Rk) => {
            var jk, rk;
            return null !== (jk = null === (rk = Tk()) || void 0 === rk ? void 0 : rk.writeCmd(kk, 0, Rk)) && void 0 !== jk && jk
          },
          coreBuffer: wk,
          load: async () => (Ak = await SU(), Ak.loadRecorderModule()),
          prefetch: () => {
            SU().then((kk => kk.prefetchRecorderModule())).catch((kk => {
              console.warn(`${UU} the recorder module didn't prefetch, so a save loads it:`, kk)
            }))
          },
          unload: () => {
            var kk;
            null === (kk = Ak) || void 0 === kk || kk.unloadRecorderModule()
          },
          markTrapped: kk => Ak ? Ak.markRecorderTrapped(kk) : new Error(String(kk)),
          memoryBytes: Ck,
          staleOr: (Rk, jk) => kk.staleOr(BU, Rk, jk),
          crash: Rk => {
            kk.reportFault(BU, Rk)
          },
          allowed: () => LU(kk.options),
          loadsAhead: () => !DU(kk.options) && (0, kT.e)(),
          loaded: (kk, Rk, jk) => {
            (0, hw.H)({
              cause: kk,
              phase: Rk,
              ms: jk
            })
          },
          failed: kk => {
            this.runtime.recorder.stopped(), qU(kk)
          },
          events: (kk, Rk) => {
            this.runtime.recorderEvents(kk, Rk)
          },
          beginSave: () => this.replay.beginSave(),
          givenUp: qU,
          unixNow: () => Date.now(),
          busyOrModuleChanged: () => {
            Lk()
          }
        });
        const Ek = new TT({
          core: {
            lRk: dU(Rk, (kk => Yk.lRk(kk)), 0),
            Mkk: dU(Rk, (() => {
              Yk.Mkk()
            }), void 0),
            OC: dU(Rk, (() => Yk.OC()), 0),
            rRk: dU(Rk, (() => Yk.rRk()), 0)
          },
          buffer: wk,
          apiView: () => rk.apiView,
          cmd: Tk,
          replay: this.replay,
          recorder: this.recorder
        });
        this.entityHooks = new py({
          api: rk,
          cmd: Tk,
          loadHook: ay,
          onError: kk => {
            console.warn(`${UU} the recorded game's replay hooks:`, kk)
          }
        });
        let Gk = null;
        const Lk = () => {
            var kk;
            const Rk = (0, RT.i)(Dk.recorder.current, this.recorder.busy, Ck()),
              jk = null !== (kk = null === Rk || void 0 === Rk ? void 0 : Rk.recState) && void 0 !== kk ? kk : null;
            jk !== Gk && (Gk = jk, (0, Mw._)())
          },
          Dk = new DT({
            client: Ek,
            buffer: wk,
            setHoldDraws: kk => {
              Rk.setHoldDraws(kk)
            },
            notify: Ww.f,
            onRecorderState: () => {
              var kk;
              null === (kk = (0, RT.n)()) || void 0 === kk || kk.recorderChanged(), Lk()
            },
            onViewerChange: () => {
              var kk;
              null === (kk = (0, RT.n)()) || void 0 === kk || kk.viewerChanged()
            },
            onReplayOption: Rk => {
              ! function(kk, Rk) {
                var jk, rk;
                const Yk = yQ.Eb[Rk.key];
                if (void 0 === Yk) return;
                let Qk = null !== (jk = Rk.value) && void 0 !== jk ? jk : JSON.parse(JSON.stringify(null !== (rk = YU.e[Yk]) && void 0 !== rk ? rk : null));
                if (null !== Rk.value && Rk.key < yQ.dc.Environment && "string" === typeof Qk) try {
                  Qk = JSON.parse(Qk)
                } catch (wk) {
                  return void console.warn(`${wU} a replay's ${Yk} isn't JSON`, wk)
                }
                kk.applyNewClientOptions({
                  [Yk]: Qk
                })
              }(kk.options, Rk)
            },
            onReplayUiEvent: yU,
            onReplayOpened: Rk => {
              this.entityHooks.opened((0, Qk.Tb)(Rk)), kk.replayShaderPack(Rk)
            },
            meshPending: () => {
              var kk, jk;
              return null !== (kk = null === (jk = Rk.lastHeader) || void 0 === jk ? void 0 : jk.renderPending) && void 0 !== kk ? kk : 0
            },
            viewerOpen: Ow.b,
            download: kk => {
              (0, gw.n)(kk)
            },
            canDownload: gw.l
          });
        this.runtime = Dk, rk.replay = Dk.sink, (0, RT.A)(Dk, {
          memoryBytes: Ck,
          busy: () => this.recorder.busy
        });
        const bk = new lT({
          live: () => {
            var kk;
            return !Rk.isStopped && !0 === (null === (kk = Dk.currentViewer) || void 0 === kk ? void 0 : kk.inPlayback)
          },
          cmd: Tk,
          dragScale: HT
        });
        var Bk, Ik, dk;
        this.freecam = bk, (0, RT.y)(bk), this.recordedOptions = function(kk, Rk) {
          const jk = yQ.Eb,
            rk = jk.map(((jk, rk) => Rk.subscribe(jk, (Rk => {
              kk.setOption(rk, Rk)
            }))));
          return {
            sendAll() {
              kk.setAllOptions(jk.map((kk => Rk.get(kk))))
            },
            stop() {
              for (const kk of rk) kk()
            }
          }
        }(Dk.recorder, kk.options), this.stops = [(0, IQ.n)((kk => {
          bk.flush();
          try {
            this.replay.beforeFrame(kk)
          } catch (Rk) {
            this.deps.reportFault("replayFrame", Rk)
          }
        })), (0, IQ.x)(((kk, Rk) => {
          try {
            this.recorder.afterFrame(), Rk && !this.drawn && (this.drawn = !0, this.recorder.viewDrawn())
          } catch (jk) {
            this.deps.reportFault("recorderFrame", jk)
          }
          try {
            Dk.afterFrame(kk)
          } catch (jk) {
            this.deps.reportFault("replayRuntime", jk)
          }
        })), GU(Dk), (Bk = kk.options, Ik = () => {
          this.recorder.gateOpened()
        }, dk = () => {
          this.recorder.gateClosed()
        }, Bk.subscribe("canRecordReplays", (() => {
          LU(Bk) ? Ik() : DU(Bk) && dk()
        }))), () => {
          this.recordedOptions.stop()
        }, EU(Dk.recorder), (0, IT.j)((kk => {
          let {
            action: Rk,
            down: jk
          } = kk;
          var rk;
          jk && (null === (rk = (0, RT.n)()) || void 0 === rk || rk.keyDown(Rk))
        }))];
        const lk = () => {
          const kk = Dk.currentViewer;
          return !0 === (null === kk || void 0 === kk ? void 0 : kk.isOpen) ? kk : null
        };
        (0, ew.g)({
          open: (kk, Rk) => this.open(kk, Rk),
          replayKey: () => {
            var kk, Rk;
            return null !== (kk = null === (Rk = lk()) || void 0 === Rk ? void 0 : Rk.id) && void 0 !== kk ? kk : null
          },
          maxBytes: IU,
          saveRefusal: () => {
            var kk, Rk;
            return null !== (kk = null === (Rk = lk()) || void 0 === Rk ? void 0 : Rk.saveRefusal) && void 0 !== kk ? kk : null
          },
          encode: () => {
            var kk, Rk;
            return null !== (kk = null === (Rk = lk()) || void 0 === Rk ? void 0 : Rk.save()) && void 0 !== kk ? kk : Promise.resolve(null)
          },
          fileHandle: () => {
            var kk, Rk;
            return null !== (kk = null === (Rk = Dk.currentViewer) || void 0 === Rk ? void 0 : Rk.fileHandle) && void 0 !== kk ? kk : null
          },
          markSaved: (kk, Rk) => {
            var jk;
            null === (jk = Dk.currentViewer) || void 0 === jk || jk.markSaved(kk, Rk)
          }
        })
      }
      netEvent(kk) {
        if ("connection" === kk.type)
          if (kk.phase === Ek.w.Activated) {
            this.activeConn = kk.conn;
            const Rk = this.deps.sessionInfo(kk.conn);
            null !== Rk && (this.runtime.activated({
              lobbyType: (0, zk.p)(Rk.lobbyName),
              gameNameWithVariation: Rk.gameNameWithVariation,
              lobbyName: Rk.lobbyName
            }), this.recordedOptions.sendAll())
          } else kk.phase !== Ek.w.Left && kk.phase !== Ek.w.Closed || kk.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
      }
      stop() {
        if (!this.stopped) {
          this.stopped = !0;
          for (const kk of this.stops) kk();
          this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, RT.t)() === this.runtime && (0, RT.A)(null), (0, RT.r)() === this.freecam && (0, RT.y)(null), (0, ew.g)(lU), null !== this.bench && window.wasmReplayBench === this.bench && (window.wasmReplayBench = void 0)
        }
      }
      async open(kk, Rk) {
        const {
          running: jk
        } = this.deps;
        if (jk.isStopped) throw new Error(Ww.b.coreStopped.text);
        if (kk.byteLength > IU) throw new Error(Ww.b.cantOpen.text);
        const rk = performance.now();
        let Yk;
        try {
          Yk = await async function(kk) {
            const Rk = await kk.loadViewer();
            return Rk.inPlayback || (0, IQ.L)().leaveGame(null), Rk
          }(this.runtime)
        } catch (Qk) {
          throw console.warn(`${UU} the replay viewer didn't load`, Qk), new Error(Ww.b.viewerLoadFailed.text)
        }
        if (jk.isStopped) throw new Error(Ww.b.coreStopped.text);
        await Yk.open(kk, Rk), (0, hw.K)(performance.now() - rk)
      }
    }
    var KU = jk(41420),
      aU = jk(41522),
      pU = jk(44125),
      zU = jk(44193),
      FU = jk(3373);

    function HU(kk) {
      if ("undefined" === typeof Worker) throw new Error("no Worker");
      const Rk = URL.createObjectURL(new Blob([kk], {
        type: "text/javascript"
      }));
      let jk;
      try {
        jk = new Worker(Rk)
      } catch (rk) {
        throw URL.revokeObjectURL(Rk), rk
      }
      return {
        worker: jk,
        stop: () => {
          jk.terminate(), URL.revokeObjectURL(Rk)
        }
      }
    }
    const ZU = new class {
        constructor() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : HU;
          this.start = kk, this.running = null, this.jobs = new Map, this.nextJob = 1, this.deadline = null
        }
        decode(kk, Rk) {
          return new Promise(((jk, rk) => {
            let Yk;
            try {
              var Qk;
              Yk = null !== (Qk = this.running) && void 0 !== Qk ? Qk : this.started()
            } catch (ck) {
              return void rk(ck)
            }
            const wk = this.nextJob++;
            this.jobs.set(wk, {
              resolve: jk,
              reject: rk
            }), this.deadline ??= setTimeout((() => {
              this.stop(new Error("no answer in 2000 ms"))
            }), 2e3);
            const Tk = kk.slice();
            Yk.worker.postMessage({
              job: wk,
              png: Tk.buffer,
              maxSide: Rk
            }, [Tk.buffer])
          }))
        }
        started() {
          const kk = this.start('"use strict"\n\nasync function greyTexels(png, maxSide) {\n\tconst bytes = new Uint8Array(png)\n\tconst view = new DataView(png)\n\tconst signature = [137, 80, 78, 71, 13, 10, 26, 10]\n\tif (bytes.length < 8 || signature.some((b, i) => bytes[i] !== b)) {\n\t\tthrow new Error("not a PNG")\n\t}\n\tlet at = 8\n\tlet width = 0\n\tlet height = 0\n\tlet depth = 0\n\tlet colour = 0\n\tlet palette = null\n\tlet ended = false\n\tconst idat = []\n\twhile (!ended && at + 12 <= bytes.length) {\n\t\tconst length = view.getUint32(at)\n\t\tconst type = String.fromCharCode(bytes[at + 4], bytes[at + 5], bytes[at + 6], bytes[at + 7])\n\t\tconst data = bytes.subarray(at + 8, at + 8 + length)\n\t\tif (data.length !== length) {\n\t\t\tthrow new Error("a PNG chunk runs past the file")\n\t\t}\n\t\tif (type === "IHDR") {\n\t\t\twidth = view.getUint32(at + 8)\n\t\t\theight = view.getUint32(at + 12)\n\t\t\tdepth = data[8]\n\t\t\tcolour = data[9]\n\t\t\t// Greyscale or indexed at 1, 2, 4 or 8 bits, deflate, adaptive filters, not interlaced\n\t\t\tif (length !== 13 || ![1, 2, 4, 8].includes(depth) || (colour !== 0 && colour !== 3) || data[10] !== 0 || data[11] !== 0 || data[12] !== 0) {\n\t\t\t\tthrow new Error("not a greyscale or grey-palette PNG of 1-8 bits, uninterlaced")\n\t\t\t}\n\t\t} else if (type === "PLTE") {\n\t\t\t// Indexed only, every entry grey (red = green = blue): a texel is its entry\'s level, the bitmap path\'s red\n\t\t\tif (colour !== 3 || length % 3 !== 0 || length / 3 > 1 << depth) {\n\t\t\t\tthrow new Error("a PNG palette that doesn\'t fit its header")\n\t\t\t}\n\t\t\tpalette = new Uint8Array(length / 3)\n\t\t\tfor (let i = 0; i < palette.length; i++) {\n\t\t\t\tif (data[i * 3] !== data[i * 3 + 1] || data[i * 3] !== data[i * 3 + 2]) {\n\t\t\t\t\tthrow new Error("a PNG palette with colour")\n\t\t\t\t}\n\t\t\t\tpalette[i] = data[i * 3]\n\t\t\t}\n\t\t} else if (type === "IDAT") {\n\t\t\tidat.push(data)\n\t\t} else if (type === "IEND") {\n\t\t\tended = true\n\t\t} else if (["tRNS", "gAMA", "iCCP", "sRGB", "cHRM", "sBIT", "cICP"].includes(type)) {\n\t\t\tthrow new Error("a PNG with " + type + ", which could change its decode")\n\t\t}\n\t\tat += 12 + length\n\t}\n\tif (!ended || width < 1 || height < 1 || width > maxSide || height > maxSide) {\n\t\tthrow new Error("a PNG of " + width + "x" + height + ", or cut short: not a face R8 texels show unscaled")\n\t}\n\tif (typeof DecompressionStream === "undefined") {\n\t\tthrow new Error("no DecompressionStream")\n\t}\n\tif (colour === 3 && palette === null) {\n\t\tthrow new Error("an indexed PNG with no palette")\n\t}\n\tconst stream = new Blob(idat).stream().pipeThrough(new DecompressionStream("deflate"))\n\tconst rows = new Uint8Array(await new Response(stream).arrayBuffer())\n\t// A row\'s bytes: its samples packed most significant first; the filters work on bytes, a byte back (all depths here)\n\tconst rowBytes = Math.ceil((width * depth) / 8)\n\tconst stride = rowBytes + 1\n\tif (rows.length !== stride * height) {\n\t\tthrow new Error("a PNG\'s image data is " + rows.length + " bytes, not " + stride * height)\n\t}\n\tconst texels = new Uint8Array(width * height)\n\tlet line = new Uint8Array(rowBytes)\n\tlet above = new Uint8Array(rowBytes)\n\tconst mask = (1 << depth) - 1\n\t// A greyscale sample\'s level: scaled to 8 bits as the PNG spec (and the bitmap path) does; 255, 85, 17 or 1 a step\n\tconst step = 255 / mask\n\tfor (let y = 0; y < height; y++) {\n\t\tconst filter = rows[y * stride]\n\t\tconst from = y * stride + 1\n\t\tfor (let x = 0; x < rowBytes; x++) {\n\t\t\tconst left = x > 0 ? line[x - 1] : 0\n\t\t\tconst up = above[x]\n\t\t\tconst upLeft = x > 0 ? above[x - 1] : 0\n\t\t\tlet predicted\n\t\t\tif (filter === 0) {\n\t\t\t\tpredicted = 0\n\t\t\t} else if (filter === 1) {\n\t\t\t\tpredicted = left\n\t\t\t} else if (filter === 2) {\n\t\t\t\tpredicted = up\n\t\t\t} else if (filter === 3) {\n\t\t\t\tpredicted = (left + up) >> 1\n\t\t\t} else if (filter === 4) {\n\t\t\t\tconst p = left + up - upLeft\n\t\t\t\tconst pa = Math.abs(p - left)\n\t\t\t\tconst pb = Math.abs(p - up)\n\t\t\t\tconst pc = Math.abs(p - upLeft)\n\t\t\t\tpredicted = pa <= pb && pa <= pc ? left : pb <= pc ? up : upLeft\n\t\t\t} else {\n\t\t\t\tthrow new Error("a PNG row filter " + filter)\n\t\t\t}\n\t\t\tline[x] = (rows[from + x] + predicted) & 255\n\t\t}\n\t\tconst to = y * width\n\t\tif (depth === 8 && colour === 0) {\n\t\t\ttexels.set(line, to)\n\t\t} else {\n\t\t\tfor (let x = 0; x < width; x++) {\n\t\t\t\tconst bit = x * depth\n\t\t\t\tconst sample = (line[bit >> 3] >> (8 - depth - (bit & 7))) & mask\n\t\t\t\tif (colour === 3) {\n\t\t\t\t\tif (sample >= palette.length) {\n\t\t\t\t\t\tthrow new Error("a PNG palette index past its palette")\n\t\t\t\t\t}\n\t\t\t\t\ttexels[to + x] = palette[sample]\n\t\t\t\t} else {\n\t\t\t\t\ttexels[to + x] = sample * step\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t\tconst swap = above\n\t\tabove = line\n\t\tline = swap\n\t}\n\treturn { width, height, texels }\n}\n\nlet queue = Promise.resolve()\nself.onmessage = (event) => {\n\tconst { job, png, maxSide } = event.data\n\tqueue = queue.then(async () => {\n\t\ttry {\n\t\t\tconst { width, height, texels } = await greyTexels(png, maxSide)\n\t\t\tself.postMessage({ job, width, height, texels }, [texels.buffer])\n\t\t} catch (error) {\n\t\t\tself.postMessage({ job, error: String(error && error.message ? error.message : error) })\n\t\t}\n\t})\n}\n');
          return kk.worker.onmessage = kk => {
            this.answered(kk.data)
          }, kk.worker.onerror = () => {
            this.stop(new Error("the R8 texels worker failed"))
          }, kk.worker.onmessageerror = () => {
            this.stop(new Error("an R8 texels answer couldn't be read"))
          }, this.running = kk, kk
        }
        answered(kk) {
          const Rk = null !== kk && void 0 !== kk ? kk : {},
            jk = "number" === typeof Rk.job ? this.jobs.get(Rk.job) : void 0;
          if (void 0 === jk) return;
          this.jobs.delete(Rk.job);
          const {
            width: rk,
            height: Yk,
            texels: Qk
          } = Rk;
          "number" === typeof rk && "number" === typeof Yk && Qk instanceof Uint8Array && Qk.length === rk * Yk && rk > 0 ? jk.resolve({
            texels: Qk,
            width: rk,
            height: Yk
          }) : jk.reject(new Error("string" === typeof Rk.error ? Rk.error : "an R8 texels answer of the wrong shape")), 0 === this.jobs.size && this.stop(null)
        }
        stop(kk) {
          const Rk = this.running;
          this.running = null, null !== this.deadline && (clearTimeout(this.deadline), this.deadline = null);
          const jk = [...this.jobs.values()];
          this.jobs.clear();
          for (const rk of jk) rk.reject(null !== kk && void 0 !== kk ? kk : new Error("the R8 texels worker stopped"));
          null === Rk || void 0 === Rk || Rk.stop()
        }
      },
      oU = {
        takes: pU.A,
        decode: (kk, Rk) => ZU.decode(kk, Rk),
        register: kk => {
          let {
            texels: Rk,
            width: jk,
            height: rk
          } = kk;
          return (0, pU.s)(Rk, jk, rk)
        }
      },
      tU = new Set;

    function XU(kk, Rk) {
      const jk = Rk instanceof Error ? Rk.message : String(Rk);
      !tU.has(jk) && tU.size < 4 && (tU.add(jk), console.warn(`skyTexels: ${kk} didn't decode to R8 texels; the stars load as bitmaps`, Rk))
    }
    const xU = [1e3, 3e3, 9e3],
      JU = 1024;
    class NU {
      constructor(kk) {
        this.host = kk, this.sets = new Map, this.table = [], this.generation = 0, this.dE = !1
      }
      onEvent(kk) {
        const Rk = function(kk) {
          if (kk.byteLength !== Ek.rd) return null;
          const Rk = new DataView(kk.buffer, kk.byteOffset, kk.byteLength);
          return {
            want: Rk.getUint16(0, !0),
            release: Rk.getUint16(2, !0)
          }
        }(kk);
        Rk && !this.dE && (Rk.release !== Ek.td && this.release(Rk.release), Rk.want !== Ek.td && this.want(Rk.want))
      }
      reset(kk) {
        if (!this.dE) {
          for (const [kk, Rk] of this.sets) "ready" === Rk.state && this.releaseAll(Rk.distinct), this.sets.delete(kk);
          this.table = kk, this.generation++
        }
      }
      dispose() {
        if (this.dE) return;
        this.dE = !0, this.generation++, this.table = [];
        const kk = [...this.sets.values()];
        this.sets.clear();
        let Rk = null;
        for (const rk of kk)
          for (const kk of "ready" === rk.state ? rk.distinct : []) try {
            this.host.i9(kk)
          } catch (jk) {
            Rk ??= {
              error: jk
            }
          }
        if (Rk) throw Rk.error
      }
      isReady(kk) {
        var Rk;
        return "ready" === (null === (Rk = this.sets.get(kk)) || void 0 === Rk ? void 0 : Rk.state)
      }
      want(kk) {
        const Rk = this.sets.get(kk);
        if ("loading" === (null === Rk || void 0 === Rk ? void 0 : Rk.state)) return Rk.wanted = !0, void this.capAnswer(kk, Rk);
        if ("ready" === (null === Rk || void 0 === Rk ? void 0 : Rk.state)) return void this.host.sendReady(fU(kk, Rk.images, Rk.size));
        const jk = this.table[kk];
        if (!jk || 1 !== jk.urls.length && jk.urls.length !== yQ.wc.CubeFaces) return this.host.sendReady(iU(kk)), void this.host.onLoadFailed(kk, "", new Error(`no image set ${kk}`));
        const rk = {
          state: "loading",
          wanted: !0
        };
        this.sets.set(kk, rk), this.load(kk, jk, rk, this.generation, 0), this.capAnswer(kk, rk)
      }
      capAnswer(kk, Rk) {
        this.host.wait(4e3, (() => {
          this.sets.get(kk) === Rk && Rk.wanted && this.host.sendReady(iU(kk))
        }))
      }
      load(kk, Rk, jk, rk, Yk) {
        const Qk = [...new Set(Rk.urls)];
        Promise.allSettled(Qk.map((kk => this.host.loadImage(kk, Rk)))).then((wk => {
          const Tk = wk.flatMap((kk => "fulfilled" === kk.status ? [kk.value] : [])),
            ck = rk === this.generation && this.sets.get(kk) === jk,
            yk = wk.findIndex((kk => "rejected" === kk.status));
          if (!ck || !jk.wanted) return this.dE ? void this.releaseAfterDispose(Tk.map(vU)) : (this.releaseAll(Tk.map(vU)), void(ck && this.sets.delete(kk)));
          yk < 0 ? this.loaded(kk, Rk, Qk, Tk) : (this.releaseAll(Tk.map(vU)), this.host.sendReady(iU(kk)), Yk < xU.length ? this.host.wait(xU[Yk], (() => {
            rk === this.generation && this.sets.get(kk) === jk && (jk.wanted ? this.load(kk, Rk, jk, rk, Yk + 1) : this.sets.delete(kk))
          })) : (this.sets.delete(kk), this.host.onLoadFailed(kk, Qk[yk], wk[yk].reason)))
        }))
      }
      loaded(kk, Rk, jk, rk) {
        const [Yk] = rk, Qk = [Yk.width, Yk.height], wk = rk.every((kk => kk.width === Qk[0] && kk.height === Qk[1])), Tk = Rk.urls.length === yQ.wc.CubeFaces;
        if (!wk || Qk[0] <= 0 || Qk[1] <= 0 || Qk[0] > 65535 || Qk[1] > 65535 || Tk && Qk[0] !== Qk[1]) {
          this.releaseAll(rk.map(vU)), this.sets.delete(kk), this.host.sendReady(iU(kk));
          const jk = rk.map((kk => `${kk.width}x${kk.height}`));
          return void this.host.onLoadFailed(kk, Rk.urls[0], new Error(`set ${kk}'s images can't make its texture: ${jk.join(", ")}`))
        }
        const ck = Rk.urls.map((kk => rk[jk.indexOf(kk)].id)),
          yk = rk.map(vU);
        this.sets.set(kk, {
          state: "ready",
          images: ck,
          distinct: yk,
          size: Qk
        }), this.host.sendReady(fU(kk, ck, Qk))
      }
      release(kk) {
        const Rk = this.sets.get(kk);
        "loading" === (null === Rk || void 0 === Rk ? void 0 : Rk.state) ? Rk.wanted = !1: "ready" === (null === Rk || void 0 === Rk ? void 0 : Rk.state) && (this.releaseAll(Rk.distinct), this.sets.delete(kk))
      }
      releaseAll(kk) {
        for (const Rk of kk) this.host.i9(Rk)
      }
      releaseAfterDispose(kk) {
        for (const Rk of kk) try {
          this.host.i9(Rk)
        } catch {}
      }
    }

    function vU(kk) {
      return kk.id
    }

    function fU(kk, Rk, jk) {
      const rk = new Uint8Array(yQ.wc.SkyImagesReadyBytes),
        Yk = new DataView(rk.buffer);
      return Yk.setUint16(0, kk, !0), Yk.setUint16(2, Rk.length, !0), Yk.setUint16(4, jk[0], !0), Yk.setUint16(6, jk[1], !0), Rk.slice(0, yQ.wc.CubeFaces).forEach(((kk, Rk) => {
        Yk.setUint32(8 + 4 * Rk, kk, !0)
      })), rk
    }

    function iU(kk) {
      const Rk = new Uint8Array(yQ.wc.SkyImagesReadyBytes),
        jk = new DataView(Rk.buffer);
      return jk.setUint16(0, kk, !0), jk.setUint16(2, yQ.wc.Failed, !0), Rk
    }
    let VU = Promise.resolve();
    async function sU(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oU;
      const {
        orientation: rk
      } = Rk;
      let Yk;
      try {
        Yk = await (0, FU.E)(kk)
      } catch (Tk) {
        throw new pU.b("fetch", kk, {
          cause: Tk
        })
      }
      if (!0 === Rk.r8 && "none" === rk && jk.takes()) {
        const Rk = await async function(kk, Rk, jk, rk) {
          let Yk;
          try {
            Yk = await rk.decode(kk, jk)
          } catch (wk) {
            return XU(Rk, wk), null
          }
          const Qk = rk.register(Yk);
          return null === Qk ? (XU(Rk, new Error("the renderer no longer takes R8 texels")), null) : {
            id: Qk,
            width: Yk.width,
            height: Yk.height
          }
        }(Yk, kk, 1024, jk);
        if (null !== Rk) return Rk
      }
      const Qk = VU.then((() => async function(kk, Rk) {
        const jk = new Blob([kk.slice()]);
        let rk = await createImageBitmap(jk, {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none",
          imageOrientation: Rk
        });
        const Yk = JU / Math.max(rk.width, rk.height);
        if (Yk < 1) {
          const kk = rk;
          try {
            rk = await createImageBitmap(kk, {
              resizeWidth: Math.max(1, Math.round(kk.width * Yk)),
              resizeHeight: Math.max(1, Math.round(kk.height * Yk)),
              resizeQuality: "high",
              premultiplyAlpha: "none",
              colorSpaceConversion: "none"
            })
          } finally {
            kk.close()
          }
        }
        return rk
      }(Yk, rk)));
      let wk;
      VU = Qk.catch((() => {}));
      try {
        wk = await Qk
      } catch (Tk) {
        throw new pU.b("decode", kk, {
          cause: Tk
        })
      }
      return {
        id: (0, pU.o)(wk),
        width: wk.width,
        height: wk.height
      }
    }
    var uU = jk(3046),
      PU = jk(38532),
      mU = (jk(993), jk(5876));
    const hU = /\/textures\/skyBoxes\/(space_blue|space_lightblue|space_red_2|space_white)\/(_[np][xyz]\.jpg)$/;

    function gU(kk) {
      return kk.map((kk => kk.replace(hU, "/textures/skyBoxes/$1/1024/$2")))
    }
    const eU = uU.h.length,
      WU = new Set([...uU.h, "earth"]);

    function OU(kk) {
      const Rk = [],
        jk = [],
        rk = (kk, rk) => {
          if ("custom" === rk.type) {
            jk.push({
              id: kk,
              kind: yQ.wc.KindCustom,
              set: Rk.length,
              earth: null
            });
            const Yk = [rk.px, rk.py, rk.pz, rk.nx, rk.ny, rk.nz];
            Rk.push({
              urls: gU(Yk),
              orientation: "none"
            })
          } else jk.push({
            id: kk,
            kind: yQ.wc.KindEarth,
            set: 0,
            earth: rk
          })
        };
      uU.h.forEach(((Rk, jk) => {
        var Yk;
        rk(jk, null !== (Yk = MU(kk[Rk])) && void 0 !== Yk ? Yk : PU.l[Rk])
      }));
      const Yk = MU(kk.earth);
      "earth" === (null === Yk || void 0 === Yk ? void 0 : Yk.type) && rk(eU, Yk);
      const Qk = new TextEncoder,
        wk = [],
        Tk = [];
      for (const [Ek, Gk] of Object.entries(kk)) {
        const kk = WU.has(Ek) ? null : MU(Gk);
        if (null === kk) continue;
        const Rk = Qk.encode(Ek);
        Rk.length > 255 ? Tk.push(`Ignoring texture pack skybox ${Ek}, whose name is over 255 bytes`) : wk.length === yQ.wc.MaxAdded ? Tk.push(`Ignoring texture pack skybox ${Ek}, past the ${yQ.wc.MaxAdded} skies a pack can add`) : (wk.push(Rk), rk(yQ.wc.AddedId, kk))
      }
      const ck = Rk.length;
      Rk.push({
        urls: PU.f.map((kk => PU.i + kk)),
        orientation: "none",
        r8: !0
      }), Rk.push({
        urls: [PU.k],
        orientation: "flipY"
      }), Rk.push({
        urls: [PU.c],
        orientation: "flipY"
      });
      const yk = yQ.wc.SkyTableHeaderBytes + jk.length * yQ.wc.SkyTableEntryBytes,
        Uk = new Uint8Array(yk + wk.reduce(((kk, Rk) => kk + 1 + Rk.length), 0)),
        Ak = new DataView(Uk.buffer);
      Ak.setUint16(0, ck, !0), Ak.setUint16(2, ck + 1, !0), Ak.setUint16(4, ck + 2, !0), Ak.setUint16(6, jk.length, !0), jk.forEach(((kk, Rk) => {
        const jk = yQ.wc.SkyTableHeaderBytes + Rk * yQ.wc.SkyTableEntryBytes;
        Ak.setUint16(jk, kk.id, !0), Ak.setUint8(jk + 2, kk.kind);
        const rk = jk + 4;
        kk.earth ? function(kk, Rk, jk) {
          const rk = kk;
          let Yk = 0,
            Qk = 0;
          for (const [wk, Tk] of kA) {
            const kk = rk[wk];
            "number" === typeof kk && Number.isFinite(kk) && (Rk.setFloat32(jk + 4 * Tk, kk, !0), Yk |= 1 << Tk)
          }
          for (const [wk, Tk, ck] of RA) {
            const kk = rk[wk];
            Array.isArray(kk) && 3 === kk.length && kk.every((kk => "number" === typeof kk && Number.isFinite(kk))) && (kk.forEach(((kk, rk) => {
              Rk.setFloat32(jk + ck + 4 * rk, kk, !0)
            })), Yk |= Tk)
          }
          jA.forEach(((kk, Qk) => {
            let [wk, Tk] = kk;
            const ck = rk[wk];
            "number" === typeof ck && Number.isFinite(ck) && (Rk.setFloat32(jk + yQ.s.CameraOffsetAt + 4 * Qk, ck, !0), Yk |= Tk)
          }));
          for (const [wk, Tk] of rA) {
            const kk = rk[wk];
            null !== kk && void 0 !== kk && (Yk |= Tk, kk && (Qk |= Tk >>> 14))
          }
          Rk.setUint32(jk + yQ.s.PresentAt, Yk, !0), Rk.setUint8(jk + yQ.s.FlagsAt, Qk)
        }(kk.earth, Ak, rk) : Ak.setUint16(rk, kk.set, !0)
      }));
      let Ck = yk;
      for (const Ek of wk) Uk[Ck] = Ek.length, Uk.set(Ek, Ck + 1), Ck += 1 + Ek.length;
      return {
        payload: Uk,
        sets: Rk,
        leftOut: Tk
      }
    }

    function MU(kk) {
      if ("object" !== typeof kk || null === kk) return null;
      const Rk = kk;
      if ("earth" === Rk.type) return kk;
      return "custom" === Rk.type && ["px", "py", "pz", "nx", "ny", "nz"].every((kk => {
        const jk = Rk[kk];
        return "string" === typeof jk && jk.length > 0
      })) ? kk : null
    }
    const kA = [
        ["inclination", yQ.s.Inclination],
        ["turbidity", yQ.s.Turbidity],
        ["luminance", yQ.s.Luminance],
        ["rayleigh", yQ.s.Rayleigh],
        ["mieCoefficient", yQ.s.MieCoefficient],
        ["mieDirectionalG", yQ.s.MieDirectionalG],
        ["distance", yQ.s.Distance],
        ["azimuth", yQ.s.Azimuth]
      ],
      RA = [
        ["sunPosition", yQ.s.SunPosition, yQ.s.SunPositionAt],
        ["up", yQ.s.Up, yQ.s.UpAt],
        ["vertexTint", yQ.s.VertexTint, yQ.s.VertexTintAt]
      ],
      jA = [
        ["xCameraOffset", yQ.s.CameraOffsetX],
        ["yCameraOffset", yQ.s.CameraOffsetY],
        ["zCameraOffset", yQ.s.CameraOffsetZ]
      ],
      rA = [
        ["useSunPosition", yQ.s.UseSunPosition],
        ["dithering", yQ.s.Dithering],
        ["infiniteDistance", yQ.s.InfiniteDistance]
      ];

    function YA(kk, Rk, jk) {
      const rk = new wA({
        writeCmd: kk,
        warn: Rk,
        followPack: QA(jk, Rk)
      });
      return rk.start(), rk
    }

    function QA(kk, Rk) {
      return jk => {
        let rk = () => {};
        const Yk = kk((kk => {
          rk(), rk = () => {}, null !== kk ? rk = kk.subscribe((kk => {
            jk(function(kk, Rk, jk) {
              if ("object" !== typeof kk || null === kk) return null;
              const rk = kk.skyBoxes;
              if ("object" !== typeof rk || null === rk) return null;
              if ("player" === Rk) return rk;
              return Object.fromEntries(Object.entries(rk).filter((kk => {
                let [Rk, rk] = kk;
                return !! function(kk) {
                  if ("object" !== typeof kk || null === kk) return !1;
                  return "earth" === kk.type || Object.entries(kk).every((kk => {
                    let [Rk, jk] = kk;
                    return "type" === Rk || ("" === (rk = jk) || null !== function(kk) {
                      var Rk, jk, rk;
                      return "string" !== typeof kk ? null : null !== (Rk = null === (jk = TA.exec(kk)) || void 0 === jk || null === (rk = jk.groups) || void 0 === rk ? void 0 : rk.base64) && void 0 !== Rk ? Rk : null
                    }(rk));
                    var rk
                  }))
                }(rk) || (jk(`Ignoring texture pack skybox ${Rk}, whose faces are not all data URLs`, null), !1)
              })))
            }(kk.pack, null === kk.gameSource ? "player" : "customGame", Rk))
          })) : jk(null)
        }));
        return () => {
          Yk(), rk()
        }
      }
    }
    class wA {
      constructor(kk) {
        var Rk, jk, rk;
        this.host = kk, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.dE = !1, this.wait = null !== (Rk = kk.wait) && void 0 !== Rk ? Rk : (kk, Rk) => {
          setTimeout(Rk, kk)
        }, this.loader = new NU({
          loadImage: null !== (jk = kk.loadImage) && void 0 !== jk ? jk : sU,
          i9: null !== (rk = kk.i9) && void 0 !== rk ? rk : pU.z,
          sendReady: kk => {
            this.queue.push({
              kind: yQ.wc.SkyImagesReady,
              payload: kk
            })
          },
          onLoadFailed: (Rk, jk, rk) => {
            kk.warn(`sky image set ${Rk} (${jk}) didn't load: the last sky stays`, rk)
          },
          wait: this.wait
        })
      }
      start() {
        this.wait(zU.c, (() => {
          null === this.written && this.write({})
        })), this.stopFollowing = this.host.followPack((kk => {
          this.write(null !== kk && void 0 !== kk ? kk : {})
        }))
      }
      onEvent(kk) {
        this.loader.onEvent(kk)
      }
      drain() {
        if (0 === this.queue.length) return;
        let kk = 0;
        for (; kk < this.queue.length && this.host.writeCmd(this.queue[kk].kind, 0, this.queue[kk].payload);) kk++;
        kk > 0 && this.queue.splice(0, kk)
      }
      dispose() {
        this.dE = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
      }
      write(kk) {
        if (this.dE) return;
        const Rk = OU(kk);
        if (!(this.written && (jk = this.written, rk = Rk, jk.payload.length === rk.payload.length && jk.payload.every(((kk, Rk) => kk === rk.payload[Rk])) && jk.sets.length === rk.sets.length && jk.sets.every(((kk, Rk) => {
            const jk = rk.sets[Rk];
            return kk.orientation === jk.orientation && kk.urls.length === jk.urls.length && kk.urls.every(((kk, Rk) => kk === jk.urls[Rk]))
          }))))) {
          var jk, rk;
          for (const kk of Rk.leftOut) this.host.warn(kk, null);
          this.written = Rk, this.loader.reset(Rk.sets), this.queue = this.queue.filter((kk => kk.kind !== yQ.wc.SkyImagesReady)), this.queue.push({
            kind: yQ.wc.SkyTable,
            payload: Rk.payload
          })
        }
      }
    }
    const TA = /^data:[\w.+/-]*;base64,(?<base64>[A-Za-z0-9+/]*={0,2})$/;
    var cA = jk(3962),
      yA = jk(3959),
      UA = jk(827),
      AA = jk(913),
      CA = jk(5822),
      EA = jk(5836),
      GA = jk(972),
      LA = jk(975),
      DA = jk(5874),
      bA = jk(5896),
      BA = jk(5912),
      IA = jk(6066),
      dA = jk(796),
      lA = jk(5731),
      SA = jk(6059),
      qA = jk(1032),
      nA = jk(5713),
      KA = jk(5907),
      aA = jk(41807),
      pA = jk(41758),
      zA = jk(1807);
    class FA {
      constructor() {
        this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, BT.l)(JQ.F, (kk => {
          this.onReply((0, bT.e)(JQ.F, kk), performance.now())
        }))
      }
      onFrame(kk, Rk) {
        null === this.id ? this.id = kk : kk !== this.id && (this.id = kk, this.sentMs = document.hidden ? null : Rk)
      }
      onVisibilityChange() {
        this.sentMs = null
      }
      onReply(kk, Rk) {
        kk === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(Rk - this.sentMs), (0, zA.j)(this.roundTripMs, Rk), this.sentMs = null)
      }
      take() {
        const kk = this.roundTripMs;
        return this.roundTripMs = null, kk
      }
      stop() {
        this.stopReplies()
      }
    }
    class HA {
      constructor() {
        this.sampled = 0, this.timed = 0, this.frameUs = 0, this.primed = !1, this.windowTimed = 0, this.windowUs = 0
      }
      onFrame(kk, Rk, jk, rk) {
        const Yk = kk - this.sampled >>> 0,
          Qk = Rk - this.timed >>> 0,
          wk = jk - this.frameUs >>> 0,
          Tk = this.primed;
        return this.sampled = kk, this.timed = Rk, this.frameUs = jk, this.primed = !0, !(!Tk || Yk > 64 || Qk > 64) && (rk && wk <= 1e6 * Qk && (this.windowTimed += Qk, this.windowUs += wk), rk && Yk > 0)
      }
      reset() {}
      snapshotAndReset() {
        const kk = this.windowTimed > 0 ? this.windowUs / this.windowTimed / 1e3 : null;
        return this.windowTimed = 0, this.windowUs = 0, {
          passMs: kk,
          submitToDoneMs: null
        }
      }
    }
    const ZA = {
      lagP50Ms: null,
      lagP90Ms: null,
      heldShare: null
    };
    class oA {
      constructor() {
        this.samples = new Float64Array(4096), this.count = 0
      }
      add(kk, Rk) {
        const jk = Math.min(4096, this.count + Rk);
        this.samples.fill(kk, this.count, jk), this.count = jk
      }
      clear() {
        this.count = 0
      }
      take() {
        const kk = this.count;
        if (this.count = 0, kk < 30) return {
          lagP50Ms: null,
          lagP90Ms: null
        };
        const Rk = this.samples.subarray(0, kk).sort(),
          jk = jk => Rk[Math.min(kk - 1, Math.floor(jk * kk))];
        return {
          lagP50Ms: jk(.5),
          lagP90Ms: jk(.9)
        }
      }
    }
    class tA {
      constructor() {
        this.held = 0, this.drawn = 0
      }
      add(kk) {
        "held" === kk ? this.held++ : this.drawn++
      }
      clear() {
        this.held = 0, this.drawn = 0
      }
      take() {
        const kk = this.held + this.drawn,
          Rk = kk >= 60 ? this.held / kk : null;
        return this.clear(), Rk
      }
    }
    class XA {
      constructor() {
        this.word = 0, this.lagUs = 0, this.primed = !1, this.lags = new oA, this.frames = new tA
      }
      onFrame(kk, Rk, jk) {
        const rk = kk.headerWord(yQ.K.Pacing),
          Yk = kk.headerWord(yQ.K.PacingLagUs),
          Qk = (rk >>> yQ.eb.LagsShift) - (this.word >>> yQ.eb.LagsShift) & yQ.eb.CountMask,
          wk = Qk > 0 ? (Yk - this.lagUs >>> 0) / Qk / 1e3 : 0,
          Tk = this.primed && Qk <= 64 && wk <= 6e4;
        this.word = rk, this.lagUs = Yk, this.primed = !0, Rk && this.atDefault() && (Tk && Qk > 0 && this.lags.add(wk, Qk), "paced" === jk ? this.frames.add("held") : "drawn" === jk && this.frames.add("drawn"))
      }
      onPeekHeld(kk) {
        kk && this.primed && this.atDefault() && this.frames.add("held")
      }
      atDefault() {
        return 0 !== (this.word & yQ.eb.Defaulted)
      }
      onJoin() {
        this.lags.clear(), this.frames.clear()
      }
      snapshotAndReset(kk) {
        return kk ? {
          ...this.lags.take(),
          heldShare: this.frames.take()
        } : (this.lags.clear(), this.frames.clear(), ZA)
      }
    }
    var xA = jk(5861),
      JA = jk(5819),
      NA = jk(1671),
      vA = jk(2194),
      fA = jk(7795),
      iA = jk(44262);
    const VA = {
      webgpu: "webgpu",
      webgl: "webgl2",
      webgl1: "webgl1"
    };
    class sA {
      constructor(kk) {
        this.deps = kk, this.hiddenAtMs = -1, this.hiddenFromStart = void 0, this.menuSeen = !1, this.sent = 0, this.show = null, this.shows = 0, this.hiddenAtMs = kk.startedHiddenAtMs, this.hiddenFromStart = kk.startedHiddenAtMs >= 0
      }
      visibilityChanged(kk, Rk) {
        if (kk) return this.end(Rk, !0), this.hiddenAtMs = Rk, void(this.hiddenFromStart = !1);
        if (this.hiddenAtMs < 0) return;
        const jk = Rk - this.hiddenAtMs,
          rk = this.hiddenFromStart,
          Yk = rk ? iA.g : this.deps.hideCauses.causeAt(this.hiddenAtMs);
        this.hiddenAtMs = -1, this.hiddenFromStart = !1, this.shows = Math.min(this.shows + 1, 5), this.deps.hideCauses.shown(Rk);
        const Qk = this.deps.menuOpen(),
          wk = Qk && !this.menuSeen;
        this.menuSeen ||= Qk, !this.deps.sampled || jk < 1e3 || this.sent >= 5 || (this.show = {
          showMs: Rk,
          hiddenMs: jk,
          showIndex: this.shows,
          hideCause: Yk,
          startedHidden: rk,
          menuOpen: Qk,
          firstMenuShow: wk,
          inGame: this.deps.inGame(),
          lossesAtShow: this.deps.renderLosses(),
          longFrames: this.deps.longFrames(),
          firstRafMs: -1,
          lastRafMs: -1,
          firstGapMs: -1,
          longestGapMs: -1,
          coreRenderUs: -1,
          frameSkipped: !1
        })
      }
      animationFrame(kk) {
        this.deps.sampled && !this.menuSeen && (this.menuSeen = this.deps.menuOpen());
        const Rk = this.show;
        if (null !== Rk) {
          if (Rk.firstRafMs < 0) Rk.firstRafMs = kk;
          else {
            const jk = kk - Rk.lastRafMs;
            Rk.firstGapMs < 0 && (Rk.firstGapMs = jk), Rk.longestGapMs = Math.max(Rk.longestGapMs, jk)
          }
          Rk.lastRafMs = kk, kk - Rk.showMs >= 2e3 && this.end(kk, !1)
        }
      }
      frameRan(kk, Rk) {
        const jk = this.show;
        null !== jk && ("skipped" === Rk ? jk.frameSkipped = !0 : (0, fA.b)(Rk) && jk.coreRenderUs < 0 && (jk.coreRenderUs = kk.headerWord(yQ.K.RenderUs)))
      }
      stop() {
        var kk, Rk;
        null === (kk = this.show) || void 0 === kk || null === (Rk = kk.longFrames) || void 0 === Rk || Rk.stop(), this.show = null, this.deps.hideCauses.stop()
      }
      end(kk, Rk) {
        const jk = this.show;
        if (null === jk) return;
        this.show = null, this.sent++;
        const rk = {
          hidden_ms: Math.round(jk.hiddenMs),
          window_ms: Math.round(kk - jk.showMs),
          show_index: jk.showIndex
        };
        Number.isNaN(jk.hideCause.blurToHideMs) || (rk.blur_to_hide_ms = Math.round(jk.hideCause.blurToHideMs)), Number.isNaN(jk.hideCause.lockLossToHideMs) || (rk.lock_loss_to_hide_ms = Math.round(jk.hideCause.lockLossToHideMs)), jk.firstRafMs >= 0 && (rk.show_to_first_raf_ms = Math.round(Math.max(0, jk.firstRafMs - jk.showMs))), jk.firstGapMs >= 0 && (rk.first_gap_ms = Math.round(jk.firstGapMs), rk.longest_gap_2s_ms = Math.round(jk.longestGapMs)), null !== jk.longFrames && (rk.loaf_blocking_2s_ms = Math.round(jk.longFrames.blockingBetween(jk.showMs, Math.min(kk, jk.showMs + 2e3))), jk.longFrames.stop()), jk.coreRenderUs >= 0 && (rk.core_render_us = jk.coreRenderUs), this.deps.send({
          values: rk,
          context: {
            client: "wasm",
            renderer: VA[this.deps.backend],
            device_lost: String(this.deps.renderLosses() !== jk.lossesAtShow),
            frame_skipped: String(jk.frameSkipped),
            menu_open_at_show: String(jk.menuOpen),
            first_menu_show_this_page: String(jk.firstMenuShow),
            in_game: String(jk.inGame),
            rehid: String(Rk),
            started_hidden: String(jk.startedHidden),
            hide_reason: jk.hideCause.reason
          }
        })
      }
    }

    function uA() {
      var kk, Rk;
      if ("undefined" === typeof PerformanceObserver || null === (kk = null === (Rk = PerformanceObserver.supportedEntryTypes) || void 0 === Rk ? void 0 : Rk.includes("long-animation-frame")) || void 0 === kk || !kk) return null;
      const jk = [],
        rk = kk => {
          jk.push(...kk)
        },
        Yk = new PerformanceObserver((kk => {
          rk(kk.getEntries())
        }));
      return Yk.observe({
        type: "long-animation-frame"
      }), {
        blockingBetween(kk, Rk) {
          rk(Yk.takeRecords());
          let Qk = 0;
          for (const rk of jk) rk.startTime + rk.duration > kk && rk.startTime < Rk && (Qk += rk.blockingDuration);
          return Qk
        },
        stop() {
          Yk.disconnect()
        }
      }
    }
    var PA = jk(39016),
      mA = jk(44068),
      hA = jk(39010),
      gA = jk(5845),
      eA = jk(5884);
    const WA = {
      none: !0,
      compatibility_mode: !0,
      not_requested: !1,
      webgl_holdback: !1,
      off_after_loss: !1,
      old_intel_driver: !1,
      old_intel_selftest: !0,
      intel_gen9: !1,
      gpu_class_webgl: !1,
      gpu_wasm_arm: !1,
      safari_26: !1,
      safari_27: !1,
      ios_27: !1,
      few_wasm_memories: !1,
      firefox_148: !1,
      win_old_chromium: !1,
      no_webgpu_api: !1,
      no_adapter: !0,
      compatibility_held: !0,
      software_adapter: !0,
      adapter_error: !0,
      load_failed: !0,
      start_no_adapter: !0,
      device_failed: !0,
      start_failed: !0,
      _unloaded: null
    };

    function OA(kk) {
      return new MA(kk)
    }
    class MA {
      constructor(kk) {
        this.shell = kk, this.tracker = new EA.b, this.gpu = new HA, this.pacing = new XA, this.flushTimer = void 0, this.firstFlushPoll = null, this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.spotFramesAtLastFlush = null, this.unsentPage = null, this.game = null, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.fpsOverTime = null, this.firstSpanFps = null, this.initialFps = null, this.ping = new FA, this.pacedCpuMs = 0, this.sendsStartMs = -1, this.sendsEndMs = -1, this.frameDebug = null, this.mainStall = new xA.e(this.tracker, ((kk, Rk, jk, rk) => {
          this.shell.mainStalled(kk, Rk, jk, rk)
        }), (kk => this.shell.BX(kk))), this.showFrames = void 0, this.pollFirstFlush = () => {
          this.followGame() && this.shell.canSend() && (this.hasFlushedSinceConnect || (this.flush(), this.hasFlushedSinceConnect = !0), this.stopFirstFlushPoll())
        }, this.onVisibility = kk => {
          this.tracker.onVisibilityChange(), this.ping.onVisibilityChange(), this.mainStall.reset(), !document.hidden && this.fpsSpanStartMs >= 0 && (this.fpsFrames = 0, this.fpsSpanStartMs = performance.now()), this.showFrames.visibilityChanged(document.hidden, kk.timeStamp)
        }, this.onBeforeUnload = () => {
          this.mainStall.unloading()
        }, this.showFrames = function(kk) {
          const Rk = NA.thisPageLoadSampled;
          let jk = 0;
          Rk && "webgpu" !== kk.backend && kk.canvas.addEventListener("webglcontextlost", (() => {
            jk++
          }));
          const rk = new iA.c,
            Yk = new sA({
              sampled: Rk,
              backend: kk.backend,
              menuOpen: vA.w,
              inGame: () => kk.inGame(),
              renderLosses: () => jk + qA.I.inPage(),
              startedHiddenAtMs: document.hidden ? performance.now() : -1,
              longFrames: uA,
              hideCauses: rk,
              send: kk => {
                let {
                  values: Rk,
                  context: jk
                } = kk;
                (0, NA.logClientMeasurement)("tab_show_frames", Rk, jk)
              }
            });
          return Rk && rk.listen(), Yk
        }(kk), (0, PA.c)(kk.backend, kk.canvas, kk.adapterVendor), this.tracker.start((() => !kk.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, gA.e)("wasm", (() => {
          const {
            n: Rk,
            sampleCount: jk
          } = (0, mA.g)();
          return `${kk.backend}, quality steps aim at up to ${eA.b.target.maxFps} fps, pixel n ${Rk}, msaa ${jk}`
        }), (Rk => {
          Rk.setLoadCounts(kk.readLoadCounts), this.frameDebug = Rk
        })), this.flushTimer = setInterval((() => {
          this.flush(), this.fpsOverTime = null, this.initialFps = null
        }), 1e4), this.armFirstFlushPoll()
      }
      animationFrame(kk) {
        var Rk;
        this.mainStall.animationFrame(), this.showFrames.animationFrame(kk), this.tracker.onAnimationFrame(kk), null === (Rk = this.frameDebug) || void 0 === Rk || Rk.animationFrame()
      }
      sendsWent(kk, Rk, jk) {
        this.ping.onFrame(kk.headerWord(yQ.K.PingSent), Rk), this.sendsStartMs = Rk, this.sendsEndMs = jk
      }
      frameRan(kk, Rk, jk, rk) {
        var Yk;
        this.ping.onFrame(kk.headerWord(yQ.K.PingSent), jk);
        const Qk = this.tracker;
        this.pacing.onFrame(kk, Qk.isSampling(), rk);
        const wk = kk.headerWord(yQ.K.TickUs) / 1e3 + (0, IQ.M)();
        var Tk;
        (Qk.xI(wk), this.showFrames.frameRan(kk, rk), null === (Yk = this.frameDebug) || void 0 === Yk || Yk.wasmFrame(kk, Rk, jk, rk, Qk.isSampling(), wk), null !== this.game) && (null === (Tk = this.frameDebug) || void 0 === Tk || Tk.inGame());
        const ck = this.sendsStartMs >= Rk ? this.sendsEndMs - this.sendsStartMs : 0,
          yk = Math.max(0, jk - Rk - wk - ck);
        if ("drawn" !== rk) return void("paced" === rk ? (this.pacedCpuMs += yk, this.mainStall.paced()) : "skipped" === rk && this.mainStall.reset());
        this.followGame(), this.mainStall.drawn(Rk), Qk.onFrameStart(Rk);
        this.gpu.onFrame(kk.headerWord(yQ.K.GpuSampled), kk.headerWord(yQ.K.GpuTimed), kk.headerWord(yQ.K.GpuFrameUs), Qk.isSampling()) && Qk.onGpuSampleStarted(), Qk.onFrameCpu(yk + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(Rk)
      }
      framePaced() {
        var kk;
        this.pacing.onPeekHeld(this.tracker.isSampling()), this.mainStall.paced(), null === (kk = this.frameDebug) || void 0 === kk || kk.wasmPeekPaced(this.tracker.isSampling())
      }
      joinChanged() {
        this.armFirstFlushPoll()
      }
      stop() {
        clearInterval(this.flushTimer), this.stopFirstFlushPoll(), document.removeEventListener("visibilitychange", this.onVisibility), window.removeEventListener("beforeunload", this.onBeforeUnload), this.mainStall.stop(), this.showFrames.stop(), this.ping.stop(), this.tracker.limiterTelemetry.stop()
      }
      followGame() {
        const kk = this.shell.joinedGame();
        if (kk !== this.game) {
          const jk = null === this.game;
          var Rk;
          if (this.game = kk, null !== kk) null === (Rk = this.frameDebug) || void 0 === Rk || Rk.joined();
          this.tracker.snapshotAndReset(), this.pacing.onJoin(), this.hasFlushedSinceConnect = !1, this.armFirstFlushPoll(), this.inGameAtLastFlush = !1, this.fpsSpanStartMs = -1, this.fpsFrames = 0, this.pacedCpuMs = 0, this.firstSpanFps = null, this.fpsOverTime = null, this.initialFps = null, jk ? this.mainStall.newGame() : this.mainStall.reset()
        }
        return null !== kk
      }
      armFirstFlushPoll() {
        this.firstFlushPoll ??= setInterval(this.pollFirstFlush, 250)
      }
      stopFirstFlushPoll() {
        null !== this.firstFlushPoll && (clearInterval(this.firstFlushPoll), this.firstFlushPoll = null)
      }
      countFpsFrame(kk) {
        if (this.fpsSpanStartMs < 0) {
          if (!this.shell.inGame()) return;
          this.fpsSpanStartMs = kk
        }
        this.fpsFrames++;
        const Rk = kk - this.fpsSpanStartMs;
        if (!(Rk < BA.c)) {
          if (!document.hidden) {
            const jk = 1e3 * this.fpsFrames / Rk;
            this.firstSpanFps ??= jk, this.initialFps = this.firstSpanFps, this.fpsOverTime = jk, (0, zA.i)(jk, kk)
          }
          this.fpsFrames = 0, this.fpsSpanStartMs = kk
        }
      }
      flush() {
        const kk = this.followGame(),
          {
            cpuFrameMs: Rk,
            refreshHz: jk,
            cpuBottleneck: rk,
            frameIntervalCv: Yk,
            ...Qk
          } = this.tracker.snapshotAndReset(),
          wk = this.shell.inGame(),
          Tk = wk && this.inGameAtLastFlush,
          ck = Tk ? Qk : (0, CA.f)(Qk),
          yk = this.pacing.snapshotAndReset(Tk),
          Uk = (0, JA.k)();
        this.inGameAtLastFlush = wk, this.pendingLightFailures += this.shell.takeFailedMeshJobs();
        const Ak = this.shell.shaderPackSpotFrames(),
          Ck = this.spotFramesAtLastFlush,
          Gk = null !== Ak && null !== Ck && Ak !== Ck && Ak > 0;
        if (this.spotFramesAtLastFlush = Ak, !kk || !this.shell.canSend()) return;
        const Dk = performance.now(),
          bk = (0, bA.w)((0, bA.u)(Dk), this.unsentPage),
          Bk = function(kk, Rk, jk, rk, Yk, Qk, wk, Tk) {
            var ck, yk, Uk, Ak, Ck;
            let Ek = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              Gk = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : JA.i;
            const Lk = {},
              {
                canvas: Dk
              } = kk,
              bk = (0, DA.i)({
                refreshHz: Rk.refreshHz,
                msaa: kk.msaa(),
                autoMsaaOff: (0, hA.d)()
              });
            for (const Bk of (0, yA.e)()) {
              const Ik = Bk.name;
              let dk;
              if ((0, UA.Mb)(Ik)) dk = (0, bA.c)(Ik);
              else if ((0, bA.h)(Ik)) dk = Tk[Ik];
              else if ((0, DA.j)(Ik)) dk = bk[Ik];
              else switch (Ik) {
                case "fps":
                  dk = rk;
                  break;
                case "Yc":
                  dk = Yk;
                  break;
                case "Uc":
                  dk = (0, mU.x)((0, mA.g)().n);
                  break;
                case "Ac":
                  dk = Math.max(Dk.width, Dk.height);
                  break;
                case "Cc":
                  dk = Math.min(Dk.width, Dk.height);
                  break;
                case "Ec":
                  dk = navigator.hardwareConcurrency || null;
                  break;
                case "Gc":
                  dk = (0, nT.getWebGpuSupported)();
                  break;
                case "Lc":
                  dk = null === kk.fallbackReason ? null : WA[kk.fallbackReason];
                  break;
                case "Dc":
                  dk = Rk.cpuFrameMs;
                  break;
                case "bc":
                  dk = Rk.refreshHz;
                  break;
                case "Bc":
                  dk = Rk.cpuBottleneck;
                  break;
                case "Ic":
                  dk = Rk.frameIntervalCv;
                  break;
                case "dc":
                  dk = Rk.frameMs;
                  break;
                case "lc":
                  dk = Rk.tickMs;
                  break;
                case "Fc":
                  dk = Rk.mainBusyShare;
                  break;
                case "Hc":
                  dk = Rk.mainProbeDelayMs;
                  break;
                case "Sc":
                  dk = Rk.longAnimationFramesPerMin;
                  break;
                case "qc":
                  dk = Rk.longAnimationFrameTimeShare;
                  break;
                case "nc":
                  dk = Rk.longAnimationFrameScriptShare;
                  break;
                case "Kc":
                  dk = Rk.framesOver50msPerMin;
                  break;
                case "zc":
                  dk = Rk.framesOver100msPerMin;
                  break;
                case "Zc":
                  dk = Rk.gpuPassMs;
                  break;
                case "oc":
                  dk = Rk.gpuSubmitToDoneMs;
                  break;
                case "tc":
                  dk = jk.lagP50Ms;
                  break;
                case "Xc":
                  dk = jk.lagP90Ms;
                  break;
                case "xc":
                  dk = jk.heldShare;
                  break;
                case "Wc":
                  dk = (0, cA.k)(Qk);
                  break;
                case "yc":
                  dk = wk;
                  break;
                case "Jc":
                case "Nc":
                case "vc":
                case "fc":
                case "Vc":
                case "sc":
                case "uc":
                case "Pc":
                case "mc":
                case "hc":
                case "gc":
                case "Oc":
                case "Mc":
                case "ky":
                case "Ry":
                  dk = null;
                  break;
                case "jy":
                  dk = Gk.wearers;
                  break;
                case "ny":
                  dk = (0, nT.getPlatformType)();
                  break;
                case "Ky":
                  dk = (0, nT.getGpuVendor)();
                  break;
                case "py":
                  dk = aA.e[kk.backend];
                  break;
                case "zy":
                  dk = (0, dA.b)();
                  break;
                case "Fy":
                  dk = (0, nT.getOperatingSystem)();
                  break;
                case "Hy":
                  dk = (0, nT.getTrafficSource)();
                  break;
                case "Zy":
                  dk = null !== (ck = Oj.c.get("gameEntrySource")) && void 0 !== ck ? ck : AA.k;
                  break;
                case "oy":
                  dk = null !== (yk = Rk.frameLimiter) && void 0 !== yk ? yk : AA.k;
                  break;
                case "ty":
                  dk = (0, GA.h)();
                  break;
                case "Xy":
                  dk = null !== (Uk = (0, LA.f)()) && void 0 !== Uk ? Uk : AA.k;
                  break;
                case "xy":
                  dk = (0, GA.c)(Dk.width, Dk.height);
                  break;
                case "Jy":
                  dk = (0, yA.h)(-(new Date).getTimezoneOffset());
                  break;
                case "hy":
                  dk = null !== (Ak = kk.fallbackReason) && void 0 !== Ak ? Ak : AA.k;
                  break;
                case "Wy":
                  dk = "ready";
                  break;
                case "Oy":
                  dk = (0, nT.getSoftwareRenderer)();
                  break;
                case "vy":
                  dk = (0, lA.d)();
                  break;
                case "iy":
                  dk = (0, SA.f)().replayState;
                  break;
                case "Vy":
                  dk = (0, SA.f)().replaySelection;
                  break;
                case "uy":
                  dk = null !== kk.shaderPackReach() ? "true" : "false";
                  break;
                case "Py":
                  dk = nA.shaderPackPage.presetLabel(null !== kk.shaderPackReach());
                  break;
                case "my": {
                  const Rk = kk.shaderPackImpl();
                  dk = null === Rk ? "none" : (0, pA.g)(Rk, Ek);
                  break
                }
                case "My":
                  dk = null !== (Ck = kk.shaderPackReach()) && void 0 !== Ck && Ck.sceneDepth ? "true" : "false";
                  break;
                case "kU": {
                  const Rk = kk.shaderPackReach();
                  dk = null !== Rk && void 0 !== Rk && Rk.sunShadow ? "all" : null !== Rk && void 0 !== Rk && Rk.airShadow ? "air" : "none";
                  break
                }
                case "RU":
                  dk = (0, KA.e)();
                  break;
                case "jU":
                  dk = qA.H;
                  break;
                case "yU":
                  dk = (0, bA.j)();
                  break;
                case "UU":
                  dk = IA.e;
                  break;
                case "AU":
                  dk = Gk.shownBand;
                  break;
                case "CU":
                  dk = Gk.nearBand;
                  break;
                case "Ny": {
                  const Rk = kk.ZH();
                  dk = null === Rk ? AA.k : String(Rk);
                  break
                }
                case "gy":
                case "ey":
                  dk = AA.k;
                  break;
                default:
                  throw new Error(`Unhandled field name: ${Ik}`)
              }
              if (void 0 === dk) throw new Error(`Metric ${Ik} has no value`);
              Lk[Ik] = dk
            }
            return Lk
          }(this.shell, {
            cpuFrameMs: Rk,
            refreshHz: jk,
            cpuBottleneck: rk,
            frameIntervalCv: Yk,
            ...ck
          }, yk, this.fpsOverTime, this.initialFps, this.pendingLightFailures, this.ping.take(), bk, Gk, Uk);
        if (Ik = this.shell.writeCmd, dk = Ek.nd, lk = function(kk) {
            const Rk = (0, Sj.f)((0, yY.f)(kk)),
              jk = new Uint8Array(Lk.qe.BYTES + Rk.length);
            return new DataView(jk.buffer).setUint16(0, yY.c.AnalyticsUpdate, !0), jk.set(Rk, Lk.qe.BYTES), jk
          }(Bk), (0, TY.b)(), !Ik(Lk.k.Send, dk, lk)) return this.unsentPage = bk, void(0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"));
        var Ik, dk, lk;
        this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, cA.h), (0, bA.q)(Bk, "wasm", Dk)
      }
    }
    var kC = jk(62),
      RC = jk(1888),
      jC = jk(1922),
      rC = jk(1249),
      YC = jk(835),
      QC = jk(42216),
      wC = jk(7683);
    const TC = new Set(["forward", "backward", "left", "right"].flatMap((kk => kC.k[kk]))),
      cC = new Set(["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"]);
    class yC {
      constructor(kk) {
        this.deps = kk, this.held = new Set, this.keys = new Set, this.since = null, this.maxSpeed = 0, this.padInHold = !1, this.padHolds = 0, this.stillHolds = 0, this.reported = !1
      }
      get timing() {
        return null !== this.since
      }
      get done() {
        return this.reported
      }
      keyDown(kk, Rk, jk) {
        const rk = UC(kk, Rk);
        !this.reported && null !== rk && this.deps.inTouchLayout() && (this.held.add(rk), this.keys.add(`${kk||"none"}/${Rk}`), this.since ??= jk)
      }
      keyUp(kk, Rk) {
        const jk = UC(kk, Rk);
        null !== jk && this.held.delete(jk), 0 === this.held.size && this.endHold()
      }
      releaseAll() {
        this.held.clear(), this.endHold()
      }
      endHold() {
        this.since = null, this.maxSpeed = 0, this.padInHold = !1
      }
      sample(kk) {
        if (this.reported || null === this.since) return;
        const Rk = this.deps.inTouchLayout() && !this.deps.joystickPushed() ? this.deps.speed() : null;
        if (null === Rk) return void this.releaseAll();
        if (kk - this.since >= 500 && (this.maxSpeed = Math.max(this.maxSpeed, Rk)), this.padInHold ||= this.deps.padActive(), kk - this.since < 1500) return;
        const jk = this.maxSpeed > .5;
        this.padInHold && this.padHolds++, jk || this.stillHolds++, (jk || this.stillHolds >= 3) && (this.reported = !0, this.deps.lA({
          moved: jk,
          keys: [...this.keys].join(","),
          holds: this.stillHolds + (jk ? 1 : 0),
          maxSpeed: this.maxSpeed,
          padHolds: this.padHolds
        })), this.releaseAll()
      }
    }

    function UC(kk, Rk) {
      if ("" !== kk) return TC.has(kk) ? kk : null;
      const jk = Rk.toLowerCase();
      return cC.has(jk) ? jk : null
    }

    function AC() {
      const kk = [..."function" === typeof navigator.getGamepads ? navigator.getGamepads() : []].flatMap((kk => kk ? [kk.id.slice(0, 60)] : []));
      return kk.length > 0 ? kk.join(" | ") : "none"
    }

    function CC(kk) {
      const Rk = kk.moved ? "touch layout walk keys moved" : "touch layout walk keys still";
      (0, NA.logClientLineFromEveryPage)(Rk, {
        ...(0, rC.d)(),
        client: "wasm",
        keys: kk.keys.slice(0, 120),
        holds: String(kk.holds),
        max_speed: kk.maxSpeed.toFixed(2),
        active_device: Oj.c.get("activeInputDevice"),
        pads: AC().slice(0, 160),
        pad_holds: String(kk.padHolds),
        focused: String(document.hasFocus()),
        site: YC.siteUsed,
        mobile: String((0, nT.isMobile)()),
        zy: (0, dA.b)(),
        android: String((0, jC.b)(navigator.userAgent, navigator.platform)),
        android_webview: String((0, jC.j)(navigator.userAgent))
      })
    }

    function EC(kk) {
      const Rk = new yC({
        speed: () => function(kk) {
          if (null === kk || void 0 === kk || !kk.isCoreRunning || !kk.localPlayerAlive()) return null;
          const Rk = kk.api.apiView;
          return Math.hypot(Lk.s.localVel(Rk, 0, 0), Lk.s.localVel(Rk, 0, 2))
        }(kk()),
        inTouchLayout: () => Oj.c.get("isTouchScreen") && "inGame" === Oj.c.get("gameState") && !(0, vA.w)(),
        joystickPushed: QC.c,
        padActive: RC.l,
        lA: CC
      });
      let jk = 0;
      const rk = () => {
          window.clearInterval(jk), jk = 0
        },
        Yk = kk => {
          kk.repeat || (0, wC.d)(kk.target) || (Rk.keyDown(kk.code, kk.key, performance.now()), Rk.timing && 0 === jk && (jk = window.setInterval((() => {
            Rk.sample(performance.now()), Rk.done ? Tk() : Rk.timing || rk()
          }), 100)))
        },
        Qk = kk => {
          Rk.keyUp(kk.code, kk.key)
        },
        wk = () => {
          Rk.releaseAll()
        };
      window.addEventListener("keydown", Yk, {
        capture: !0,
        passive: !0
      }), window.addEventListener("keyup", Qk, {
        capture: !0,
        passive: !0
      }), window.addEventListener("blur", wk);
      const Tk = () => {
        rk(), window.removeEventListener("keydown", Yk, {
          capture: !0
        }), window.removeEventListener("keyup", Qk, {
          capture: !0
        }), window.removeEventListener("blur", wk)
      };
      return Tk
    }
    var GC = jk(45395);

    function LC(kk, Rk, jk) {
      const rk = new Map;
      return function(kk, Rk, jk) {
        var rk, Yk, Qk, wk, Tk, ck, yk;
        const Uk = (0, GC.b)(kk, Rk, jk[0], jk[1], jk[2]),
          Ak = Uk ? null !== (rk = Uk.textCell) && void 0 !== rk ? rk : Uk.rect.anchor : jk,
          Ck = Rk(Ak[0], Ak[1], Ak[2]);
        return {
          pos: [jk[0], jk[1], jk[2]],
          noticeboardSpan: Uk && {
            width: Uk.rect.width,
            height: Uk.rect.height
          },
          text: null !== (Yk = null === Ck || void 0 === Ck || null === (Qk = Ck.persisted) || void 0 === Qk || null === (wk = Qk.shared) || void 0 === wk ? void 0 : wk.text) && void 0 !== Yk ? Yk : "",
          textSize: null !== (Tk = null === Ck || void 0 === Ck || null === (ck = Ck.persisted) || void 0 === ck || null === (yk = ck.shared) || void 0 === yk ? void 0 : yk.textSize) && void 0 !== Tk ? Tk : null
        }
      }(((kk, jk, rk) => Rk.wT(kk, jk, rk)), ((Rk, jk, Yk) => {
        const Qk = `${Rk},${jk},${Yk}`;
        return rk.has(Qk) || rk.set(Qk, (0, Wr.c)(kk, Rk, jk, Yk)), rk.get(Qk)
      }), jk)
    }

    function DC(kk) {
      if (kk === Zw.b) return 0;
      const Rk = (0, xw.d)(kk);
      if (void 0 !== Rk && Rk <= BQ.MAX_BLOCK_ID) return Rk;
      const jk = (0, xw.d)(kk.split("|")[0]);
      if (void 0 !== jk && jk <= BQ.MAX_BLOCK_ID && (0, BQ.rootMetaDescOf)(jk) === kk) return jk;
      throw new Error(`Invalid block name. You sent ${kk}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
    }
    var bC = jk(44058);

    function BC(kk) {
      const Rk = null !== kk && 0 !== (Lk.s.playerFlags(kk.api.apiView, 0) & Lk.$d.CursorAim);
      Rk !== (0, bC.l)() && (0, bC.K)(Rk, null !== kk)
    }

    function IC(kk) {
      return (0, xQ.d)(JQ.z, kk)
    }
    var dC = jk(44272);
    const lC = new class {
      constructor(kk) {
        this.importGame = kk, this.loads = new Map, this.loaded = new Map
      }
      load(kk) {
        const Rk = (0, Qk.Tb)(kk);
        if (!wk.has(Rk)) return Promise.resolve(void 0);
        let jk = this.loads.get(Rk);
        return jk || (jk = this.importGame(Rk).then((kk => {
          const jk = kk.default;
          if ("function" !== typeof jk) throw new Error(`${Rk}'s client code has no default-exported factory`);
          return this.loaded.set(Rk, jk), jk
        })).catch((kk => {
          throw this.loads.delete(Rk), kk
        })), this.loads.set(Rk, jk)), jk
      }
      loadedFactory(kk) {
        const Rk = (0, Qk.Tb)(kk);
        if (!wk.has(Rk)) return;
        const jk = this.loaded.get(Rk);
        if (!jk) throw new Error(`${Rk}'s client code started before it loaded`);
        return jk
      }
    }((kk => jk(55203)(`./${kk}/${kk}Client`)));
    let SC = null,
      qC = null;
    async function nC(kk) {
      SC ??= Promise.all([jk.e(365), jk.e(133), jk.e(37)]).then((() => jk(66152))).then((kk => {
        qC = kk.createDefaultClientPlugins
      }), (kk => {
        throw SC = null, kk
      })), await Promise.all([lC.load(kk), SC])
    }

    function KC(kk) {
      kk.load(new hr(Iw, new Sw, void 0, Gw.i))
    }
    let aC = !1;
    const pC = new WeakMap;

    function zC(kk) {
      try {
        kk()
      } catch (Rk) {
        console.error("[bloxd-wasm-client] a session-end step failed", Rk)
      }
    }

    function FC(kk, Rk) {
      ! function() {
        var kk, Rk;
        Dw.Howler.volume();
        const jk = Dw.Howler;
        null === (kk = jk._autoResume) || void 0 === kk || kk.call(jk), null === (Rk = jk._autoSuspend) || void 0 === Rk || Rk.call(jk)
      }();
      const jk = new lk(Rk.core, Rk.memory, Rk.audio);
      let Qk;
      try {
        Qk = new uw(jk, Rk.options)
      } catch (Ck) {
        return kk.crash(mw.G, Ck), null
      }(0, yk.e)(Pw(jk, Qk));
      const wk = new nU({
        running: kk,
        api: jk,
        core: Rk.core,
        memory: Rk.memory,
        staleOr: Rk.staleOr,
        reportFault: Rk.reportReplayFault,
        options: Rk.options,
        sessionInfo: Rk.sessionInfo,
        replayShaderPack: Rk.replayShaderPack
      });
      (0, IQ.A)();
      const Ak = new rw({
        api: jk,
        tables: Qk,
        sessionInfo: Rk.sessionInfo,
        gameFactory: kk => lC.loadedFactory(kk),
        defaultPlugins: (kk, Rk, jk, rk) => {
          if (null === qC) throw new Error("The default plugins started before they loaded");
          return qC(kk, Rk, jk, rk)
        },
        serverOptions: Rk.options,
        onNetEvent: kk => {
          wk.netEvent(kk), Rk.onNetEvent(kk)
        },
        playSound: (kk, jk, rk, Yk, Qk, wk, Tk) => Rk.audio.playGame(kk, jk, rk, Yk, Qk, wk, Tk),
        preloadSounds: kk => {
          Rk.audio.preload(vr(kk))
        },
        onSessionEnd: () => {
          zC(Yk.l), zC(Fw), zC((() => {
            rk.g.closeDialog()
          })), zC((() => {
            Rk.audio.endSession()
          }))
        },
        beforeWrite: Rk.beforeWrite,
        beforeOp: Rk.beforeOp,
        cameraScreen: zw,
        showCameraFacing: Hw,
        reportCameraFault: Rk.reportCameraFault,
        onEventOverflow: Rk.onEventOverflow,
        screenBandY: ck.f,
        replayEntities: wk.entityHooks,
        hasPackModel: Rk.hasPackModel,
        connectionSuspended: Rk.connectionSuspended
      });
      return Ak.attach(kk), pC.set(Ak, wk), Tw(Ak.items, Rk.audio), Rk.audio.preload(vr(Ew)),
        function(kk) {
          kk.setClientFreeCameraGrant("isDev", !1);
          const Rk = Rk => {
            kk.setClientFreeCameraGrant("hasDeveloperRank", Rk.playerHasRank("developer"))
          };
          ZC.set(kk, (0, Tk.p)("userContextUpdated", Rk))
        }(Ak), aC || (aC = !0, (0, Tk.p)("appManagerUpdated|menuStack", (kk => {
          0 === kk.length && (0, Uk.s)().includes(Uk.f) && (0, Uk.t)(Uk.f)
        }))), Ak
    }

    function HC(kk) {
      try {
        kk.closeGame()
      } finally {
        var Rk, jk;
        null === (Rk = pC.get(kk)) || void 0 === Rk || Rk.stop(), pC.delete(kk), null === (jk = ZC.get(kk)) || void 0 === jk || jk(), ZC.delete(kk)
      }
    }
    const ZC = new WeakMap
  },
  38532: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Qk,
      f: () => Tk,
      i: () => wk,
      k: () => Yk,
      l: () => rk
    });
    const rk = {
        default: {
          type: "earth",
          vertexTint: [137, 207, 240]
        },
        gloomy: {
          type: "custom",
          nx: "/textures/skyBoxes/gloomy/_nx.jpg",
          ny: "/textures/skyBoxes/gloomy/_ny.jpg",
          nz: "/textures/skyBoxes/gloomy/_nz.jpg",
          px: "/textures/skyBoxes/gloomy/_px.jpg",
          py: "/textures/skyBoxes/gloomy/_py.jpg",
          pz: "/textures/skyBoxes/gloomy/_pz.jpg"
        },
        interstellar: {
          type: "custom",
          nx: "/textures/skyBoxes/interstellar/_nx.jpg",
          ny: "/textures/skyBoxes/interstellar/_ny.jpg",
          nz: "/textures/skyBoxes/interstellar/_nz.jpg",
          px: "/textures/skyBoxes/interstellar/_px.jpg",
          py: "/textures/skyBoxes/interstellar/_py.jpg",
          pz: "/textures/skyBoxes/interstellar/_pz.jpg"
        },
        space_blue: {
          type: "custom",
          nx: "/textures/skyBoxes/space_blue/_nx.jpg",
          ny: "/textures/skyBoxes/space_blue/_ny.jpg",
          nz: "/textures/skyBoxes/space_blue/_nz.jpg",
          px: "/textures/skyBoxes/space_blue/_px.jpg",
          py: "/textures/skyBoxes/space_blue/_py.jpg",
          pz: "/textures/skyBoxes/space_blue/_pz.jpg"
        },
        space_lightblue: {
          type: "custom",
          nx: "/textures/skyBoxes/space_lightblue/_nx.jpg",
          ny: "/textures/skyBoxes/space_lightblue/_ny.jpg",
          nz: "/textures/skyBoxes/space_lightblue/_nz.jpg",
          px: "/textures/skyBoxes/space_lightblue/_px.jpg",
          py: "/textures/skyBoxes/space_lightblue/_py.jpg",
          pz: "/textures/skyBoxes/space_lightblue/_pz.jpg"
        },
        space_red: {
          type: "custom",
          nx: "/textures/skyBoxes/space_red/_nx.jpg",
          ny: "/textures/skyBoxes/space_red/_ny.jpg",
          nz: "/textures/skyBoxes/space_red/_nz.jpg",
          px: "/textures/skyBoxes/space_red/_px.jpg",
          py: "/textures/skyBoxes/space_red/_py.jpg",
          pz: "/textures/skyBoxes/space_red/_pz.jpg"
        },
        underwater: {
          type: "custom",
          nx: "/textures/skyBoxes/underwater/water.jpg",
          ny: "/textures/skyBoxes/underwater/water.jpg",
          nz: "/textures/skyBoxes/underwater/water.jpg",
          px: "/textures/skyBoxes/underwater/water.jpg",
          py: "/textures/skyBoxes/underwater/water.jpg",
          pz: "/textures/skyBoxes/underwater/water.jpg"
        },
        starry: {
          type: "custom",
          nx: "/textures/skyBoxes/starry/_nx.jpg",
          ny: "/textures/skyBoxes/starry/_ny.jpg",
          nz: "/textures/skyBoxes/starry/_nz.jpg",
          px: "/textures/skyBoxes/starry/_px.jpg",
          py: "/textures/skyBoxes/starry/_py.jpg",
          pz: "/textures/skyBoxes/starry/_pz.jpg"
        },
        space_red_2: {
          type: "custom",
          nx: "/textures/skyBoxes/space_red_2/_nx.jpg",
          ny: "/textures/skyBoxes/space_red_2/_ny.jpg",
          nz: "/textures/skyBoxes/space_red_2/_nz.jpg",
          px: "/textures/skyBoxes/space_red_2/_px.jpg",
          py: "/textures/skyBoxes/space_red_2/_py.jpg",
          pz: "/textures/skyBoxes/space_red_2/_pz.jpg"
        },
        space_white: {
          type: "custom",
          nx: "/textures/skyBoxes/space_white/_nx.jpg",
          ny: "/textures/skyBoxes/space_white/_ny.jpg",
          nz: "/textures/skyBoxes/space_white/_nz.jpg",
          px: "/textures/skyBoxes/space_white/_px.jpg",
          py: "/textures/skyBoxes/space_white/_py.jpg",
          pz: "/textures/skyBoxes/space_white/_pz.jpg"
        }
      },
      Yk = "/textures/dayNight/sun.png",
      Qk = "/textures/dayNight/moon.png",
      wk = "/textures/dayNight/stars",
      Tk = ["_px.png", "_py.png", "_pz.png", "_nx.png", "_ny.png", "_nz.png"]
  },
  39090: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Ak,
      h: () => wk,
      j: () => yk,
      m: () => ck
    });
    var rk = jk(472);
    const Yk = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
      Qk = {
        Damage: {
          translationKey: "enchantments:damageDescription"
        },
        "Attack Speed": {
          translationKey: "enchantments:attackSpeedDescription"
        },
        "Critical Damage": {
          translationKey: "enchantments:criticalDamageDescription"
        },
        Protection: {
          translationKey: "enchantments:protectionDescription"
        },
        Health: {
          translationKey: "enchantments:healthDescription"
        },
        "Health Regen": {
          translationKey: "enchantments:healthRegenDescription"
        },
        "Stomp Damage": {
          translationKey: "enchantments:stompDamageDescription"
        },
        "Knockback Resist": {
          translationKey: "enchantments:knockbackResistDescription"
        },
        "Arrow Speed": {
          translationKey: "enchantments:arrowSpeedDescription"
        },
        "Arrow Damage": {
          translationKey: "enchantments:arrowDamageDescription"
        },
        "Quick Charge": {
          translationKey: "enchantments:quickChargeDescription"
        },
        "Break Speed": {
          translationKey: "enchantments:breakSpeedDescription"
        },
        Momentum: {
          translationKey: "enchantments:momentumDescription"
        },
        "Mining Yield": {
          translationKey: "enchantments:miningYieldDescription"
        },
        "Farming Yield": {
          translationKey: "enchantments:farmingYieldDescription"
        },
        "Mining Aura": {
          translationKey: "enchantments:miningAuraDescription"
        },
        "Digging Aura": {
          translationKey: "enchantments:diggingAuraDescription"
        },
        "Lumber Aura": {
          translationKey: "enchantments:lumberAuraDescription"
        },
        "Farming Aura": {
          translationKey: "enchantments:farmingAuraDescription"
        },
        "Horizontal Knockback": {
          translationKey: "enchantments:horizontalKnockbackDescription"
        },
        "Vertical Knockback": {
          translationKey: "enchantments:verticalKnockbackDescription"
        },
        "Firecracker Cooldown": {
          translationKey: "enchantments:firecrackerCooldownDescription"
        },
        "Firecracker Boost": {
          translationKey: "enchantments:firecrackerBoostDescription"
        },
        "Gliding Speed": {
          translationKey: "enchantments:glidingSpeedDescription"
        }
      };

    function wk(kk) {
      var Rk;
      return null !== (Rk = Qk[kk]) && void 0 !== Rk ? Rk : {
        translationKey: ""
      }
    }
    const Tk = {
      "Wood Enchanting Table": [{
        min: 1,
        max: 2
      }, {
        min: 3,
        max: 4
      }, {
        min: 5,
        max: 6
      }],
      "Stone Enchanting Table": [{
        min: 2,
        max: 4
      }, {
        min: 5,
        max: 10
      }, {
        min: 11,
        max: 15
      }],
      "Iron Enchanting Table": [{
        min: 5,
        max: 10
      }, {
        min: 11,
        max: 20
      }, {
        min: 21,
        max: 30
      }],
      "Gold Enchanting Table": [{
        min: 20,
        max: 30
      }, {
        min: 31,
        max: 40
      }, {
        min: 41,
        max: 50
      }],
      "Diamond Enchanting Table": [{
        min: 40,
        max: 50
      }, {
        min: 50,
        max: 70
      }, {
        min: 71,
        max: 80
      }]
    };

    function ck(kk) {
      return Yk.includes(kk)
    }

    function yk(kk) {
      var Rk;
      return !0 === (null === kk || void 0 === kk || null === (Rk = kk.customAttributes) || void 0 === Rk ? void 0 : Rk.cannotEnchant)
    }

    function Uk(kk) {
      const Rk = Math.sin(kk / 80),
        jk = kk => {
          if (kk <= 0) return 0;
          if (kk > 1) return 1;
          let Rk = 0;
          const jk = [1, 7, 21, 35, 35, 21, 7, 1];
          for (let rk = 0; rk < jk.length; rk++) {
            Rk += (rk % 2 === 0 ? 1 : -1) * jk[rk] * Math.pow(kk, 2 + rk) / (2 + rk)
          }
          return 72 * Rk
        },
        rk = .3 - .78 * Rk,
        Yk = .5 - .78 * Rk,
        Qk = .6 - .7 * Rk,
        wk = .8 - .6 * Rk;
      let Tk = jk(rk),
        ck = jk(Yk) - Tk,
        yk = jk(Qk) - ck - Tk,
        Uk = jk(wk) - yk - ck - Tk;
      rk < .041 && (ck /= 1 - Tk, yk /= 1 - Tk, Uk /= 1 - Tk, Tk = 0), Yk < .041 && (Tk /= 1 - ck, yk /= 1 - ck, Uk /= 1 - ck, ck = 0), Qk < .041 && (Tk /= 1 - yk, ck /= 1 - yk, Uk /= 1 - yk, yk = 0), wk < .041 && (Tk /= 1 - Uk, ck /= 1 - Uk, yk /= 1 - Uk, Uk = 0);
      return {
        commonProb: Tk,
        uncommonProb: ck,
        rareProb: yk,
        epicProb: Uk,
        legendaryProb: 1 - (Uk + yk + ck + Tk)
      }
    }

    function Ak(kk, Rk) {
      const {
        min: jk,
        max: Yk
      } = Tk[kk][Rk], Qk = rk.e.sampleUniformIntDistribution(jk, Yk, "includeMax");
      return {
        ...Uk(Qk),
        level: Qk
      }
    }
  },
  46397: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => ck,
      e: () => Qk,
      f: () => Tk,
      i: () => wk,
      l: () => yk
    });
    const rk = 64,
      Yk = 8e3,
      Qk = 20,
      wk = 10,
      Tk = 5e3,
      ck = Tk + 3e3;

    function yk(kk, Rk) {
      const jk = JSON.stringify(Rk);
      return 0 === kk.length || kk.length > rk || jk.length > Yk ? (console.error(`Not sending game message ${JSON.stringify(kk.slice(0,rk))}: its type must be 1-${rk} characters and its data's JSON at most ${Yk} (${jk.length})`), null) : {
        Rc: kk,
        jc: jk
      }
    }
  },
  43938: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Qk,
      c: () => Tk
    });
    var rk = jk(472),
      Yk = jk(9751);
    const Qk = new Set(Yk.n),
      wk = new Map;

    function Tk(kk, Rk) {
      let jk = wk.get(Rk);
      void 0 === jk && (jk = new Map, wk.set(Rk, jk));
      let Yk = jk.get(kk);
      return void 0 === Yk && (Yk = `${kk}${(0,rk.w)(Rk)}`, jk.set(kk, Yk)), Yk
    }
  },
  55203: (kk, Rk, jk) => {
    var rk = {
      "./bedwars/bedwarsClient": [66198, 152, 224, 154, 297, 11],
      "./bridgeBattle/bridgeBattleClient": [66324, 12],
      "./buildAFactory2/buildAFactory2Client": [66326, 105, 107, 106, 108, 103, 222, 13],
      "./carDash/carDashClient": [66363, 108, 14],
      "./classic/classicClient": [66365, 15],
      "./classic/smp2/smp2Client": [66367, 16],
      "./clutch/clutchClient": [66384, 17],
      "./containmentBreach/containmentBreachClient": [66387, 18],
      "./cooking/cookingClient": [66523, 19],
      "./defusal/defusalClient": [66526, 20],
      "./frontline/frontlineClient": [66534, 105, 107, 106, 108, 103, 21],
      "./goalRush/goalRushClient": [66568, 22],
      "./greenville/greenvilleClient": [66571, 221, 23],
      "./hideseek/hideseekClient": [66666, 24],
      "./luckyBedwars/luckyBedwarsClient": [66668, 152, 224, 154, 297, 25],
      "./murderMystery/murderMysteryClient": [66675, 26],
      "./ninetyNineNights/ninetyNineNightsClient": [66681, 27],
      "./oneBlock/oneBlockClient": [66684, 28],
      "./plots/plotsClient": [66706, 364, 222, 29],
      "./pvpCiv/pvpCivClient": [66766, 30],
      "./secretSanta/secretSantaClient": [66772, 332, 31],
      "./shooting/shootingClient": [66780, 224, 154, 32],
      "./skyIslands/skyIslandsClient": [66782, 33],
      "./skyblock/skyblockClient": [66785, 107, 328, 365, 133, 221, 34],
      "./snowballForts/snowballFortsClient": [66886, 224, 35],
      "./tsunami/tsunamiClient": [66894, 36]
    };

    function Yk(kk) {
      if (!jk.o(rk, kk)) return Promise.resolve().then((() => {
        var Rk = new Error("Cannot find module '" + kk + "'");
        throw Rk.code = "MODULE_NOT_FOUND", Rk
      }));
      var Rk = rk[kk],
        Yk = Rk[0];
      return Promise.all(Rk.slice(1).map(jk.e)).then((() => jk(Yk)))
    }
    Yk.keys = () => Object.keys(rk), Yk.id = 55203, kk.exports = Yk
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);