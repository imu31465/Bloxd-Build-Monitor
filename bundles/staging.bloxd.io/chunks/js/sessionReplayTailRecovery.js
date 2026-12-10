export const id = 72;
export const ids = [72];
export const modules = {
  40980: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      recoverReplayTails: () => Gr
    });
    var mr = or(40874),
      xr = or(37),
      Vr = or(40858),
      Zr = or(40827),
      dr = or(40865),
      Rr = or(1354);
    const gr = 35e3;
    async function Xr(rr, Wr, or) {
      const mr = {
          token: rr.token,
          sequence: Wr
        },
        xr = (0, Rr.u)(gr),
        Vr = void 0 === or ? xr : (0, Rr.j)([or, xr]);
      let Zr = !1;
      try {
        const Wr = await fetch(rr.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(mr),
          signal: Vr
        });
        if (503 === Wr.status) {
          const {
            reason: rr
          } = await Wr.json();
          Zr = "release_retrying" === rr || "shutting_down" === rr
        }
        if (!Wr.ok) throw new Error(`HTTP ${Wr.status}`);
        const or = await Wr.json();
        return "stored" === or.outcome ? or.stored : null
      } catch (dr) {
        if (Vr.aborted || Zr) throw dr;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${Wr}; uploading it from the journal.`, dr), null
      }
    }
    var nr = or(40891),
      Sr = or(40945),
      Er = or(6518),
      Br = or(40972);
    var Nr = or(40898);
    async function Ur(rr, Wr, or) {
      if (!rr.mayStartUpload()) return "retryLater";
      const {
        kind: mr,
        sequence: xr,
        contentType: Vr
      } = or;
      let Zr;
      try {
        Zr = await or.bytes()
      } catch (dr) {
        return console.warn(`Session replay couldn't mux late ${mr} segment ${xr}; skipping it.`, dr), "refused"
      }
      try {
        const or = rr.transportFor(Wr),
          dr = await or.requestPutUrl({
            uploadToken: Wr.uploadToken,
            kind: mr,
            sequence: xr,
            contentType: Vr,
            byteLength: Zr.byteLength,
            late: !0
          });
        return "rejected" in dr ? (console.warn(`Session replay late ${mr} segment ${xr} refused: ${dr.reason}`), dr.retryable ? "retryLater" : "refused") : (await or.put(dr.uploadUrl, Zr, Vr, dr.ifNoneMatch), "uploaded")
      } catch (dr) {
        return console.warn(`Session replay late ${mr} segment ${xr} upload failed; trying again later.`, dr), "retryLater"
      }
    }
    async function zr(rr, Wr, or) {
      var mr;
      const xr = rr.nowMs(),
        Vr = (null !== (mr = or.domSegments) && void 0 !== mr ? mr : []).filter((rr => rr.endMs <= xr));
      for (const Zr of [...or.videoSegments, ...or.telemetrySegments, ...Vr]) or.endedAtMs = Math.max(or.endedAtMs, Zr.endMs);
      for (const Zr of (0, Nr.e)({
          uploadToken: Wr.uploadToken,
          manifest: or,
          creatorGrants: [],
          late: !0
        })) {
        const or = await rr.postManifest(Wr, Zr);
        if ("uploaded" !== or) return or
      }
      return "uploaded"
    }
    var Dr = or(40985),
      pr = or(41003),
      Kr = or(41064),
      Lr = or(41091),
      lr = or(41077);
    class Qr {
      constructor(rr, Wr, or, mr, xr) {
        this.frameDurationS = or, this.onFragment = xr, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = Wr, this.lastTimestampUs = Wr;
        const Vr = rr => {
          this.boxes.push(rr)
        };
        this.output = new Dr.c({
          format: new pr.f({
            fastStart: "fragmented",
            minimumFragmentDuration: mr,
            onFtyp: Vr,
            onMoov: Vr,
            onMoof: Vr,
            onMdat: rr => {
              Vr(rr), this.fragmentDone()
            }
          }),
          target: new Kr.f
        }), this.source = new Lr.k(rr), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(rr, Wr) {
        const or = new Uint8Array(rr.byteLength);
        rr.copyTo(or), this.addData(or, rr.type, rr.timestamp, Wr)
      }
      addData(rr, Wr, or, mr) {
        const xr = new lr.c(rr, Wr, (or - this.firstTimestampUs) / 1e6, this.frameDurationS),
          Vr = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, or), this.pending = this.pending.then((() => (this.addingTimestampUs = or, this.source.add(xr, Vr ? {
          decoderConfig: mr
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var rr;
        const Wr = Fr(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: Wr,
          endUs: null !== (rr = this.addingTimestampUs) && void 0 !== rr ? rr : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function Fr(rr) {
      const Wr = new Uint8Array(rr.reduce(((rr, Wr) => rr + Wr.byteLength), 0));
      let or = 0;
      for (const mr of rr) Wr.set(mr, or), or += mr.byteLength;
      return Wr
    }
    or(40862);

    function ar(rr, Wr, or, mr) {
      const xr = rr / 1e3 + or;
      return {
        startMs: xr,
        endMs: xr + Wr / 1e3 + 1e3 / mr
      }
    }
    const Cr = 2,
      Ar = 18e5;

    function fr(rr, Wr) {
      const or = Wr[Wr.length - 1].timestampUs - rr.firstTimestampUs,
        {
          startMs: mr,
          endMs: xr
        } = ar(rr.firstTimestampUs, or, rr.epochOffsetMs, rr.fps);
      return {
        startMs: Math.round(mr),
        endMs: Math.round(xr),
        width: rr.width,
        height: rr.height,
        codec: rr.codec
      }
    }
    async function wr(rr, Wr) {
      const or = [],
        mr = new Qr(rr.containerCodec, rr.firstTimestampUs, 1 / rr.fps, Cr, (rr => {
          let {
            bytes: Wr
          } = rr;
          or.push(Wr)
        }));
      for (const xr of Wr) mr.addData(xr.data, xr.key ? "key" : "delta", xr.timestampUs, rr.decoderConfig);
      return await mr.finish(), Fr(or).buffer
    }

    function Or(rr, Wr, or) {
      var mr;
      const xr = null === (mr = rr.videoProgress) || void 0 === mr ? void 0 : mr.find((rr => rr.segmentId === Wr));
      return void 0 !== xr && (null === or || xr.partsLanded > or.partsLanded) ? xr : or
    }
    const kr = 6e5;
    async function hr(rr, Wr) {
      const or = {
        recordingId: Wr.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0,
        timelineEvents: 0
      };
      if (rr.nowMs() > rr.lateUploadUntilMs(Wr) - kr) return {
        ...or,
        outcome: "expired"
      };
      const mr = new Set;
      let xr;
      try {
        xr = await async function(rr, Wr, or, mr) {
          const {
            partJoiner: xr
          } = Wr;
          if (void 0 === xr) return or;
          const Vr = rr.nowMs() > Wr.manifest.endedAtMs + Ar,
            Zr = new Map;
          for (const {
              header: Rr,
              sequence: gr,
              progress: Xr
            }
            of or.video)
            if (null !== gr && null === Or(Wr, Rr.segmentId, Xr)) {
              let Wr;
              try {
                Wr = await rr.releaseJoined(xr, gr)
              } catch (dr) {
                if (!Vr) {
                  mr.add(Rr.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${gr} in time; uploading it from the journal.`, dr), Wr = null
              }
              null !== Wr && Zr.set(Rr.segmentId, Wr)
            } return {
            ...or,
            joined: Zr
          }
        }(rr, Wr, await rr.store.read(Wr), mr)
      } catch (Lr) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${Wr.recordingId}; trying again later.`, Lr), {
          ...or,
          outcome: "retryLater"
        }
      }
      const Vr = [],
        Zr = {
          ...Wr.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...xr.dom.length + xr.domTails.length > 0 ? {
            domSegments: Vr
          } : {}
        },
        dr = () => Zr.videoSegments.length + Zr.telemetrySegments.length + Vr.length > 0,
        Rr = function(rr, Wr) {
          let or = rr.video.reduce(((rr, Wr) => {
            let {
              sequence: or
            } = Wr;
            return null === or ? rr : Math.max(rr, or + 1)
          }), Wr.nextVideoSequence);
          return {
            segments: [...rr.video].sort(((rr, Wr) => rr.header.segmentId - Wr.header.segmentId)).map((mr => {
              var xr, Vr, Zr;
              let {
                header: dr,
                sequence: Rr,
                progress: gr,
                chunks: Xr
              } = mr;
              const nr = Or(Wr, dr.segmentId, gr),
                Sr = null === (xr = rr.joined) || void 0 === xr ? void 0 : xr.get(dr.segmentId),
                Er = null !== Rr && void 0 !== Sr ? {
                  sequence: Rr,
                  ...Sr.meta
                } : null !== Rr && null !== nr ? {
                  sequence: Rr,
                  ...nr.meta,
                  startMs: Math.round(nr.meta.startMs),
                  endMs: Math.round(nr.meta.endMs),
                  parts: nr.partsLanded
                } : null,
                Br = null !== (Vr = null !== (Zr = null === Sr || void 0 === Sr ? void 0 : Sr.completeUntilUs) && void 0 !== Zr ? Zr : null === nr || void 0 === nr ? void 0 : nr.completeUntilUs) && void 0 !== Vr ? Vr : null,
                Nr = function(rr) {
                  const Wr = [...rr].sort(((rr, Wr) => rr.index - Wr.index)),
                    or = [];
                  for (const mr of Wr) {
                    if (0 === or.length ? !mr.key : mr.index !== or[0].index + or.length) break;
                    or.push(mr)
                  }
                  return or
                }(null === Br ? Xr : Xr.filter((rr => rr.timestampUs >= Br))),
                Ur = 0 === Nr.length ? null : {
                  sequence: or++,
                  header: {
                    ...dr,
                    firstTimestampUs: Nr[0].timestampUs
                  },
                  chunks: Nr
                };
              return {
                segmentId: dr.segmentId,
                landed: Er,
                tail: Ur
              }
            })),
            nextSequence: or
          }
        }(xr, Wr),
        gr = function(rr, Wr) {
          var or;
          let mr = rr.dom.reduce(((rr, Wr) => {
            let {
              sequence: or
            } = Wr;
            return Math.max(rr, or + 1)
          }), null !== (or = Wr.nextDomSequence) && void 0 !== or ? or : 0);
          const xr = [...rr.domTails].sort(((rr, Wr) => rr.chunkIndex - Wr.chunkIndex || rr.fromChar - Wr.fromChar)),
            Vr = [];
          for (const Zr of xr) {
            const rr = Vr[Vr.length - 1],
              Wr = (null === rr || void 0 === rr ? void 0 : rr.chunkIndex) === Zr.chunkIndex;
            Zr.fromChar === (Wr ? rr.text.length : 0) && (Wr ? (rr.text += Zr.text, rr.last = Zr) : Vr.push({
              chunkIndex: Zr.chunkIndex,
              sequence: mr++,
              text: Zr.text,
              last: Zr
            }))
          }
          return {
            tails: Vr,
            nextSequence: mr
          }
        }(xr, Wr),
        Xr = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: [],
          timelineUuids: []
        };
      let nr = !1;
      const Sr = async () => {
        if (0 !== Xr.timelineUuids.length) try {
          await rr.store.forgetSent(Wr, {
            videoSegmentIds: [],
            telemetrySequences: [],
            domSequences: [],
            domTailChunks: [],
            timelineUuids: [],
            timelineUuids: Xr.timelineUuids
          })
        } catch (Lr) {
          console.warn(`Session replay couldn't drop the timeline events it sent of ${Wr.recordingId} from its journal.`, Lr)
        }
      }, Er = async xr => {
        let Vr = !1;
        if (dr()) {
          const dr = await zr(rr, Wr, Zr);
          if ("retryLater" === xr && "uploaded" === dr) {
            Vr = !0;
            try {
              var nr;
              const or = gr.tails.find((rr => {
                  let {
                    chunkIndex: Wr
                  } = rr;
                  return !Xr.domTailChunks.includes(Wr)
                })),
                mr = null !== (nr = null === or || void 0 === or ? void 0 : or.sequence) && void 0 !== nr ? nr : gr.nextSequence;
              await rr.store.forgetSent({
                ...Wr,
                nextVideoSequence: Rr.nextSequence,
                nextDomSequence: mr
              }, Xr)
            } catch (Lr) {
              console.warn(`Session replay couldn't drop what it sent of ${Wr.recordingId} from its journal.`, Lr)
            }
          }
          if ("refused" === dr && mr.size > 0) return {
            ...or,
            outcome: "refused"
          }
        }
        return "retryLater" !== xr || Vr || await Sr(), {
          ...or,
          outcome: xr
        }
      };
      for (const {
          segmentId: Br,
          landed: zr,
          tail: lr
        }
        of Rr.segments)
        if (!mr.has(Br)) {
          if (null !== zr && Zr.videoSegments.push(zr), null !== lr) {
            const mr = await Ur(rr, Wr, {
              kind: "video",
              sequence: lr.sequence,
              contentType: "video/mp4",
              bytes: () => rr.mux(lr.header, lr.chunks)
            });
            if ("retryLater" === mr) return await Er(mr);
            "refused" === mr ? nr = !0 : (Zr.videoSegments.push({
              sequence: lr.sequence,
              ...fr(lr.header, lr.chunks)
            }), or.videoSegments++)
          }
          Xr.videoSegmentIds.push(Br)
        } const Nr = [...xr.telemetry].sort(((rr, Wr) => rr.sequence - Wr.sequence));
      for (const Br of Nr) {
        const mr = Br.landed ? "uploaded" : await Ur(rr, Wr, {
          kind: "telemetry",
          sequence: Br.sequence,
          contentType: "application/octet-stream",
          bytes: async () => Br.bytes
        });
        if ("retryLater" === mr) return await Er(mr);
        Xr.telemetrySequences.push(Br.sequence), "refused" !== mr ? (Zr.telemetrySegments.push({
          sequence: Br.sequence,
          startMs: Math.round(Br.startMs),
          endMs: Math.round(Br.endMs)
        }), or.telemetrySegments++) : nr = !0
      }
      const Dr = [...xr.dom].sort(((rr, Wr) => rr.sequence - Wr.sequence));
      for (const {
          sequence: Br,
          chunk: zr,
          bytes: lr
        }
        of Dr) {
        const mr = null === lr ? "uploaded" : await Ur(rr, Wr, {
          kind: "dom",
          sequence: Br,
          contentType: "application/octet-stream",
          bytes: async () => lr
        });
        if ("retryLater" === mr) return await Er(mr);
        Xr.domSequences.push(Br), Vr.push({
          sequence: Br,
          ...zr
        }), "uploaded" === mr && or.domSegments++
      }
      for (const {
          chunkIndex: Br,
          sequence: zr,
          text: lr,
          last: Qr
        }
        of gr.tails) {
        let mr;
        const xr = await Ur(rr, Wr, {
          kind: "dom",
          sequence: zr,
          contentType: "application/octet-stream",
          bytes: async () => (mr = await rr.packDom(lr), mr.bytes.buffer)
        });
        if ("retryLater" === xr) return await Er(xr);
        if (Xr.domTailChunks.push(Br), "refused" === xr) {
          nr = !0;
          continue
        }
        const {
          bytes: Zr,
          inflatedBytes: dr
        } = mr, {
          startMs: Rr,
          endMs: gr,
          summary: Sr
        } = Qr;
        Vr.push({
          sequence: zr,
          startMs: Rr,
          endMs: gr,
          byteLength: Zr.byteLength,
          summary: {
            ...Sr,
            size: dr
          }
        }), or.domSegments++
      }
      const pr = await async function(rr, Wr, or, mr) {
        var xr;
        const Vr = null === (xr = Wr.endpoints) || void 0 === xr ? void 0 : xr.timeline;
        let Zr = 0;
        if (void 0 === Vr || 0 === or.timeline.length) return {
          outcome: "done",
          sentEvents: Zr
        };
        const dr = [...or.timeline].sort(((rr, Wr) => rr.event.timestampMs - Wr.event.timestampMs)).map((rr => {
            let {
              event: Wr
            } = rr;
            return Wr
          })),
          Rr = (0, Br.j)(Wr.uploadToken, dr, Vr, rr.nowMs());
        for (const [gr, Xr] of Rr.entries()) {
          if (!rr.mayStartUpload()) return {
            outcome: "retryLater",
            sentEvents: Zr
          };
          const Wr = await rr.postTimeline(Vr.url, {
            ...Xr,
            sentAtMs: rr.nowMs()
          });
          if ("retryLater" === Wr) return {
            outcome: Wr,
            sentEvents: Zr
          };
          if ("refused" === Wr) {
            for (const {
                uuid: rr
              }
              of Rr.slice(gr).flatMap((rr => rr.events))) mr.timelineUuids.push(rr);
            return {
              outcome: "done",
              sentEvents: Zr
            }
          }
          for (const {
              uuid: rr
            }
            of Xr.events) mr.timelineUuids.push(rr);
          "uploaded" === Wr && (Zr += Xr.events.length)
        }
        return {
          outcome: "done",
          sentEvents: Zr
        }
      }(rr, Wr, xr, Xr);
      if (or.timelineEvents = pr.sentEvents, mr.size > 0 || "retryLater" === pr.outcome) return await Er("retryLater");
      if (!dr()) return nr ? {
        ...or,
        outcome: "refused"
      } : pr.sentEvents > 0 ? {
        ...or,
        outcome: "uploaded"
      } : or;
      const Kr = await zr(rr, Wr, Zr);
      return "retryLater" === Kr && await Sr(), {
        ...or,
        outcome: Kr
      }
    }
    var cr = or(40902),
      br = or(40913);
    async function Gr() {
      const rr = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!Sr.e.supported || void 0 === rr) return;
      const Wr = new Sr.e,
        or = new cr.e,
        Rr = new Vr.b,
        gr = await async function(rr) {
          const Wr = [];
          for (const mr of await rr.store.listRecordings()) {
            let xr = {
              recordingId: mr.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0,
              timelineEvents: 0
            };
            try {
              await rr.withLock(mr.recordingId, (async () => {
                const Wr = (await rr.store.listRecordings()).find((rr => {
                  let {
                    recordingId: Wr
                  } = rr;
                  return Wr === mr.recordingId
                }));
                if (void 0 !== Wr) {
                  try {
                    xr = await hr(rr, Wr)
                  } catch (or) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${mr.recordingId}; forgetting it.`, or), xr = {
                      ...xr,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== xr.outcome && await rr.store.deleteRecording(mr.recordingId)
                } else xr = {
                  ...xr,
                  outcome: "nothing"
                }
              }))
            } catch (or) {
              console.warn(`Session replay couldn't forget ${mr.recordingId}'s journal.`, or)
            }
            Wr.push(xr)
          }
          return Wr
        }({
          store: Wr,
          transportFor: rr => {
            var Wr;
            return new br.e((null !== (Wr = rr.endpoints) && void 0 !== Wr ? Wr : (0, dr.b)()).segmentUploadUrl, {
              relay: or.for(rr)
            })
          },
          postManifest: (rr, Wr) => {
            var or;
            return (0, nr.b)((null !== (or = rr.endpoints) && void 0 !== or ? or : (0, dr.b)()).manifestUrl, Wr)
          },
          withLock: async (Wr, or) => {
            await rr.request((0, Er.y)(Wr), {
              ifAvailable: !0
            }, (async rr => {
              null !== rr && await or()
            }))
          },
          postTimeline: Br.d,
          mux: wr,
          packDom: rr => Rr.pack(rr).catch((() => (0, Zr.c)(rr))),
          releaseJoined: Xr,
          nowMs: Date.now,
          lateUploadUntilMs: rr => {
            var Wr;
            return null !== (Wr = rr.lateUploadUntilMs) && void 0 !== Wr ? Wr : rr.expiresAtMs + mr.e
          },
          mayStartUpload: () => !0
        }).finally((() => {
          Rr.close()
        }));
      for (const mr of gr) "live" !== mr.outcome && console.info(`Session replay: ${mr.outcome} what an earlier page load left of ${mr.recordingId} (${mr.videoSegments} video, ${mr.telemetrySegments} telemetry, ${mr.domSegments} page recording, ${mr.timelineEvents} timeline events).`);
      0 === (await Wr.listRecordings()).length && xr.g.removeItem(Er.p)
    }
  },
  40972: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Rr,
      f: () => dr,
      j: () => Zr
    });
    var mr = or(40887),
      xr = or(1354);
    const Vr = 3e4;

    function Zr(rr, Wr, or, xr) {
      const Vr = (0, mr.k)(JSON.stringify({
          uploadToken: rr,
          sentAtMs: xr,
          events: []
        })),
        Zr = [];
      let dr = [],
        Rr = Vr;
      for (const gr of Wr) {
        const Wr = (0, mr.k)(JSON.stringify(gr)) + 1;
        dr.length > 0 && (dr.length >= or.maxEvents || Rr + Wr > or.maxBodyBytes) && (Zr.push({
          uploadToken: rr,
          sentAtMs: xr,
          events: dr
        }), dr = [], Rr = Vr), dr.push(gr), Rr += Wr
      }
      return dr.length > 0 && Zr.push({
        uploadToken: rr,
        sentAtMs: xr,
        events: dr
      }), Zr
    }
    async function dr(rr) {
      if (!rr.ok) return {
        outcome: 408 === rr.status || 429 === rr.status || rr.status >= 500 ? "retryLater" : "dropped"
      };
      const Wr = await rr.json();
      return "rejected" in Wr ? {
        outcome: Wr.retryable ? "retryLater" : "refused",
        reason: Wr.reason
      } : {
        outcome: "sent"
      }
    }
    async function Rr(rr, Wr, or) {
      const mr = (0, xr.u)(Vr);
      try {
        const Vr = await fetch(rr, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(Wr),
            signal: void 0 === or ? mr : (0, xr.j)([mr, or])
          }),
          {
            outcome: Zr,
            reason: Rr
          } = await dr(Vr);
        return "refused" === Zr || "dropped" === Zr ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Rr&&void 0!==Rr?Rr:Vr.status}`), Zr) : "sent" === Zr ? "uploaded" : "retryLater"
      } catch (Zr) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", Zr), "retryLater"
      }
    }
  },
  41069: () => {}
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);