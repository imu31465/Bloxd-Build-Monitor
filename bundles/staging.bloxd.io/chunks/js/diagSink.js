export const id = 37;
export const ids = [37];
export const modules = {
  37946: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      DUMP_GAP_MS: () => LX,
      DiagSink: () => PX,
      ITEM_GAP_MS: () => aX,
      ITEM_METADATA_BYTES: () => iX,
      MAX_LINE_CHARS: () => AX,
      MAX_MESSAGE_BYTES: () => nX
    });
    const fX = "bloxdDiagSinkDays",
      aX = 4e4,
      nX = 2048,
      AX = 400,
      oX = 262144,
      iX = 1500,
      LX = 6e5,
      cX = new TextEncoder;

    function dX(XX) {
      return cX.encode(XX).length
    }

    function hX(XX) {
      return iX + dX(XX)
    }
    class PX {
      constructor(XX, RX) {
        this.claim = XX, this.deps = RX, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = RX.now()
      }
      start() {
        setInterval((() => {
          this.Id()
        }), aX), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(XX) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(XX) {
          const RX = XX.replace(/\n/g, " | ");
          if (RX.length <= AX) return RX;
          let CX = AX - 3;
          const fX = RX.charCodeAt(CX - 1);
          return fX >= 55296 && fX <= 56319 && CX--, `${RX.slice(0,CX)}...`
        }(XX)) : this.dropped = !0)
      }
      Id() {
        this.deps.now() - this.lastDumpMs >= LX && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < aX - 1e3) return;
        const XX = this.readDay(),
          RX = [];
        let CX = 0,
          fX = null;
        for (const aX of this.queue) {
          const AX = dX(aX) + (RX.length > 0 ? 1 : 0);
          if (CX + AX > nX) break;
          const LX = iX + CX + AX;
          if (this.pageBytes + LX > oX) {
            fX = "page";
            break
          }
          if (!this.dayFits(XX, RX.length + 1, LX)) {
            fX = "day";
            break
          }
          RX.push(aX), CX += AX
        }
        null === fX && this.dropped && RX.length === this.queue.length && (fX = "page"), this.queue.splice(0, RX.length), RX.length > 0 && !this.sendCharged(XX, RX.join("\n"), RX.length, "lines") || null !== fX && this.stopAt(fX, XX)
      }
      queueDumps() {
        for (const [XX, RX] of this.deps.dumps()) {
          const CX = RX.split("\n").slice(0, 20),
            fX = CX.join("\n");
          if (this.sentDumps.get(XX) !== fX) {
            this.sentDumps.set(XX, fX);
            for (const RX of CX) this.add(`[dump:${XX}] ${RX}`)
          }
        }
      }
      stopAt(XX, RX) {
        this.stopped = !0, this.queue.length = 0;
        const CX = "page" === XX ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === XX) {
          if (RX.capSent) return;
          RX.capSent = !0
        } else if (!this.dayFits(RX, 1, hX(CX))) return;
        this.sendCharged(RX, CX, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(XX, RX, CX) {
        return XX.lines + RX <= this.claim.perClientLines && XX.bytes + CX <= this.dayBytes()
      }
      readDays() {
        var XX;
        return null !== (XX = this.deps.storage.getItem(fX)) && void 0 !== XX ? XX : {}
      }
      readDay() {
        const XX = new Date(this.deps.now()).toISOString().slice(0, 10),
          RX = this.readDays()[this.claim.claimId];
        return (null === RX || void 0 === RX ? void 0 : RX.day) === XX ? RX : {
          day: XX,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(XX) {
        const RX = Object.fromEntries(Object.entries(this.readDays()).filter((RX => {
          let [, CX] = RX;
          return CX.day === XX.day
        })));
        return RX[this.claim.claimId] = XX, this.deps.storage.setItem(fX, RX)
      }
      sendCharged(XX, RX, CX, fX) {
        const aX = hX(RX);
        return XX.lines += CX, XX.bytes += aX, this.writeDay(XX) ? (this.pageLines += CX, this.pageBytes += aX, this.lastSentMs = this.deps.now(), this.deps.send(RX, {
          diag_kind: fX
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);