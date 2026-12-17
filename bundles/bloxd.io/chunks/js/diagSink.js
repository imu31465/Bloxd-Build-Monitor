export const id = 41;
export const ids = [41];
export const modules = {
  41722: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      DUMP_GAP_MS: () => aO,
      DiagSink: () => zO,
      ITEM_GAP_MS: () => SO,
      ITEM_METADATA_BYTES: () => kO,
      MAX_LINE_CHARS: () => IO,
      MAX_MESSAGE_BYTES: () => HO
    });
    const TO = "bloxdDiagSinkDays",
      SO = 4e4,
      HO = 2048,
      IO = 400,
      uO = 262144,
      kO = 1500,
      aO = 6e5,
      QO = new TextEncoder;

    function LO(OO) {
      return QO.encode(OO).length
    }

    function gO(OO) {
      return kO + LO(OO)
    }
    class zO {
      constructor(OO, DO) {
        this.claim = OO, this.deps = DO, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = DO.now()
      }
      start() {
        setInterval((() => {
          this.fL()
        }), SO), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(OO) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(OO) {
          const DO = OO.replace(/\n/g, " | ");
          if (DO.length <= IO) return DO;
          let MO = IO - 3;
          const TO = DO.charCodeAt(MO - 1);
          return TO >= 55296 && TO <= 56319 && MO--, `${DO.slice(0,MO)}...`
        }(OO)) : this.dropped = !0)
      }
      fL() {
        this.deps.now() - this.lastDumpMs >= aO && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < SO - 1e3) return;
        const OO = this.readDay(),
          DO = [];
        let MO = 0,
          TO = null;
        for (const SO of this.queue) {
          const IO = LO(SO) + (DO.length > 0 ? 1 : 0);
          if (MO + IO > HO) break;
          const aO = kO + MO + IO;
          if (this.pageBytes + aO > uO) {
            TO = "page";
            break
          }
          if (!this.dayFits(OO, DO.length + 1, aO)) {
            TO = "day";
            break
          }
          DO.push(SO), MO += IO
        }
        null === TO && this.dropped && DO.length === this.queue.length && (TO = "page"), this.queue.splice(0, DO.length), DO.length > 0 && !this.sendCharged(OO, DO.join("\n"), DO.length, "lines") || null !== TO && this.stopAt(TO, OO)
      }
      queueDumps() {
        for (const [OO, DO] of this.deps.dumps()) {
          const MO = DO.split("\n").slice(0, 20),
            TO = MO.join("\n");
          if (this.sentDumps.get(OO) !== TO) {
            this.sentDumps.set(OO, TO);
            for (const DO of MO) this.add(`[dump:${OO}] ${DO}`)
          }
        }
      }
      stopAt(OO, DO) {
        this.stopped = !0, this.queue.length = 0;
        const MO = "page" === OO ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === OO) {
          if (DO.capSent) return;
          DO.capSent = !0
        } else if (!this.dayFits(DO, 1, gO(MO))) return;
        this.sendCharged(DO, MO, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(OO, DO, MO) {
        return OO.lines + DO <= this.claim.perClientLines && OO.bytes + MO <= this.dayBytes()
      }
      readDays() {
        var OO;
        return null !== (OO = this.deps.storage.getItem(TO)) && void 0 !== OO ? OO : {}
      }
      readDay() {
        const OO = new Date(this.deps.now()).toISOString().slice(0, 10),
          DO = this.readDays()[this.claim.claimId];
        return (null === DO || void 0 === DO ? void 0 : DO.day) === OO ? DO : {
          day: OO,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(OO) {
        const DO = Object.fromEntries(Object.entries(this.readDays()).filter((DO => {
          let [, MO] = DO;
          return MO.day === OO.day
        })));
        return DO[this.claim.claimId] = OO, this.deps.storage.setItem(TO, DO)
      }
      sendCharged(OO, DO, MO, TO) {
        const SO = gO(DO);
        return OO.lines += MO, OO.bytes += SO, this.writeDay(OO) ? (this.pageLines += MO, this.pageBytes += SO, this.lastSentMs = this.deps.now(), this.deps.send(DO, {
          diag_kind: TO
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);