export const id = 109;
export const ids = [109];
export const modules = {
  7545: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => QO
    });
    var TO = MO(13),
      SO = MO(18),
      HO = MO(1609),
      IO = MO(1687);
    const uO = 3e4,
      kO = 1e3;

    function aO() {
      return "visible" === document.visibilityState && "inGame" === TO.e.get("gameState") && (0, HO.t)()
    }

    function QO(OO, DO) {
      (0, IO.m)() || function(OO, DO, MO) {
        let TO = 0;
        const SO = setInterval((() => {
          DO() && (TO += kO, TO >= OO && (clearInterval(SO), MO()))
        }), kO)
      }(uO, aO, (() => {
        DO().then((() => {
          OO(`saved for the player after ${uO/1e3} s of play`), (0, IO.y)(), SO.k.kL("chat", {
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
  44106: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => PO,
      f: () => xO,
      i: () => sO,
      l: () => UO
    });
    var TO = MO(7545),
      SO = MO(12702),
      HO = MO(1687),
      IO = MO(7740);
    const uO = {
      Empty: "all air",
      OldGeneration: "an older store's mesh",
      Waiting: "a newer mesh waiting",
      KeptLast: "its last job failed"
    };

    function kO(OO) {
      return Math.round(OO / 100) / 10
    }

    function aO(OO) {
      return OO === IO.Nb.Waiting ? 3e4 : 5e3
    }
    class QO {
      constructor(OO, DO) {
        this.line = OO, this.maxLines = DO, this.lastJobs = new Map, this.staleChunks = new Map, this.audits = 0, this.staleSeen = 0, this.lastAudit = null, this.lost = !1, this.lines = 0, this.leftOut = 0, this.lastLeftOut = 0
      }
      recordsLost() {
        this.lost = !0
      }
      staleLine(OO) {
        this.lines < this.maxLines && (this.lines++, this.line(OO))
      }
      jobSent(OO, DO, MO) {
        if (this.lastJobs.delete(OO), this.lastJobs.set(OO, {
            jobId: DO,
            sentAt: MO,
            receivedAt: 0,
            endedAt: 0,
            end: null
          }), this.lastJobs.size > 4096)
          for (const TO of this.lastJobs.keys())
            if (!this.staleChunks.has(TO)) {
              this.lastJobs.delete(TO);
              break
            }
      }
      emptied(OO, DO) {
        const MO = this.staleChunks.get(OO);
        void 0 !== MO && (MO.emptiedAt = DO)
      }
      jobBack(OO, DO, MO) {
        const TO = this.lastJobs.get(OO);
        (null === TO || void 0 === TO ? void 0 : TO.jobId) === DO && (TO.receivedAt = MO)
      }
      jobEnded(OO, DO, MO, TO) {
        const SO = this.lastJobs.get(OO);
        (null === SO || void 0 === SO ? void 0 : SO.jobId) === DO && (SO.end = MO, SO.endedAt = TO)
      }
      stale(OO, DO, MO, TO, SO) {
        this.staleSeen++;
        const HO = this.staleChunks.get(OO);
        if (void 0 !== HO && HO.version === DO) return HO.shown = MO, HO.flags = TO, HO.audit = this.audits, void(HO.leftAt = 0);
        void 0 === HO && this.staleChunks.size >= 512 && !this.makeRoom() ? this.leftOut++ : this.staleChunks.set(OO, {
          version: DO,
          shown: MO,
          flags: TO,
          since: SO,
          audit: this.audits,
          reported: !1,
          leftAt: 0,
          emptiedAt: 0
        })
      }
      audited(OO, DO, MO, TO) {
        this.lastAudit = {
          checked: OO,
          stale: DO,
          due: MO
        }, this.lastLeftOut = this.leftOut, this.leftOut = 0;
        const SO = this.staleSeen === DO && !this.lost;
        this.staleSeen = 0, this.lost = !1;
        let HO = 0;
        for (const [IO, uO] of this.staleChunks) uO.audit === this.audits ? uO.reported || TO - uO.since < aO(uO.flags) || HO >= 5 || (HO++, uO.reported = !0, this.staleLine(this.foundLine(IO, uO, TO))) : SO && this.left(IO, uO, TO);
        this.audits++
      }
      left(OO, DO, MO) {
        if (!DO.reported) return void this.staleChunks.delete(OO);
        const TO = this.lastJobs.get(OO);
        return "shown" === (null === TO || void 0 === TO ? void 0 : TO.end) && TO.endedAt >= DO.since ? (this.staleChunks.delete(OO), void this.staleLine(`stale mesh (${OO}) fixed after ${kO(MO-DO.since)} s: job ${TO.jobId} shown`)) : DO.emptiedAt > 0 ? (this.staleChunks.delete(OO), void this.staleLine(`stale mesh (${OO}) fixed after ${kO(MO-DO.since)} s: its old mesh went (all air)`)) : (0 === DO.leftAt && (DO.leftAt = MO), void(MO - DO.leftAt >= 1e4 && (this.staleChunks.delete(OO), this.staleLine(`stale mesh (${OO}) no longer audited for ${kO(MO-DO.leftAt)} s (due, meshing or unloaded), no mesh of it shown since it went stale ${kO(MO-DO.since)} s ago`))))
      }
      makeRoom() {
        let OO = null,
          DO = 1 / 0;
        for (const [MO, TO] of this.staleChunks) {
          if (TO.audit === this.audits) continue;
          const SO = TO.audit + (TO.reported ? 30 : 0);
          SO < DO && (OO = MO, DO = SO)
        }
        return null !== OO && (this.staleChunks.delete(OO), !0)
      }
      anyStale() {
        return null !== this.lastAudit && this.lastAudit.stale > 0
      }
      summary(OO) {
        const DO = this.lastAudit;
        if (null === DO) return "";
        let MO = 0;
        for (const SO of this.staleChunks.values()) !SO.reported && OO - SO.since >= aO(SO.flags) && MO++;
        const TO = this.lastLeftOut > 0 ? `, ${this.lastLeftOut} left out` : "";
        return ` | audit: ${DO.stale} stale, ${DO.due} due of ${DO.checked} chunks${MO>0?`, ${MO} stale unlisted`:""}${TO}`
      }
      foundLine(OO, DO, MO) {
        const TO = Object.keys(uO).filter((OO => 0 !== (DO.flags & IO.Nb[OO]))).map((OO => `, ${uO[OO]}`)),
          SO = DO.shown < 0 ? "no mesh on screen" : `mesh on screen v${DO.shown}`,
          HO = this.lastJobs.get(OO),
          aO = OO => `${kO(MO-OO)} s ago`,
          QO = void 0 === HO ? "no job seen" : `last job ${HO.jobId} sent ${aO(HO.sentAt)}` + (HO.receivedAt > 0 ? `, back ${aO(HO.receivedAt)}` : ", not back") + (null !== HO.end ? `, ${HO.end} ${aO(HO.endedAt)}` : "");
        return `stale mesh (${OO}) for ${kO(MO-DO.since)} s: voxels v${DO.version}, ${SO}${TO.join("")} | ${QO}`
      }
    }
    const LO = 20,
      gO = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];
    let zO = 0;

    function EO(OO) {
      return [...OO].sort(((OO, DO) => OO - DO))
    }
    const PO = [];

    function xO(OO, DO, MO) {
      return `${OO},${DO},${MO}`
    }
    class XO {
      constructor() {
        this.remote = (0, HO.m)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new QO((OO => {
          this.line(OO)
        }), this.remote ? 120 : Number.POSITIVE_INFINITY), this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(OO, DO) {
        var MO;
        const TO = null !== (MO = this.pending.get(OO)) && void 0 !== MO ? MO : [];
        TO.push({
          editAt: DO,
          meshJobId: 0
        }), this.pending.set(OO, TO)
      }
      frame(OO) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, OO - this.lastFrameAt)), this.lastFrameAt = OO, this.frames++, OO - this.windowStart >= this.summaryMs && this.summarise(OO)
      }
      sent(OO, DO, MO, TO, SO, HO, IO) {
        this.jobs.set(DO, {
          key: OO,
          sentAt: IO,
          receivedAt: 0,
          ahead: MO,
          inFlight: TO,
          capacity: SO,
          jobMs: 0
        }), this.staleMeshes.jobSent(OO, DO, IO), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, MO), this.maxCapacity = Math.max(this.maxCapacity, SO);
        for (const kO of null !== (uO = this.pending.get(OO)) && void 0 !== uO ? uO : []) {
          var uO;
          HO.includes(kO.meshJobId) || (kO.meshJobId = DO)
        }
      }
      received(OO, DO, MO) {
        const TO = this.jobs.get(OO);
        void 0 !== TO && (this.roundTrips.push(MO - TO.sentAt), TO.receivedAt = MO, TO.jobMs = DO, this.staleMeshes.jobBack(TO.key, OO, MO))
      }
      failed(OO, DO) {
        const MO = this.jobs.get(OO);
        void 0 !== MO && this.staleMeshes.jobEnded(MO.key, OO, "failed", DO), this.jobs.delete(OO)
      }
      reassign(OO, DO, MO, TO) {
        this.staleMeshes.jobEnded(OO, DO, "replaced", TO), this.jobs.delete(DO);
        for (const HO of null !== (SO = this.pending.get(OO)) && void 0 !== SO ? SO : []) {
          var SO;
          HO.meshJobId === DO && (HO.meshJobId = MO)
        }
      }
      applied(OO, DO, MO) {
        this.staleMeshes.jobEnded(OO, DO, "shown", MO);
        const TO = this.jobs.get(DO);
        this.jobs.delete(DO), void 0 !== TO && this.show(OO, TO, MO, (OO => OO.meshJobId === DO))
      }
      emptied(OO, DO, MO) {
        if (this.staleMeshes.emptied(OO, MO), !DO) return;
        const TO = {
          key: OO,
          sentAt: MO,
          receivedAt: MO,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(OO, TO, MO, (() => !0))
      }
      stale(OO, DO, MO, TO, SO) {
        this.staleMeshes.stale(OO, DO, MO, TO, SO)
      }
      audited(OO, DO, MO, TO) {
        this.staleMeshes.audited(OO, DO, MO, TO)
      }
      recordsLost(OO) {
        this.staleMeshes.recordsLost(), this.line(`${OO} core records lost to a full log`)
      }
      line(OO) {
        if (this.remote) {
          if (200 === zO && (zO++, (0, HO.f)("remesh", "line cap (200) reached: no more remesh lines this page")), zO > 200) return;
          zO++
        }(0, HO.f)("remesh", OO)
      }
      show(OO, DO, MO, TO) {
        const SO = this.pending.get(OO);
        if (!SO) return;
        const HO = SO.filter((SO => !TO(SO) || (this.record(OO, SO.editAt, DO, MO), !1)));
        HO.length > 0 ? this.pending.set(OO, HO) : this.pending.delete(OO)
      }
      xL(OO) {
        this.reported += OO, this === pO && this.reported >= LO && null !== wO && (wO(), wO = null)
      }
      record(OO, DO, MO, TO) {
        const SO = {
          totalMs: TO - DO,
          slotMs: MO.sentAt - DO,
          workerMs: MO.receivedAt - MO.sentAt,
          applyMs: TO - MO.receivedAt,
          ahead: MO.ahead,
          inFlight: MO.inFlight,
          capacity: MO.capacity,
          jobMs: MO.jobMs
        };
        if (this.edits[this.nextEdit] = SO, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(SO.totalMs), this.xL(1), SO.totalMs < this.outlierMs || ++this.outliers > 5) return;
        const HO = OO => Math.round(OO);
        this.line(`slow edit (${OO}) shown in ${HO(SO.totalMs)} ms: slot ${HO(SO.slotMs)}, worker ${HO(SO.workerMs)} (${SO.ahead} ahead, ${SO.inFlight}/${SO.capacity} in flight; job ${HO(SO.jobMs)}), apply ${HO(SO.applyMs)}`)
      }
      summarise(OO) {
        const DO = (OO - this.windowStart) / 1e3;
        for (const [MO, TO] of this.pending) {
          const DO = TO.filter((DO => OO - DO.editAt <= 1e4));
          this.gaveUp += TO.length - DO.length, this.xL(TO.length - DO.length), DO.length > 0 ? this.pending.set(MO, DO) : this.pending.delete(MO)
        }
        for (const [MO, TO] of this.jobs) OO - TO.sentAt > (TO.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(MO);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0 || this.staleMeshes.anyStale()) {
          const MO = EO(this.roundTrips),
            TO = EO(this.windowEdits),
            HO = Math.max(0, this.outliers - 5);
          this.line(`${Math.round(this.frames/DO)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,SO.f)(MO,.5))} max ${Math.round((0,SO.f)(MO,1))} ms | ${TO.length} edits shown, p50 ${Math.round((0,SO.f)(TO,.5))} max ${Math.round((0,SO.f)(TO,1))} ms${HO>0?`, ${HO} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}${this.staleMeshes.summary(OO)}`)
        }
        this.windowStart = OO, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const OO = gO.map((OO => {
          const DO = EO(this.edits.map((DO => DO[OO])));
          return `${OO}: p50 ${Math.round((0,SO.f)(DO,.5))} p90 ${Math.round((0,SO.f)(DO,.9))} max ${Math.round((0,SO.f)(DO,1))}`
        }));
        return [`${this.edits.length} edits`, ...OO].join("\n")
      }
      dump() {
        const OO = this.edits.map((OO => gO.map((DO => Math.round(10 * OO[DO]) / 10)).join(",")));
        return [this.stats(), gO.join(","), ...OO].join("\n")
      }
    }
    let pO = null,
      wO = null,
      CO = !1,
      ZO = null;

    function KO() {
      return new Promise((OO => {
        null !== pO && pO.reported >= LO ? OO() : wO = OO
      }))
    }

    function UO() {
      const OO = new XO;
      return pO = OO, (0, HO.m)() || ((0, HO.e)("remesh", (() => OO.dump())), (0, HO.b)("remeshStats", (() => {
        console.log(OO.stats())
      })), CO || (CO = !0, (0, TO.c)((DO => {
        OO.line(DO)
      }), KO))), OO
    }

    function sO(OO, DO, MO) {
      var TO;
      null === (TO = ZO) || void 0 === TO || TO.edit(OO, DO, MO)
    }
  },
  44118: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => WO,
      f: () => fO,
      j: () => jO,
      m: () => NO,
      p: () => qO,
      s: () => hO,
      w: () => RO
    });
    var TO = MO(44124),
      SO = MO(42),
      HO = MO(6);

    function IO(OO, DO) {
      for (let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; MO + DO.length <= OO.length; MO++) {
        let TO = 0;
        for (; TO < DO.length && OO[MO + TO] === DO[TO];) TO++;
        if (TO === DO.length) return MO
      }
      return -1
    }
    const uO = ["chrome-extension", "extension"],
      kO = ["http", "https", "ws", "wss", "ftp"],
      aO = ["local", "lan", "home", "internal", "localdomain", "intranet", "corp", "localhost", "arpa", "domain", "workgroup", "localnet", "private", "lab", "test", "example", "invalid", "router", "gateway"],
      QO = ["co", "com", "net", "org", "gov", "edu", "ac", "ne", "or", "go"];

    function LO(OO) {
      const DO = IO("ABCDEFGHIJKLMNOPQRSTUVWXYZ", OO);
      return -1 === DO ? OO : "abcdefghijklmnopqrstuvwxyz" [DO]
    }

    function gO(OO, DO, MO, TO) {
      for (let SO = 0; SO < TO.length; SO++)
        if (MO - DO === TO[SO].length && IO(OO, TO[SO], DO) === DO) return !0;
      return !1
    }

    function zO(OO, DO) {
      const MO = IO(OO, "://");
      if (-1 === MO) return OO;
      let TO = "";
      for (let IO = 0; IO < MO; IO++) TO += LO(OO[IO]);
      const SO = TO + "://";
      let HO = "";
      for (let IO = MO + 3; IO < OO.length && (":" !== OO[IO] || "[" === HO[0]); IO++) HO += LO(OO[IO]);
      if ("" === HO) return SO;
      if (function(OO, DO) {
          for (let MO = IO(OO, DO); - 1 !== MO; MO = IO(OO, DO, MO + 1))
            for (let TO = MO + DO.length; TO < OO.length; TO++) {
              const DO = OO[TO];
              if ("@" === DO) return !0;
              if ("/" === DO || "\n" === DO || " " === DO || "?" === DO || "#" === DO) break
            }
          return !1
        }(DO, OO)) return SO + "-";
      const zO = gO(TO, 0, TO.length, kO);
      if (zO && "[" === HO[0]) return SO + "ip";
      for (let IO = 0; IO < HO.length; IO++)
        if (!((EO = HO[IO]) >= "a" && EO <= "z" || EO >= "0" && EO <= "9" || "." === EO || "-" === EO || "_" === EO)) return SO + "-";
      var EO;
      return gO(TO, 0, TO.length, uO) ? SO + HO : SO + (zO ? function(OO) {
        let DO = OO.length;
        DO > 0 && "." === OO[DO - 1] && DO--;
        let MO = 0,
          TO = -1,
          SO = -1;
        for (let uO = 0; uO < DO; uO++) "." === OO[uO] && (SO = TO, TO = MO, MO = uO + 1);
        let HO = MO < DO;
        for (let uO = MO; uO < DO; uO++) HO = HO && OO[uO] >= "0" && OO[uO] <= "9";
        if (HO || DO - MO > 2 && "0" === OO[MO] && "x" === OO[MO + 1]) return "ip";
        if (-1 === TO || gO(OO, MO, DO, aO)) return "local";
        let IO = "";
        for (let uO = DO - MO === 2 && gO(OO, TO, MO - 1, QO) && -1 !== SO ? SO : TO; uO < DO; uO++) IO += OO[uO];
        return IO
      }(HO) : "-")
    }
    const EO = /[(@\s]([^\s(@]+)$/,
      PO = /:\d/;

    function xO(OO) {
      return "(" === OO || ")" === OO || "@" === OO || "," === OO || " " === OO || "\t" === OO
    }

    function XO(OO, DO) {
      let MO = DO;
      for (; MO > 0 && !xO(OO[MO - 1]);) MO--;
      let TO = DO;
      for (; TO < OO.length && !xO(OO[TO]);) TO++;
      let SO = "";
      for (let HO = MO; HO < TO; HO++) SO += OO[HO];
      return SO
    }
    const pO = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      wO = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      CO = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-",
      ZO = ".user.js";
    const KO = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function UO(OO, DO) {
      let MO = "";
      for (let TO = DO.index + DO[0].length; TO < OO.length; TO++) MO += OO[TO];
      return MO
    }

    function sO(OO, DO) {
      return 0 === IO(DO[0], SO.c) ? function(OO, DO) {
        if (function(OO, DO) {
            const MO = "blob:",
              TO = DO.index - 5;
            let SO = 0;
            for (; TO >= 0 && SO < 5 && OO[TO + SO] === MO[SO];) SO++;
            return 5 === SO
          }(OO, DO)) return "blob:" + SO.c;
        const MO = (0, HO.o)(HO.X, KO, [UO(OO, DO)]);
        return SO.c + (null === MO ? "" : MO[1])
      }(OO, DO) : zO(DO[0], OO)
    }

    function AO(OO, DO) {
      let MO = 0;
      for (; MO < pO.length && pO[MO].origin !== DO[0];) MO++;
      if (MO === pO.length) return sO(OO, DO);
      const TO = (0, HO.o)(HO.X, wO, [UO(OO, DO)]),
        SO = null === TO ? "" : function(OO) {
          let DO = OO.length,
            MO = 0;
          for (; MO < ZO.length && DO > ZO.length && OO[DO - ZO.length + MO] === ZO[MO];) MO++;
          MO === ZO.length && (DO -= ZO.length);
          let TO = "",
            SO = !1;
          for (let HO = 0; HO < DO; HO++) {
            let DO = OO[HO];
            "+" === DO ? DO = " " : "%" === DO && (DO = "2" === OO[HO + 1] && "0" === OO[HO + 2] ? " " : "_", HO += 2), -1 !== IO(CO, DO) ? (TO += DO, SO = !1) : SO || (TO += "_", SO = !0)
          }
          return TO
        }(TO[1]);
      return "" === SO ? DO[0] : pO[MO].tag + " " + SO
    }

    function RO(OO, DO) {
      return (0, TO.t)(eO(OO, DO))
    }

    function jO(OO, DO, MO) {
      const HO = (0, SO.e)(OO);
      let uO = 0;
      for (; uO < MO && -1 === IO(HO, DO[uO]);) uO++;
      return (0, TO.g)(eO(HO, uO < MO ? DO[uO] : null))
    }

    function eO(OO, DO) {
      var MO;
      const TO = /[^\n]+/g,
        SO = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        uO = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let kO = null,
        aO = null,
        QO = (0, HO.o)(HO.X, TO, [OO]);
      for (; null !== QO;) {
        const MO = (0, HO.o)(HO.X, SO, [QO[0]]),
          LO = null === DO ? -1 : IO(QO[0], DO);
        if (-1 !== LO) {
          if (null !== MO) return AO(QO[0], MO);
          const OO = XO(QO[0], LO),
            DO = (0, HO.o)(HO.X, EO, [QO[0]]),
            TO = null !== (0, HO.o)(HO.X, PO, [OO]) ? OO : null === DO ? null : DO[1],
            SO = null === TO ? null : (0, HO.o)(HO.X, uO, [TO]);
          if (null !== SO && "" !== SO[1]) return SO[1]
        }
        null !== MO && (null === kO ? kO = MO[0] : null === aO && MO[0] !== kO && (aO = sO(QO[0], MO))), QO = (0, HO.o)(HO.X, TO, [OO])
      }
      return null !== (MO = aO) && void 0 !== MO ? MO : null === kO ? "none" : "own"
    }
    const yO = /:(\d+):(\d+)\)?$/;

    function iO(OO, DO) {
      const MO = (0, HO.o)(HO.X, yO, [DO]);
      return null === MO ? OO : OO + ":" + MO[1] + ":" + MO[2]
    }

    function YO(OO) {
      const DO = /[^\n]+/g,
        MO = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let TO = null,
        SO = "",
        uO = !1,
        kO = (0, HO.o)(HO.X, DO, [OO]);
      for (; null !== kO;) {
        const aO = (0, HO.o)(HO.X, MO, [kO[0]]),
          QO = null === aO ? (0, HO.o)(HO.X, EO, [kO[0]]) : null,
          LO = null !== QO && null !== (0, HO.o)(HO.X, PO, [QO[1]]) && 0 !== IO(QO[1], "wasm:") ? QO[1] : null;
        if (null === TO) null !== aO ? (TO = aO[2], SO = aO[4]) : null !== LO && (TO = "");
        else if (null !== aO) {
          if (uO = !0, "" !== aO[1]) return {
            reader: "inline",
            frame: iO("blob", kO[0])
          };
          if (aO[2] !== TO) {
            const OO = "moz-extension" === aO[3] || "safari-web-extension" === aO[3];
            let DO = "";
            for (let MO = 0; MO < aO[5].length && MO < 20; MO++) DO += aO[5][MO];
            return {
              reader: OO ? aO[3] : aO[2],
              frame: iO("" === DO ? "-" : DO, kO[0])
            }
          }
          if (aO[4] !== SO) return {
            reader: "inline",
            frame: iO("inline", kO[0])
          }
        } else if (null !== LO) {
          const OO = -1 !== IO(kO[0], "userscript") || -1 !== IO(kO[0], ".user.js");
          return {
            reader: OO ? "userscript" : "inline",
            frame: iO(OO ? "userscript" : "eval", kO[0])
          }
        }
        kO = (0, HO.o)(HO.X, DO, [OO])
      }
      const aO = uO ? "own" : "unknown";
      return {
        reader: aO,
        frame: aO
      }
    }

    function WO(OO) {
      return (0, TO.e)(zO(YO(OO).reader, OO))
    }

    function fO(OO, DO) {
      return (0, TO.d)(rO(DO), YO(OO).frame)
    }

    function NO(OO, DO) {
      if (null === OO) return null;
      let MO = "";
      for (let TO = IO(OO, "://") + 3; TO < OO.length && "/" !== OO[TO]; TO++) MO += OO[TO];
      return (0, TO.h)(MO, DO)
    }
    const lO = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function dO(OO) {
      let DO = "",
        MO = 0,
        TO = 0;
      for (let SO = 0; SO <= OO.length; SO++)
        if (SO === OO.length || "\n" === OO[SO]) {
          let uO = "";
          for (let DO = TO; DO < SO; DO++) uO += OO[DO];
          if (1 === MO && null !== (0, HO.o)(HO.X, lO, [uO])) {
            TO = SO + 1;
            continue
          }
          1 === MO ? MO = 2 : 0 === MO && -1 !== IO(uO, "://") && (MO = 1), DO += uO + "\n", TO = SO + 1
        } return DO
    }

    function qO(OO) {
      const DO = dO(OO);
      return (0, TO.r)(zO(YO(DO).reader, DO))
    }

    function hO(OO, DO) {
      return (0, TO.p)(rO(DO), YO(dO(OO)).frame)
    }

    function rO(OO) {
      if ("string" !== typeof OO || 0 === OO.length) return "-";
      let DO = 2166136261;
      const MO = OO.length < 4096 ? OO.length : 4096;
      for (let SO = 0; SO <= MO; SO++) DO ^= SO === MO ? OO.length : (0, HO.o)(HO.ib, OO, [SO]), DO = DO + (DO << 1) + (DO << 4) + (DO << 7) + (DO << 8) + (DO << 24) >>> 0;
      let TO = "";
      for (let SO = 28; SO >= 0; SO -= 4) TO += "0123456789abcdef" [DO >>> SO & 15];
      return TO
    }
  },
  44124: (OO, DO, MO) => {
    function TO(OO) {
      return "string" !== typeof OO || 2 !== OO.length && ":" !== OO[2] ? null : OO[0] + OO[1]
    }
    MO.d(DO, {
      b: () => pO,
      d: () => eO,
      e: () => RO,
      g: () => iO,
      h: () => WO,
      i: () => uO,
      l: () => IO,
      o: () => HO,
      p: () => yO,
      r: () => jO,
      s: () => kO,
      t: () => wO,
      v: () => XO
    });
    const SO = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function HO(OO) {
      if (function(OO) {
          for (let DO = 0; DO < SO.length; DO++)
            if (OO === SO[DO]) return !0;
          return !1
        }(OO)) return !1;
      const DO = TO(OO);
      return "op" === DO || "ep" === DO || "wi" === DO || "pp" === DO || "fp:call" === OO || "fp:t" === OO
    }

    function IO(OO) {
      return "fp" === TO(OO) && !HO(OO)
    }

    function uO(OO) {
      if ("string" !== typeof OO) return !1;
      return "o" === OO[0] && "p" === OO[1] && (2 === OO.length || ":" === OO[2]) || "fp:call" === OO || "2" === OO || "t" === OO || "a" === OO
    }

    function kO(OO, DO) {
      return `~${function(OO){return OO.length<2?OO:":"===OO[1]?OO[0]:OO[0]+OO[1]}(DO)}~${OO}`
    }
    const aO = 200;

    function QO(OO) {
      let DO = OO.length - 1;
      for (let MO = 0; MO < 2; MO++) {
        const MO = DO;
        for (; DO >= 0 && OO[DO] >= "0" && OO[DO] <= "9";) DO--;
        if (DO < 0 || DO === MO || ":" !== OO[DO]) return -1;
        DO--
      }
      return DO + 1
    }

    function LO(OO) {
      return "unknown" === OO || QO(OO) >= 0
    }

    function gO(OO, DO) {
      return OO[DO] >= "\ud800" && OO[DO] <= "\udbff" && DO + 1 < OO.length && OO[DO + 1] >= "\udc00" && OO[DO + 1] <= "\udfff" ? 2 : 1
    }

    function zO(OO, DO, MO) {
      return 2 === MO ? 4 : OO[DO] <= "\x7f" ? 1 : OO[DO] <= "\u07ff" ? 2 : 3
    }

    function EO(OO, DO, MO) {
      let TO = 0;
      for (; TO < DO;) {
        const DO = gO(OO, TO),
          SO = zO(OO, TO, DO);
        if (SO > MO) break;
        MO -= SO, TO += DO
      }
      return TO
    }

    function PO(OO, DO) {
      let MO = DO + 8;
      if (DO < OO.length && "-" === OO[DO]) MO = DO + 1;
      else
        for (let TO = DO; TO < MO; TO++)
          if (TO >= OO.length || !(OO[TO] >= "0" && OO[TO] <= "9" || OO[TO] >= "a" && OO[TO] <= "f")) return -1;
      return MO < OO.length && " " === OO[MO] ? MO + 1 : -1
    }

    function xO(OO, DO) {
      const MO = PO(OO, DO),
        TO = MO < 0 ? -1 : PO(OO, MO);
      return TO < 0 ? null : {
        script: MO,
        where: TO
      }
    }

    function XO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
      if ("string" !== typeof OO) return "t";
      const MO = xO(OO, 0);
      if (null === MO || OO.length - MO.where > aO) return "t";
      let TO = "";
      for (let aO = MO.where; aO < OO.length; aO++) TO += OO[aO];
      if (!LO(TO)) return "t";
      let SO = 2;
      for (let aO = 0; aO < OO.length;) {
        const DO = gO(OO, aO);
        SO += zO(OO, aO, DO), aO += DO
      }
      if (SO <= DO) return `t ${OO}`;
      const HO = QO(OO),
        IO = DO - 2 - (OO.length - HO);
      if (IO < MO.where) return "t";
      const uO = EO(OO, HO, IO);
      let kO = "t ";
      for (let aO = 0; aO < uO; aO++) kO += OO[aO];
      for (let aO = HO; aO < OO.length; aO++) kO += OO[aO];
      return kO
    }
    const pO = 62;

    function wO(OO) {
      let DO = "so:";
      const MO = EO(OO, OO.length, pO - DO.length);
      for (let TO = 0; TO < MO; TO++) DO += OO[TO];
      return DO
    }
    const CO = "BABYLON ",
      ZO = "DECODE ",
      KO = "BABYLON@ ",
      UO = "BABYLON~ ",
      sO = "BABYLON~@ ",
      AO = "BABYLON+ ";

    function RO(OO) {
      return wO(CO + OO)
    }

    function jO(OO) {
      return wO(UO + OO)
    }

    function eO(OO, DO) {
      return wO(KO + OO + " " + DO)
    }

    function yO(OO, DO) {
      return wO(sO + OO + " " + DO)
    }

    function iO(OO) {
      return wO(ZO + OO)
    }
    const YO = ["1", "2+", "10+", "100+", "1000+"];

    function WO(OO, DO) {
      return wO(AO + OO + " " + function(OO) {
        return YO[OO >= 1e3 ? 4 : OO >= 100 ? 3 : OO >= 10 ? 2 : OO >= 2 ? 1 : 0]
      }(DO))
    }
  },
  44073: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  44056: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  44062: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  44050: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  44070: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);