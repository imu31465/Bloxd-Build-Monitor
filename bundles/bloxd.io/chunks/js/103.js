export const id = 103;
export const ids = [103];
export const modules = {
  6804: (ff, tf, If) => {
    If.d(tf, {
      e: () => sf
    });
    var bf = If(22),
      ef = If(28),
      Lf = If(1480),
      nf = If(2847);
    const Ef = 3e4,
      af = 1e3;

    function df() {
      return "visible" === document.visibilityState && "inGame" === bf.c.get("gameState") && (0, Lf.s)()
    }

    function sf(ff, tf) {
      (0, nf.r)() || function(ff, tf, If) {
        let bf = 0;
        const ef = setInterval((() => {
          tf() && (bf += af, bf >= ff && (clearInterval(ef), If()))
        }), af)
      }(Ef, df, (() => {
        tf().then((() => {
          ff(`saved for the player after ${Ef/1e3} s of play`), (0, nf.D)(), ef.f.Os("chat", {
            content: [{
              str: "Saved a debug file to your downloads: please send it to us with a screenshot of the game.",
              style: {
                color: "#ffd84a"
              }
            }]
          })
        }))
      }))
    }
  },
  42185: (ff, tf, If) => {
    If.d(tf, {
      c: () => of,
      e: () => Cf,
      g: () => Kf,
      j: () => kf
    });
    var bf = If(6804),
      ef = If(11335),
      Lf = If(2847),
      nf = If(6964);
    const Ef = {
      Empty: "all air",
      OldGeneration: "an older store's mesh",
      Waiting: "a newer mesh waiting",
      KeptLast: "its last job failed"
    };

    function af(ff) {
      return Math.round(ff / 100) / 10
    }

    function df(ff) {
      return ff === nf._b.Waiting ? 3e4 : 5e3
    }
    class sf {
      constructor(ff, tf) {
        this.line = ff, this.maxLines = tf, this.lastJobs = new Map, this.staleChunks = new Map, this.audits = 0, this.staleSeen = 0, this.lastAudit = null, this.lost = !1, this.lines = 0, this.leftOut = 0, this.lastLeftOut = 0
      }
      recordsLost() {
        this.lost = !0
      }
      staleLine(ff) {
        this.lines < this.maxLines && (this.lines++, this.line(ff))
      }
      jobSent(ff, tf, If) {
        if (this.lastJobs.delete(ff), this.lastJobs.set(ff, {
            jobId: tf,
            sentAt: If,
            receivedAt: 0,
            endedAt: 0,
            end: null
          }), this.lastJobs.size > 4096)
          for (const bf of this.lastJobs.keys())
            if (!this.staleChunks.has(bf)) {
              this.lastJobs.delete(bf);
              break
            }
      }
      emptied(ff, tf) {
        const If = this.staleChunks.get(ff);
        void 0 !== If && (If.emptiedAt = tf)
      }
      jobBack(ff, tf, If) {
        const bf = this.lastJobs.get(ff);
        (null === bf || void 0 === bf ? void 0 : bf.jobId) === tf && (bf.receivedAt = If)
      }
      jobEnded(ff, tf, If, bf) {
        const ef = this.lastJobs.get(ff);
        (null === ef || void 0 === ef ? void 0 : ef.jobId) === tf && (ef.end = If, ef.endedAt = bf)
      }
      stale(ff, tf, If, bf, ef) {
        this.staleSeen++;
        const Lf = this.staleChunks.get(ff);
        if (void 0 !== Lf && Lf.version === tf) return Lf.shown = If, Lf.flags = bf, Lf.audit = this.audits, void(Lf.leftAt = 0);
        void 0 === Lf && this.staleChunks.size >= 512 && !this.makeRoom() ? this.leftOut++ : this.staleChunks.set(ff, {
          version: tf,
          shown: If,
          flags: bf,
          since: ef,
          audit: this.audits,
          reported: !1,
          leftAt: 0,
          emptiedAt: 0
        })
      }
      audited(ff, tf, If, bf) {
        this.lastAudit = {
          checked: ff,
          stale: tf,
          due: If
        }, this.lastLeftOut = this.leftOut, this.leftOut = 0;
        const ef = this.staleSeen === tf && !this.lost;
        this.staleSeen = 0, this.lost = !1;
        let Lf = 0;
        for (const [nf, Ef] of this.staleChunks) Ef.audit === this.audits ? Ef.reported || bf - Ef.since < df(Ef.flags) || Lf >= 5 || (Lf++, Ef.reported = !0, this.staleLine(this.foundLine(nf, Ef, bf))) : ef && this.left(nf, Ef, bf);
        this.audits++
      }
      left(ff, tf, If) {
        if (!tf.reported) return void this.staleChunks.delete(ff);
        const bf = this.lastJobs.get(ff);
        return "shown" === (null === bf || void 0 === bf ? void 0 : bf.end) && bf.endedAt >= tf.since ? (this.staleChunks.delete(ff), void this.staleLine(`stale mesh (${ff}) fixed after ${af(If-tf.since)} s: job ${bf.jobId} shown`)) : tf.emptiedAt > 0 ? (this.staleChunks.delete(ff), void this.staleLine(`stale mesh (${ff}) fixed after ${af(If-tf.since)} s: its old mesh went (all air)`)) : (0 === tf.leftAt && (tf.leftAt = If), void(If - tf.leftAt >= 1e4 && (this.staleChunks.delete(ff), this.staleLine(`stale mesh (${ff}) no longer audited for ${af(If-tf.leftAt)} s (due, meshing or unloaded), no mesh of it shown since it went stale ${af(If-tf.since)} s ago`))))
      }
      makeRoom() {
        let ff = null,
          tf = 1 / 0;
        for (const [If, bf] of this.staleChunks) {
          if (bf.audit === this.audits) continue;
          const ef = bf.audit + (bf.reported ? 30 : 0);
          ef < tf && (ff = If, tf = ef)
        }
        return null !== ff && (this.staleChunks.delete(ff), !0)
      }
      anyStale() {
        return null !== this.lastAudit && this.lastAudit.stale > 0
      }
      summary(ff) {
        const tf = this.lastAudit;
        if (null === tf) return "";
        let If = 0;
        for (const ef of this.staleChunks.values()) !ef.reported && ff - ef.since >= df(ef.flags) && If++;
        const bf = this.lastLeftOut > 0 ? `, ${this.lastLeftOut} left out` : "";
        return ` | audit: ${tf.stale} stale, ${tf.due} due of ${tf.checked} chunks${If>0?`, ${If} stale unlisted`:""}${bf}`
      }
      foundLine(ff, tf, If) {
        const bf = Object.keys(Ef).filter((ff => 0 !== (tf.flags & nf._b[ff]))).map((ff => `, ${Ef[ff]}`)),
          ef = tf.shown < 0 ? "no mesh on screen" : `mesh on screen v${tf.shown}`,
          Lf = this.lastJobs.get(ff),
          df = ff => `${af(If-ff)} s ago`,
          sf = void 0 === Lf ? "no job seen" : `last job ${Lf.jobId} sent ${df(Lf.sentAt)}` + (Lf.receivedAt > 0 ? `, back ${df(Lf.receivedAt)}` : ", not back") + (null !== Lf.end ? `, ${Lf.end} ${df(Lf.endedAt)}` : "");
        return `stale mesh (${ff}) for ${af(If-tf.since)} s: voxels v${tf.version}, ${ef}${bf.join("")} | ${sf}`
      }
    }
    const Df = 20,
      zf = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];
    let uf = 0;

    function Xf(ff) {
      return [...ff].sort(((ff, tf) => ff - tf))
    }
    const of = [];

    function Cf(ff, tf, If) {
      return `${ff},${tf},${If}`
    }
    class wf {
      constructor() {
        this.remote = (0, Lf.r)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new sf((ff => {
          this.line(ff)
        }), this.remote ? 120 : Number.POSITIVE_INFINITY), this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(ff, tf) {
        var If;
        const bf = null !== (If = this.pending.get(ff)) && void 0 !== If ? If : [];
        bf.push({
          editAt: tf,
          meshJobId: 0
        }), this.pending.set(ff, bf)
      }
      frame(ff) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, ff - this.lastFrameAt)), this.lastFrameAt = ff, this.frames++, ff - this.windowStart >= this.summaryMs && this.summarise(ff)
      }
      sent(ff, tf, If, bf, ef, Lf, nf) {
        this.jobs.set(tf, {
          key: ff,
          sentAt: nf,
          receivedAt: 0,
          ahead: If,
          inFlight: bf,
          capacity: ef,
          jobMs: 0
        }), this.staleMeshes.jobSent(ff, tf, nf), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, If), this.maxCapacity = Math.max(this.maxCapacity, ef);
        for (const af of null !== (Ef = this.pending.get(ff)) && void 0 !== Ef ? Ef : []) {
          var Ef;
          Lf.includes(af.meshJobId) || (af.meshJobId = tf)
        }
      }
      received(ff, tf, If) {
        const bf = this.jobs.get(ff);
        void 0 !== bf && (this.roundTrips.push(If - bf.sentAt), bf.receivedAt = If, bf.jobMs = tf, this.staleMeshes.jobBack(bf.key, ff, If))
      }
      failed(ff, tf) {
        const If = this.jobs.get(ff);
        void 0 !== If && this.staleMeshes.jobEnded(If.key, ff, "failed", tf), this.jobs.delete(ff)
      }
      reassign(ff, tf, If, bf) {
        this.staleMeshes.jobEnded(ff, tf, "replaced", bf), this.jobs.delete(tf);
        for (const Lf of null !== (ef = this.pending.get(ff)) && void 0 !== ef ? ef : []) {
          var ef;
          Lf.meshJobId === tf && (Lf.meshJobId = If)
        }
      }
      applied(ff, tf, If) {
        this.staleMeshes.jobEnded(ff, tf, "shown", If);
        const bf = this.jobs.get(tf);
        this.jobs.delete(tf), void 0 !== bf && this.show(ff, bf, If, (ff => ff.meshJobId === tf))
      }
      emptied(ff, tf, If) {
        if (this.staleMeshes.emptied(ff, If), !tf) return;
        const bf = {
          key: ff,
          sentAt: If,
          receivedAt: If,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(ff, bf, If, (() => !0))
      }
      stale(ff, tf, If, bf, ef) {
        this.staleMeshes.stale(ff, tf, If, bf, ef)
      }
      audited(ff, tf, If, bf) {
        this.staleMeshes.audited(ff, tf, If, bf)
      }
      recordsLost(ff) {
        this.staleMeshes.recordsLost(), this.line(`${ff} core records lost to a full log`)
      }
      line(ff) {
        if (this.remote) {
          if (200 === uf && (uf++, (0, Lf.i)("remesh", "line cap (200) reached: no more remesh lines this page")), uf > 200) return;
          uf++
        }(0, Lf.i)("remesh", ff)
      }
      show(ff, tf, If, bf) {
        const ef = this.pending.get(ff);
        if (!ef) return;
        const Lf = ef.filter((ef => !bf(ef) || (this.record(ff, ef.editAt, tf, If), !1)));
        Lf.length > 0 ? this.pending.set(ff, Lf) : this.pending.delete(ff)
      }
      Vs(ff) {
        this.reported += ff, this === Uf && this.reported >= Df && null !== Jf && (Jf(), Jf = null)
      }
      record(ff, tf, If, bf) {
        const ef = {
          totalMs: bf - tf,
          slotMs: If.sentAt - tf,
          workerMs: If.receivedAt - If.sentAt,
          applyMs: bf - If.receivedAt,
          ahead: If.ahead,
          inFlight: If.inFlight,
          capacity: If.capacity,
          jobMs: If.jobMs
        };
        if (this.edits[this.nextEdit] = ef, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(ef.totalMs), this.Vs(1), ef.totalMs < this.outlierMs || ++this.outliers > 5) return;
        const Lf = ff => Math.round(ff);
        this.line(`slow edit (${ff}) shown in ${Lf(ef.totalMs)} ms: slot ${Lf(ef.slotMs)}, worker ${Lf(ef.workerMs)} (${ef.ahead} ahead, ${ef.inFlight}/${ef.capacity} in flight; job ${Lf(ef.jobMs)}), apply ${Lf(ef.applyMs)}`)
      }
      summarise(ff) {
        const tf = (ff - this.windowStart) / 1e3;
        for (const [If, bf] of this.pending) {
          const tf = bf.filter((tf => ff - tf.editAt <= 1e4));
          this.gaveUp += bf.length - tf.length, this.Vs(bf.length - tf.length), tf.length > 0 ? this.pending.set(If, tf) : this.pending.delete(If)
        }
        for (const [If, bf] of this.jobs) ff - bf.sentAt > (bf.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(If);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0 || this.staleMeshes.anyStale()) {
          const If = Xf(this.roundTrips),
            bf = Xf(this.windowEdits),
            Lf = Math.max(0, this.outliers - 5);
          this.line(`${Math.round(this.frames/tf)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,ef.c)(If,.5))} max ${Math.round((0,ef.c)(If,1))} ms | ${bf.length} edits shown, p50 ${Math.round((0,ef.c)(bf,.5))} max ${Math.round((0,ef.c)(bf,1))} ms${Lf>0?`, ${Lf} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}${this.staleMeshes.summary(ff)}`)
        }
        this.windowStart = ff, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const ff = zf.map((ff => {
          const tf = Xf(this.edits.map((tf => tf[ff])));
          return `${ff}: p50 ${Math.round((0,ef.c)(tf,.5))} p90 ${Math.round((0,ef.c)(tf,.9))} max ${Math.round((0,ef.c)(tf,1))}`
        }));
        return [`${this.edits.length} edits`, ...ff].join("\n")
      }
      dump() {
        const ff = this.edits.map((ff => zf.map((tf => Math.round(10 * ff[tf]) / 10)).join(",")));
        return [this.stats(), zf.join(","), ...ff].join("\n")
      }
    }
    let Uf = null,
      Jf = null,
      rf = !1,
      Tf = null;

    function Of() {
      return new Promise((ff => {
        null !== Uf && Uf.reported >= Df ? ff() : Jf = ff
      }))
    }

    function kf() {
      const ff = new wf;
      return Uf = ff, (0, Lf.r)() || ((0, Lf.f)("remesh", (() => ff.dump())), (0, Lf.c)("remeshStats", (() => {
        console.log(ff.stats())
      })), rf || (rf = !0, (0, bf.e)((tf => {
        ff.line(tf)
      }), Of))), ff
    }

    function Kf(ff, tf, If) {
      var bf;
      null === (bf = Tf) || void 0 === bf || bf.edit(ff, tf, If)
    }
  },
  42202: (ff, tf, If) => {
    If.d(tf, {
      d: () => jf,
      g: () => Rf,
      j: () => Qf,
      k: () => Pf,
      l: () => hf,
      n: () => vf,
      o: () => Bf
    });
    var bf = If(42205),
      ef = If(59),
      Lf = If(6);

    function nf(ff, tf) {
      for (let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; If + tf.length <= ff.length; If++) {
        let bf = 0;
        for (; bf < tf.length && ff[If + bf] === tf[bf];) bf++;
        if (bf === tf.length) return If
      }
      return -1
    }
    const Ef = ["chrome-extension", "extension"],
      af = ["http", "https", "ws", "wss", "ftp"],
      df = ["local", "lan", "home", "internal", "localdomain", "intranet", "corp", "localhost", "arpa", "domain", "workgroup", "localnet", "private", "lab", "test", "example", "invalid", "router", "gateway"],
      sf = ["co", "com", "net", "org", "gov", "edu", "ac", "ne", "or", "go"];

    function Df(ff) {
      const tf = nf("ABCDEFGHIJKLMNOPQRSTUVWXYZ", ff);
      return -1 === tf ? ff : "abcdefghijklmnopqrstuvwxyz" [tf]
    }

    function zf(ff, tf, If, bf) {
      for (let ef = 0; ef < bf.length; ef++)
        if (If - tf === bf[ef].length && nf(ff, bf[ef], tf) === tf) return !0;
      return !1
    }

    function uf(ff, tf) {
      const If = nf(ff, "://");
      if (-1 === If) return ff;
      let bf = "";
      for (let nf = 0; nf < If; nf++) bf += Df(ff[nf]);
      const ef = bf + "://";
      let Lf = "";
      for (let nf = If + 3; nf < ff.length && (":" !== ff[nf] || "[" === Lf[0]); nf++) Lf += Df(ff[nf]);
      if ("" === Lf) return ef;
      if (function(ff, tf) {
          for (let If = nf(ff, tf); - 1 !== If; If = nf(ff, tf, If + 1))
            for (let bf = If + tf.length; bf < ff.length; bf++) {
              const tf = ff[bf];
              if ("@" === tf) return !0;
              if ("/" === tf || "\n" === tf || " " === tf || "?" === tf || "#" === tf) break
            }
          return !1
        }(tf, ff)) return ef + "-";
      const uf = zf(bf, 0, bf.length, af);
      if (uf && "[" === Lf[0]) return ef + "ip";
      for (let nf = 0; nf < Lf.length; nf++)
        if (!((Xf = Lf[nf]) >= "a" && Xf <= "z" || Xf >= "0" && Xf <= "9" || "." === Xf || "-" === Xf || "_" === Xf)) return ef + "-";
      var Xf;
      return zf(bf, 0, bf.length, Ef) ? ef + Lf : ef + (uf ? function(ff) {
        let tf = ff.length;
        tf > 0 && "." === ff[tf - 1] && tf--;
        let If = 0,
          bf = -1,
          ef = -1;
        for (let Ef = 0; Ef < tf; Ef++) "." === ff[Ef] && (ef = bf, bf = If, If = Ef + 1);
        let Lf = If < tf;
        for (let Ef = If; Ef < tf; Ef++) Lf = Lf && ff[Ef] >= "0" && ff[Ef] <= "9";
        if (Lf || tf - If > 2 && "0" === ff[If] && "x" === ff[If + 1]) return "ip";
        if (-1 === bf || zf(ff, If, tf, df)) return "local";
        let nf = "";
        for (let Ef = tf - If === 2 && zf(ff, bf, If - 1, sf) && -1 !== ef ? ef : bf; Ef < tf; Ef++) nf += ff[Ef];
        return nf
      }(Lf) : "-")
    }
    const Xf = /[(@\s]([^\s(@]+)$/,
      of = /:\d/;

    function Cf(ff) {
      return "(" === ff || ")" === ff || "@" === ff || "," === ff || " " === ff || "\t" === ff
    }

    function wf(ff, tf) {
      let If = tf;
      for (; If > 0 && !Cf(ff[If - 1]);) If--;
      let bf = tf;
      for (; bf < ff.length && !Cf(ff[bf]);) bf++;
      let ef = "";
      for (let Lf = If; Lf < bf; Lf++) ef += ff[Lf];
      return ef
    }
    const Uf = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      Jf = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      rf = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-",
      Tf = ".user.js";
    const Of = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function kf(ff, tf) {
      let If = "";
      for (let bf = tf.index + tf[0].length; bf < ff.length; bf++) If += ff[bf];
      return If
    }

    function Kf(ff, tf) {
      return 0 === nf(tf[0], ef.b) ? function(ff, tf) {
        if (function(ff, tf) {
            const If = "blob:",
              bf = tf.index - 5;
            let ef = 0;
            for (; bf >= 0 && ef < 5 && ff[bf + ef] === If[ef];) ef++;
            return 5 === ef
          }(ff, tf)) return "blob:" + ef.b;
        const If = (0, Lf.j)(Lf.Z, Of, [kf(ff, tf)]);
        return ef.b + (null === If ? "" : If[1])
      }(ff, tf) : uf(tf[0], ff)
    }

    function lf(ff, tf) {
      let If = 0;
      for (; If < Uf.length && Uf[If].origin !== tf[0];) If++;
      if (If === Uf.length) return Kf(ff, tf);
      const bf = (0, Lf.j)(Lf.Z, Jf, [kf(ff, tf)]),
        ef = null === bf ? "" : function(ff) {
          let tf = ff.length,
            If = 0;
          for (; If < Tf.length && tf > Tf.length && ff[tf - Tf.length + If] === Tf[If];) If++;
          If === Tf.length && (tf -= Tf.length);
          let bf = "",
            ef = !1;
          for (let Lf = 0; Lf < tf; Lf++) {
            let tf = ff[Lf];
            "+" === tf ? tf = " " : "%" === tf && (tf = "2" === ff[Lf + 1] && "0" === ff[Lf + 2] ? " " : "_", Lf += 2), -1 !== nf(rf, tf) ? (bf += tf, ef = !1) : ef || (bf += "_", ef = !0)
          }
          return bf
        }(bf[1]);
      return "" === ef ? tf[0] : Uf[If].tag + " " + ef
    }

    function Bf(ff, tf) {
      return (0, bf.D)(Yf(ff, tf))
    }

    function Qf(ff, tf, If) {
      const Lf = (0, ef.c)(ff);
      let Ef = 0;
      for (; Ef < If && -1 === nf(Lf, tf[Ef]);) Ef++;
      return (0, bf.g)(Yf(Lf, Ef < If ? tf[Ef] : null))
    }

    function Yf(ff, tf) {
      var If;
      const bf = /[^\n]+/g,
        ef = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        Ef = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let af = null,
        df = null,
        sf = (0, Lf.j)(Lf.Z, bf, [ff]);
      for (; null !== sf;) {
        const If = (0, Lf.j)(Lf.Z, ef, [sf[0]]),
          Df = null === tf ? -1 : nf(sf[0], tf);
        if (-1 !== Df) {
          if (null !== If) return lf(sf[0], If);
          const ff = wf(sf[0], Df),
            tf = (0, Lf.j)(Lf.Z, Xf, [sf[0]]),
            bf = null !== (0, Lf.j)(Lf.Z, of, [ff]) ? ff : null === tf ? null : tf[1],
            ef = null === bf ? null : (0, Lf.j)(Lf.Z, Ef, [bf]);
          if (null !== ef && "" !== ef[1]) return ef[1]
        }
        null !== If && (null === af ? af = If[0] : null === df && If[0] !== af && (df = Kf(sf[0], If))), sf = (0, Lf.j)(Lf.Z, bf, [ff])
      }
      return null !== (If = df) && void 0 !== If ? If : null === af ? "none" : "own"
    }
    const Af = /:(\d+):(\d+)\)?$/;

    function Sf(ff, tf) {
      const If = (0, Lf.j)(Lf.Z, Af, [tf]);
      return null === If ? ff : ff + ":" + If[1] + ":" + If[2]
    }

    function Vf(ff) {
      const tf = /[^\n]+/g,
        If = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let bf = null,
        ef = "",
        Ef = !1,
        af = (0, Lf.j)(Lf.Z, tf, [ff]);
      for (; null !== af;) {
        const df = (0, Lf.j)(Lf.Z, If, [af[0]]),
          sf = null === df ? (0, Lf.j)(Lf.Z, Xf, [af[0]]) : null,
          Df = null !== sf && null !== (0, Lf.j)(Lf.Z, of, [sf[1]]) && 0 !== nf(sf[1], "wasm:") ? sf[1] : null;
        if (null === bf) null !== df ? (bf = df[2], ef = df[4]) : null !== Df && (bf = "");
        else if (null !== df) {
          if (Ef = !0, "" !== df[1]) return {
            reader: "inline",
            frame: Sf("blob", af[0])
          };
          if (df[2] !== bf) {
            const ff = "moz-extension" === df[3] || "safari-web-extension" === df[3];
            let tf = "";
            for (let If = 0; If < df[5].length && If < 20; If++) tf += df[5][If];
            return {
              reader: ff ? df[3] : df[2],
              frame: Sf("" === tf ? "-" : tf, af[0])
            }
          }
          if (df[4] !== ef) return {
            reader: "inline",
            frame: Sf("inline", af[0])
          }
        } else if (null !== Df) {
          const ff = -1 !== nf(af[0], "userscript") || -1 !== nf(af[0], ".user.js");
          return {
            reader: ff ? "userscript" : "inline",
            frame: Sf(ff ? "userscript" : "eval", af[0])
          }
        }
        af = (0, Lf.j)(Lf.Z, tf, [ff])
      }
      const df = Ef ? "own" : "unknown";
      return {
        reader: df,
        frame: df
      }
    }

    function jf(ff) {
      return (0, bf.e)(uf(Vf(ff).reader, ff))
    }

    function Rf(ff, tf) {
      return (0, bf.d)(Nf(tf), Vf(ff).frame)
    }

    function Pf(ff, tf) {
      if (null === ff) return null;
      let If = "";
      for (let bf = nf(ff, "://") + 3; bf < ff.length && "/" !== ff[bf]; bf++) If += ff[bf];
      return (0, bf.k)(If, tf)
    }
    const yf = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function mf(ff) {
      let tf = "",
        If = 0,
        bf = 0;
      for (let ef = 0; ef <= ff.length; ef++)
        if (ef === ff.length || "\n" === ff[ef]) {
          let Ef = "";
          for (let tf = bf; tf < ef; tf++) Ef += ff[tf];
          if (1 === If && null !== (0, Lf.j)(Lf.Z, yf, [Ef])) {
            bf = ef + 1;
            continue
          }
          1 === If ? If = 2 : 0 === If && -1 !== nf(Ef, "://") && (If = 1), tf += Ef + "\n", bf = ef + 1
        } return tf
    }

    function hf(ff) {
      const tf = mf(ff);
      return (0, bf.x)(uf(Vf(tf).reader, tf))
    }

    function vf(ff, tf) {
      return (0, bf.v)(Nf(tf), Vf(mf(ff)).frame)
    }

    function Nf(ff) {
      if ("string" !== typeof ff || 0 === ff.length) return "-";
      let tf = 2166136261;
      const If = ff.length < 4096 ? ff.length : 4096;
      for (let ef = 0; ef <= If; ef++) tf ^= ef === If ? ff.length : (0, Lf.j)(Lf.jb, ff, [ef]), tf = tf + (tf << 1) + (tf << 4) + (tf << 7) + (tf << 8) + (tf << 24) >>> 0;
      let bf = "";
      for (let ef = 28; ef >= 0; ef -= 4) bf += "0123456789abcdef" [tf >>> ef & 15];
      return bf
    }
  },
  42205: (ff, tf, If) => {
    function bf(ff) {
      return "string" !== typeof ff || 2 !== ff.length && ":" !== ff[2] ? null : ff[0] + ff[1]
    }
    If.d(tf, {
      D: () => Jf,
      G: () => wf,
      c: () => Uf,
      d: () => Yf,
      e: () => Bf,
      g: () => Sf,
      k: () => jf,
      n: () => Ef,
      o: () => nf,
      s: () => Lf,
      v: () => Af,
      x: () => Qf,
      z: () => af
    });
    const ef = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function Lf(ff) {
      if (function(ff) {
          for (let tf = 0; tf < ef.length; tf++)
            if (ff === ef[tf]) return !0;
          return !1
        }(ff)) return !1;
      const tf = bf(ff);
      return "op" === tf || "ep" === tf || "wi" === tf || "pp" === tf || "fp:call" === ff || "fp:t" === ff
    }

    function nf(ff) {
      return "fp" === bf(ff) && !Lf(ff)
    }

    function Ef(ff) {
      if ("string" !== typeof ff) return !1;
      return "o" === ff[0] && "p" === ff[1] && (2 === ff.length || ":" === ff[2]) || "fp:call" === ff || "2" === ff || "t" === ff || "a" === ff
    }

    function af(ff, tf) {
      return `~${function(ff){return ff.length<2?ff:":"===ff[1]?ff[0]:ff[0]+ff[1]}(tf)}~${ff}`
    }
    const df = 200;

    function sf(ff) {
      let tf = ff.length - 1;
      for (let If = 0; If < 2; If++) {
        const If = tf;
        for (; tf >= 0 && ff[tf] >= "0" && ff[tf] <= "9";) tf--;
        if (tf < 0 || tf === If || ":" !== ff[tf]) return -1;
        tf--
      }
      return tf + 1
    }

    function Df(ff) {
      return "unknown" === ff || sf(ff) >= 0
    }

    function zf(ff, tf) {
      return ff[tf] >= "\ud800" && ff[tf] <= "\udbff" && tf + 1 < ff.length && ff[tf + 1] >= "\udc00" && ff[tf + 1] <= "\udfff" ? 2 : 1
    }

    function uf(ff, tf, If) {
      return 2 === If ? 4 : ff[tf] <= "\x7f" ? 1 : ff[tf] <= "\u07ff" ? 2 : 3
    }

    function Xf(ff, tf, If) {
      let bf = 0;
      for (; bf < tf;) {
        const tf = zf(ff, bf),
          ef = uf(ff, bf, tf);
        if (ef > If) break;
        If -= ef, bf += tf
      }
      return bf
    }

    function of(ff, tf) {
      let If = tf + 8;
      if (tf < ff.length && "-" === ff[tf]) If = tf + 1;
      else
        for (let bf = tf; bf < If; bf++)
          if (bf >= ff.length || !(ff[bf] >= "0" && ff[bf] <= "9" || ff[bf] >= "a" && ff[bf] <= "f")) return -1;
      return If < ff.length && " " === ff[If] ? If + 1 : -1
    }

    function Cf(ff, tf) {
      const If = of(ff, tf),
        bf = If < 0 ? -1 : of(ff, If);
      return bf < 0 ? null : {
        script: If,
        where: bf
      }
    }

    function wf(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
      if ("string" !== typeof ff) return "t";
      const If = Cf(ff, 0);
      if (null === If || ff.length - If.where > df) return "t";
      let bf = "";
      for (let df = If.where; df < ff.length; df++) bf += ff[df];
      if (!Df(bf)) return "t";
      let ef = 2;
      for (let df = 0; df < ff.length;) {
        const tf = zf(ff, df);
        ef += uf(ff, df, tf), df += tf
      }
      if (ef <= tf) return `t ${ff}`;
      const Lf = sf(ff),
        nf = tf - 2 - (ff.length - Lf);
      if (nf < If.where) return "t";
      const Ef = Xf(ff, Lf, nf);
      let af = "t ";
      for (let df = 0; df < Ef; df++) af += ff[df];
      for (let df = Lf; df < ff.length; df++) af += ff[df];
      return af
    }
    const Uf = 62;

    function Jf(ff) {
      let tf = "so:";
      const If = Xf(ff, ff.length, Uf - tf.length);
      for (let bf = 0; bf < If; bf++) tf += ff[bf];
      return tf
    }
    const rf = "BABYLON ",
      Tf = "DECODE ",
      Of = "BABYLON@ ",
      kf = "BABYLON~ ",
      Kf = "BABYLON~@ ",
      lf = "BABYLON+ ";

    function Bf(ff) {
      return Jf(rf + ff)
    }

    function Qf(ff) {
      return Jf(kf + ff)
    }

    function Yf(ff, tf) {
      return Jf(Of + ff + " " + tf)
    }

    function Af(ff, tf) {
      return Jf(Kf + ff + " " + tf)
    }

    function Sf(ff) {
      return Jf(Tf + ff)
    }
    const Vf = ["1", "2+", "10+", "100+", "1000+"];

    function jf(ff, tf) {
      return Jf(lf + ff + " " + function(ff) {
        return Vf[ff >= 1e3 ? 4 : ff >= 100 ? 3 : ff >= 10 ? 2 : ff >= 2 ? 1 : 0]
      }(tf))
    }
  },
  42161: ff => {
    ff.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  42138: ff => {
    ff.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  42147: ff => {
    ff.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  42131: ff => {
    ff.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  42154: ff => {
    ff.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);