export const id = 71;
export const ids = [71];
export const modules = {
  43713: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      recoverReplayTails: () => Ob
    });
    var Yb = Qb(43597),
      Vb = Qb(40),
      Hb = Qb(43584),
      Sb = Qb(43557),
      rb = Qb(43593),
      fb = Qb(1497);
    const mb = 35e3;
    async function Ab(bb, Lb, Qb) {
      const Yb = {
          token: bb.token,
          sequence: Lb
        },
        Vb = (0, fb.w)(mb),
        Hb = void 0 === Qb ? Vb : (0, fb.n)([Qb, Vb]);
      let Sb = !1;
      try {
        const Lb = await fetch(bb.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(Yb),
          signal: Hb
        });
        if (503 === Lb.status) {
          const {
            reason: bb
          } = await Lb.json();
          Sb = "release_retrying" === bb || "shutting_down" === bb
        }
        if (!Lb.ok) throw new Error(`HTTP ${Lb.status}`);
        const Qb = await Lb.json();
        return "stored" === Qb.outcome ? Qb.stored : null
      } catch (rb) {
        if (Hb.aborted || Sb) throw rb;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${Lb}; uploading it from the journal.`, rb), null
      }
    }
    var Fb = Qb(43617),
      wb = Qb(43670),
      Xb = Qb(6334),
      Gb = Qb(43706);
    var Tb = Qb(43626);
    async function kb(bb, Lb, Qb) {
      if (!bb.mayStartUpload()) return "retryLater";
      const {
        kind: Yb,
        sequence: Vb,
        contentType: Hb
      } = Qb;
      let Sb;
      try {
        Sb = await Qb.bytes()
      } catch (rb) {
        return console.warn(`Session replay couldn't mux late ${Yb} segment ${Vb}; skipping it.`, rb), "refused"
      }
      try {
        const Qb = bb.transportFor(Lb),
          rb = await Qb.requestPutUrl({
            uploadToken: Lb.uploadToken,
            kind: Yb,
            sequence: Vb,
            contentType: Hb,
            byteLength: Sb.byteLength,
            late: !0
          });
        return "rejected" in rb ? (console.warn(`Session replay late ${Yb} segment ${Vb} refused: ${rb.reason}`), rb.retryable ? "retryLater" : "refused") : (await Qb.put(rb.uploadUrl, Sb, Hb, rb.ifNoneMatch), "uploaded")
      } catch (rb) {
        return console.warn(`Session replay late ${Yb} segment ${Vb} upload failed; trying again later.`, rb), "retryLater"
      }
    }
    async function ib(bb, Lb, Qb) {
      var Yb;
      const Vb = bb.nowMs(),
        Hb = (null !== (Yb = Qb.domSegments) && void 0 !== Yb ? Yb : []).filter((bb => bb.endMs <= Vb));
      for (const Sb of [...Qb.videoSegments, ...Qb.telemetrySegments, ...Hb]) Qb.endedAtMs = Math.max(Qb.endedAtMs, Sb.endMs);
      for (const Sb of (0, Tb.h)({
          uploadToken: Lb.uploadToken,
          manifest: Qb,
          creatorGrants: [],
          late: !0
        })) {
        const Qb = await bb.postManifest(Lb, Sb);
        if ("uploaded" !== Qb) return Qb
      }
      return "uploaded"
    }
    var ab = Qb(43717),
      lb = Qb(43730),
      Nb = Qb(43771),
      sb = Qb(43802),
      xb = Qb(43782);
    class zb {
      constructor(bb, Lb, Qb, Yb, Vb) {
        this.frameDurationS = Qb, this.onFragment = Vb, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = Lb, this.lastTimestampUs = Lb;
        const Hb = bb => {
          this.boxes.push(bb)
        };
        this.output = new ab.c({
          format: new lb.f({
            fastStart: "fragmented",
            minimumFragmentDuration: Yb,
            onFtyp: Hb,
            onMoov: Hb,
            onMoof: Hb,
            onMdat: bb => {
              Hb(bb), this.fragmentDone()
            }
          }),
          target: new Nb.h
        }), this.source = new sb.j(bb), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(bb, Lb) {
        const Qb = new Uint8Array(bb.byteLength);
        bb.copyTo(Qb), this.addData(Qb, bb.type, bb.timestamp, Lb)
      }
      addData(bb, Lb, Qb, Yb) {
        const Vb = new xb.b(bb, Lb, (Qb - this.firstTimestampUs) / 1e6, this.frameDurationS),
          Hb = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, Qb), this.pending = this.pending.then((() => (this.addingTimestampUs = Qb, this.source.add(Vb, Hb ? {
          decoderConfig: Yb
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var bb;
        const Lb = Pb(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: Lb,
          endUs: null !== (bb = this.addingTimestampUs) && void 0 !== bb ? bb : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function Pb(bb) {
      const Lb = new Uint8Array(bb.reduce(((bb, Lb) => bb + Lb.byteLength), 0));
      let Qb = 0;
      for (const Yb of bb) Lb.set(Yb, Qb), Qb += Yb.byteLength;
      return Lb
    }
    Qb(43589);

    function gb(bb, Lb, Qb, Yb) {
      const Vb = bb / 1e3 + Qb;
      return {
        startMs: Vb,
        endMs: Vb + Lb / 1e3 + 1e3 / Yb
      }
    }
    const Jb = 2,
      eb = 18e5;

    function Kb(bb, Lb) {
      const Qb = Lb[Lb.length - 1].timestampUs - bb.firstTimestampUs,
        {
          startMs: Yb,
          endMs: Vb
        } = gb(bb.firstTimestampUs, Qb, bb.epochOffsetMs, bb.fps);
      return {
        startMs: Math.round(Yb),
        endMs: Math.round(Vb),
        width: bb.width,
        height: bb.height,
        codec: bb.codec
      }
    }
    async function pb(bb, Lb) {
      const Qb = [],
        Yb = new zb(bb.containerCodec, bb.firstTimestampUs, 1 / bb.fps, Jb, (bb => {
          let {
            bytes: Lb
          } = bb;
          Qb.push(Lb)
        }));
      for (const Vb of Lb) Yb.addData(Vb.data, Vb.key ? "key" : "delta", Vb.timestampUs, bb.decoderConfig);
      return await Yb.finish(), Pb(Qb).buffer
    }

    function Mb(bb, Lb, Qb) {
      var Yb;
      const Vb = null === (Yb = bb.videoProgress) || void 0 === Yb ? void 0 : Yb.find((bb => bb.segmentId === Lb));
      return void 0 !== Vb && (null === Qb || Vb.partsLanded > Qb.partsLanded) ? Vb : Qb
    }
    const ob = 6e5;
    async function jb(bb, Lb) {
      const Qb = {
        recordingId: Lb.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0,
        timelineEvents: 0
      };
      if (bb.nowMs() > bb.lateUploadUntilMs(Lb) - ob) return {
        ...Qb,
        outcome: "expired"
      };
      const Yb = new Set;
      let Vb;
      try {
        Vb = await async function(bb, Lb, Qb, Yb) {
          const {
            partJoiner: Vb
          } = Lb;
          if (void 0 === Vb) return Qb;
          const Hb = bb.nowMs() > Lb.manifest.endedAtMs + eb,
            Sb = new Map;
          for (const {
              header: fb,
              sequence: mb,
              progress: Ab
            }
            of Qb.video)
            if (null !== mb && null === Mb(Lb, fb.segmentId, Ab)) {
              let Lb;
              try {
                Lb = await bb.releaseJoined(Vb, mb)
              } catch (rb) {
                if (!Hb) {
                  Yb.add(fb.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${mb} in time; uploading it from the journal.`, rb), Lb = null
              }
              null !== Lb && Sb.set(fb.segmentId, Lb)
            } return {
            ...Qb,
            joined: Sb
          }
        }(bb, Lb, await bb.store.read(Lb), Yb)
      } catch (sb) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${Lb.recordingId}; trying again later.`, sb), {
          ...Qb,
          outcome: "retryLater"
        }
      }
      const Hb = [],
        Sb = {
          ...Lb.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...Vb.dom.length + Vb.domTails.length > 0 ? {
            domSegments: Hb
          } : {}
        },
        rb = () => Sb.videoSegments.length + Sb.telemetrySegments.length + Hb.length > 0,
        fb = function(bb, Lb) {
          let Qb = bb.video.reduce(((bb, Lb) => {
            let {
              sequence: Qb
            } = Lb;
            return null === Qb ? bb : Math.max(bb, Qb + 1)
          }), Lb.nextVideoSequence);
          return {
            segments: [...bb.video].sort(((bb, Lb) => bb.header.segmentId - Lb.header.segmentId)).map((Yb => {
              var Vb, Hb, Sb;
              let {
                header: rb,
                sequence: fb,
                progress: mb,
                chunks: Ab
              } = Yb;
              const Fb = Mb(Lb, rb.segmentId, mb),
                wb = null === (Vb = bb.joined) || void 0 === Vb ? void 0 : Vb.get(rb.segmentId),
                Xb = null !== fb && void 0 !== wb ? {
                  sequence: fb,
                  ...wb.meta
                } : null !== fb && null !== Fb ? {
                  sequence: fb,
                  ...Fb.meta,
                  startMs: Math.round(Fb.meta.startMs),
                  endMs: Math.round(Fb.meta.endMs),
                  parts: Fb.partsLanded
                } : null,
                Gb = null !== (Hb = null !== (Sb = null === wb || void 0 === wb ? void 0 : wb.completeUntilUs) && void 0 !== Sb ? Sb : null === Fb || void 0 === Fb ? void 0 : Fb.completeUntilUs) && void 0 !== Hb ? Hb : null,
                Tb = function(bb) {
                  const Lb = [...bb].sort(((bb, Lb) => bb.index - Lb.index)),
                    Qb = [];
                  for (const Yb of Lb) {
                    if (0 === Qb.length ? !Yb.key : Yb.index !== Qb[0].index + Qb.length) break;
                    Qb.push(Yb)
                  }
                  return Qb
                }(null === Gb ? Ab : Ab.filter((bb => bb.timestampUs >= Gb))),
                kb = 0 === Tb.length ? null : {
                  sequence: Qb++,
                  header: {
                    ...rb,
                    firstTimestampUs: Tb[0].timestampUs
                  },
                  chunks: Tb
                };
              return {
                segmentId: rb.segmentId,
                landed: Xb,
                tail: kb
              }
            })),
            nextSequence: Qb
          }
        }(Vb, Lb),
        mb = function(bb, Lb) {
          var Qb;
          let Yb = bb.dom.reduce(((bb, Lb) => {
            let {
              sequence: Qb
            } = Lb;
            return Math.max(bb, Qb + 1)
          }), null !== (Qb = Lb.nextDomSequence) && void 0 !== Qb ? Qb : 0);
          const Vb = [...bb.domTails].sort(((bb, Lb) => bb.chunkIndex - Lb.chunkIndex || bb.fromChar - Lb.fromChar)),
            Hb = [];
          for (const Sb of Vb) {
            const bb = Hb[Hb.length - 1],
              Lb = (null === bb || void 0 === bb ? void 0 : bb.chunkIndex) === Sb.chunkIndex;
            Sb.fromChar === (Lb ? bb.text.length : 0) && (Lb ? (bb.text += Sb.text, bb.last = Sb) : Hb.push({
              chunkIndex: Sb.chunkIndex,
              sequence: Yb++,
              text: Sb.text,
              last: Sb
            }))
          }
          return {
            tails: Hb,
            nextSequence: Yb
          }
        }(Vb, Lb),
        Ab = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: [],
          timelineUuids: []
        };
      let Fb = !1;
      const wb = async () => {
        if (0 !== Ab.timelineUuids.length) try {
          await bb.store.forgetSent(Lb, {
            videoSegmentIds: [],
            telemetrySequences: [],
            domSequences: [],
            domTailChunks: [],
            timelineUuids: [],
            timelineUuids: Ab.timelineUuids
          })
        } catch (sb) {
          console.warn(`Session replay couldn't drop the timeline events it sent of ${Lb.recordingId} from its journal.`, sb)
        }
      }, Xb = async Vb => {
        let Hb = !1;
        if (rb()) {
          const rb = await ib(bb, Lb, Sb);
          if ("retryLater" === Vb && "uploaded" === rb) {
            Hb = !0;
            try {
              var Fb;
              const Qb = mb.tails.find((bb => {
                  let {
                    chunkIndex: Lb
                  } = bb;
                  return !Ab.domTailChunks.includes(Lb)
                })),
                Yb = null !== (Fb = null === Qb || void 0 === Qb ? void 0 : Qb.sequence) && void 0 !== Fb ? Fb : mb.nextSequence;
              await bb.store.forgetSent({
                ...Lb,
                nextVideoSequence: fb.nextSequence,
                nextDomSequence: Yb
              }, Ab)
            } catch (sb) {
              console.warn(`Session replay couldn't drop what it sent of ${Lb.recordingId} from its journal.`, sb)
            }
          }
          if ("refused" === rb && Yb.size > 0) return {
            ...Qb,
            outcome: "refused"
          }
        }
        return "retryLater" !== Vb || Hb || await wb(), {
          ...Qb,
          outcome: Vb
        }
      };
      for (const {
          segmentId: Gb,
          landed: ib,
          tail: xb
        }
        of fb.segments)
        if (!Yb.has(Gb)) {
          if (null !== ib && Sb.videoSegments.push(ib), null !== xb) {
            const Yb = await kb(bb, Lb, {
              kind: "video",
              sequence: xb.sequence,
              contentType: "video/mp4",
              bytes: () => bb.mux(xb.header, xb.chunks)
            });
            if ("retryLater" === Yb) return await Xb(Yb);
            "refused" === Yb ? Fb = !0 : (Sb.videoSegments.push({
              sequence: xb.sequence,
              ...Kb(xb.header, xb.chunks)
            }), Qb.videoSegments++)
          }
          Ab.videoSegmentIds.push(Gb)
        } const Tb = [...Vb.telemetry].sort(((bb, Lb) => bb.sequence - Lb.sequence));
      for (const Gb of Tb) {
        const Yb = Gb.landed ? "uploaded" : await kb(bb, Lb, {
          kind: "telemetry",
          sequence: Gb.sequence,
          contentType: "application/octet-stream",
          bytes: async () => Gb.bytes
        });
        if ("retryLater" === Yb) return await Xb(Yb);
        Ab.telemetrySequences.push(Gb.sequence), "refused" !== Yb ? (Sb.telemetrySegments.push({
          sequence: Gb.sequence,
          startMs: Math.round(Gb.startMs),
          endMs: Math.round(Gb.endMs)
        }), Qb.telemetrySegments++) : Fb = !0
      }
      const ab = [...Vb.dom].sort(((bb, Lb) => bb.sequence - Lb.sequence));
      for (const {
          sequence: Gb,
          chunk: ib,
          bytes: xb
        }
        of ab) {
        const Yb = null === xb ? "uploaded" : await kb(bb, Lb, {
          kind: "dom",
          sequence: Gb,
          contentType: "application/octet-stream",
          bytes: async () => xb
        });
        if ("retryLater" === Yb) return await Xb(Yb);
        Ab.domSequences.push(Gb), Hb.push({
          sequence: Gb,
          ...ib
        }), "uploaded" === Yb && Qb.domSegments++
      }
      for (const {
          chunkIndex: Gb,
          sequence: ib,
          text: xb,
          last: zb
        }
        of mb.tails) {
        let Yb;
        const Vb = await kb(bb, Lb, {
          kind: "dom",
          sequence: ib,
          contentType: "application/octet-stream",
          bytes: async () => (Yb = await bb.packDom(xb), Yb.bytes.buffer)
        });
        if ("retryLater" === Vb) return await Xb(Vb);
        if (Ab.domTailChunks.push(Gb), "refused" === Vb) {
          Fb = !0;
          continue
        }
        const {
          bytes: Sb,
          inflatedBytes: rb
        } = Yb, {
          startMs: fb,
          endMs: mb,
          summary: wb
        } = zb;
        Hb.push({
          sequence: ib,
          startMs: fb,
          endMs: mb,
          byteLength: Sb.byteLength,
          summary: {
            ...wb,
            size: rb
          }
        }), Qb.domSegments++
      }
      const lb = await async function(bb, Lb, Qb, Yb) {
        var Vb;
        const Hb = null === (Vb = Lb.endpoints) || void 0 === Vb ? void 0 : Vb.timeline;
        let Sb = 0;
        if (void 0 === Hb || 0 === Qb.timeline.length) return {
          outcome: "done",
          sentEvents: Sb
        };
        const rb = [...Qb.timeline].sort(((bb, Lb) => bb.event.timestampMs - Lb.event.timestampMs)).map((bb => {
            let {
              event: Lb
            } = bb;
            return Lb
          })),
          fb = (0, Gb.j)(Lb.uploadToken, rb, Hb, bb.nowMs());
        for (const [mb, Ab] of fb.entries()) {
          if (!bb.mayStartUpload()) return {
            outcome: "retryLater",
            sentEvents: Sb
          };
          const Lb = await bb.postTimeline(Hb.url, {
            ...Ab,
            sentAtMs: bb.nowMs()
          });
          if ("retryLater" === Lb) return {
            outcome: Lb,
            sentEvents: Sb
          };
          if ("refused" === Lb) {
            for (const {
                uuid: bb
              }
              of fb.slice(mb).flatMap((bb => bb.events))) Yb.timelineUuids.push(bb);
            return {
              outcome: "done",
              sentEvents: Sb
            }
          }
          for (const {
              uuid: bb
            }
            of Ab.events) Yb.timelineUuids.push(bb);
          "uploaded" === Lb && (Sb += Ab.events.length)
        }
        return {
          outcome: "done",
          sentEvents: Sb
        }
      }(bb, Lb, Vb, Ab);
      if (Qb.timelineEvents = lb.sentEvents, Yb.size > 0 || "retryLater" === lb.outcome) return await Xb("retryLater");
      if (!rb()) return Fb ? {
        ...Qb,
        outcome: "refused"
      } : lb.sentEvents > 0 ? {
        ...Qb,
        outcome: "uploaded"
      } : Qb;
      const Nb = await ib(bb, Lb, Sb);
      return "retryLater" === Nb && await wb(), {
        ...Qb,
        outcome: Nb
      }
    }
    var Ib = Qb(43633),
      Eb = Qb(43647);
    async function Ob() {
      const bb = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!wb.e.supported || void 0 === bb) return;
      const Lb = new wb.e,
        Qb = new Ib.d,
        fb = new Hb.c,
        mb = await async function(bb) {
          const Lb = [];
          for (const Yb of await bb.store.listRecordings()) {
            let Vb = {
              recordingId: Yb.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0,
              timelineEvents: 0
            };
            try {
              await bb.withLock(Yb.recordingId, (async () => {
                const Lb = (await bb.store.listRecordings()).find((bb => {
                  let {
                    recordingId: Lb
                  } = bb;
                  return Lb === Yb.recordingId
                }));
                if (void 0 !== Lb) {
                  try {
                    Vb = await jb(bb, Lb)
                  } catch (Qb) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${Yb.recordingId}; forgetting it.`, Qb), Vb = {
                      ...Vb,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== Vb.outcome && await bb.store.deleteRecording(Yb.recordingId)
                } else Vb = {
                  ...Vb,
                  outcome: "nothing"
                }
              }))
            } catch (Qb) {
              console.warn(`Session replay couldn't forget ${Yb.recordingId}'s journal.`, Qb)
            }
            Lb.push(Vb)
          }
          return Lb
        }({
          store: Lb,
          transportFor: bb => {
            var Lb;
            return new Eb.e((null !== (Lb = bb.endpoints) && void 0 !== Lb ? Lb : (0, rb.d)()).segmentUploadUrl, {
              relay: Qb.for(bb)
            })
          },
          postManifest: (bb, Lb) => {
            var Qb;
            return (0, Fb.e)((null !== (Qb = bb.endpoints) && void 0 !== Qb ? Qb : (0, rb.d)()).manifestUrl, Lb)
          },
          withLock: async (Lb, Qb) => {
            await bb.request((0, Xb.v)(Lb), {
              ifAvailable: !0
            }, (async bb => {
              null !== bb && await Qb()
            }))
          },
          postTimeline: Gb.c,
          mux: pb,
          packDom: bb => fb.pack(bb).catch((() => (0, Sb.d)(bb))),
          releaseJoined: Ab,
          nowMs: Date.now,
          lateUploadUntilMs: bb => {
            var Lb;
            return null !== (Lb = bb.lateUploadUntilMs) && void 0 !== Lb ? Lb : bb.expiresAtMs + Yb.g
          },
          mayStartUpload: () => !0
        }).finally((() => {
          fb.close()
        }));
      for (const Yb of mb) "live" !== Yb.outcome && console.info(`Session replay: ${Yb.outcome} what an earlier page load left of ${Yb.recordingId} (${Yb.videoSegments} video, ${Yb.telemetrySegments} telemetry, ${Yb.domSegments} page recording, ${Yb.timelineEvents} timeline events).`);
      0 === (await Lb.listRecordings()).length && Vb.j.removeItem(Xb.l)
    }
  },
  43706: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => fb,
      f: () => rb,
      j: () => Sb
    });
    var Yb = Qb(43608),
      Vb = Qb(1497);
    const Hb = 3e4;

    function Sb(bb, Lb, Qb, Vb) {
      const Hb = (0, Yb.k)(JSON.stringify({
          uploadToken: bb,
          sentAtMs: Vb,
          events: []
        })),
        Sb = [];
      let rb = [],
        fb = Hb;
      for (const mb of Lb) {
        const Lb = (0, Yb.k)(JSON.stringify(mb)) + 1;
        rb.length > 0 && (rb.length >= Qb.maxEvents || fb + Lb > Qb.maxBodyBytes) && (Sb.push({
          uploadToken: bb,
          sentAtMs: Vb,
          events: rb
        }), rb = [], fb = Hb), rb.push(mb), fb += Lb
      }
      return rb.length > 0 && Sb.push({
        uploadToken: bb,
        sentAtMs: Vb,
        events: rb
      }), Sb
    }
    async function rb(bb) {
      if (!bb.ok) return {
        outcome: 408 === bb.status || 429 === bb.status || bb.status >= 500 ? "retryLater" : "dropped"
      };
      const Lb = await bb.json();
      return "rejected" in Lb ? {
        outcome: Lb.retryable ? "retryLater" : "refused",
        reason: Lb.reason
      } : {
        outcome: "sent"
      }
    }
    async function fb(bb, Lb, Qb) {
      const Yb = (0, Vb.w)(Hb);
      try {
        const Hb = await fetch(bb, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(Lb),
            signal: void 0 === Qb ? Yb : (0, Vb.n)([Yb, Qb])
          }),
          {
            outcome: Sb,
            reason: fb
          } = await rb(Hb);
        return "refused" === Sb || "dropped" === Sb ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==fb&&void 0!==fb?fb:Hb.status}`), Sb) : "sent" === Sb ? "uploaded" : "retryLater"
      } catch (Sb) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", Sb), "retryLater"
      }
    }
  },
  43775: () => {}
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);