export const id = 109;
export const ids = [109];
export const modules = {
  7638: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Qe
    });
    var Me = Ne(23),
      qe = Ne(29),
      ye = Ne(1663),
      Ye = Ne(1723);
    const te = 3e4,
      le = 1e3;

    function se() {
      return "visible" === document.visibilityState && "inGame" === Me.d.get("gameState") && (0, ye.E)()
    }

    function Qe(ee, Pe) {
      (0, Ye.q)() || function(ee, Pe, Ne) {
        let Me = 0;
        const qe = setInterval((() => {
          Pe() && (Me += le, Me >= ee && (clearInterval(qe), Ne()))
        }), le)
      }(te, se, (() => {
        Pe().then((() => {
          ee(`saved for the player after ${te/1e3} s of play`), (0, Ye.E)(), qe.l.Dx("chat", {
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
  44027: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => he,
      g: () => ue,
      j: () => je,
      l: () => Ze
    });
    var Me = Ne(7638),
      qe = Ne(12838),
      ye = Ne(1723),
      Ye = Ne(7850);
    const te = {
      Empty: "all air",
      OldGeneration: "an older store's mesh",
      Waiting: "a newer mesh waiting",
      KeptLast: "its last job failed"
    };

    function le(ee) {
      return Math.round(ee / 100) / 10
    }

    function se(ee) {
      return ee === Ye.Pb.Waiting ? 3e4 : 5e3
    }
    class Qe {
      constructor(ee, Pe) {
        this.line = ee, this.maxLines = Pe, this.lastJobs = new Map, this.staleChunks = new Map, this.audits = 0, this.staleSeen = 0, this.lastAudit = null, this.lost = !1, this.lines = 0, this.leftOut = 0, this.lastLeftOut = 0
      }
      recordsLost() {
        this.lost = !0
      }
      staleLine(ee) {
        this.lines < this.maxLines && (this.lines++, this.line(ee))
      }
      jobSent(ee, Pe, Ne) {
        if (this.lastJobs.delete(ee), this.lastJobs.set(ee, {
            jobId: Pe,
            sentAt: Ne,
            receivedAt: 0,
            endedAt: 0,
            end: null
          }), this.lastJobs.size > 4096)
          for (const Me of this.lastJobs.keys())
            if (!this.staleChunks.has(Me)) {
              this.lastJobs.delete(Me);
              break
            }
      }
      emptied(ee, Pe) {
        const Ne = this.staleChunks.get(ee);
        void 0 !== Ne && (Ne.emptiedAt = Pe)
      }
      jobBack(ee, Pe, Ne) {
        const Me = this.lastJobs.get(ee);
        (null === Me || void 0 === Me ? void 0 : Me.jobId) === Pe && (Me.receivedAt = Ne)
      }
      jobEnded(ee, Pe, Ne, Me) {
        const qe = this.lastJobs.get(ee);
        (null === qe || void 0 === qe ? void 0 : qe.jobId) === Pe && (qe.end = Ne, qe.endedAt = Me)
      }
      stale(ee, Pe, Ne, Me, qe) {
        this.staleSeen++;
        const ye = this.staleChunks.get(ee);
        if (void 0 !== ye && ye.version === Pe) return ye.shown = Ne, ye.flags = Me, ye.audit = this.audits, void(ye.leftAt = 0);
        void 0 === ye && this.staleChunks.size >= 512 && !this.makeRoom() ? this.leftOut++ : this.staleChunks.set(ee, {
          version: Pe,
          shown: Ne,
          flags: Me,
          since: qe,
          audit: this.audits,
          reported: !1,
          leftAt: 0,
          emptiedAt: 0
        })
      }
      audited(ee, Pe, Ne, Me) {
        this.lastAudit = {
          checked: ee,
          stale: Pe,
          due: Ne
        }, this.lastLeftOut = this.leftOut, this.leftOut = 0;
        const qe = this.staleSeen === Pe && !this.lost;
        this.staleSeen = 0, this.lost = !1;
        let ye = 0;
        for (const [Ye, te] of this.staleChunks) te.audit === this.audits ? te.reported || Me - te.since < se(te.flags) || ye >= 5 || (ye++, te.reported = !0, this.staleLine(this.foundLine(Ye, te, Me))) : qe && this.left(Ye, te, Me);
        this.audits++
      }
      left(ee, Pe, Ne) {
        if (!Pe.reported) return void this.staleChunks.delete(ee);
        const Me = this.lastJobs.get(ee);
        return "shown" === (null === Me || void 0 === Me ? void 0 : Me.end) && Me.endedAt >= Pe.since ? (this.staleChunks.delete(ee), void this.staleLine(`stale mesh (${ee}) fixed after ${le(Ne-Pe.since)} s: job ${Me.jobId} shown`)) : Pe.emptiedAt > 0 ? (this.staleChunks.delete(ee), void this.staleLine(`stale mesh (${ee}) fixed after ${le(Ne-Pe.since)} s: its old mesh went (all air)`)) : (0 === Pe.leftAt && (Pe.leftAt = Ne), void(Ne - Pe.leftAt >= 1e4 && (this.staleChunks.delete(ee), this.staleLine(`stale mesh (${ee}) no longer audited for ${le(Ne-Pe.leftAt)} s (due, meshing or unloaded), no mesh of it shown since it went stale ${le(Ne-Pe.since)} s ago`))))
      }
      makeRoom() {
        let ee = null,
          Pe = 1 / 0;
        for (const [Ne, Me] of this.staleChunks) {
          if (Me.audit === this.audits) continue;
          const qe = Me.audit + (Me.reported ? 30 : 0);
          qe < Pe && (ee = Ne, Pe = qe)
        }
        return null !== ee && (this.staleChunks.delete(ee), !0)
      }
      anyStale() {
        return null !== this.lastAudit && this.lastAudit.stale > 0
      }
      summary(ee) {
        const Pe = this.lastAudit;
        if (null === Pe) return "";
        let Ne = 0;
        for (const qe of this.staleChunks.values()) !qe.reported && ee - qe.since >= se(qe.flags) && Ne++;
        const Me = this.lastLeftOut > 0 ? `, ${this.lastLeftOut} left out` : "";
        return ` | audit: ${Pe.stale} stale, ${Pe.due} due of ${Pe.checked} chunks${Ne>0?`, ${Ne} stale unlisted`:""}${Me}`
      }
      foundLine(ee, Pe, Ne) {
        const Me = Object.keys(te).filter((ee => 0 !== (Pe.flags & Ye.Pb[ee]))).map((ee => `, ${te[ee]}`)),
          qe = Pe.shown < 0 ? "no mesh on screen" : `mesh on screen v${Pe.shown}`,
          ye = this.lastJobs.get(ee),
          se = ee => `${le(Ne-ee)} s ago`,
          Qe = void 0 === ye ? "no job seen" : `last job ${ye.jobId} sent ${se(ye.sentAt)}` + (ye.receivedAt > 0 ? `, back ${se(ye.receivedAt)}` : ", not back") + (null !== ye.end ? `, ${ye.end} ${se(ye.endedAt)}` : "");
        return `stale mesh (${ee}) for ${le(Ne-Pe.since)} s: voxels v${Pe.version}, ${qe}${Me.join("")} | ${Qe}`
      }
    }
    const xe = 20,
      Re = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];
    let Le = 0;

    function me(ee) {
      return [...ee].sort(((ee, Pe) => ee - Pe))
    }
    const he = [];

    function ue(ee, Pe, Ne) {
      return `${ee},${Pe},${Ne}`
    }
    class He {
      constructor() {
        this.remote = (0, ye.q)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new Qe((ee => {
          this.line(ee)
        }), this.remote ? 120 : Number.POSITIVE_INFINITY), this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(ee, Pe) {
        var Ne;
        const Me = null !== (Ne = this.pending.get(ee)) && void 0 !== Ne ? Ne : [];
        Me.push({
          editAt: Pe,
          meshJobId: 0
        }), this.pending.set(ee, Me)
      }
      frame(ee) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, ee - this.lastFrameAt)), this.lastFrameAt = ee, this.frames++, ee - this.windowStart >= this.summaryMs && this.summarise(ee)
      }
      sent(ee, Pe, Ne, Me, qe, ye, Ye) {
        this.jobs.set(Pe, {
          key: ee,
          sentAt: Ye,
          receivedAt: 0,
          ahead: Ne,
          inFlight: Me,
          capacity: qe,
          jobMs: 0
        }), this.staleMeshes.jobSent(ee, Pe, Ye), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, Ne), this.maxCapacity = Math.max(this.maxCapacity, qe);
        for (const le of null !== (te = this.pending.get(ee)) && void 0 !== te ? te : []) {
          var te;
          ye.includes(le.meshJobId) || (le.meshJobId = Pe)
        }
      }
      received(ee, Pe, Ne) {
        const Me = this.jobs.get(ee);
        void 0 !== Me && (this.roundTrips.push(Ne - Me.sentAt), Me.receivedAt = Ne, Me.jobMs = Pe, this.staleMeshes.jobBack(Me.key, ee, Ne))
      }
      failed(ee, Pe) {
        const Ne = this.jobs.get(ee);
        void 0 !== Ne && this.staleMeshes.jobEnded(Ne.key, ee, "failed", Pe), this.jobs.delete(ee)
      }
      reassign(ee, Pe, Ne, Me) {
        this.staleMeshes.jobEnded(ee, Pe, "replaced", Me), this.jobs.delete(Pe);
        for (const ye of null !== (qe = this.pending.get(ee)) && void 0 !== qe ? qe : []) {
          var qe;
          ye.meshJobId === Pe && (ye.meshJobId = Ne)
        }
      }
      applied(ee, Pe, Ne) {
        this.staleMeshes.jobEnded(ee, Pe, "shown", Ne);
        const Me = this.jobs.get(Pe);
        this.jobs.delete(Pe), void 0 !== Me && this.show(ee, Me, Ne, (ee => ee.meshJobId === Pe))
      }
      emptied(ee, Pe, Ne) {
        if (this.staleMeshes.emptied(ee, Ne), !Pe) return;
        const Me = {
          key: ee,
          sentAt: Ne,
          receivedAt: Ne,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(ee, Me, Ne, (() => !0))
      }
      stale(ee, Pe, Ne, Me, qe) {
        this.staleMeshes.stale(ee, Pe, Ne, Me, qe)
      }
      audited(ee, Pe, Ne, Me) {
        this.staleMeshes.audited(ee, Pe, Ne, Me)
      }
      recordsLost(ee) {
        this.staleMeshes.recordsLost(), this.line(`${ee} core records lost to a full log`)
      }
      line(ee) {
        if (this.remote) {
          if (200 === Le && (Le++, (0, ye.l)("remesh", "line cap (200) reached: no more remesh lines this page")), Le > 200) return;
          Le++
        }(0, ye.l)("remesh", ee)
      }
      show(ee, Pe, Ne, Me) {
        const qe = this.pending.get(ee);
        if (!qe) return;
        const ye = qe.filter((qe => !Me(qe) || (this.record(ee, qe.editAt, Pe, Ne), !1)));
        ye.length > 0 ? this.pending.set(ee, ye) : this.pending.delete(ee)
      }
      Tx(ee) {
        this.reported += ee, this === Xe && this.reported >= xe && null !== de && (de(), de = null)
      }
      record(ee, Pe, Ne, Me) {
        const qe = {
          totalMs: Me - Pe,
          slotMs: Ne.sentAt - Pe,
          workerMs: Ne.receivedAt - Ne.sentAt,
          applyMs: Me - Ne.receivedAt,
          ahead: Ne.ahead,
          inFlight: Ne.inFlight,
          capacity: Ne.capacity,
          jobMs: Ne.jobMs
        };
        if (this.edits[this.nextEdit] = qe, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(qe.totalMs), this.Tx(1), qe.totalMs < this.outlierMs || ++this.outliers > 5) return;
        const ye = ee => Math.round(ee);
        this.line(`slow edit (${ee}) shown in ${ye(qe.totalMs)} ms: slot ${ye(qe.slotMs)}, worker ${ye(qe.workerMs)} (${qe.ahead} ahead, ${qe.inFlight}/${qe.capacity} in flight; job ${ye(qe.jobMs)}), apply ${ye(qe.applyMs)}`)
      }
      summarise(ee) {
        const Pe = (ee - this.windowStart) / 1e3;
        for (const [Ne, Me] of this.pending) {
          const Pe = Me.filter((Pe => ee - Pe.editAt <= 1e4));
          this.gaveUp += Me.length - Pe.length, this.Tx(Me.length - Pe.length), Pe.length > 0 ? this.pending.set(Ne, Pe) : this.pending.delete(Ne)
        }
        for (const [Ne, Me] of this.jobs) ee - Me.sentAt > (Me.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(Ne);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0 || this.staleMeshes.anyStale()) {
          const Ne = me(this.roundTrips),
            Me = me(this.windowEdits),
            ye = Math.max(0, this.outliers - 5);
          this.line(`${Math.round(this.frames/Pe)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,qe.h)(Ne,.5))} max ${Math.round((0,qe.h)(Ne,1))} ms | ${Me.length} edits shown, p50 ${Math.round((0,qe.h)(Me,.5))} max ${Math.round((0,qe.h)(Me,1))} ms${ye>0?`, ${ye} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}${this.staleMeshes.summary(ee)}`)
        }
        this.windowStart = ee, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const ee = Re.map((ee => {
          const Pe = me(this.edits.map((Pe => Pe[ee])));
          return `${ee}: p50 ${Math.round((0,qe.h)(Pe,.5))} p90 ${Math.round((0,qe.h)(Pe,.9))} max ${Math.round((0,qe.h)(Pe,1))}`
        }));
        return [`${this.edits.length} edits`, ...ee].join("\n")
      }
      dump() {
        const ee = this.edits.map((ee => Re.map((Pe => Math.round(10 * ee[Pe]) / 10)).join(",")));
        return [this.stats(), Re.join(","), ...ee].join("\n")
      }
    }
    let Xe = null,
      de = null,
      Ve = !1,
      Fe = null;

    function Se() {
      return new Promise((ee => {
        null !== Xe && Xe.reported >= xe ? ee() : de = ee
      }))
    }

    function Ze() {
      const ee = new He;
      return Xe = ee, (0, ye.q)() || ((0, ye.h)("remesh", (() => ee.dump())), (0, ye.b)("remeshStats", (() => {
        console.log(ee.stats())
      })), Ve || (Ve = !0, (0, Me.c)((Pe => {
        ee.line(Pe)
      }), Se))), ee
    }

    function je(ee, Pe, Ne) {
      var Me;
      null === (Me = Fe) || void 0 === Me || Me.edit(ee, Pe, Ne)
    }
  },
  44034: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => pe,
      c: () => Ae,
      f: () => We,
      h: () => ne,
      i: () => Ee,
      m: () => Te,
      n: () => ze
    });
    var Me = Ne(44043),
      qe = Ne(53),
      ye = Ne(6);

    function Ye(ee, Pe) {
      for (let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; Ne + Pe.length <= ee.length; Ne++) {
        let Me = 0;
        for (; Me < Pe.length && ee[Ne + Me] === Pe[Me];) Me++;
        if (Me === Pe.length) return Ne
      }
      return -1
    }
    const te = ["chrome-extension", "extension"],
      le = ["http", "https", "ws", "wss", "ftp"],
      se = ["local", "lan", "home", "internal", "localdomain", "intranet", "corp", "localhost", "arpa", "domain", "workgroup", "localnet", "private", "lab", "test", "example", "invalid", "router", "gateway"],
      Qe = ["co", "com", "net", "org", "gov", "edu", "ac", "ne", "or", "go"];

    function xe(ee) {
      const Pe = Ye("ABCDEFGHIJKLMNOPQRSTUVWXYZ", ee);
      return -1 === Pe ? ee : "abcdefghijklmnopqrstuvwxyz" [Pe]
    }

    function Re(ee, Pe, Ne, Me) {
      for (let qe = 0; qe < Me.length; qe++)
        if (Ne - Pe === Me[qe].length && Ye(ee, Me[qe], Pe) === Pe) return !0;
      return !1
    }

    function Le(ee, Pe) {
      const Ne = Ye(ee, "://");
      if (-1 === Ne) return ee;
      let Me = "";
      for (let Ye = 0; Ye < Ne; Ye++) Me += xe(ee[Ye]);
      const qe = Me + "://";
      let ye = "";
      for (let Ye = Ne + 3; Ye < ee.length && (":" !== ee[Ye] || "[" === ye[0]); Ye++) ye += xe(ee[Ye]);
      if ("" === ye) return qe;
      if (function(ee, Pe) {
          for (let Ne = Ye(ee, Pe); - 1 !== Ne; Ne = Ye(ee, Pe, Ne + 1))
            for (let Me = Ne + Pe.length; Me < ee.length; Me++) {
              const Pe = ee[Me];
              if ("@" === Pe) return !0;
              if ("/" === Pe || "\n" === Pe || " " === Pe || "?" === Pe || "#" === Pe) break
            }
          return !1
        }(Pe, ee)) return qe + "-";
      const Le = Re(Me, 0, Me.length, le);
      if (Le && "[" === ye[0]) return qe + "ip";
      for (let Ye = 0; Ye < ye.length; Ye++)
        if (!((me = ye[Ye]) >= "a" && me <= "z" || me >= "0" && me <= "9" || "." === me || "-" === me || "_" === me)) return qe + "-";
      var me;
      return Re(Me, 0, Me.length, te) ? qe + ye : qe + (Le ? function(ee) {
        let Pe = ee.length;
        Pe > 0 && "." === ee[Pe - 1] && Pe--;
        let Ne = 0,
          Me = -1,
          qe = -1;
        for (let te = 0; te < Pe; te++) "." === ee[te] && (qe = Me, Me = Ne, Ne = te + 1);
        let ye = Ne < Pe;
        for (let te = Ne; te < Pe; te++) ye = ye && ee[te] >= "0" && ee[te] <= "9";
        if (ye || Pe - Ne > 2 && "0" === ee[Ne] && "x" === ee[Ne + 1]) return "ip";
        if (-1 === Me || Re(ee, Ne, Pe, se)) return "local";
        let Ye = "";
        for (let te = Pe - Ne === 2 && Re(ee, Me, Ne - 1, Qe) && -1 !== qe ? qe : Me; te < Pe; te++) Ye += ee[te];
        return Ye
      }(ye) : "-")
    }
    const me = /[(@\s]([^\s(@]+)$/,
      he = /:\d/;

    function ue(ee) {
      return "(" === ee || ")" === ee || "@" === ee || "," === ee || " " === ee || "\t" === ee
    }

    function He(ee, Pe) {
      let Ne = Pe;
      for (; Ne > 0 && !ue(ee[Ne - 1]);) Ne--;
      let Me = Pe;
      for (; Me < ee.length && !ue(ee[Me]);) Me++;
      let qe = "";
      for (let ye = Ne; ye < Me; ye++) qe += ee[ye];
      return qe
    }
    const Xe = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      de = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      Ve = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-",
      Fe = ".user.js";
    const Se = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function Ze(ee, Pe) {
      let Ne = "";
      for (let Me = Pe.index + Pe[0].length; Me < ee.length; Me++) Ne += ee[Me];
      return Ne
    }

    function je(ee, Pe) {
      return 0 === Ye(Pe[0], qe.b) ? function(ee, Pe) {
        if (function(ee, Pe) {
            const Ne = "blob:",
              Me = Pe.index - 5;
            let qe = 0;
            for (; Me >= 0 && qe < 5 && ee[Me + qe] === Ne[qe];) qe++;
            return 5 === qe
          }(ee, Pe)) return "blob:" + qe.b;
        const Ne = (0, ye.o)(ye.bb, Se, [Ze(ee, Pe)]);
        return qe.b + (null === Ne ? "" : Ne[1])
      }(ee, Pe) : Le(Pe[0], ee)
    }

    function Ke(ee, Pe) {
      let Ne = 0;
      for (; Ne < Xe.length && Xe[Ne].origin !== Pe[0];) Ne++;
      if (Ne === Xe.length) return je(ee, Pe);
      const Me = (0, ye.o)(ye.bb, de, [Ze(ee, Pe)]),
        qe = null === Me ? "" : function(ee) {
          let Pe = ee.length,
            Ne = 0;
          for (; Ne < Fe.length && Pe > Fe.length && ee[Pe - Fe.length + Ne] === Fe[Ne];) Ne++;
          Ne === Fe.length && (Pe -= Fe.length);
          let Me = "",
            qe = !1;
          for (let ye = 0; ye < Pe; ye++) {
            let Pe = ee[ye];
            "+" === Pe ? Pe = " " : "%" === Pe && (Pe = "2" === ee[ye + 1] && "0" === ee[ye + 2] ? " " : "_", ye += 2), -1 !== Ye(Ve, Pe) ? (Me += Pe, qe = !1) : qe || (Me += "_", qe = !0)
          }
          return Me
        }(Me[1]);
      return "" === qe ? Pe[0] : Xe[Ne].tag + " " + qe
    }

    function ze(ee, Pe) {
      return (0, Me.x)(ke(ee, Pe))
    }

    function We(ee, Pe, Ne) {
      const ye = (0, qe.c)(ee);
      let te = 0;
      for (; te < Ne && -1 === Ye(ye, Pe[te]);) te++;
      return (0, Me.h)(ke(ye, te < Ne ? Pe[te] : null))
    }

    function ke(ee, Pe) {
      var Ne;
      const Me = /[^\n]+/g,
        qe = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        te = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let le = null,
        se = null,
        Qe = (0, ye.o)(ye.bb, Me, [ee]);
      for (; null !== Qe;) {
        const Ne = (0, ye.o)(ye.bb, qe, [Qe[0]]),
          xe = null === Pe ? -1 : Ye(Qe[0], Pe);
        if (-1 !== xe) {
          if (null !== Ne) return Ke(Qe[0], Ne);
          const ee = He(Qe[0], xe),
            Pe = (0, ye.o)(ye.bb, me, [Qe[0]]),
            Me = null !== (0, ye.o)(ye.bb, he, [ee]) ? ee : null === Pe ? null : Pe[1],
            qe = null === Me ? null : (0, ye.o)(ye.bb, te, [Me]);
          if (null !== qe && "" !== qe[1]) return qe[1]
        }
        null !== Ne && (null === le ? le = Ne[0] : null === se && Ne[0] !== le && (se = je(Qe[0], Ne))), Qe = (0, ye.o)(ye.bb, Me, [ee])
      }
      return null !== (Ne = se) && void 0 !== Ne ? Ne : null === le ? "none" : "own"
    }
    const De = /:(\d+):(\d+)\)?$/;

    function Je(ee, Pe) {
      const Ne = (0, ye.o)(ye.bb, De, [Pe]);
      return null === Ne ? ee : ee + ":" + Ne[1] + ":" + Ne[2]
    }

    function ve(ee) {
      const Pe = /[^\n]+/g,
        Ne = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let Me = null,
        qe = "",
        te = !1,
        le = (0, ye.o)(ye.bb, Pe, [ee]);
      for (; null !== le;) {
        const se = (0, ye.o)(ye.bb, Ne, [le[0]]),
          Qe = null === se ? (0, ye.o)(ye.bb, me, [le[0]]) : null,
          xe = null !== Qe && null !== (0, ye.o)(ye.bb, he, [Qe[1]]) && 0 !== Ye(Qe[1], "wasm:") ? Qe[1] : null;
        if (null === Me) null !== se ? (Me = se[2], qe = se[4]) : null !== xe && (Me = "");
        else if (null !== se) {
          if (te = !0, "" !== se[1]) return {
            reader: "inline",
            frame: Je("blob", le[0])
          };
          if (se[2] !== Me) {
            const ee = "moz-extension" === se[3] || "safari-web-extension" === se[3];
            let Pe = "";
            for (let Ne = 0; Ne < se[5].length && Ne < 20; Ne++) Pe += se[5][Ne];
            return {
              reader: ee ? se[3] : se[2],
              frame: Je("" === Pe ? "-" : Pe, le[0])
            }
          }
          if (se[4] !== qe) return {
            reader: "inline",
            frame: Je("inline", le[0])
          }
        } else if (null !== xe) {
          const ee = -1 !== Ye(le[0], "userscript") || -1 !== Ye(le[0], ".user.js");
          return {
            reader: ee ? "userscript" : "inline",
            frame: Je(ee ? "userscript" : "eval", le[0])
          }
        }
        le = (0, ye.o)(ye.bb, Pe, [ee])
      }
      const se = te ? "own" : "unknown";
      return {
        reader: se,
        frame: se
      }
    }

    function pe(ee) {
      return (0, Me.f)(Le(ve(ee).reader, ee))
    }

    function Ae(ee, Pe) {
      return (0, Me.d)(oe(Pe), ve(ee).frame)
    }

    function ne(ee, Pe) {
      if (null === ee) return null;
      let Ne = "";
      for (let Me = Ye(ee, "://") + 3; Me < ee.length && "/" !== ee[Me]; Me++) Ne += ee[Me];
      return (0, Me.i)(Ne, Pe)
    }
    const Ue = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function we(ee) {
      let Pe = "",
        Ne = 0,
        Me = 0;
      for (let qe = 0; qe <= ee.length; qe++)
        if (qe === ee.length || "\n" === ee[qe]) {
          let te = "";
          for (let Pe = Me; Pe < qe; Pe++) te += ee[Pe];
          if (1 === Ne && null !== (0, ye.o)(ye.bb, Ue, [te])) {
            Me = qe + 1;
            continue
          }
          1 === Ne ? Ne = 2 : 0 === Ne && -1 !== Ye(te, "://") && (Ne = 1), Pe += te + "\n", Me = qe + 1
        } return Pe
    }

    function Ee(ee) {
      const Pe = we(ee);
      return (0, Me.u)(Le(ve(Pe).reader, Pe))
    }

    function Te(ee, Pe) {
      return (0, Me.t)(oe(Pe), ve(we(ee)).frame)
    }

    function oe(ee) {
      if ("string" !== typeof ee || 0 === ee.length) return "-";
      let Pe = 2166136261;
      const Ne = ee.length < 4096 ? ee.length : 4096;
      for (let qe = 0; qe <= Ne; qe++) Pe ^= qe === Ne ? ee.length : (0, ye.o)(ye.nb, ee, [qe]), Pe = Pe + (Pe << 1) + (Pe << 4) + (Pe << 7) + (Pe << 8) + (Pe << 24) >>> 0;
      let Me = "";
      for (let qe = 28; qe >= 0; qe -= 4) Me += "0123456789abcdef" [Pe >>> qe & 15];
      return Me
    }
  },
  44043: (ee, Pe, Ne) => {
    function Me(ee) {
      return "string" !== typeof ee || 2 !== ee.length && ":" !== ee[2] ? null : ee[0] + ee[1]
    }
    Ne.d(Pe, {
      B: () => He,
      c: () => Xe,
      d: () => ke,
      f: () => ze,
      h: () => Je,
      i: () => pe,
      l: () => te,
      p: () => Ye,
      s: () => ye,
      t: () => De,
      u: () => We,
      w: () => le,
      x: () => de
    });
    const qe = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function ye(ee) {
      if (function(ee) {
          for (let Pe = 0; Pe < qe.length; Pe++)
            if (ee === qe[Pe]) return !0;
          return !1
        }(ee)) return !1;
      const Pe = Me(ee);
      return "op" === Pe || "ep" === Pe || "wi" === Pe || "pp" === Pe || "fp:call" === ee || "fp:t" === ee
    }

    function Ye(ee) {
      return "fp" === Me(ee) && !ye(ee)
    }

    function te(ee) {
      if ("string" !== typeof ee) return !1;
      return "o" === ee[0] && "p" === ee[1] && (2 === ee.length || ":" === ee[2]) || "fp:call" === ee || "2" === ee || "t" === ee || "a" === ee
    }

    function le(ee, Pe) {
      return `~${function(ee){return ee.length<2?ee:":"===ee[1]?ee[0]:ee[0]+ee[1]}(Pe)}~${ee}`
    }
    const se = 200;

    function Qe(ee) {
      let Pe = ee.length - 1;
      for (let Ne = 0; Ne < 2; Ne++) {
        const Ne = Pe;
        for (; Pe >= 0 && ee[Pe] >= "0" && ee[Pe] <= "9";) Pe--;
        if (Pe < 0 || Pe === Ne || ":" !== ee[Pe]) return -1;
        Pe--
      }
      return Pe + 1
    }

    function xe(ee) {
      return "unknown" === ee || Qe(ee) >= 0
    }

    function Re(ee, Pe) {
      return ee[Pe] >= "\ud800" && ee[Pe] <= "\udbff" && Pe + 1 < ee.length && ee[Pe + 1] >= "\udc00" && ee[Pe + 1] <= "\udfff" ? 2 : 1
    }

    function Le(ee, Pe, Ne) {
      return 2 === Ne ? 4 : ee[Pe] <= "\x7f" ? 1 : ee[Pe] <= "\u07ff" ? 2 : 3
    }

    function me(ee, Pe, Ne) {
      let Me = 0;
      for (; Me < Pe;) {
        const Pe = Re(ee, Me),
          qe = Le(ee, Me, Pe);
        if (qe > Ne) break;
        Ne -= qe, Me += Pe
      }
      return Me
    }

    function he(ee, Pe) {
      let Ne = Pe + 8;
      if (Pe < ee.length && "-" === ee[Pe]) Ne = Pe + 1;
      else
        for (let Me = Pe; Me < Ne; Me++)
          if (Me >= ee.length || !(ee[Me] >= "0" && ee[Me] <= "9" || ee[Me] >= "a" && ee[Me] <= "f")) return -1;
      return Ne < ee.length && " " === ee[Ne] ? Ne + 1 : -1
    }

    function ue(ee, Pe) {
      const Ne = he(ee, Pe),
        Me = Ne < 0 ? -1 : he(ee, Ne);
      return Me < 0 ? null : {
        script: Ne,
        where: Me
      }
    }

    function He(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
      if ("string" !== typeof ee) return "t";
      const Ne = ue(ee, 0);
      if (null === Ne || ee.length - Ne.where > se) return "t";
      let Me = "";
      for (let se = Ne.where; se < ee.length; se++) Me += ee[se];
      if (!xe(Me)) return "t";
      let qe = 2;
      for (let se = 0; se < ee.length;) {
        const Pe = Re(ee, se);
        qe += Le(ee, se, Pe), se += Pe
      }
      if (qe <= Pe) return `t ${ee}`;
      const ye = Qe(ee),
        Ye = Pe - 2 - (ee.length - ye);
      if (Ye < Ne.where) return "t";
      const te = me(ee, ye, Ye);
      let le = "t ";
      for (let se = 0; se < te; se++) le += ee[se];
      for (let se = ye; se < ee.length; se++) le += ee[se];
      return le
    }
    const Xe = 62;

    function de(ee) {
      let Pe = "so:";
      const Ne = me(ee, ee.length, Xe - Pe.length);
      for (let Me = 0; Me < Ne; Me++) Pe += ee[Me];
      return Pe
    }
    const Ve = "BABYLON ",
      Fe = "DECODE ",
      Se = "BABYLON@ ",
      Ze = "BABYLON~ ",
      je = "BABYLON~@ ",
      Ke = "BABYLON+ ";

    function ze(ee) {
      return de(Ve + ee)
    }

    function We(ee) {
      return de(Ze + ee)
    }

    function ke(ee, Pe) {
      return de(Se + ee + " " + Pe)
    }

    function De(ee, Pe) {
      return de(je + ee + " " + Pe)
    }

    function Je(ee) {
      return de(Fe + ee)
    }
    const ve = ["1", "2+", "10+", "100+", "1000+"];

    function pe(ee, Pe) {
      return de(Ke + ee + " " + function(ee) {
        return ve[ee >= 1e3 ? 4 : ee >= 100 ? 3 : ee >= 10 ? 2 : ee >= 2 ? 1 : 0]
      }(Pe))
    }
  },
  43978: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  43965: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  43970: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  43962: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  43974: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);