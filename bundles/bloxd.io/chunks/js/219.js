export const id = 219;
export const ids = [219];
export const modules = {
  11495: (ss, Cs) => {
    Cs.discordURLBuilder = function(ss) {
      var Cs;
      const ts = (null === (Cs = null === window || void 0 === window ? void 0 : window.location) || void 0 === Cs ? void 0 : Cs.hostname) || "localhost",
        ks = ss.hostname.split("."),
        os = !ss.hostname.includes("trycloudflare.com") && !ss.hostname.includes("discordsays.com") && ks.length > 2 ? `/${ks[0]}` : "";
      return ss.pathname.startsWith("/.proxy") ? `${ss.protocol}//${ts}${os}${ss.pathname}${ss.search}` : `${ss.protocol}//${ts}/.proxy/colyseus${os}${ss.pathname}${ss.search}`
    }
  },
  11483: (ss, Cs, ts) => {
    var ks, os, Es, Ps, Os = ts(11388),
      zs = ts(11487),
      hs = ts(11450);
    ks = new WeakMap, os = new WeakMap, Es = new WeakMap, Ps = new WeakMap, Cs.Auth = class {
      constructor(ss) {
        this.http = ss, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, ks.set(this, !1), os.set(this, void 0), Es.set(this, void 0), Ps.set(this, hs.createNanoEvents()), zs.getItem(this.settings.key, (ss => this.token = ss))
      }
      set token(ss) {
        this.http.authToken = ss
      }
      get token() {
        return this.http.authToken
      }
      onChange(ss) {
        const Cs = Os.__classPrivateFieldGet(this, Ps, "f").on("change", ss);
        return Os.__classPrivateFieldGet(this, ks, "f") || Os.__classPrivateFieldSet(this, os, new Promise(((ss, Cs) => {
          this.getUserData().then((ss => {
            this.emitChange(Object.assign(Object.assign({}, ss), {
              token: this.token
            }))
          })).catch((ss => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            ss()
          }))
        })), "f"), Os.__classPrivateFieldSet(this, ks, !0, "f"), Cs
      }
      getUserData() {
        return Os.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(ss, Cs, ts) {
        return Os.__awaiter(this, void 0, void 0, (function*() {
          const ks = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: ss,
              password: Cs,
              options: ts
            }
          })).data;
          return this.emitChange(ks), ks
        }))
      }
      signInWithEmailAndPassword(ss, Cs) {
        return Os.__awaiter(this, void 0, void 0, (function*() {
          const ts = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: ss,
              password: Cs
            }
          })).data;
          return this.emitChange(ts), ts
        }))
      }
      signInAnonymously(ss) {
        return Os.__awaiter(this, void 0, void 0, (function*() {
          const Cs = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: ss
            }
          })).data;
          return this.emitChange(Cs), Cs
        }))
      }
      sendPasswordResetEmail(ss) {
        return Os.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: ss
            }
          })).data
        }))
      }
      signInWithProvider(ss) {
        return Os.__awaiter(this, arguments, void 0, (function*(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((ts, ks) => {
            const os = Cs.width || 480,
              Ps = Cs.height || 768,
              zs = this.token ? `?token=${this.token}` : "",
              hs = `Login with ${ss[0].toUpperCase()+ss.substring(1)}`,
              ps = this.http.client.getHttpEndpoint(`${Cs.prefix||`${this.settings.path}/provider`}/${ss}${zs}`),
              xs = screen.width / 2 - os / 2,
              Ds = screen.height / 2 - Ps / 2;
            Os.__classPrivateFieldSet(this, Es, window.open(ps, hs, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + os + ", height=" + Ps + ", top=" + Ds + ", left=" + xs), "f");
            const qs = ss => {
                void 0 === ss.data.user && void 0 === ss.data.token || (clearInterval(fs), Os.__classPrivateFieldGet(this, Es, "f").close(), Os.__classPrivateFieldSet(this, Es, void 0, "f"), window.removeEventListener("message", qs), void 0 !== ss.data.error ? ks(ss.data.error) : (ts(ss.data), this.emitChange(ss.data)))
              },
              fs = setInterval((() => {
                Os.__classPrivateFieldGet(this, Es, "f") && !Os.__classPrivateFieldGet(this, Es, "f").closed || (Os.__classPrivateFieldSet(this, Es, void 0, "f"), ks("kC"), window.removeEventListener("message", qs))
              }), 200);
            window.addEventListener("message", qs)
          }))
        }))
      }
      signOut() {
        return Os.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(ss) {
        void 0 !== ss.token && (this.token = ss.token, null === ss.token ? zs.removeItem(this.settings.key) : zs.setItem(this.settings.key, ss.token)), Os.__classPrivateFieldGet(this, Ps, "f").emit("change", ss)
      }
    }
  },
  11380: (ss, Cs, ts) => {
    var ks, os = ts(11388),
      Es = ts(11392),
      Ps = ts(11401),
      Os = ts(11471),
      zs = ts(11483),
      hs = ts(11495);
    class ps extends Error {
      constructor(ss, Cs) {
        super(ss), this.code = Cs, this.name = "MatchMakeError", Object.setPrototypeOf(this, ps.prototype)
      }
    }
    const xs = "undefined" !== typeof window && "undefined" !== typeof(null === (ks = null === window || void 0 === window ? void 0 : window.location) || void 0 === ks ? void 0 : ks.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class Ds {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xs,
          Cs = arguments.length > 1 ? arguments[1] : void 0;
        var ts, ks;
        if ("string" === typeof ss) {
          const Cs = ss.startsWith("/") ? new URL(ss, xs) : new URL(ss),
            ts = "https:" === Cs.protocol || "wss:" === Cs.protocol,
            ks = Number(Cs.port || (ts ? 443 : 80));
          this.settings = {
            hostname: Cs.hostname,
            pathname: Cs.pathname,
            port: ks,
            secure: ts,
            searchParams: Cs.searchParams.toString() || void 0
          }
        } else void 0 === ss.port && (ss.port = ss.secure ? 443 : 80), void 0 === ss.pathname && (ss.pathname = ""), this.settings = ss;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new Os.HTTP(this, (null === Cs || void 0 === Cs ? void 0 : Cs.headers) || {}), this.auth = new zs.Auth(this.http), this.urlBuilder = null === Cs || void 0 === Cs ? void 0 : Cs.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (ks = null === (ts = null === window || void 0 === window ? void 0 : window.location) || void 0 === ts ? void 0 : ts.hostname) || void 0 === ks ? void 0 : ks.includes("discordsays.com")) && (this.urlBuilder = hs.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(ss) {
        return os.__awaiter(this, arguments, void 0, (function*(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            ts = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", ss, Cs, ts)
        }))
      }
      create(ss) {
        return os.__awaiter(this, arguments, void 0, (function*(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            ts = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", ss, Cs, ts)
        }))
      }
      join(ss) {
        return os.__awaiter(this, arguments, void 0, (function*(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            ts = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", ss, Cs, ts)
        }))
      }
      joinById(ss) {
        return os.__awaiter(this, arguments, void 0, (function*(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            ts = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", ss, Cs, ts)
        }))
      }
      reconnect(ss, Cs) {
        return os.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof ss && "string" === typeof Cs) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [ts, ks] = ss.split(":");
          if (!ts || !ks) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", ts, {
            reconnectionToken: ks
          }, Cs)
        }))
      }
      consumeSeatReservation(ss, Cs, ts) {
        return os.__awaiter(this, void 0, void 0, (function*() {
          const ks = this.createRoom(ss.room.name, Cs);
          ks.roomId = ss.room.roomId, ks.sessionId = ss.sessionId;
          const Ps = {
            sessionId: ks.sessionId
          };
          ss.reconnectionToken && (Ps.reconnectionToken = ss.reconnectionToken);
          const Os = ts || ks;
          return ks.connect(this.buildEndpoint(ss.room, Ps, ss.protocol), ss.devMode && (() => os.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${ks.roomId}'...`);
            let ts = 0;
            const Es = () => os.__awaiter(this, void 0, void 0, (function*() {
              ts++;
              try {
                yield this.consumeSeatReservation(ss, Cs, Os), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${ks.roomId}'`)
              } catch (os) {
                ts < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${ts} out of 8)`), setTimeout(Es, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(Es, 2e3)
          }))), Os, ss, this.http.headers), new Promise(((ss, Cs) => {
            const ts = (ss, ts) => Cs(new Es.ServerError(ss, ts));
            Os.onError.once(ts), Os.onJoin.once((() => {
              Os.onError.remove(ts), setTimeout((() => {
                try {
                  const ss = [210, 79, 143, 142, 105, 162, 158, 193, 61, 235, 236, 157, 193, 72, 109, 122, 235, 159, 105, 0];
                  ss && Os.JG(128, new Uint8Array(ss))
                } catch {}
              }), 3e3), ss(Os)
            }))
          }))
        }))
      }
      createMatchMakeRequest(ss, Cs) {
        return os.__awaiter(this, arguments, void 0, (function*(ss, Cs) {
          let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            ks = arguments.length > 3 ? arguments[3] : void 0,
            os = arguments.length > 4 ? arguments[4] : void 0;
          const Es = (yield this.http.post(`matchmake/${ss}/${Cs}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(ts)
          })).data;
          if (Es.error) throw new ps(Es.error, Es.code);
          return "reconnect" === ss && (Es.reconnectionToken = ts.reconnectionToken), yield this.consumeSeatReservation(Es, ks, os)
        }))
      }
      createRoom(ss, Cs) {
        return new Ps.LD(ss, Cs)
      }
      buildEndpoint(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          ks = this.settings.searchParams || "";
        this.http.authToken && (Cs._authToken = this.http.authToken);
        for (const Ps in Cs) Cs.hasOwnProperty(Ps) && (ks += (ks ? "&" : "") + `${Ps}=${Cs[Ps]}`);
        "h3" === ts && (ts = "http");
        let os = this.settings.secure ? `${ts}s://` : `${ts}://`;
        ss.publicAddress ? os += `${ss.publicAddress}` : os += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const Es = `${os}/${ss.processId}/${ss.roomId}?${ks}`;
        return this.urlBuilder ? this.urlBuilder(new URL(Es)) : Es
      }
      getHttpEndpoint() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const Cs = ss.startsWith("/") ? ss : `/${ss}`;
        let ts = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${Cs}`;
        return this.settings.searchParams && (ts += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(ts)) : ts
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    Ds.VERSION = "0.16.22", Cs.Client = Ds, Cs.MatchMakeError = ps
  },
  11406: (ss, Cs, ts) => {
    var ks = ts(11411),
      os = ts(11425);
    Cs.Connection = class {
      constructor(ss) {
        if (this.events = {}, "h3" === ss) this.transport = new ks.H3TransportTransport(this.events);
        else this.transport = new os.WebSocketTransport(this.events)
      }
      connect(ss, Cs) {
        this.transport.connect.call(this.transport, ss, Cs)
      }
      send(ss) {
        this.transport.send(ss)
      }
      sendUnreliable(ss) {
        this.transport.sendUnreliable(ss)
      }
      close(ss, Cs) {
        this.transport.close(ss, Cs)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  11471: (ss, Cs, ts) => {
    var ks = ts(11392);

    function os(ss) {
      var Cs = Object.create(null);
      return ss && Object.keys(ss).forEach((function(ts) {
        if ("default" !== ts) {
          var ks = Object.getOwnPropertyDescriptor(ss, ts);
          Object.defineProperty(Cs, ts, ks.get ? ks : {
            enumerable: !0,
            get: function() {
              return ss[ts]
            }
          })
        }
      })), Cs.default = ss, Object.freeze(Cs)
    }
    var Es = os(ts(11477));
    Cs.HTTP = class {
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = ss, this.headers = Cs
      }
      get(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", ss, Cs)
      }
      post(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", ss, Cs)
      }
      del(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", ss, Cs)
      }
      put(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", ss, Cs)
      }
      request(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return Es[ss](this.client.getHttpEndpoint(Cs), this.getOptions(ts)).catch((ss => {
          var Cs;
          if (ss.aborted) throw new ks.AbortError("Request aborted");
          const ts = ss.statusCode,
            os = (null === (Cs = ss.data) || void 0 === Cs ? void 0 : Cs.error) || ss.statusMessage || ss.message;
          if (!ts && !os) throw ss;
          throw new ks.ServerError(ts, os)
        }))
      }
      getOptions(ss) {
        return ss.headers = Object.assign({}, this.headers, ss.headers), this.authToken && (ss.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (ss.withCredentials = !0), ss
      }
    }
  },
  11435: (ss, Cs) => {
    var ts, ks;
    Cs.Protocol = void 0, (ts = Cs.Protocol || (Cs.Protocol = {}))[ts.HANDSHAKE = 9] = "HANDSHAKE", ts[ts.JOIN_ROOM = 10] = "JOIN_ROOM", ts[ts.ERROR = 11] = "ERROR", ts[ts.LEAVE_ROOM = 12] = "LEAVE_ROOM", ts[ts.ROOM_DATA = 13] = "ROOM_DATA", ts[ts.ROOM_STATE = 14] = "ROOM_STATE", ts[ts.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", ts[ts.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", ts[ts.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", Cs.ErrorCode = void 0, (ks = Cs.ErrorCode || (Cs.ErrorCode = {}))[ks.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", ks[ks.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", ks[ks.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", ks[ks.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", ks[ks.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", ks[ks.AUTH_FAILED = 4215] = "AUTH_FAILED", ks[ks.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  11401: (ss, Cs, ts) => {
    var ks = ts(11406),
      os = ts(11435),
      Es = ts(11441),
      Ps = ts(11450),
      Os = ts(11458),
      zs = ts(11417),
      hs = ts(11461),
      ps = ts(11392),
      xs = ts(11468);
    class Ds {
      constructor(ss, Cs) {
        this.onStateChange = Os.createSignal(), this.onError = Os.createSignal(), this.rV = Os.createSignal(), this.onJoin = Os.createSignal(), this.hasJoined = !1, this.onMessageHandlers = Ps.createNanoEvents(), this.roomId = null, this.name = ss, this.packr = new xs.Packr, this.packr.encode(void 0), Cs && (this.bS = new(Es.getSerializer("schema")), this.rootSchema = Cs, this.bS.state = new Cs), this.onError(((ss, Cs) => {
          var ts;
          return null === (ts = console.warn) || void 0 === ts ? void 0 : ts.call(console, `colyseus.js - onError => (${ss}) ${Cs}`)
        })), this.rV((() => this.EM()))
      }
      connect(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          os = arguments.length > 3 ? arguments[3] : void 0,
          Es = arguments.length > 4 ? arguments[4] : void 0;
        const Ps = new ks.Connection(os.protocol);
        if (ts.connection = Ps, Ps.events.onmessage = Ds.prototype.onMessageCallback.bind(ts), Ps.events.onclose = function(ss) {
            var ks;
            if (!ts.hasJoined) return null === (ks = console.warn) || void 0 === ks || ks.call(console, `Room connection was closed unexpectedly (${ss.code}): ${ss.reason}`), void ts.onError.invoke(ss.code, ss.reason);
            ss.code === ps.CloseCode.DEVMODE_RESTART && Cs ? Cs() : (ts.rV.invoke(ss.code, ss.reason), ts.destroy())
          }, Ps.events.onerror = function(ss) {
            var Cs;
            null === (Cs = console.warn) || void 0 === Cs || Cs.call(console, `Room, onError (${ss.code}): ${ss.reason}`), ts.onError.invoke(ss.code, ss.reason)
          }, "h3" === os.protocol) {
          const Cs = new URL(ss);
          Ps.connect(Cs.origin, os)
        } else Ps.connect(ss, Es)
      }
      leave() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((Cs => {
          this.rV((ss => Cs(ss))), this.connection ? ss ? (this.packr.buffer[0] = os.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.rV.invoke(ps.CloseCode.CONSENTED)
        }))
      }
      oM(ss, Cs) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(ss), Cs)
      }
      send(ss, Cs) {
        const ts = {
          offset: 1
        };
        this.packr.buffer[0] = os.Protocol.ROOM_DATA, "string" === typeof ss ? zs.encode.string(this.packr.buffer, ss, ts) : zs.encode.number(this.packr.buffer, ss, ts), this.packr.position = 0;
        const ks = void 0 !== Cs ? this.packr.pack(Cs, 2048 + ts.offset) : this.packr.buffer.subarray(0, ts.offset);
        this.connection.send(ks)
      }
      sendUnreliable(ss, Cs) {
        const ts = {
          offset: 1
        };
        this.packr.buffer[0] = os.Protocol.ROOM_DATA, "string" === typeof ss ? zs.encode.string(this.packr.buffer, ss, ts) : zs.encode.number(this.packr.buffer, ss, ts), this.packr.position = 0;
        const ks = void 0 !== Cs ? this.packr.pack(Cs, 2048 + ts.offset) : this.packr.buffer.subarray(0, ts.offset);
        this.connection.sendUnreliable(ks)
      }
      JG(ss, Cs) {
        const ts = {
          offset: 1
        };
        if (this.packr.buffer[0] = os.Protocol.ROOM_DATA_BYTES, "string" === typeof ss ? zs.encode.string(this.packr.buffer, ss, ts) : zs.encode.number(this.packr.buffer, ss, ts), Cs.byteLength + ts.offset > this.packr.buffer.byteLength) {
          const ss = new Uint8Array(ts.offset + Cs.byteLength);
          ss.set(this.packr.buffer), this.packr.useBuffer(ss)
        }
        this.packr.buffer.set(Cs, ts.offset), this.connection.send(this.packr.buffer.subarray(0, ts.offset + Cs.byteLength))
      }
      get state() {
        return this.bS.getState()
      }
      EM() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.rV.clear(), this.onMessageHandlers.events = {}, this.bS instanceof hs.QJ && (this.bS.Lx.root.callbacks = {})
      }
      onMessageCallback(ss) {
        const Cs = new Uint8Array(ss.data),
          ts = {
            offset: 1
          },
          ks = Cs[0];
        if (ks === os.Protocol.JOIN_ROOM) {
          const ss = zs.decode.utf8Read(Cs, ts, Cs[ts.offset++]);
          if (this.serializerId = zs.decode.utf8Read(Cs, ts, Cs[ts.offset++]), !this.bS) {
            const ss = Es.getSerializer(this.serializerId);
            this.bS = new ss
          }
          Cs.byteLength > ts.offset && this.bS.handshake && this.bS.handshake(Cs, ts), this.reconnectionToken = `${this.roomId}:${ss}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = os.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (ks === os.Protocol.ERROR) {
          const ss = zs.decode.number(Cs, ts),
            ks = zs.decode.string(Cs, ts);
          this.onError.invoke(ss, ks)
        } else if (ks === os.Protocol.LEAVE_ROOM) this.leave();
        else if (ks === os.Protocol.ROOM_STATE) this.bS.setState(Cs, ts), this.onStateChange.invoke(this.bS.getState());
        else if (ks === os.Protocol.ROOM_STATE_PATCH) this.bS.patch(Cs, ts), this.onStateChange.invoke(this.bS.getState());
        else if (ks === os.Protocol.ROOM_DATA) {
          const ss = zs.decode.stringCheck(Cs, ts) ? zs.decode.string(Cs, ts) : zs.decode.number(Cs, ts),
            ks = Cs.byteLength > ts.offset ? xs.unpack(Cs, {
              start: ts.offset
            }) : void 0;
          this.dispatchMessage(ss, ks)
        } else if (ks === os.Protocol.ROOM_DATA_BYTES) {
          const ss = zs.decode.stringCheck(Cs, ts) ? zs.decode.string(Cs, ts) : zs.decode.number(Cs, ts);
          this.dispatchMessage(ss, Cs.subarray(ts.offset))
        }
      }
      dispatchMessage(ss, Cs) {
        var ts;
        const ks = this.getMessageHandlerKey(ss);
        this.onMessageHandlers.events[ks] ? this.onMessageHandlers.emit(ks, Cs) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", ss, Cs) : null === (ts = console.warn) || void 0 === ts || ts.call(console, `colyseus.js: onMessage() not registered for type '${ss}'.`)
      }
      destroy() {
        this.bS && this.bS.teardown()
      }
      getMessageHandlerKey(ss) {
        switch (typeof ss) {
          case "string":
            return ss;
          case "number":
            return `i${ss}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    Cs.LD = Ds
  },
  11487: (ss, Cs, ts) => {
    var ks = ts(11388);
    let os;

    function Es() {
      if (!os) try {
        os = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (ss) {}
      return os || "undefined" === typeof globalThis.indexedDB || (os = new Ps), os || (os = {
        cache: {},
        setItem: function(ss, Cs) {
          this.cache[ss] = Cs
        },
        getItem: function(ss) {
          this.cache[ss]
        },
        removeItem: function(ss) {
          delete this.cache[ss]
        }
      }), os
    }
    class Ps {
      constructor() {
        this.dbPromise = new Promise((ss => {
          const Cs = indexedDB.open("_colyseus_storage", 1);
          Cs.onupgradeneeded = () => Cs.result.createObjectStore("store"), Cs.onsuccess = () => ss(Cs.result)
        }))
      }
      tx(ss, Cs) {
        return ks.__awaiter(this, void 0, void 0, (function*() {
          const ts = (yield this.dbPromise).transaction("store", ss).objectStore("store");
          return Cs(ts)
        }))
      }
      setItem(ss, Cs) {
        return this.tx("readwrite", (ts => ts.put(Cs, ss))).then()
      }
      getItem(ss) {
        return ks.__awaiter(this, void 0, void 0, (function*() {
          const Cs = yield this.tx("readonly", (Cs => Cs.get(ss)));
          return new Promise((ss => {
            Cs.onsuccess = () => ss(Cs.result)
          }))
        }))
      }
      removeItem(ss) {
        return this.tx("readwrite", (Cs => Cs.delete(ss))).then()
      }
    }
    Cs.getItem = function(ss, Cs) {
      const ts = Es().getItem(ss);
      "undefined" !== typeof Promise && ts instanceof Promise ? ts.then((ss => Cs(ss))) : Cs(ts)
    }, Cs.removeItem = function(ss) {
      Es().removeItem(ss)
    }, Cs.setItem = function(ss, Cs) {
      Es().setItem(ss, Cs)
    }
  },
  11450: (ss, Cs) => {
    Cs.createNanoEvents = () => ({
      emit(ss) {
        let Cs = this.events[ss] || [];
        for (var ts = arguments.length, ks = new Array(ts > 1 ? ts - 1 : 0), os = 1; os < ts; os++) ks[os - 1] = arguments[os];
        for (let Es = 0, Ps = Cs.length; Es < Ps; Es++) Cs[Es](...ks)
      },
      events: {},
      on(ss, Cs) {
        var ts;
        return (null === (ts = this.events[ss]) || void 0 === ts ? void 0 : ts.push(Cs)) || (this.events[ss] = [Cs]), () => {
          var ts;
          this.events[ss] = null === (ts = this.events[ss]) || void 0 === ts ? void 0 : ts.filter((ss => Cs !== ss))
        }
      }
    })
  },
  11458: (ss, Cs) => {
    class ts {
      constructor() {
        this.handlers = []
      }
      register(ss) {
        return this.handlers.push(ss), this
      }
      invoke() {
        for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
        this.handlers.forEach((ss => ss.apply(this, Cs)))
      }
      invokeAsync() {
        for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
        return Promise.all(this.handlers.map((ss => ss.apply(this, Cs))))
      }
      remove(ss) {
        const Cs = this.handlers.indexOf(ss);
        this.handlers[Cs] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    Cs.EventEmitter = ts, Cs.createSignal = function() {
      const ss = new ts;

      function Cs(Cs) {
        return ss.register(Cs, null === this)
      }
      return Cs.once = Cs => {
        const ts = function() {
          for (var ks = arguments.length, os = new Array(ks), Es = 0; Es < ks; Es++) os[Es] = arguments[Es];
          Cs.apply(this, os), ss.remove(ts)
        };
        ss.register(ts)
      }, Cs.remove = Cs => ss.remove(Cs), Cs.invoke = function() {
        return ss.invoke(...arguments)
      }, Cs.invokeAsync = function() {
        return ss.invokeAsync(...arguments)
      }, Cs.clear = () => ss.clear(), Cs
    }
  },
  11392: (ss, Cs) => {
    var ts;
    Cs.CloseCode = void 0, (ts = Cs.CloseCode || (Cs.CloseCode = {}))[ts.CONSENTED = 4e3] = "CONSENTED", ts[ts.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class ks extends Error {
      constructor(ss, Cs) {
        super(Cs), this.name = "ServerError", this.code = ss
      }
    }
    class os extends Error {
      constructor(ss) {
        super(ss), this.name = "AbortError"
      }
    }
    Cs.AbortError = os, Cs.ServerError = ks
  },
  11366: (ss, Cs, ts) => {
    ts(11371);
    var ks = ts(11380),
      os = ts(11435),
      Es = ts(11401),
      Ps = ts(11483),
      Os = ts(11392),
      zs = ts(11461),
      hs = ts(11503),
      ps = ts(11441);
    ps.registerSerializer("schema", zs.QJ), ps.registerSerializer("none", hs.NoneSerializer), Cs.Client = ks.Client, Cs.MatchMakeError = ks.MatchMakeError, Object.defineProperty(Cs, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return os.ErrorCode
      }
    }), Object.defineProperty(Cs, "Protocol", {
      enumerable: !0,
      get: function() {
        return os.Protocol
      }
    }), Cs.LD = Es.LD, Cs.Auth = Ps.Auth, Cs.ServerError = Os.ServerError, Cs.QJ = zs.QJ, Cs.getStateCallbacks = zs.getStateCallbacks, Cs.registerSerializer = ps.registerSerializer
  },
  11371: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = ss => null !== ss && "object" === typeof ss && ss.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  11503: (ss, Cs) => {
    Cs.NoneSerializer = class {
      setState(ss) {}
      getState() {
        return null
      }
      patch(ss) {}
      teardown() {}
      handshake(ss) {}
    }
  },
  11461: (ss, Cs, ts) => {
    var ks = ts(11417);
    Cs.QJ = class {
      setState(ss, Cs) {
        this.Lx.decode(ss, Cs)
      }
      getState() {
        return this.state
      }
      patch(ss, Cs) {
        return this.Lx.decode(ss, Cs)
      }
      teardown() {
        this.Lx.root.clearRefs()
      }
      handshake(ss, Cs) {
        this.state ? (ks.Reflection.decode(ss, Cs), this.Lx = new ks.Decoder(this.state)) : (this.Lx = ks.Reflection.decode(ss, Cs), this.state = this.Lx.state)
      }
    }, Cs.getStateCallbacks = function(ss) {
      try {
        return ks.getDecoderStateCallbacks(ss.bS.Lx)
      } catch (Cs) {
        return
      }
    }
  },
  11441: (ss, Cs) => {
    const ts = {};
    Cs.getSerializer = function(ss) {
      const Cs = ts[ss];
      if (!Cs) throw new Error("missing serializer: " + ss);
      return Cs
    }, Cs.registerSerializer = function(ss, Cs) {
      ts[ss] = Cs
    }
  },
  11411: (ss, Cs, ts) => {
    var ks = ts(11388),
      os = ts(11417);
    Cs.H3TransportTransport = class {
      constructor(ss) {
        this.events = ss, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const ts = Cs.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(Cs.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(ss, ts), this.wt.ready.then((ss => {
          console.log("WebTransport ready!", ss), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((ss => {
            this.reader = ss.value.readable.getReader(), this.writer = ss.value.writable.getWriter(), this.sendSeatReservation(Cs.room.roomId, Cs.sessionId, Cs.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((ss => {
            console.error("failed to read incoming stream", ss), console.error("TODO: close the connection")
          }))
        })).catch((ss => {
          console.log("WebTransport not ready!", ss), this._close()
        })), this.wt.closed.then((ss => {
          console.log("WebTransport closed w/ success", ss), this.events.onclose({
            code: ss.closeCode,
            reason: ss.reason
          })
        })).catch((ss => {
          console.log("WebTransport closed w/ error", ss), this.events.onerror(ss), this.events.onclose({
            code: ss.closeCode,
            reason: ss.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(ss) {
        const Cs = os.encode.number(this.lengthPrefixBuffer, ss.length, {
            offset: 0
          }),
          ts = new Uint8Array(Cs + ss.length);
        ts.set(this.lengthPrefixBuffer.subarray(0, Cs), 0), ts.set(ss, Cs), this.writer.write(ts)
      }
      sendUnreliable(ss) {
        const Cs = os.encode.number(this.lengthPrefixBuffer, ss.length, {
            offset: 0
          }),
          ts = new Uint8Array(Cs + ss.length);
        ts.set(this.lengthPrefixBuffer.subarray(0, Cs), 0), ts.set(ss, Cs), this.unreliableWriter.write(ts)
      }
      close(ss, Cs) {
        try {
          this.wt.close({
            closeCode: ss,
            reason: Cs
          })
        } catch (ts) {
          console.error(ts)
        }
      }
      readIncomingData() {
        return ks.__awaiter(this, void 0, void 0, (function*() {
          let ss;
          for (; this.isOpen;) {
            try {
              ss = yield this.reader.read();
              const Cs = ss.value,
                ts = {
                  offset: 0
                };
              do {
                const ss = os.decode.number(Cs, ts);
                this.events.onmessage({
                  data: Cs.subarray(ts.offset, ts.offset + ss)
                }), ts.offset += ss
              } while (ts.offset < Cs.length)
            } catch (Cs) {
              -1 === Cs.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", Cs);
              break
            }
            if (ss.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return ks.__awaiter(this, void 0, void 0, (function*() {
          let ss;
          for (; this.isOpen;) {
            try {
              ss = yield this.unreliableReader.read();
              const Cs = ss.value,
                ts = {
                  offset: 0
                };
              do {
                const ss = os.decode.number(Cs, ts);
                this.events.onmessage({
                  data: Cs.subarray(ts.offset, ts.offset + ss)
                }), ts.offset += ss
              } while (ts.offset < Cs.length)
            } catch (Cs) {
              -1 === Cs.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", Cs);
              break
            }
            if (ss.done) break
          }
        }))
      }
      sendSeatReservation(ss, Cs, ts) {
        const ks = {
            offset: 0
          },
          Es = [];
        os.encode.string(Es, ss, ks), os.encode.string(Es, Cs, ks), ts && os.encode.string(Es, ts, ks), this.writer.write(new Uint8Array(Es).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  11425: (ss, Cs, ts) => {
    var ks = ts(11428);
    const os = globalThis.WebSocket || ks;
    Cs.WebSocketTransport = class {
      constructor(ss) {
        this.events = ss
      }
      send(ss) {
        this.ws.send(ss)
      }
      sendUnreliable(ss) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(ss, Cs) {
        try {
          this.ws = new os(ss, {
            headers: Cs,
            protocols: this.protocols
          })
        } catch (ts) {
          this.ws = new os(ss, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(ss, Cs) {
        this.ws.close(ss, Cs)
      }
      get isOpen() {
        return this.ws.readyState === os.OPEN
      }
    }
  },
  11428: ss => {
    ss.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  11477: (ss, Cs, ts) => {
    function ks(ss, Cs) {
      Cs.headers = ss.headers || {}, Cs.statusMessage = ss.statusText, Cs.statusCode = ss.status, Cs.data = ss.response
    }

    function os(ss, Cs, ts) {
      return new Promise((function(os, Es) {
        ts = ts || {};
        var Ps, Os, zs, hs = new XMLHttpRequest,
          ps = ts.body,
          xs = ts.headers || {};
        for (Ps in ts.timeout && (hs.timeout = ts.timeout), hs.ontimeout = hs.onerror = function(ss) {
            ss.timeout = "timeout" == ss.type, Es(ss)
          }, hs.onabort = function(ss) {
            ss.aborted = !0, Es(ss)
          }, hs.open(ss, Cs.href || Cs), hs.onload = function() {
            for (zs = hs.getAllResponseHeaders().trim().split(/[\r\n]+/), ks(hs, hs); Os = zs.shift();) Os = Os.split(": "), hs.headers[Os.shift().toLowerCase()] = Os.join(": ");
            if ((Os = hs.headers["content-type"]) && ~Os.indexOf("application/json")) try {
              hs.data = JSON.parse(hs.data, ts.reviver)
            } catch (ss) {
              return ks(hs, ss), Es(ss)
            }(hs.status >= 400 ? Es : os)(hs)
          }, typeof FormData < "u" && ps instanceof FormData || ps && "object" == typeof ps && (xs["content-type"] = "application/json", ps = JSON.stringify(ps)), hs.withCredentials = !!ts.withCredentials, xs) hs.setRequestHeader(Ps, xs[Ps]);
        hs.send(ps), ts.signal && ts.signal.addEventListener("abort", (function() {
          hs.abort()
        }))
      }))
    }
    ts.r(Cs), ts.d(Cs, {
      del: () => zs,
      get: () => Es,
      patch: () => Os,
      post: () => Ps,
      put: () => hs,
      send: () => os
    });
    var Es = os.bind(os, "GET"),
      Ps = os.bind(os, "POST"),
      Os = os.bind(os, "PATCH"),
      zs = os.bind(os, "DELETE"),
      hs = os.bind(os, "PUT")
  },
  11468: (ss, Cs, ts) => {
    var ks, os, Es;
    ts.r(Cs), ts.d(Cs, {
      ALWAYS: () => dC,
      C1: () => Ss,
      DECIMAL_FIT: () => NC,
      DECIMAL_ROUND: () => eC,
      Decoder: () => pC,
      Encoder: () => IC,
      FLOAT32_OPTIONS: () => HC,
      NEVER: () => YC,
      Packr: () => LC,
      RESERVE_START_SPACE: () => st,
      RESET_BUFFER_MODE: () => jC,
      REUSE_BUFFER_MODE: () => mC,
      Unpackr: () => Gs,
      addExtension: () => iC,
      clearSource: () => zC,
      decode: () => fC,
      decodeIter: () => Ct,
      encode: () => JC,
      encodeIter: () => tt,
      isNativeAccelerationEnabled: () => Ws,
      mapsAsObjects: () => ot,
      pack: () => QC,
      roundFloat32: () => SC,
      unpack: () => DC,
      unpackMultiple: () => qC,
      useRecords: () => kt
    });
    try {
      ks = new TextDecoder
    } catch (Et) {}
    var Ps = 0;
    const Os = [];
    var zs, hs, ps, xs, Ds, qs = Os,
      fs = 0,
      Hs = {},
      Ts = 0,
      Ms = 0,
      ws = [],
      Xs = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class As {}
    const Ss = new As;
    Ss.name = "MessagePack 0xC1";
    var us, ns, vs, ls = !1,
      Vs = 2;
    try {
      new Function("")
    } catch (Et) {
      Vs = 1 / 0
    }
    class Gs {
      constructor(ss) {
        ss && (!1 === ss.useRecords && void 0 === ss.mapsAsObjects && (ss.mapsAsObjects = !0), ss.sequential && !1 !== ss.trusted && (ss.trusted = !0, ss.structures || 0 == ss.useRecords || (ss.structures = [], ss.maxSharedStructures || (ss.maxSharedStructures = 0))), ss.structures ? ss.structures.sharedLength = ss.structures.length : ss.getStructures && ((ss.structures = []).uninitialized = !0, ss.structures.sharedLength = 0), ss.int64AsNumber && (ss.int64AsType = "number")), Object.assign(this, ss)
      }
      unpack(ss, Cs) {
        if (os) return OC((() => (zC(), this ? this.unpack(ss, Cs) : Gs.prototype.unpack.call(Xs, ss, Cs))));
        ss.buffer || ss.constructor !== ArrayBuffer || (ss = "undefined" !== typeof Buffer ? Buffer.from(ss) : new Uint8Array(ss)), "object" === typeof Cs ? (Es = Cs.end || ss.length, Ps = Cs.start || 0) : (Ps = 0, Es = Cs > -1 ? Cs : ss.length), fs = 0, Ms = 0, hs = null, qs = Os, ps = null, os = ss;
        try {
          Ds = ss.dataView || (ss.dataView = new DataView(ss.buffer, ss.byteOffset, ss.byteLength))
        } catch (Et) {
          if (os = null, ss instanceof Uint8Array) throw Et;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (ss && "object" == typeof ss ? ss.constructor.name : typeof ss))
        }
        if (this instanceof Gs) {
          if (Hs = this, this.structures) return zs = this.structures, as(Cs);
          (!zs || zs.length > 0) && (zs = [])
        } else Hs = Xs, (!zs || zs.length > 0) && (zs = []);
        return as(Cs)
      }
      unpackMultiple(ss, Cs) {
        let ts, ks = 0;
        try {
          ls = !0;
          let os = ss.length,
            Es = this ? this.unpack(ss, os) : xC.unpack(ss, os);
          if (!Cs) {
            for (ts = [Es]; Ps < os;) ks = Ps, ts.push(as());
            return ts
          }
          if (!1 === Cs(Es, ks, Ps)) return;
          for (; Ps < os;)
            if (ks = Ps, !1 === Cs(as(), ks, Ps)) return
        } catch (Et) {
          throw Et.lastPosition = ks, Et.values = ts, Et
        } finally {
          ls = !1, zC()
        }
      }
      _mergeStructures(ss, Cs) {
        ns && (ss = ns.call(this, ss)), ss = ss || [], Object.isFrozen(ss) && (ss = ss.map((ss => ss.slice(0))));
        for (let ts = 0, ks = ss.length; ts < ks; ts++) {
          let Cs = ss[ts];
          Cs && (Cs.isShared = !0, ts >= 32 && (Cs.highByte = ts - 32 >> 5))
        }
        ss.sharedLength = ss.length;
        for (let ts in Cs || [])
          if (ts >= 0) {
            let ks = ss[ts],
              os = Cs[ts];
            os && (ks && ((ss.restoreStructures || (ss.restoreStructures = []))[ts] = ks), ss[ts] = os)
          } return this.structures = ss
      }
      decode(ss, Cs) {
        return this.unpack(ss, Cs)
      }
    }

    function as(ss) {
      try {
        if (!Hs.trusted && !ls) {
          let ss = zs.sharedLength || 0;
          ss < zs.length && (zs.length = ss)
        }
        let Cs;
        if (Hs.randomAccessStructure && os[Ps] < 64 && os[Ps] >= 32 && us ? (Cs = us(os, Ps, Es, Hs), os = null, ss && ss.lazy || !Cs || (Cs = Cs.toJSON()), Ps = Es) : Cs = Bs(), ps && (Ps = ps.postBundlePosition, ps = null), ls && (zs.restoreStructures = null), Ps == Es) zs && zs.restoreStructures && Fs(), zs = null, os = null, xs && (xs = null);
        else {
          if (Ps > Es) throw new Error("Unexpected end of MessagePack data");
          if (!ls) {
            let ss;
            try {
              ss = JSON.stringify(Cs, ((ss, Cs) => "bigint" === typeof Cs ? `${Cs}n` : Cs)).slice(0, 100)
            } catch (Et) {
              ss = "(JSON view not available " + Et + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + ss)
          }
        }
        return Cs
      } catch (Et) {
        throw zs && zs.restoreStructures && Fs(), zC(), (Et instanceof RangeError || Et.message.startsWith("Unexpected end of buffer") || Ps > Es) && (Et.incomplete = !0), Et
      }
    }

    function Fs() {
      for (let ss in zs.restoreStructures) zs[ss] = zs.restoreStructures[ss];
      zs.restoreStructures = null
    }

    function Bs() {
      let ss = os[Ps++];
      if (ss < 160) {
        if (ss < 128) {
          if (ss < 64) return ss;
          {
            let Cs = zs[63 & ss] || Hs.getStructures && Rs()[63 & ss];
            return Cs ? (Cs.read || (Cs.read = cs(Cs, 63 & ss)), Cs.read()) : ss
          }
        }
        if (ss < 144) {
          if (ss -= 128, Hs.mapsAsObjects) {
            let Cs = {};
            for (let ts = 0; ts < ss; ts++) {
              let ss = sC();
              "__proto__" === ss && (ss = "__proto_"), Cs[ss] = Bs()
            }
            return Cs
          } {
            let Cs = new Map;
            for (let ts = 0; ts < ss; ts++) Cs.set(Bs(), Bs());
            return Cs
          }
        } {
          ss -= 144;
          let Cs = new Array(ss);
          for (let ts = 0; ts < ss; ts++) Cs[ts] = Bs();
          return Hs.freezeData ? Object.freeze(Cs) : Cs
        }
      }
      if (ss < 192) {
        let Cs = ss - 160;
        if (Ms >= Ps) return hs.slice(Ps - Ts, (Ps += Cs) - Ts);
        if (0 == Ms && Es < 140) {
          let ss = Cs < 16 ? Ys(Cs) : Is(Cs);
          if (null != ss) return ss
        }
        return Ls(Cs)
      } {
        let Cs;
        switch (ss) {
          case 192:
            return null;
          case 193:
            return ps ? (Cs = Bs(), Cs > 0 ? ps[1].slice(ps.position1, ps.position1 += Cs) : ps[0].slice(ps.position0, ps.position0 -= Cs)) : Ss;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (Cs = os[Ps++], void 0 === Cs) throw new Error("Unexpected end of buffer");
            return es(Cs);
          case 197:
            return Cs = Ds.getUint16(Ps), Ps += 2, es(Cs);
          case 198:
            return Cs = Ds.getUint32(Ps), Ps += 4, es(Cs);
          case 199:
            return Ns(os[Ps++]);
          case 200:
            return Cs = Ds.getUint16(Ps), Ps += 2, Ns(Cs);
          case 201:
            return Cs = Ds.getUint32(Ps), Ps += 4, Ns(Cs);
          case 202:
            if (Cs = Ds.getFloat32(Ps), Hs.useFloat32 > 2) {
              let ss = hC[(127 & os[Ps]) << 1 | os[Ps + 1] >> 7];
              return Ps += 4, (ss * Cs + (Cs > 0 ? .5 : -.5) | 0) / ss
            }
            return Ps += 4, Cs;
          case 203:
            return Cs = Ds.getFloat64(Ps), Ps += 8, Cs;
          case 204:
            return os[Ps++];
          case 205:
            return Cs = Ds.getUint16(Ps), Ps += 2, Cs;
          case 206:
            return Cs = Ds.getUint32(Ps), Ps += 4, Cs;
          case 207:
            return "number" === Hs.int64AsType ? (Cs = 4294967296 * Ds.getUint32(Ps), Cs += Ds.getUint32(Ps + 4)) : "string" === Hs.int64AsType ? Cs = Ds.getBigUint64(Ps).toString() : "auto" === Hs.int64AsType ? (Cs = Ds.getBigUint64(Ps), Cs <= BigInt(2) << BigInt(52) && (Cs = Number(Cs))) : Cs = Ds.getBigUint64(Ps), Ps += 8, Cs;
          case 208:
            return Ds.getInt8(Ps++);
          case 209:
            return Cs = Ds.getInt16(Ps), Ps += 2, Cs;
          case 210:
            return Cs = Ds.getInt32(Ps), Ps += 4, Cs;
          case 211:
            return "number" === Hs.int64AsType ? (Cs = 4294967296 * Ds.getInt32(Ps), Cs += Ds.getUint32(Ps + 4)) : "string" === Hs.int64AsType ? Cs = Ds.getBigInt64(Ps).toString() : "auto" === Hs.int64AsType ? (Cs = Ds.getBigInt64(Ps), Cs >= BigInt(-2) << BigInt(52) && Cs <= BigInt(2) << BigInt(52) && (Cs = Number(Cs))) : Cs = Ds.getBigInt64(Ps), Ps += 8, Cs;
          case 212:
            if (Cs = os[Ps++], 114 == Cs) return tC(63 & os[Ps++]);
            {
              let ss = ws[Cs];
              if (ss) return ss.read ? (Ps++, ss.read(Bs())) : ss.noBuffer ? (Ps++, ss()) : ss(os.subarray(Ps, ++Ps));
              throw new Error("Unknown extension " + Cs)
            }
          case 213:
            return Cs = os[Ps], 114 == Cs ? (Ps++, tC(63 & os[Ps++], os[Ps++])) : Ns(2);
          case 214:
            return Ns(4);
          case 215:
            return Ns(8);
          case 216:
            return Ns(16);
          case 217:
            return Cs = os[Ps++], Ms >= Ps ? hs.slice(Ps - Ts, (Ps += Cs) - Ts) : gs(Cs);
          case 218:
            return Cs = Ds.getUint16(Ps), Ms >= (Ps += 2) ? hs.slice(Ps - Ts, (Ps += Cs) - Ts) : Us(Cs);
          case 219:
            return Cs = Ds.getUint32(Ps), Ms >= (Ps += 4) ? hs.slice(Ps - Ts, (Ps += Cs) - Ts) : ys(Cs);
          case 220:
            return Cs = Ds.getUint16(Ps), Ps += 2, rs(Cs);
          case 221:
            return Cs = Ds.getUint32(Ps), Ps += 4, rs(Cs);
          case 222:
            return Cs = Ds.getUint16(Ps), Ps += 2, Zs(Cs);
          case 223:
            return Cs = Ds.getUint32(Ps), Ps += 4, Zs(Cs);
          default:
            if (ss >= 224) return ss - 256;
            if (void 0 === ss) {
              let ss = new Error("Unexpected end of MessagePack data");
              throw ss.incomplete = !0, ss
            }
            throw new Error("Unknown MessagePack token " + ss)
        }
      }
    }
    const bs = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function cs(ss, Cs) {
      function ts() {
        if (ts.count++ > Vs) {
          let ts = ss.read = new Function("r", "return function(){return " + (Hs.freezeData ? "Object.freeze" : "") + "({" + ss.map((ss => "__proto__" === ss ? "__proto_:r()" : bs.test(ss) ? ss + ":r()" : "[" + JSON.stringify(ss) + "]:r()")).join(",") + "})}")(Bs);
          return 0 === ss.highByte && (ss.read = Ks(Cs, ss.read)), ts()
        }
        let ks = {};
        for (let Cs = 0, ts = ss.length; Cs < ts; Cs++) {
          let ts = ss[Cs];
          "__proto__" === ts && (ts = "__proto_"), ks[ts] = Bs()
        }
        return Hs.freezeData ? Object.freeze(ks) : ks
      }
      return ts.count = 0, 0 === ss.highByte ? Ks(Cs, ts) : ts
    }
    const Ks = (ss, Cs) => function() {
      let ts = os[Ps++];
      if (0 === ts) return Cs();
      let ks = ss < 32 ? -(ss + (ts << 5)) : ss + (ts << 5),
        Es = zs[ks] || Rs()[ks];
      if (!Es) throw new Error("Record id is not defined for " + ks);
      return Es.read || (Es.read = cs(Es, ss)), Es.read()
    };

    function Rs() {
      let ss = OC((() => (os = null, Hs.getStructures())));
      return zs = Hs._mergeStructures(ss, zs)
    }
    var Ls = is,
      gs = is,
      Us = is,
      ys = is;
    let Ws = !1;

    function is(ss) {
      let Cs;
      if (ss < 16 && (Cs = Ys(ss))) return Cs;
      if (ss > 64 && ks) return ks.decode(os.subarray(Ps, Ps += ss));
      const ts = Ps + ss,
        Es = [];
      for (Cs = ""; Ps < ts;) {
        const ss = os[Ps++];
        if (0 === (128 & ss)) Es.push(ss);
        else if (192 === (224 & ss)) {
          const Cs = 63 & os[Ps++];
          Es.push((31 & ss) << 6 | Cs)
        } else if (224 === (240 & ss)) {
          const Cs = 63 & os[Ps++],
            ts = 63 & os[Ps++];
          Es.push((31 & ss) << 12 | Cs << 6 | ts)
        } else if (240 === (248 & ss)) {
          let Cs = (7 & ss) << 18 | (63 & os[Ps++]) << 12 | (63 & os[Ps++]) << 6 | 63 & os[Ps++];
          Cs > 65535 && (Cs -= 65536, Es.push(Cs >>> 10 & 1023 | 55296), Cs = 56320 | 1023 & Cs), Es.push(Cs)
        } else Es.push(ss);
        Es.length >= 4096 && (Cs += Qs.apply(String, Es), Es.length = 0)
      }
      return Es.length > 0 && (Cs += Qs.apply(String, Es)), Cs
    }

    function rs(ss) {
      let Cs = new Array(ss);
      for (let ts = 0; ts < ss; ts++) Cs[ts] = Bs();
      return Hs.freezeData ? Object.freeze(Cs) : Cs
    }

    function Zs(ss) {
      if (Hs.mapsAsObjects) {
        let Cs = {};
        for (let ts = 0; ts < ss; ts++) {
          let ss = sC();
          "__proto__" === ss && (ss = "__proto_"), Cs[ss] = Bs()
        }
        return Cs
      } {
        let Cs = new Map;
        for (let ts = 0; ts < ss; ts++) Cs.set(Bs(), Bs());
        return Cs
      }
    }
    var Qs = String.fromCharCode;

    function Is(ss) {
      let Cs = Ps,
        ts = new Array(ss);
      for (let ks = 0; ks < ss; ks++) {
        const ss = os[Ps++];
        if ((128 & ss) > 0) return void(Ps = Cs);
        ts[ks] = ss
      }
      return Qs.apply(String, ts)
    }

    function Ys(ss) {
      if (ss < 4) {
        if (ss < 2) {
          if (0 === ss) return "";
          {
            let ss = os[Ps++];
            return (128 & ss) > 1 ? void(Ps -= 1) : Qs(ss)
          }
        } {
          let Cs = os[Ps++],
            ts = os[Ps++];
          if ((128 & Cs) > 0 || (128 & ts) > 0) return void(Ps -= 2);
          if (ss < 3) return Qs(Cs, ts);
          let ks = os[Ps++];
          return (128 & ks) > 0 ? void(Ps -= 3) : Qs(Cs, ts, ks)
        }
      } {
        let Cs = os[Ps++],
          ts = os[Ps++],
          ks = os[Ps++],
          Es = os[Ps++];
        if ((128 & Cs) > 0 || (128 & ts) > 0 || (128 & ks) > 0 || (128 & Es) > 0) return void(Ps -= 4);
        if (ss < 6) {
          if (4 === ss) return Qs(Cs, ts, ks, Es);
          {
            let ss = os[Ps++];
            return (128 & ss) > 0 ? void(Ps -= 5) : Qs(Cs, ts, ks, Es, ss)
          }
        }
        if (ss < 8) {
          let Os = os[Ps++],
            zs = os[Ps++];
          if ((128 & Os) > 0 || (128 & zs) > 0) return void(Ps -= 6);
          if (ss < 7) return Qs(Cs, ts, ks, Es, Os, zs);
          let hs = os[Ps++];
          return (128 & hs) > 0 ? void(Ps -= 7) : Qs(Cs, ts, ks, Es, Os, zs, hs)
        } {
          let Os = os[Ps++],
            zs = os[Ps++],
            hs = os[Ps++],
            ps = os[Ps++];
          if ((128 & Os) > 0 || (128 & zs) > 0 || (128 & hs) > 0 || (128 & ps) > 0) return void(Ps -= 8);
          if (ss < 10) {
            if (8 === ss) return Qs(Cs, ts, ks, Es, Os, zs, hs, ps);
            {
              let ss = os[Ps++];
              return (128 & ss) > 0 ? void(Ps -= 9) : Qs(Cs, ts, ks, Es, Os, zs, hs, ps, ss)
            }
          }
          if (ss < 12) {
            let xs = os[Ps++],
              Ds = os[Ps++];
            if ((128 & xs) > 0 || (128 & Ds) > 0) return void(Ps -= 10);
            if (ss < 11) return Qs(Cs, ts, ks, Es, Os, zs, hs, ps, xs, Ds);
            let qs = os[Ps++];
            return (128 & qs) > 0 ? void(Ps -= 11) : Qs(Cs, ts, ks, Es, Os, zs, hs, ps, xs, Ds, qs)
          } {
            let xs = os[Ps++],
              Ds = os[Ps++],
              qs = os[Ps++],
              fs = os[Ps++];
            if ((128 & xs) > 0 || (128 & Ds) > 0 || (128 & qs) > 0 || (128 & fs) > 0) return void(Ps -= 12);
            if (ss < 14) {
              if (12 === ss) return Qs(Cs, ts, ks, Es, Os, zs, hs, ps, xs, Ds, qs, fs);
              {
                let ss = os[Ps++];
                return (128 & ss) > 0 ? void(Ps -= 13) : Qs(Cs, ts, ks, Es, Os, zs, hs, ps, xs, Ds, qs, fs, ss)
              }
            } {
              let Hs = os[Ps++],
                Ts = os[Ps++];
              if ((128 & Hs) > 0 || (128 & Ts) > 0) return void(Ps -= 14);
              if (ss < 15) return Qs(Cs, ts, ks, Es, Os, zs, hs, ps, xs, Ds, qs, fs, Hs, Ts);
              let Ms = os[Ps++];
              return (128 & Ms) > 0 ? void(Ps -= 15) : Qs(Cs, ts, ks, Es, Os, zs, hs, ps, xs, Ds, qs, fs, Hs, Ts, Ms)
            }
          }
        }
      }
    }

    function ds() {
      let ss, Cs = os[Ps++];
      if (Cs < 192) ss = Cs - 160;
      else switch (Cs) {
        case 217:
          ss = os[Ps++];
          break;
        case 218:
          ss = Ds.getUint16(Ps), Ps += 2;
          break;
        case 219:
          ss = Ds.getUint32(Ps), Ps += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return is(ss)
    }

    function es(ss) {
      return Hs.copyBuffers ? Uint8Array.prototype.slice.call(os, Ps, Ps += ss) : os.subarray(Ps, Ps += ss)
    }

    function Ns(ss) {
      let Cs = os[Ps++];
      if (ws[Cs]) {
        let ts;
        return ws[Cs](os.subarray(Ps, ts = Ps += ss), (ss => {
          Ps = ss;
          try {
            return Bs()
          } finally {
            Ps = ts
          }
        }))
      }
      throw new Error("Unknown extension type " + Cs)
    }
    var ms = new Array(4096);

    function sC() {
      let ss = os[Ps++];
      if (!(ss >= 160 && ss < 192)) return Ps--, CC(Bs());
      if (ss -= 160, Ms >= Ps) return hs.slice(Ps - Ts, (Ps += ss) - Ts);
      if (!(0 == Ms && Es < 180)) return Ls(ss);
      let Cs, ts = 4095 & (ss << 5 ^ (ss > 1 ? Ds.getUint16(Ps) : ss > 0 ? os[Ps] : 0)),
        ks = ms[ts],
        Os = Ps,
        zs = Ps + ss - 3,
        ps = 0;
      if (ks && ks.bytes == ss) {
        for (; Os < zs;) {
          if (Cs = Ds.getUint32(Os), Cs != ks[ps++]) {
            Os = 1879048192;
            break
          }
          Os += 4
        }
        for (zs += 3; Os < zs;)
          if (Cs = os[Os++], Cs != ks[ps++]) {
            Os = 1879048192;
            break
          } if (Os === zs) return Ps = Os, ks.string;
        zs -= 3, Os = Ps
      }
      for (ks = [], ms[ts] = ks, ks.bytes = ss; Os < zs;) Cs = Ds.getUint32(Os), ks.push(Cs), Os += 4;
      for (zs += 3; Os < zs;) Cs = os[Os++], ks.push(Cs);
      let xs = ss < 16 ? Ys(ss) : Is(ss);
      return ks.string = null != xs ? xs : Ls(ss)
    }

    function CC(ss) {
      if ("string" === typeof ss) return ss;
      if ("number" === typeof ss || "boolean" === typeof ss || "bigint" === typeof ss) return ss.toString();
      if (null == ss) return ss + "";
      if (Hs.allowArraysInMapKeys && Array.isArray(ss) && ss.flat().every((ss => ["string", "number", "boolean", "bigint"].includes(typeof ss)))) return ss.flat().toString();
      throw new Error("Invalid property type for record: " + typeof ss)
    }
    const tC = (ss, Cs) => {
      let ts = Bs().map(CC),
        ks = ss;
      void 0 !== Cs && (ss = ss < 32 ? -((Cs << 5) + ss) : (Cs << 5) + ss, ts.highByte = Cs);
      let os = zs[ss];
      return os && (os.isShared || ls) && ((zs.restoreStructures || (zs.restoreStructures = []))[ss] = os), zs[ss] = ts, ts.read = cs(ts, ks), ts.read()
    };
    ws[0] = () => {}, ws[0].noBuffer = !0, ws[66] = ss => {
      let Cs = ss.length,
        ts = BigInt(128 & ss[0] ? ss[0] - 256 : ss[0]);
      for (let ks = 1; ks < Cs; ks++) ts <<= BigInt(8), ts += BigInt(ss[ks]);
      return ts
    };
    let kC = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    ws[101] = () => {
      let ss = Bs();
      return (kC[ss[0]] || Error)(ss[1], {
        cause: ss[2]
      })
    }, ws[105] = ss => {
      if (!1 === Hs.structuredClone) throw new Error("Structured clone extension is disabled");
      let Cs = Ds.getUint32(Ps - 4);
      xs || (xs = new Map);
      let ts, ks = os[Ps];
      ts = ks >= 144 && ks < 160 || 220 == ks || 221 == ks ? [] : {};
      let Es = {
        target: ts
      };
      xs.set(Cs, Es);
      let Os = Bs();
      return Es.used ? Object.assign(ts, Os) : (Es.target = Os, Os)
    }, ws[112] = ss => {
      if (!1 === Hs.structuredClone) throw new Error("Structured clone extension is disabled");
      let Cs = Ds.getUint32(Ps - 4),
        ts = xs.get(Cs);
      return ts.used = !0, ts.target
    }, ws[115] = () => new Set(Bs());
    const oC = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((ss => ss + "Array"));
    let EC = "object" === typeof globalThis ? globalThis : window;
    ws[116] = ss => {
      let Cs = ss[0],
        ts = oC[Cs];
      if (!ts) {
        if (16 === Cs) {
          let Cs = new ArrayBuffer(ss.length - 1);
          return new Uint8Array(Cs).set(ss.subarray(1)), Cs
        }
        throw new Error("Could not find typed array for code " + Cs)
      }
      return new EC[ts](Uint8Array.prototype.slice.call(ss, 1).buffer)
    }, ws[120] = () => {
      let ss = Bs();
      return new RegExp(ss[0], ss[1])
    };
    const PC = [];

    function OC(ss) {
      vs && vs();
      let Cs = Es,
        ts = Ps,
        ks = fs,
        Os = Ts,
        ws = Ms,
        Xs = hs,
        As = qs,
        Ss = xs,
        us = ps,
        ns = new Uint8Array(os.slice(0, Es)),
        Vs = zs,
        Gs = zs.slice(0, zs.length),
        as = Hs,
        Fs = ls,
        Bs = ss();
      return Es = Cs, Ps = ts, fs = ks, Ts = Os, Ms = ws, hs = Xs, qs = As, xs = Ss, ps = us, os = ns, ls = Fs, (zs = Vs).splice(0, zs.length, ...Gs), Hs = as, Ds = new DataView(os.buffer, os.byteOffset, os.byteLength), Bs
    }

    function zC() {
      os = null, xs = null, zs = null
    }
    ws[98] = ss => {
      let Cs = (ss[0] << 24) + (ss[1] << 16) + (ss[2] << 8) + ss[3],
        ts = Ps;
      return Ps += Cs - ss.length, ps = PC, (ps = [ds(), ds()]).position0 = 0, ps.position1 = 0, ps.postBundlePosition = Ps, Ps = ts, Bs()
    }, ws[255] = ss => 4 == ss.length ? new Date(1e3 * (16777216 * ss[0] + (ss[1] << 16) + (ss[2] << 8) + ss[3])) : 8 == ss.length ? new Date(((ss[0] << 22) + (ss[1] << 14) + (ss[2] << 6) + (ss[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & ss[3]) + 16777216 * ss[4] + (ss[5] << 16) + (ss[6] << 8) + ss[7])) : 12 == ss.length ? new Date(((ss[0] << 24) + (ss[1] << 16) + (ss[2] << 8) + ss[3]) / 1e6 + 1e3 * ((128 & ss[4] ? -281474976710656 : 0) + 1099511627776 * ss[6] + 4294967296 * ss[7] + 16777216 * ss[8] + (ss[9] << 16) + (ss[10] << 8) + ss[11])) : new Date("invalid");
    const hC = new Array(147);
    for (let Pt = 0; Pt < 256; Pt++) hC[Pt] = +("1e" + Math.floor(45.15 - .30103 * Pt));
    const pC = Gs;
    var xC = new Gs({
      useRecords: !1
    });
    const DC = xC.unpack,
      qC = xC.unpackMultiple,
      fC = xC.unpack,
      HC = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let TC, MC, wC, XC = new Float32Array(1),
      AC = new Uint8Array(XC.buffer, 0, 4);

    function SC(ss) {
      XC[0] = ss;
      let Cs = hC[(127 & AC[3]) << 1 | AC[2] >> 7];
      return (Cs * ss + (ss > 0 ? .5 : -.5) | 0) / Cs
    }
    try {
      TC = new TextEncoder
    } catch (Et) {}
    const uC = "undefined" !== typeof Buffer,
      nC = uC ? function(ss) {
        return Buffer.allocUnsafeSlow(ss)
      } : Uint8Array,
      vC = uC ? Buffer : Uint8Array,
      lC = uC ? 4294967296 : 2144337920;
    let VC, GC, aC, FC, BC, bC = 0,
      cC = null;
    const KC = /[\u0080-\uFFFF]/,
      RC = Symbol("record-id");
    class LC extends Gs {
      constructor(ss) {
        let Cs, ts, ks, os;
        super(ss), this.offset = 0;
        let Es = vC.prototype.utf8Write ? function(ss, Cs) {
            return VC.utf8Write(ss, Cs, VC.byteLength - Cs)
          } : !(!TC || !TC.encodeInto) && function(ss, Cs) {
            return TC.encodeInto(ss, VC.subarray(Cs)).written
          },
          Ps = this;
        ss || (ss = {});
        let Os = ss && ss.sequential,
          zs = ss.structures || ss.saveStructures,
          hs = ss.maxSharedStructures;
        if (null == hs && (hs = zs ? 32 : 0), hs > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        ss.structuredClone && void 0 == ss.moreTypes && (this.moreTypes = !0);
        let ps = ss.maxOwnStructures;
        null == ps && (ps = zs ? 32 : 64), this.structures || 0 == ss.useRecords || (this.structures = []);
        let xs = hs > 32 || ps + hs > 64,
          Ds = hs + 64,
          qs = hs + ps + 64;
        if (qs > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let fs = [],
          Hs = 0,
          Ts = 0;
        this.pack = this.encode = function(ss, Es) {
          if (VC || (VC = new nC(8192), aC = VC.dataView || (VC.dataView = new DataView(VC.buffer, 0, 8192)), bC = 0), FC = VC.length - 10, FC - bC < 2048 ? (VC = new nC(VC.length), aC = VC.dataView || (VC.dataView = new DataView(VC.buffer, 0, VC.length)), FC = VC.length - 10, bC = 0) : bC = bC + 7 & 2147483640, Cs = bC, Es & st && (bC += 255 & Es), os = Ps.structuredClone ? new Map : null, Ps.bundleStrings && "string" !== typeof ss ? (cC = [], cC.size = 1 / 0) : cC = null, ks = Ps.structures, ks) {
            ks.uninitialized && (ks = Ps._mergeStructures(Ps.getStructures()));
            let ss = ks.sharedLength || 0;
            if (ss > hs) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + ks.sharedLength);
            if (!ks.transitions) {
              ks.transitions = Object.create(null);
              for (let Cs = 0; Cs < ss; Cs++) {
                let ss = ks[Cs];
                if (!ss) continue;
                let ts, os = ks.transitions;
                for (let Cs = 0, ks = ss.length; Cs < ks; Cs++) {
                  let ks = ss[Cs];
                  ts = os[ks], ts || (ts = os[ks] = Object.create(null)), os = ts
                }
                os[RC] = Cs + 64
              }
              this.lastNamedStructuresLength = ss
            }
            Os || (ks.nextId = ss + 64)
          }
          let zs;
          ts && (ts = !1);
          try {
            Ps.randomAccessStructure && ss && ss.constructor && ss.constructor === Object ? Gs(ss) : Xs(ss);
            let ts = cC;
            if (cC && WC(Cs, Xs, 0), os && os.idsToInsert) {
              let ss = os.idsToInsert.sort(((ss, Cs) => ss.offset > Cs.offset ? 1 : -1)),
                ks = ss.length,
                Es = -1;
              for (; ts && ks > 0;) {
                let os = ss[--ks].offset + Cs;
                os < ts.stringsPosition + Cs && -1 === Es && (Es = 0), os > ts.position + Cs ? Es >= 0 && (Es += 6) : (Es >= 0 && (aC.setUint32(ts.position + Cs, aC.getUint32(ts.position + Cs) + Es), Es = -1), ts = ts.previous, ks++)
              }
              Es >= 0 && ts && aC.setUint32(ts.position + Cs, aC.getUint32(ts.position + Cs) + Es), bC += 6 * ss.length, bC > FC && vs(bC), Ps.offset = bC;
              let Os = function(ss, Cs) {
                let ts, ks = 6 * Cs.length,
                  os = ss.length - ks;
                for (; ts = Cs.pop();) {
                  let Cs = ts.offset,
                    Es = ts.id;
                  ss.copyWithin(Cs + ks, Cs, os), ks -= 6;
                  let Ps = Cs + ks;
                  ss[Ps++] = 214, ss[Ps++] = 105, ss[Ps++] = Es >> 24, ss[Ps++] = Es >> 16 & 255, ss[Ps++] = Es >> 8 & 255, ss[Ps++] = 255 & Es, os = Cs
                }
                return ss
              }(VC.subarray(Cs, bC), ss);
              return os = null, Os
            }
            return Ps.offset = bC, Es & mC ? (VC.start = Cs, VC.end = bC, VC) : VC.subarray(Cs, bC)
          } catch (Et) {
            throw zs = Et, Et
          } finally {
            if (ks && (Ms(), ts && Ps.saveStructures)) {
              let ts = ks.sharedLength || 0,
                os = VC.subarray(Cs, bC),
                Os = rC(ks, Ps);
              if (!zs) return !1 === Ps.saveStructures(Os, Os.isCompatible) ? Ps.pack(ss, Es) : (Ps.lastNamedStructuresLength = ts, VC.length > 1073741824 && (VC = null), os)
            }
            VC.length > 1073741824 && (VC = null), Es & jC && (bC = Cs)
          }
        };
        const Ms = () => {
            Ts < 10 && Ts++;
            let ss = ks.sharedLength || 0;
            if (ks.length > ss && !Os && (ks.length = ss), Hs > 1e4) ks.transitions = null, Ts = 0, Hs = 0, fs.length > 0 && (fs = []);
            else if (fs.length > 0 && !Os) {
              for (let ss = 0, Cs = fs.length; ss < Cs; ss++) fs[ss][RC] = 0;
              fs = []
            }
          },
          ws = ss => {
            var Cs = ss.length;
            Cs < 16 ? VC[bC++] = 144 | Cs : Cs < 65536 ? (VC[bC++] = 220, VC[bC++] = Cs >> 8, VC[bC++] = 255 & Cs) : (VC[bC++] = 221, aC.setUint32(bC, Cs), bC += 4);
            for (let ts = 0; ts < Cs; ts++) Xs(ss[ts])
          },
          Xs = ss => {
            bC > FC && (VC = vs(bC));
            var ts, ks = typeof ss;
            if ("string" === ks) {
              let ks, os = ss.length;
              if (cC && os >= 4 && os < 4096) {
                if ((cC.size += os) > 21760) {
                  let ss, ts, ks = (cC[0] ? 3 * cC[0].length + cC[1].length : 0) + 10;
                  bC + ks > FC && (VC = vs(bC + ks)), cC.position ? (ts = cC, VC[bC] = 200, bC += 3, VC[bC++] = 98, ss = bC - Cs, bC += 4, WC(Cs, Xs, 0), aC.setUint16(ss + Cs - 3, bC - Cs - ss)) : (VC[bC++] = 214, VC[bC++] = 98, ss = bC - Cs, bC += 4), cC = ["", ""], cC.previous = ts, cC.size = 0, cC.position = ss
                }
                let ts = KC.test(ss);
                return cC[ts ? 0 : 1] += ss, VC[bC++] = 193, void Xs(ts ? -os : os)
              }
              ks = os < 32 ? 1 : os < 256 ? 2 : os < 65536 ? 3 : 5;
              let Ps = 3 * os;
              if (bC + Ps > FC && (VC = vs(bC + Ps)), os < 64 || !Es) {
                let Cs, Es, Ps, Os = bC + ks;
                for (Cs = 0; Cs < os; Cs++) Es = ss.charCodeAt(Cs), Es < 128 ? VC[Os++] = Es : Es < 2048 ? (VC[Os++] = Es >> 6 | 192, VC[Os++] = 63 & Es | 128) : 55296 === (64512 & Es) && 56320 === (64512 & (Ps = ss.charCodeAt(Cs + 1))) ? (Es = 65536 + ((1023 & Es) << 10) + (1023 & Ps), Cs++, VC[Os++] = Es >> 18 | 240, VC[Os++] = Es >> 12 & 63 | 128, VC[Os++] = Es >> 6 & 63 | 128, VC[Os++] = 63 & Es | 128) : (VC[Os++] = Es >> 12 | 224, VC[Os++] = Es >> 6 & 63 | 128, VC[Os++] = 63 & Es | 128);
                ts = Os - bC - ks
              } else ts = Es(ss, bC + ks);
              ts < 32 ? VC[bC++] = 160 | ts : ts < 256 ? (ks < 2 && VC.copyWithin(bC + 2, bC + 1, bC + 1 + ts), VC[bC++] = 217, VC[bC++] = ts) : ts < 65536 ? (ks < 3 && VC.copyWithin(bC + 3, bC + 2, bC + 2 + ts), VC[bC++] = 218, VC[bC++] = ts >> 8, VC[bC++] = 255 & ts) : (ks < 5 && VC.copyWithin(bC + 5, bC + 3, bC + 3 + ts), VC[bC++] = 219, aC.setUint32(bC, ts), bC += 4), bC += ts
            } else if ("number" === ks)
              if (ss >>> 0 === ss) ss < 32 || ss < 128 && !1 === this.useRecords || ss < 64 && !this.randomAccessStructure ? VC[bC++] = ss : ss < 256 ? (VC[bC++] = 204, VC[bC++] = ss) : ss < 65536 ? (VC[bC++] = 205, VC[bC++] = ss >> 8, VC[bC++] = 255 & ss) : (VC[bC++] = 206, aC.setUint32(bC, ss), bC += 4);
              else if ((ss | 0) === ss) ss >= -32 ? VC[bC++] = 256 + ss : ss >= -128 ? (VC[bC++] = 208, VC[bC++] = ss + 256) : ss >= -32768 ? (VC[bC++] = 209, aC.setInt16(bC, ss), bC += 2) : (VC[bC++] = 210, aC.setInt32(bC, ss), bC += 4);
            else {
              let Cs;
              if ((Cs = this.useFloat32) > 0 && ss < 4294967296 && ss >= -2147483648) {
                let ts;
                if (VC[bC++] = 202, aC.setFloat32(bC, ss), Cs < 4 || ((ts = ss * hC[(127 & VC[bC]) << 1 | VC[bC + 1] >> 7]) | 0) === ts) return void(bC += 4);
                bC--
              }
              VC[bC++] = 203, aC.setFloat64(bC, ss), bC += 8
            } else if ("object" === ks || "function" === ks)
              if (ss) {
                if (os) {
                  let ts = os.get(ss);
                  if (ts) {
                    if (!ts.id) {
                      let ss = os.idsToInsert || (os.idsToInsert = []);
                      ts.id = ss.push(ts)
                    }
                    return VC[bC++] = 214, VC[bC++] = 112, aC.setUint32(bC, ts.id), void(bC += 4)
                  }
                  os.set(ss, {
                    offset: bC - Cs
                  })
                }
                let Es = ss.constructor;
                if (Es === Object) ns(ss);
                else if (Es === Array) ws(ss);
                else if (Es === Map)
                  if (this.mapAsEmptyObject) VC[bC++] = 128;
                  else {
                    (ts = ss.size) < 16 ? VC[bC++] = 128 | ts : ts < 65536 ? (VC[bC++] = 222, VC[bC++] = ts >> 8, VC[bC++] = 255 & ts) : (VC[bC++] = 223, aC.setUint32(bC, ts), bC += 4);
                    for (let [Cs, ts] of ss) Xs(Cs), Xs(ts)
                  }
                else {
                  for (let Cs = 0, ts = MC.length; Cs < ts; Cs++) {
                    if (ss instanceof wC[Cs]) {
                      let ts = MC[Cs];
                      if (ts.write) {
                        ts.type && (VC[bC++] = 212, VC[bC++] = ts.type, VC[bC++] = 0);
                        let Cs = ts.write.call(this, ss);
                        return void(Cs === ss ? Array.isArray(ss) ? ws(ss) : ns(ss) : Xs(Cs))
                      }
                      let ks, os = VC,
                        Es = aC,
                        Ps = bC;
                      VC = null;
                      try {
                        ks = ts.pack.call(this, ss, (ss => (VC = os, os = null, bC += ss, bC > FC && vs(bC), {
                          target: VC,
                          targetView: aC,
                          position: bC - ss
                        })), Xs)
                      } finally {
                        os && (VC = os, aC = Es, bC = Ps, FC = VC.length - 10)
                      }
                      return void(ks && (ks.length + bC > FC && vs(ks.length + bC), bC = yC(ks, VC, bC, ts.type)))
                    }
                  }
                  if (Array.isArray(ss)) ws(ss);
                  else {
                    if (ss.toJSON) {
                      const Cs = ss.toJSON();
                      if (Cs !== ss) return Xs(Cs)
                    }
                    if ("function" === ks) return Xs(this.writeFunction && this.writeFunction(ss));
                    ns(ss)
                  }
                }
              } else VC[bC++] = 192;
            else if ("boolean" === ks) VC[bC++] = ss ? 195 : 194;
            else if ("bigint" === ks) {
              if (ss < BigInt(1) << BigInt(63) && ss >= -(BigInt(1) << BigInt(63))) VC[bC++] = 211, aC.setBigInt64(bC, ss);
              else if (ss < BigInt(1) << BigInt(64) && ss > 0) VC[bC++] = 207, aC.setBigUint64(bC, ss);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return Xs(ss.toString());
                  if (this.useBigIntExtension && ss < BigInt(2) ** BigInt(1023) && ss > -(BigInt(2) ** BigInt(1023))) {
                    VC[bC++] = 199, bC++, VC[bC++] = 66;
                    let Cs, ts = [];
                    do {
                      let ks = ss & BigInt(255);
                      Cs = (ks & BigInt(128)) === (ss < BigInt(0) ? BigInt(128) : BigInt(0)), ts.push(ks), ss >>= BigInt(8)
                    } while (ss !== BigInt(0) && ss !== BigInt(-1) || !Cs);
                    VC[bC - 2] = ts.length;
                    for (let ss = ts.length; ss > 0;) VC[bC++] = Number(ts[--ss]);
                    return
                  }
                  throw new RangeError(ss + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                VC[bC++] = 203, aC.setFloat64(bC, Number(ss))
              }
              bC += 8
            } else {
              if ("undefined" !== ks) throw new Error("Unknown type: " + ks);
              this.encodeUndefinedAsNil ? VC[bC++] = 192 : (VC[bC++] = 212, VC[bC++] = 0, VC[bC++] = 0)
            }
          },
          As = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? ss => {
            let Cs;
            if (this.skipValues) {
              Cs = [];
              for (let ts in ss) "function" === typeof ss.hasOwnProperty && !ss.hasOwnProperty(ts) || this.skipValues.includes(ss[ts]) || Cs.push(ts)
            } else Cs = Object.keys(ss);
            let ts, ks = Cs.length;
            if (ks < 16 ? VC[bC++] = 128 | ks : ks < 65536 ? (VC[bC++] = 222, VC[bC++] = ks >> 8, VC[bC++] = 255 & ks) : (VC[bC++] = 223, aC.setUint32(bC, ks), bC += 4), this.coercibleKeyAsNumber)
              for (let os = 0; os < ks; os++) {
                ts = Cs[os];
                let ks = Number(ts);
                Xs(isNaN(ks) ? ts : ks), Xs(ss[ts])
              } else
                for (let os = 0; os < ks; os++) Xs(ts = Cs[os]), Xs(ss[ts])
          } : ss => {
            VC[bC++] = 222;
            let ts = bC - Cs;
            bC += 2;
            let ks = 0;
            for (let Cs in ss)("function" !== typeof ss.hasOwnProperty || ss.hasOwnProperty(Cs)) && (Xs(Cs), Xs(ss[Cs]), ks++);
            if (ks > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            VC[ts++ + Cs] = ks >> 8, VC[ts + Cs] = 255 & ks
          },
          Ss = !1 === this.useRecords ? As : ss.progressiveRecords && !xs ? ss => {
            let ts, os, Es = ks.transitions || (ks.transitions = Object.create(null)),
              Ps = bC++ - Cs;
            for (let Os in ss)
              if ("function" !== typeof ss.hasOwnProperty || ss.hasOwnProperty(Os)) {
                if (ts = Es[Os], ts) Es = ts;
                else {
                  let zs = Object.keys(ss),
                    hs = Es;
                  Es = ks.transitions;
                  let ps = 0;
                  for (let ss = 0, Cs = zs.length; ss < Cs; ss++) {
                    let Cs = zs[ss];
                    ts = Es[Cs], ts || (ts = Es[Cs] = Object.create(null), ps++), Es = ts
                  }
                  Ps + Cs + 1 == bC ? (bC--, ls(Es, zs, ps)) : Vs(Es, zs, Ps, ps), os = !0, Es = hs[Os]
                }
                Xs(ss[Os])
              } if (!os) {
              let ts = Es[RC];
              ts ? VC[Ps + Cs] = ts : Vs(Es, Object.keys(ss), Ps, 0)
            }
          } : ss => {
            let Cs, ts = ks.transitions || (ks.transitions = Object.create(null)),
              os = 0;
            for (let ks in ss)("function" !== typeof ss.hasOwnProperty || ss.hasOwnProperty(ks)) && (Cs = ts[ks], Cs || (Cs = ts[ks] = Object.create(null), os++), ts = Cs);
            let Es = ts[RC];
            Es ? Es >= 96 && xs ? (VC[bC++] = 96 + (31 & (Es -= 96)), VC[bC++] = Es >> 5) : VC[bC++] = Es : ls(ts, ts.__keys__ || Object.keys(ss), os);
            for (let ks in ss)("function" !== typeof ss.hasOwnProperty || ss.hasOwnProperty(ks)) && Xs(ss[ks])
          },
          us = "function" == typeof this.useRecords && this.useRecords,
          ns = us ? ss => {
            us(ss) ? Ss(ss) : As(ss)
          } : Ss,
          vs = ss => {
            let ts;
            if (ss > 16777216) {
              if (ss - Cs > lC) throw new Error("Packed buffer would be larger than maximum buffer size");
              ts = Math.min(lC, 4096 * Math.round(Math.max((ss - Cs) * (ss > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else ts = 1 + (Math.max(ss - Cs << 2, VC.length - 1) >> 12) << 12;
            let ks = new nC(ts);
            return aC = ks.dataView || (ks.dataView = new DataView(ks.buffer, 0, ts)), ss = Math.min(ss, VC.length), VC.copy ? VC.copy(ks, 0, Cs, ss) : ks.set(VC.slice(Cs, ss)), bC -= Cs, Cs = 0, FC = ks.length - 10, VC = ks
          },
          ls = (ss, Cs, os) => {
            let Es = ks.nextId;
            Es || (Es = 64), Es < Ds && this.shouldShareStructure && !this.shouldShareStructure(Cs) ? (Es = ks.nextOwnId, Es < qs || (Es = Ds), ks.nextOwnId = Es + 1) : (Es >= qs && (Es = Ds), ks.nextId = Es + 1);
            let Ps = Cs.highByte = Es >= 96 && xs ? Es - 96 >> 5 : -1;
            ss[RC] = Es, ss.__keys__ = Cs, ks[Es - 64] = Cs, Es < Ds ? (Cs.isShared = !0, ks.sharedLength = Es - 63, ts = !0, Ps >= 0 ? (VC[bC++] = 96 + (31 & Es), VC[bC++] = Ps) : VC[bC++] = Es) : (Ps >= 0 ? (VC[bC++] = 213, VC[bC++] = 114, VC[bC++] = 96 + (31 & Es), VC[bC++] = Ps) : (VC[bC++] = 212, VC[bC++] = 114, VC[bC++] = Es), os && (Hs += Ts * os), fs.length >= ps && (fs.shift()[RC] = 0), fs.push(ss), Xs(Cs))
          },
          Vs = (ss, ts, ks, os) => {
            let Es = VC,
              Ps = bC,
              Os = FC,
              zs = Cs;
            VC = GC, bC = 0, Cs = 0, VC || (GC = VC = new nC(8192)), FC = VC.length - 10, ls(ss, ts, os), GC = VC;
            let hs = bC;
            if (VC = Es, bC = Ps, FC = Os, Cs = zs, hs > 1) {
              let ss = bC + hs - 1;
              ss > FC && vs(ss);
              let ts = ks + Cs;
              VC.copyWithin(ts + hs, ts + 1, bC), VC.set(GC.slice(0, hs), ts), bC = ss
            } else VC[ks + Cs] = GC[0]
          },
          Gs = ss => {
            let os = BC(ss, VC, Cs, bC, ks, vs, ((ss, Cs, ks) => {
              if (ks) return ts = !0;
              bC = Cs;
              let os = VC;
              return Xs(ss), Ms(), os !== VC ? {
                position: bC,
                targetView: aC,
                target: VC
              } : bC
            }), this);
            if (0 === os) return ns(ss);
            bC = os
          }
      }
      useBuffer(ss) {
        VC = ss, aC = VC.dataView || (VC.dataView = new DataView(VC.buffer, VC.byteOffset, VC.byteLength)), bC = 0
      }
      set position(ss) {
        bC = ss
      }
      get position() {
        return bC
      }
      set buffer(ss) {
        VC = ss
      }
      get buffer() {
        return VC
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function gC(ss, Cs, ts, ks) {
      let os = ss.byteLength;
      if (os + 1 < 256) {
        var {
          target: Es,
          position: Ps
        } = ts(4 + os);
        Es[Ps++] = 199, Es[Ps++] = os + 1
      } else if (os + 1 < 65536) {
        var {
          target: Es,
          position: Ps
        } = ts(5 + os);
        Es[Ps++] = 200, Es[Ps++] = os + 1 >> 8, Es[Ps++] = os + 1 & 255
      } else {
        var {
          target: Es,
          position: Ps,
          targetView: Os
        } = ts(7 + os);
        Es[Ps++] = 201, Os.setUint32(Ps, os + 1), Ps += 4
      }
      Es[Ps++] = 116, Es[Ps++] = Cs, ss.buffer || (ss = new Uint8Array(ss)), Es.set(new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength), Ps)
    }

    function UC(ss, Cs) {
      let ts = ss.byteLength;
      var ks, os;
      if (ts < 256) {
        var {
          target: ks,
          position: os
        } = Cs(ts + 2);
        ks[os++] = 196, ks[os++] = ts
      } else if (ts < 65536) {
        var {
          target: ks,
          position: os
        } = Cs(ts + 3);
        ks[os++] = 197, ks[os++] = ts >> 8, ks[os++] = 255 & ts
      } else {
        var {
          target: ks,
          position: os,
          targetView: Es
        } = Cs(ts + 5);
        ks[os++] = 198, Es.setUint32(os, ts), os += 4
      }
      ks.set(ss, os)
    }

    function yC(ss, Cs, ts, ks) {
      let os = ss.length;
      switch (os) {
        case 1:
          Cs[ts++] = 212;
          break;
        case 2:
          Cs[ts++] = 213;
          break;
        case 4:
          Cs[ts++] = 214;
          break;
        case 8:
          Cs[ts++] = 215;
          break;
        case 16:
          Cs[ts++] = 216;
          break;
        default:
          os < 256 ? (Cs[ts++] = 199, Cs[ts++] = os) : os < 65536 ? (Cs[ts++] = 200, Cs[ts++] = os >> 8, Cs[ts++] = 255 & os) : (Cs[ts++] = 201, Cs[ts++] = os >> 24, Cs[ts++] = os >> 16 & 255, Cs[ts++] = os >> 8 & 255, Cs[ts++] = 255 & os)
      }
      return Cs[ts++] = ks, Cs.set(ss, ts), ts += os
    }

    function WC(ss, Cs, ts) {
      if (cC.length > 0) {
        aC.setUint32(cC.position + ss, bC + ts - cC.position - ss), cC.stringsPosition = bC - ss;
        let ks = cC;
        cC = null, Cs(ks[0]), Cs(ks[1])
      }
    }

    function iC(ss) {
      if (ss.Class) {
        if (!ss.pack && !ss.write) throw new Error("Extension has no pack or write function");
        if (ss.pack && !ss.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        wC.unshift(ss.Class), MC.unshift(ss)
      }! function(ss) {
        ss.unpack ? ws[ss.type] = ss.unpack : ws[ss.type] = ss
      }(ss)
    }

    function rC(ss, Cs) {
      return ss.isCompatible = ss => {
        let ts = !ss || (Cs.lastNamedStructuresLength || 0) === ss.length;
        return ts || Cs._mergeStructures(ss), ts
      }, ss
    }
    wC = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, As], MC = [{
      pack(ss, Cs, ts) {
        let ks = ss.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === ss.getMilliseconds()) && ks >= 0 && ks < 4294967296) {
          let {
            target: ss,
            targetView: ts,
            position: os
          } = Cs(6);
          ss[os++] = 214, ss[os++] = 255, ts.setUint32(os, ks)
        } else if (ks > 0 && ks < 4294967296) {
          let {
            target: ts,
            targetView: os,
            position: Es
          } = Cs(10);
          ts[Es++] = 215, ts[Es++] = 255, os.setUint32(Es, 4e6 * ss.getMilliseconds() + (ks / 1e3 / 4294967296 | 0)), os.setUint32(Es + 4, ks)
        } else if (isNaN(ks)) {
          if (this.onInvalidDate) return Cs(0), ts(this.onInvalidDate());
          let {
            target: ss,
            targetView: ks,
            position: os
          } = Cs(3);
          ss[os++] = 212, ss[os++] = 255, ss[os++] = 255
        } else {
          let {
            target: ts,
            targetView: os,
            position: Es
          } = Cs(15);
          ts[Es++] = 199, ts[Es++] = 12, ts[Es++] = 255, os.setUint32(Es, 1e6 * ss.getMilliseconds()), os.setBigInt64(Es + 4, BigInt(Math.floor(ks)))
        }
      }
    }, {
      pack(ss, Cs, ts) {
        if (this.setAsEmptyObject) return Cs(0), ts({});
        let ks = Array.from(ss),
          {
            target: os,
            position: Es
          } = Cs(this.moreTypes ? 3 : 0);
        this.moreTypes && (os[Es++] = 212, os[Es++] = 115, os[Es++] = 0), ts(ks)
      }
    }, {
      pack(ss, Cs, ts) {
        let {
          target: ks,
          position: os
        } = Cs(this.moreTypes ? 3 : 0);
        this.moreTypes && (ks[os++] = 212, ks[os++] = 101, ks[os++] = 0), ts([ss.name, ss.message, ss.cause])
      }
    }, {
      pack(ss, Cs, ts) {
        let {
          target: ks,
          position: os
        } = Cs(this.moreTypes ? 3 : 0);
        this.moreTypes && (ks[os++] = 212, ks[os++] = 120, ks[os++] = 0), ts([ss.source, ss.flags])
      }
    }, {
      pack(ss, Cs) {
        this.moreTypes ? gC(ss, 16, Cs) : UC(uC ? Buffer.from(ss) : new Uint8Array(ss), Cs)
      }
    }, {
      pack(ss, Cs) {
        let ts = ss.constructor;
        ts !== vC && this.moreTypes ? gC(ss, oC.indexOf(ts.name), Cs) : UC(ss, Cs)
      }
    }, {
      pack(ss, Cs) {
        let {
          target: ts,
          position: ks
        } = Cs(1);
        ts[ks] = 193
      }
    }];
    let ZC = new LC({
      useRecords: !1
    });
    const QC = ZC.pack,
      JC = ZC.pack,
      IC = LC,
      {
        NEVER: YC,
        ALWAYS: dC,
        DECIMAL_ROUND: eC,
        DECIMAL_FIT: NC
      } = HC,
      mC = 512,
      jC = 1024,
      st = 2048;
    const Ct = function(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!ss || "object" !== typeof ss) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const ts = new Gs(Cs);
        let ks;
        const os = ss => {
          let Cs;
          ks && (ss = Buffer.concat([ks, ss]), ks = void 0);
          try {
            Cs = ts.unpackMultiple(ss)
          } catch (os) {
            if (!os.incomplete) throw os;
            ks = ss.slice(os.lastPosition), Cs = os.values
          }
          return Cs
        };
        return "function" === typeof ss[Symbol.iterator] ? function*() {
          for (const Cs of ss) yield* os(Cs)
        }() : "function" === typeof ss[Symbol.asyncIterator] ? async function*() {
          for await (const Cs of ss) yield* os(Cs)
        }(): void 0
      },
      tt = function(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (ss && "object" === typeof ss) {
          if ("function" === typeof ss[Symbol.iterator]) return function*(ss, Cs) {
            const ts = new LC(Cs);
            for (const ks of ss) yield ts.pack(ks)
          }(ss, Cs);
          if ("function" === typeof ss.then || "function" === typeof ss[Symbol.asyncIterator]) return async function*(ss, Cs) {
            const ts = new LC(Cs);
            for await (const ks of ss) yield ts.pack(ks)
          }(ss, Cs);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      kt = !1,
      ot = !0
  },
  11417: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      $changes: () => Hs,
      $childType: () => Ts,
      $decoder: () => ps,
      $deleteByIndex: () => qs,
      $encoder: () => hs,
      $filter: () => xs,
      $getByIndex: () => Ds,
      $numFields: () => Vs,
      $refId: () => Os,
      $track: () => zs,
      $values: () => Ss,
      ArraySchema: () => Pk,
      Callbacks: () => Po,
      ChangeTree: () => ct,
      CollectionSchema: () => hk,
      Decoder: () => mk,
      Encoder: () => Yk,
      FieldBuilder: () => Dk,
      MapSchema: () => zk,
      Metadata: () => eC,
      OPERATION: () => os,
      Reflection: () => to,
      ReflectionField: () => so,
      ReflectionType: () => Co,
      Root: () => Rk,
      Schema: () => ck,
      SetSchema: () => pk,
      StateCallbackStrategy: () => Eo,
      StateView: () => Wk,
      StreamSchema: () => xk,
      TypeContext: () => rC,
      createPool: () => zo,
      decode: () => SC,
      decodeKeyValueOperation: () => jt,
      decodeSchemaOperation: () => mt,
      defineCustomTypes: () => lC,
      defineTypes: () => Fk,
      deprecated: () => Gk,
      dumpChanges: () => bk,
      encode: () => kC,
      encodeArray: () => it,
      encodeIndexedEntry: () => yt,
      encodeKeyValueOperation: () => Wt,
      encodeMapEntry: () => Ut,
      encodeSchemaOperation: () => gt,
      Zf: () => Xk,
      fullStateOnly: () => nk,
      getDecoderStateCallbacks: () => ko,
      getEncodeDescriptor: () => tt,
      getRawChangesCallback: () => oo,
      isBuilder: () => qk,
      patchOnly: () => uk,
      registerType: () => vC,
      schema: () => Bk,
      t: () => Mk,
      type: () => vk,
      unreliable: () => Sk,
      view: () => Ak
    });
    const ks = 255;
    var os;

    function Es(ss) {
      Object.defineProperty(ss, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(ss) {
      ss[ss.ADD = 128] = "ADD", ss[ss.REPLACE = 0] = "REPLACE", ss[ss.DELETE = 64] = "DELETE", ss[ss.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", ss[ss.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", ss[ss.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", ss[ss.CLEAR = 10] = "CLEAR", ss[ss.REVERSE = 15] = "REVERSE", ss[ss.MOVE = 32] = "MOVE", ss[ss.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", ss[ss.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(os || (os = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const Ps = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const ss = "colyseus.symbolRegistry",
        Cs = Ps[ss] || (Ps[ss] = Object.create(null));
      Symbol.for = function(ss) {
        return Cs[ss] || (Cs[ss] = Symbol(ss))
      }, Symbol.keyFor = function(ss) {
        for (const ts in Cs)
          if (Cs[ts] === ss) return ts
      }
    }
    const Os = Symbol.for("$refId"),
      zs = "~track",
      hs = "~encoder",
      ps = "~decoder",
      xs = "~filter",
      Ds = "~getByIndex",
      qs = "~deleteByIndex",
      fs = "~resyncPrune",
      Hs = Symbol.for("$changes"),
      Ts = Symbol.for("$childType"),
      Ms = Symbol.for("$proxyTarget"),
      ws = "~onEncodeEnd",
      Xs = "~reset",
      As = "~onDecodeEnd",
      Ss = Symbol.for("$values"),
      us = "~builder",
      ns = "~descriptors",
      vs = "~__encodeDescriptor",
      ls = "~encoders",
      Vs = "~__numFields",
      Gs = "~__refTypeFieldIndexes",
      as = "~__viewFieldIndexes",
      Fs = "$__fieldIndexesByViewTag",
      Bs = "~__unreliableFieldIndexes",
      bs = "~__patchOnlyFieldIndexes",
      cs = "~__fullSyncSkipIndexes",
      Ks = "~__fullStateOnlyFieldIndexes",
      Rs = "~__streamFieldIndexes",
      Ls = "~__streamPriorities";
    let gs;
    try {
      gs = new TextEncoder
    } catch (ho) {}
    const Us = new ArrayBuffer(8),
      ys = new Int32Array(Us),
      Ws = new Float32Array(Us),
      is = new Float64Array(Us),
      rs = new BigInt64Array(Us),
      Zs = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(ss, Cs) {
        for (var ts = 0, ks = 0, os = 0, Es = ss.length; os < Es; os++)(ts = ss.charCodeAt(os)) < 128 ? ks += 1 : ts < 2048 ? ks += 2 : ts < 55296 || ts >= 57344 ? ks += 3 : (os++, ks += 4);
        return ks
      };

    function Qs(ss, Cs, ts) {
      for (var ks = 0, os = 0, Es = Cs.length; os < Es; os++)(ks = Cs.charCodeAt(os)) < 128 ? ss[ts.offset++] = ks : ks < 2048 ? (ss[ts.offset] = 192 | ks >> 6, ss[ts.offset + 1] = 128 | 63 & ks, ts.offset += 2) : ks < 55296 || ks >= 57344 ? (ss[ts.offset] = 224 | ks >> 12, ss[ts.offset + 1] = 128 | ks >> 6 & 63, ss[ts.offset + 2] = 128 | 63 & ks, ts.offset += 3) : (os++, ks = 65536 + ((1023 & ks) << 10 | 1023 & Cs.charCodeAt(os)), ss[ts.offset] = 240 | ks >> 18, ss[ts.offset + 1] = 128 | ks >> 12 & 63, ss[ts.offset + 2] = 128 | ks >> 6 & 63, ss[ts.offset + 3] = 128 | 63 & ks, ts.offset += 4)
    }

    function Is(ss, Cs, ts) {
      ss[ts.offset++] = 255 & Cs
    }

    function Ys(ss, Cs, ts) {
      ss[ts.offset++] = 255 & Cs, ss[ts.offset++] = Cs >> 8 & 255
    }

    function ds(ss, Cs, ts) {
      ss[ts.offset++] = 255 & Cs, ss[ts.offset++] = Cs >> 8 & 255
    }

    function es(ss, Cs, ts) {
      ss[ts.offset++] = 255 & Cs, ss[ts.offset++] = Cs >> 8 & 255, ss[ts.offset++] = Cs >> 16 & 255, ss[ts.offset++] = Cs >> 24 & 255
    }

    function Ns(ss, Cs, ts) {
      const ks = Cs >> 24,
        os = Cs >> 16,
        Es = Cs >> 8,
        Ps = Cs;
      ss[ts.offset++] = 255 & Ps, ss[ts.offset++] = 255 & Es, ss[ts.offset++] = 255 & os, ss[ts.offset++] = 255 & ks
    }

    function ms(ss, Cs, ts) {
      const ks = Math.floor(Cs / Math.pow(2, 32));
      Ns(ss, Cs >>> 0, ts), Ns(ss, ks, ts)
    }

    function sC(ss, Cs, ts) {
      const ks = Cs / Math.pow(2, 32) | 0;
      Ns(ss, Cs >>> 0, ts), Ns(ss, ks, ts)
    }

    function CC(ss, Cs, ts) {
      Ws[0] = Cs, es(ss, ys[0], ts)
    }

    function tC(ss, Cs, ts) {
      is[0] = Cs, es(ss, ys[0], ts), es(ss, ys[1], ts)
    }
    const kC = {
        int8: Is,
        uint8: function(ss, Cs, ts) {
          ss[ts.offset++] = 255 & Cs
        },
        int16: Ys,
        uint16: ds,
        int32: es,
        uint32: Ns,
        int64: ms,
        uint64: sC,
        bigint64: function(ss, Cs, ts) {
          rs[0] = BigInt.asIntN(64, Cs), es(ss, ys[0], ts), es(ss, ys[1], ts)
        },
        biguint64: function(ss, Cs, ts) {
          rs[0] = BigInt.asIntN(64, Cs), es(ss, ys[0], ts), es(ss, ys[1], ts)
        },
        float32: CC,
        float64: tC,
        boolean: function(ss, Cs, ts) {
          ss[ts.offset++] = Cs ? 1 : 0
        },
        string: function(ss, Cs, ts) {
          Cs || (Cs = "");
          let ks = Zs(Cs, "utf8"),
            os = 0;
          if (ks < 32) ss[ts.offset++] = 160 | ks, os = 1;
          else if (ks < 256) ss[ts.offset++] = 217, ss[ts.offset++] = ks, os = 2;
          else if (ks < 65536) ss[ts.offset++] = 218, ds(ss, ks, ts), os = 3;
          else {
            if (!(ks < 4294967296)) throw new Error("String too long");
            ss[ts.offset++] = 219, Ns(ss, ks, ts), os = 5
          }
          return Qs(ss, Cs, ts), os + ks
        },
        number: function ss(Cs, ts, ks) {
          return isNaN(ts) ? ss(Cs, 0, ks) : isFinite(ts) ? ts !== (0 | ts) ? Math.abs(ts) <= 34028235e31 && (Ws[0] = ts, Math.abs(Math.abs(Ws[0]) - Math.abs(ts)) < 1e-4) ? (Cs[ks.offset++] = 202, CC(Cs, ts, ks), 5) : (Cs[ks.offset++] = 203, tC(Cs, ts, ks), 9) : ts >= 0 ? ts < 128 ? (Cs[ks.offset++] = 255 & ts, 1) : ts < 256 ? (Cs[ks.offset++] = 204, Cs[ks.offset++] = 255 & ts, 2) : ts < 65536 ? (Cs[ks.offset++] = 205, ds(Cs, ts, ks), 3) : ts < 4294967296 ? (Cs[ks.offset++] = 206, Ns(Cs, ts, ks), 5) : (Cs[ks.offset++] = 207, sC(Cs, ts, ks), 9) : ts >= -32 ? (Cs[ks.offset++] = 224 | ts + 32, 1) : ts >= -128 ? (Cs[ks.offset++] = 208, Is(Cs, ts, ks), 2) : ts >= -32768 ? (Cs[ks.offset++] = 209, Ys(Cs, ts, ks), 3) : ts >= -2147483648 ? (Cs[ks.offset++] = 210, es(Cs, ts, ks), 5) : (Cs[ks.offset++] = 211, ms(Cs, ts, ks), 9) : ss(Cs, ts > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, ks)
        },
        utf8Write: Qs,
        utf8Length: Zs
      },
      oC = new ArrayBuffer(8),
      EC = new Int32Array(oC),
      PC = new Float32Array(oC),
      OC = new Float64Array(oC),
      zC = new BigUint64Array(oC),
      hC = new BigInt64Array(oC);

    function pC(ss, Cs, ts) {
      ts > ss.length - Cs.offset && (ts = ss.length - Cs.offset);
      for (var ks = "", os = 0, Es = Cs.offset, Ps = Cs.offset + ts; Es < Ps; Es++) {
        var Os = ss[Es];
        if (0 !== (128 & Os))
          if (192 !== (224 & Os))
            if (224 !== (240 & Os)) {
              if (240 !== (248 & Os)) {
                console.error("decode.utf8Read(): Invalid byte " + Os + " at offset " + Es + ". Skip to end of string: " + (Cs.offset + ts));
                break
              }(os = (7 & Os) << 18 | (63 & ss[++Es]) << 12 | (63 & ss[++Es]) << 6 | 63 & ss[++Es]) >= 65536 ? (os -= 65536, ks += String.fromCharCode(55296 + (os >>> 10), 56320 + (1023 & os))) : ks += String.fromCharCode(os)
            } else ks += String.fromCharCode((15 & Os) << 12 | (63 & ss[++Es]) << 6 | 63 & ss[++Es]);
        else ks += String.fromCharCode((31 & Os) << 6 | 63 & ss[++Es]);
        else ks += String.fromCharCode(Os)
      }
      return Cs.offset += ts, ks
    }

    function xC(ss, Cs) {
      return DC(ss, Cs) << 24 >> 24
    }

    function DC(ss, Cs) {
      return ss[Cs.offset++]
    }

    function qC(ss, Cs) {
      return fC(ss, Cs) << 16 >> 16
    }

    function fC(ss, Cs) {
      return ss[Cs.offset++] | ss[Cs.offset++] << 8
    }

    function HC(ss, Cs) {
      return ss[Cs.offset++] | ss[Cs.offset++] << 8 | ss[Cs.offset++] << 16 | ss[Cs.offset++] << 24
    }

    function TC(ss, Cs) {
      return HC(ss, Cs) >>> 0
    }

    function MC(ss, Cs) {
      return EC[0] = HC(ss, Cs), PC[0]
    }

    function wC(ss, Cs) {
      return EC[0] = HC(ss, Cs), EC[1] = HC(ss, Cs), OC[0]
    }

    function XC(ss, Cs) {
      const ts = TC(ss, Cs);
      return HC(ss, Cs) * Math.pow(2, 32) + ts
    }

    function AC(ss, Cs) {
      const ts = TC(ss, Cs);
      return TC(ss, Cs) * Math.pow(2, 32) + ts
    }
    const SC = {
        utf8Read: pC,
        int8: xC,
        uint8: DC,
        int16: qC,
        uint16: fC,
        int32: HC,
        uint32: TC,
        float32: MC,
        float64: wC,
        int64: XC,
        uint64: AC,
        bigint64: function(ss, Cs) {
          return EC[0] = HC(ss, Cs), EC[1] = HC(ss, Cs), hC[0]
        },
        biguint64: function(ss, Cs) {
          return EC[0] = HC(ss, Cs), EC[1] = HC(ss, Cs), zC[0]
        },
        boolean: function(ss, Cs) {
          return DC(ss, Cs) > 0
        },
        string: function(ss, Cs) {
          const ts = ss[Cs.offset++];
          let ks;
          return ts < 192 ? ks = 31 & ts : 217 === ts ? ks = DC(ss, Cs) : 218 === ts ? ks = fC(ss, Cs) : 219 === ts && (ks = TC(ss, Cs)), pC(ss, Cs, ks)
        },
        number: function(ss, Cs) {
          const ts = ss[Cs.offset++];
          return ts < 128 ? ts : 202 === ts ? MC(ss, Cs) : 203 === ts ? wC(ss, Cs) : 204 === ts ? DC(ss, Cs) : 205 === ts ? fC(ss, Cs) : 206 === ts ? TC(ss, Cs) : 207 === ts ? AC(ss, Cs) : 208 === ts ? xC(ss, Cs) : 209 === ts ? qC(ss, Cs) : 210 === ts ? HC(ss, Cs) : 211 === ts ? XC(ss, Cs) : ts > 223 ? -1 * (255 - ts + 1) : void 0
        },
        stringCheck: function(ss, Cs) {
          const ts = ss[Cs.offset];
          return ts < 192 && ts > 160 || 217 === ts || 218 === ts || 219 === ts
        }
      },
      uC = {},
      nC = new Map;

    function vC(ss, Cs) {
      Cs.constructor && (Object.prototype.hasOwnProperty.call(Cs, "constructor") && null == Cs.constructor[Symbol.metadata] && Es(Cs.constructor), nC.set(Cs.constructor, ss), uC[ss] = Cs), Cs.encode && (kC[ss] = Cs.encode), Cs.decode && (SC[ss] = Cs.decode)
    }

    function lC(ss) {
      for (const Cs in ss) vC(Cs, ss[Cs]);
      return ss => vk(ss)
    }
    const VC = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function GC() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function aC(ss) {
      return ss._stream ??= GC()
    }

    function FC(ss, Cs, ts) {
      0 === Cs.activeViews.size && aC(ss).broadcastPending.add(ts)
    }

    function BC(ss, Cs, ts, ks) {
      const Es = ss._stream;
      if (void 0 === Es) return !0;
      let Ps = !1;
      return Es.broadcastPending.delete(ks) ? Ps = !0 : Es.sentBroadcast.delete(ks) && Es.broadcastDeletes.add(ks), Cs.forEachActiveView((ss => {
        const Cs = Es.pendingByView.get(ss.id);
        if (Cs?.has(ks)) return Cs.delete(ks), void(Ps = !0);
        const Os = Es.sentByView.get(ss.id);
        if (Os?.has(ks)) {
          Os.delete(ks);
          let Cs = ss.changes.get(ts);
          void 0 === Cs && (Cs = new Map, ss.changes.set(ts, Cs)), Cs.set(ks, os.DELETE)
        }
      })), Ps
    }

    function bC(ss, Cs) {
      const ts = ss._stream?.pendingByView;
      if (void 0 === ts) return !1;
      for (const [ks, os] of ts)
        if (os.size > 0 && void 0 !== Cs.activeViews.get(ks)?.deref()) return !0;
      return !1
    }

    function cC(ss) {
      const Cs = ss._stream;
      return void 0 !== Cs && (Cs.broadcastPending.size > 0 || Cs.broadcastDeletes.size > 0)
    }

    function KC(ss, Cs, ts) {
      const ks = aC(ss);
      let os = ks.pendingByView.get(Cs);
      void 0 === os && (os = new Set, ks.pendingByView.set(Cs, os)), os.add(ts)
    }

    function RC(ss, Cs) {
      const ts = ss._stream;
      void 0 !== ts && (ts.pendingByView.delete(Cs), ts.sentByView.delete(Cs), ts.priorityByView?.delete(Cs))
    }
    const LC = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function gC(ss) {
      if (null == ss || "object" !== typeof ss) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: Cs,
        max: ts
      } = ss;
      if ("number" !== typeof Cs || "number" !== typeof ts || !(ts > Cs) || !Number.isFinite(Cs) || !Number.isFinite(ts)) throw new Error(`t.quantized(): require finite min < max (got min=${Cs}, max=${ts}).`);
      const ks = ss.bits ?? 16;
      if (8 !== ks && 16 !== ks && 32 !== ks) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${ks}).`);
      const os = ss.mode ?? "clamp";
      if ("clamp" !== os && "wrap" !== os) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(os)}).`);
      const Es = "wrap" === os,
        Ps = Math.pow(2, ks);
      return {
        min: Cs,
        max: ts,
        bits: ks,
        wrap: Es,
        wire: LC[ks],
        range: ts - Cs,
        span: Es ? Ps : Cs === -ts ? Ps - 2 : Ps - 1
      }
    }

    function UC(ss) {
      return null !== ss && "object" === typeof ss && void 0 !== ss.quantized
    }

    function yC(ss, Cs) {
      if (ss.wrap) {
        if (!Number.isFinite(Cs)) return 0;
        const ts = ss.range;
        let ks = (Cs - ss.min) % ts;
        ks < 0 && (ks += ts);
        const os = ss.span;
        return Math.floor(ks / ts * os + .5) % os
      }
      if (Cs !== Cs) return 0;
      const ts = Cs < ss.min ? ss.min : Cs > ss.max ? ss.max : Cs;
      return Math.floor((ts - ss.min) / ss.range * ss.span + .5)
    }

    function WC(ss, Cs) {
      return ss.min + Cs / ss.span * ss.range
    }

    function iC(ss) {
      const Cs = kC[ss.wire];
      return (ts, ks, os) => Cs(ts, yC(ss, ks), os)
    }
    class rC {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(ss) {
        const Cs = Object.getPrototypeOf(ss);
        if (Cs !== ck) {
          let ts = rC.inheritedTypes.get(Cs);
          ts || (ts = new Set, rC.inheritedTypes.set(Cs, ts)), ts.add(ss)
        }
      }
      static cache(ss) {
        let Cs = rC.cachedContexts.get(ss);
        return Cs || (Cs = new rC(ss), rC.cachedContexts.set(ss, Cs)), Cs
      }
      constructor(ss) {
        ss && this.discoverTypes(ss)
      }
      has(ss) {
        return this.schemas.has(ss)
      }
      get(ss) {
        return this.types[ss]
      }
      add(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(ss) && (this.types[Cs] = ss, null == ss[Symbol.metadata] && eC.initialize(ss), this.schemas.set(ss, Cs), !0)
      }
      getTypeId(ss) {
        return this.schemas.get(ss)
      }
      discoverTypes(ss) {
        if (!this.add(ss)) return;
        rC.inheritedTypes.get(ss)?.forEach((ss => {
          this.discoverTypes(ss)
        }));
        let Cs = ss;
        for (;
          (Cs = Object.getPrototypeOf(Cs)) && Cs !== ck && Cs !== Function.prototype;) this.discoverTypes(Cs);
        const ts = ss[Symbol.metadata];
        (ts[as] || ts[Rs]) && (this.hasFilters = !0);
        for (const ks in ts) {
          const ss = ts[ks].type;
          if ("string" !== typeof ss && !UC(ss))
            if ("function" === typeof ss) this.discoverTypes(ss);
            else {
              const Cs = Object.values(ss)[0];
              if ("string" === typeof Cs) continue;
              this.discoverTypes(Cs)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function ZC(ss) {
      const Cs = JC(ss);
      return Cs ? {
        complexTypeKlass: uC[Cs],
        childType: ss[Cs]
      } : {
        complexTypeKlass: !1,
        childType: ss
      }
    }

    function QC(ss, Cs) {
      const ts = IC(ss),
        ks = JC(ts),
        os = ks && JC(ts[ks]);
      if (os) throw new Error(`${Cs?`${Cs}: `:""}@colyseus/schema: nested collections are not supported ("${ks}" of "${os}"). Collections can only hold primitive types or Schema classes, wrap the inner ${os} in a Schema class.`);
      return ts
    }

    function JC(ss) {
      return "object" === typeof ss && null !== ss ? Object.keys(ss).find((ss => void 0 !== uC[ss])) : void 0
    }

    function IC(ss) {
      if ("object" !== typeof ss || null === ss) return ss;
      if (Array.isArray(ss)) return {
        array: IC(ss[0])
      };
      const Cs = function(ss) {
        const Cs = Object.keys(ss),
          ts = Cs.filter((ss => /\d+/.test(ss)));
        if (ts.length > 0 && ts.length === Cs.length / 2 && ss[ss[ts[0]]] == ts[0]) return "number";
        if (Cs.length > 0 && Cs.every((Cs => ss[Cs] === Cs))) return "string"
      }(ss);
      if (Cs) return Cs;
      if (UC(ss)) return "string" === typeof ss.quantized.wire ? ss : {
        quantized: gC(ss.quantized)
      };
      if (void 0 !== ss.type) return IC(ss.type);
      const ts = JC(ss);
      return ts && (ss[ts] = IC(ss[ts])), ss
    }
    const YC = [Gs, Bs, bs, cs, Ks, Rs, ls];

    function dC(ss, Cs, ts) {
      ss[Cs] || Object.defineProperty(ss, Cs, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), ss[Cs].push(ts)
    }
    const eC = {
        addField(ss, Cs, ts, ks, os) {
          if (Cs >= 63) throw new Error(`Can't define field '${ts}'.\nSchema instances may only have up to 63 fields.`);
          ss[Cs] = Object.assign(ss[Cs] || {}, {
            type: ks,
            index: Cs,
            name: ts
          }), Object.defineProperty(ss, ns, {
            value: ss[ns] || {},
            enumerable: !1,
            configurable: !0
          }), ss[ns][ts] = os || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(ss, Vs, {
            value: Cs,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(ss, ts, {
            value: Cs,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof ss[Cs].type || UC(ss[Cs].type) || (void 0 === ss[Gs] && Object.defineProperty(ss, Gs, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), ss[Gs].push(Cs));
          const Es = ss[Cs].type;
          if (Es && "object" === typeof Es && void 0 !== Es.stream) {
            if (void 0 !== Es.array) throw new Error(VC);
            ss[Cs].stream = !0, ss[Rs] || Object.defineProperty(ss, Rs, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), ss[Rs].includes(Cs) || ss[Rs].push(Cs);
            const os = ks?.priority;
            "function" === typeof os && eC.setStreamPriority(ss, ts, os)
          }
        },
        setTag(ss, Cs, ts) {
          const ks = ss[Cs];
          if (ss[ks].tag = ts, ss[as] || (Object.defineProperty(ss, as, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(ss, Fs, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), ss[as].push(ks), ts < 0) ss[Fs][ts] || (ss[Fs][ts] = []), ss[Fs][ts].push(ks);
          else
            for (let os = ts; os > 0; os &= os - 1) {
              const Cs = os & -os;
              ss[Fs][Cs] || (ss[Fs][Cs] = []), ss[Fs][Cs].push(ks)
            }
        },
        setUnreliable(ss, Cs) {
          const ts = ss[Cs];
          if ("string" !== typeof ss[ts].type) throw new Error(`@unreliable cannot be applied to ref-type field "${Cs}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          ss[ts].unreliable = !0, ss[Bs] || Object.defineProperty(ss, Bs, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ss[Bs].push(ts)
        },
        setPatchOnly(ss, Cs) {
          const ts = ss[Cs];
          if (ss[ts].fullStateOnly) throw new Error(`field "${Cs}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          ss[ts].patchOnly = !0, dC(ss, bs, ts), dC(ss, cs, ts)
        },
        setDeprecated(ss, Cs) {
          const ts = ss[Cs];
          ss[ts].deprecated = !0, dC(ss, cs, ts), Object.defineProperty(ss, ts, {
            value: ss[ts],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(ss, Cs) {
          const ts = ss[Cs];
          if (ss[ts].patchOnly) throw new Error(`field "${Cs}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          ss[ts].fullStateOnly = !0, dC(ss, Ks, ts)
        },
        setStream(ss, Cs) {
          const ts = ss[Cs];
          ss[ts].stream = !0, ss[Rs] || Object.defineProperty(ss, Rs, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ss[Rs].push(ts)
        },
        setStreamPriority(ss, Cs, ts) {
          const ks = ss[Cs];
          ss[Ls] || Object.defineProperty(ss, Ls, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ss[Ls][ks] = ts
        },
        getStreamPriority: (ss, Cs) => ss?.[Ls]?.[Cs],
        defineField(ss, Cs, ts, ks, os) {
          const Es = QC(os, `${ss.name}.${ks}`),
            {
              complexTypeKlass: Ps,
              childType: Os
            } = ZC(Es);
          eC.addField(Cs, ts, ks, Es, Vk(ks, ts, Os, Ps)), Cs[ns][ks] && Object.defineProperty(ss.prototype, ks, Cs[ns][ks]), ("string" === typeof Es || UC(Es)) && (Cs[ls] || Object.defineProperty(Cs, ls, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), Cs[ls][ts] = "string" === typeof Es ? kC[Es] : iC(Es.quantized))
        },
        setFields(ss, Cs) {
          const ts = ss.prototype.constructor;
          rC.register(ts);
          const ks = Object.getPrototypeOf(ts),
            os = ks && ks[Symbol.metadata],
            Es = eC.initialize(ts);
          ts[zs] || (ts[zs] = ck[zs]), ts[hs] || (ts[hs] = ck[hs]), ts[ps] || (ts[ps] = ck[ps]), ts.prototype.toJSON || (ts.prototype.toJSON = ck.prototype.toJSON);
          let Ps = Es[Vs] ?? (os && os[Vs]) ?? -1;
          Ps++, Es[ls] || Object.defineProperty(Es, ls, {
            value: os?.[ls] ? [...os[ls]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const Os in Cs) {
            if (void 0 !== Es[Os]) throw new Error(`@colyseus/schema: Duplicate '${Os}' definition on '${ts.name||"(anonymous)"}'.`);
            eC.defineField(ts, Es, Ps, Os, Cs[Os]), Ps++
          }
          return ss
        },
        isDeprecated: (ss, Cs) => !0 === ss[Cs].deprecated,
        initialize(ss) {
          const Cs = Object.getPrototypeOf(ss),
            ts = Cs[Symbol.metadata];
          let ks = ss[Symbol.metadata] ?? Object.create(null);
          if (Cs !== ck && ks === ts && (ks = Object.create(null), ts)) {
            Object.setPrototypeOf(ks, ts), Object.defineProperty(ks, Vs, {
              value: ts[Vs],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== ts[as] && (Object.defineProperty(ks, as, {
              value: [...ts[as]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(ks, Fs, {
              value: {
                ...ts[Fs]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const ss of YC) {
              const Cs = ts[ss];
              void 0 !== Cs && Object.defineProperty(ks, ss, {
                value: [...Cs],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(ks, ns, {
              value: {
                ...ts[ns]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(ss, Symbol.metadata, {
            value: ks,
            writable: !1,
            configurable: !0
          }), ks
        },
        isValidInstance: ss => ss.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(ss.constructor[Symbol.metadata], Vs),
        getFields(ss) {
          const Cs = ss[Symbol.metadata],
            ts = {};
          for (let ks = 0; ks <= Cs[Vs]; ks++) ts[Cs[ks].name] = Cs[ks].type;
          return ts
        },
        hasViewTagAtIndex: (ss, Cs) => ss?.[as]?.includes(Cs),
        hasUnreliableAtIndex: (ss, Cs) => ss?.[Bs]?.includes(Cs),
        hasPatchOnlyAtIndex: (ss, Cs) => ss?.[bs]?.includes(Cs),
        hasFullStateOnlyAtIndex: (ss, Cs) => ss?.[Ks]?.includes(Cs),
        hasStreamAtIndex: (ss, Cs) => ss?.[Rs]?.includes(Cs)
      },
      NC = (ss, Cs, ts) => ss(Cs, ts);
    class mC {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(ss) {
        this.ops = new Uint8Array(Math.max(ss + 1, 1))
      }
      record(ss, Cs) {
        const ts = this.ops[ss];
        0 === ts ? this.ops[ss] = Cs : (ts === os.DELETE || ts === os.ADD && Cs === os.DELETE_AND_ADD) && (this.ops[ss] = os.DELETE_AND_ADD), ss < 32 ? this.dirtyLow |= 1 << ss : this.dirtyHigh |= 1 << ss - 32
      }
      recordDelete(ss, Cs) {
        this.ops[ss] = Cs, ss < 32 ? this.dirtyLow |= 1 << ss : this.dirtyHigh |= 1 << ss - 32
      }
      recordRaw(ss, Cs) {
        this.record(ss, Cs)
      }
      operationAt(ss) {
        const Cs = this.ops[ss];
        return 0 === Cs ? void 0 : Cs
      }
      setOperationAt(ss, Cs) {
        this.ops[ss] = Cs
      }
      forEach(ss) {
        this.forEachWithCtx(ss, NC)
      }
      forEachWithCtx(ss, Cs) {
        let ts = this.dirtyLow,
          ks = this.dirtyHigh;
        const os = this.ops;
        for (; 0 !== ts;) {
          const ks = ts & -ts,
            Es = 31 - Math.clz32(ks);
          ts ^= ks, Cs(ss, Es, os[Es])
        }
        for (; 0 !== ks;) {
          const ts = ks & -ks,
            Es = 31 - Math.clz32(ts) + 32;
          ks ^= ts, Cs(ss, Es, os[Es])
        }
      }
      size() {
        return st(this.dirtyLow) + st(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class jC {
      HH = new Map;
      pureOps = [];
      record(ss, Cs) {
        const ts = this.HH.get(ss);
        void 0 === ts ? this.HH.set(ss, Cs) : (ts === os.DELETE || ts === os.ADD && Cs === os.DELETE_AND_ADD) && this.HH.set(ss, os.DELETE_AND_ADD)
      }
      recordDelete(ss, Cs) {
        this.HH.set(ss, Cs)
      }
      recordRaw(ss, Cs) {
        this.HH.set(ss, Cs)
      }
      recordPure(ss) {
        this.pureOps.push([this.HH.size, ss])
      }
      operationAt(ss) {
        return this.HH.get(ss)
      }
      setOperationAt(ss, Cs) {
        this.HH.has(ss) && this.HH.set(ss, Cs)
      }
      forEach(ss) {
        this.forEachWithCtx(ss, NC)
      }
      forEachWithCtx(ss, Cs) {
        const ts = this.pureOps;
        if (ts.length > 0) {
          let ks = 0,
            os = 0;
          for (const [Es, Ps] of this.HH) {
            for (; ks < ts.length && ts[ks][0] <= os;) {
              const os = ts[ks++][1];
              Cs(ss, -os, os)
            }
            Cs(ss, Es, Ps), os++
          }
          for (; ks < ts.length;) {
            const os = ts[ks++][1];
            Cs(ss, -os, os)
          }
        } else
          for (const [ks, os] of this.HH) Cs(ss, ks, os)
      }
      size() {
        return this.HH.size + this.pureOps.length
      }
      has() {
        return this.HH.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.HH.clear(), this.pureOps.length = 0
      }
      shift(ss) {
        const Cs = new Map;
        for (const [ts, ks] of this.HH) Cs.set(ts + ss, ks);
        this.HH = Cs
      }
    }

    function st(ss) {
      return 16843009 * ((ss = (858993459 & (ss -= ss >>> 1 & 1431655765)) + (ss >>> 2 & 858993459)) + (ss >>> 4) & 252645135) >>> 24
    }

    function Ct(ss) {
      if (void 0 === ss) return 0;
      let Cs = 0;
      for (let ts = 0, ks = ss.length; ts < ks; ts++) {
        const ks = ss[ts];
        ks < 32 && (Cs |= 1 << ks)
      }
      return Cs
    }

    function tt(ss) {
      const Cs = ss.constructor;
      if (Object.prototype.hasOwnProperty.call(Cs, vs)) return Cs[vs];
      const ts = Cs[Symbol.metadata],
        ks = eC.isValidInstance(ss),
        os = (ts?.[as]?.length ?? 0) > 0,
        Es = function(ss) {
          const Cs = [],
            ts = [],
            ks = [],
            os = [],
            Es = ss?.[Vs];
          if (void 0 === Es) return {
            names: Cs,
            types: ts,
            tags: ks,
            encoders: os
          };
          const Ps = ss[ls];
          for (let Os = 0; Os <= Es; Os++) {
            const Es = ss[Os];
            void 0 !== Es ? (Cs[Os] = Es.name, ts[Os] = Es.type, ks[Os] = Es.tag, os[Os] = Ps?.[Os]) : (Cs[Os] = void 0, ts[Os] = void 0, ks[Os] = void 0, os[Os] = void 0)
          }
          return {
            names: Cs,
            types: ts,
            tags: ks,
            encoders: os
          }
        }(ts),
        Ps = ks && !os ? void 0 : Cs[xs],
        Os = {
          encoder: Cs[hs],
          filter: Ps,
          metadata: ts,
          isSchema: ks,
          filterBitmask: ks ? Ct(ts?.[as]) : 0,
          hasAnyFullStateOnly: (ts?.[Ks]?.length ?? 0) > 0,
          hasAnyUnreliable: (ts?.[Bs]?.length ?? 0) > 0,
          hasAnyStream: (ts?.[Rs]?.length ?? 0) > 0,
          hasAnyView: os,
          fullStateOnlyBitmask: Ct(ts?.[Ks]),
          unreliableBitmask: Ct(ts?.[Bs]),
          streamBitmask: Ct(ts?.[Rs]),
          names: Es.names,
          types: Es.types,
          tags: Es.tags,
          encoders: Es.encoders
        };
      return Object.defineProperty(Cs, vs, {
        value: Os,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), Os
    }

    function kt(ss, Cs) {
      if (void 0 !== ss.parentRef && Cs(ss.parentRef, ss._parentIndex)) return !0;
      for (let ts = ss.extraParents; void 0 !== ts; ts = ts.next)
        if (Cs(ts.ref, ts.index)) return !0;
      return !1
    }
    const ot = (ss, Cs) => {
        ss.isFieldUnreliable(Cs) ? ss.ensureUnreliableRecorder().record(Cs, os.ADD) : ss.record(Cs, os.ADD)
      },
      Et = (ss, Cs) => ss(Cs);

    function Pt(ss, Cs, ts) {
      const ks = ss.refTarget;
      if (void 0 !== ks[Ts]) {
        if (ss.isPatchOnly) return;
        if (Array.isArray(ks.items)) {
          const ss = ks.items;
          for (let ks = 0, os = ss.length; ks < os; ks++) void 0 !== ss[ks] && ts(Cs, ks)
        } else if (void 0 !== ks.journal)
          for (const [ss, os] of ks.journal.keyByIndex) ks.$items.has(os) && ts(Cs, ss);
        else if (void 0 !== ks.$items)
          for (const ss of ks.$items.keys()) ts(Cs, ss)
      } else {
        const os = ss.metadata;
        if (!os) return;
        const Es = os[Vs] ?? -1,
          Ps = os[cs],
          Os = ss.encDescriptor.names;
        for (let ss = 0; ss <= Es; ss++) {
          const os = Os[ss];
          if (void 0 === os) continue;
          if (Ps && Ps.includes(ss)) continue;
          const Es = ks[os];
          void 0 !== Es && null !== Es && ts(Cs, ss)
        }
      }
    }

    function Ot(ss, Cs, ts, ks) {
      ! function(ss, Cs, ts) {
        if (!Cs) return;
        const ks = Cs[Hs],
          os = !ks._isSchema;
        let Es;
        os ? (Cs = ks.parent, ts = ks.parentIndex, Es = Cs?.[Hs].metadata) : Es = ks.metadata;
        const Ps = (Es?.[bs]?.includes(ts) ? Vt : 0) | (Es?.[Ks]?.includes(ts) ? Gt : 0),
          Os = ks.flags & bt | Ps,
          zs = ss.flags;
        ss.flags = zs | Os;
        Os & ~zs & Gt && (ss.reset(), ss.unreliableRecorder?.reset());
        const hs = ss.root?.types;
        if (!hs?.hasFilters) return;
        const ps = Es?.[as]?.includes(ts) ?? !1,
          xs = Es?.[Rs]?.includes(ts) ?? !1,
          Ds = ks.isFiltered || ps || xs;
        if (ss.isFiltered = Ds, xs && !os) {
          ss.isStreamCollection = !0;
          const Cs = aC(ss.ref);
          if (void 0 === Cs.priority) {
            const ss = eC.getStreamPriority(Es, ts);
            void 0 !== ss && (Cs.priority = ss)
          }
          ss.root?.registerStream(ss.ref)
        }
        if (Ds) {
          const Cs = ht(ss);
          ss.isVisibilitySharedWithParent = ks.isFiltered && Cs && !xs && (!ps || os && Es[ts].tag !== wk)
        }
      }(ss, Cs, ts), ss.isFullStateOnly || (ss.has() && ss.root?.enqueueChangeTree(ss), ss.unreliableRecorder?.has() && ss.root?.enqueueUnreliable(ss), ss.has() || ss.unreliableRecorder?.has() || ss.root?.enqueueChangeTree(ss))
    }

    function zt(ss) {
      const Cs = ss.pendingFilterRefresh;
      for (let ts = 0; ts < Cs.length; ts++) {
        const ss = Cs[ts];
        0 !== (ss.flags & Bt) && pt(ss)
      }
      Cs.length = 0
    }

    function ht(ss) {
      return ss._isSchema || "string" !== typeof ss.refTarget[Ts]
    }

    function pt(ss) {
      ss.flags &= ~Bt;
      const Cs = ss.root;
      if (void 0 === Cs || void 0 === ss.parentRef) return;
      const ts = ht(ss);
      let ks = Ht(ss, ss.parentRef, ss._parentIndex, ts);
      for (let Es = ss.extraParents; void 0 !== Es && ks !== ft; Es = Es.next) ks |= Ht(ss, Es.ref, Es.index, ts);
      if (0 === ks) return;
      ss.isVisibilitySharedWithParent = 0 !== (ks & qt);
      const os = 0 === (ks & Dt);
      os !== ss.isFiltered && (ss.isFiltered = os, os || ss.isFullStateOnly || (ss.forEachLiveWithCtx(ss, ot), ss.has() && Cs.enqueueChangeTree(ss), ss.unreliableRecorder?.has() && Cs.enqueueUnreliable(ss)), ss.forEachChildWithCtx(ss, Tt))
    }
    const xt = 1,
      Dt = 2,
      qt = 4,
      ft = xt | Dt | qt;

    function Ht(ss, Cs, ts, ks) {
      const os = Cs[Hs];
      if (os.root !== ss.root || ! function(ss, Cs, ts) {
          const ks = Cs.refTarget;
          if (Cs.isArray) {
            const Cs = ks.items,
              os = Cs[ts];
            if (void 0 !== os && os[Hs] === ss) return !0;
            for (let ts = 0, ks = Cs.length; ts < ks; ts++) {
              const ks = Cs[ts];
              if (void 0 !== ks && ks[Hs] === ss) return !0
            }
            return !1
          }
          const os = Cs.getValue(ts);
          return void 0 !== os && os[Hs] === ss
        }(ss, os, ts)) return 0;
      os.flags & Bt && pt(os);
      let Es = xt;
      if (os._isSchema) {
        void 0 !== os.encDescriptor.tags[ts] || os.isFieldStream(ts) || (os.isFiltered ? ks && (Es |= qt) : Es |= Dt)
      } else if (os.isFiltered) {
        if (ks && !os.isStreamCollection) {
          const ss = os.parent?.[Hs];
          (ss?._isSchema ? ss.encDescriptor.tags[os.parentIndex] : void 0) !== wk && (Es |= qt)
        }
      } else Es |= Dt;
      return Es
    }
    const Tt = (ss, Cs, ts) => {
      pt(Cs)
    };

    function Mt(ss, Cs, ts, ks) {
      if (ss.addParent(Cs, ks), !ts) return;
      const os = ts.add(ss);
      ts !== ss.root && (ss.root = ts, Ot(ss, Cs, ks));
      const Es = Cs?.[Hs];
      if (void 0 !== Es && void 0 !== Es.subscribedViews && void 0 !== Cs[Ts] && function(ss, Cs, ts, ks) {
          const os = ss.subscribedViews;
          if (void 0 === os) return;
          const Es = ss.isStreamCollection,
            Ps = Es ? ss.ref : void 0,
            Os = Es ? void 0 : ts[Hs];
          for (let zs = 0, hs = os.length; zs < hs; zs++) {
            let ss = os[zs];
            for (; 0 !== ss;) {
              const ts = ss & -ss;
              ss ^= ts;
              const hs = 32 * zs + (31 - Math.clz32(ts)),
                ps = ks.activeViews.get(hs),
                xs = ps?.deref();
              void 0 !== xs ? Es ? KC(Ps, hs, Cs) : void 0 !== Os && xs.markVisible(Os) : os[zs] &= ~ts
            }
          }
        }(Es, ks, ss.ref, ts), os) {
        let Cs = St[ut];
        void 0 === Cs && (Cs = {
          parentRef: void 0,
          root: void 0
        }, St[ut] = Cs), Cs.parentRef = ss.ref, Cs.root = ts, ut++, Xt(ss, Cs, nt), ut--
      }
    }

    function wt(ss, Cs, ts) {
      ss(Cs, ts)
    }

    function Xt(ss, Cs, ts) {
      const ks = ss.refTarget;
      if (ks[Ts]) {
        if ("string" !== typeof ks[Ts]) {
          const ss = ks.items;
          if (void 0 !== ss)
            for (let ks = 0, os = ss.length; ks < os; ks++) {
              const os = ss[ks];
              os && ts(Cs, os[Hs], ks)
            } else {
              const ss = ks.$items,
                os = ks._collectionIndexes;
              for (const ks of ss.keys()) {
                const Es = ss.get(ks);
                Es && ts(Cs, Es[Hs], os?.[ks] ?? ks)
              }
            }
        }
      } else {
        const os = ss.metadata,
          Es = os?.[Gs];
        if (!Es) return;
        const Ps = ss.encDescriptor.names;
        for (let ss = 0, Os = Es.length; ss < Os; ss++) {
          const os = Es[ss],
            Os = ks[Ps[os]];
          Os && ts(Cs, Os[Hs], os)
        }
      }
    }

    function At(ss, Cs, ts) {
      Cs.root !== ss ? Cs.setRoot(ss) : ss.add(Cs)
    }
    const St = [];
    let ut = 0;

    function nt(ss, Cs, ts) {
      if (Cs.root === ss.root) return ss.root.add(Cs), void ss.root.moveNextToParent(Cs);
      Cs.setParent(ss.parentRef, ss.root, ts)
    }

    function vt(ss, Cs, ts) {
      const ks = (3 & ts) << 3;
      return ts < 4 ? ss >>> ks & 255 : Cs >>> ks & 255
    }
    const lt = (ss, Cs, ts) => ss(Cs, ts);
    const Vt = 16,
      Gt = 32,
      Ft = 128,
      Bt = 256,
      bt = Vt | Gt;
    class ct {
      ref;
      refTarget;
      get isArray() {
        return this.refTarget !== this.ref
      }
      metadata;
      encDescriptor;
      root;
      parentRef;
      _parentIndex;
      extraParents;
      flags = 4;
      refCount = 0;
      _fullSyncGen = 0;
      _isSchema = !1;
      dirtyLow = 0;
      dirtyHigh = 0;
      opsLow = 0;
      opsHigh = 0;
      ops;
      collDirty;
      collPureOps;
      unreliableRecorder;
      paused = !1;
      changesNode;
      unreliableChangesNode;
      visibleViews;
      tagViews;
      subscribedViews;
      get isFiltered() {
        return 0 !== (1 & this.flags)
      }
      set isFiltered(ss) {
        this.flags = ss ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(ss) {
        this.flags = ss ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(ss) {
        this.flags = ss ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(ss) {
        this.flags = ss ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & Vt)
      }
      set isPatchOnly(ss) {
        this.flags = ss ? this.flags | Vt : this.flags & ~Vt
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & Gt)
      }
      set isFullStateOnly(ss) {
        this.flags = ss ? this.flags | Gt : this.flags & ~Gt
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(ss) {
        this.flags = ss ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & Ft)
      }
      set needsRestage(ss) {
        this.flags = ss ? this.flags | Ft : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new mC(this.metadata?.[Vs] ?? 0) : new jC), this.unreliableRecorder
      }
      isFieldUnreliable(ss) {
        const Cs = this.encDescriptor;
        return !!Cs.hasAnyUnreliable && (ss < 32 ? 0 !== (Cs.unreliableBitmask & 1 << ss) : eC.hasUnreliableAtIndex(this.metadata, ss))
      }
      isFieldFullStateOnly(ss) {
        if (this.isFullStateOnly) return !0;
        const Cs = this.encDescriptor;
        return !!Cs.hasAnyFullStateOnly && (ss < 32 ? 0 !== (Cs.fullStateOnlyBitmask & 1 << ss) : eC.hasFullStateOnlyAtIndex(this.metadata, ss))
      }
      isFieldStream(ss) {
        const Cs = this.encDescriptor;
        return !!Cs.hasAnyStream && (ss < 32 ? 0 !== (Cs.streamBitmask & 1 << ss) : eC.hasStreamAtIndex(this.metadata, ss))
      }
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
        this.ref = ss, this.refTarget = Cs;
        const ts = tt(ss);
        this.encDescriptor = ts, this.metadata = ts.metadata;
        const ks = ts.isSchema;
        if (this._isSchema = ks, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, ks) {
          const ss = this.metadata?.[Vs] ?? 0;
          ss > 7 && (this.ops = new Uint8Array(ss + 1))
        } else this.collDirty = new Map
      }
      _opAt(ss) {
        const Cs = this.ops;
        if (void 0 !== Cs) return Cs[ss];
        const ts = (3 & ss) << 3;
        return ss < 4 ? this.opsLow >>> ts & 255 : this.opsHigh >>> ts & 255
      }
      _opPut(ss, Cs) {
        const ts = this.ops;
        if (void 0 !== ts) return void(ts[ss] = Cs);
        const ks = (3 & ss) << 3,
          os = ~(255 << ks);
        ss < 4 ? this.opsLow = this.opsLow & os | Cs << ks : this.opsHigh = this.opsHigh & os | Cs << ks
      }
      _markDirty(ss) {
        ss < 32 ? this.dirtyLow |= 1 << ss : this.dirtyHigh |= 1 << ss - 32
      }
      record(ss, Cs) {
        if (this._isSchema) {
          const ts = this._opAt(ss);
          0 === ts ? this._opPut(ss, Cs) : (ts === os.DELETE || ts === os.ADD && Cs === os.DELETE_AND_ADD) && this._opPut(ss, os.DELETE_AND_ADD), this._markDirty(ss)
        } else {
          const ts = this.collDirty,
            ks = ts.get(ss);
          let Es;
          Es = void 0 === ks ? Cs : ks === os.DELETE || ks === os.ADD && Cs === os.DELETE_AND_ADD ? os.DELETE_AND_ADD : ks, ts.set(ss, Es)
        }
      }
      recordDelete(ss, Cs) {
        this._isSchema ? (this._opPut(ss, Cs), this._markDirty(ss)) : this.collDirty.set(ss, Cs)
      }
      recordRaw(ss, Cs) {
        this._isSchema ? (this._opPut(ss, Cs), this._markDirty(ss)) : this.collDirty.set(ss, Cs)
      }
      recordPure(ss) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, ss])
      }
      operationAt(ss) {
        if (this._isSchema) {
          const Cs = this._opAt(ss);
          return 0 === Cs ? void 0 : Cs
        }
        return this.collDirty.get(ss)
      }
      setOperationAt(ss, Cs) {
        if (this._isSchema) this._opPut(ss, Cs);
        else {
          const ts = this.collDirty;
          ts.has(ss) && ts.set(ss, Cs)
        }
      }
      forEach(ss) {
        this.forEachWithCtx(ss, lt)
      }
      forEachWithCtx(ss, Cs) {
        if (this._isSchema) {
          let ts = this.dirtyLow,
            ks = this.dirtyHigh;
          const os = this.ops;
          if (void 0 !== os) {
            for (; 0 !== ts;) {
              const ks = ts & -ts,
                Es = 31 - Math.clz32(ks);
              ts ^= ks, Cs(ss, Es, os[Es])
            }
            for (; 0 !== ks;) {
              const ts = ks & -ks,
                Es = 31 - Math.clz32(ts) + 32;
              ks ^= ts, Cs(ss, Es, os[Es])
            }
          } else {
            const ks = this.opsLow,
              os = this.opsHigh;
            for (; 0 !== ts;) {
              const Es = ts & -ts,
                Ps = 31 - Math.clz32(Es);
              ts ^= Es, Cs(ss, Ps, vt(ks, os, Ps))
            }
          }
          return
        }
        const ts = this.collDirty,
          ks = this.collPureOps;
        if (void 0 !== ks && ks.length > 0) {
          let os = 0,
            Es = 0;
          for (const [Ps, Os] of ts) {
            for (; os < ks.length && ks[os][0] <= Es;) {
              const ts = ks[os++][1];
              Cs(ss, -ts, ts)
            }
            Cs(ss, Ps, Os), Es++
          }
          for (; os < ks.length;) {
            const ts = ks[os++][1];
            Cs(ss, -ts, ts)
          }
        } else
          for (const [os, Es] of ts) Cs(ss, os, Es)
      }
      size() {
        return this._isSchema ? st(this.dirtyLow) + st(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
      }
      has() {
        return this._isSchema ? 0 !== (this.dirtyLow | this.dirtyHigh) : this.collDirty.size > 0 || void 0 !== this.collPureOps && this.collPureOps.length > 0
      }
      reset() {
        if (this._isSchema) return this.dirtyLow = 0, this.dirtyHigh = 0, void(void 0 !== this.ops ? this.ops.fill(0) : (this.opsLow = 0, this.opsHigh = 0));
        this.collDirty.clear(), void 0 !== this.collPureOps && (this.collPureOps.length = 0), this.flags &= -513
      }
      recycle() {
        if (void 0 !== this.root) throw new Error(`@colyseus/schema: cannot recycle an attached ChangeTree (${this.ref?.constructor?.name}). Remove the instance from its parent collection before releasing it to a pool.`);
        this.reset(), this.unreliableRecorder?.reset(), this.flags = 132, this._fullSyncGen = 0, this.parentRef = void 0, this._parentIndex = void 0, this.extraParents = void 0, this.changesNode = void 0, this.unreliableChangesNode = void 0, this.paused = !1, this.visibleViews = void 0, this.tagViews = void 0, this.subscribedViews = void 0
      }
      insertAt(ss, Cs) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const ts = this.collDirty,
          ks = new Map,
          Es = !this.paused && !this.isFullStateOnly;
        if (ss > 0)
          for (const [os, Ps] of ts) os < ss && ks.set(os, Ps);
        if (Es)
          for (let Ps = 0; Ps < Cs; Ps++) ks.set(ss + Ps, os.ADD);
        for (const [os, Ps] of ts) os >= ss && ks.set(os + Cs, Ps);
        this.collDirty = ks, Es && this.root?.enqueueChangeTree(this)
      }
      removeAt(ss, Cs) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const ts = this.collDirty,
          ks = ss + Cs;
        let os = !1;
        for (const Ps of ts.keys())
          if (Ps >= ks) {
            os = !0;
            break
          } if (!os) {
          for (let Cs = ss; Cs < ks; Cs++) ts.delete(Cs);
          return
        }
        const Es = new Map;
        for (const [Ps, Os] of ts) Ps < ss ? Es.set(Ps, Os) : Ps >= ks && Es.set(Ps - Cs, Os);
        this.collDirty = Es
      }
      unshift(ss) {
        this.insertAt(0, ss)
      }
      setRoot(ss) {
        ! function(ss, Cs) {
          ss.root = Cs;
          const ts = Cs.add(ss);
          Ot(ss, ss.parent, ss.parentIndex), ts && Xt(ss, Cs, At)
        }(this, ss)
      }
      setParent(ss, Cs, ts) {
        Mt(this, ss, Cs, ts)
      }
      forEachChild(ss) {
        Xt(this, ss, wt)
      }
      forEachChildWithCtx(ss, Cs) {
        Xt(this, ss, Cs)
      }
      forEachLive(ss) {
        Pt(this, ss, Et)
      }
      forEachLiveWithCtx(ss, Cs) {
        Pt(this, ss, Cs)
      }
      operation(ss) {
        this.paused || this.isFullStateOnly || (this.recordPure(ss), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(ss, Cs, ts) {
        if (!this.paused && !this.isFieldFullStateOnly(ss)) {
          if (this.isFieldUnreliable(ss) && !this.isNew) {
            const ks = this.ensureUnreliableRecorder();
            return ts ? ks.recordRaw(ss, Cs) : ks.record(ss, Cs), void this.root?.enqueueUnreliable(this)
          }
          ts ? this.recordRaw(ss, Cs) : this.record(ss, Cs), this.root?.enqueueChangeTree(this)
        }
      }
      change(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : os.ADD;
        this._routeAndRecord(ss, Cs, !1)
      }
      indexedOperation(ss, Cs) {
        this._routeAndRecord(ss, Cs, !0)
      }
      getChange(ss) {
        return this.operationAt(ss)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(ss) {
        const Cs = this.paused;
        this.paused = !0;
        try {
          return ss()
        } finally {
          this.paused = Cs
        }
      }
      markDirty(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : os.ADD;
        const ts = this.paused;
        this.paused = !1;
        try {
          this.change(ss, Cs)
        } finally {
          this.paused = ts
        }
      }
      getValue(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[Ds](ss, Cs)
      }
      delete(ss, Cs) {
        if (void 0 === ss) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${ss}'`)
          } catch (ho) {
            console.warn(ho)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(ss)) return this.getValue(ss);
        const ts = this.isFieldUnreliable(ss) && !this.isNew;
        ts ? this.ensureUnreliableRecorder().recordDelete(ss, Cs ?? os.DELETE) : this.recordDelete(ss, Cs ?? os.DELETE);
        const ks = this.getValue(ss);
        return ks && ks[Hs] && this.root?.remove(ks[Hs]), ts ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), ks
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[ws]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[ws]?.()
      }
      discard() {
        this._isSchema || this.refTarget[ws]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const ss = ss => {
          if (ss < 0) return;
          const Cs = this.getValue(ss);
          Cs && Cs[Hs] && Cs[Hs].discardAll()
        };
        this.forEach(ss), this.unreliableRecorder?.forEach(ss), this.discard()
      }
      get changed() {
        return this.has() || (this.unreliableRecorder?.has() ?? !1)
      }
      get parent() {
        return this.parentRef
      }
      get parentIndex() {
        return this._parentIndex
      }
      addParent(ss, Cs) {
        ! function(ss, Cs, ts) {
          if (ss.parentRef) {
            if (ss.parentRef[Hs] === Cs[Hs]) return void(ss._parentIndex = ts);
            if (kt(ss, ((ss, ts) => ss[Hs] === Cs[Hs]))) return void(ss._parentIndex = ts)
          }
          void 0 === ss.parentRef ? (ss.parentRef = Cs, ss._parentIndex = ts) : (ss.extraParents = {
            ref: ss.parentRef,
            index: ss._parentIndex,
            next: ss.extraParents
          }, ss.parentRef = Cs, ss._parentIndex = ts)
        }(this, ss, Cs)
      }
      setParentIndex(ss, Cs) {
        ! function(ss, Cs, ts) {
          if (void 0 !== ss.extraParents)
            if (ss.parentRef[Hs] !== Cs[Hs]) {
              for (let ks = ss.extraParents; void 0 !== ks; ks = ks.next)
                if (ks.ref[Hs] === Cs[Hs]) return void(ks.index = ts)
            } else ss._parentIndex = ts;
          else ss._parentIndex = ts
        }(this, ss, Cs)
      }
      removeParent() {
        return function(ss, Cs) {
          if (ss.parentRef && ss.parentRef[Hs] === Cs[Hs]) return ss.extraParents ? (ss.parentRef = ss.extraParents.ref, ss._parentIndex = ss.extraParents.index, ss.extraParents = ss.extraParents.next) : (ss.parentRef = void 0, ss._parentIndex = void 0), !0;
          let ts = ss.extraParents,
            ks = null;
          for (; ts;) {
            if (ts.ref[Hs] === Cs[Hs]) return ks ? ks.next = ts.next : ss.extraParents = ts.next, !0;
            ks = ts, ts = ts.next
          }
          return void 0 === ss.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(ss) {
        return function(ss, Cs) {
          if (void 0 !== ss.parentRef && Cs(ss.parentRef, ss._parentIndex)) return {
            ref: ss.parentRef,
            index: ss._parentIndex
          };
          for (let ts = ss.extraParents; void 0 !== ts; ts = ts.next)
            if (Cs(ts.ref, ts.index)) return {
              ref: ts.ref,
              index: ts.index
            }
        }(this, ss)
      }
      hasParent(ss) {
        return kt(this, ss)
      }
      indexInParent(ss) {
        return function(ss, Cs) {
          if (ss.parentRef && ss.parentRef[Hs] === Cs[Hs]) return ss._parentIndex;
          for (let ts = ss.extraParents; void 0 !== ts; ts = ts.next)
            if (ts.ref[Hs] === Cs[Hs]) return ts.index
        }(this, ss)
      }
      getAllParents() {
        return function(ss) {
          const Cs = [];
          ss.parentRef && Cs.push({
            ref: ss.parentRef,
            index: ss._parentIndex
          });
          let ts = ss.extraParents;
          for (; ts;) Cs.push({
            ref: ts.ref,
            index: ts.index
          }), ts = ts.next;
          return Cs
        }(this)
      }
    }
    class Kt {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(ss) {
        this.ref = ss
      }
      change() {}
      delete() {}
      indexedOperation() {}
      operation() {}
      setParent() {}
      addParent() {}
      setParentIndex() {}
      removeParent() {
        return !1
      }
      getChange() {
        return 0
      }
      discard() {}
      discardAll() {}
      pause() {}
      resume() {}
      untracked(ss) {
        return ss()
      }
      markDirty() {}
      forEachChild(ss) {
        const Cs = this.ref;
        if (Cs[Ts]) {
          if ("string" !== typeof Cs[Ts])
            for (const [ts, ks] of Cs.entries()) ks && ss(ks[Hs], Cs._collectionIndexes?.[ts] ?? ts);
          return
        }
        const ts = Cs.constructor,
          ks = ts?.[Symbol.metadata];
        if (!ks) return;
        const os = ks[Gs] ?? [];
        for (let Es = 0; Es < os.length; Es++) {
          const ts = os[Es],
            Ps = Cs[ks[ts].name];
          Ps && ss(Ps[Hs], ts)
        }
      }
      forEachChildWithCtx(ss, Cs) {
        this.forEachChild(((ts, ks) => Cs(ss, ts, ks)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function Rt(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
      var ts;
      Object.defineProperty(ss, Hs, {
        value: (ts = Cs, new Kt(ts)),
        enumerable: !1,
        writable: !0
      })
    }

    function Lt(ss, Cs, ts, ks, Es, Ps, zs) {
      void 0 !== zs ? zs(Cs, ks, Ps) : "string" === typeof ts ? kC[ts]?.(Cs, ks, Ps) : null != ts[Symbol.metadata] ? (kC.number(Cs, ks[Os], Ps), (Es & os.ADD) === os.ADD && ss.tryEncodeTypeId(Cs, ts, ks.constructor, Ps)) : kC.number(Cs, ks[Os], Ps)
    }
    const gt = function(ss, Cs, ts, ks, Es, Ps, Os, zs) {
        if (Cs[Ps.offset++] = 255 & (ks | Es), Es === os.DELETE) return;
        const hs = ts.encDescriptor,
          ps = ts.ref,
          xs = ps[Ss][ks] ?? ps[hs.names[ks]];
        Lt(ss, Cs, hs.types[ks], xs, Es, Ps, hs.encoders[ks])
      },
      Ut = function(ss, Cs, ts, ks, Es, Ps) {
        if (Cs[Ps.offset++] = 255 & Es, kC.number(Cs, ks, Ps), Es === os.DELETE) return;
        const Os = ts.ref;
        if ((Es & os.ADD) === os.ADD) {
          const ss = Os.$indexes.get(ks);
          kC.string(Cs, ss, Ps)
        }
        Lt(ss, Cs, Os[Ts], Os[Ds](ks), Es, Ps)
      },
      yt = function(ss, Cs, ts, ks, Es, Ps) {
        if (Cs[Ps.offset++] = 255 & Es, kC.number(Cs, ks, Ps), Es === os.DELETE) return;
        const Os = ts.ref;
        Lt(ss, Cs, Os[Ts], Os[Ds](ks), Es, Ps)
      },
      Wt = function(ss, Cs, ts, ks, Es, Ps) {
        const Os = ts.ref;
        (Es & os.ADD) === os.ADD && "function" === typeof Os.set ? Ut(ss, Cs, ts, ks, Es, Ps) : yt(ss, Cs, ts, ks, Es, Ps)
      },
      it = function(ss, Cs, ts, ks, Es, Ps, zs, hs) {
        const ps = ts.refTarget,
          xs = ps[Ts],
          qs = "string" !== typeof xs;
        let fs;
        if (hs && ts.isFiltered && qs) {
          const ss = ps.tmpItems[ks];
          if (!ss) return;
          if (fs = ss[Os], Es === os.DELETE) Es = os.DELETE_BY_REFID;
          else if ((Es & os.ADD) === os.ADD) Es = os.ADD_BY_REFID;
          else if ((Es & os.MOVE) === os.MOVE) return
        } else if (Es === os.DELETE && qs) {
          const ss = ps.tmpItems[ks];
          if (!ss) return;
          fs = ss[Os], Es = os.DELETE_BY_REFID
        } else fs = ks;
        if (Cs[Ps.offset++] = 255 & Es, kC.number(Cs, fs, Ps), Es === os.DELETE || Es === os.DELETE_BY_REFID) return;
        Lt(ss, Cs, xs, ps[Ds](ks, zs), Es, Ps)
      };

    function rt(ss, Cs, ts, ks, Es, Ps, zs) {
      const hs = ss.resyncVisited;
      let ps = hs.get(ss.currentRefId);
      if (void 0 === ps && hs.set(ss.currentRefId, ps = new Set), ps.add(ks), void 0 !== Es && ts === os.ADD && Es !== Ps) {
        const ts = Es[Os];
        void 0 !== ts && (ss.root.removeRef(ts), zs?.push({
          ref: Cs,
          refId: ss.currentRefId,
          op: os.DELETE,
          dynamicIndex: ks,
          value: void 0,
          previousValue: Es
        }))
      }
    }

    function Zt(ss, Cs, ts, ks) {
      const os = Cs[Os];
      if (void 0 === os || ts.has(os)) return;
      ts.add(os);
      const Es = Cs.constructor[Symbol.metadata],
        Ps = Es?.[Gs];
      if (void 0 === Ps) return;
      const zs = Es[bs];
      for (let Os = 0; Os < Ps.length; Os++) {
        const os = Ps[Os];
        if (void 0 !== zs && zs.includes(os)) continue;
        const hs = Es[os],
          ps = Cs[hs.name];
        ps && (ck.is(hs.type) ? Zt(ss, ps, ts, ks) : Qt(ss, ps, ts, ks))
      }
    }

    function Qt(ss, Cs, ts, ks) {
      const Es = Cs[Ms] ?? Cs,
        Ps = Es[Os];
      if (void 0 === Ps || ts.has(Ps)) return;
      ts.add(Ps);
      const zs = ss.resyncVisited.get(Ps);
      if (void 0 === zs) return;
      const hs = ss.root;
      Es[fs](zs, ((ss, ts) => {
        ks?.push({
          ref: Cs,
          refId: Ps,
          op: os.DELETE,
          dynamicIndex: ts,
          value: void 0,
          previousValue: ss
        });
        const Es = ss?.[Os];
        void 0 !== Es && hs.removeRef(Es)
      }), (Cs => {
        ck.isSchema(Cs) && Zt(ss, Cs, ts, ks)
      }))
    }
    const Jt = 1,
      It = 2,
      Yt = 3,
      dt = 4,
      et = 5;

    function Nt(ss, Cs, ts, ks, Es, Ps, zs, hs, ps) {
      const xs = ss.root;
      let Ds;
      if ((Cs & os.DELETE) === os.DELETE) {
        const ss = Es?.[Os];
        void 0 !== ss && xs.removeRef(ss), Cs !== os.DELETE_AND_ADD && ts[qs](ks), Ds = void 0
      }
      if (Cs === os.DELETE);
      else if ("string" === typeof Ps) Ds = SC[Ps](zs, hs);
      else if (UC(Ps)) Ds = function(ss, Cs, ts) {
        return WC(ss, (0, SC[ss.wire])(Cs, ts))
      }(Ps.quantized, zs, hs);
      else if (ck.is(Ps)) {
        const ts = SC.number(zs, hs);
        if (Ds = xs.refs.get(ts), (Cs & os.ADD) === os.ADD) {
          const ks = ss.getInstanceType(zs, hs, Ps);
          Ds || (Ds = ss.createInstanceOfType(ks)), xs.addRef(ts, Ds, Ds !== Es || Cs === os.DELETE_AND_ADD && Ds === Es)
        }
      } else {
        const ts = (fs = Object.keys(Ps)[0], uC[fs]),
          ks = SC.number(zs, hs);
        null !== ss.resyncVisited && function(ss, Cs) {
          const ts = ss.resyncVisited;
          ts.has(Cs) || ts.set(Cs, new Set)
        }(ss, ks);
        const qs = xs.refs.has(ks) ? Es || xs.refs.get(ks) : ts.constructor.initializeForDecoder();
        if (Ds = qs.clone(!0), Ds[Ts] = Object.values(Ps)[0], Es) {
          let ss = Es[Os];
          if (void 0 !== ss && ks !== ss) {
            (Cs & os.DELETE) !== os.DELETE && xs.removeRef(ss);
            const ts = Es.entries();
            let ks;
            for (;
              (ks = ts.next()) && !ks.done;) {
              const [Cs, ts] = ks.value;
              "object" === typeof ts && (ss = ts[Os]), ps?.push({
                ref: Es,
                refId: ss,
                op: os.DELETE,
                field: Cs,
                value: void 0,
                previousValue: ts
              })
            }
          }
        }
        xs.addRef(ks, Ds, qs !== Es || Cs === os.DELETE_AND_ADD && qs === Es)
      }
      var fs;
      return Ds
    }
    const mt = function(ss, Cs, ts, ks, os) {
        const Es = Cs[ts.offset++],
          Ps = ks.constructor[Symbol.metadata],
          Os = Es >> 6 << 6,
          zs = Es % (Os || 255),
          hs = Ps[zs];
        if (void 0 === hs) return console.warn("@colyseus/schema: field not defined at", {
          index: zs,
          ref: ks.constructor.name,
          metadata: Ps
        }), -1;
        const ps = !0 === hs.deprecated,
          xs = ps ? void 0 : ks[Ds](zs),
          qs = Nt(ss, Os, ks, zs, xs, hs.type, Cs, ts, os);
        ps || (null !== qs && void 0 !== qs && (ks[hs.name] = qs), xs !== qs && os?.push({
          ref: ks,
          refId: ss.currentRefId,
          op: Os,
          field: hs.name,
          value: qs,
          previousValue: xs
        }))
      },
      jt = function(ss, Cs, ts, ks, Es) {
        const Ps = ks[Ms] ?? ks,
          Os = Cs[ts.offset++];
        if (Os === os.CLEAR) return ss.removeChildRefs(Ps, Es), void Ps.clear();
        const zs = SC.number(Cs, ts),
          hs = Ps[Ts],
          ps = Ps.constructor.COLLECTION_KIND;
        let xs;
        (Os & os.ADD) === os.ADD ? ps === Jt ? (xs = SC.string(Cs, ts), Ps.setIndex(zs, xs)) : xs = zs : xs = Ps.getIndex(zs);
        const qs = Ps[Ds](zs),
          fs = Nt(ss, Os, ks, zs, qs, hs, Cs, ts, Es);
        if (null !== ss.resyncVisited && rt(ss, ks, Os, xs, qs, fs, Es), null !== fs && void 0 !== fs) switch (ps) {
          case Jt:
            Ps.$items.set(xs, fs);
            break;
          case It:
            Ps.$setAt(zs, fs, null !== ss.resyncVisited && Os === os.ADD ? os.REPLACE : Os);
            break;
          case Yt:
          case dt:
          case et:
            Ps.$items.has(zs) || (Ps.$items.set(zs, fs), "number" === typeof Ps.$refId && zs >= Ps.$refId && (Ps.$refId = zs + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${Ps.constructor?.name} \u2014 item at index ${zs} was not stored.`)
        }
        qs !== fs && Es?.push({
          ref: ks,
          refId: ss.currentRefId,
          op: Os,
          dynamicIndex: xs,
          value: fs,
          previousValue: qs
        })
      },
      sk = function(ss, Cs, ts, ks, Es) {
        const Ps = ks[Ms] ?? ks;
        let Os, zs = Cs[ts.offset++];
        if (zs === os.CLEAR) return ss.removeChildRefs(Ps, Es), void Ps.clear();
        if (zs === os.REVERSE) return void Ps.items.reverse();
        if (zs === os.DELETE_BY_REFID) {
          const zs = SC.number(Cs, ts),
            hs = ss.root.refs.get(zs);
          if (void 0 === hs) return;
          if (ss.root.removeRef(zs), Os = Ps.findIndex((ss => ss === hs)), -1 === Os) return;
          return Ps[qs](Os), void Es?.push({
            ref: ks,
            refId: ss.currentRefId,
            op: os.DELETE,
            dynamicIndex: Os,
            value: void 0,
            previousValue: hs
          })
        }
        if (zs === os.ADD_BY_REFID) {
          const ks = SC.number(Cs, ts),
            os = ss.root.refs.get(ks);
          os && (Os = Ps.findIndex((ss => ss === os))), -1 !== Os && void 0 !== Os || (Os = Ps.length)
        } else Os = SC.number(Cs, ts);
        const hs = Ps[Ts];
        let ps = Os;
        const xs = Ps.items[Os],
          Ds = Nt(ss, zs, ks, Os, xs, hs, Cs, ts, Es);
        null !== ss.resyncVisited && rt(ss, ks, zs, Os, xs, Ds, Es), null !== Ds && void 0 !== Ds && Ds !== xs && Ps.$setAt(Os, Ds, null !== ss.resyncVisited && zs === os.ADD ? os.REPLACE : zs), xs !== Ds && Es?.push({
          ref: ks,
          refId: ss.currentRefId,
          op: zs,
          dynamicIndex: ps,
          value: Ds,
          previousValue: xs
        })
      };
    class Ck extends Error {}

    function tk(ss, Cs, ts, ks) {
      if (!(ss instanceof Cs)) throw new Ck(`a '${Cs.name}' was expected, but '${ss&&ss.constructor.name}' was provided in ${ts.constructor.name}#${ks}`)
    }
    const kk = (ss, Cs) => {
        const ts = ss.toString(),
          ks = Cs.toString();
        return ts < ks ? -1 : ts > ks ? 1 : 0
      },
      Ek = {
        get: (ss, Cs) => "symbol" === typeof Cs || isNaN(Cs) ? Reflect.get(ss, Cs) : ss.items[Cs],
        set: (ss, Cs, ts) => {
          if ("symbol" !== typeof Cs && !isNaN(Cs)) {
            if (void 0 === ts || null === ts) ss.$deleteAt(Cs);
            else {
              let ks;
              if (ts[Hs]) {
                tk(ts, ss[Ts], ss, Cs);
                const Es = ss.items[Cs];
                ss.isMovingItems ? (ks = ss.$wireIndex(Number(Cs)), void 0 !== Es ? ts[Hs].isNew ? ss[Hs].indexedOperation(ks, os.MOVE_AND_ADD) : (ss[Hs].getChange(ks) & os.DELETE) === os.DELETE ? ss[Hs].indexedOperation(ks, os.DELETE_AND_MOVE) : ss[Hs].indexedOperation(ks, os.MOVE) : ts[Hs].isNew && ss[Hs].indexedOperation(ks, os.ADD), ts[Hs].setParent(ss, ss[Hs].root, ks)) : ks = ss.$changeAt(Number(Cs), ts), void 0 !== Es && Es[Hs].root?.remove(Es[Hs])
              } else ks = ss.$changeAt(Number(Cs), ts);
              ss.items[Cs] = ts, void 0 !== ks && (ss.tmpItems[ks] = ts)
            }
            return !0
          }
          return Reflect.set(ss, Cs, ts)
        },
        deleteProperty: (ss, Cs) => ("number" === typeof Cs ? ss.$deleteAt(Cs) : delete ss[Cs], !0),
        has: (ss, Cs) => "symbol" === typeof Cs || isNaN(Number(Cs)) ? Reflect.has(ss, Cs) : Reflect.has(ss.items, Cs)
      };
    class Pk {
      [Hs];
      [Os];
      [Ms];
      [Ts];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[hs] = it;
      static[ps] = sk;
      static COLLECTION_KIND = It;
      static[xs](ss, Cs, ts) {
        if (!ts) return !0;
        const ks = ss[Ms] ?? ss;
        return "string" === typeof ks[Ts] || ts.isChangeTreeVisible(ks.tmpItems[Cs]?.[Hs])
      }
      static is(ss) {
        return Array.isArray(ss) || void 0 !== ss.array
      }
      static from(ss) {
        return new Pk(...Array.from(ss))
      }
      constructor() {
        this[Ts] = void 0, this[Ms] = this;
        const ss = new Proxy(this, Ek);
        return Object.defineProperty(this, Hs, {
          value: new ct(ss, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), ss
      }
      static initializeForDecoder() {
        const ss = Object.create(Pk.prototype);
        ss.items = [], ss.isMovingItems = !1, ss._needsCompaction = !1, ss[Ts] = void 0, ss[Ms] = ss;
        const Cs = new Proxy(ss, Ek);
        return Rt(ss, Cs), Cs
      }
      set length(ss) {
        0 === ss ? this.clear() : ss < this.items.length ? this.splice(ss, this.length - ss) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[Hs].pause()
      }
      resumeTracking() {
        this[Hs].resume()
      }
      untracked(ss) {
        return this[Hs].untracked(ss)
      }
      get isTrackingPaused() {
        return this[Hs].paused
      }
      push() {
        const ss = this[Ms],
          Cs = ss.items,
          ts = ss.tmpItems,
          ks = ss[Hs],
          Es = ss[Ts];
        let Ps = ts.length;
        for (let Os = 0, zs = arguments.length; Os < zs; Os++, Ps++) {
          const zs = Os < 0 || arguments.length <= Os ? void 0 : arguments[Os];
          if (void 0 === zs || null === zs) return;
          "object" === typeof zs && Es && tk(zs, Es, ss, Os), ks.indexedOperation(Ps, os.ADD), Cs.push(zs), ts.push(zs), zs[Hs]?.setParent(this, ks.root, Ps)
        }
        return Ps
      }
      pop() {
        const ss = this[Ms],
          Cs = ss.tmpItems,
          ts = ss.deletedIndexes;
        let ks = -1;
        for (let Es = Cs.length - 1; Es >= 0; Es--)
          if (!0 !== ts[Es]) {
            ks = Es;
            break
          } if (ks < 0) return;
        const os = ss.$isUnsentAdd(ks);
        return ss[Hs].delete(ks), os ? ss.$cancelAdd(ks) : ts[ks] = !0, ss.items.pop()
      }
      at(ss) {
        return ss < 0 && (ss += this.length), this.items[ss]
      }
      $wireIndex(ss) {
        const Cs = this.deletedIndexes;
        if (0 === Cs.length) return ss;
        const ts = this.tmpItems;
        let ks = 0;
        for (let os = 0; os < ts.length; os++)
          if (!0 !== Cs[os]) {
            if (ks === ss) return os;
            ks++
          } return ts.length + (ss - ks)
      }
      $isUnsentAdd(ss) {
        const Cs = this[Hs];
        return 0 === (576 & Cs.flags) && !Cs.paused && "string" !== typeof this[Ts] && Cs.operationAt(ss) === os.ADD
      }
      $cancelAdd(ss) {
        let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const ts = this[Hs],
          ks = this.tmpItems[ss];
        this.tmpItems.splice(ss, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(ss, 1), ts.removeAt(ss, 1);
        const os = ks?.[Hs];
        void 0 !== os && void 0 === os.root && os.removeParent(this), Cs && this.$reindexChildren(ss)
      }
      $reindexChildren(ss, Cs) {
        if (!this[Hs].hasFilteredFields) return;
        if ("string" === typeof this[Ts]) return;
        const ts = this.tmpItems,
          ks = ts.length;
        if (void 0 !== Cs)
          for (; ss < ks && ts[ss] === Cs[ss];) ss++;
        for (let os = ss; os < ks; os++) ts[os]?.[Hs]?.setParentIndex(this, os)
      }
      $changeAt(ss, Cs) {
        if (void 0 === Cs || null === Cs) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[ss] === Cs) return;
        const ts = void 0 !== this.items[ss] ? "object" === typeof Cs ? os.DELETE_AND_ADD : os.REPLACE : os.ADD,
          ks = this.$wireIndex(ss),
          Es = this[Hs];
        return Es.change(ks, ts), Cs[Hs]?.setParent(this, Es.root, ks), ks
      }
      $deleteAt(ss, Cs) {
        this[Hs].delete(this.$wireIndex(ss), Cs)
      }
      $setAt(ss, Cs, ts) {
        ts === os.ADD && void 0 !== this.items[ss] ? this.items.splice(ss, 0, Cs) : ts === os.DELETE_AND_MOVE ? (this.items.splice(ss, 1), this.items[ss] = Cs) : (ss > this.items.length && (this._needsCompaction = !0), this.items[ss] = Cs)
      }
      clear() {
        const ss = this[Ms];
        if (0 === ss.items.length) return;
        const Cs = ss[Hs];
        Cs.forEachChild(((ss, ts) => {
          Cs.root?.remove(ss)
        })), Cs.discard(), Cs.operation(os.CLEAR), ss.items.length = 0, ss.tmpItems.length = 0
      } [Xs]() {
        const ss = this[Ms] ?? this,
          Cs = ss[Hs];
        if (Cs.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const ts = ss.items;
        for (let ks = 0; ks < ts.length; ks++) ts[ks]?.[Xs]?.();
        ss.items.length = 0, ss.tmpItems.length = 0, ss.deletedIndexes.length = 0, Cs.recycle(), ss[Os] = void 0
      }
      concat() {
        return new Pk(...this.items.concat(...arguments))
      }
      join(ss) {
        return this.items.join(ss)
      }
      reverse() {
        const ss = this[Ms],
          Cs = ss[Hs];
        if (Cs.has() || ss.deletedIndexes.length > 0) {
          const Cs = ss.items.slice().reverse();
          return this.clear(), this.push(...Cs), this
        }
        return Cs.operation(os.REVERSE), ss.items.reverse(), ss.tmpItems.reverse(), ss.$reindexChildren(0), this
      }
      shift() {
        const ss = this[Ms],
          Cs = ss.items;
        if (0 === Cs.length) return;
        const ts = ss[Hs],
          ks = ss.deletedIndexes;
        let Es = 0;
        for (; !0 === ks[Es];) Es++;
        const Ps = ss.$isUnsentAdd(Es);
        return ts.delete(Es, os.DELETE), Ps ? ss.$cancelAdd(Es) : ks[Es] = !0, Cs.shift()
      }
      slice(ss, Cs) {
        const ts = new Pk;
        return ts.push(...this.items.slice(ss, Cs)), ts
      }
      sort() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kk;
        const Cs = this[Ms];
        Cs.isMovingItems = !0;
        const ts = Cs[Hs];
        return Cs.items.sort(ss).forEach(((ss, Cs) => ts.change(Cs, os.REPLACE))), Cs.tmpItems.sort(ss), Cs.$reindexChildren(0), Cs.isMovingItems = !1, this
      }
      splice(ss, Cs) {
        const ts = this[Ms],
          ks = ts[Hs],
          Es = ts.items,
          Ps = ts.tmpItems,
          Os = ts.deletedIndexes,
          zs = Es.length,
          hs = Ps.length;
        for (var ps = arguments.length, xs = new Array(ps > 2 ? ps - 2 : 0), Ds = 2; Ds < ps; Ds++) xs[Ds - 2] = arguments[Ds];
        const qs = xs.length,
          fs = [];
        for (let os = 0; os < hs; os++) !0 !== Os[os] && fs.push(os);
        let Ts;
        if (zs > ss) {
          void 0 === Cs && (Cs = zs - ss);
          for (let Es = ss; Es < ss + Cs; Es++) {
            const ss = fs[Es],
              Cs = ts.$isUnsentAdd(ss);
            ks.delete(ss, os.DELETE), Cs ? (Ts ??= []).push(ss) : Os[ss] = !0
          }
        } else Cs = 0;
        if (qs > 0) {
          const Es = fs[ss] ?? zs,
            hs = Math.min(qs, Cs);
          for (let ss = 0; ss < hs; ss++) {
            const Cs = Es + ss;
            let ts;
            const zs = void 0 !== Ts ? Ts.indexOf(Cs) : -1; - 1 !== zs ? (Ts.splice(zs, 1), ts = os.ADD) : ts = Os[Cs] ? os.DELETE_AND_ADD : os.ADD, ks.indexedOperation(Cs, ts), Ps[Cs] = xs[ss], Os[Cs] = !1, xs[ss][Hs]?.setParent(this, ks.root, Cs)
          }
          const ps = qs - hs;
          if (ps > 0) {
            const ss = Es + hs;
            ks.insertAt(ss, ps);
            for (let Cs = 0; Cs < ps; Cs++) xs[hs + Cs][Hs]?.setParent(this, ks.root, ss + Cs);
            Os.length > 0 && Os.splice(ss, 0, ...new Array(ps).fill(!1)), Ps.splice(ss, 0, ...xs.slice(hs)), ts.$reindexChildren(ss + ps)
          }
        }
        if (void 0 !== Ts && Ts.length > 0) {
          for (let ss = Ts.length - 1; ss >= 0; ss--) ts.$cancelAdd(Ts[ss], !1);
          ts.$reindexChildren(Ts[0])
        }
        return ks.root?.enqueueChangeTree(ks), Es.splice(ss, Cs, ...xs)
      }
      unshift() {
        const ss = this[Ms],
          Cs = ss[Hs];
        Cs.unshift(arguments.length);
        for (let ks = 0; ks < arguments.length; ks++)(ks < 0 || arguments.length <= ks ? void 0 : arguments[ks])?.[Hs]?.setParent(this, Cs.root, ks);
        const ts = ss.deletedIndexes;
        return ts.length > 0 && ts.unshift(...new Array(arguments.length).fill(!1)), ss.tmpItems.unshift(...arguments), ss.$reindexChildren(arguments.length), ss.items.unshift(...arguments)
      }
      indexOf(ss, Cs) {
        return this.items.indexOf(ss, Cs)
      }
      lastIndexOf(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(ss, Cs)
      }
      every(ss, Cs) {
        return this.items.every(ss, Cs)
      }
      some(ss, Cs) {
        return this.items.some(ss, Cs)
      }
      forEach(ss, Cs) {
        return this.items.forEach(ss, Cs)
      }
      map(ss, Cs) {
        return this.items.map(ss, Cs)
      }
      filter(ss, Cs) {
        return this.items.filter(ss, Cs)
      }
      reduce(ss, Cs) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(ss, Cs) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(ss, Cs) {
        return this.items.find(ss, Cs)
      }
      findIndex(ss, Cs) {
        return this.items.findIndex(ss, Cs)
      }
      fill(ss, Cs, ts) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(ss, Cs, ts) {
        throw new Error("ArraySchema#copyWithin() not implemented")
      }
      toString() {
        return this.items.toString()
      }
      toLocaleString() {
        return this.items.toLocaleString()
      } [Symbol.iterator]() {
        return this.items[Symbol.iterator]()
      }
      static get[Symbol.species]() {
        return Pk
      } [Symbol.unscopables];
      entries() {
        return this.items.entries()
      }
      keys() {
        return this.items.keys()
      }
      values() {
        return this.items.values()
      }
      includes(ss, Cs) {
        return this.items.includes(ss, Cs)
      }
      flatMap(ss, Cs) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(ss) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(ss, Cs) {
        const ts = this.items.slice();
        return ss < 0 && (ss += this.length), ts[ss] = Cs, new Pk(...ts)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(ss) {
        return this.items.slice().sort(ss)
      }
      toSpliced(ss, Cs) {
        for (var ts = arguments.length, ks = new Array(ts > 2 ? ts - 2 : 0), os = 2; os < ts; os++) ks[os - 2] = arguments[os];
        const Es = this.items.slice();
        return Es.splice.apply(Es, arguments), Es
      }
      shuffle() {
        return this.move((ss => {
          let Cs = this.items.length;
          for (; 0 != Cs;) {
            let ss = Math.floor(Math.random() * Cs);
            Cs--, [this[Cs], this[ss]] = [this[ss], this[Cs]]
          }
        }))
      }
      move(ss) {
        return this.isMovingItems = !0, ss(this), this.isMovingItems = !1, this
      } [Ds](ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const ts = this[Ms] ?? this;
        return Cs || ts.deletedIndexes[ss] ? ts.items[ss] : ts.tmpItems[ss] || ts.items[ss]
      } [qs](ss) {
        const Cs = this[Ms] ?? this;
        Cs.items[ss] = void 0, Cs._needsCompaction = !0
      } [ws]() {
        const ss = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, ss), this.deletedIndexes.length = 0)
      } [As]() {
        const ss = this[Ms] ?? this;
        ss._needsCompaction && (ss._needsCompaction = !1, ss.items = ss.items.filter((ss => void 0 !== ss)))
      } [fs](ss, Cs, ts) {
        const ks = this[Ms] ?? this,
          os = ks.items;
        let Es = !1;
        for (let Ps = 0; Ps < os.length; Ps++) {
          const Os = os[Ps];
          ss.has(Ps) ? ts(Os) : (Es = !0, Cs(Os, Ps), ks[qs](Ps))
        }
        Es && ks[As]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((ss => "function" === typeof ss.toJSON ? ss.toJSON() : ss))
      }
      clone(ss) {
        let Cs;
        return ss ? (Cs = new Pk, Cs.push(...this.items)) : Cs = new Pk(...this.map((ss => ss[Hs] ? ss.clone() : ss))), Cs
      }
    }
    vC("array", {
      constructor: Pk
    });
    class Ok {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(ss) {
        const Cs = this.indexByKey[ss];
        return void 0 === Cs ? void 0 : Cs
      }
      assign(ss) {
        const Cs = this.nextIndex++;
        return this.indexByKey[ss] = Cs, this.keyByIndex.set(Cs, ss), Cs
      }
      snapshot(ss, Cs) {
        (this.snapshots ??= new Map).set(ss, Cs)
      }
      forgetSnapshot(ss) {
        this.snapshots?.delete(ss)
      }
      snapshotAt(ss) {
        return this.snapshots?.get(ss)
      }
      setIndex(ss, Cs) {
        this.keyByIndex.set(ss, Cs), this.indexByKey[Cs] = ss
      }
      keyOf(ss) {
        return this.keyByIndex.get(ss)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [ss] of this.snapshots) {
            const Cs = this.keyByIndex.get(ss);
            void 0 !== Cs && (delete this.indexByKey[Cs], this.keyByIndex.delete(ss))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class zk {
      [Hs];
      [Os];
      childType;
      [Ts];
      $items = new Map;
      journal = new Ok;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ss) {
        (this._stream ??= GC()).maxPerTick = ss
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ss) {
        (this._stream ??= GC()).priority = ss
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[hs] = Ut;
      static[ps] = jt;
      static COLLECTION_KIND = Jt;
      static[xs](ss, Cs, ts) {
        if (!ts || "string" === typeof ss[Ts]) return !0;
        const ks = ss[Ds](Cs) ?? ss.journal.snapshotAt(Cs);
        return ts.isChangeTreeVisible(ks[Hs])
      }
      static is(ss) {
        return void 0 !== ss.map
      }
      constructor(ss) {
        if (Object.defineProperty(this, Hs, {
            value: new ct(this),
            enumerable: !1,
            writable: !0
          }), this[Ts] = void 0, ss)
          if (ss instanceof Map || ss instanceof zk) ss.forEach(((ss, Cs) => this.set(Cs, ss)));
          else
            for (const Cs in ss) this.set(Cs, ss[Cs])
      }
      static initializeForDecoder() {
        const ss = Object.create(zk.prototype);
        return ss.$items = new Map, ss.journal = new Ok, ss[Ts] = void 0, Rt(ss), ss
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return zk
      }
      set(ss, Cs) {
        if (void 0 === Cs || null === Cs) throw new Error(`MapSchema#set('${ss}', ${Cs}): trying to set ${Cs} value on '${ss}'.`);
        "object" === typeof Cs && this[Ts] && tk(Cs, this[Ts], this, ss), ss = ss.toString();
        const ts = this[Hs],
          ks = void 0 !== Cs[Hs],
          Es = this.journal;
        let Ps, Os = Es.indexOf(ss);
        if (void 0 !== Os) {
          Ps = os.REPLACE;
          const ts = this.$items.get(ss);
          if (ts === Cs) return;
          ks && (Ps = os.DELETE_AND_ADD, void 0 !== ts && ts[Hs].root?.remove(ts[Hs])), void 0 !== Es.snapshotAt(Os) && Es.forgetSnapshot(Os)
        } else Os = Es.assign(ss), Ps = os.ADD;
        return this.$items.set(ss, Cs), Ps === os.ADD && ts.isStreamCollection ? void 0 !== ts.root && FC(this, ts.root, Os) : ts.change(Os, Ps), ks && Cs[Hs].setParent(this, ts.root, Os), this
      }
      get(ss) {
        return this.$items.get(ss)
      }
      getOrInsert(ss, Cs) {
        return this.$items.has(ss) ? this.$items.get(ss) : (this.set(ss, Cs), Cs)
      }
      getOrInsertComputed(ss, Cs) {
        if (this.$items.has(ss)) return this.$items.get(ss);
        const ts = Cs(ss);
        return this.set(ss, ts), ts
      }
      delete(ss) {
        if (!this.$items.has(ss)) return !1;
        const Cs = this.journal.indexOf(ss),
          ts = this.$items.get(ss),
          ks = this[Hs];
        if (ks.isStreamCollection) {
          const os = ks.root;
          let Es = !1;
          return void 0 !== os && (Es = BC(this, os, this[Os], Cs)), void 0 !== ts?.[Hs] && os?.remove(ts[Hs]), this.$items.delete(ss), Es || this.journal.snapshot(Cs, ts), !0
        }
        return this.journal.snapshot(Cs, ts), ks.delete(Cs), this.$items.delete(ss)
      }
      clear() {
        const ss = this[Hs];
        ss.discard(), ss.forEachChild(((Cs, ts) => {
          ss.root?.remove(Cs)
        })), this.journal.reset(), this.$items.clear(), ss.operation(os.CLEAR)
      } [Xs]() {
        const ss = this[Hs];
        if (ss.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((ss => ss?.[Xs]?.())), this.$items.clear(), this.journal.reset(), ss.recycle(), this[Os] = void 0
      }
      has(ss) {
        return this.$items.has(ss)
      }
      forEach(ss) {
        this.$items.forEach(ss)
      }
      entries() {
        return this.$items.entries()
      }
      keys() {
        return this.$items.keys()
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[Hs].pause()
      }
      resumeTracking() {
        this[Hs].resume()
      }
      untracked(ss) {
        return this[Hs].untracked(ss)
      }
      get isTrackingPaused() {
        return this[Hs].paused
      }
      setIndex(ss, Cs) {
        this.journal.setIndex(ss, Cs)
      }
      getIndex(ss) {
        return this.journal.keyOf(ss)
      } [Ds](ss) {
        const Cs = this.journal.keyOf(ss);
        return void 0 !== Cs ? this.$items.get(Cs) : void 0
      } [qs](ss) {
        const Cs = this.journal.keyOf(ss);
        void 0 !== Cs && (this.$items.delete(Cs), this.journal.keyByIndex.delete(ss))
      } [fs](ss, Cs, ts) {
        let ks = null;
        if (this.$items.forEach(((os, Es) => {
            ss.has(Es) ? ts(os) : ((ks ??= new Set).add(Es), Cs(os, Es))
          })), null !== ks) {
          ks.forEach((ss => {
            this.$items.delete(ss), delete this.journal.indexByKey[ss]
          }));
          const ss = [];
          this.journal.keyByIndex.forEach(((Cs, ts) => {
            ks.has(Cs) && ss.push(ts)
          }));
          for (let Cs = 0; Cs < ss.length; Cs++) this.journal.keyByIndex.delete(ss[Cs])
        }
      } [ws]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(ss) {
        RC(this, ss)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (ss => {
          let [Cs, ts] = ss;
          return [Cs, "function" === typeof ts.toJSON ? ts.toJSON() : ts]
        })))
      }
      clone(ss) {
        let Cs;
        return ss ? Cs = Object.assign(new zk, this) : (Cs = new zk, this.forEach(((ss, ts) => {
          ss[Hs] ? Cs.set(ts, ss.clone()) : Cs.set(ts, ss)
        }))), Cs
      }
    }
    vC("map", {
      constructor: zk
    });
    class hk {
      [Hs];
      [Os];
      [Ts];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ss) {
        (this._stream ??= GC()).maxPerTick = ss
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ss) {
        (this._stream ??= GC()).priority = ss
      }
      static[hs] = yt;
      static[ps] = jt;
      static COLLECTION_KIND = dt;
      static[xs](ss, Cs, ts) {
        return !ts || "string" === typeof ss[Ts] || ts.isChangeTreeVisible((ss[Ds](Cs) ?? ss.deletedItems[Cs])[Hs])
      }
      static is(ss) {
        return void 0 !== ss.collection
      }
      constructor(ss) {
        Object.defineProperty(this, Hs, {
          value: new ct(this),
          enumerable: !1,
          writable: !0
        }), this[Ts] = void 0, ss && ss.forEach((ss => this.add(ss)))
      }
      static initializeForDecoder() {
        const ss = Object.create(hk.prototype);
        return ss.$items = new Map, ss.deletedItems = {}, ss.$refId = 0, ss[Ts] = void 0, Rt(ss), ss
      }
      add(ss) {
        const Cs = this.$refId++,
          ts = this[Hs];
        return this.$items.set(Cs, ss), ts.isStreamCollection ? void 0 !== ts.root && FC(this, ts.root, Cs) : ts.change(Cs), void 0 !== ss[Hs] && ss[Hs].setParent(this, ts.root, Cs), Cs
      }
      at(ss) {
        const Cs = Array.from(this.$items.keys())[ss];
        return this.$items.get(Cs)
      }
      entries() {
        return this.$items.entries()
      }
      delete(ss) {
        const Cs = this.$items.entries();
        let ts, ks;
        for (;
          (ks = Cs.next()) && !ks.done;)
          if (ss === ks.value[1]) {
            ts = ks.value[0];
            break
          } if (void 0 === ts) return !1;
        const os = this[Hs];
        if (os.isStreamCollection) {
          const ss = os.root,
            Cs = this.$items.get(ts);
          return void 0 !== ss && BC(this, ss, this[Os], ts), void 0 !== Cs?.[Hs] && ss?.remove(Cs[Hs]), this.deletedItems[ts] = Cs, this.$items.delete(ts)
        }
        return this.deletedItems[ts] = os.delete(ts), this.$items.delete(ts)
      }
      clear() {
        const ss = this[Hs];
        ss.discard(), ss.forEachChild(((Cs, ts) => {
          ss.root?.remove(Cs)
        })), this.$items.clear(), ss.operation(os.CLEAR)
      } [Xs]() {
        const ss = this[Hs];
        if (ss.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((ss => ss?.[Xs]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, ss.recycle(), this[Os] = void 0
      }
      has(ss) {
        return Array.from(this.$items.values()).some((Cs => Cs === ss))
      }
      forEach(ss) {
        this.$items.forEach(((Cs, ts, ks) => ss(Cs, ts, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[Hs].pause()
      }
      resumeTracking() {
        this[Hs].resume()
      }
      untracked(ss) {
        return this[Hs].untracked(ss)
      }
      get isTrackingPaused() {
        return this[Hs].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(ss, Cs) {}
      getIndex(ss) {
        return ss
      } [Ds](ss) {
        return this.$items.get(ss)
      } [qs](ss) {
        this.$items.delete(ss)
      } [fs](ss, Cs, ts) {
        let ks = null;
        if (this.$items.forEach(((os, Es) => {
            ss.has(Es) ? ts(os) : ((ks ??= []).push(Es), Cs(os, Es))
          })), null !== ks)
          for (let os = 0; os < ks.length; os++) this[qs](ks[os])
      } [ws]() {
        for (const ss in this.deletedItems) delete this.deletedItems[ss]
      }
      _dropView(ss) {
        RC(this, ss)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const ss = [];
        return this.forEach(((Cs, ts) => {
          ss.push("function" === typeof Cs.toJSON ? Cs.toJSON() : Cs)
        })), ss
      }
      clone(ss) {
        let Cs;
        return ss ? Cs = Object.assign(new hk, this) : (Cs = new hk, this.forEach((ss => {
          ss[Hs] ? Cs.add(ss.clone()) : Cs.add(ss)
        }))), Cs
      }
    }
    vC("collection", {
      constructor: hk
    });
    class pk {
      [Hs];
      [Os];
      [Ts];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ss) {
        (this._stream ??= GC()).maxPerTick = ss
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ss) {
        (this._stream ??= GC()).priority = ss
      }
      static[hs] = yt;
      static[ps] = jt;
      static COLLECTION_KIND = Yt;
      static[xs](ss, Cs, ts) {
        return !ts || "string" === typeof ss[Ts] || ts.isVisible((ss[Ds](Cs) ?? ss.deletedItems[Cs])[Hs])
      }
      static is(ss) {
        return void 0 !== ss.set
      }
      constructor(ss) {
        Object.defineProperty(this, Hs, {
          value: new ct(this),
          enumerable: !1,
          writable: !0
        }), this[Ts] = void 0, ss && ss.forEach((ss => this.add(ss)))
      }
      static initializeForDecoder() {
        const ss = Object.create(pk.prototype);
        return ss.$items = new Map, ss.deletedItems = {}, ss.$refId = 0, ss[Ts] = void 0, Rt(ss), ss
      }
      add(ss) {
        if (this.has(ss)) return !1;
        const Cs = this.$refId++,
          ts = this[Hs];
        return this.$items.set(Cs, ss), ts.isStreamCollection ? void 0 !== ts.root && FC(this, ts.root, Cs) : ts.change(Cs, os.ADD), void 0 !== ss[Hs] && ss[Hs].setParent(this, ts.root, Cs), Cs
      }
      entries() {
        return this.$items.entries()
      }
      delete(ss) {
        const Cs = this.$items.entries();
        let ts, ks;
        for (;
          (ks = Cs.next()) && !ks.done;)
          if (ss === ks.value[1]) {
            ts = ks.value[0];
            break
          } if (void 0 === ts) return !1;
        const os = this[Hs];
        if (os.isStreamCollection) {
          const ss = os.root,
            Cs = this.$items.get(ts);
          return void 0 !== ss && BC(this, ss, this[Os], ts), void 0 !== Cs?.[Hs] && ss?.remove(Cs[Hs]), this.deletedItems[ts] = Cs, this.$items.delete(ts)
        }
        return this.deletedItems[ts] = os.delete(ts), this.$items.delete(ts)
      }
      clear() {
        const ss = this[Hs];
        ss.discard(), this.$items.clear(), ss.operation(os.CLEAR)
      } [Xs]() {
        const ss = this[Hs];
        if (ss.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((ss => ss?.[Xs]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, ss.recycle(), this[Os] = void 0
      }
      has(ss) {
        const Cs = this.$items.values();
        let ts, ks = !1;
        for (;
          (ts = Cs.next()) && !ts.done;)
          if (ss === ts.value) {
            ks = !0;
            break
          } return ks
      }
      forEach(ss) {
        this.$items.forEach(((Cs, ts, ks) => ss(Cs, ts, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[Hs].pause()
      }
      resumeTracking() {
        this[Hs].resume()
      }
      untracked(ss) {
        return this[Hs].untracked(ss)
      }
      get isTrackingPaused() {
        return this[Hs].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(ss, Cs) {}
      getIndex(ss) {
        return ss
      } [Ds](ss) {
        return this.$items.get(ss)
      } [qs](ss) {
        this.$items.delete(ss)
      } [fs](ss, Cs, ts) {
        let ks = null;
        if (this.$items.forEach(((os, Es) => {
            ss.has(Es) ? ts(os) : ((ks ??= []).push(Es), Cs(os, Es))
          })), null !== ks)
          for (let os = 0; os < ks.length; os++) this[qs](ks[os])
      } [ws]() {
        for (const ss in this.deletedItems) delete this.deletedItems[ss]
      }
      _dropView(ss) {
        RC(this, ss)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const ss = [];
        return this.forEach(((Cs, ts) => {
          ss.push("function" === typeof Cs.toJSON ? Cs.toJSON() : Cs)
        })), ss
      }
      clone(ss) {
        let Cs;
        return ss ? Cs = Object.assign(new pk, this) : (Cs = new pk, this.forEach((ss => {
          ss[Hs] ? Cs.add(ss.clone()) : Cs.add(ss)
        }))), Cs
      }
    }
    vC("set", {
      constructor: pk
    });
    class xk {
      [Hs];
      [Os];
      [Ts];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ss) {
        (this._stream ??= GC()).maxPerTick = ss
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ss) {
        (this._stream ??= GC()).priority = ss
      }
      static $isStream = !0;
      static[hs] = yt;
      static[ps] = jt;
      static COLLECTION_KIND = et;
      static[xs](ss, Cs, ts) {
        if (!ts) return !0;
        const ks = ss[Ds](Cs);
        return void 0 !== ks && ts.isVisible(ks[Hs])
      }
      static is(ss) {
        return ss && void 0 !== ss.stream
      }
      constructor() {
        Object.defineProperty(this, Hs, {
          value: new ct(this),
          enumerable: !1,
          writable: !0
        }), this[Ts] = void 0
      }
      static initializeForDecoder() {
        const ss = Object.create(xk.prototype);
        return ss.$items = new Map, ss.$nextPosition = 0, ss._itemIndex = new Map, ss[Ts] = void 0, Rt(ss), ss
      }
      add(ss) {
        if (this._itemIndex.has(ss)) return -1;
        const Cs = this.$nextPosition++;
        this.$items.set(Cs, ss), this._itemIndex.set(ss, Cs);
        const ts = this[Hs].root;
        return void 0 !== ss[Hs] && ss[Hs].setParent(this, ts, Cs), void 0 !== ts && FC(this, ts, Cs), Cs
      }
      remove(ss) {
        const Cs = this._itemIndex.get(ss);
        if (void 0 === Cs) return !1;
        this._itemIndex.delete(ss), this.$items.delete(Cs);
        const ts = this[Hs].root;
        return void 0 !== ts && (BC(this, ts, this[Os], Cs), void 0 !== ss[Hs] && ts.remove(ss[Hs])), !0
      }
      has(ss) {
        return this._itemIndex.has(ss)
      }
      clear() {
        const ss = this[Hs].root;
        if (void 0 !== ss) {
          ! function(ss, Cs, ts) {
            const ks = ss._stream;
            if (void 0 !== ks) {
              ks.broadcastPending.clear();
              for (const ss of ks.sentBroadcast) ks.broadcastDeletes.add(ss);
              ks.sentBroadcast.clear(), Cs.forEachActiveView((ss => {
                ks.pendingByView.get(ss.id)?.clear();
                const Cs = ks.sentByView.get(ss.id);
                if (void 0 !== Cs && Cs.size > 0) {
                  let ks = ss.changes.get(ts);
                  void 0 === ks && (ks = new Map, ss.changes.set(ts, ks));
                  for (const ss of Cs) ks.set(ss, os.DELETE);
                  Cs.clear()
                }
              }))
            }
          }(this, ss, this[Os]);
          for (const Cs of this.$items.values()) void 0 !== Cs[Hs] && ss.remove(Cs[Hs])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(ss) {
        for (const [Cs, ts] of this.$items) ss(ts, Cs, this)
      }
      values() {
        return this.$items.values()
      }
      entries() {
        return this.$items.entries()
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      get length() {
        return this.$items.size
      }
      setIndex(ss, Cs) {}
      getIndex(ss) {
        return ss
      } [Ds](ss) {
        return this.$items.get(ss)
      } [qs](ss) {
        const Cs = this.$items.get(ss);
        void 0 !== Cs && (this._itemIndex.delete(Cs), this.$items.delete(ss))
      } [fs]() {} [ws]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const ss = [];
        return this.forEach((Cs => {
          ss.push("function" === typeof Cs?.toJSON ? Cs.toJSON() : Cs)
        })), ss
      }
      clone(ss) {
        if (ss) {
          return Object.assign(new xk, this)
        }
        const Cs = new xk;
        return Cs.maxPerTick = this.maxPerTick, this.forEach((ss => {
          Cs.add("function" === typeof ss?.clone ? ss.clone() : ss)
        })), Cs
      }
      _dropView(ss) {
        RC(this, ss)
      }
      _unregister() {}
    }
    vC("stream", {
      constructor: xk
    });
    class Dk {
      [us] = !0;
      _type;
      _default = void 0;
      _hasDefault = !1;
      _view = void 0;
      _unreliable = !1;
      _patchOnly = !1;
      _deprecated = !1;
      _deprecatedThrows = !0;
      _fullStateOnly = !1;
      _stream = !1;
      _optional = !1;
      _noSync = !1;
      _streamPriority = void 0;
      constructor(ss) {
        this._type = ss
      }
      default (ss) {
        return this._default = ss, this._hasDefault = !0, this
      }
      view(ss) {
        return this._view = ss ?? -1, this
      }
      unreliable() {
        return this._unreliable = !0, this
      }
      patchOnly() {
        return this._patchOnly = !0, this
      }
      fullStateOnly() {
        return this._fullStateOnly = !0, this
      }
      noSync() {
        return this._noSync = !0, this
      }
      stream() {
        const ss = this._type;
        if (ss && "object" === typeof ss && void 0 !== ss.array) throw new Error(VC);
        return this._stream = !0, this
      }
      priority(ss) {
        return this._streamPriority = ss, this
      }
      deprecated() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = ss, this
      }
      optional() {
        return this._optional = !0, this
      }
      toDefinition() {
        return {
          type: this._type,
          default: this._default,
          hasDefault: this._hasDefault,
          view: this._view,
          unreliable: this._unreliable,
          patchOnly: this._patchOnly,
          deprecated: this._deprecated,
          deprecatedThrows: this._deprecatedThrows,
          fullStateOnly: this._fullStateOnly,
          stream: this._stream,
          optional: this._optional,
          noSync: this._noSync,
          streamPriority: this._streamPriority
        }
      }
    }

    function qk(ss) {
      return null != ss && !0 === ss[us]
    }

    function fk(ss) {
      return () => new Dk(ss)
    }

    function Hk(ss) {
      if (qk(ss)) {
        const Cs = ss._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof Cs?`use the type name instead: t.array("${Cs}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return ss
    }

    function Tk(ss) {
      return new Dk({
        quantized: gC(ss)
      })
    }
    const Mk = Object.freeze({
        string: fk("string"),
        number: fk("number"),
        boolean: fk("boolean"),
        int8: fk("int8"),
        uint8: fk("uint8"),
        int16: fk("int16"),
        uint16: fk("uint16"),
        int32: fk("int32"),
        uint32: fk("uint32"),
        int64: fk("int64"),
        uint64: fk("uint64"),
        float32: fk("float32"),
        float64: fk("float64"),
        bigint64: fk("bigint64"),
        biguint64: fk("biguint64"),
        ref: ss => new Dk(ss),
        array: ss => new Dk({
          array: Hk(ss)
        }),
        map: ss => new Dk({
          map: Hk(ss)
        }),
        set: ss => new Dk({
          set: Hk(ss)
        }),
        collection: ss => new Dk({
          collection: Hk(ss)
        }),
        stream: ss => {
          const Cs = new Dk({
            stream: Hk(ss)
          });
          return Cs._stream = !0, Cs
        },
        quantized: Tk,
        angle: ss => Tk({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: ss?.bits ?? 16
        })
      }),
      wk = -1;

    function Xk(ss) {
      return rC.register(ss), ss
    }

    function Ak() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk;
      return function(Cs, ts) {
        const ks = eC.initialize(Cs.constructor);
        eC.setTag(ks, ts, ss)
      }
    }

    function Sk(ss, Cs) {
      const ts = eC.initialize(ss.constructor);
      eC.setUnreliable(ts, Cs)
    }

    function uk(ss, Cs) {
      const ts = eC.initialize(ss.constructor);
      eC.setPatchOnly(ts, Cs)
    }

    function nk(ss, Cs) {
      const ts = eC.initialize(ss.constructor);
      eC.setFullStateOnly(ts, Cs)
    }

    function vk(ss, Cs) {
      return function(ts, ks) {
        const os = ts.constructor;
        if (!ss) throw new Error(`${os.name}: @type() reference provided for "${ks}" is undefined. Make sure you don't have any circular dependencies.`);
        ss = QC(ss, `${os.name}.${ks}`), rC.register(os);
        const Es = Object.getPrototypeOf(os)[Symbol.metadata],
          Ps = eC.initialize(os);
        let Os = Ps[ks];
        if (void 0 !== Ps[Os]) {
          if (Ps[Os].deprecated) return;
          if (void 0 !== Ps[Os].type) {
            const ss = new Error(`@colyseus/schema: Duplicate '${ks}' definition on '${os.name}'.\nCheck @type() annotation`);
            throw new Error(`${ss.message} ${ss.stack.split("\n")[4].trim()}`)
          }
        } else Os = Ps[Vs] ?? (Es && Es[Vs]) ?? -1, Os++;
        if (Cs && Cs.manual) eC.addField(Ps, Os, ks, ss, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: Cs,
            childType: ts
          } = ZC(ss);
          eC.addField(Ps, Os, ks, ss, Vk(ks, Os, ts, Cs))
        }
        Ps[ns][ks] && Object.defineProperty(ts, ks, Ps[ns][ks]), ("string" === typeof ss || UC(ss)) && (Ps[ls] || Object.defineProperty(Ps, ls, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), Ps[ls][Os] = "string" === typeof ss ? kC[ss] : iC(ss.quantized))
      }
    }
    const lk = {
      number: "number",
      int8: "number",
      uint8: "number",
      int16: "number",
      uint16: "number",
      int32: "number",
      uint32: "number",
      int64: "number",
      uint64: "number",
      float32: "number",
      float64: "number",
      bigint64: "bigint",
      biguint64: "bigint",
      string: "string",
      boolean: "boolean"
    };

    function Vk(ss, Cs, ts, ks) {
      let Es;
      return Es = ks ? function(ss, Cs, ts, ks) {
        const Es = ks.constructor === Pk,
          Ps = ks.constructor === zk;
        return function(ss) {
          const ks = this[Ss],
            Os = ks[Cs];
          if (ss !== Os) {
            if (void 0 !== ss && null !== ss) {
              if (!Es || ss instanceof Pk)
                if (!Ps || ss instanceof zk) ss[Ts] = ts;
                else {
                  const Cs = new zk;
                  if (Cs[Ts] = ts, ss instanceof Map) ss.forEach(((ss, ts) => Cs.set(ts, ss)));
                  else
                    for (const ts in ss) Cs.set(ts, ss[ts]);
                  ss = Cs
                }
              else {
                const Cs = new Pk;
                Cs[Ts] = ts, Cs.push(...ss), ss = Cs
              }
              const ks = this[Hs],
                hs = this.constructor;
              void 0 !== Os && null !== Os && Os[Hs] ? (ks.root?.remove(Os[Hs]), hs[zs](ks, Cs, os.DELETE_AND_ADD)) : hs[zs](ks, Cs, os.ADD), ss[Hs]?.setParent(this, ks.root, Cs)
            } else void 0 !== Os && null !== Os && this[Hs].delete(Cs);
            ks[Cs] = ss
          }
        }
      }(0, Cs, ts, ks) : "string" === typeof ts ? function(ss, Cs, ts) {
        const ks = lk[ts],
          Es = "string" === ts,
          Ps = "boolean" === ts;
        return function(ts) {
          const Os = this[Ss],
            hs = Os[Cs];
          if (ts !== hs) {
            if (void 0 !== ts && null !== ts) {
              if (!Ps && void 0 !== ks && typeof ts !== ks && (!Es || null !== ts)) {
                const Cs = ts && ts.constructor ? ` (${ts.constructor.name})` : "";
                throw new Ck(`a '${ks}' was expected, but '${JSON.stringify(ts)}'${Cs} was provided in ${this.constructor.name}#${ss}`)
              }
              this.constructor[zs](this[Hs], Cs, os.ADD)
            } else void 0 !== hs && null !== hs && this[Hs].delete(Cs);
            Os[Cs] = ts
          }
        }
      }(ss, Cs, ts) : UC(ts) ? function(ss, Cs, ts) {
        return function(ks) {
          const Es = this[Ss],
            Ps = Es[Cs];
          if (void 0 !== ks && null !== ks) {
            if ("number" !== typeof ks) throw new Ck(`a 'number' was expected, but '${JSON.stringify(ks)}' was provided in ${this.constructor.name}#${ss}`);
            if ((ks = WC(ts, yC(ts, ks))) === Ps) return;
            this.constructor[zs](this[Hs], Cs, os.ADD)
          } else {
            if (ks === Ps) return;
            void 0 !== Ps && null !== Ps && this[Hs].delete(Cs)
          }
          Es[Cs] = ks
        }
      }(ss, Cs, ts.quantized) : function(ss, Cs, ts) {
        return function(ks) {
          const Es = this[Ss],
            Ps = Es[Cs];
          if (ks !== Ps) {
            if (void 0 !== ks && null !== ks) {
              tk(ks, ts, this, ss);
              const Es = this[Hs],
                Os = this.constructor;
              void 0 !== Ps && null !== Ps && Ps[Hs] ? (Es.root?.remove(Ps[Hs]), Os[zs](Es, Cs, os.DELETE_AND_ADD)) : Os[zs](Es, Cs, os.ADD), ks[Hs]?.setParent(this, Es.root, Cs)
            } else void 0 !== Ps && null !== Ps && this[Hs].delete(Cs);
            Es[Cs] = ks
          }
        }
      }(ss, Cs, ts), {
        get: function() {
          return this[Ss][Cs]
        },
        set: Es,
        enumerable: !0,
        configurable: !0
      }
    }

    function Gk() {
      let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(Cs, ts) {
        const ks = eC.initialize(Cs.constructor);
        eC.setDeprecated(ks, ts), ss && (ks[ns] ??= {}, ks[ns][ts] = {
          get: function() {
            throw new Error(`${ts} is deprecated.`)
          },
          set: function(ss) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(Cs, ts, ks[ns][ts]))
      }
    }
    let ak = !1;

    function Fk(ss, Cs, ts) {
      ak || (ak = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let ks in Cs) vk(Cs[ks], ts)(ss.prototype, ks);
      return ss
    }

    function Bk(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ck;
      if (null == ss || "object" !== typeof ss) throw new Error(`schema(): first argument must be a fields object (got ${typeof ss}).`);
      const ks = {},
        os = {},
        Es = {},
        Ps = {},
        Os = (ss, Cs) => {
          if (Cs.hasDefault)((ss, Cs) => {
            "function" === typeof Cs ? Ps[ss] = Cs : Cs && "function" === typeof Cs.clone ? Ps[ss] = () => Cs.clone() : Es[ss] = Cs
          })(ss, Cs.default);
          else if (!Cs.optional) {
            const ts = function(ss) {
              if (ss && "object" === typeof ss) {
                if (void 0 !== ss.array) return () => new Pk;
                if (void 0 !== ss.map) return () => new zk;
                if (void 0 !== ss.set) return () => new pk;
                if (void 0 !== ss.collection) return () => new hk;
                if (void 0 !== ss.stream) return () => new xk
              } else if ("function" === typeof ss && ck.is(ss) && (!ss.prototype.initialize || 0 === ss.prototype.initialize.length)) return () => new ss
            }(Cs.type);
            ts && (Ps[ss] = ts)
          }
        },
        zs = {},
        hs = [],
        ps = [],
        xs = {},
        Ds = [],
        qs = [],
        fs = {},
        Hs = [];
      for (const Ss in ss) {
        const ts = ss[Ss],
          Es = `schema(${Cs?`'${Cs}'`:""}): field '${Ss}'`;
        if (qk(ts)) {
          const ss = ts.toDefinition();
          if (ss.noSync) {
            if (void 0 !== ss.view || ss.unreliable || ss.patchOnly || ss.fullStateOnly || ss.stream) throw new Error(`${Es} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            Os(Ss, ss);
            continue
          }
          if (ss.patchOnly && ss.fullStateOnly) throw new Error(`${Es} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const Cs = QC(ss.type, Es);
          if ("function" === typeof Cs && !ck.is(Cs)) throw new Error(`${Es} is a synced ref to non-Schema class '${Cs.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          ks[Ss] = Cs, void 0 !== ss.view && (zs[Ss] = ss.view), ss.unreliable && hs.push(Ss), ss.patchOnly && ps.push(Ss), ss.deprecated && (xs[Ss] = ss.deprecatedThrows), ss.fullStateOnly && Ds.push(Ss), ss.stream && qs.push(Ss), void 0 !== ss.streamPriority && (fs[Ss] = ss.streamPriority), ss.optional && Hs.push(Ss), Os(Ss, ss)
        } else {
          if ("function" !== typeof ts) throw new Error(`${Es} must be a t.* builder, Schema subclass, or method (got ${typeof ts}).`);
          ck.is(ts) ? (ks[Ss] = ts, ts.prototype.initialize && 0 !== ts.prototype.initialize.length || (Ps[Ss] = () => new ts)) : os[Ss] = ts
        }
      }
      const Ts = ss => {
          for (const Cs in Es) ss[Cs] = Es[Cs];
          for (const Cs in Ps) ss[Cs] = Ps[Cs]()
        },
        Ms = () => {
          const ss = {};
          return Ts(ss), ss
        },
        ws = "function" === typeof os.initialize,
        Xs = os.initialize ?? ts._initialize,
        As = class extends ts {
          constructor() {
            for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
            const os = Cs[0];
            void 0 === os ? (super(), Ts(this)) : super(Object.assign(Ms(), ws ? (ss => {
              const Cs = Object.keys(ks),
                ts = {};
              for (const ks in ss) Cs.includes(ks) || (ts[ks] = ss[ks]);
              return ts
            })(os) : os)), Xs && new.target === As && Xs.apply(this, Cs)
          }
        };
      Cs && Object.defineProperty(As, "name", {
        value: Cs
      }), eC.setFields(As, ks), As._getDefaultValues = Ms, As._initialize = Xs, Object.assign(As.prototype, os);
      for (const Ss in zs) Ak(zs[Ss])(As.prototype, Ss);
      for (const Ss of hs) Sk(As.prototype, Ss);
      for (const Ss of ps) uk(As.prototype, Ss);
      for (const Ss in xs) Gk(xs[Ss])(As.prototype, Ss);
      if (Ds.length > 0 || qs.length > 0) {
        const ss = As[Symbol.metadata];
        for (const Cs of Ds) eC.setFullStateOnly(ss, Cs);
        for (const Cs of qs) eC.setStream(ss, Cs);
        for (const Cs in fs) eC.setStreamPriority(ss, Cs, fs[Cs])
      }
      if (Hs.length > 0) {
        const ss = As[Symbol.metadata];
        for (const Cs of Hs) ss[ss[Cs]].optional = !0
      }
      return As.extend = (ss, Cs) => Bk(ss, Cs, As), As
    }

    function bk(ss) {
      const Cs = ss[Hs].root,
        ts = {
          ops: {},
          refs: []
        };
      let ks = Cs.changes.next;
      for (; ks;) {
        const ss = ks.changeTree;
        void 0 !== ss ? (ts.refs.push(`refId#${ss.ref[Os]}`), ss.forEach(((ss, Cs) => {
          if (ss < 0 || !Cs) return;
          const ks = os[Cs];
          ts.ops[ks] || (ts.ops[ks] = 0), ts.ops[ks]++
        })), ks = ks.next) : ks = ks.next
      }
      return ts
    }
    class ck {
      static[hs] = gt;
      static[ps] = mt;
      [Os];
      [Ss];
      static initialize(ss) {
        Object.defineProperty(ss, Hs, {
          value: new ct(ss),
          enumerable: !1,
          writable: !0
        }), ss[Ss] = []
      }
      static initializeForDecoder() {
        const ss = Object.create(this.prototype);
        return Rt(ss), ss[Ss] = [], ss
      }
      static reset(ss) {
        const Cs = ss?.[Hs];
        if (void 0 === Cs || "function" !== typeof Cs.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== Cs.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${ss.constructor.name}) with multiple parents.`);
        ss[Xs]()
      } [Xs]() {
        const ss = this.constructor[Symbol.metadata],
          Cs = ss?.[Gs] ?? [],
          ts = this[Ss];
        for (let ks = 0; ks < Cs.length; ks++) {
          const ss = ts[Cs[ks]];
          ss?.[Xs]?.()
        }
        this[Hs].recycle(), this[Os] = void 0
      }
      static is(ss) {
        const Cs = ss[Symbol.metadata];
        return "object" === typeof Cs && null !== Cs
      }
      static isSchema(ss) {
        return "function" === typeof ss?.assign
      }
      static[zs](ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : os.ADD;
        ss.change(Cs, ts)
      }
      static[xs](ss, Cs, ts) {
        const ks = ss.constructor[Symbol.metadata],
          os = ks[Cs]?.tag;
        return void 0 === ts ? void 0 === os : void 0 === os || (os === wk ? ts.isChangeTreeVisible(ss[Hs]) : ts.hasTagOnTree(ss[Hs], os))
      }
      constructor(ss) {
        ck.initialize(this), ss && ck.assignProps(this, ss)
      }
      assign(ss) {
        return ck.assignProps(this, ss), this
      }
      static assignProps(ss, Cs) {
        const ts = ss.constructor[Symbol.metadata];
        if (ts && void 0 !== ts[Vs])
          for (let os = 0; os <= ts[Vs]; os++) {
            const ks = ts[os];
            if (!ks) continue;
            const Es = Cs[ks.name];
            void 0 !== Es && (ss[ks.name] = Es)
          }
        const ks = Object.keys(Cs);
        for (let os = 0; os < ks.length; os++) {
          const Es = ks[os];
          ts && void 0 !== ts[Es] || (ss[Es] = Cs[Es])
        }
      }
      restore(ss) {
        const Cs = this.constructor[Symbol.metadata];
        for (const ts in Cs) {
          const ks = Cs[ts],
            os = ks.name,
            Es = ks.type,
            Ps = ss[os];
          if (void 0 !== Ps && null !== Ps)
            if ("string" === typeof Es) this[os] = Ps;
            else if (ck.is(Es)) {
            const ss = new Es;
            ss.restore(Ps), this[os] = ss
          } else if ("object" === typeof Es) {
            const ss = Object.keys(Es)[0],
              Cs = Es[ss];
            if ("map" === ss) {
              const ss = this[os];
              for (const ts in Ps)
                if (ck.is(Cs)) {
                  const ks = new Cs;
                  ks.restore(Ps[ts]), ss.set(ts, ks)
                } else ss.set(ts, Ps[ts])
            } else if ("array" === ss) {
              const ss = this[os];
              for (let ts = 0; ts < Ps.length; ts++)
                if (ck.is(Cs)) {
                  const ks = new Cs;
                  ks.restore(Ps[ts]), ss.push(ks)
                } else ss.push(Ps[ts])
            }
          }
        }
        return this
      }
      setDirty(ss, Cs) {
        const ts = this.constructor[Symbol.metadata];
        this[Hs].change(ts[ts[ss]].index, Cs)
      }
      pauseTracking() {
        this[Hs].pause()
      }
      resumeTracking() {
        this[Hs].resume()
      }
      untracked(ss) {
        return this[Hs].untracked(ss)
      }
      get isTrackingPaused() {
        return this[Hs].paused
      }
      clone() {
        const ss = Object.create(this.constructor.prototype);
        ck.initialize(ss);
        const Cs = this.constructor[Symbol.metadata];
        for (const ts in Cs) {
          const ks = Cs[ts].name;
          "object" === typeof this[ks] && "function" === typeof this[ks]?.clone ? ss[ks] = this[ks].clone() : ss[ks] = this[ks]
        }
        return ss
      }
      toJSON() {
        const ss = {},
          Cs = this.constructor[Symbol.metadata];
        for (const ts in Cs) {
          const ks = Cs[ts],
            os = ks.name;
          ks.deprecated || null === this[os] || "undefined" === typeof this[os] || (ss[os] = "function" === typeof this[os].toJSON ? this[os].toJSON() : this[os])
        }
        return ss
      }
      discardAllChanges() {
        this[Hs].discardAll()
      } [Ds](ss) {
        return this[this.constructor[Symbol.metadata][ss].name]
      } [qs](ss) {
        this[this.constructor[Symbol.metadata][ss].name] = void 0
      }
      static debugRefIds(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          ks = arguments.length > 3 ? arguments[3] : void 0,
          os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const Es = Cs ? ` - ${JSON.stringify(ss.toJSON())}` : "",
          Ps = ss[Hs],
          zs = ss[Os],
          hs = ks ? ks.root.refCount[zs] : Ps.refCount,
          ps = hs > 1 ? ` [\xd7${hs}]` : "";
        let xs = `${function(ss){return new Array(ss).fill(0).map(((Cs,ts)=>ts===ss-1?"\u2514\u2500 ":"   ")).join("")}(ts)}${os}${ss.constructor.name} (refId: ${zs})${ps}${Es}\n`;
        return Ps.forEachChild(((os, Es) => {
          let Ps = Es;
          "number" === typeof Es && ss.$indexes && (Ps = ss.$indexes.get(Es) ?? Es);
          const Os = void 0 !== ss.forEach && void 0 !== Ps ? `["${Ps}"]: ` : "";
          xs += this.debugRefIds(os.ref, Cs, ts + 1, ks, Os)
        })), xs
      }
      static debugRefIdEncodingOrder(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const ts = [],
          ks = ss[Hs];
        if ("changes" === Cs) {
          let ss = ks.root.changes?.next;
          for (; ss;) ss.changeTree && ts.push(ss.changeTree.ref[Os]), ss = ss.next;
          return ts
        }
        const os = "allFilteredChanges" === Cs,
          Es = new Set,
          Ps = ss => {
            Es.has(ss) || (Es.add(ss), ss.isFiltered === os && ts.push(ss.ref[Os]), ss.forEachChild(((ss, Cs) => Ps(ss))))
          };
        return Ps(ks), ts
      }
      static debugRefIdsFromDecoder(ss) {
        return this.debugRefIds(ss.state, !1, 0, ss)
      }
      static debugChanges(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const ts = ss[Hs],
          ks = Cs ? "allChanges" : "changes";
        let Es = `${ss.constructor.name} (${ss[Os]}) -> .${ks}:\n`;
        return Cs ? ts.forEachLive((ss => {
          Es += `- [${ss}]: ADD (${JSON.stringify(ts.getValue(Number(ss),!0))})\n`
        })) : ts.forEach(((ss, Cs) => {
          ss < 0 || !Cs || (Es += `- [${ss}]: ${os[Cs]} (${JSON.stringify(ts.getValue(Number(ss),!1))})\n`)
        })), Es
      }
    }
    Es(ck);
    const Kk = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class Rk {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const ss = {};
        for (const Cs in this.changeTrees) ss[Cs] = this.changeTrees[Cs].refCount;
        return ss
      }
      changes = {
        next: void 0,
        tail: void 0,
        nextPosition: 0
      };
      unreliableChanges = {
        next: void 0,
        tail: void 0,
        nextPosition: 0
      };
      pendingFilterRefresh = [];
      enqueueFilterRefresh(ss) {
        this.types.hasFilters && (ss.flags & Bt || (ss.flags |= Bt, this.pendingFilterRefresh.push(ss)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(ss) {
        this._freeViewIds.push(ss)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(ss) {
        this.activeViews.set(ss.id, new WeakRef(ss))
      }
      unregisterView(ss) {
        this.activeViews.delete(ss.id);
        const Cs = ss.id;
        for (const ts of this.streamTrees) ts._dropView(Cs)
      }
      forEachActiveView(ss) {
        for (const [Cs, ts] of this.activeViews) {
          const ks = ts.deref();
          if (void 0 !== ks) ss(ks);
          else {
            this.activeViews.delete(Cs);
            for (const ss of this.streamTrees) ss._dropView(Cs)
          }
        }
      }
      registerStream(ss) {
        this.streamTrees.add(ss)
      }
      unregisterStream(ss) {
        this.streamTrees.delete(ss)
      }
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = ss, this.nextUniqueId = Cs
      }
      add(ss) {
        const Cs = ss.ref;
        void 0 === Cs[Os] && (Kk.value = this.nextUniqueId++, Object.defineProperty(Cs, Os, Kk));
        const ts = Cs[Os],
          ks = void 0 === this.changeTrees[ts];
        ks && (this.changeTrees[ts] = ss), ss.needsRestage && (ss.needsRestage = !1, ss.forEachLiveWithCtx(ss, ot));
        const os = ks ? 0 : ss.refCount;
        return ss.refCount = os + 1, os > 0 && this.enqueueFilterRefresh(ss), ks
      }
      remove(ss) {
        const Cs = ss.refCount - 1;
        if (Cs <= 0) {
          if (ss.root = void 0, delete this.changeTrees[ss.ref[Os]], ss.isStreamCollection) {
            const Cs = ss.ref;
            Cs._unregister?.(), this.unregisterStream(Cs)
          }
          this.removeFromQueue(ss), this.removeFromUnreliableQueue(ss), ss.refCount = 0, ss.needsRestage = !0, ss.forEachChild(((Cs, ts) => {
            Cs.removeParent(ss.ref) && (void 0 === Cs.parentRef || Cs.refCount > 0 ? this.remove(Cs) : this.moveNextToParent(Cs))
          }))
        } else ss.refCount = Cs, this.enqueueFilterRefresh(ss), this.recursivelyMoveNextToParent(ss);
        return Cs
      }
      recursivelyMoveNextToParent(ss) {
        this.moveNextToParent(ss), ss.forEachChild(((ss, Cs) => this.recursivelyMoveNextToParent(ss)))
      }
      moveNextToParent(ss) {
        ss.changesNode && this._moveNextToParentInList(this.changes, ss, ss.changesNode, "changesNode"), ss.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, ss, ss.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(ss, Cs, ts, ks) {
        const os = Cs.parent;
        if (!os || !os[Hs]) return;
        const Es = os[Hs][ks];
        Es && Es !== ts && (ts.position > Es.position || (ts.prev ? ts.prev.next = ts.next : ss.next = ts.next, ts.next ? ts.next.prev = ts.prev : ss.tail = ts.prev, ts.prev = ss.tail, ts.next = void 0, ss.tail.next = ts, ss.tail = ts, ts.position = ss.nextPosition++))
      }
      enqueueChangeTree(ss) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.changesNode) || (ss.changesNode = this._appendToList(this.changes, ss))
      }
      enqueueUnreliable(ss) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.unreliableChangesNode) || (ss.unreliableChangesNode = this._appendToList(this.unreliableChanges, ss))
      }
      _appendToList(ss, Cs) {
        const ts = this._nodePool;
        let ks;
        return ts.length > 0 ? (ks = ts.pop(), ks.changeTree = Cs, ks.next = void 0, ks.prev = void 0) : ks = {
          changeTree: Cs,
          next: void 0,
          prev: void 0,
          position: 0
        }, ss.next ? (ks.prev = ss.tail, ss.tail.next = ks, ss.tail = ks) : (ss.nextPosition = 0, ss.next = ks, ss.tail = ks), ks.position = ss.nextPosition++, ks
      }
      releaseNode(ss) {
        ss.changeTree = void 0, ss.prev = void 0, ss.next = void 0, this._nodePool.push(ss)
      }
      removeFromQueue(ss) {
        return this._removeNode(this.changes, ss, ss.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(ss) {
        return this._removeNode(this.unreliableChanges, ss, ss.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(ss, Cs, ts, ks) {
        return !(!ts || ts.changeTree !== Cs) && (ts.prev ? ts.prev.next = ts.next : ss.next = ts.next, ts.next ? ts.next.prev = ts.prev : ss.tail = ts.prev, Cs[ks] = void 0, this.releaseNode(ts), !0)
      }
    }

    function Lk(ss, Cs) {
      if (-1 === Cs || Cs >= ss.length) return !1;
      const ts = ss.length - 1;
      for (let ks = Cs; ks < ts; ks++) ss[ks] = ss[ks + 1];
      return ss.length = ts, !0
    }

    function gk(ss, Cs, ts) {
      const ks = ~ts,
        os = ss.changeTrees;
      for (const Es in os) {
        const ss = os[Es],
          ts = ss.visibleViews;
        void 0 !== ts && Cs < ts.length && (ts[Cs] &= ks);
        const Ps = ss.subscribedViews;
        void 0 !== Ps && Cs < Ps.length && (Ps[Cs] &= ks);
        const Os = ss.tagViews;
        void 0 !== Os && Os.forEach((ss => {
          Cs < ss.length && (ss[Cs] &= ks)
        }))
      }
    }
    const Uk = new FinalizationRegistry((ss => {
      let {
        root: Cs,
        id: ts,
        slot: ks,
        bit: os
      } = ss;
      gk(Cs, ks, os), Cs.activeViews.delete(ts);
      for (const Es of Cs.streamTrees) Es._dropView(ts);
      Cs.releaseViewId(ts)
    }));

    function yk(ss) {
      if (void 0 === ss) return "undefined";
      if (null === ss) return "null";
      const Cs = typeof ss;
      return "string" === Cs ? JSON.stringify(ss.length > 30 ? `${ss.slice(0,30)}\u2026` : ss) : "object" !== Cs && "function" !== Cs ? `${Cs} ${String(ss)}` : Array.isArray(ss) ? `Array(${ss.length})` : ss.constructor?.name ?? "Object"
    }
    class Wk {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = ss, ss && (this.items = [])
      }
      _bindRoot(ss) {
        void 0 === this._root && (this._root = ss, this.id = ss.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), ss.registerView(this), Uk.register(this, {
          root: ss,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), gk(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), Uk.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(ss) {
        const Cs = ss.visibleViews,
          ts = this._slot;
        return void 0 !== Cs && ts < Cs.length && 0 !== (Cs[ts] & this._bit)
      }
      markVisible(ss) {
        const Cs = this._slot;
        let ts = ss.visibleViews;
        for (void 0 === ts && (ts = ss.visibleViews = []); ts.length <= Cs;) ts.push(0);
        ts[Cs] |= this._bit
      }
      unmarkVisible(ss) {
        const Cs = ss.visibleViews;
        if (void 0 === Cs) return;
        const ts = this._slot;
        ts < Cs.length && (Cs[ts] &= ~this._bit)
      }
      isSubscribed(ss) {
        const Cs = ss.subscribedViews,
          ts = this._slot;
        return void 0 !== Cs && ts < Cs.length && 0 !== (Cs[ts] & this._bit)
      }
      _setSubscribed(ss) {
        const Cs = this._slot;
        let ts = ss.subscribedViews;
        for (void 0 === ts && (ts = ss.subscribedViews = []); ts.length <= Cs;) ts.push(0);
        ts[Cs] |= this._bit
      }
      _clearSubscribed(ss) {
        const Cs = ss.subscribedViews;
        if (void 0 === Cs) return;
        const ts = this._slot;
        ts < Cs.length && (Cs[ts] &= ~this._bit)
      }
      hasTagOnTree(ss, Cs) {
        const ts = ss.tagViews;
        if (void 0 === ts) return !1;
        const ks = this._slot,
          os = this._bit;
        for (let Es = Cs; 0 !== Es; Es &= Es - 1) {
          const ss = ts.get(Es & -Es);
          if (void 0 !== ss && ks < ss.length && 0 !== (ss[ks] & os)) return !0
        }
        return !1
      }
      addTag(ss, Cs) {
        if (Cs === wk) return;
        let ts = ss.tagViews;
        void 0 === ts && (ts = ss.tagViews = new Map);
        const ks = this._slot,
          os = this._bit;
        for (let Es = Cs; Es > 0; Es &= Es - 1) {
          const ss = Es & -Es;
          let Cs = ts.get(ss);
          for (void 0 === Cs && (Cs = [], ts.set(ss, Cs)); Cs.length <= ks;) Cs.push(0);
          Cs[ks] |= os
        }
      }
      removeTag(ss, Cs) {
        if (Cs === wk) return;
        const ts = ss.tagViews;
        if (void 0 === ts) return;
        const ks = this._slot,
          os = ~this._bit;
        for (let Es = Cs; Es > 0; Es &= Es - 1) {
          const ss = ts.get(Es & -Es);
          void 0 !== ss && ks < ss.length && (ss[ks] &= os)
        }
      }
      removeAllTagsOnTree(ss) {
        const Cs = ss.tagViews;
        if (void 0 === Cs) return;
        const ts = this._slot,
          ks = ~this._bit;
        Cs.forEach((ss => {
          ts < ss.length && (ss[ts] &= ks)
        }))
      }
      add(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wk,
          ts = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(ss, Cs, ts, !1)
      }
      _addImmediate(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wk;
        this._add(ss, Cs, !0, !0)
      }
      _add(ss, Cs, ts, ks) {
        const Es = ss?.[Hs];
        if (!Es) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${yk(ss)}`), !1;
        const Ps = Es.parent;
        if (!Ps && 0 !== ss[Os]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${Es.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== Es.root && this._bindRoot(Es.root);
        const zs = Ps?.[Hs];
        if (!ks && zs?.isStreamCollection) return KC(Ps, this.id, Es.parentIndex), !0;
        const hs = ss.constructor[Symbol.metadata],
          ps = this.isVisible(Es);
        if (!this.iterable || !ts || ps && -1 !== this.items.indexOf(ss) || this.items.push(ss), this.markVisible(Es), ts && Ps && this.addParentOf(Es, Cs), !ks && Es.isStreamCollection) return !0;
        if (Cs === wk && Es.isNew) return this._markSubtreeVisible(Es, Cs), !1;
        let xs = this.changes.get(ss[Os]);
        void 0 === xs && (xs = new Map, this.changes.set(ss[Os], xs));
        let Ds = !1;
        const qs = Es.encDescriptor.tags;
        if (Es.forEachChild(((ss, ts) => {
            const ks = qs[ts];
            if (void 0 !== ks) {
              if (!(ks === wk || Cs !== wk && 0 !== (ks & Cs))) return
            }
            this.add(ss.ref, Cs, !1) && (Ds = !0)
          })), Cs !== wk) {
          this.addTag(Es, Cs);
          const ss = hs?.[Fs];
          if (void 0 !== ss)
            for (let ts = Cs; ts > 0; ts &= ts - 1) ss[ts & -ts]?.forEach((ss => {
              Es.getChange(ss) !== os.DELETE && xs.set(ss, os.ADD)
            }))
        }
        if ((Cs === wk || !ps) && (!Es.isNew || Ds))
          if (Es.isArray && "string" !== typeof Es.refTarget[Ts]) Es.refTarget.items.length > 0 && (xs.set(-1, os.ADD), Ds = !0);
          else {
            const ss = Es.encDescriptor.tags;
            Es.forEachLive((ts => {
              const ks = ss[ts];
              (void 0 === ks || ks === wk || Cs !== wk && 0 !== (ks & Cs)) && (xs.set(ts, os.ADD), Ds = !0)
            }))
          } return Ds
      }
      _markSubtreeVisible(ss, Cs) {
        const ts = ss.encDescriptor.tags;
        ss.forEachChild(((ss, ks) => {
          const os = ts[ks];
          if (void 0 !== os) {
            if (!(os === wk || Cs !== wk && 0 !== (os & Cs))) return
          }
          ss.isNew ? (this.markVisible(ss), this._markSubtreeVisible(ss, Cs)) : this._add(ss.ref, Cs, !1, !1)
        }))
      }
      addParentOf(ss, Cs) {
        const ts = ss.parent[Hs],
          ks = ss.parentIndex;
        this.isVisible(ts) || this.markVisible(ts);
        const Es = ts.parent?.[Hs];
        if (Es && this.addParentOf(ts, Cs), ts.hasFilteredFields && ts.getChange(ks) !== os.DELETE) {
          let Es = this.changes.get(ts.ref[Os]);
          void 0 === Es && (Es = new Map, this.changes.set(ts.ref[Os], Es));
          const Ps = ts.encDescriptor.tags[ks];
          void 0 !== Ps && Ps !== wk && 0 !== (Ps & Cs) && this.addTag(ts, Cs), Es.set(ts.isArray ? ss : ks, os.ADD)
        }
      }
      _touchAncestorsOf(ss) {
        let Cs = ss.parent?.[Hs];
        if (void 0 === Cs) return;
        const ts = [];
        for (; void 0 !== Cs;) {
          if (Cs.hasFilteredFields) {
            const ss = Cs.ref[Os];
            if (this.changes.has(ss)) break;
            ts.push(Cs)
          }
          Cs = Cs.parent?.[Hs]
        }
        for (let ks = ts.length - 1; ks >= 0; ks--) this.changes.set(ts[ks].ref[Os], new Map)
      }
      remove(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wk,
          ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const ks = ss?.[Hs];
        if (!ks) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${yk(ss)}`), this;
        const Es = ks.parent?.[Hs];
        if (Es?.isStreamCollection) return this.unmarkVisible(ks), this.iterable && !ts && Lk(this.items, this.items.indexOf(ss)),
          function(ss, Cs, ts, ks, Es) {
            const Ps = ss._stream;
            if (void 0 === Ps) return !1;
            const Os = Ps.pendingByView.get(Cs);
            if (Os?.has(ks)) return Os.delete(ks), !1;
            const zs = Ps.sentByView.get(Cs);
            if (zs?.has(ks)) {
              zs.delete(ks);
              let ss = Es.get(ts);
              return void 0 === ss && (ss = new Map, Es.set(ts, ss)), ss.set(ks, os.DELETE), !0
            }
          }(ks.parent, this.id, ks.parent[Os], ks.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(ks), this;
        if (ks.isStreamCollection) {
          this.unmarkVisible(ks), this.iterable && !ts && Lk(this.items, this.items.indexOf(ss));
          const Cs = ks.ref,
            Es = Cs._stream;
          if (void 0 !== Es) {
            Es.pendingByView.get(this.id)?.clear();
            const ss = Es.sentByView.get(this.id);
            if (void 0 !== ss && ss.size > 0) {
              const ts = Cs[Os];
              let ks = this.changes.get(ts);
              void 0 === ks && (ks = new Map, this.changes.set(ts, ks));
              for (const Cs of ss) ks.set(Cs, os.DELETE);
              ss.clear()
            }
          }
          return this
        }
        this.unmarkVisible(ks), this.iterable && !ts && Lk(this.items, this.items.indexOf(ss));
        const Ps = ks.ref,
          zs = Ps.constructor[Symbol.metadata],
          hs = Ps[Os];
        this._touchAncestorsOf(ks);
        let ps = this.changes.get(hs);
        if (void 0 === ps && (ps = new Map, this.changes.set(hs, ps)), Cs === wk) {
          const ss = ks.parent;
          if (ss && !eC.isValidInstance(ss) && ks.isFiltered) {
            const Cs = Es.isArray ? ks : ks.parentIndex,
              ts = ss[Os];
            let Ps = this.changes.get(ts);
            void 0 === Ps ? (Ps = new Map, this.changes.set(ts, Ps)) : Ps.get(Cs) === os.ADD && this._dropPendingEntries(ks), Ps.set(Cs, os.DELETE), this._recursiveDeleteVisibleChangeTree(ks)
          } else zs?.[as]?.forEach((ss => this._removeViewField(ks, ps, ss)))
        } else {
          const ss = zs?.[Fs];
          if (void 0 !== ss)
            for (let ts = Cs; ts > 0; ts &= ts - 1) ss[ts & -ts]?.forEach((ss => this._removeViewField(ks, ps, ss)))
        }
        return void 0 === Cs ? this.removeAllTagsOnTree(ks) : this.removeTag(ks, Cs), this
      }
      has(ss) {
        return this.isVisible(ss[Hs])
      }
      hasTag(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wk;
        return this.hasTagOnTree(ss[Hs], Cs)
      }
      subscribe(ss, Cs) {
        const ts = ss?.[Hs];
        if (!ts) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${yk(ss)}`), this;
        if (void 0 === this._root && void 0 !== ts.root && this._bindRoot(ts.root), void 0 !== Cs)
          if (ts.isStreamCollection) {
            const ts = aC(ss);
            null === Cs ? ts.priorityByView?.delete(this.id) : (ts.priorityByView ??= new Map).set(this.id, Cs)
          } else {
            const Cs = ss?.constructor?.name ?? "collection",
              ks = ts.parent;
            if (void 0 === ks) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${Cs} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const ss = ks?.constructor?.[Symbol.metadata]?.[ts.parentIndex]?.name,
                os = ss ? `${ks.constructor.name}#${ss}` : Cs;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${os} is a ${Cs}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(ts)) return this;
        const ks = void 0 !== ts.parent && !this.isVisible(ts);
        if (ks ? (this.addParentOf(ts, wk), this._add(ss, wk, !1, !1)) : this.markVisible(ts), this._setSubscribed(ts), ts.isStreamCollection) {
          const Cs = ss;
          ts.forEachChild(((ss, ts) => {
            KC(Cs, this.id, ts)
          }))
        } else ks || ts.forEachChild((ss => {
          this.markVisible(ss)
        }));
        return this
      }
      unsubscribe(ss) {
        const Cs = ss?.[Hs];
        if (!Cs) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${yk(ss)}`), this;
        if (!this.isSubscribed(Cs)) return this;
        this._clearSubscribed(Cs);
        const ts = Cs.ref[Os];
        if (Cs.isStreamCollection) {
          const Cs = ss._stream;
          if (void 0 !== Cs) {
            Cs.pendingByView.get(this.id)?.clear();
            const ss = Cs.sentByView.get(this.id);
            if (void 0 !== ss && ss.size > 0) {
              let Cs = this.changes.get(ts);
              void 0 === Cs && (Cs = new Map, this.changes.set(ts, Cs));
              for (const ts of ss) Cs.set(ts, os.DELETE);
              ss.clear()
            }
          }
        } else {
          const ss = Cs.isArray;
          let ks = this.changes.get(ts);
          Cs.forEachChild(((Cs, Es) => {
            void 0 === ks && (ks = new Map, this.changes.set(ts, ks)), ks.set(ss ? Cs : Es, os.DELETE), this.unmarkVisible(Cs)
          }))
        }
        return this.unmarkVisible(Cs), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let ss = 0, Cs = this.items.length; ss < Cs; ss++) this.remove(this.items[ss], wk, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(ss) {
        let Cs = this.isVisible(ss);
        if (!Cs && ss.isVisibilitySharedWithParent)
          if (this.isVisible(ss.parent[Hs])) this.markVisible(ss), Cs = !0;
          else
            for (let ts = ss.extraParents; void 0 !== ts; ts = ts.next) {
              const ks = ts.ref[Hs];
              if (ks.isFiltered && this.isVisible(ks)) {
                this.markVisible(ss), Cs = !0;
                break
              }
            }
        return Cs
      }
      _recursiveDeleteVisibleChangeTree(ss) {
        ss.forEachChild((ss => {
          this.unmarkVisible(ss), this._recursiveDeleteVisibleChangeTree(ss)
        }))
      }
      _dropPendingEntries(ss) {
        this.changes.delete(ss.ref[Os]), ss.forEachChild((ss => this._dropPendingEntries(ss)))
      }
      _removeViewField(ss, Cs, ts) {
        const ks = Cs.get(ts) === os.ADD;
        Cs.set(ts, os.DELETE);
        const Es = ss.ref[ss.encDescriptor.names[ts]],
          Ps = Es?.[Hs];
        Ps && (this.unmarkVisible(Ps), this._recursiveDeleteVisibleChangeTree(Ps), ks && this._dropPendingEntries(Ps))
      }
    }

    function ik(ss) {
      ss.structSwitchEmitted || (ss.shouldEmitSwitch && (ss.buffer[ss.it.offset++] = 255, kC.number(ss.buffer, ss.ref[Os], ss.it)), ss.structSwitchEmitted = !0)
    }

    function rk(ss, Cs) {
      Jk(ss, Cs, os.ADD)
    }

    function Zk(ss, Cs) {
      if (Cs._fullSyncGen === ss.gen) return;
      Cs._fullSyncGen = ss.gen;
      if (!ss.hasView || ss.view.isChangeTreeVisible(Cs)) {
        const ts = Cs.encDescriptor;
        ss.changeTree = Cs, ss.ref = Cs.ref, ss.encoder = ts.encoder, ss.filter = ts.filter, ss.metadata = ts.metadata, ss.treeIsFiltered = Cs.isFiltered, ss.isSchema = ts.isSchema, ss.filterBitmask = ts.filterBitmask, ss.tags = ts.tags, ss.structSwitchEmitted = !1, ss.shouldEmitSwitch = ss.hasView || ss.it.offset > ss.initialOffset || Cs !== ss.rootChangeTree, Cs.isArray && Cs.collDirty.size > 0 && (Cs.flags |= 512), Pt(Cs, ss, rk)
      }
      Xt(Cs, ss, Qk)
    }

    function Qk(ss, Cs, ts) {
      Zk(ss, Cs)
    }

    function Jk(ss, Cs, ts) {
      if (Cs < 0) {
        if (ss.treeIsFiltered !== ss.emitFiltered) return;
        return ik(ss), void(ss.buffer[ss.it.offset++] = 255 & Math.abs(Cs))
      }
      if ((ss.isSchema ? ss.treeIsFiltered || (Cs < 32 ? 0 !== (ss.filterBitmask & 1 << Cs) : void 0 !== ss.tags[Cs]) : ss.treeIsFiltered) !== ss.emitFiltered) return;
      const ks = ss.isEncodeAll ? os.ADD : ts;
      void 0 !== ks && (void 0 === ss.filter || ss.filter(ss.ref, Cs, ss.view)) && (ik(ss), ss.encoder(ss.self, ss.buffer, ss.changeTree, Cs, ks, ss.it, ss.isEncodeAll, ss.hasView, ss.metadata))
    }

    function Ik(ss, Cs) {
      const ts = new Uint8Array(ss.length + Cs.length);
      return ts.set(ss, 0), ts.set(Cs, ss.length), ts
    }
    class Yk {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(Yk.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(ss, Cs) {
        this.context = rC.cache(ss.constructor), this.root = Cs ?? new Rk(this.context), this.setState(ss)
      }
      setState(ss) {
        this.state = ss, this.state[Hs].setRoot(this.root)
      }
      _encodeCtx = {
        self: void 0,
        buffer: void 0,
        it: void 0,
        changeTree: void 0,
        ref: void 0,
        encoder: void 0,
        filter: void 0,
        metadata: void 0,
        view: void 0,
        isEncodeAll: !1,
        hasView: !1,
        treeIsFiltered: !1,
        isSchema: !1,
        emitFiltered: !1,
        filterBitmask: 0,
        tags: void 0,
        structSwitchEmitted: !1,
        isRootTree: !1,
        shouldEmitSwitch: !1,
        gen: 0,
        initialOffset: 0,
        rootChangeTree: void 0
      };
      _fullSyncGen = 0;
      encode() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          Cs = arguments.length > 1 ? arguments[1] : void 0,
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.offset;
        return this._encodeChannel(ss, Cs, ts, ks, !1)
      }
      encodeUnreliable() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          Cs = arguments.length > 1 ? arguments[1] : void 0,
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.offset;
        return this._encodeChannel(ss, Cs, ts, ks, !0)
      }
      _encodeChannel(ss, Cs, ts, ks, os) {
        this.root.pendingFilterRefresh.length > 0 && zt(this.root);
        const Es = void 0 !== Cs,
          Ps = this.state[Hs],
          Os = this._encodeCtx;
        Os.self = this, Os.buffer = ts, Os.it = ss, Os.view = Cs, Os.isEncodeAll = !1, Os.hasView = Es, Os.emitFiltered = Es;
        let zs = os ? this.root.unreliableChanges : this.root.changes;
        for (; zs = zs.next;) {
          const ts = zs.changeTree;
          if (Es && !Cs.isChangeTreeVisible(ts)) continue;
          const hs = os ? ts.unreliableRecorder : ts;
          if (!hs || !hs.has()) continue;
          const ps = ts.encDescriptor;
          Os.changeTree = ts, Os.ref = ts.ref, Os.encoder = ps.encoder, Os.filter = ps.filter, Os.metadata = ps.metadata, Os.treeIsFiltered = ts.isFiltered, Os.isSchema = ps.isSchema, Os.filterBitmask = ps.filterBitmask, Os.tags = ps.tags, Os.structSwitchEmitted = !1, Os.isRootTree = ts === Ps, Os.shouldEmitSwitch = Es || ss.offset > ks || !Os.isRootTree, hs.forEachWithCtx(Os, Jk)
        }
        return os || Es || !this._isStreamBroadcastMode || this._emitStreamBroadcast(ts, ss), ss.offset > ts.byteLength ? (ts = this._resizeBuffer(ts, ss.offset), ss.offset = ks, this._encodeChannel(ss, Cs, ts, ks, os)) : ts.subarray(0, ss.offset)
      }
      encodeFullSync(ss, Cs, ts, ks) {
        let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ss.offset;
        this.root.pendingFilterRefresh.length > 0 && zt(this.root);
        const Es = void 0 !== ks,
          Ps = this.state[Hs],
          Os = this._encodeCtx;
        return Os.self = this, Os.buffer = Cs, Os.it = ss, Os.view = ks, Os.isEncodeAll = !0, Os.hasView = Es, Os.emitFiltered = ts, Os.gen = ++this._fullSyncGen, Os.initialOffset = os, Os.rootChangeTree = Ps, Zk(Os, Ps), ss.offset > Cs.byteLength ? (Cs = this._resizeBuffer(Cs, ss.offset), ss.offset = os, this.encodeFullSync(ss, Cs, ts, ks, os)) : Cs.subarray(0, ss.offset)
      }
      _resizeBuffer(ss, Cs) {
        const ts = Math.ceil(Cs / Yk.BUFFER_SIZE) * Yk.BUFFER_SIZE,
          ks = new Uint8Array(ts);
        return ks.set(ss), ss === this.sharedBuffer && (this.sharedBuffer = ks), ks
      }
      encodeAll() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(ss, Cs, !1)
      }
      encodeAllView(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const os = ts.offset;
        return ks = this.encodeFullSync(ts, ks, !0, ss, os), Ik(ks.subarray(0, Cs), ks.subarray(os, ts.offset))
      }
      ensureCapacity(ss, Cs) {
        if (Cs + Yk.BUFFER_SIZE <= ss.byteLength) return ss;
        const ts = Math.ceil((Cs + Yk.BUFFER_SIZE) / Yk.BUFFER_SIZE) * Yk.BUFFER_SIZE,
          ks = new Uint8Array(ts);
        return ks.set(ss.subarray(0, Cs)), ss === this.sharedBuffer && (this.sharedBuffer = ks), ks
      }
      encodeView(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          Es = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const Ps = ts.offset;
        this._emitStreamPriority(ss);
        for (const zs of ss.changes.keys()) {
          const Cs = ss.changes.get(zs),
            Es = this.root.changeTrees[zs];
          if (void 0 === Es) {
            ss.changes.delete(zs);
            continue
          }
          if (0 === Cs.size) continue;
          const Ps = Es.encDescriptor,
            hs = Ps.encoder,
            ps = Ps.metadata,
            xs = Es.ref,
            qs = Es.refTarget;
          ks = this.ensureCapacity(ks, ts.offset), ks[ts.offset++] = 255, kC.number(ks, xs[Os], ts);
          for (const [zs, fs] of Cs) {
            let Cs;
            if (-1 === zs) {
              const ss = qs.tmpItems,
                Cs = qs.deletedIndexes;
              for (let Ps = 0; Ps < ss.length; Ps++) void 0 !== ss[Ps] && !0 !== Cs[Ps] && hs(this, ks, Es, Ps, os.ADD, ts, !1, !0, ps);
              continue
            }
            if ("number" === typeof zs) Cs = zs;
            else {
              const ts = zs.indexInParent(xs);
              if (void 0 === ts) continue;
              if (Cs = ts, fs === os.ADD && Es.getChange(Cs) === os.DELETE) {
                ss.changes.delete(zs.ref[Os]);
                continue
              }
            }
            hs(this, ks, Es, Cs, void 0 !== qs[Ds](Cs) && fs || os.DELETE, ts, !1, !0, ps)
          }
        }
        return ss.changes.clear(), ks = this.encode(ts, ss, ks), Es ? Ik(ks.subarray(0, Cs), ks.subarray(Ps, ts.offset)) : ks.subarray(Ps, ts.offset)
      }
      encodeUnreliableView(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const os = ts.offset;
        return ks = this.encodeUnreliable(ts, ss, ks, os), Ik(ks.subarray(0, Cs), ks.subarray(os, ts.offset))
      }
      _emitStreamBroadcast(ss, Cs) {
        const ts = this.root.streamTrees;
        for (const ks of ts) {
          const ts = ks,
            Es = ts[Hs],
            Ps = ts[Os];
          if (void 0 === Ps) continue;
          const zs = ts._stream,
            hs = zs.broadcastDeletes,
            ps = zs.broadcastPending,
            xs = zs.sentBroadcast,
            qs = hs.size > 0,
            fs = ps.size > 0,
            Ts = Es.encDescriptor,
            Ms = Ts.encoder,
            ws = Ts.metadata;
          if (qs || fs) {
            if (ss[Cs.offset++] = 255, kC.number(ss, Ps, Cs), qs) {
              for (const ts of hs) Ms(this, ss, Es, ts, os.DELETE, Cs, !1, !1, ws);
              hs.clear()
            }
            const ks = zs.maxPerTick,
              fs = [];
            let Ts = 0;
            const Xs = [];
            for (const Ps of ps) {
              if (Ts >= ks) break;
              const Os = ts[Ds](Ps);
              void 0 !== Os ? (Ms(this, ss, Es, Ps, os.ADD, Cs, !1, !1, ws), xs.add(Ps), fs.push(Os), Xs.push(Ps), Ts++) : Xs.push(Ps)
            }
            for (const ss of Xs) ps.delete(ss);
            for (const ts of fs) {
              const ks = ts[Hs];
              if (void 0 === ks) continue;
              const Es = ts[Os];
              if (void 0 === Es) continue;
              ss[Cs.offset++] = 255, kC.number(ss, Es, Cs);
              const Ps = ks.encDescriptor,
                zs = Ps.encoder,
                hs = Ps.metadata;
              ks.forEachLive((ts => {
                eC.hasUnreliableAtIndex(hs, ts) || zs(this, ss, ks, ts, os.ADD, Cs, !1, !1, hs)
              }))
            }
          }
          for (const ks of xs) {
            const os = ts[Ds](ks);
            if (void 0 === os) continue;
            const Es = os[Hs];
            if (void 0 === Es || !Es.has()) continue;
            const Ps = os[Os];
            if (void 0 === Ps) continue;
            ss[Cs.offset++] = 255, kC.number(ss, Ps, Cs);
            const zs = Es.encDescriptor,
              hs = zs.encoder,
              ps = zs.metadata;
            Es.forEach(((ts, ks) => {
              ts < 0 || eC.hasUnreliableAtIndex(ps, ts) || hs(this, ss, Es, ts, ks, Cs, !1, !1, ps)
            }))
          }
        }
      }
      _emitStreamPriority(ss) {
        const Cs = this.root.streamTrees;
        if (0 === Cs.size) return;
        const ts = ss.id;
        for (const ks of Cs) {
          const Cs = ks,
            Es = Cs._stream,
            Ps = Es.pendingByView.get(ts);
          if (void 0 === Ps || 0 === Ps.size) continue;
          const zs = Es.priorityByView?.get(ts),
            hs = void 0 !== zs,
            ps = Es.priority,
            xs = Es.maxPerTick,
            qs = [],
            fs = [];
          if (hs || void 0 !== ps) {
            const ts = [],
              ks = [];
            let os = 0;
            for (const Es of Ps) {
              const Ps = Cs[Ds](Es);
              if (void 0 === Ps) {
                fs.push(Es);
                continue
              }
              const Os = hs ? zs(Ps) : ps(ss, Ps);
              if (os < xs) {
                let ss = os++;
                for (; ss > 0 && ks[ss - 1] < Os;) ks[ss] = ks[ss - 1], ts[ss] = ts[ss - 1], ss--;
                ks[ss] = Os, ts[ss] = Es
              } else if (Os > ks[xs - 1]) {
                let ss = xs - 1;
                for (; ss > 0 && ks[ss - 1] < Os;) ks[ss] = ks[ss - 1], ts[ss] = ts[ss - 1], ss--;
                ks[ss] = Os, ts[ss] = Es
              }
            }
            for (let ss = 0; ss < os; ss++) qs.push(ts[ss])
          } else
            for (const ss of Ps) {
              if (qs.length >= xs) break;
              qs.push(ss)
            }
          for (const ss of fs) Ps.delete(ss);
          const Ts = qs.length;
          let Ms = Es.sentByView.get(ts);
          void 0 === Ms && (Ms = new Set, Es.sentByView.set(ts, Ms));
          for (let ts = 0; ts < Ts; ts++) {
            const ks = qs[ts],
              Es = Cs[Ds](ks);
            if (void 0 === Es) {
              Ps.delete(ks);
              continue
            }
            ss._addImmediate(Es);
            const zs = Es[Hs];
            if (void 0 !== zs) {
              const Cs = Es[Os];
              let ts = ss.changes.get(Cs);
              void 0 === ts && (ts = new Map, ss.changes.set(Cs, ts));
              const ks = zs.metadata;
              zs.forEachLive((ss => {
                eC.hasUnreliableAtIndex(ks, ss) || ts.set(ss, os.ADD)
              }))
            }
            Ps.delete(ks), Ms.add(ks)
          }
        }
      }
      discardChanges() {
        const ss = this.root.changes;
        let Cs = ss.next;
        const ts = this.root;
        for (; Cs;) {
          const ss = Cs.next;
          Cs.changeTree.endEncode(), ts.releaseNode(Cs), Cs = ss
        }
        ss.next = void 0, ss.tail = void 0
      }
      discardUnreliableChanges() {
        const ss = this.root.unreliableChanges;
        let Cs = ss.next;
        const ts = this.root;
        for (; Cs;) {
          const ss = Cs.next;
          Cs.changeTree.endEncodeUnreliable(), ts.releaseNode(Cs), Cs = ss
        }
        ss.next = void 0, ss.tail = void 0
      }
      tryEncodeTypeId(ss, Cs, ts, ks) {
        const os = this.context.getTypeId(Cs),
          Es = this.context.getTypeId(ts);
        void 0 !== Es ? os !== Es && (ss[ks.offset++] = 213, kC.number(ss, Es, ks)) : console.warn(`@colyseus/schema WARNING: Class "${ts.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const ss = this.root;
        if (0 === ss.streamTrees.size) return !1;
        const Cs = 0 === ss.activeViews.size;
        for (const ts of ss.streamTrees)
          if (Cs ? cC(ts) : bC(ts, ss)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class dk extends Error {
      constructor(ss) {
        super(ss), this.name = "DecodingWarning"
      }
    }
    const ek = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class Nk {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(ss, Cs) {
        let ts = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(ss, Cs), void 0 === Cs[Os] ? (ek.value = ss, Object.defineProperty(Cs, Os, ek)) : Cs[Os] !== ss && (Cs[Os] = ss), ts && (this.refCount[ss] = (this.refCount[ss] || 0) + 1), this.deletedRefs.has(ss) && this.deletedRefs.delete(ss)
      }
      removeRef(ss) {
        const Cs = this.refCount[ss];
        if (void 0 !== Cs)
          if (0 !== Cs)(this.refCount[ss] = Cs - 1) <= 0 && this.deletedRefs.add(ss);
          else try {
            const Cs = this.refs.get(ss);
            throw new dk(`trying to remove refId '${ss}' with 0 refCount (${Cs.constructor.name}: ${JSON.stringify(Cs)})`)
          } catch (ho) {
            console.warn(ho)
          } else try {
            throw new dk("trying to remove refId that doesn't exist: " + ss)
          } catch (ho) {
            console.warn(ho)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((ss => {
          if (this.refCount[ss] > 0) return;
          const Cs = this.refs.get(ss),
            ts = Cs.constructor[Symbol.metadata];
          if (null != ts)
            for (const ks in ts) {
              const ss = Cs[ts[ks].name];
              if ("object" === typeof ss && ss) {
                const Cs = ss[Os];
                void 0 === Cs || this.deletedRefs.has(Cs) || this.removeRef(Cs)
              }
            } else "function" === typeof Cs[Ts] && Array.from(Cs.values()).forEach((ss => {
              const Cs = ss[Os];
              void 0 === Cs || this.deletedRefs.has(Cs) || this.removeRef(Cs)
            }));
          this.refs.delete(ss), delete this.refCount[ss], delete this.callbacks[ss]
        })), this.deletedRefs.clear()
      }
      addCallback(ss, Cs, ts) {
        if (void 0 === ss) {
          const ss = "number" === typeof Cs ? os[Cs] : Cs;
          throw new Error(`Can't addCallback on '${ss}' (refId is undefined)`)
        }
        return this.callbacks[ss] || (this.callbacks[ss] = {}), this.callbacks[ss][Cs] || (this.callbacks[ss][Cs] = []), this.callbacks[ss][Cs].push(ts), () => this.removeCallback(ss, Cs, ts)
      }
      removeCallback(ss, Cs, ts) {
        const ks = this.callbacks?.[ss]?.[Cs]?.indexOf(ts);
        void 0 !== ks && -1 !== ks && Lk(this.callbacks[ss][Cs], ks)
      }
    }
    class mk {
      context;
      state;
      root;
      currentRefId = 0;
      dJ;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(ss, Cs) {
        this.setState(ss), this.context = Cs || new rC(ss.constructor)
      }
      setState(ss) {
        this.state = ss, this.root = new Nk, this.root.addRef(0, ss)
      }
      decode(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const os = void 0 !== this.dJ ? [] : null,
          Es = this.root,
          Ps = ss.byteLength;
        let Os = ts.constructor[ps];
        for (this.currentRefId = 0; Cs.offset < Ps;) {
          if (ss[Cs.offset] == ks) {
            Cs.offset++, ts[As]?.();
            const ks = SC.number(ss, Cs),
              os = Es.refs.get(ks);
            os ? (ts = os, Os = ts.constructor[ps], this.currentRefId = ks) : (console.error(`"refId" not found: ${ks}`, {
              previousRef: ts,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(ss, Cs, Ps));
            continue
          } - 1 !== Os(this, ss, Cs, ts, os) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(ss, Cs, Ps))
        }
        return ts[As]?.(), null !== this.resyncVisited && function(ss, Cs) {
          ss.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : Zt(ss, ss.state, new Set, Cs)
        }(this, os), null !== os && this.dJ?.(os), Es.garbageCollectDeletedRefs(), os
      }
      decodeResync(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(ss, Cs)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(ss, Cs, ts) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const os = {
          offset: Cs.offset
        };
        for (; Cs.offset < ts && (ss[Cs.offset] !== ks || (os.offset = Cs.offset + 1, !this.root.refs.has(SC.number(ss, os))));) Cs.offset++
      }
      getInstanceType(ss, Cs, ts) {
        let ks;
        if (213 === ss[Cs.offset]) {
          Cs.offset++;
          const ts = SC.number(ss, Cs);
          ks = this.context.get(ts)
        }
        return ks || ts
      }
      createInstanceOfType(ss) {
        return ss.initializeForDecoder()
      }
      removeChildRefs(ss, Cs) {
        const ts = "string" !== typeof ss[Ts],
          ks = ss[Os];
        ss.forEach(((Es, Ps) => {
          Cs?.push({
            ref: ss,
            refId: ks,
            op: os.DELETE,
            field: Ps,
            value: void 0,
            previousValue: Es
          }), ts && this.root.removeRef(Es[Os])
        }))
      }
    }
    const jk = Bk({
        min: Mk.float64(),
        max: Mk.float64(),
        bits: Mk.uint8(),
        mode: Mk.uint8()
      }, "QuantizedDescriptor"),
      so = Bk({
        name: Mk.string(),
        type: Mk.string(),
        referencedType: Mk.number(),
        childPrimitive: Mk.string(),
        quantized: Mk.ref(jk).optional()
      }, "ReflectionField"),
      Co = Bk({
        id: Mk.number(),
        extendsId: Mk.number(),
        fields: Mk.array(so)
      }, "ReflectionType"),
      to = Bk({
        types: Mk.array(Co),
        rootType: Mk.number()
      }, "Reflection");

    function ko(ss) {
      const Cs = ss.root,
        ts = Cs.callbacks,
        ks = new WeakMap;
      let Es;

      function Ps(ss, ts) {
        let hs = ts.instance?.constructor[Symbol.metadata] || ss,
          ps = ts.instance && "function" === typeof ts.instance.forEach || ss && !ck.is(ss);
        if (hs && !ps) {
          const ss = function(ss, os, Ps, zs) {
            return zs && void 0 !== ts.instance[os] && !ks.has(Es) && Ps(ts.instance[os], void 0), Cs.addCallback(ss[Os], os, Ps)
          };
          return new Proxy({
            listen: function(Cs, os) {
              let Ps = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (ts.instance) return ss(ts.instance, Cs, os, Ps);
              {
                let Os = () => {};
                return ts.onInstanceAvailable(((ts, zs) => {
                  Os = ss(ts, Cs, os, Ps && zs && !ks.has(Es))
                })), () => Os()
              }
            },
            onChange: function(ss) {
              return Cs.addCallback(ts.instance[Os], os.REPLACE, ss)
            },
            bindTo: function(ss, ks) {
              return ks || (ks = Object.keys(hs).map((ss => hs[ss].name))), Cs.addCallback(ts.instance[Os], os.REPLACE, (() => {
                ks.forEach((Cs => ss[Cs] = ts.instance[Cs]))
              }))
            }
          }, {
            get(ss, Cs) {
              const ks = hs[hs[Cs]];
              if (ks) {
                const ss = ts.instance?.[Cs],
                  os = ks => {
                    const os = zs(ts.instance).listen(Cs, ((ss, Cs) => {
                      ks(ss, !1), os?.()
                    }), !1);
                    void 0 !== ss?.[Os] && ks(ss, !0)
                  };
                return Ps(ks.type, {
                  instance: void 0 !== ss?.[Os] && ss,
                  parentInstance: ts.instance,
                  onInstanceAvailable: os
                })
              }
              return ss[Cs]
            },
            has: (ss, Cs) => void 0 !== hs[Cs],
            set(ss, Cs, ts) {
              throw new Error("not allowed")
            },
            deleteProperty(ss, Cs) {
              throw new Error("not allowed")
            }
          })
        } {
          const ss = function(ss, ts, Ps) {
              return Ps && ss.forEach(((ss, Cs) => ts(ss, Cs))), Cs.addCallback(ss[Os], os.ADD, ((ss, Cs) => {
                ks.set(ts, !0), Es = ts, ts(ss, Cs), ks.delete(ts), Es = void 0
              }))
            },
            Ps = function(ss, ts) {
              return Cs.addCallback(ss[Os], os.DELETE, ts)
            },
            zs = function(ss, ts) {
              return Cs.addCallback(ss[Os], os.REPLACE, ts)
            };
          return new Proxy({
            YF: function(Cs) {
              let os = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (ts.instance) return ss(ts.instance, Cs, os && !ks.has(Es));
              if (ts.onInstanceAvailable) {
                let Ps = () => {};
                return ts.onInstanceAvailable(((ts, Os) => {
                  Ps = ss(ts, Cs, os && Os && !ks.has(Es))
                })), () => Ps()
              }
            },
            bJ: function(ss) {
              if (ts.instance) return Ps(ts.instance, ss);
              if (ts.onInstanceAvailable) {
                let Cs = () => {};
                return ts.onInstanceAvailable((ts => {
                  Cs = Ps(ts, ss)
                })), () => Cs()
              }
            },
            onChange: function(ss) {
              if (ts.instance) return zs(ts.instance, ss);
              if (ts.onInstanceAvailable) {
                let Cs = () => {};
                return ts.onInstanceAvailable((ts => {
                  Cs = zs(ts, ss)
                })), () => Cs()
              }
            }
          }, {
            get(ss, Cs) {
              if (!ss[Cs]) throw new Error(`Can't access '${Cs}' through callback proxy. access the instance directly.`);
              return ss[Cs]
            },
            has: (ss, Cs) => void 0 !== ss[Cs],
            set(ss, Cs, ts) {
              throw new Error("not allowed")
            },
            deleteProperty(ss, Cs) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function zs(ss) {
        return Ps(void 0, {
          instance: ss
        })
      }
      return ss.dJ = function(ss) {
        const Cs = new Set;
        for (let ks = 0, Es = ss.length; ks < Es; ks++) {
          const Es = ss[ks],
            Ps = Es.refId,
            zs = Es.ref,
            hs = ts[Ps];
          if (hs) {
            if ((Es.op & os.DELETE) === os.DELETE && ck.isSchema(Es.previousValue)) {
              const ss = ts[Es.previousValue[Os]]?.[os.DELETE];
              for (let Cs = ss?.length - 1; Cs >= 0; Cs--) ss[Cs]()
            }
            if (ck.isSchema(zs)) {
              if (!Cs.has(Ps)) {
                const ss = hs?.[os.REPLACE];
                for (let Cs = ss?.length - 1; Cs >= 0; Cs--) ss[Cs]()
              }
              if (hs.hasOwnProperty(Es.field)) {
                const ss = hs[Es.field];
                for (let Cs = ss?.length - 1; Cs >= 0; Cs--) ss[Cs](Es.value, Es.previousValue)
              }
            } else {
              if ((Es.op & os.DELETE) === os.DELETE) {
                if (void 0 !== Es.previousValue) {
                  const ss = hs[os.DELETE];
                  for (let Cs = ss?.length - 1; Cs >= 0; Cs--) ss[Cs](Es.previousValue, Es.dynamicIndex ?? Es.field)
                }
                if ((Es.op & os.ADD) === os.ADD) {
                  const ss = hs[os.ADD];
                  for (let Cs = ss?.length - 1; Cs >= 0; Cs--) ss[Cs](Es.value, Es.dynamicIndex ?? Es.field)
                }
              } else if ((Es.op & os.ADD) === os.ADD && Es.previousValue !== Es.value) {
                const ss = hs[os.ADD];
                for (let Cs = ss?.length - 1; Cs >= 0; Cs--) ss[Cs](Es.value, Es.dynamicIndex ?? Es.field)
              }
              if (Es.value !== Es.previousValue && (void 0 !== Es.value || void 0 !== Es.previousValue)) {
                const ss = hs[os.REPLACE];
                for (let Cs = ss?.length - 1; Cs >= 0; Cs--) ss[Cs](Es.value, Es.dynamicIndex ?? Es.field)
              }
            }
            Cs.add(Ps)
          }
        }
      }, zs
    }

    function oo(ss, Cs) {
      ss.dJ = Cs
    }
    to.encode = function(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const ts = ss.context,
        ks = new to,
        os = new Yk(ks),
        Es = ts.schemas.get(ss.state.constructor);
      Es > 0 && (ks.rootType = Es);
      const Ps = new Set,
        Os = {},
        zs = ss => {
          if (void 0 === ss.extendsId || Ps.has(ss.extendsId)) {
            Ps.add(ss.id), ks.types.push(ss);
            const Cs = Os[ss.id];
            void 0 !== Cs && (delete Os[ss.id], Cs.forEach((ss => zs(ss))))
          } else void 0 === Os[ss.extendsId] && (Os[ss.extendsId] = []), Os[ss.extendsId].push(ss)
        };
      ts.schemas.forEach(((ss, Cs) => {
        const ks = new Co;
        ks.id = Number(ss);
        const os = Object.getPrototypeOf(Cs);
        os !== ck && (ks.extendsId = ts.schemas.get(os));
        const Es = Cs[Symbol.metadata];
        if (Es !== os[Symbol.metadata]) {
          const ss = Es[Vs] ?? -1;
          for (let Cs = 0; Cs <= ss; Cs++) {
            const ss = Es[Cs];
            if (void 0 === ss) continue;
            const os = ss.name;
            if (!Object.prototype.hasOwnProperty.call(Es, os)) continue;
            const Ps = new so;
            let Os;
            if (Ps.name = os, "string" === typeof ss.type) Os = ss.type;
            else if (UC(ss.type)) {
              const Cs = ss.type.quantized;
              Os = "quantized";
              const ts = new jk;
              ts.min = Cs.min, ts.max = Cs.max, ts.bits = Cs.bits, ts.mode = Cs.wrap ? 1 : 0, Ps.quantized = ts
            } else {
              let Cs;
              ck.is(ss.type) ? (Os = "ref", Cs = ss.type) : (Os = Object.keys(ss.type)[0], "string" === typeof ss.type[Os] ? Ps.childPrimitive = ss.type[Os] : Cs = ss.type[Os]), Ps.referencedType = Cs ? ts.getTypeId(Cs) : -1
            }
            Ps.type = Os, ks.fields.push(Ps)
          }
        }
        zs(ks)
      }));
      for (const hs in Os) Os[hs].forEach((ss => ks.types.push(ss)));
      return os.encodeAll(Cs).slice(0, Cs.offset)
    }, to.decode = function(ss, Cs) {
      const ts = new to;
      new mk(ts).decode(ss, Cs);
      const ks = new rC;
      ts.types.forEach((ss => {
        const Cs = ks.get(ss.extendsId) ?? ck,
          ts = class extends Cs {};
        rC.register(ts), ks.add(ts, ss.id)
      }), {});
      ts.types.forEach((ss => {
        const Cs = ks.get(ss.id),
          os = eC.initialize(Cs),
          Es = [];
        let Ps = ss;
        do {
          Es.push(Ps), Ps = ts.types.find((ss => ss.id === Ps.extendsId))
        } while (Ps);
        let Os = 0;
        Es.reverse().forEach((ss => {
          ((ss, Cs, ts) => {
            Cs.fields.forEach(((Cs, os) => {
              const Es = ts + os;
              if (void 0 !== Cs.quantized) {
                const ts = Cs.quantized;
                eC.addField(ss, Es, Cs.name, {
                  quantized: gC({
                    min: ts.min,
                    max: ts.max,
                    bits: ts.bits,
                    mode: 1 === ts.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== Cs.referencedType) {
                const ts = Cs.type,
                  os = ks.get(Cs.referencedType) ?? Cs.childPrimitive;
                "ref" === ts ? eC.addField(ss, Es, Cs.name, os) : eC.addField(ss, Es, Cs.name, {
                  [ts]: os
                })
              } else eC.addField(ss, Es, Cs.name, Cs.type)
            }))
          })(os, ss, Os), Os += ss.fields.length
        }))
      }));
      const os = new(ks.get(ts.rootType || 0));
      return new mk(os, ks)
    }, to.makeEncodable = function(ss) {
      const Cs = ss[Symbol.metadata];
      if (!Cs) return ss;
      const ts = Cs[Vs];
      if (void 0 === ts) return ss;
      for (let ks = 0; ks <= ts; ks++) {
        const ts = Cs[ks];
        ts && eC.defineField(ss, Cs, ks, ts.name, ts.type)
      }
      return Object.prototype.hasOwnProperty.call(ss, vs) && delete ss[vs], ss
    };
    class Eo {
      Lx;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(ss) {
        this.Lx = ss, this.Lx.dJ = this.dJ.bind(this)
      }
      get callbacks() {
        return this.Lx.root.callbacks
      }
      get state() {
        return this.Lx.state
      }
      addCallback(ss, Cs, ts) {
        return this.Lx.root.addCallback(ss, Cs, ts)
      }
      addCallbackOrWaitCollectionAvailable(ss, Cs, ts, ks) {
        let Es = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Ps = () => {};
        const zs = () => Ps(),
          hs = ss[Cs];
        if (hs && void 0 !== hs[Os]) return Es = Es && !1 === this.isTriggering, ts === os.ADD && Es && hs.forEach(((ss, Cs) => {
          ks(ss, Cs)
        })), this.addCallback(hs[Os], ts, ks);
        {
          let os;
          return os = this.addCallback(ss[Os], Cs, ((ss, Cs) => {
            null !== ss && void 0 !== ss && (os(), Ps = this.addCallback(ss[Os], ts, ks))
          })), Ps = os, zs
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(ss, Cs, ts) {
        let ks = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        ks = ks && !1 === this.isTriggering;
        const os = ss[Cs];
        return ks && null !== os && void 0 !== os && ts(os, void 0), this.addCallback(ss[Os], Cs, ts)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const ss = arguments.length <= 0 ? void 0 : arguments[0],
            Cs = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(ss[Os], os.REPLACE, Cs)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], os.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], os.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      YF() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], os.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], os.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      bJ() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], os.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], os.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(ss, Cs, ts) {
        let ks = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Es = ss.constructor[Symbol.metadata];
        ts || (ts = Object.keys(Es).filter((ss => !isNaN(Number(ss)))).map((ss => Es[ss].name)));
        const Ps = () => {
          for (const ks of ts) {
            const ts = ss[ks];
            void 0 !== ts && (Cs[ks] = ts)
          }
        };
        return ks && Ps(), this.addCallback(ss[Os], os.REPLACE, Ps)
      }
      dJ(ss) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let Cs = 0, ts = ss.length; Cs < ts; Cs++) {
          const ts = ss[Cs],
            ks = ts.refId,
            Es = ts.ref,
            Ps = this.callbacks[ks];
          if (Ps) {
            if ((ts.op & os.DELETE) === os.DELETE && ck.isSchema(ts.previousValue)) {
              const ss = ts.previousValue[Os],
                Cs = this.callbacks[ss]?.[os.DELETE];
              if (Cs)
                for (let ts = Cs.length - 1; ts >= 0; ts--) try {
                  Cs[ts]()
                } catch (ho) {
                  console.error(ho)
                }
            }
            if (ck.isSchema(Es)) {
              if (!this.uniqueRefIds.has(ks)) {
                const ss = Ps[os.REPLACE];
                if (ss)
                  for (let Cs = ss.length - 1; Cs >= 0; Cs--) try {
                    ss[Cs]()
                  } catch (ho) {
                    console.error(ho)
                  }
              }
              const ss = Ps[ts.field];
              if (ss)
                for (let Cs = ss.length - 1; Cs >= 0; Cs--) try {
                  ss[Cs](ts.value, ts.previousValue)
                } catch (ho) {
                  console.error(ho)
                }
            } else {
              const ss = ts.dynamicIndex ?? ts.field;
              if ((ts.op & os.DELETE) === os.DELETE) {
                if (void 0 !== ts.previousValue) {
                  const Cs = Ps[os.DELETE];
                  if (Cs)
                    for (let ks = Cs.length - 1; ks >= 0; ks--) try {
                      Cs[ks](ts.previousValue, ss)
                    } catch (ho) {
                      console.error(ho)
                    }
                }
                if ((ts.op & os.ADD) === os.ADD) {
                  const Cs = Ps[os.ADD];
                  if (Cs)
                    for (let ks = Cs.length - 1; ks >= 0; ks--) try {
                      Cs[ks](ts.value, ss)
                    } catch (ho) {
                      console.error(ho)
                    }
                }
              } else if ((ts.op & os.ADD) === os.ADD && ts.previousValue !== ts.value) {
                const Cs = Ps[os.ADD];
                if (Cs)
                  for (let ks = Cs.length - 1; ks >= 0; ks--) try {
                    Cs[ks](ts.value, ss)
                  } catch (ho) {
                    console.error(ho)
                  }
              }
              if (ts.value !== ts.previousValue) {
                const Cs = Ps[os.REPLACE];
                if (Cs)
                  for (let ks = Cs.length - 1; ks >= 0; ks--) try {
                    Cs[ks](ss, ts.value)
                  } catch (ho) {
                    console.error(ho)
                  }
              }
            }
            this.uniqueRefIds.add(ks)
          }
        }
        this.isTriggering = !1
      }
    }
    const Po = {
      get(ss) {
        if (ss instanceof mk) return new Eo(ss);
        if ("Lx" in ss.bS) return new Eo(ss.bS.Lx);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(ss) {
        if (ss instanceof mk) return ko(ss);
        if ("Lx" in ss.bS) return ko(ss.bS.Lx);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (ss, Cs) => oo(ss, Cs)
    };
    class Oo {
      _free = [];
      _factory;
      _maxSize;
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = ss, this._maxSize = Cs.maxSize ?? 1 / 0;
        const ts = Cs.preallocate ?? 0;
        for (let ks = 0; ks < ts; ks++) this._free.push(ss())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(ss) {
        ck.reset(ss), this._free.length < this._maxSize && this._free.push(ss)
      }
      get size() {
        return this._free.length
      }
    }

    function zo(ss) {
      return new Oo((() => new ss), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    vC("map", {
      constructor: zk
    }), vC("array", {
      constructor: Pk
    }), vC("set", {
      constructor: pk
    }), vC("collection", {
      constructor: hk
    })
  },
  11388: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      __addDisposableResource: () => Ls,
      __assign: () => Es,
      __asyncDelegator: () => ls,
      __asyncGenerator: () => vs,
      __asyncValues: () => Vs,
      __await: () => ns,
      __awaiter: () => fs,
      __classPrivateFieldGet: () => cs,
      __classPrivateFieldIn: () => Rs,
      __classPrivateFieldSet: () => Ks,
      __createBinding: () => Ts,
      __decorate: () => Os,
      __disposeResources: () => Us,
      __esDecorate: () => hs,
      __exportStar: () => Ms,
      __extends: () => os,
      __generator: () => Hs,
      __importDefault: () => bs,
      __importStar: () => Bs,
      __makeTemplateObject: () => Gs,
      __metadata: () => qs,
      __param: () => zs,
      __propKey: () => xs,
      __read: () => Xs,
      __rest: () => Ps,
      __rewriteRelativeImportExtension: () => ys,
      __runInitializers: () => ps,
      __setFunctionName: () => Ds,
      __spread: () => As,
      __spreadArray: () => us,
      __spreadArrays: () => Ss,
      __values: () => ws,
      default: () => Ws
    });
    var ks = function(ss, Cs) {
      return ks = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(ss, Cs) {
        ss.__proto__ = Cs
      } || function(ss, Cs) {
        for (var ts in Cs) Object.prototype.hasOwnProperty.call(Cs, ts) && (ss[ts] = Cs[ts])
      }, ks(ss, Cs)
    };

    function os(ss, Cs) {
      if ("function" !== typeof Cs && null !== Cs) throw new TypeError("Class extends value " + String(Cs) + " is not a constructor or null");

      function ts() {
        this.constructor = ss
      }
      ks(ss, Cs), ss.prototype = null === Cs ? Object.create(Cs) : (ts.prototype = Cs.prototype, new ts)
    }
    var Es = function() {
      return Es = Object.assign || function(ss) {
        for (var Cs, ts = 1, ks = arguments.length; ts < ks; ts++)
          for (var os in Cs = arguments[ts]) Object.prototype.hasOwnProperty.call(Cs, os) && (ss[os] = Cs[os]);
        return ss
      }, Es.apply(this, arguments)
    };

    function Ps(ss, Cs) {
      var ts = {};
      for (var ks in ss) Object.prototype.hasOwnProperty.call(ss, ks) && Cs.indexOf(ks) < 0 && (ts[ks] = ss[ks]);
      if (null != ss && "function" === typeof Object.getOwnPropertySymbols) {
        var os = 0;
        for (ks = Object.getOwnPropertySymbols(ss); os < ks.length; os++) Cs.indexOf(ks[os]) < 0 && Object.prototype.propertyIsEnumerable.call(ss, ks[os]) && (ts[ks[os]] = ss[ks[os]])
      }
      return ts
    }

    function Os(ss, Cs, ts, ks) {
      var os, Es = arguments.length,
        Ps = Es < 3 ? Cs : null === ks ? ks = Object.getOwnPropertyDescriptor(Cs, ts) : ks;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) Ps = Reflect.decorate(ss, Cs, ts, ks);
      else
        for (var Os = ss.length - 1; Os >= 0; Os--)(os = ss[Os]) && (Ps = (Es < 3 ? os(Ps) : Es > 3 ? os(Cs, ts, Ps) : os(Cs, ts)) || Ps);
      return Es > 3 && Ps && Object.defineProperty(Cs, ts, Ps), Ps
    }

    function zs(ss, Cs) {
      return function(ts, ks) {
        Cs(ts, ks, ss)
      }
    }

    function hs(ss, Cs, ts, ks, os, Es) {
      function Ps(ss) {
        if (void 0 !== ss && "function" !== typeof ss) throw new TypeError("Function expected");
        return ss
      }
      for (var Os, zs = ks.kind, hs = "getter" === zs ? "get" : "setter" === zs ? "set" : "value", ps = !Cs && ss ? ks.static ? ss : ss.prototype : null, xs = Cs || (ps ? Object.getOwnPropertyDescriptor(ps, ks.name) : {}), Ds = !1, qs = ts.length - 1; qs >= 0; qs--) {
        var fs = {};
        for (var Hs in ks) fs[Hs] = "access" === Hs ? {} : ks[Hs];
        for (var Hs in ks.access) fs.access[Hs] = ks.access[Hs];
        fs.addInitializer = function(ss) {
          if (Ds) throw new TypeError("Cannot add initializers after decoration has completed");
          Es.push(Ps(ss || null))
        };
        var Ts = (0, ts[qs])("accessor" === zs ? {
          get: xs.get,
          set: xs.set
        } : xs[hs], fs);
        if ("accessor" === zs) {
          if (void 0 === Ts) continue;
          if (null === Ts || "object" !== typeof Ts) throw new TypeError("Object expected");
          (Os = Ps(Ts.get)) && (xs.get = Os), (Os = Ps(Ts.set)) && (xs.set = Os), (Os = Ps(Ts.init)) && os.unshift(Os)
        } else(Os = Ps(Ts)) && ("field" === zs ? os.unshift(Os) : xs[hs] = Os)
      }
      ps && Object.defineProperty(ps, ks.name, xs), Ds = !0
    }

    function ps(ss, Cs, ts) {
      for (var ks = arguments.length > 2, os = 0; os < Cs.length; os++) ts = ks ? Cs[os].call(ss, ts) : Cs[os].call(ss);
      return ks ? ts : void 0
    }

    function xs(ss) {
      return "symbol" === typeof ss ? ss : "".concat(ss)
    }

    function Ds(ss, Cs, ts) {
      return "symbol" === typeof Cs && (Cs = Cs.description ? "[".concat(Cs.description, "]") : ""), Object.defineProperty(ss, "name", {
        configurable: !0,
        value: ts ? "".concat(ts, " ", Cs) : Cs
      })
    }

    function qs(ss, Cs) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(ss, Cs)
    }

    function fs(ss, Cs, ts, ks) {
      return new(ts || (ts = Promise))((function(os, Es) {
        function Ps(ss) {
          try {
            zs(ks.next(ss))
          } catch (Cs) {
            Es(Cs)
          }
        }

        function Os(ss) {
          try {
            zs(ks.throw(ss))
          } catch (Cs) {
            Es(Cs)
          }
        }

        function zs(ss) {
          var Cs;
          ss.done ? os(ss.value) : (Cs = ss.value, Cs instanceof ts ? Cs : new ts((function(ss) {
            ss(Cs)
          }))).then(Ps, Os)
        }
        zs((ks = ks.apply(ss, Cs || [])).next())
      }))
    }

    function Hs(ss, Cs) {
      var ts, ks, os, Es = {
          label: 0,
          sent: function() {
            if (1 & os[0]) throw os[1];
            return os[1]
          },
          trys: [],
          ops: []
        },
        Ps = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return Ps.next = Os(0), Ps.throw = Os(1), Ps.return = Os(2), "function" === typeof Symbol && (Ps[Symbol.iterator] = function() {
        return this
      }), Ps;

      function Os(Os) {
        return function(zs) {
          return function(Os) {
            if (ts) throw new TypeError("Generator is already executing.");
            for (; Ps && (Ps = 0, Os[0] && (Es = 0)), Es;) try {
              if (ts = 1, ks && (os = 2 & Os[0] ? ks.return : Os[0] ? ks.throw || ((os = ks.return) && os.call(ks), 0) : ks.next) && !(os = os.call(ks, Os[1])).done) return os;
              switch (ks = 0, os && (Os = [2 & Os[0], os.value]), Os[0]) {
                case 0:
                case 1:
                  os = Os;
                  break;
                case 4:
                  return Es.label++, {
                    value: Os[1],
                    done: !1
                  };
                case 5:
                  Es.label++, ks = Os[1], Os = [0];
                  continue;
                case 7:
                  Os = Es.ops.pop(), Es.trys.pop();
                  continue;
                default:
                  if (!(os = (os = Es.trys).length > 0 && os[os.length - 1]) && (6 === Os[0] || 2 === Os[0])) {
                    Es = 0;
                    continue
                  }
                  if (3 === Os[0] && (!os || Os[1] > os[0] && Os[1] < os[3])) {
                    Es.label = Os[1];
                    break
                  }
                  if (6 === Os[0] && Es.label < os[1]) {
                    Es.label = os[1], os = Os;
                    break
                  }
                  if (os && Es.label < os[2]) {
                    Es.label = os[2], Es.ops.push(Os);
                    break
                  }
                  os[2] && Es.ops.pop(), Es.trys.pop();
                  continue
              }
              Os = Cs.call(ss, Es)
            } catch (zs) {
              Os = [6, zs], ks = 0
            } finally {
              ts = os = 0
            }
            if (5 & Os[0]) throw Os[1];
            return {
              value: Os[0] ? Os[1] : void 0,
              done: !0
            }
          }([Os, zs])
        }
      }
    }
    var Ts = Object.create ? function(ss, Cs, ts, ks) {
      void 0 === ks && (ks = ts);
      var os = Object.getOwnPropertyDescriptor(Cs, ts);
      os && !("get" in os ? !Cs.__esModule : os.writable || os.configurable) || (os = {
        enumerable: !0,
        get: function() {
          return Cs[ts]
        }
      }), Object.defineProperty(ss, ks, os)
    } : function(ss, Cs, ts, ks) {
      void 0 === ks && (ks = ts), ss[ks] = Cs[ts]
    };

    function Ms(ss, Cs) {
      for (var ts in ss) "default" === ts || Object.prototype.hasOwnProperty.call(Cs, ts) || Ts(Cs, ss, ts)
    }

    function ws(ss) {
      var Cs = "function" === typeof Symbol && Symbol.iterator,
        ts = Cs && ss[Cs],
        ks = 0;
      if (ts) return ts.call(ss);
      if (ss && "number" === typeof ss.length) return {
        next: function() {
          return ss && ks >= ss.length && (ss = void 0), {
            value: ss && ss[ks++],
            done: !ss
          }
        }
      };
      throw new TypeError(Cs ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function Xs(ss, Cs) {
      var ts = "function" === typeof Symbol && ss[Symbol.iterator];
      if (!ts) return ss;
      var ks, os, Es = ts.call(ss),
        Ps = [];
      try {
        for (;
          (void 0 === Cs || Cs-- > 0) && !(ks = Es.next()).done;) Ps.push(ks.value)
      } catch (Os) {
        os = {
          error: Os
        }
      } finally {
        try {
          ks && !ks.done && (ts = Es.return) && ts.call(Es)
        } finally {
          if (os) throw os.error
        }
      }
      return Ps
    }

    function As() {
      for (var ss = [], Cs = 0; Cs < arguments.length; Cs++) ss = ss.concat(Xs(arguments[Cs]));
      return ss
    }

    function Ss() {
      for (var ss = 0, Cs = 0, ts = arguments.length; Cs < ts; Cs++) ss += arguments[Cs].length;
      var ks = Array(ss),
        os = 0;
      for (Cs = 0; Cs < ts; Cs++)
        for (var Es = arguments[Cs], Ps = 0, Os = Es.length; Ps < Os; Ps++, os++) ks[os] = Es[Ps];
      return ks
    }

    function us(ss, Cs, ts) {
      if (ts || 2 === arguments.length)
        for (var ks, os = 0, Es = Cs.length; os < Es; os++) !ks && os in Cs || (ks || (ks = Array.prototype.slice.call(Cs, 0, os)), ks[os] = Cs[os]);
      return ss.concat(ks || Array.prototype.slice.call(Cs))
    }

    function ns(ss) {
      return this instanceof ns ? (this.v = ss, this) : new ns(ss)
    }

    function vs(ss, Cs, ts) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var ks, os = ts.apply(ss, Cs || []),
        Es = [];
      return ks = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), Ps("next"), Ps("throw"), Ps("return", (function(ss) {
        return function(Cs) {
          return Promise.resolve(Cs).then(ss, hs)
        }
      })), ks[Symbol.asyncIterator] = function() {
        return this
      }, ks;

      function Ps(ss, Cs) {
        os[ss] && (ks[ss] = function(Cs) {
          return new Promise((function(ts, ks) {
            Es.push([ss, Cs, ts, ks]) > 1 || Os(ss, Cs)
          }))
        }, Cs && (ks[ss] = Cs(ks[ss])))
      }

      function Os(ss, Cs) {
        try {
          (ts = os[ss](Cs)).value instanceof ns ? Promise.resolve(ts.value.v).then(zs, hs) : ps(Es[0][2], ts)
        } catch (ks) {
          ps(Es[0][3], ks)
        }
        var ts
      }

      function zs(ss) {
        Os("next", ss)
      }

      function hs(ss) {
        Os("throw", ss)
      }

      function ps(ss, Cs) {
        ss(Cs), Es.shift(), Es.length && Os(Es[0][0], Es[0][1])
      }
    }

    function ls(ss) {
      var Cs, ts;
      return Cs = {}, ks("next"), ks("throw", (function(ss) {
        throw ss
      })), ks("return"), Cs[Symbol.iterator] = function() {
        return this
      }, Cs;

      function ks(ks, os) {
        Cs[ks] = ss[ks] ? function(Cs) {
          return (ts = !ts) ? {
            value: ns(ss[ks](Cs)),
            done: !1
          } : os ? os(Cs) : Cs
        } : os
      }
    }

    function Vs(ss) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var Cs, ts = ss[Symbol.asyncIterator];
      return ts ? ts.call(ss) : (ss = ws(ss), Cs = {}, ks("next"), ks("throw"), ks("return"), Cs[Symbol.asyncIterator] = function() {
        return this
      }, Cs);

      function ks(ts) {
        Cs[ts] = ss[ts] && function(Cs) {
          return new Promise((function(ks, os) {
            (function(ss, Cs, ts, ks) {
              Promise.resolve(ks).then((function(Cs) {
                ss({
                  value: Cs,
                  done: ts
                })
              }), Cs)
            })(ks, os, (Cs = ss[ts](Cs)).done, Cs.value)
          }))
        }
      }
    }

    function Gs(ss, Cs) {
      return Object.defineProperty ? Object.defineProperty(ss, "raw", {
        value: Cs
      }) : ss.raw = Cs, ss
    }
    var as = Object.create ? function(ss, Cs) {
        Object.defineProperty(ss, "default", {
          enumerable: !0,
          value: Cs
        })
      } : function(ss, Cs) {
        ss.default = Cs
      },
      Fs = function(ss) {
        return Fs = Object.getOwnPropertyNames || function(ss) {
          var Cs = [];
          for (var ts in ss) Object.prototype.hasOwnProperty.call(ss, ts) && (Cs[Cs.length] = ts);
          return Cs
        }, Fs(ss)
      };

    function Bs(ss) {
      if (ss && ss.__esModule) return ss;
      var Cs = {};
      if (null != ss)
        for (var ts = Fs(ss), ks = 0; ks < ts.length; ks++) "default" !== ts[ks] && Ts(Cs, ss, ts[ks]);
      return as(Cs, ss), Cs
    }

    function bs(ss) {
      return ss && ss.__esModule ? ss : {
        default: ss
      }
    }

    function cs(ss, Cs, ts, ks) {
      if ("a" === ts && !ks) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof Cs ? ss !== Cs || !ks : !Cs.has(ss)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === ts ? ks : "a" === ts ? ks.call(ss) : ks ? ks.value : Cs.get(ss)
    }

    function Ks(ss, Cs, ts, ks, os) {
      if ("m" === ks) throw new TypeError("Private method is not writable");
      if ("a" === ks && !os) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof Cs ? ss !== Cs || !os : !Cs.has(ss)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === ks ? os.call(ss, ts) : os ? os.value = ts : Cs.set(ss, ts), ts
    }

    function Rs(ss, Cs) {
      if (null === Cs || "object" !== typeof Cs && "function" !== typeof Cs) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof ss ? Cs === ss : ss.has(Cs)
    }

    function Ls(ss, Cs, ts) {
      if (null !== Cs && void 0 !== Cs) {
        if ("object" !== typeof Cs && "function" !== typeof Cs) throw new TypeError("Object expected.");
        var ks, os;
        if (ts) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          ks = Cs[Symbol.asyncDispose]
        }
        if (void 0 === ks) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          ks = Cs[Symbol.dispose], ts && (os = ks)
        }
        if ("function" !== typeof ks) throw new TypeError("Object not disposable.");
        os && (ks = function() {
          try {
            os.call(this)
          } catch (ss) {
            return Promise.reject(ss)
          }
        }), ss.stack.push({
          value: Cs,
          dispose: ks,
          async: ts
        })
      } else ts && ss.stack.push({
        async: !0
      });
      return Cs
    }
    var gs = "function" === typeof SuppressedError ? SuppressedError : function(ss, Cs, ts) {
      var ks = new Error(ts);
      return ks.name = "SuppressedError", ks.error = ss, ks.suppressed = Cs, ks
    };

    function Us(ss) {
      function Cs(Cs) {
        ss.error = ss.hasError ? new gs(Cs, ss.error, "An error was suppressed during disposal.") : Cs, ss.hasError = !0
      }
      var ts, ks = 0;
      return function os() {
        for (; ts = ss.stack.pop();) try {
          if (!ts.async && 1 === ks) return ks = 0, ss.stack.push(ts), Promise.resolve().then(os);
          if (ts.dispose) {
            var Es = ts.dispose.call(ts.value);
            if (ts.async) return ks |= 2, Promise.resolve(Es).then(os, (function(ss) {
              return Cs(ss), os()
            }))
          } else ks |= 1
        } catch (Ps) {
          Cs(Ps)
        }
        if (1 === ks) return ss.hasError ? Promise.reject(ss.error) : Promise.resolve();
        if (ss.hasError) throw ss.error
      }()
    }

    function ys(ss, Cs) {
      return "string" === typeof ss && /^\.\.?\//.test(ss) ? ss.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(ss, ts, ks, os, Es) {
        return ts ? Cs ? ".jsx" : ".js" : !ks || os && Es ? ks + os + "." + Es.toLowerCase() + "js" : ss
      })) : ss
    }
    const Ws = {
      __extends: os,
      __assign: Es,
      __rest: Ps,
      __decorate: Os,
      __param: zs,
      __esDecorate: hs,
      __runInitializers: ps,
      __propKey: xs,
      __setFunctionName: Ds,
      __metadata: qs,
      __awaiter: fs,
      __generator: Hs,
      __createBinding: Ts,
      __exportStar: Ms,
      __values: ws,
      __read: Xs,
      __spread: As,
      __spreadArrays: Ss,
      __spreadArray: us,
      __await: ns,
      __asyncGenerator: vs,
      __asyncDelegator: ls,
      __asyncValues: Vs,
      __makeTemplateObject: Gs,
      __importStar: Bs,
      __importDefault: bs,
      __classPrivateFieldGet: cs,
      __classPrivateFieldSet: Ks,
      __classPrivateFieldIn: Rs,
      __addDisposableResource: Ls,
      __disposeResources: Us,
      __rewriteRelativeImportExtension: ys
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);