export const id = 77;
export const ids = [77];
export const modules = {
  42497: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      recoverReplayTails: () => kw
    });
    var Fw = Uw(42414),
      Dw = Uw(36),
      uw = Uw(42396),
      jw = Uw(42382),
      pw = Uw(42406),
      ow = Uw(1555);
    const Lw = 35e3;
    async function Kw(ww, Pw, Uw) {
      const Fw = {
          token: ww.token,
          sequence: Pw
        },
        Dw = (0, ow.t)(Lw),
        uw = void 0 === Uw ? Dw : (0, ow.m)([Uw, Dw]);
      let jw = !1;
      try {
        const Pw = await fetch(ww.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(Fw),
          signal: uw
        });
        if (503 === Pw.status) {
          const {
            reason: ww
          } = await Pw.json();
          jw = "release_retrying" === ww || "shutting_down" === ww
        }
        if (!Pw.ok) throw new Error(`HTTP ${Pw.status}`);
        const Uw = await Pw.json();
        return "stored" === Uw.outcome ? Uw.stored : null
      } catch (pw) {
        if (uw.aborted || jw) throw pw;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${Pw}; uploading it from the journal.`, pw), null
      }
    }
    var tw = Uw(42431),
      ew = Uw(42470),
      Qw = Uw(7274),
      hw = Uw(42495);
    var Ew = Uw(42434);
    async function Zw(ww, Pw, Uw) {
      if (!ww.mayStartUpload()) return "retryLater";
      const {
        kind: Fw,
        sequence: Dw,
        contentType: uw
      } = Uw;
      let jw;
      try {
        jw = await Uw.bytes()
      } catch (pw) {
        return console.warn(`Session replay couldn't mux late ${Fw} segment ${Dw}; skipping it.`, pw), "refused"
      }
      try {
        const Uw = ww.transportFor(Pw),
          pw = await Uw.requestPutUrl({
            uploadToken: Pw.uploadToken,
            kind: Fw,
            sequence: Dw,
            contentType: uw,
            byteLength: jw.byteLength,
            late: !0
          });
        return "rejected" in pw ? (console.warn(`Session replay late ${Fw} segment ${Dw} refused: ${pw.reason}`), pw.retryable ? "retryLater" : "refused") : (await Uw.put(pw.uploadUrl, jw, uw, pw.ifNoneMatch), "uploaded")
      } catch (pw) {
        return console.warn(`Session replay late ${Fw} segment ${Dw} upload failed; trying again later.`, pw), "retryLater"
      }
    }
    async function gw(ww, Pw, Uw) {
      var Fw;
      const Dw = ww.nowMs(),
        uw = (null !== (Fw = Uw.domSegments) && void 0 !== Fw ? Fw : []).filter((ww => ww.endMs <= Dw));
      for (const jw of [...Uw.videoSegments, ...Uw.telemetrySegments, ...uw]) Uw.endedAtMs = Math.max(Uw.endedAtMs, jw.endMs);
      for (const jw of (0, Ew.d)({
          uploadToken: Pw.uploadToken,
          manifest: Uw,
          creatorGrants: [],
          late: !0
        })) {
        const Uw = await ww.postManifest(Pw, jw);
        if ("uploaded" !== Uw) return Uw
      }
      return "uploaded"
    }
    var Ww = Uw(42504),
      nw = Uw(42518),
      sw = Uw(42557),
      aw = Uw(42576),
      Aw = Uw(42568);
    class lw {
      constructor(ww, Pw, Uw, Fw, Dw) {
        this.frameDurationS = Uw, this.onFragment = Dw, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = Pw, this.lastTimestampUs = Pw;
        const uw = ww => {
          this.boxes.push(ww)
        };
        this.output = new Ww.e({
          format: new nw.g({
            fastStart: "fragmented",
            minimumFragmentDuration: Fw,
            onFtyp: uw,
            onMoov: uw,
            onMoof: uw,
            onMdat: ww => {
              uw(ww), this.fragmentDone()
            }
          }),
          target: new sw.f
        }), this.source = new aw.f(ww), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(ww, Pw) {
        const Uw = new Uint8Array(ww.byteLength);
        ww.copyTo(Uw), this.addData(Uw, ww.type, ww.timestamp, Pw)
      }
      addData(ww, Pw, Uw, Fw) {
        const Dw = new Aw.d(ww, Pw, (Uw - this.firstTimestampUs) / 1e6, this.frameDurationS),
          uw = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, Uw), this.pending = this.pending.then((() => (this.addingTimestampUs = Uw, this.source.add(Dw, uw ? {
          decoderConfig: Fw
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var ww;
        const Pw = dw(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: Pw,
          endUs: null !== (ww = this.addingTimestampUs) && void 0 !== ww ? ww : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function dw(ww) {
      const Pw = new Uint8Array(ww.reduce(((ww, Pw) => ww + Pw.byteLength), 0));
      let Uw = 0;
      for (const Fw of ww) Pw.set(Fw, Uw), Uw += Fw.byteLength;
      return Pw
    }
    Uw(42399);

    function Hw(ww, Pw, Uw, Fw) {
      const Dw = ww / 1e3 + Uw;
      return {
        startMs: Dw,
        endMs: Dw + Pw / 1e3 + 1e3 / Fw
      }
    }
    const qw = 2,
      Mw = 18e5;

    function mw(ww, Pw) {
      const Uw = Pw[Pw.length - 1].timestampUs - ww.firstTimestampUs,
        {
          startMs: Fw,
          endMs: Dw
        } = Hw(ww.firstTimestampUs, Uw, ww.epochOffsetMs, ww.fps);
      return {
        startMs: Math.round(Fw),
        endMs: Math.round(Dw),
        width: ww.width,
        height: ww.height,
        codec: ww.codec
      }
    }
    async function fw(ww, Pw) {
      const Uw = [],
        Fw = new lw(ww.containerCodec, ww.firstTimestampUs, 1 / ww.fps, qw, (ww => {
          let {
            bytes: Pw
          } = ww;
          Uw.push(Pw)
        }));
      for (const Dw of Pw) Fw.addData(Dw.data, Dw.key ? "key" : "delta", Dw.timestampUs, ww.decoderConfig);
      return await Fw.finish(), dw(Uw).buffer
    }

    function Bw(ww, Pw, Uw) {
      var Fw;
      const Dw = null === (Fw = ww.videoProgress) || void 0 === Fw ? void 0 : Fw.find((ww => ww.segmentId === Pw));
      return void 0 !== Dw && (null === Uw || Dw.partsLanded > Uw.partsLanded) ? Dw : Uw
    }
    const zw = 6e5;
    async function Yw(ww, Pw) {
      const Uw = {
        recordingId: Pw.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0,
        timelineEvents: 0
      };
      if (ww.nowMs() > ww.lateUploadUntilMs(Pw) - zw) return {
        ...Uw,
        outcome: "expired"
      };
      const Fw = new Set;
      let Dw;
      try {
        Dw = await async function(ww, Pw, Uw, Fw) {
          const {
            partJoiner: Dw
          } = Pw;
          if (void 0 === Dw) return Uw;
          const uw = ww.nowMs() > Pw.manifest.endedAtMs + Mw,
            jw = new Map;
          for (const {
              header: ow,
              sequence: Lw,
              progress: Kw
            }
            of Uw.video)
            if (null !== Lw && null === Bw(Pw, ow.segmentId, Kw)) {
              let Pw;
              try {
                Pw = await ww.releaseJoined(Dw, Lw)
              } catch (pw) {
                if (!uw) {
                  Fw.add(ow.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${Lw} in time; uploading it from the journal.`, pw), Pw = null
              }
              null !== Pw && jw.set(ow.segmentId, Pw)
            } return {
            ...Uw,
            joined: jw
          }
        }(ww, Pw, await ww.store.read(Pw), Fw)
      } catch (aw) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${Pw.recordingId}; trying again later.`, aw), {
          ...Uw,
          outcome: "retryLater"
        }
      }
      const uw = [],
        jw = {
          ...Pw.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...Dw.dom.length + Dw.domTails.length > 0 ? {
            domSegments: uw
          } : {}
        },
        pw = () => jw.videoSegments.length + jw.telemetrySegments.length + uw.length > 0,
        ow = function(ww, Pw) {
          let Uw = ww.video.reduce(((ww, Pw) => {
            let {
              sequence: Uw
            } = Pw;
            return null === Uw ? ww : Math.max(ww, Uw + 1)
          }), Pw.nextVideoSequence);
          return {
            segments: [...ww.video].sort(((ww, Pw) => ww.header.segmentId - Pw.header.segmentId)).map((Fw => {
              var Dw, uw, jw;
              let {
                header: pw,
                sequence: ow,
                progress: Lw,
                chunks: Kw
              } = Fw;
              const tw = Bw(Pw, pw.segmentId, Lw),
                ew = null === (Dw = ww.joined) || void 0 === Dw ? void 0 : Dw.get(pw.segmentId),
                Qw = null !== ow && void 0 !== ew ? {
                  sequence: ow,
                  ...ew.meta
                } : null !== ow && null !== tw ? {
                  sequence: ow,
                  ...tw.meta,
                  startMs: Math.round(tw.meta.startMs),
                  endMs: Math.round(tw.meta.endMs),
                  parts: tw.partsLanded
                } : null,
                hw = null !== (uw = null !== (jw = null === ew || void 0 === ew ? void 0 : ew.completeUntilUs) && void 0 !== jw ? jw : null === tw || void 0 === tw ? void 0 : tw.completeUntilUs) && void 0 !== uw ? uw : null,
                Ew = function(ww) {
                  const Pw = [...ww].sort(((ww, Pw) => ww.index - Pw.index)),
                    Uw = [];
                  for (const Fw of Pw) {
                    if (0 === Uw.length ? !Fw.key : Fw.index !== Uw[0].index + Uw.length) break;
                    Uw.push(Fw)
                  }
                  return Uw
                }(null === hw ? Kw : Kw.filter((ww => ww.timestampUs >= hw))),
                Zw = 0 === Ew.length ? null : {
                  sequence: Uw++,
                  header: {
                    ...pw,
                    firstTimestampUs: Ew[0].timestampUs
                  },
                  chunks: Ew
                };
              return {
                segmentId: pw.segmentId,
                landed: Qw,
                tail: Zw
              }
            })),
            nextSequence: Uw
          }
        }(Dw, Pw),
        Lw = function(ww, Pw) {
          var Uw;
          let Fw = ww.dom.reduce(((ww, Pw) => {
            let {
              sequence: Uw
            } = Pw;
            return Math.max(ww, Uw + 1)
          }), null !== (Uw = Pw.nextDomSequence) && void 0 !== Uw ? Uw : 0);
          const Dw = [...ww.domTails].sort(((ww, Pw) => ww.chunkIndex - Pw.chunkIndex || ww.fromChar - Pw.fromChar)),
            uw = [];
          for (const jw of Dw) {
            const ww = uw[uw.length - 1],
              Pw = (null === ww || void 0 === ww ? void 0 : ww.chunkIndex) === jw.chunkIndex;
            jw.fromChar === (Pw ? ww.text.length : 0) && (Pw ? (ww.text += jw.text, ww.last = jw) : uw.push({
              chunkIndex: jw.chunkIndex,
              sequence: Fw++,
              text: jw.text,
              last: jw
            }))
          }
          return {
            tails: uw,
            nextSequence: Fw
          }
        }(Dw, Pw),
        Kw = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: [],
          timelineUuids: []
        };
      let tw = !1;
      const ew = async () => {
        if (0 !== Kw.timelineUuids.length) try {
          await ww.store.forgetSent(Pw, {
            videoSegmentIds: [],
            telemetrySequences: [],
            domSequences: [],
            domTailChunks: [],
            timelineUuids: [],
            timelineUuids: Kw.timelineUuids
          })
        } catch (aw) {
          console.warn(`Session replay couldn't drop the timeline events it sent of ${Pw.recordingId} from its journal.`, aw)
        }
      }, Qw = async Dw => {
        let uw = !1;
        if (pw()) {
          const pw = await gw(ww, Pw, jw);
          if ("retryLater" === Dw && "uploaded" === pw) {
            uw = !0;
            try {
              var tw;
              const Uw = Lw.tails.find((ww => {
                  let {
                    chunkIndex: Pw
                  } = ww;
                  return !Kw.domTailChunks.includes(Pw)
                })),
                Fw = null !== (tw = null === Uw || void 0 === Uw ? void 0 : Uw.sequence) && void 0 !== tw ? tw : Lw.nextSequence;
              await ww.store.forgetSent({
                ...Pw,
                nextVideoSequence: ow.nextSequence,
                nextDomSequence: Fw
              }, Kw)
            } catch (aw) {
              console.warn(`Session replay couldn't drop what it sent of ${Pw.recordingId} from its journal.`, aw)
            }
          }
          if ("refused" === pw && Fw.size > 0) return {
            ...Uw,
            outcome: "refused"
          }
        }
        return "retryLater" !== Dw || uw || await ew(), {
          ...Uw,
          outcome: Dw
        }
      };
      for (const {
          segmentId: hw,
          landed: gw,
          tail: Aw
        }
        of ow.segments)
        if (!Fw.has(hw)) {
          if (null !== gw && jw.videoSegments.push(gw), null !== Aw) {
            const Fw = await Zw(ww, Pw, {
              kind: "video",
              sequence: Aw.sequence,
              contentType: "video/mp4",
              bytes: () => ww.mux(Aw.header, Aw.chunks)
            });
            if ("retryLater" === Fw) return await Qw(Fw);
            "refused" === Fw ? tw = !0 : (jw.videoSegments.push({
              sequence: Aw.sequence,
              ...mw(Aw.header, Aw.chunks)
            }), Uw.videoSegments++)
          }
          Kw.videoSegmentIds.push(hw)
        } const Ew = [...Dw.telemetry].sort(((ww, Pw) => ww.sequence - Pw.sequence));
      for (const hw of Ew) {
        const Fw = hw.landed ? "uploaded" : await Zw(ww, Pw, {
          kind: "telemetry",
          sequence: hw.sequence,
          contentType: "application/octet-stream",
          bytes: async () => hw.bytes
        });
        if ("retryLater" === Fw) return await Qw(Fw);
        Kw.telemetrySequences.push(hw.sequence), "refused" !== Fw ? (jw.telemetrySegments.push({
          sequence: hw.sequence,
          startMs: Math.round(hw.startMs),
          endMs: Math.round(hw.endMs)
        }), Uw.telemetrySegments++) : tw = !0
      }
      const Ww = [...Dw.dom].sort(((ww, Pw) => ww.sequence - Pw.sequence));
      for (const {
          sequence: hw,
          chunk: gw,
          bytes: Aw
        }
        of Ww) {
        const Fw = null === Aw ? "uploaded" : await Zw(ww, Pw, {
          kind: "dom",
          sequence: hw,
          contentType: "application/octet-stream",
          bytes: async () => Aw
        });
        if ("retryLater" === Fw) return await Qw(Fw);
        Kw.domSequences.push(hw), uw.push({
          sequence: hw,
          ...gw
        }), "uploaded" === Fw && Uw.domSegments++
      }
      for (const {
          chunkIndex: hw,
          sequence: gw,
          text: Aw,
          last: lw
        }
        of Lw.tails) {
        let Fw;
        const Dw = await Zw(ww, Pw, {
          kind: "dom",
          sequence: gw,
          contentType: "application/octet-stream",
          bytes: async () => (Fw = await ww.packDom(Aw), Fw.bytes.buffer)
        });
        if ("retryLater" === Dw) return await Qw(Dw);
        if (Kw.domTailChunks.push(hw), "refused" === Dw) {
          tw = !0;
          continue
        }
        const {
          bytes: jw,
          inflatedBytes: pw
        } = Fw, {
          startMs: ow,
          endMs: Lw,
          summary: ew
        } = lw;
        uw.push({
          sequence: gw,
          startMs: ow,
          endMs: Lw,
          byteLength: jw.byteLength,
          summary: {
            ...ew,
            size: pw
          }
        }), Uw.domSegments++
      }
      const nw = await async function(ww, Pw, Uw, Fw) {
        var Dw;
        const uw = null === (Dw = Pw.endpoints) || void 0 === Dw ? void 0 : Dw.timeline;
        let jw = 0;
        if (void 0 === uw || 0 === Uw.timeline.length) return {
          outcome: "done",
          sentEvents: jw
        };
        const pw = [...Uw.timeline].sort(((ww, Pw) => ww.event.timestampMs - Pw.event.timestampMs)).map((ww => {
            let {
              event: Pw
            } = ww;
            return Pw
          })),
          ow = (0, hw.h)(Pw.uploadToken, pw, uw, ww.nowMs());
        for (const [Lw, Kw] of ow.entries()) {
          if (!ww.mayStartUpload()) return {
            outcome: "retryLater",
            sentEvents: jw
          };
          const Pw = await ww.postTimeline(uw.url, {
            ...Kw,
            sentAtMs: ww.nowMs()
          });
          if ("retryLater" === Pw) return {
            outcome: Pw,
            sentEvents: jw
          };
          if ("refused" === Pw) {
            for (const {
                uuid: ww
              }
              of ow.slice(Lw).flatMap((ww => ww.events))) Fw.timelineUuids.push(ww);
            return {
              outcome: "done",
              sentEvents: jw
            }
          }
          for (const {
              uuid: ww
            }
            of Kw.events) Fw.timelineUuids.push(ww);
          "uploaded" === Pw && (jw += Kw.events.length)
        }
        return {
          outcome: "done",
          sentEvents: jw
        }
      }(ww, Pw, Dw, Kw);
      if (Uw.timelineEvents = nw.sentEvents, Fw.size > 0 || "retryLater" === nw.outcome) return await Qw("retryLater");
      if (!pw()) return tw ? {
        ...Uw,
        outcome: "refused"
      } : nw.sentEvents > 0 ? {
        ...Uw,
        outcome: "uploaded"
      } : Uw;
      const sw = await gw(ww, Pw, jw);
      return "retryLater" === sw && await ew(), {
        ...Uw,
        outcome: sw
      }
    }
    var Sw = Uw(42442),
      iw = Uw(42451);
    async function kw() {
      const ww = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!ew.b.supported || void 0 === ww) return;
      const Pw = new ew.b,
        Uw = new Sw.c,
        ow = new uw.c,
        Lw = await async function(ww) {
          const Pw = [];
          for (const Fw of await ww.store.listRecordings()) {
            let Dw = {
              recordingId: Fw.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0,
              timelineEvents: 0
            };
            try {
              await ww.withLock(Fw.recordingId, (async () => {
                const Pw = (await ww.store.listRecordings()).find((ww => {
                  let {
                    recordingId: Pw
                  } = ww;
                  return Pw === Fw.recordingId
                }));
                if (void 0 !== Pw) {
                  try {
                    Dw = await Yw(ww, Pw)
                  } catch (Uw) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${Fw.recordingId}; forgetting it.`, Uw), Dw = {
                      ...Dw,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== Dw.outcome && await ww.store.deleteRecording(Fw.recordingId)
                } else Dw = {
                  ...Dw,
                  outcome: "nothing"
                }
              }))
            } catch (Uw) {
              console.warn(`Session replay couldn't forget ${Fw.recordingId}'s journal.`, Uw)
            }
            Pw.push(Dw)
          }
          return Pw
        }({
          store: Pw,
          transportFor: ww => {
            var Pw;
            return new iw.h((null !== (Pw = ww.endpoints) && void 0 !== Pw ? Pw : (0, pw.d)()).segmentUploadUrl, {
              relay: Uw.for(ww)
            })
          },
          postManifest: (ww, Pw) => {
            var Uw;
            return (0, tw.c)((null !== (Uw = ww.endpoints) && void 0 !== Uw ? Uw : (0, pw.d)()).manifestUrl, Pw)
          },
          withLock: async (Pw, Uw) => {
            await ww.request((0, Qw.r)(Pw), {
              ifAvailable: !0
            }, (async ww => {
              null !== ww && await Uw()
            }))
          },
          postTimeline: hw.c,
          mux: fw,
          packDom: ww => ow.pack(ww).catch((() => (0, jw.b)(ww))),
          releaseJoined: Kw,
          nowMs: Date.now,
          lateUploadUntilMs: ww => {
            var Pw;
            return null !== (Pw = ww.lateUploadUntilMs) && void 0 !== Pw ? Pw : ww.expiresAtMs + Fw.f
          },
          mayStartUpload: () => !0
        }).finally((() => {
          ow.close()
        }));
      for (const Fw of Lw) "live" !== Fw.outcome && console.info(`Session replay: ${Fw.outcome} what an earlier page load left of ${Fw.recordingId} (${Fw.videoSegments} video, ${Fw.telemetrySegments} telemetry, ${Fw.domSegments} page recording, ${Fw.timelineEvents} timeline events).`);
      0 === (await Pw.listRecordings()).length && Dw.h.removeItem(Qw.l)
    }
  },
  42495: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => ow,
      d: () => pw,
      h: () => jw
    });
    var Fw = Uw(42423),
      Dw = Uw(1555);
    const uw = 3e4;

    function jw(ww, Pw, Uw, Dw) {
      const uw = (0, Fw.h)(JSON.stringify({
          uploadToken: ww,
          sentAtMs: Dw,
          events: []
        })),
        jw = [];
      let pw = [],
        ow = uw;
      for (const Lw of Pw) {
        const Pw = (0, Fw.h)(JSON.stringify(Lw)) + 1;
        pw.length > 0 && (pw.length >= Uw.maxEvents || ow + Pw > Uw.maxBodyBytes) && (jw.push({
          uploadToken: ww,
          sentAtMs: Dw,
          events: pw
        }), pw = [], ow = uw), pw.push(Lw), ow += Pw
      }
      return pw.length > 0 && jw.push({
        uploadToken: ww,
        sentAtMs: Dw,
        events: pw
      }), jw
    }
    async function pw(ww) {
      if (!ww.ok) return {
        outcome: 408 === ww.status || 429 === ww.status || ww.status >= 500 ? "retryLater" : "dropped"
      };
      const Pw = await ww.json();
      return "rejected" in Pw ? {
        outcome: Pw.retryable ? "retryLater" : "refused",
        reason: Pw.reason
      } : {
        outcome: "sent"
      }
    }
    async function ow(ww, Pw, Uw) {
      const Fw = (0, Dw.t)(uw);
      try {
        const uw = await fetch(ww, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(Pw),
            signal: void 0 === Uw ? Fw : (0, Dw.m)([Fw, Uw])
          }),
          {
            outcome: jw,
            reason: ow
          } = await pw(uw);
        return "refused" === jw || "dropped" === jw ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==ow&&void 0!==ow?ow:uw.status}`), jw) : "sent" === jw ? "uploaded" : "retryLater"
      } catch (jw) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", jw), "retryLater"
      }
    }
  },
  42564: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);