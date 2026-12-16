export const id = 41;
export const ids = [41];
export const modules = {
  41670: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      DUMP_GAP_MS: () => Lw,
      DiagSink: () => Qw,
      ITEM_GAP_MS: () => Dw,
      ITEM_METADATA_BYTES: () => ow,
      MAX_LINE_CHARS: () => jw,
      MAX_MESSAGE_BYTES: () => uw
    });
    const Fw = "bloxdDiagSinkDays",
      Dw = 4e4,
      uw = 2048,
      jw = 400,
      pw = 262144,
      ow = 1500,
      Lw = 6e5,
      Kw = new TextEncoder;

    function tw(ww) {
      return Kw.encode(ww).length
    }

    function ew(ww) {
      return ow + tw(ww)
    }
    class Qw {
      constructor(ww, Pw) {
        this.claim = ww, this.deps = Pw, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = Pw.now()
      }
      start() {
        setInterval((() => {
          this.yt()
        }), Dw), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(ww) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(ww) {
          const Pw = ww.replace(/\n/g, " | ");
          if (Pw.length <= jw) return Pw;
          let Uw = jw - 3;
          const Fw = Pw.charCodeAt(Uw - 1);
          return Fw >= 55296 && Fw <= 56319 && Uw--, `${Pw.slice(0,Uw)}...`
        }(ww)) : this.dropped = !0)
      }
      yt() {
        this.deps.now() - this.lastDumpMs >= Lw && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < Dw - 1e3) return;
        const ww = this.readDay(),
          Pw = [];
        let Uw = 0,
          Fw = null;
        for (const Dw of this.queue) {
          const jw = tw(Dw) + (Pw.length > 0 ? 1 : 0);
          if (Uw + jw > uw) break;
          const Lw = ow + Uw + jw;
          if (this.pageBytes + Lw > pw) {
            Fw = "page";
            break
          }
          if (!this.dayFits(ww, Pw.length + 1, Lw)) {
            Fw = "day";
            break
          }
          Pw.push(Dw), Uw += jw
        }
        null === Fw && this.dropped && Pw.length === this.queue.length && (Fw = "page"), this.queue.splice(0, Pw.length), Pw.length > 0 && !this.sendCharged(ww, Pw.join("\n"), Pw.length, "lines") || null !== Fw && this.stopAt(Fw, ww)
      }
      queueDumps() {
        for (const [ww, Pw] of this.deps.dumps()) {
          const Uw = Pw.split("\n").slice(0, 20),
            Fw = Uw.join("\n");
          if (this.sentDumps.get(ww) !== Fw) {
            this.sentDumps.set(ww, Fw);
            for (const Pw of Uw) this.add(`[dump:${ww}] ${Pw}`)
          }
        }
      }
      stopAt(ww, Pw) {
        this.stopped = !0, this.queue.length = 0;
        const Uw = "page" === ww ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === ww) {
          if (Pw.capSent) return;
          Pw.capSent = !0
        } else if (!this.dayFits(Pw, 1, ew(Uw))) return;
        this.sendCharged(Pw, Uw, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(ww, Pw, Uw) {
        return ww.lines + Pw <= this.claim.perClientLines && ww.bytes + Uw <= this.dayBytes()
      }
      readDays() {
        var ww;
        return null !== (ww = this.deps.storage.getItem(Fw)) && void 0 !== ww ? ww : {}
      }
      readDay() {
        const ww = new Date(this.deps.now()).toISOString().slice(0, 10),
          Pw = this.readDays()[this.claim.claimId];
        return (null === Pw || void 0 === Pw ? void 0 : Pw.day) === ww ? Pw : {
          day: ww,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(ww) {
        const Pw = Object.fromEntries(Object.entries(this.readDays()).filter((Pw => {
          let [, Uw] = Pw;
          return Uw.day === ww.day
        })));
        return Pw[this.claim.claimId] = ww, this.deps.storage.setItem(Fw, Pw)
      }
      sendCharged(ww, Pw, Uw, Fw) {
        const Dw = ew(Pw);
        return ww.lines += Uw, ww.bytes += Dw, this.writeDay(ww) ? (this.pageLines += Uw, this.pageBytes += Dw, this.lastSentMs = this.deps.now(), this.deps.send(Pw, {
          diag_kind: Fw
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);