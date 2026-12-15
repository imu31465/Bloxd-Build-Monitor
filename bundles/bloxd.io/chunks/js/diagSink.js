export const id = 41;
export const ids = [41];
export const modules = {
  41032: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      DUMP_GAP_MS: () => HO,
      DiagSink: () => tO,
      ITEM_GAP_MS: () => LO,
      ITEM_METADATA_BYTES: () => BO,
      MAX_LINE_CHARS: () => nO,
      MAX_MESSAGE_BYTES: () => zO
    });
    const kO = "bloxdDiagSinkDays",
      LO = 4e4,
      zO = 2048,
      nO = 400,
      dO = 262144,
      BO = 1500,
      HO = 6e5,
      QO = new TextEncoder;

    function hO(OO) {
      return QO.encode(OO).length
    }

    function VO(OO) {
      return BO + hO(OO)
    }
    class tO {
      constructor(OO, yO) {
        this.claim = OO, this.deps = yO, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = yO.now()
      }
      start() {
        setInterval((() => {
          this.xh()
        }), LO), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(OO) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(OO) {
          const yO = OO.replace(/\n/g, " | ");
          if (yO.length <= nO) return yO;
          let EO = nO - 3;
          const kO = yO.charCodeAt(EO - 1);
          return kO >= 55296 && kO <= 56319 && EO--, `${yO.slice(0,EO)}...`
        }(OO)) : this.dropped = !0)
      }
      xh() {
        this.deps.now() - this.lastDumpMs >= HO && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < LO - 1e3) return;
        const OO = this.readDay(),
          yO = [];
        let EO = 0,
          kO = null;
        for (const LO of this.queue) {
          const nO = hO(LO) + (yO.length > 0 ? 1 : 0);
          if (EO + nO > zO) break;
          const HO = BO + EO + nO;
          if (this.pageBytes + HO > dO) {
            kO = "page";
            break
          }
          if (!this.dayFits(OO, yO.length + 1, HO)) {
            kO = "day";
            break
          }
          yO.push(LO), EO += nO
        }
        null === kO && this.dropped && yO.length === this.queue.length && (kO = "page"), this.queue.splice(0, yO.length), yO.length > 0 && !this.sendCharged(OO, yO.join("\n"), yO.length, "lines") || null !== kO && this.stopAt(kO, OO)
      }
      queueDumps() {
        for (const [OO, yO] of this.deps.dumps()) {
          const EO = yO.split("\n").slice(0, 20),
            kO = EO.join("\n");
          if (this.sentDumps.get(OO) !== kO) {
            this.sentDumps.set(OO, kO);
            for (const yO of EO) this.add(`[dump:${OO}] ${yO}`)
          }
        }
      }
      stopAt(OO, yO) {
        this.stopped = !0, this.queue.length = 0;
        const EO = "page" === OO ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === OO) {
          if (yO.capSent) return;
          yO.capSent = !0
        } else if (!this.dayFits(yO, 1, VO(EO))) return;
        this.sendCharged(yO, EO, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(OO, yO, EO) {
        return OO.lines + yO <= this.claim.perClientLines && OO.bytes + EO <= this.dayBytes()
      }
      readDays() {
        var OO;
        return null !== (OO = this.deps.storage.getItem(kO)) && void 0 !== OO ? OO : {}
      }
      readDay() {
        const OO = new Date(this.deps.now()).toISOString().slice(0, 10),
          yO = this.readDays()[this.claim.claimId];
        return (null === yO || void 0 === yO ? void 0 : yO.day) === OO ? yO : {
          day: OO,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(OO) {
        const yO = Object.fromEntries(Object.entries(this.readDays()).filter((yO => {
          let [, EO] = yO;
          return EO.day === OO.day
        })));
        return yO[this.claim.claimId] = OO, this.deps.storage.setItem(kO, yO)
      }
      sendCharged(OO, yO, EO, kO) {
        const LO = VO(yO);
        return OO.lines += EO, OO.bytes += LO, this.writeDay(OO) ? (this.pageLines += EO, this.pageBytes += LO, this.lastSentMs = this.deps.now(), this.deps.send(yO, {
          diag_kind: kO
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);