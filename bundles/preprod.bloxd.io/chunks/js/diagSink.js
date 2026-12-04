export const id = 40;
export const ids = [40];
export const modules = {
  39588: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      DUMP_GAP_MS: () => Es,
      DiagSink: () => ws,
      ITEM_GAP_MS: () => Bs,
      ITEM_METADATA_BYTES: () => rs,
      MAX_LINE_CHARS: () => Ys,
      MAX_MESSAGE_BYTES: () => Gs
    });
    const fs = "bloxdDiagSinkDays",
      Bs = 4e4,
      Gs = 2048,
      Ys = 400,
      Xs = 262144,
      rs = 1500,
      Es = 6e5,
      qs = new TextEncoder;

    function Ns(ss) {
      return qs.encode(ss).length
    }

    function Ks(ss) {
      return rs + Ns(ss)
    }
    class ws {
      constructor(ss, ds) {
        this.claim = ss, this.deps = ds, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = ds.now()
      }
      start() {
        setInterval((() => {
          this.zE()
        }), Bs), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(ss) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(ss) {
          const ds = ss.replace(/\n/g, " | ");
          if (ds.length <= Ys) return ds;
          let xs = Ys - 3;
          const fs = ds.charCodeAt(xs - 1);
          return fs >= 55296 && fs <= 56319 && xs--, `${ds.slice(0,xs)}...`
        }(ss)) : this.dropped = !0)
      }
      zE() {
        this.deps.now() - this.lastDumpMs >= Es && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < Bs - 1e3) return;
        const ss = this.readDay(),
          ds = [];
        let xs = 0,
          fs = null;
        for (const Bs of this.queue) {
          const Ys = Ns(Bs) + (ds.length > 0 ? 1 : 0);
          if (xs + Ys > Gs) break;
          const Es = rs + xs + Ys;
          if (this.pageBytes + Es > Xs) {
            fs = "page";
            break
          }
          if (!this.dayFits(ss, ds.length + 1, Es)) {
            fs = "day";
            break
          }
          ds.push(Bs), xs += Ys
        }
        null === fs && this.dropped && ds.length === this.queue.length && (fs = "page"), this.queue.splice(0, ds.length), ds.length > 0 && !this.sendCharged(ss, ds.join("\n"), ds.length, "lines") || null !== fs && this.stopAt(fs, ss)
      }
      queueDumps() {
        for (const [ss, ds] of this.deps.dumps()) {
          const xs = ds.split("\n").slice(0, 20),
            fs = xs.join("\n");
          if (this.sentDumps.get(ss) !== fs) {
            this.sentDumps.set(ss, fs);
            for (const ds of xs) this.add(`[dump:${ss}] ${ds}`)
          }
        }
      }
      stopAt(ss, ds) {
        this.stopped = !0, this.queue.length = 0;
        const xs = "page" === ss ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === ss) {
          if (ds.capSent) return;
          ds.capSent = !0
        } else if (!this.dayFits(ds, 1, Ks(xs))) return;
        this.sendCharged(ds, xs, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(ss, ds, xs) {
        return ss.lines + ds <= this.claim.perClientLines && ss.bytes + xs <= this.dayBytes()
      }
      readDays() {
        var ss;
        return null !== (ss = this.deps.storage.getItem(fs)) && void 0 !== ss ? ss : {}
      }
      readDay() {
        const ss = new Date(this.deps.now()).toISOString().slice(0, 10),
          ds = this.readDays()[this.claim.claimId];
        return (null === ds || void 0 === ds ? void 0 : ds.day) === ss ? ds : {
          day: ss,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(ss) {
        const ds = Object.fromEntries(Object.entries(this.readDays()).filter((ds => {
          let [, xs] = ds;
          return xs.day === ss.day
        })));
        return ds[this.claim.claimId] = ss, this.deps.storage.setItem(fs, ds)
      }
      sendCharged(ss, ds, xs, fs) {
        const Bs = Ks(ds);
        return ss.lines += xs, ss.bytes += Bs, this.writeDay(ss) ? (this.pageLines += xs, this.pageBytes += Bs, this.lastSentMs = this.deps.now(), this.deps.send(ds, {
          diag_kind: fs
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);