export const id = 212;
export const ids = [212];
export const modules = {
  10638: (ss, Qs) => {
    Qs.discordURLBuilder = function(ss) {
      var Qs;
      const fs = (null === (Qs = null === window || void 0 === window ? void 0 : window.location) || void 0 === Qs ? void 0 : Qs.hostname) || "localhost",
        Ts = ss.hostname.split("."),
        ws = !ss.hostname.includes("trycloudflare.com") && !ss.hostname.includes("discordsays.com") && Ts.length > 2 ? `/${Ts[0]}` : "";
      return ss.pathname.startsWith("/.proxy") ? `${ss.protocol}//${fs}${ws}${ss.pathname}${ss.search}` : `${ss.protocol}//${fs}/.proxy/colyseus${ws}${ss.pathname}${ss.search}`
    }
  },
  10633: (ss, Qs, fs) => {
    var Ts, ws, Ds, Ks, ls = fs(10547),
      Fs = fs(10636),
      vs = fs(10600);
    Ts = new WeakMap, ws = new WeakMap, Ds = new WeakMap, Ks = new WeakMap, Qs.Auth = class {
      constructor(ss) {
        this.http = ss, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, Ts.set(this, !1), ws.set(this, void 0), Ds.set(this, void 0), Ks.set(this, vs.createNanoEvents()), Fs.getItem(this.settings.key, (ss => this.token = ss))
      }
      set token(ss) {
        this.http.authToken = ss
      }
      get token() {
        return this.http.authToken
      }
      onChange(ss) {
        const Qs = ls.__classPrivateFieldGet(this, Ks, "f").on("change", ss);
        return ls.__classPrivateFieldGet(this, Ts, "f") || ls.__classPrivateFieldSet(this, ws, new Promise(((ss, Qs) => {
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
        })), "f"), ls.__classPrivateFieldSet(this, Ts, !0, "f"), Qs
      }
      getUserData() {
        return ls.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(ss, Qs, fs) {
        return ls.__awaiter(this, void 0, void 0, (function*() {
          const Ts = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: ss,
              password: Qs,
              options: fs
            }
          })).data;
          return this.emitChange(Ts), Ts
        }))
      }
      signInWithEmailAndPassword(ss, Qs) {
        return ls.__awaiter(this, void 0, void 0, (function*() {
          const fs = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: ss,
              password: Qs
            }
          })).data;
          return this.emitChange(fs), fs
        }))
      }
      signInAnonymously(ss) {
        return ls.__awaiter(this, void 0, void 0, (function*() {
          const Qs = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: ss
            }
          })).data;
          return this.emitChange(Qs), Qs
        }))
      }
      sendPasswordResetEmail(ss) {
        return ls.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: ss
            }
          })).data
        }))
      }
      signInWithProvider(ss) {
        return ls.__awaiter(this, arguments, void 0, (function*(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((fs, Ts) => {
            const ws = Qs.width || 480,
              Ks = Qs.height || 768,
              Fs = this.token ? `?token=${this.token}` : "",
              vs = `Login with ${ss[0].toUpperCase()+ss.substring(1)}`,
              Us = this.http.client.getHttpEndpoint(`${Qs.prefix||`${this.settings.path}/provider`}/${ss}${Fs}`),
              Hs = screen.width / 2 - ws / 2,
              as = screen.height / 2 - Ks / 2;
            ls.__classPrivateFieldSet(this, Ds, window.open(Us, vs, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + ws + ", height=" + Ks + ", top=" + as + ", left=" + Hs), "f");
            const Bs = ss => {
                void 0 === ss.data.user && void 0 === ss.data.token || (clearInterval(Os), ls.__classPrivateFieldGet(this, Ds, "f").close(), ls.__classPrivateFieldSet(this, Ds, void 0, "f"), window.removeEventListener("message", Bs), void 0 !== ss.data.error ? Ts(ss.data.error) : (fs(ss.data), this.emitChange(ss.data)))
              },
              Os = setInterval((() => {
                ls.__classPrivateFieldGet(this, Ds, "f") && !ls.__classPrivateFieldGet(this, Ds, "f").closed || (ls.__classPrivateFieldSet(this, Ds, void 0, "f"), Ts("wQ"), window.removeEventListener("message", Bs))
              }), 200);
            window.addEventListener("message", Bs)
          }))
        }))
      }
      signOut() {
        return ls.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(ss) {
        void 0 !== ss.token && (this.token = ss.token, null === ss.token ? Fs.removeItem(this.settings.key) : Fs.setItem(this.settings.key, ss.token)), ls.__classPrivateFieldGet(this, Ks, "f").emit("change", ss)
      }
    }
  },
  10539: (ss, Qs, fs) => {
    var Ts, ws = fs(10547),
      Ds = fs(10549),
      Ks = fs(10557),
      ls = fs(10625),
      Fs = fs(10633),
      vs = fs(10638);
    class Us extends Error {
      constructor(ss, Qs) {
        super(ss), this.code = Qs, this.name = "MatchMakeError", Object.setPrototypeOf(this, Us.prototype)
      }
    }
    const Hs = "undefined" !== typeof window && "undefined" !== typeof(null === (Ts = null === window || void 0 === window ? void 0 : window.location) || void 0 === Ts ? void 0 : Ts.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class as {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Hs,
          Qs = arguments.length > 1 ? arguments[1] : void 0;
        var fs, Ts;
        if ("string" === typeof ss) {
          const Qs = ss.startsWith("/") ? new URL(ss, Hs) : new URL(ss),
            fs = "https:" === Qs.protocol || "wss:" === Qs.protocol,
            Ts = Number(Qs.port || (fs ? 443 : 80));
          this.settings = {
            hostname: Qs.hostname,
            pathname: Qs.pathname,
            port: Ts,
            secure: fs,
            searchParams: Qs.searchParams.toString() || void 0
          }
        } else void 0 === ss.port && (ss.port = ss.secure ? 443 : 80), void 0 === ss.pathname && (ss.pathname = ""), this.settings = ss;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new ls.HTTP(this, (null === Qs || void 0 === Qs ? void 0 : Qs.headers) || {}), this.auth = new Fs.Auth(this.http), this.urlBuilder = null === Qs || void 0 === Qs ? void 0 : Qs.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (Ts = null === (fs = null === window || void 0 === window ? void 0 : window.location) || void 0 === fs ? void 0 : fs.hostname) || void 0 === Ts ? void 0 : Ts.includes("discordsays.com")) && (this.urlBuilder = vs.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(ss) {
        return ws.__awaiter(this, arguments, void 0, (function*(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            fs = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", ss, Qs, fs)
        }))
      }
      create(ss) {
        return ws.__awaiter(this, arguments, void 0, (function*(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            fs = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", ss, Qs, fs)
        }))
      }
      join(ss) {
        return ws.__awaiter(this, arguments, void 0, (function*(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            fs = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", ss, Qs, fs)
        }))
      }
      joinById(ss) {
        return ws.__awaiter(this, arguments, void 0, (function*(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            fs = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", ss, Qs, fs)
        }))
      }
      reconnect(ss, Qs) {
        return ws.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof ss && "string" === typeof Qs) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [fs, Ts] = ss.split(":");
          if (!fs || !Ts) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", fs, {
            reconnectionToken: Ts
          }, Qs)
        }))
      }
      consumeSeatReservation(ss, Qs, fs) {
        return ws.__awaiter(this, void 0, void 0, (function*() {
          const Ts = this.createRoom(ss.room.name, Qs);
          Ts.roomId = ss.room.roomId, Ts.sessionId = ss.sessionId;
          const Ks = {
            sessionId: Ts.sessionId
          };
          ss.reconnectionToken && (Ks.reconnectionToken = ss.reconnectionToken);
          const ls = fs || Ts;
          return Ts.connect(this.buildEndpoint(ss.room, Ks, ss.protocol), ss.devMode && (() => ws.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${Ts.roomId}'...`);
            let fs = 0;
            const Ds = () => ws.__awaiter(this, void 0, void 0, (function*() {
              fs++;
              try {
                yield this.consumeSeatReservation(ss, Qs, ls), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${Ts.roomId}'`)
              } catch (ws) {
                fs < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${fs} out of 8)`), setTimeout(Ds, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(Ds, 2e3)
          }))), ls, ss, this.http.headers), new Promise(((ss, Qs) => {
            const fs = (ss, fs) => Qs(new Ds.ServerError(ss, fs));
            ls.onError.once(fs), ls.onJoin.once((() => {
              ls.onError.remove(fs), setTimeout((() => {
                try {
                  const ss = [243, 121, 162, 239, 225, 89, 45, 49, 131, 204, 45, 239, 215, 12, 116, 85, 163, 130, 202, 132];
                  ss && ls.fC(128, new Uint8Array(ss))
                } catch {}
              }), 3e3), ss(ls)
            }))
          }))
        }))
      }
      createMatchMakeRequest(ss, Qs) {
        return ws.__awaiter(this, arguments, void 0, (function*(ss, Qs) {
          let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            Ts = arguments.length > 3 ? arguments[3] : void 0,
            ws = arguments.length > 4 ? arguments[4] : void 0;
          const Ds = (yield this.http.post(`matchmake/${ss}/${Qs}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(fs)
          })).data;
          if (Ds.error) throw new Us(Ds.error, Ds.code);
          return "reconnect" === ss && (Ds.reconnectionToken = fs.reconnectionToken), yield this.consumeSeatReservation(Ds, Ts, ws)
        }))
      }
      createRoom(ss, Qs) {
        return new Ks.Ua(ss, Qs)
      }
      buildEndpoint(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          Ts = this.settings.searchParams || "";
        this.http.authToken && (Qs._authToken = this.http.authToken);
        for (const Ks in Qs) Qs.hasOwnProperty(Ks) && (Ts += (Ts ? "&" : "") + `${Ks}=${Qs[Ks]}`);
        "h3" === fs && (fs = "http");
        let ws = this.settings.secure ? `${fs}s://` : `${fs}://`;
        ss.publicAddress ? ws += `${ss.publicAddress}` : ws += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const Ds = `${ws}/${ss.processId}/${ss.roomId}?${Ts}`;
        return this.urlBuilder ? this.urlBuilder(new URL(Ds)) : Ds
      }
      getHttpEndpoint() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const Qs = ss.startsWith("/") ? ss : `/${ss}`;
        let fs = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${Qs}`;
        return this.settings.searchParams && (fs += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(fs)) : fs
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    as.VERSION = "0.16.22", Qs.Client = as, Qs.MatchMakeError = Us
  },
  10563: (ss, Qs, fs) => {
    var Ts = fs(10565),
      ws = fs(10577);
    Qs.Connection = class {
      constructor(ss) {
        if (this.events = {}, "h3" === ss) this.transport = new Ts.H3TransportTransport(this.events);
        else this.transport = new ws.WebSocketTransport(this.events)
      }
      connect(ss, Qs) {
        this.transport.connect.call(this.transport, ss, Qs)
      }
      send(ss) {
        this.transport.send(ss)
      }
      sendUnreliable(ss) {
        this.transport.sendUnreliable(ss)
      }
      close(ss, Qs) {
        this.transport.close(ss, Qs)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  10625: (ss, Qs, fs) => {
    var Ts = fs(10549);

    function ws(ss) {
      var Qs = Object.create(null);
      return ss && Object.keys(ss).forEach((function(fs) {
        if ("default" !== fs) {
          var Ts = Object.getOwnPropertyDescriptor(ss, fs);
          Object.defineProperty(Qs, fs, Ts.get ? Ts : {
            enumerable: !0,
            get: function() {
              return ss[fs]
            }
          })
        }
      })), Qs.default = ss, Object.freeze(Qs)
    }
    var Ds = ws(fs(10631));
    Qs.HTTP = class {
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = ss, this.headers = Qs
      }
      get(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", ss, Qs)
      }
      post(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", ss, Qs)
      }
      del(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", ss, Qs)
      }
      put(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", ss, Qs)
      }
      request(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return Ds[ss](this.client.getHttpEndpoint(Qs), this.getOptions(fs)).catch((ss => {
          var Qs;
          if (ss.aborted) throw new Ts.AbortError("Request aborted");
          const fs = ss.statusCode,
            ws = (null === (Qs = ss.data) || void 0 === Qs ? void 0 : Qs.error) || ss.statusMessage || ss.message;
          if (!fs && !ws) throw ss;
          throw new Ts.ServerError(fs, ws)
        }))
      }
      getOptions(ss) {
        return ss.headers = Object.assign({}, this.headers, ss.headers), this.authToken && (ss.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (ss.withCredentials = !0), ss
      }
    }
  },
  10589: (ss, Qs) => {
    var fs, Ts;
    Qs.Protocol = void 0, (fs = Qs.Protocol || (Qs.Protocol = {}))[fs.HANDSHAKE = 9] = "HANDSHAKE", fs[fs.JOIN_ROOM = 10] = "JOIN_ROOM", fs[fs.ERROR = 11] = "ERROR", fs[fs.LEAVE_ROOM = 12] = "LEAVE_ROOM", fs[fs.ROOM_DATA = 13] = "ROOM_DATA", fs[fs.ROOM_STATE = 14] = "ROOM_STATE", fs[fs.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", fs[fs.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", fs[fs.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", Qs.ErrorCode = void 0, (Ts = Qs.ErrorCode || (Qs.ErrorCode = {}))[Ts.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", Ts[Ts.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", Ts[Ts.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", Ts[Ts.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", Ts[Ts.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", Ts[Ts.AUTH_FAILED = 4215] = "AUTH_FAILED", Ts[Ts.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  10557: (ss, Qs, fs) => {
    var Ts = fs(10563),
      ws = fs(10589),
      Ds = fs(10592),
      Ks = fs(10600),
      ls = fs(10607),
      Fs = fs(10573),
      vs = fs(10615),
      Us = fs(10549),
      Hs = fs(10621);
    class as {
      constructor(ss, Qs) {
        this.onStateChange = ls.createSignal(), this.onError = ls.createSignal(), this.wG = ls.createSignal(), this.onJoin = ls.createSignal(), this.hasJoined = !1, this.onMessageHandlers = Ks.createNanoEvents(), this.roomId = null, this.name = ss, this.packr = new Hs.Packr, this.packr.encode(void 0), Qs && (this.lN = new(Ds.getSerializer("schema")), this.rootSchema = Qs, this.lN.state = new Qs), this.onError(((ss, Qs) => {
          var fs;
          return null === (fs = console.warn) || void 0 === fs ? void 0 : fs.call(console, `colyseus.js - onError => (${ss}) ${Qs}`)
        })), this.wG((() => this.IM()))
      }
      connect(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          ws = arguments.length > 3 ? arguments[3] : void 0,
          Ds = arguments.length > 4 ? arguments[4] : void 0;
        const Ks = new Ts.Connection(ws.protocol);
        if (fs.connection = Ks, Ks.events.onmessage = as.prototype.onMessageCallback.bind(fs), Ks.events.onclose = function(ss) {
            var Ts;
            if (!fs.hasJoined) return null === (Ts = console.warn) || void 0 === Ts || Ts.call(console, `Room connection was closed unexpectedly (${ss.code}): ${ss.reason}`), void fs.onError.invoke(ss.code, ss.reason);
            ss.code === Us.CloseCode.DEVMODE_RESTART && Qs ? Qs() : (fs.wG.invoke(ss.code, ss.reason), fs.destroy())
          }, Ks.events.onerror = function(ss) {
            var Qs;
            null === (Qs = console.warn) || void 0 === Qs || Qs.call(console, `Room, onError (${ss.code}): ${ss.reason}`), fs.onError.invoke(ss.code, ss.reason)
          }, "h3" === ws.protocol) {
          const Qs = new URL(ss);
          Ks.connect(Qs.origin, ws)
        } else Ks.connect(ss, Ds)
      }
      leave() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((Qs => {
          this.wG((ss => Qs(ss))), this.connection ? ss ? (this.packr.buffer[0] = ws.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.wG.invoke(Us.CloseCode.CONSENTED)
        }))
      }
      uM(ss, Qs) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(ss), Qs)
      }
      send(ss, Qs) {
        const fs = {
          offset: 1
        };
        this.packr.buffer[0] = ws.Protocol.ROOM_DATA, "string" === typeof ss ? Fs.encode.string(this.packr.buffer, ss, fs) : Fs.encode.number(this.packr.buffer, ss, fs), this.packr.position = 0;
        const Ts = void 0 !== Qs ? this.packr.pack(Qs, 2048 + fs.offset) : this.packr.buffer.subarray(0, fs.offset);
        this.connection.send(Ts)
      }
      sendUnreliable(ss, Qs) {
        const fs = {
          offset: 1
        };
        this.packr.buffer[0] = ws.Protocol.ROOM_DATA, "string" === typeof ss ? Fs.encode.string(this.packr.buffer, ss, fs) : Fs.encode.number(this.packr.buffer, ss, fs), this.packr.position = 0;
        const Ts = void 0 !== Qs ? this.packr.pack(Qs, 2048 + fs.offset) : this.packr.buffer.subarray(0, fs.offset);
        this.connection.sendUnreliable(Ts)
      }
      fC(ss, Qs) {
        const fs = {
          offset: 1
        };
        if (this.packr.buffer[0] = ws.Protocol.ROOM_DATA_BYTES, "string" === typeof ss ? Fs.encode.string(this.packr.buffer, ss, fs) : Fs.encode.number(this.packr.buffer, ss, fs), Qs.byteLength + fs.offset > this.packr.buffer.byteLength) {
          const ss = new Uint8Array(fs.offset + Qs.byteLength);
          ss.set(this.packr.buffer), this.packr.useBuffer(ss)
        }
        this.packr.buffer.set(Qs, fs.offset), this.connection.send(this.packr.buffer.subarray(0, fs.offset + Qs.byteLength))
      }
      get state() {
        return this.lN.getState()
      }
      IM() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.wG.clear(), this.onMessageHandlers.events = {}, this.lN instanceof vs.Fq && (this.lN.lH.root.callbacks = {})
      }
      onMessageCallback(ss) {
        const Qs = new Uint8Array(ss.data),
          fs = {
            offset: 1
          },
          Ts = Qs[0];
        if (Ts === ws.Protocol.JOIN_ROOM) {
          const ss = Fs.decode.utf8Read(Qs, fs, Qs[fs.offset++]);
          if (this.serializerId = Fs.decode.utf8Read(Qs, fs, Qs[fs.offset++]), !this.lN) {
            const ss = Ds.getSerializer(this.serializerId);
            this.lN = new ss
          }
          Qs.byteLength > fs.offset && this.lN.handshake && this.lN.handshake(Qs, fs), this.reconnectionToken = `${this.roomId}:${ss}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = ws.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (Ts === ws.Protocol.ERROR) {
          const ss = Fs.decode.number(Qs, fs),
            Ts = Fs.decode.string(Qs, fs);
          this.onError.invoke(ss, Ts)
        } else if (Ts === ws.Protocol.LEAVE_ROOM) this.leave();
        else if (Ts === ws.Protocol.ROOM_STATE) this.lN.setState(Qs, fs), this.onStateChange.invoke(this.lN.getState());
        else if (Ts === ws.Protocol.ROOM_STATE_PATCH) this.lN.patch(Qs, fs), this.onStateChange.invoke(this.lN.getState());
        else if (Ts === ws.Protocol.ROOM_DATA) {
          const ss = Fs.decode.stringCheck(Qs, fs) ? Fs.decode.string(Qs, fs) : Fs.decode.number(Qs, fs),
            Ts = Qs.byteLength > fs.offset ? Hs.unpack(Qs, {
              start: fs.offset
            }) : void 0;
          this.dispatchMessage(ss, Ts)
        } else if (Ts === ws.Protocol.ROOM_DATA_BYTES) {
          const ss = Fs.decode.stringCheck(Qs, fs) ? Fs.decode.string(Qs, fs) : Fs.decode.number(Qs, fs);
          this.dispatchMessage(ss, Qs.subarray(fs.offset))
        }
      }
      dispatchMessage(ss, Qs) {
        var fs;
        const Ts = this.getMessageHandlerKey(ss);
        this.onMessageHandlers.events[Ts] ? this.onMessageHandlers.emit(Ts, Qs) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", ss, Qs) : null === (fs = console.warn) || void 0 === fs || fs.call(console, `colyseus.js: onMessage() not registered for type '${ss}'.`)
      }
      destroy() {
        this.lN && this.lN.teardown()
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
    Qs.Ua = as
  },
  10636: (ss, Qs, fs) => {
    var Ts = fs(10547);
    let ws;

    function Ds() {
      if (!ws) try {
        ws = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (ss) {}
      return ws || "undefined" === typeof globalThis.indexedDB || (ws = new Ks), ws || (ws = {
        cache: {},
        setItem: function(ss, Qs) {
          this.cache[ss] = Qs
        },
        getItem: function(ss) {
          this.cache[ss]
        },
        removeItem: function(ss) {
          delete this.cache[ss]
        }
      }), ws
    }
    class Ks {
      constructor() {
        this.dbPromise = new Promise((ss => {
          const Qs = indexedDB.open("_colyseus_storage", 1);
          Qs.onupgradeneeded = () => Qs.result.createObjectStore("store"), Qs.onsuccess = () => ss(Qs.result)
        }))
      }
      tx(ss, Qs) {
        return Ts.__awaiter(this, void 0, void 0, (function*() {
          const fs = (yield this.dbPromise).transaction("store", ss).objectStore("store");
          return Qs(fs)
        }))
      }
      setItem(ss, Qs) {
        return this.tx("readwrite", (fs => fs.put(Qs, ss))).then()
      }
      getItem(ss) {
        return Ts.__awaiter(this, void 0, void 0, (function*() {
          const Qs = yield this.tx("readonly", (Qs => Qs.get(ss)));
          return new Promise((ss => {
            Qs.onsuccess = () => ss(Qs.result)
          }))
        }))
      }
      removeItem(ss) {
        return this.tx("readwrite", (Qs => Qs.delete(ss))).then()
      }
    }
    Qs.getItem = function(ss, Qs) {
      const fs = Ds().getItem(ss);
      "undefined" !== typeof Promise && fs instanceof Promise ? fs.then((ss => Qs(ss))) : Qs(fs)
    }, Qs.removeItem = function(ss) {
      Ds().removeItem(ss)
    }, Qs.setItem = function(ss, Qs) {
      Ds().setItem(ss, Qs)
    }
  },
  10600: (ss, Qs) => {
    Qs.createNanoEvents = () => ({
      emit(ss) {
        let Qs = this.events[ss] || [];
        for (var fs = arguments.length, Ts = new Array(fs > 1 ? fs - 1 : 0), ws = 1; ws < fs; ws++) Ts[ws - 1] = arguments[ws];
        for (let Ds = 0, Ks = Qs.length; Ds < Ks; Ds++) Qs[Ds](...Ts)
      },
      events: {},
      on(ss, Qs) {
        var fs;
        return (null === (fs = this.events[ss]) || void 0 === fs ? void 0 : fs.push(Qs)) || (this.events[ss] = [Qs]), () => {
          var fs;
          this.events[ss] = null === (fs = this.events[ss]) || void 0 === fs ? void 0 : fs.filter((ss => Qs !== ss))
        }
      }
    })
  },
  10607: (ss, Qs) => {
    class fs {
      constructor() {
        this.handlers = []
      }
      register(ss) {
        return this.handlers.push(ss), this
      }
      invoke() {
        for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
        this.handlers.forEach((ss => ss.apply(this, Qs)))
      }
      invokeAsync() {
        for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
        return Promise.all(this.handlers.map((ss => ss.apply(this, Qs))))
      }
      remove(ss) {
        const Qs = this.handlers.indexOf(ss);
        this.handlers[Qs] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    Qs.EventEmitter = fs, Qs.createSignal = function() {
      const ss = new fs;

      function Qs(Qs) {
        return ss.register(Qs, null === this)
      }
      return Qs.once = Qs => {
        const fs = function() {
          for (var Ts = arguments.length, ws = new Array(Ts), Ds = 0; Ds < Ts; Ds++) ws[Ds] = arguments[Ds];
          Qs.apply(this, ws), ss.remove(fs)
        };
        ss.register(fs)
      }, Qs.remove = Qs => ss.remove(Qs), Qs.invoke = function() {
        return ss.invoke(...arguments)
      }, Qs.invokeAsync = function() {
        return ss.invokeAsync(...arguments)
      }, Qs.clear = () => ss.clear(), Qs
    }
  },
  10549: (ss, Qs) => {
    var fs;
    Qs.CloseCode = void 0, (fs = Qs.CloseCode || (Qs.CloseCode = {}))[fs.CONSENTED = 4e3] = "CONSENTED", fs[fs.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class Ts extends Error {
      constructor(ss, Qs) {
        super(Qs), this.name = "ServerError", this.code = ss
      }
    }
    class ws extends Error {
      constructor(ss) {
        super(ss), this.name = "AbortError"
      }
    }
    Qs.AbortError = ws, Qs.ServerError = Ts
  },
  10530: (ss, Qs, fs) => {
    fs(10536);
    var Ts = fs(10539),
      ws = fs(10589),
      Ds = fs(10557),
      Ks = fs(10633),
      ls = fs(10549),
      Fs = fs(10615),
      vs = fs(10646),
      Us = fs(10592);
    Us.registerSerializer("schema", Fs.Fq), Us.registerSerializer("none", vs.NoneSerializer), Qs.Client = Ts.Client, Qs.MatchMakeError = Ts.MatchMakeError, Object.defineProperty(Qs, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return ws.ErrorCode
      }
    }), Object.defineProperty(Qs, "Protocol", {
      enumerable: !0,
      get: function() {
        return ws.Protocol
      }
    }), Qs.Ua = Ds.Ua, Qs.Auth = Ks.Auth, Qs.ServerError = ls.ServerError, Qs.Fq = Fs.Fq, Qs.getStateCallbacks = Fs.getStateCallbacks, Qs.registerSerializer = Us.registerSerializer
  },
  10536: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = ss => null !== ss && "object" === typeof ss && ss.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  10646: (ss, Qs) => {
    Qs.NoneSerializer = class {
      setState(ss) {}
      getState() {
        return null
      }
      patch(ss) {}
      teardown() {}
      handshake(ss) {}
    }
  },
  10615: (ss, Qs, fs) => {
    var Ts = fs(10573);
    Qs.Fq = class {
      setState(ss, Qs) {
        this.lH.decode(ss, Qs)
      }
      getState() {
        return this.state
      }
      patch(ss, Qs) {
        return this.lH.decode(ss, Qs)
      }
      teardown() {
        this.lH.root.clearRefs()
      }
      handshake(ss, Qs) {
        this.state ? (Ts.Reflection.decode(ss, Qs), this.lH = new Ts.Decoder(this.state)) : (this.lH = Ts.Reflection.decode(ss, Qs), this.state = this.lH.state)
      }
    }, Qs.getStateCallbacks = function(ss) {
      try {
        return Ts.getDecoderStateCallbacks(ss.lN.lH)
      } catch (Qs) {
        return
      }
    }
  },
  10592: (ss, Qs) => {
    const fs = {};
    Qs.getSerializer = function(ss) {
      const Qs = fs[ss];
      if (!Qs) throw new Error("missing serializer: " + ss);
      return Qs
    }, Qs.registerSerializer = function(ss, Qs) {
      fs[ss] = Qs
    }
  },
  10565: (ss, Qs, fs) => {
    var Ts = fs(10547),
      ws = fs(10573);
    Qs.H3TransportTransport = class {
      constructor(ss) {
        this.events = ss, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const fs = Qs.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(Qs.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(ss, fs), this.wt.ready.then((ss => {
          console.log("WebTransport ready!", ss), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((ss => {
            this.reader = ss.value.readable.getReader(), this.writer = ss.value.writable.getWriter(), this.sendSeatReservation(Qs.room.roomId, Qs.sessionId, Qs.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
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
        const Qs = ws.encode.number(this.lengthPrefixBuffer, ss.length, {
            offset: 0
          }),
          fs = new Uint8Array(Qs + ss.length);
        fs.set(this.lengthPrefixBuffer.subarray(0, Qs), 0), fs.set(ss, Qs), this.writer.write(fs)
      }
      sendUnreliable(ss) {
        const Qs = ws.encode.number(this.lengthPrefixBuffer, ss.length, {
            offset: 0
          }),
          fs = new Uint8Array(Qs + ss.length);
        fs.set(this.lengthPrefixBuffer.subarray(0, Qs), 0), fs.set(ss, Qs), this.unreliableWriter.write(fs)
      }
      close(ss, Qs) {
        try {
          this.wt.close({
            closeCode: ss,
            reason: Qs
          })
        } catch (fs) {
          console.error(fs)
        }
      }
      readIncomingData() {
        return Ts.__awaiter(this, void 0, void 0, (function*() {
          let ss;
          for (; this.isOpen;) {
            try {
              ss = yield this.reader.read();
              const Qs = ss.value,
                fs = {
                  offset: 0
                };
              do {
                const ss = ws.decode.number(Qs, fs);
                this.events.onmessage({
                  data: Qs.subarray(fs.offset, fs.offset + ss)
                }), fs.offset += ss
              } while (fs.offset < Qs.length)
            } catch (Qs) {
              -1 === Qs.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", Qs);
              break
            }
            if (ss.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return Ts.__awaiter(this, void 0, void 0, (function*() {
          let ss;
          for (; this.isOpen;) {
            try {
              ss = yield this.unreliableReader.read();
              const Qs = ss.value,
                fs = {
                  offset: 0
                };
              do {
                const ss = ws.decode.number(Qs, fs);
                this.events.onmessage({
                  data: Qs.subarray(fs.offset, fs.offset + ss)
                }), fs.offset += ss
              } while (fs.offset < Qs.length)
            } catch (Qs) {
              -1 === Qs.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", Qs);
              break
            }
            if (ss.done) break
          }
        }))
      }
      sendSeatReservation(ss, Qs, fs) {
        const Ts = {
            offset: 0
          },
          Ds = [];
        ws.encode.string(Ds, ss, Ts), ws.encode.string(Ds, Qs, Ts), fs && ws.encode.string(Ds, fs, Ts), this.writer.write(new Uint8Array(Ds).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  10577: (ss, Qs, fs) => {
    var Ts = fs(10584);
    const ws = globalThis.WebSocket || Ts;
    Qs.WebSocketTransport = class {
      constructor(ss) {
        this.events = ss
      }
      send(ss) {
        this.ws.send(ss)
      }
      sendUnreliable(ss) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(ss, Qs) {
        try {
          this.ws = new ws(ss, {
            headers: Qs,
            protocols: this.protocols
          })
        } catch (fs) {
          this.ws = new ws(ss, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(ss, Qs) {
        this.ws.close(ss, Qs)
      }
      get isOpen() {
        return this.ws.readyState === ws.OPEN
      }
    }
  },
  10584: ss => {
    ss.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  10631: (ss, Qs, fs) => {
    function Ts(ss, Qs) {
      Qs.headers = ss.headers || {}, Qs.statusMessage = ss.statusText, Qs.statusCode = ss.status, Qs.data = ss.response
    }

    function ws(ss, Qs, fs) {
      return new Promise((function(ws, Ds) {
        fs = fs || {};
        var Ks, ls, Fs, vs = new XMLHttpRequest,
          Us = fs.body,
          Hs = fs.headers || {};
        for (Ks in fs.timeout && (vs.timeout = fs.timeout), vs.ontimeout = vs.onerror = function(ss) {
            ss.timeout = "timeout" == ss.type, Ds(ss)
          }, vs.onabort = function(ss) {
            ss.aborted = !0, Ds(ss)
          }, vs.open(ss, Qs.href || Qs), vs.onload = function() {
            for (Fs = vs.getAllResponseHeaders().trim().split(/[\r\n]+/), Ts(vs, vs); ls = Fs.shift();) ls = ls.split(": "), vs.headers[ls.shift().toLowerCase()] = ls.join(": ");
            if ((ls = vs.headers["content-type"]) && ~ls.indexOf("application/json")) try {
              vs.data = JSON.parse(vs.data, fs.reviver)
            } catch (ss) {
              return Ts(vs, ss), Ds(ss)
            }(vs.status >= 400 ? Ds : ws)(vs)
          }, typeof FormData < "u" && Us instanceof FormData || Us && "object" == typeof Us && (Hs["content-type"] = "application/json", Us = JSON.stringify(Us)), vs.withCredentials = !!fs.withCredentials, Hs) vs.setRequestHeader(Ks, Hs[Ks]);
        vs.send(Us), fs.signal && fs.signal.addEventListener("abort", (function() {
          vs.abort()
        }))
      }))
    }
    fs.r(Qs), fs.d(Qs, {
      del: () => Fs,
      get: () => Ds,
      patch: () => ls,
      post: () => Ks,
      put: () => vs,
      send: () => ws
    });
    var Ds = ws.bind(ws, "GET"),
      Ks = ws.bind(ws, "POST"),
      ls = ws.bind(ws, "PATCH"),
      Fs = ws.bind(ws, "DELETE"),
      vs = ws.bind(ws, "PUT")
  },
  10621: (ss, Qs, fs) => {
    var Ts, ws, Ds;
    fs.r(Qs), fs.d(Qs, {
      ALWAYS: () => XQ,
      C1: () => cs,
      DECIMAL_FIT: () => PQ,
      DECIMAL_ROUND: () => RQ,
      Decoder: () => UQ,
      Encoder: () => bQ,
      FLOAT32_OPTIONS: () => AQ,
      NEVER: () => WQ,
      Packr: () => pQ,
      RESERVE_START_SPACE: () => sf,
      RESET_BUFFER_MODE: () => SQ,
      REUSE_BUFFER_MODE: () => oQ,
      Unpackr: () => Ls,
      addExtension: () => VQ,
      clearSource: () => FQ,
      decode: () => OQ,
      decodeIter: () => Qf,
      encode: () => gQ,
      encodeIter: () => ff,
      isNativeAccelerationEnabled: () => Es,
      mapsAsObjects: () => wf,
      pack: () => YQ,
      roundFloat32: () => cQ,
      unpack: () => aQ,
      unpackMultiple: () => BQ,
      useRecords: () => Tf
    });
    try {
      Ts = new TextDecoder
    } catch (Df) {}
    var Ks = 0;
    const ls = [];
    var Fs, vs, Us, Hs, as, Bs = ls,
      Os = 0,
      As = {},
      Ms = 0,
      ys = 0,
      es = [],
      ns = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class Ns {}
    const cs = new Ns;
    cs.name = "MessagePack 0xC1";
    var Gs, Cs, ks, hs = !1,
      Zs = 2;
    try {
      new Function("")
    } catch (Df) {
      Zs = 1 / 0
    }
    class Ls {
      constructor(ss) {
        ss && (!1 === ss.useRecords && void 0 === ss.mapsAsObjects && (ss.mapsAsObjects = !0), ss.sequential && !1 !== ss.trusted && (ss.trusted = !0, ss.structures || 0 == ss.useRecords || (ss.structures = [], ss.maxSharedStructures || (ss.maxSharedStructures = 0))), ss.structures ? ss.structures.sharedLength = ss.structures.length : ss.getStructures && ((ss.structures = []).uninitialized = !0, ss.structures.sharedLength = 0), ss.int64AsNumber && (ss.int64AsType = "number")), Object.assign(this, ss)
      }
      unpack(ss, Qs) {
        if (ws) return lQ((() => (FQ(), this ? this.unpack(ss, Qs) : Ls.prototype.unpack.call(ns, ss, Qs))));
        ss.buffer || ss.constructor !== ArrayBuffer || (ss = "undefined" !== typeof Buffer ? Buffer.from(ss) : new Uint8Array(ss)), "object" === typeof Qs ? (Ds = Qs.end || ss.length, Ks = Qs.start || 0) : (Ks = 0, Ds = Qs > -1 ? Qs : ss.length), Os = 0, ys = 0, vs = null, Bs = ls, Us = null, ws = ss;
        try {
          as = ss.dataView || (ss.dataView = new DataView(ss.buffer, ss.byteOffset, ss.byteLength))
        } catch (Df) {
          if (ws = null, ss instanceof Uint8Array) throw Df;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (ss && "object" == typeof ss ? ss.constructor.name : typeof ss))
        }
        if (this instanceof Ls) {
          if (As = this, this.structures) return Fs = this.structures, ds(Qs);
          (!Fs || Fs.length > 0) && (Fs = [])
        } else As = ns, (!Fs || Fs.length > 0) && (Fs = []);
        return ds(Qs)
      }
      unpackMultiple(ss, Qs) {
        let fs, Ts = 0;
        try {
          hs = !0;
          let ws = ss.length,
            Ds = this ? this.unpack(ss, ws) : HQ.unpack(ss, ws);
          if (!Qs) {
            for (fs = [Ds]; Ks < ws;) Ts = Ks, fs.push(ds());
            return fs
          }
          if (!1 === Qs(Ds, Ts, Ks)) return;
          for (; Ks < ws;)
            if (Ts = Ks, !1 === Qs(ds(), Ts, Ks)) return
        } catch (Df) {
          throw Df.lastPosition = Ts, Df.values = fs, Df
        } finally {
          hs = !1, FQ()
        }
      }
      _mergeStructures(ss, Qs) {
        Cs && (ss = Cs.call(this, ss)), ss = ss || [], Object.isFrozen(ss) && (ss = ss.map((ss => ss.slice(0))));
        for (let fs = 0, Ts = ss.length; fs < Ts; fs++) {
          let Qs = ss[fs];
          Qs && (Qs.isShared = !0, fs >= 32 && (Qs.highByte = fs - 32 >> 5))
        }
        ss.sharedLength = ss.length;
        for (let fs in Qs || [])
          if (fs >= 0) {
            let Ts = ss[fs],
              ws = Qs[fs];
            ws && (Ts && ((ss.restoreStructures || (ss.restoreStructures = []))[fs] = Ts), ss[fs] = ws)
          } return this.structures = ss
      }
      decode(ss, Qs) {
        return this.unpack(ss, Qs)
      }
    }

    function ds(ss) {
      try {
        if (!As.trusted && !hs) {
          let ss = Fs.sharedLength || 0;
          ss < Fs.length && (Fs.length = ss)
        }
        let Qs;
        if (As.randomAccessStructure && ws[Ks] < 64 && ws[Ks] >= 32 && Gs ? (Qs = Gs(ws, Ks, Ds, As), ws = null, ss && ss.lazy || !Qs || (Qs = Qs.toJSON()), Ks = Ds) : Qs = rs(), Us && (Ks = Us.postBundlePosition, Us = null), hs && (Fs.restoreStructures = null), Ks == Ds) Fs && Fs.restoreStructures && ts(), Fs = null, ws = null, Hs && (Hs = null);
        else {
          if (Ks > Ds) throw new Error("Unexpected end of MessagePack data");
          if (!hs) {
            let ss;
            try {
              ss = JSON.stringify(Qs, ((ss, Qs) => "bigint" === typeof Qs ? `${Qs}n` : Qs)).slice(0, 100)
            } catch (Df) {
              ss = "(JSON view not available " + Df + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + ss)
          }
        }
        return Qs
      } catch (Df) {
        throw Fs && Fs.restoreStructures && ts(), FQ(), (Df instanceof RangeError || Df.message.startsWith("Unexpected end of buffer") || Ks > Ds) && (Df.incomplete = !0), Df
      }
    }

    function ts() {
      for (let ss in Fs.restoreStructures) Fs[ss] = Fs.restoreStructures[ss];
      Fs.restoreStructures = null
    }

    function rs() {
      let ss = ws[Ks++];
      if (ss < 160) {
        if (ss < 128) {
          if (ss < 64) return ss;
          {
            let Qs = Fs[63 & ss] || As.getStructures && xs()[63 & ss];
            return Qs ? (Qs.read || (Qs.read = Is(Qs, 63 & ss)), Qs.read()) : ss
          }
        }
        if (ss < 144) {
          if (ss -= 128, As.mapsAsObjects) {
            let Qs = {};
            for (let fs = 0; fs < ss; fs++) {
              let ss = sQ();
              "__proto__" === ss && (ss = "__proto_"), Qs[ss] = rs()
            }
            return Qs
          } {
            let Qs = new Map;
            for (let fs = 0; fs < ss; fs++) Qs.set(rs(), rs());
            return Qs
          }
        } {
          ss -= 144;
          let Qs = new Array(ss);
          for (let fs = 0; fs < ss; fs++) Qs[fs] = rs();
          return As.freezeData ? Object.freeze(Qs) : Qs
        }
      }
      if (ss < 192) {
        let Qs = ss - 160;
        if (ys >= Ks) return vs.slice(Ks - Ms, (Ks += Qs) - Ms);
        if (0 == ys && Ds < 140) {
          let ss = Qs < 16 ? Xs(Qs) : Ws(Qs);
          if (null != ss) return ss
        }
        return qs(Qs)
      } {
        let Qs;
        switch (ss) {
          case 192:
            return null;
          case 193:
            return Us ? (Qs = rs(), Qs > 0 ? Us[1].slice(Us.position1, Us.position1 += Qs) : Us[0].slice(Us.position0, Us.position0 -= Qs)) : cs;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (Qs = ws[Ks++], void 0 === Qs) throw new Error("Unexpected end of buffer");
            return Ps(Qs);
          case 197:
            return Qs = as.getUint16(Ks), Ks += 2, Ps(Qs);
          case 198:
            return Qs = as.getUint32(Ks), Ks += 4, Ps(Qs);
          case 199:
            return os(ws[Ks++]);
          case 200:
            return Qs = as.getUint16(Ks), Ks += 2, os(Qs);
          case 201:
            return Qs = as.getUint32(Ks), Ks += 4, os(Qs);
          case 202:
            if (Qs = as.getFloat32(Ks), As.useFloat32 > 2) {
              let ss = vQ[(127 & ws[Ks]) << 1 | ws[Ks + 1] >> 7];
              return Ks += 4, (ss * Qs + (Qs > 0 ? .5 : -.5) | 0) / ss
            }
            return Ks += 4, Qs;
          case 203:
            return Qs = as.getFloat64(Ks), Ks += 8, Qs;
          case 204:
            return ws[Ks++];
          case 205:
            return Qs = as.getUint16(Ks), Ks += 2, Qs;
          case 206:
            return Qs = as.getUint32(Ks), Ks += 4, Qs;
          case 207:
            return "number" === As.int64AsType ? (Qs = 4294967296 * as.getUint32(Ks), Qs += as.getUint32(Ks + 4)) : "string" === As.int64AsType ? Qs = as.getBigUint64(Ks).toString() : "auto" === As.int64AsType ? (Qs = as.getBigUint64(Ks), Qs <= BigInt(2) << BigInt(52) && (Qs = Number(Qs))) : Qs = as.getBigUint64(Ks), Ks += 8, Qs;
          case 208:
            return as.getInt8(Ks++);
          case 209:
            return Qs = as.getInt16(Ks), Ks += 2, Qs;
          case 210:
            return Qs = as.getInt32(Ks), Ks += 4, Qs;
          case 211:
            return "number" === As.int64AsType ? (Qs = 4294967296 * as.getInt32(Ks), Qs += as.getUint32(Ks + 4)) : "string" === As.int64AsType ? Qs = as.getBigInt64(Ks).toString() : "auto" === As.int64AsType ? (Qs = as.getBigInt64(Ks), Qs >= BigInt(-2) << BigInt(52) && Qs <= BigInt(2) << BigInt(52) && (Qs = Number(Qs))) : Qs = as.getBigInt64(Ks), Ks += 8, Qs;
          case 212:
            if (Qs = ws[Ks++], 114 == Qs) return fQ(63 & ws[Ks++]);
            {
              let ss = es[Qs];
              if (ss) return ss.read ? (Ks++, ss.read(rs())) : ss.noBuffer ? (Ks++, ss()) : ss(ws.subarray(Ks, ++Ks));
              throw new Error("Unknown extension " + Qs)
            }
          case 213:
            return Qs = ws[Ks], 114 == Qs ? (Ks++, fQ(63 & ws[Ks++], ws[Ks++])) : os(2);
          case 214:
            return os(4);
          case 215:
            return os(8);
          case 216:
            return os(16);
          case 217:
            return Qs = ws[Ks++], ys >= Ks ? vs.slice(Ks - Ms, (Ks += Qs) - Ms) : ms(Qs);
          case 218:
            return Qs = as.getUint16(Ks), ys >= (Ks += 2) ? vs.slice(Ks - Ms, (Ks += Qs) - Ms) : is(Qs);
          case 219:
            return Qs = as.getUint32(Ks), ys >= (Ks += 4) ? vs.slice(Ks - Ms, (Ks += Qs) - Ms) : Vs(Qs);
          case 220:
            return Qs = as.getUint16(Ks), Ks += 2, Ys(Qs);
          case 221:
            return Qs = as.getUint32(Ks), Ks += 4, Ys(Qs);
          case 222:
            return Qs = as.getUint16(Ks), Ks += 2, gs(Qs);
          case 223:
            return Qs = as.getUint32(Ks), Ks += 4, gs(Qs);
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
    const us = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function Is(ss, Qs) {
      function fs() {
        if (fs.count++ > Zs) {
          let fs = ss.read = new Function("r", "return function(){return " + (As.freezeData ? "Object.freeze" : "") + "({" + ss.map((ss => "__proto__" === ss ? "__proto_:r()" : us.test(ss) ? ss + ":r()" : "[" + JSON.stringify(ss) + "]:r()")).join(",") + "})}")(rs);
          return 0 === ss.highByte && (ss.read = ps(Qs, ss.read)), fs()
        }
        let Ts = {};
        for (let Qs = 0, fs = ss.length; Qs < fs; Qs++) {
          let fs = ss[Qs];
          "__proto__" === fs && (fs = "__proto_"), Ts[fs] = rs()
        }
        return As.freezeData ? Object.freeze(Ts) : Ts
      }
      return fs.count = 0, 0 === ss.highByte ? ps(Qs, fs) : fs
    }
    const ps = (ss, Qs) => function() {
      let fs = ws[Ks++];
      if (0 === fs) return Qs();
      let Ts = ss < 32 ? -(ss + (fs << 5)) : ss + (fs << 5),
        Ds = Fs[Ts] || xs()[Ts];
      if (!Ds) throw new Error("Record id is not defined for " + Ts);
      return Ds.read || (Ds.read = Is(Ds, ss)), Ds.read()
    };

    function xs() {
      let ss = lQ((() => (ws = null, As.getStructures())));
      return Fs = As._mergeStructures(ss, Fs)
    }
    var qs = zs,
      ms = zs,
      is = zs,
      Vs = zs;
    let Es = !1;

    function zs(ss) {
      let Qs;
      if (ss < 16 && (Qs = Xs(ss))) return Qs;
      if (ss > 64 && Ts) return Ts.decode(ws.subarray(Ks, Ks += ss));
      const fs = Ks + ss,
        Ds = [];
      for (Qs = ""; Ks < fs;) {
        const ss = ws[Ks++];
        if (0 === (128 & ss)) Ds.push(ss);
        else if (192 === (224 & ss)) {
          const Qs = 63 & ws[Ks++];
          Ds.push((31 & ss) << 6 | Qs)
        } else if (224 === (240 & ss)) {
          const Qs = 63 & ws[Ks++],
            fs = 63 & ws[Ks++];
          Ds.push((31 & ss) << 12 | Qs << 6 | fs)
        } else if (240 === (248 & ss)) {
          let Qs = (7 & ss) << 18 | (63 & ws[Ks++]) << 12 | (63 & ws[Ks++]) << 6 | 63 & ws[Ks++];
          Qs > 65535 && (Qs -= 65536, Ds.push(Qs >>> 10 & 1023 | 55296), Qs = 56320 | 1023 & Qs), Ds.push(Qs)
        } else Ds.push(ss);
        Ds.length >= 4096 && (Qs += bs.apply(String, Ds), Ds.length = 0)
      }
      return Ds.length > 0 && (Qs += bs.apply(String, Ds)), Qs
    }

    function Ys(ss) {
      let Qs = new Array(ss);
      for (let fs = 0; fs < ss; fs++) Qs[fs] = rs();
      return As.freezeData ? Object.freeze(Qs) : Qs
    }

    function gs(ss) {
      if (As.mapsAsObjects) {
        let Qs = {};
        for (let fs = 0; fs < ss; fs++) {
          let ss = sQ();
          "__proto__" === ss && (ss = "__proto_"), Qs[ss] = rs()
        }
        return Qs
      } {
        let Qs = new Map;
        for (let fs = 0; fs < ss; fs++) Qs.set(rs(), rs());
        return Qs
      }
    }
    var bs = String.fromCharCode;

    function Ws(ss) {
      let Qs = Ks,
        fs = new Array(ss);
      for (let Ts = 0; Ts < ss; Ts++) {
        const ss = ws[Ks++];
        if ((128 & ss) > 0) return void(Ks = Qs);
        fs[Ts] = ss
      }
      return bs.apply(String, fs)
    }

    function Xs(ss) {
      if (ss < 4) {
        if (ss < 2) {
          if (0 === ss) return "";
          {
            let ss = ws[Ks++];
            return (128 & ss) > 1 ? void(Ks -= 1) : bs(ss)
          }
        } {
          let Qs = ws[Ks++],
            fs = ws[Ks++];
          if ((128 & Qs) > 0 || (128 & fs) > 0) return void(Ks -= 2);
          if (ss < 3) return bs(Qs, fs);
          let Ts = ws[Ks++];
          return (128 & Ts) > 0 ? void(Ks -= 3) : bs(Qs, fs, Ts)
        }
      } {
        let Qs = ws[Ks++],
          fs = ws[Ks++],
          Ts = ws[Ks++],
          Ds = ws[Ks++];
        if ((128 & Qs) > 0 || (128 & fs) > 0 || (128 & Ts) > 0 || (128 & Ds) > 0) return void(Ks -= 4);
        if (ss < 6) {
          if (4 === ss) return bs(Qs, fs, Ts, Ds);
          {
            let ss = ws[Ks++];
            return (128 & ss) > 0 ? void(Ks -= 5) : bs(Qs, fs, Ts, Ds, ss)
          }
        }
        if (ss < 8) {
          let ls = ws[Ks++],
            Fs = ws[Ks++];
          if ((128 & ls) > 0 || (128 & Fs) > 0) return void(Ks -= 6);
          if (ss < 7) return bs(Qs, fs, Ts, Ds, ls, Fs);
          let vs = ws[Ks++];
          return (128 & vs) > 0 ? void(Ks -= 7) : bs(Qs, fs, Ts, Ds, ls, Fs, vs)
        } {
          let ls = ws[Ks++],
            Fs = ws[Ks++],
            vs = ws[Ks++],
            Us = ws[Ks++];
          if ((128 & ls) > 0 || (128 & Fs) > 0 || (128 & vs) > 0 || (128 & Us) > 0) return void(Ks -= 8);
          if (ss < 10) {
            if (8 === ss) return bs(Qs, fs, Ts, Ds, ls, Fs, vs, Us);
            {
              let ss = ws[Ks++];
              return (128 & ss) > 0 ? void(Ks -= 9) : bs(Qs, fs, Ts, Ds, ls, Fs, vs, Us, ss)
            }
          }
          if (ss < 12) {
            let Hs = ws[Ks++],
              as = ws[Ks++];
            if ((128 & Hs) > 0 || (128 & as) > 0) return void(Ks -= 10);
            if (ss < 11) return bs(Qs, fs, Ts, Ds, ls, Fs, vs, Us, Hs, as);
            let Bs = ws[Ks++];
            return (128 & Bs) > 0 ? void(Ks -= 11) : bs(Qs, fs, Ts, Ds, ls, Fs, vs, Us, Hs, as, Bs)
          } {
            let Hs = ws[Ks++],
              as = ws[Ks++],
              Bs = ws[Ks++],
              Os = ws[Ks++];
            if ((128 & Hs) > 0 || (128 & as) > 0 || (128 & Bs) > 0 || (128 & Os) > 0) return void(Ks -= 12);
            if (ss < 14) {
              if (12 === ss) return bs(Qs, fs, Ts, Ds, ls, Fs, vs, Us, Hs, as, Bs, Os);
              {
                let ss = ws[Ks++];
                return (128 & ss) > 0 ? void(Ks -= 13) : bs(Qs, fs, Ts, Ds, ls, Fs, vs, Us, Hs, as, Bs, Os, ss)
              }
            } {
              let As = ws[Ks++],
                Ms = ws[Ks++];
              if ((128 & As) > 0 || (128 & Ms) > 0) return void(Ks -= 14);
              if (ss < 15) return bs(Qs, fs, Ts, Ds, ls, Fs, vs, Us, Hs, as, Bs, Os, As, Ms);
              let ys = ws[Ks++];
              return (128 & ys) > 0 ? void(Ks -= 15) : bs(Qs, fs, Ts, Ds, ls, Fs, vs, Us, Hs, as, Bs, Os, As, Ms, ys)
            }
          }
        }
      }
    }

    function Rs() {
      let ss, Qs = ws[Ks++];
      if (Qs < 192) ss = Qs - 160;
      else switch (Qs) {
        case 217:
          ss = ws[Ks++];
          break;
        case 218:
          ss = as.getUint16(Ks), Ks += 2;
          break;
        case 219:
          ss = as.getUint32(Ks), Ks += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return zs(ss)
    }

    function Ps(ss) {
      return As.copyBuffers ? Uint8Array.prototype.slice.call(ws, Ks, Ks += ss) : ws.subarray(Ks, Ks += ss)
    }

    function os(ss) {
      let Qs = ws[Ks++];
      if (es[Qs]) {
        let fs;
        return es[Qs](ws.subarray(Ks, fs = Ks += ss), (ss => {
          Ks = ss;
          try {
            return rs()
          } finally {
            Ks = fs
          }
        }))
      }
      throw new Error("Unknown extension type " + Qs)
    }
    var Ss = new Array(4096);

    function sQ() {
      let ss = ws[Ks++];
      if (!(ss >= 160 && ss < 192)) return Ks--, QQ(rs());
      if (ss -= 160, ys >= Ks) return vs.slice(Ks - Ms, (Ks += ss) - Ms);
      if (!(0 == ys && Ds < 180)) return qs(ss);
      let Qs, fs = 4095 & (ss << 5 ^ (ss > 1 ? as.getUint16(Ks) : ss > 0 ? ws[Ks] : 0)),
        Ts = Ss[fs],
        ls = Ks,
        Fs = Ks + ss - 3,
        Us = 0;
      if (Ts && Ts.bytes == ss) {
        for (; ls < Fs;) {
          if (Qs = as.getUint32(ls), Qs != Ts[Us++]) {
            ls = 1879048192;
            break
          }
          ls += 4
        }
        for (Fs += 3; ls < Fs;)
          if (Qs = ws[ls++], Qs != Ts[Us++]) {
            ls = 1879048192;
            break
          } if (ls === Fs) return Ks = ls, Ts.string;
        Fs -= 3, ls = Ks
      }
      for (Ts = [], Ss[fs] = Ts, Ts.bytes = ss; ls < Fs;) Qs = as.getUint32(ls), Ts.push(Qs), ls += 4;
      for (Fs += 3; ls < Fs;) Qs = ws[ls++], Ts.push(Qs);
      let Hs = ss < 16 ? Xs(ss) : Ws(ss);
      return Ts.string = null != Hs ? Hs : qs(ss)
    }

    function QQ(ss) {
      if ("string" === typeof ss) return ss;
      if ("number" === typeof ss || "boolean" === typeof ss || "bigint" === typeof ss) return ss.toString();
      if (null == ss) return ss + "";
      if (As.allowArraysInMapKeys && Array.isArray(ss) && ss.flat().every((ss => ["string", "number", "boolean", "bigint"].includes(typeof ss)))) return ss.flat().toString();
      throw new Error("Invalid property type for record: " + typeof ss)
    }
    const fQ = (ss, Qs) => {
      let fs = rs().map(QQ),
        Ts = ss;
      void 0 !== Qs && (ss = ss < 32 ? -((Qs << 5) + ss) : (Qs << 5) + ss, fs.highByte = Qs);
      let ws = Fs[ss];
      return ws && (ws.isShared || hs) && ((Fs.restoreStructures || (Fs.restoreStructures = []))[ss] = ws), Fs[ss] = fs, fs.read = Is(fs, Ts), fs.read()
    };
    es[0] = () => {}, es[0].noBuffer = !0, es[66] = ss => {
      let Qs = ss.length,
        fs = BigInt(128 & ss[0] ? ss[0] - 256 : ss[0]);
      for (let Ts = 1; Ts < Qs; Ts++) fs <<= BigInt(8), fs += BigInt(ss[Ts]);
      return fs
    };
    let TQ = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    es[101] = () => {
      let ss = rs();
      return (TQ[ss[0]] || Error)(ss[1], {
        cause: ss[2]
      })
    }, es[105] = ss => {
      if (!1 === As.structuredClone) throw new Error("Structured clone extension is disabled");
      let Qs = as.getUint32(Ks - 4);
      Hs || (Hs = new Map);
      let fs, Ts = ws[Ks];
      fs = Ts >= 144 && Ts < 160 || 220 == Ts || 221 == Ts ? [] : {};
      let Ds = {
        target: fs
      };
      Hs.set(Qs, Ds);
      let ls = rs();
      return Ds.used ? Object.assign(fs, ls) : (Ds.target = ls, ls)
    }, es[112] = ss => {
      if (!1 === As.structuredClone) throw new Error("Structured clone extension is disabled");
      let Qs = as.getUint32(Ks - 4),
        fs = Hs.get(Qs);
      return fs.used = !0, fs.target
    }, es[115] = () => new Set(rs());
    const wQ = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((ss => ss + "Array"));
    let DQ = "object" === typeof globalThis ? globalThis : window;
    es[116] = ss => {
      let Qs = ss[0],
        fs = wQ[Qs];
      if (!fs) {
        if (16 === Qs) {
          let Qs = new ArrayBuffer(ss.length - 1);
          return new Uint8Array(Qs).set(ss.subarray(1)), Qs
        }
        throw new Error("Could not find typed array for code " + Qs)
      }
      return new DQ[fs](Uint8Array.prototype.slice.call(ss, 1).buffer)
    }, es[120] = () => {
      let ss = rs();
      return new RegExp(ss[0], ss[1])
    };
    const KQ = [];

    function lQ(ss) {
      ks && ks();
      let Qs = Ds,
        fs = Ks,
        Ts = Os,
        ls = Ms,
        es = ys,
        ns = vs,
        Ns = Bs,
        cs = Hs,
        Gs = Us,
        Cs = new Uint8Array(ws.slice(0, Ds)),
        Zs = Fs,
        Ls = Fs.slice(0, Fs.length),
        ds = As,
        ts = hs,
        rs = ss();
      return Ds = Qs, Ks = fs, Os = Ts, Ms = ls, ys = es, vs = ns, Bs = Ns, Hs = cs, Us = Gs, ws = Cs, hs = ts, (Fs = Zs).splice(0, Fs.length, ...Ls), As = ds, as = new DataView(ws.buffer, ws.byteOffset, ws.byteLength), rs
    }

    function FQ() {
      ws = null, Hs = null, Fs = null
    }
    es[98] = ss => {
      let Qs = (ss[0] << 24) + (ss[1] << 16) + (ss[2] << 8) + ss[3],
        fs = Ks;
      return Ks += Qs - ss.length, Us = KQ, (Us = [Rs(), Rs()]).position0 = 0, Us.position1 = 0, Us.postBundlePosition = Ks, Ks = fs, rs()
    }, es[255] = ss => 4 == ss.length ? new Date(1e3 * (16777216 * ss[0] + (ss[1] << 16) + (ss[2] << 8) + ss[3])) : 8 == ss.length ? new Date(((ss[0] << 22) + (ss[1] << 14) + (ss[2] << 6) + (ss[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & ss[3]) + 16777216 * ss[4] + (ss[5] << 16) + (ss[6] << 8) + ss[7])) : 12 == ss.length ? new Date(((ss[0] << 24) + (ss[1] << 16) + (ss[2] << 8) + ss[3]) / 1e6 + 1e3 * ((128 & ss[4] ? -281474976710656 : 0) + 1099511627776 * ss[6] + 4294967296 * ss[7] + 16777216 * ss[8] + (ss[9] << 16) + (ss[10] << 8) + ss[11])) : new Date("invalid");
    const vQ = new Array(147);
    for (let Kf = 0; Kf < 256; Kf++) vQ[Kf] = +("1e" + Math.floor(45.15 - .30103 * Kf));
    const UQ = Ls;
    var HQ = new Ls({
      useRecords: !1
    });
    const aQ = HQ.unpack,
      BQ = HQ.unpackMultiple,
      OQ = HQ.unpack,
      AQ = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let MQ, yQ, eQ, nQ = new Float32Array(1),
      NQ = new Uint8Array(nQ.buffer, 0, 4);

    function cQ(ss) {
      nQ[0] = ss;
      let Qs = vQ[(127 & NQ[3]) << 1 | NQ[2] >> 7];
      return (Qs * ss + (ss > 0 ? .5 : -.5) | 0) / Qs
    }
    try {
      MQ = new TextEncoder
    } catch (Df) {}
    const GQ = "undefined" !== typeof Buffer,
      jQ = GQ ? function(ss) {
        return Buffer.allocUnsafeSlow(ss)
      } : Uint8Array,
      CQ = GQ ? Buffer : Uint8Array,
      kQ = GQ ? 4294967296 : 2144337920;
    let hQ, ZQ, LQ, dQ, tQ, JQ = 0,
      rQ = null;
    const uQ = /[\u0080-\uFFFF]/,
      IQ = Symbol("record-id");
    class pQ extends Ls {
      constructor(ss) {
        let Qs, fs, Ts, ws;
        super(ss), this.offset = 0;
        let Ds = CQ.prototype.utf8Write ? function(ss, Qs) {
            return hQ.utf8Write(ss, Qs, hQ.byteLength - Qs)
          } : !(!MQ || !MQ.encodeInto) && function(ss, Qs) {
            return MQ.encodeInto(ss, hQ.subarray(Qs)).written
          },
          Ks = this;
        ss || (ss = {});
        let ls = ss && ss.sequential,
          Fs = ss.structures || ss.saveStructures,
          vs = ss.maxSharedStructures;
        if (null == vs && (vs = Fs ? 32 : 0), vs > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        ss.structuredClone && void 0 == ss.moreTypes && (this.moreTypes = !0);
        let Us = ss.maxOwnStructures;
        null == Us && (Us = Fs ? 32 : 64), this.structures || 0 == ss.useRecords || (this.structures = []);
        let Hs = vs > 32 || Us + vs > 64,
          as = vs + 64,
          Bs = vs + Us + 64;
        if (Bs > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let Os = [],
          As = 0,
          Ms = 0;
        this.pack = this.encode = function(ss, Ds) {
          if (hQ || (hQ = new jQ(8192), LQ = hQ.dataView || (hQ.dataView = new DataView(hQ.buffer, 0, 8192)), JQ = 0), dQ = hQ.length - 10, dQ - JQ < 2048 ? (hQ = new jQ(hQ.length), LQ = hQ.dataView || (hQ.dataView = new DataView(hQ.buffer, 0, hQ.length)), dQ = hQ.length - 10, JQ = 0) : JQ = JQ + 7 & 2147483640, Qs = JQ, Ds & sf && (JQ += 255 & Ds), ws = Ks.structuredClone ? new Map : null, Ks.bundleStrings && "string" !== typeof ss ? (rQ = [], rQ.size = 1 / 0) : rQ = null, Ts = Ks.structures, Ts) {
            Ts.uninitialized && (Ts = Ks._mergeStructures(Ks.getStructures()));
            let ss = Ts.sharedLength || 0;
            if (ss > vs) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + Ts.sharedLength);
            if (!Ts.transitions) {
              Ts.transitions = Object.create(null);
              for (let Qs = 0; Qs < ss; Qs++) {
                let ss = Ts[Qs];
                if (!ss) continue;
                let fs, ws = Ts.transitions;
                for (let Qs = 0, Ts = ss.length; Qs < Ts; Qs++) {
                  let Ts = ss[Qs];
                  fs = ws[Ts], fs || (fs = ws[Ts] = Object.create(null)), ws = fs
                }
                ws[IQ] = Qs + 64
              }
              this.lastNamedStructuresLength = ss
            }
            ls || (Ts.nextId = ss + 64)
          }
          let Fs;
          fs && (fs = !1);
          try {
            Ks.randomAccessStructure && ss && ss.constructor && ss.constructor === Object ? Ls(ss) : ns(ss);
            let fs = rQ;
            if (rQ && iQ(Qs, ns, 0), ws && ws.idsToInsert) {
              let ss = ws.idsToInsert.sort(((ss, Qs) => ss.offset > Qs.offset ? 1 : -1)),
                Ts = ss.length,
                Ds = -1;
              for (; fs && Ts > 0;) {
                let ws = ss[--Ts].offset + Qs;
                ws < fs.stringsPosition + Qs && -1 === Ds && (Ds = 0), ws > fs.position + Qs ? Ds >= 0 && (Ds += 6) : (Ds >= 0 && (LQ.setUint32(fs.position + Qs, LQ.getUint32(fs.position + Qs) + Ds), Ds = -1), fs = fs.previous, Ts++)
              }
              Ds >= 0 && fs && LQ.setUint32(fs.position + Qs, LQ.getUint32(fs.position + Qs) + Ds), JQ += 6 * ss.length, JQ > dQ && ks(JQ), Ks.offset = JQ;
              let ls = function(ss, Qs) {
                let fs, Ts = 6 * Qs.length,
                  ws = ss.length - Ts;
                for (; fs = Qs.pop();) {
                  let Qs = fs.offset,
                    Ds = fs.id;
                  ss.copyWithin(Qs + Ts, Qs, ws), Ts -= 6;
                  let Ks = Qs + Ts;
                  ss[Ks++] = 214, ss[Ks++] = 105, ss[Ks++] = Ds >> 24, ss[Ks++] = Ds >> 16 & 255, ss[Ks++] = Ds >> 8 & 255, ss[Ks++] = 255 & Ds, ws = Qs
                }
                return ss
              }(hQ.subarray(Qs, JQ), ss);
              return ws = null, ls
            }
            return Ks.offset = JQ, Ds & oQ ? (hQ.start = Qs, hQ.end = JQ, hQ) : hQ.subarray(Qs, JQ)
          } catch (Df) {
            throw Fs = Df, Df
          } finally {
            if (Ts && (ys(), fs && Ks.saveStructures)) {
              let fs = Ts.sharedLength || 0,
                ws = hQ.subarray(Qs, JQ),
                ls = EQ(Ts, Ks);
              if (!Fs) return !1 === Ks.saveStructures(ls, ls.isCompatible) ? Ks.pack(ss, Ds) : (Ks.lastNamedStructuresLength = fs, hQ.length > 1073741824 && (hQ = null), ws)
            }
            hQ.length > 1073741824 && (hQ = null), Ds & SQ && (JQ = Qs)
          }
        };
        const ys = () => {
            Ms < 10 && Ms++;
            let ss = Ts.sharedLength || 0;
            if (Ts.length > ss && !ls && (Ts.length = ss), As > 1e4) Ts.transitions = null, Ms = 0, As = 0, Os.length > 0 && (Os = []);
            else if (Os.length > 0 && !ls) {
              for (let ss = 0, Qs = Os.length; ss < Qs; ss++) Os[ss][IQ] = 0;
              Os = []
            }
          },
          es = ss => {
            var Qs = ss.length;
            Qs < 16 ? hQ[JQ++] = 144 | Qs : Qs < 65536 ? (hQ[JQ++] = 220, hQ[JQ++] = Qs >> 8, hQ[JQ++] = 255 & Qs) : (hQ[JQ++] = 221, LQ.setUint32(JQ, Qs), JQ += 4);
            for (let fs = 0; fs < Qs; fs++) ns(ss[fs])
          },
          ns = ss => {
            JQ > dQ && (hQ = ks(JQ));
            var fs, Ts = typeof ss;
            if ("string" === Ts) {
              let Ts, ws = ss.length;
              if (rQ && ws >= 4 && ws < 4096) {
                if ((rQ.size += ws) > 21760) {
                  let ss, fs, Ts = (rQ[0] ? 3 * rQ[0].length + rQ[1].length : 0) + 10;
                  JQ + Ts > dQ && (hQ = ks(JQ + Ts)), rQ.position ? (fs = rQ, hQ[JQ] = 200, JQ += 3, hQ[JQ++] = 98, ss = JQ - Qs, JQ += 4, iQ(Qs, ns, 0), LQ.setUint16(ss + Qs - 3, JQ - Qs - ss)) : (hQ[JQ++] = 214, hQ[JQ++] = 98, ss = JQ - Qs, JQ += 4), rQ = ["", ""], rQ.previous = fs, rQ.size = 0, rQ.position = ss
                }
                let fs = uQ.test(ss);
                return rQ[fs ? 0 : 1] += ss, hQ[JQ++] = 193, void ns(fs ? -ws : ws)
              }
              Ts = ws < 32 ? 1 : ws < 256 ? 2 : ws < 65536 ? 3 : 5;
              let Ks = 3 * ws;
              if (JQ + Ks > dQ && (hQ = ks(JQ + Ks)), ws < 64 || !Ds) {
                let Qs, Ds, Ks, ls = JQ + Ts;
                for (Qs = 0; Qs < ws; Qs++) Ds = ss.charCodeAt(Qs), Ds < 128 ? hQ[ls++] = Ds : Ds < 2048 ? (hQ[ls++] = Ds >> 6 | 192, hQ[ls++] = 63 & Ds | 128) : 55296 === (64512 & Ds) && 56320 === (64512 & (Ks = ss.charCodeAt(Qs + 1))) ? (Ds = 65536 + ((1023 & Ds) << 10) + (1023 & Ks), Qs++, hQ[ls++] = Ds >> 18 | 240, hQ[ls++] = Ds >> 12 & 63 | 128, hQ[ls++] = Ds >> 6 & 63 | 128, hQ[ls++] = 63 & Ds | 128) : (hQ[ls++] = Ds >> 12 | 224, hQ[ls++] = Ds >> 6 & 63 | 128, hQ[ls++] = 63 & Ds | 128);
                fs = ls - JQ - Ts
              } else fs = Ds(ss, JQ + Ts);
              fs < 32 ? hQ[JQ++] = 160 | fs : fs < 256 ? (Ts < 2 && hQ.copyWithin(JQ + 2, JQ + 1, JQ + 1 + fs), hQ[JQ++] = 217, hQ[JQ++] = fs) : fs < 65536 ? (Ts < 3 && hQ.copyWithin(JQ + 3, JQ + 2, JQ + 2 + fs), hQ[JQ++] = 218, hQ[JQ++] = fs >> 8, hQ[JQ++] = 255 & fs) : (Ts < 5 && hQ.copyWithin(JQ + 5, JQ + 3, JQ + 3 + fs), hQ[JQ++] = 219, LQ.setUint32(JQ, fs), JQ += 4), JQ += fs
            } else if ("number" === Ts)
              if (ss >>> 0 === ss) ss < 32 || ss < 128 && !1 === this.useRecords || ss < 64 && !this.randomAccessStructure ? hQ[JQ++] = ss : ss < 256 ? (hQ[JQ++] = 204, hQ[JQ++] = ss) : ss < 65536 ? (hQ[JQ++] = 205, hQ[JQ++] = ss >> 8, hQ[JQ++] = 255 & ss) : (hQ[JQ++] = 206, LQ.setUint32(JQ, ss), JQ += 4);
              else if ((ss | 0) === ss) ss >= -32 ? hQ[JQ++] = 256 + ss : ss >= -128 ? (hQ[JQ++] = 208, hQ[JQ++] = ss + 256) : ss >= -32768 ? (hQ[JQ++] = 209, LQ.setInt16(JQ, ss), JQ += 2) : (hQ[JQ++] = 210, LQ.setInt32(JQ, ss), JQ += 4);
            else {
              let Qs;
              if ((Qs = this.useFloat32) > 0 && ss < 4294967296 && ss >= -2147483648) {
                let fs;
                if (hQ[JQ++] = 202, LQ.setFloat32(JQ, ss), Qs < 4 || ((fs = ss * vQ[(127 & hQ[JQ]) << 1 | hQ[JQ + 1] >> 7]) | 0) === fs) return void(JQ += 4);
                JQ--
              }
              hQ[JQ++] = 203, LQ.setFloat64(JQ, ss), JQ += 8
            } else if ("object" === Ts || "function" === Ts)
              if (ss) {
                if (ws) {
                  let fs = ws.get(ss);
                  if (fs) {
                    if (!fs.id) {
                      let ss = ws.idsToInsert || (ws.idsToInsert = []);
                      fs.id = ss.push(fs)
                    }
                    return hQ[JQ++] = 214, hQ[JQ++] = 112, LQ.setUint32(JQ, fs.id), void(JQ += 4)
                  }
                  ws.set(ss, {
                    offset: JQ - Qs
                  })
                }
                let Ds = ss.constructor;
                if (Ds === Object) Cs(ss);
                else if (Ds === Array) es(ss);
                else if (Ds === Map)
                  if (this.mapAsEmptyObject) hQ[JQ++] = 128;
                  else {
                    (fs = ss.size) < 16 ? hQ[JQ++] = 128 | fs : fs < 65536 ? (hQ[JQ++] = 222, hQ[JQ++] = fs >> 8, hQ[JQ++] = 255 & fs) : (hQ[JQ++] = 223, LQ.setUint32(JQ, fs), JQ += 4);
                    for (let [Qs, fs] of ss) ns(Qs), ns(fs)
                  }
                else {
                  for (let Qs = 0, fs = yQ.length; Qs < fs; Qs++) {
                    if (ss instanceof eQ[Qs]) {
                      let fs = yQ[Qs];
                      if (fs.write) {
                        fs.type && (hQ[JQ++] = 212, hQ[JQ++] = fs.type, hQ[JQ++] = 0);
                        let Qs = fs.write.call(this, ss);
                        return void(Qs === ss ? Array.isArray(ss) ? es(ss) : Cs(ss) : ns(Qs))
                      }
                      let Ts, ws = hQ,
                        Ds = LQ,
                        Ks = JQ;
                      hQ = null;
                      try {
                        Ts = fs.pack.call(this, ss, (ss => (hQ = ws, ws = null, JQ += ss, JQ > dQ && ks(JQ), {
                          target: hQ,
                          targetView: LQ,
                          position: JQ - ss
                        })), ns)
                      } finally {
                        ws && (hQ = ws, LQ = Ds, JQ = Ks, dQ = hQ.length - 10)
                      }
                      return void(Ts && (Ts.length + JQ > dQ && ks(Ts.length + JQ), JQ = mQ(Ts, hQ, JQ, fs.type)))
                    }
                  }
                  if (Array.isArray(ss)) es(ss);
                  else {
                    if (ss.toJSON) {
                      const Qs = ss.toJSON();
                      if (Qs !== ss) return ns(Qs)
                    }
                    if ("function" === Ts) return ns(this.writeFunction && this.writeFunction(ss));
                    Cs(ss)
                  }
                }
              } else hQ[JQ++] = 192;
            else if ("boolean" === Ts) hQ[JQ++] = ss ? 195 : 194;
            else if ("bigint" === Ts) {
              if (ss < BigInt(1) << BigInt(63) && ss >= -(BigInt(1) << BigInt(63))) hQ[JQ++] = 211, LQ.setBigInt64(JQ, ss);
              else if (ss < BigInt(1) << BigInt(64) && ss > 0) hQ[JQ++] = 207, LQ.setBigUint64(JQ, ss);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return ns(ss.toString());
                  if (this.useBigIntExtension && ss < BigInt(2) ** BigInt(1023) && ss > -(BigInt(2) ** BigInt(1023))) {
                    hQ[JQ++] = 199, JQ++, hQ[JQ++] = 66;
                    let Qs, fs = [];
                    do {
                      let Ts = ss & BigInt(255);
                      Qs = (Ts & BigInt(128)) === (ss < BigInt(0) ? BigInt(128) : BigInt(0)), fs.push(Ts), ss >>= BigInt(8)
                    } while (ss !== BigInt(0) && ss !== BigInt(-1) || !Qs);
                    hQ[JQ - 2] = fs.length;
                    for (let ss = fs.length; ss > 0;) hQ[JQ++] = Number(fs[--ss]);
                    return
                  }
                  throw new RangeError(ss + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                hQ[JQ++] = 203, LQ.setFloat64(JQ, Number(ss))
              }
              JQ += 8
            } else {
              if ("undefined" !== Ts) throw new Error("Unknown type: " + Ts);
              this.encodeUndefinedAsNil ? hQ[JQ++] = 192 : (hQ[JQ++] = 212, hQ[JQ++] = 0, hQ[JQ++] = 0)
            }
          },
          Ns = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? ss => {
            let Qs;
            if (this.skipValues) {
              Qs = [];
              for (let fs in ss) "function" === typeof ss.hasOwnProperty && !ss.hasOwnProperty(fs) || this.skipValues.includes(ss[fs]) || Qs.push(fs)
            } else Qs = Object.keys(ss);
            let fs, Ts = Qs.length;
            if (Ts < 16 ? hQ[JQ++] = 128 | Ts : Ts < 65536 ? (hQ[JQ++] = 222, hQ[JQ++] = Ts >> 8, hQ[JQ++] = 255 & Ts) : (hQ[JQ++] = 223, LQ.setUint32(JQ, Ts), JQ += 4), this.coercibleKeyAsNumber)
              for (let ws = 0; ws < Ts; ws++) {
                fs = Qs[ws];
                let Ts = Number(fs);
                ns(isNaN(Ts) ? fs : Ts), ns(ss[fs])
              } else
                for (let ws = 0; ws < Ts; ws++) ns(fs = Qs[ws]), ns(ss[fs])
          } : ss => {
            hQ[JQ++] = 222;
            let fs = JQ - Qs;
            JQ += 2;
            let Ts = 0;
            for (let Qs in ss)("function" !== typeof ss.hasOwnProperty || ss.hasOwnProperty(Qs)) && (ns(Qs), ns(ss[Qs]), Ts++);
            if (Ts > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            hQ[fs++ + Qs] = Ts >> 8, hQ[fs + Qs] = 255 & Ts
          },
          cs = !1 === this.useRecords ? Ns : ss.progressiveRecords && !Hs ? ss => {
            let fs, ws, Ds = Ts.transitions || (Ts.transitions = Object.create(null)),
              Ks = JQ++ - Qs;
            for (let ls in ss)
              if ("function" !== typeof ss.hasOwnProperty || ss.hasOwnProperty(ls)) {
                if (fs = Ds[ls], fs) Ds = fs;
                else {
                  let Fs = Object.keys(ss),
                    vs = Ds;
                  Ds = Ts.transitions;
                  let Us = 0;
                  for (let ss = 0, Qs = Fs.length; ss < Qs; ss++) {
                    let Qs = Fs[ss];
                    fs = Ds[Qs], fs || (fs = Ds[Qs] = Object.create(null), Us++), Ds = fs
                  }
                  Ks + Qs + 1 == JQ ? (JQ--, hs(Ds, Fs, Us)) : Zs(Ds, Fs, Ks, Us), ws = !0, Ds = vs[ls]
                }
                ns(ss[ls])
              } if (!ws) {
              let fs = Ds[IQ];
              fs ? hQ[Ks + Qs] = fs : Zs(Ds, Object.keys(ss), Ks, 0)
            }
          } : ss => {
            let Qs, fs = Ts.transitions || (Ts.transitions = Object.create(null)),
              ws = 0;
            for (let Ts in ss)("function" !== typeof ss.hasOwnProperty || ss.hasOwnProperty(Ts)) && (Qs = fs[Ts], Qs || (Qs = fs[Ts] = Object.create(null), ws++), fs = Qs);
            let Ds = fs[IQ];
            Ds ? Ds >= 96 && Hs ? (hQ[JQ++] = 96 + (31 & (Ds -= 96)), hQ[JQ++] = Ds >> 5) : hQ[JQ++] = Ds : hs(fs, fs.__keys__ || Object.keys(ss), ws);
            for (let Ts in ss)("function" !== typeof ss.hasOwnProperty || ss.hasOwnProperty(Ts)) && ns(ss[Ts])
          },
          Gs = "function" == typeof this.useRecords && this.useRecords,
          Cs = Gs ? ss => {
            Gs(ss) ? cs(ss) : Ns(ss)
          } : cs,
          ks = ss => {
            let fs;
            if (ss > 16777216) {
              if (ss - Qs > kQ) throw new Error("Packed buffer would be larger than maximum buffer size");
              fs = Math.min(kQ, 4096 * Math.round(Math.max((ss - Qs) * (ss > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else fs = 1 + (Math.max(ss - Qs << 2, hQ.length - 1) >> 12) << 12;
            let Ts = new jQ(fs);
            return LQ = Ts.dataView || (Ts.dataView = new DataView(Ts.buffer, 0, fs)), ss = Math.min(ss, hQ.length), hQ.copy ? hQ.copy(Ts, 0, Qs, ss) : Ts.set(hQ.slice(Qs, ss)), JQ -= Qs, Qs = 0, dQ = Ts.length - 10, hQ = Ts
          },
          hs = (ss, Qs, ws) => {
            let Ds = Ts.nextId;
            Ds || (Ds = 64), Ds < as && this.shouldShareStructure && !this.shouldShareStructure(Qs) ? (Ds = Ts.nextOwnId, Ds < Bs || (Ds = as), Ts.nextOwnId = Ds + 1) : (Ds >= Bs && (Ds = as), Ts.nextId = Ds + 1);
            let Ks = Qs.highByte = Ds >= 96 && Hs ? Ds - 96 >> 5 : -1;
            ss[IQ] = Ds, ss.__keys__ = Qs, Ts[Ds - 64] = Qs, Ds < as ? (Qs.isShared = !0, Ts.sharedLength = Ds - 63, fs = !0, Ks >= 0 ? (hQ[JQ++] = 96 + (31 & Ds), hQ[JQ++] = Ks) : hQ[JQ++] = Ds) : (Ks >= 0 ? (hQ[JQ++] = 213, hQ[JQ++] = 114, hQ[JQ++] = 96 + (31 & Ds), hQ[JQ++] = Ks) : (hQ[JQ++] = 212, hQ[JQ++] = 114, hQ[JQ++] = Ds), ws && (As += Ms * ws), Os.length >= Us && (Os.shift()[IQ] = 0), Os.push(ss), ns(Qs))
          },
          Zs = (ss, fs, Ts, ws) => {
            let Ds = hQ,
              Ks = JQ,
              ls = dQ,
              Fs = Qs;
            hQ = ZQ, JQ = 0, Qs = 0, hQ || (ZQ = hQ = new jQ(8192)), dQ = hQ.length - 10, hs(ss, fs, ws), ZQ = hQ;
            let vs = JQ;
            if (hQ = Ds, JQ = Ks, dQ = ls, Qs = Fs, vs > 1) {
              let ss = JQ + vs - 1;
              ss > dQ && ks(ss);
              let fs = Ts + Qs;
              hQ.copyWithin(fs + vs, fs + 1, JQ), hQ.set(ZQ.slice(0, vs), fs), JQ = ss
            } else hQ[Ts + Qs] = ZQ[0]
          },
          Ls = ss => {
            let ws = tQ(ss, hQ, Qs, JQ, Ts, ks, ((ss, Qs, Ts) => {
              if (Ts) return fs = !0;
              JQ = Qs;
              let ws = hQ;
              return ns(ss), ys(), ws !== hQ ? {
                position: JQ,
                targetView: LQ,
                target: hQ
              } : JQ
            }), this);
            if (0 === ws) return Cs(ss);
            JQ = ws
          }
      }
      useBuffer(ss) {
        hQ = ss, LQ = hQ.dataView || (hQ.dataView = new DataView(hQ.buffer, hQ.byteOffset, hQ.byteLength)), JQ = 0
      }
      set position(ss) {
        JQ = ss
      }
      get position() {
        return JQ
      }
      set buffer(ss) {
        hQ = ss
      }
      get buffer() {
        return hQ
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function xQ(ss, Qs, fs, Ts) {
      let ws = ss.byteLength;
      if (ws + 1 < 256) {
        var {
          target: Ds,
          position: Ks
        } = fs(4 + ws);
        Ds[Ks++] = 199, Ds[Ks++] = ws + 1
      } else if (ws + 1 < 65536) {
        var {
          target: Ds,
          position: Ks
        } = fs(5 + ws);
        Ds[Ks++] = 200, Ds[Ks++] = ws + 1 >> 8, Ds[Ks++] = ws + 1 & 255
      } else {
        var {
          target: Ds,
          position: Ks,
          targetView: ls
        } = fs(7 + ws);
        Ds[Ks++] = 201, ls.setUint32(Ks, ws + 1), Ks += 4
      }
      Ds[Ks++] = 116, Ds[Ks++] = Qs, ss.buffer || (ss = new Uint8Array(ss)), Ds.set(new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength), Ks)
    }

    function qQ(ss, Qs) {
      let fs = ss.byteLength;
      var Ts, ws;
      if (fs < 256) {
        var {
          target: Ts,
          position: ws
        } = Qs(fs + 2);
        Ts[ws++] = 196, Ts[ws++] = fs
      } else if (fs < 65536) {
        var {
          target: Ts,
          position: ws
        } = Qs(fs + 3);
        Ts[ws++] = 197, Ts[ws++] = fs >> 8, Ts[ws++] = 255 & fs
      } else {
        var {
          target: Ts,
          position: ws,
          targetView: Ds
        } = Qs(fs + 5);
        Ts[ws++] = 198, Ds.setUint32(ws, fs), ws += 4
      }
      Ts.set(ss, ws)
    }

    function mQ(ss, Qs, fs, Ts) {
      let ws = ss.length;
      switch (ws) {
        case 1:
          Qs[fs++] = 212;
          break;
        case 2:
          Qs[fs++] = 213;
          break;
        case 4:
          Qs[fs++] = 214;
          break;
        case 8:
          Qs[fs++] = 215;
          break;
        case 16:
          Qs[fs++] = 216;
          break;
        default:
          ws < 256 ? (Qs[fs++] = 199, Qs[fs++] = ws) : ws < 65536 ? (Qs[fs++] = 200, Qs[fs++] = ws >> 8, Qs[fs++] = 255 & ws) : (Qs[fs++] = 201, Qs[fs++] = ws >> 24, Qs[fs++] = ws >> 16 & 255, Qs[fs++] = ws >> 8 & 255, Qs[fs++] = 255 & ws)
      }
      return Qs[fs++] = Ts, Qs.set(ss, fs), fs += ws
    }

    function iQ(ss, Qs, fs) {
      if (rQ.length > 0) {
        LQ.setUint32(rQ.position + ss, JQ + fs - rQ.position - ss), rQ.stringsPosition = JQ - ss;
        let Ts = rQ;
        rQ = null, Qs(Ts[0]), Qs(Ts[1])
      }
    }

    function VQ(ss) {
      if (ss.Class) {
        if (!ss.pack && !ss.write) throw new Error("Extension has no pack or write function");
        if (ss.pack && !ss.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        eQ.unshift(ss.Class), yQ.unshift(ss)
      }! function(ss) {
        ss.unpack ? es[ss.type] = ss.unpack : es[ss.type] = ss
      }(ss)
    }

    function EQ(ss, Qs) {
      return ss.isCompatible = ss => {
        let fs = !ss || (Qs.lastNamedStructuresLength || 0) === ss.length;
        return fs || Qs._mergeStructures(ss), fs
      }, ss
    }
    eQ = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, Ns], yQ = [{
      pack(ss, Qs, fs) {
        let Ts = ss.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === ss.getMilliseconds()) && Ts >= 0 && Ts < 4294967296) {
          let {
            target: ss,
            targetView: fs,
            position: ws
          } = Qs(6);
          ss[ws++] = 214, ss[ws++] = 255, fs.setUint32(ws, Ts)
        } else if (Ts > 0 && Ts < 4294967296) {
          let {
            target: fs,
            targetView: ws,
            position: Ds
          } = Qs(10);
          fs[Ds++] = 215, fs[Ds++] = 255, ws.setUint32(Ds, 4e6 * ss.getMilliseconds() + (Ts / 1e3 / 4294967296 | 0)), ws.setUint32(Ds + 4, Ts)
        } else if (isNaN(Ts)) {
          if (this.onInvalidDate) return Qs(0), fs(this.onInvalidDate());
          let {
            target: ss,
            targetView: Ts,
            position: ws
          } = Qs(3);
          ss[ws++] = 212, ss[ws++] = 255, ss[ws++] = 255
        } else {
          let {
            target: fs,
            targetView: ws,
            position: Ds
          } = Qs(15);
          fs[Ds++] = 199, fs[Ds++] = 12, fs[Ds++] = 255, ws.setUint32(Ds, 1e6 * ss.getMilliseconds()), ws.setBigInt64(Ds + 4, BigInt(Math.floor(Ts)))
        }
      }
    }, {
      pack(ss, Qs, fs) {
        if (this.setAsEmptyObject) return Qs(0), fs({});
        let Ts = Array.from(ss),
          {
            target: ws,
            position: Ds
          } = Qs(this.moreTypes ? 3 : 0);
        this.moreTypes && (ws[Ds++] = 212, ws[Ds++] = 115, ws[Ds++] = 0), fs(Ts)
      }
    }, {
      pack(ss, Qs, fs) {
        let {
          target: Ts,
          position: ws
        } = Qs(this.moreTypes ? 3 : 0);
        this.moreTypes && (Ts[ws++] = 212, Ts[ws++] = 101, Ts[ws++] = 0), fs([ss.name, ss.message, ss.cause])
      }
    }, {
      pack(ss, Qs, fs) {
        let {
          target: Ts,
          position: ws
        } = Qs(this.moreTypes ? 3 : 0);
        this.moreTypes && (Ts[ws++] = 212, Ts[ws++] = 120, Ts[ws++] = 0), fs([ss.source, ss.flags])
      }
    }, {
      pack(ss, Qs) {
        this.moreTypes ? xQ(ss, 16, Qs) : qQ(GQ ? Buffer.from(ss) : new Uint8Array(ss), Qs)
      }
    }, {
      pack(ss, Qs) {
        let fs = ss.constructor;
        fs !== CQ && this.moreTypes ? xQ(ss, wQ.indexOf(fs.name), Qs) : qQ(ss, Qs)
      }
    }, {
      pack(ss, Qs) {
        let {
          target: fs,
          position: Ts
        } = Qs(1);
        fs[Ts] = 193
      }
    }];
    let zQ = new pQ({
      useRecords: !1
    });
    const YQ = zQ.pack,
      gQ = zQ.pack,
      bQ = pQ,
      {
        NEVER: WQ,
        ALWAYS: XQ,
        DECIMAL_ROUND: RQ,
        DECIMAL_FIT: PQ
      } = AQ,
      oQ = 512,
      SQ = 1024,
      sf = 2048;
    const Qf = function(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!ss || "object" !== typeof ss) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const fs = new Ls(Qs);
        let Ts;
        const ws = ss => {
          let Qs;
          Ts && (ss = Buffer.concat([Ts, ss]), Ts = void 0);
          try {
            Qs = fs.unpackMultiple(ss)
          } catch (ws) {
            if (!ws.incomplete) throw ws;
            Ts = ss.slice(ws.lastPosition), Qs = ws.values
          }
          return Qs
        };
        return "function" === typeof ss[Symbol.iterator] ? function*() {
          for (const Qs of ss) yield* ws(Qs)
        }() : "function" === typeof ss[Symbol.asyncIterator] ? async function*() {
          for await (const Qs of ss) yield* ws(Qs)
        }(): void 0
      },
      ff = function(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (ss && "object" === typeof ss) {
          if ("function" === typeof ss[Symbol.iterator]) return function*(ss, Qs) {
            const fs = new pQ(Qs);
            for (const Ts of ss) yield fs.pack(Ts)
          }(ss, Qs);
          if ("function" === typeof ss.then || "function" === typeof ss[Symbol.asyncIterator]) return async function*(ss, Qs) {
            const fs = new pQ(Qs);
            for await (const Ts of ss) yield fs.pack(Ts)
          }(ss, Qs);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      Tf = !1,
      wf = !0
  },
  10573: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      $changes: () => As,
      $childType: () => Ms,
      $decoder: () => Us,
      $deleteByIndex: () => Bs,
      $encoder: () => vs,
      $filter: () => Hs,
      $getByIndex: () => as,
      $numFields: () => Zs,
      $refId: () => ls,
      $track: () => Fs,
      $values: () => cs,
      ArraySchema: () => KT,
      Callbacks: () => Kw,
      ChangeTree: () => rf,
      CollectionSchema: () => vT,
      Decoder: () => oT,
      Encoder: () => WT,
      FieldBuilder: () => aT,
      MapSchema: () => FT,
      Metadata: () => RQ,
      OPERATION: () => ws,
      Reflection: () => fw,
      ReflectionField: () => sw,
      ReflectionType: () => Qw,
      Root: () => IT,
      Schema: () => rT,
      SetSchema: () => UT,
      StateCallbackStrategy: () => Dw,
      StateView: () => iT,
      StreamSchema: () => HT,
      TypeContext: () => EQ,
      createPool: () => Fw,
      decode: () => cQ,
      decodeKeyValueOperation: () => sT,
      decodeSchemaOperation: () => Sf,
      defineCustomTypes: () => kQ,
      defineTypes: () => dT,
      deprecated: () => ZT,
      dumpChanges: () => JT,
      encode: () => TQ,
      encodeArray: () => Ef,
      encodeIndexedEntry: () => mf,
      encodeKeyValueOperation: () => Vf,
      encodeMapEntry: () => qf,
      encodeSchemaOperation: () => xf,
      aO: () => nT,
      fullStateOnly: () => jT,
      getDecoderStateCallbacks: () => Tw,
      getEncodeDescriptor: () => ff,
      getRawChangesCallback: () => ww,
      isBuilder: () => BT,
      patchOnly: () => GT,
      registerType: () => CQ,
      schema: () => tT,
      t: () => yT,
      type: () => CT,
      unreliable: () => cT,
      view: () => NT
    });
    const Ts = 255;
    var ws;

    function Ds(ss) {
      Object.defineProperty(ss, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(ss) {
      ss[ss.ADD = 128] = "ADD", ss[ss.REPLACE = 0] = "REPLACE", ss[ss.DELETE = 64] = "DELETE", ss[ss.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", ss[ss.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", ss[ss.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", ss[ss.CLEAR = 10] = "CLEAR", ss[ss.REVERSE = 15] = "REVERSE", ss[ss.MOVE = 32] = "MOVE", ss[ss.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", ss[ss.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(ws || (ws = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const Ks = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const ss = "colyseus.symbolRegistry",
        Qs = Ks[ss] || (Ks[ss] = Object.create(null));
      Symbol.for = function(ss) {
        return Qs[ss] || (Qs[ss] = Symbol(ss))
      }, Symbol.keyFor = function(ss) {
        for (const fs in Qs)
          if (Qs[fs] === ss) return fs
      }
    }
    const ls = Symbol.for("$refId"),
      Fs = "~track",
      vs = "~encoder",
      Us = "~decoder",
      Hs = "~filter",
      as = "~getByIndex",
      Bs = "~deleteByIndex",
      Os = "~resyncPrune",
      As = Symbol.for("$changes"),
      Ms = Symbol.for("$childType"),
      ys = Symbol.for("$proxyTarget"),
      es = "~onEncodeEnd",
      ns = "~reset",
      Ns = "~onDecodeEnd",
      cs = Symbol.for("$values"),
      Gs = "~builder",
      Cs = "~descriptors",
      ks = "~__encodeDescriptor",
      hs = "~encoders",
      Zs = "~__numFields",
      Ls = "~__refTypeFieldIndexes",
      ds = "~__viewFieldIndexes",
      ts = "$__fieldIndexesByViewTag",
      rs = "~__unreliableFieldIndexes",
      us = "~__patchOnlyFieldIndexes",
      Is = "~__fullSyncSkipIndexes",
      ps = "~__fullStateOnlyFieldIndexes",
      xs = "~__streamFieldIndexes",
      qs = "~__streamPriorities";
    let ms;
    try {
      ms = new TextEncoder
    } catch (vw) {}
    const is = new ArrayBuffer(8),
      Vs = new Int32Array(is),
      Es = new Float32Array(is),
      zs = new Float64Array(is),
      Ys = new BigInt64Array(is),
      gs = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(ss, Qs) {
        for (var fs = 0, Ts = 0, ws = 0, Ds = ss.length; ws < Ds; ws++)(fs = ss.charCodeAt(ws)) < 128 ? Ts += 1 : fs < 2048 ? Ts += 2 : fs < 55296 || fs >= 57344 ? Ts += 3 : (ws++, Ts += 4);
        return Ts
      };

    function bs(ss, Qs, fs) {
      for (var Ts = 0, ws = 0, Ds = Qs.length; ws < Ds; ws++)(Ts = Qs.charCodeAt(ws)) < 128 ? ss[fs.offset++] = Ts : Ts < 2048 ? (ss[fs.offset] = 192 | Ts >> 6, ss[fs.offset + 1] = 128 | 63 & Ts, fs.offset += 2) : Ts < 55296 || Ts >= 57344 ? (ss[fs.offset] = 224 | Ts >> 12, ss[fs.offset + 1] = 128 | Ts >> 6 & 63, ss[fs.offset + 2] = 128 | 63 & Ts, fs.offset += 3) : (ws++, Ts = 65536 + ((1023 & Ts) << 10 | 1023 & Qs.charCodeAt(ws)), ss[fs.offset] = 240 | Ts >> 18, ss[fs.offset + 1] = 128 | Ts >> 12 & 63, ss[fs.offset + 2] = 128 | Ts >> 6 & 63, ss[fs.offset + 3] = 128 | 63 & Ts, fs.offset += 4)
    }

    function Ws(ss, Qs, fs) {
      ss[fs.offset++] = 255 & Qs
    }

    function Xs(ss, Qs, fs) {
      ss[fs.offset++] = 255 & Qs, ss[fs.offset++] = Qs >> 8 & 255
    }

    function Rs(ss, Qs, fs) {
      ss[fs.offset++] = 255 & Qs, ss[fs.offset++] = Qs >> 8 & 255
    }

    function Ps(ss, Qs, fs) {
      ss[fs.offset++] = 255 & Qs, ss[fs.offset++] = Qs >> 8 & 255, ss[fs.offset++] = Qs >> 16 & 255, ss[fs.offset++] = Qs >> 24 & 255
    }

    function os(ss, Qs, fs) {
      const Ts = Qs >> 24,
        ws = Qs >> 16,
        Ds = Qs >> 8,
        Ks = Qs;
      ss[fs.offset++] = 255 & Ks, ss[fs.offset++] = 255 & Ds, ss[fs.offset++] = 255 & ws, ss[fs.offset++] = 255 & Ts
    }

    function Ss(ss, Qs, fs) {
      const Ts = Math.floor(Qs / Math.pow(2, 32));
      os(ss, Qs >>> 0, fs), os(ss, Ts, fs)
    }

    function sQ(ss, Qs, fs) {
      const Ts = Qs / Math.pow(2, 32) | 0;
      os(ss, Qs >>> 0, fs), os(ss, Ts, fs)
    }

    function QQ(ss, Qs, fs) {
      Es[0] = Qs, Ps(ss, Vs[0], fs)
    }

    function fQ(ss, Qs, fs) {
      zs[0] = Qs, Ps(ss, Vs[0], fs), Ps(ss, Vs[1], fs)
    }
    const TQ = {
        int8: Ws,
        uint8: function(ss, Qs, fs) {
          ss[fs.offset++] = 255 & Qs
        },
        int16: Xs,
        uint16: Rs,
        int32: Ps,
        uint32: os,
        int64: Ss,
        uint64: sQ,
        bigint64: function(ss, Qs, fs) {
          Ys[0] = BigInt.asIntN(64, Qs), Ps(ss, Vs[0], fs), Ps(ss, Vs[1], fs)
        },
        biguint64: function(ss, Qs, fs) {
          Ys[0] = BigInt.asIntN(64, Qs), Ps(ss, Vs[0], fs), Ps(ss, Vs[1], fs)
        },
        float32: QQ,
        float64: fQ,
        boolean: function(ss, Qs, fs) {
          ss[fs.offset++] = Qs ? 1 : 0
        },
        string: function(ss, Qs, fs) {
          Qs || (Qs = "");
          let Ts = gs(Qs, "utf8"),
            ws = 0;
          if (Ts < 32) ss[fs.offset++] = 160 | Ts, ws = 1;
          else if (Ts < 256) ss[fs.offset++] = 217, ss[fs.offset++] = Ts, ws = 2;
          else if (Ts < 65536) ss[fs.offset++] = 218, Rs(ss, Ts, fs), ws = 3;
          else {
            if (!(Ts < 4294967296)) throw new Error("String too long");
            ss[fs.offset++] = 219, os(ss, Ts, fs), ws = 5
          }
          return bs(ss, Qs, fs), ws + Ts
        },
        number: function ss(Qs, fs, Ts) {
          return isNaN(fs) ? ss(Qs, 0, Ts) : isFinite(fs) ? fs !== (0 | fs) ? Math.abs(fs) <= 34028235e31 && (Es[0] = fs, Math.abs(Math.abs(Es[0]) - Math.abs(fs)) < 1e-4) ? (Qs[Ts.offset++] = 202, QQ(Qs, fs, Ts), 5) : (Qs[Ts.offset++] = 203, fQ(Qs, fs, Ts), 9) : fs >= 0 ? fs < 128 ? (Qs[Ts.offset++] = 255 & fs, 1) : fs < 256 ? (Qs[Ts.offset++] = 204, Qs[Ts.offset++] = 255 & fs, 2) : fs < 65536 ? (Qs[Ts.offset++] = 205, Rs(Qs, fs, Ts), 3) : fs < 4294967296 ? (Qs[Ts.offset++] = 206, os(Qs, fs, Ts), 5) : (Qs[Ts.offset++] = 207, sQ(Qs, fs, Ts), 9) : fs >= -32 ? (Qs[Ts.offset++] = 224 | fs + 32, 1) : fs >= -128 ? (Qs[Ts.offset++] = 208, Ws(Qs, fs, Ts), 2) : fs >= -32768 ? (Qs[Ts.offset++] = 209, Xs(Qs, fs, Ts), 3) : fs >= -2147483648 ? (Qs[Ts.offset++] = 210, Ps(Qs, fs, Ts), 5) : (Qs[Ts.offset++] = 211, Ss(Qs, fs, Ts), 9) : ss(Qs, fs > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, Ts)
        },
        utf8Write: bs,
        utf8Length: gs
      },
      wQ = new ArrayBuffer(8),
      DQ = new Int32Array(wQ),
      KQ = new Float32Array(wQ),
      lQ = new Float64Array(wQ),
      FQ = new BigUint64Array(wQ),
      vQ = new BigInt64Array(wQ);

    function UQ(ss, Qs, fs) {
      fs > ss.length - Qs.offset && (fs = ss.length - Qs.offset);
      for (var Ts = "", ws = 0, Ds = Qs.offset, Ks = Qs.offset + fs; Ds < Ks; Ds++) {
        var ls = ss[Ds];
        if (0 !== (128 & ls))
          if (192 !== (224 & ls))
            if (224 !== (240 & ls)) {
              if (240 !== (248 & ls)) {
                console.error("decode.utf8Read(): Invalid byte " + ls + " at offset " + Ds + ". Skip to end of string: " + (Qs.offset + fs));
                break
              }(ws = (7 & ls) << 18 | (63 & ss[++Ds]) << 12 | (63 & ss[++Ds]) << 6 | 63 & ss[++Ds]) >= 65536 ? (ws -= 65536, Ts += String.fromCharCode(55296 + (ws >>> 10), 56320 + (1023 & ws))) : Ts += String.fromCharCode(ws)
            } else Ts += String.fromCharCode((15 & ls) << 12 | (63 & ss[++Ds]) << 6 | 63 & ss[++Ds]);
        else Ts += String.fromCharCode((31 & ls) << 6 | 63 & ss[++Ds]);
        else Ts += String.fromCharCode(ls)
      }
      return Qs.offset += fs, Ts
    }

    function HQ(ss, Qs) {
      return aQ(ss, Qs) << 24 >> 24
    }

    function aQ(ss, Qs) {
      return ss[Qs.offset++]
    }

    function BQ(ss, Qs) {
      return OQ(ss, Qs) << 16 >> 16
    }

    function OQ(ss, Qs) {
      return ss[Qs.offset++] | ss[Qs.offset++] << 8
    }

    function AQ(ss, Qs) {
      return ss[Qs.offset++] | ss[Qs.offset++] << 8 | ss[Qs.offset++] << 16 | ss[Qs.offset++] << 24
    }

    function MQ(ss, Qs) {
      return AQ(ss, Qs) >>> 0
    }

    function yQ(ss, Qs) {
      return DQ[0] = AQ(ss, Qs), KQ[0]
    }

    function eQ(ss, Qs) {
      return DQ[0] = AQ(ss, Qs), DQ[1] = AQ(ss, Qs), lQ[0]
    }

    function nQ(ss, Qs) {
      const fs = MQ(ss, Qs);
      return AQ(ss, Qs) * Math.pow(2, 32) + fs
    }

    function NQ(ss, Qs) {
      const fs = MQ(ss, Qs);
      return MQ(ss, Qs) * Math.pow(2, 32) + fs
    }
    const cQ = {
        utf8Read: UQ,
        int8: HQ,
        uint8: aQ,
        int16: BQ,
        uint16: OQ,
        int32: AQ,
        uint32: MQ,
        float32: yQ,
        float64: eQ,
        int64: nQ,
        uint64: NQ,
        bigint64: function(ss, Qs) {
          return DQ[0] = AQ(ss, Qs), DQ[1] = AQ(ss, Qs), vQ[0]
        },
        biguint64: function(ss, Qs) {
          return DQ[0] = AQ(ss, Qs), DQ[1] = AQ(ss, Qs), FQ[0]
        },
        boolean: function(ss, Qs) {
          return aQ(ss, Qs) > 0
        },
        string: function(ss, Qs) {
          const fs = ss[Qs.offset++];
          let Ts;
          return fs < 192 ? Ts = 31 & fs : 217 === fs ? Ts = aQ(ss, Qs) : 218 === fs ? Ts = OQ(ss, Qs) : 219 === fs && (Ts = MQ(ss, Qs)), UQ(ss, Qs, Ts)
        },
        number: function(ss, Qs) {
          const fs = ss[Qs.offset++];
          return fs < 128 ? fs : 202 === fs ? yQ(ss, Qs) : 203 === fs ? eQ(ss, Qs) : 204 === fs ? aQ(ss, Qs) : 205 === fs ? OQ(ss, Qs) : 206 === fs ? MQ(ss, Qs) : 207 === fs ? NQ(ss, Qs) : 208 === fs ? HQ(ss, Qs) : 209 === fs ? BQ(ss, Qs) : 210 === fs ? AQ(ss, Qs) : 211 === fs ? nQ(ss, Qs) : fs > 223 ? -1 * (255 - fs + 1) : void 0
        },
        stringCheck: function(ss, Qs) {
          const fs = ss[Qs.offset];
          return fs < 192 && fs > 160 || 217 === fs || 218 === fs || 219 === fs
        }
      },
      GQ = {},
      jQ = new Map;

    function CQ(ss, Qs) {
      Qs.constructor && (Object.prototype.hasOwnProperty.call(Qs, "constructor") && null == Qs.constructor[Symbol.metadata] && Ds(Qs.constructor), jQ.set(Qs.constructor, ss), GQ[ss] = Qs), Qs.encode && (TQ[ss] = Qs.encode), Qs.decode && (cQ[ss] = Qs.decode)
    }

    function kQ(ss) {
      for (const Qs in ss) CQ(Qs, ss[Qs]);
      return ss => CT(ss)
    }
    const hQ = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function ZQ() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function LQ(ss) {
      return ss._stream ??= ZQ()
    }

    function dQ(ss, Qs, fs) {
      0 === Qs.activeViews.size && LQ(ss).broadcastPending.add(fs)
    }

    function tQ(ss, Qs, fs, Ts) {
      const Ds = ss._stream;
      if (void 0 === Ds) return !0;
      let Ks = !1;
      return Ds.broadcastPending.delete(Ts) ? Ks = !0 : Ds.sentBroadcast.delete(Ts) && Ds.broadcastDeletes.add(Ts), Qs.forEachActiveView((ss => {
        const Qs = Ds.pendingByView.get(ss.id);
        if (Qs?.has(Ts)) return Qs.delete(Ts), void(Ks = !0);
        const ls = Ds.sentByView.get(ss.id);
        if (ls?.has(Ts)) {
          ls.delete(Ts);
          let Qs = ss.changes.get(fs);
          void 0 === Qs && (Qs = new Map, ss.changes.set(fs, Qs)), Qs.set(Ts, ws.DELETE)
        }
      })), Ks
    }

    function JQ(ss, Qs) {
      const fs = ss._stream?.pendingByView;
      if (void 0 === fs) return !1;
      for (const [Ts, ws] of fs)
        if (ws.size > 0 && void 0 !== Qs.activeViews.get(Ts)?.deref()) return !0;
      return !1
    }

    function rQ(ss) {
      const Qs = ss._stream;
      return void 0 !== Qs && (Qs.broadcastPending.size > 0 || Qs.broadcastDeletes.size > 0)
    }

    function uQ(ss, Qs, fs) {
      const Ts = LQ(ss);
      let ws = Ts.pendingByView.get(Qs);
      void 0 === ws && (ws = new Set, Ts.pendingByView.set(Qs, ws)), ws.add(fs)
    }

    function IQ(ss, Qs) {
      const fs = ss._stream;
      void 0 !== fs && (fs.pendingByView.delete(Qs), fs.sentByView.delete(Qs), fs.priorityByView?.delete(Qs))
    }
    const pQ = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function xQ(ss) {
      if (null == ss || "object" !== typeof ss) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: Qs,
        max: fs
      } = ss;
      if ("number" !== typeof Qs || "number" !== typeof fs || !(fs > Qs) || !Number.isFinite(Qs) || !Number.isFinite(fs)) throw new Error(`t.quantized(): require finite min < max (got min=${Qs}, max=${fs}).`);
      const Ts = ss.bits ?? 16;
      if (8 !== Ts && 16 !== Ts && 32 !== Ts) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${Ts}).`);
      const ws = ss.mode ?? "clamp";
      if ("clamp" !== ws && "wrap" !== ws) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(ws)}).`);
      const Ds = "wrap" === ws,
        Ks = Math.pow(2, Ts);
      return {
        min: Qs,
        max: fs,
        bits: Ts,
        wrap: Ds,
        wire: pQ[Ts],
        range: fs - Qs,
        span: Ds ? Ks : Qs === -fs ? Ks - 2 : Ks - 1
      }
    }

    function qQ(ss) {
      return null !== ss && "object" === typeof ss && void 0 !== ss.quantized
    }

    function mQ(ss, Qs) {
      if (ss.wrap) {
        if (!Number.isFinite(Qs)) return 0;
        const fs = ss.range;
        let Ts = (Qs - ss.min) % fs;
        Ts < 0 && (Ts += fs);
        const ws = ss.span;
        return Math.floor(Ts / fs * ws + .5) % ws
      }
      if (Qs !== Qs) return 0;
      const fs = Qs < ss.min ? ss.min : Qs > ss.max ? ss.max : Qs;
      return Math.floor((fs - ss.min) / ss.range * ss.span + .5)
    }

    function iQ(ss, Qs) {
      return ss.min + Qs / ss.span * ss.range
    }

    function VQ(ss) {
      const Qs = TQ[ss.wire];
      return (fs, Ts, ws) => Qs(fs, mQ(ss, Ts), ws)
    }
    class EQ {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(ss) {
        const Qs = Object.getPrototypeOf(ss);
        if (Qs !== rT) {
          let fs = EQ.inheritedTypes.get(Qs);
          fs || (fs = new Set, EQ.inheritedTypes.set(Qs, fs)), fs.add(ss)
        }
      }
      static cache(ss) {
        let Qs = EQ.cachedContexts.get(ss);
        return Qs || (Qs = new EQ(ss), EQ.cachedContexts.set(ss, Qs)), Qs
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
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(ss) && (this.types[Qs] = ss, null == ss[Symbol.metadata] && RQ.initialize(ss), this.schemas.set(ss, Qs), !0)
      }
      getTypeId(ss) {
        return this.schemas.get(ss)
      }
      discoverTypes(ss) {
        if (!this.add(ss)) return;
        EQ.inheritedTypes.get(ss)?.forEach((ss => {
          this.discoverTypes(ss)
        }));
        let Qs = ss;
        for (;
          (Qs = Object.getPrototypeOf(Qs)) && Qs !== rT && Qs !== Function.prototype;) this.discoverTypes(Qs);
        const fs = ss[Symbol.metadata];
        (fs[ds] || fs[xs]) && (this.hasFilters = !0);
        for (const Ts in fs) {
          const ss = fs[Ts].type;
          if ("string" !== typeof ss && !qQ(ss))
            if ("function" === typeof ss) this.discoverTypes(ss);
            else {
              const Qs = Object.values(ss)[0];
              if ("string" === typeof Qs) continue;
              this.discoverTypes(Qs)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function zQ(ss) {
      const Qs = gQ(ss);
      return Qs ? {
        complexTypeKlass: GQ[Qs],
        childType: ss[Qs]
      } : {
        complexTypeKlass: !1,
        childType: ss
      }
    }

    function YQ(ss, Qs) {
      const fs = bQ(ss),
        Ts = gQ(fs),
        ws = Ts && gQ(fs[Ts]);
      if (ws) throw new Error(`${Qs?`${Qs}: `:""}@colyseus/schema: nested collections are not supported ("${Ts}" of "${ws}"). Collections can only hold primitive types or Schema classes, wrap the inner ${ws} in a Schema class.`);
      return fs
    }

    function gQ(ss) {
      return "object" === typeof ss && null !== ss ? Object.keys(ss).find((ss => void 0 !== GQ[ss])) : void 0
    }

    function bQ(ss) {
      if ("object" !== typeof ss || null === ss) return ss;
      if (Array.isArray(ss)) return {
        array: bQ(ss[0])
      };
      const Qs = function(ss) {
        const Qs = Object.keys(ss),
          fs = Qs.filter((ss => /\d+/.test(ss)));
        if (fs.length > 0 && fs.length === Qs.length / 2 && ss[ss[fs[0]]] == fs[0]) return "number";
        if (Qs.length > 0 && Qs.every((Qs => ss[Qs] === Qs))) return "string"
      }(ss);
      if (Qs) return Qs;
      if (qQ(ss)) return "string" === typeof ss.quantized.wire ? ss : {
        quantized: xQ(ss.quantized)
      };
      if (void 0 !== ss.type) return bQ(ss.type);
      const fs = gQ(ss);
      return fs && (ss[fs] = bQ(ss[fs])), ss
    }
    const WQ = [Ls, rs, us, Is, ps, xs, hs];

    function XQ(ss, Qs, fs) {
      ss[Qs] || Object.defineProperty(ss, Qs, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), ss[Qs].push(fs)
    }
    const RQ = {
        addField(ss, Qs, fs, Ts, ws) {
          if (Qs >= 63) throw new Error(`Can't define field '${fs}'.\nSchema instances may only have up to 63 fields.`);
          ss[Qs] = Object.assign(ss[Qs] || {}, {
            type: Ts,
            index: Qs,
            name: fs
          }), Object.defineProperty(ss, Cs, {
            value: ss[Cs] || {},
            enumerable: !1,
            configurable: !0
          }), ss[Cs][fs] = ws || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(ss, Zs, {
            value: Qs,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(ss, fs, {
            value: Qs,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof ss[Qs].type || qQ(ss[Qs].type) || (void 0 === ss[Ls] && Object.defineProperty(ss, Ls, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), ss[Ls].push(Qs));
          const Ds = ss[Qs].type;
          if (Ds && "object" === typeof Ds && void 0 !== Ds.stream) {
            if (void 0 !== Ds.array) throw new Error(hQ);
            ss[Qs].stream = !0, ss[xs] || Object.defineProperty(ss, xs, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), ss[xs].includes(Qs) || ss[xs].push(Qs);
            const ws = Ts?.priority;
            "function" === typeof ws && RQ.setStreamPriority(ss, fs, ws)
          }
        },
        setTag(ss, Qs, fs) {
          const Ts = ss[Qs];
          if (ss[Ts].tag = fs, ss[ds] || (Object.defineProperty(ss, ds, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(ss, ts, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), ss[ds].push(Ts), fs < 0) ss[ts][fs] || (ss[ts][fs] = []), ss[ts][fs].push(Ts);
          else
            for (let ws = fs; ws > 0; ws &= ws - 1) {
              const Qs = ws & -ws;
              ss[ts][Qs] || (ss[ts][Qs] = []), ss[ts][Qs].push(Ts)
            }
        },
        setUnreliable(ss, Qs) {
          const fs = ss[Qs];
          if ("string" !== typeof ss[fs].type) throw new Error(`@unreliable cannot be applied to ref-type field "${Qs}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          ss[fs].unreliable = !0, ss[rs] || Object.defineProperty(ss, rs, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ss[rs].push(fs)
        },
        setPatchOnly(ss, Qs) {
          const fs = ss[Qs];
          if (ss[fs].fullStateOnly) throw new Error(`field "${Qs}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          ss[fs].patchOnly = !0, XQ(ss, us, fs), XQ(ss, Is, fs)
        },
        setDeprecated(ss, Qs) {
          const fs = ss[Qs];
          ss[fs].deprecated = !0, XQ(ss, Is, fs), Object.defineProperty(ss, fs, {
            value: ss[fs],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(ss, Qs) {
          const fs = ss[Qs];
          if (ss[fs].patchOnly) throw new Error(`field "${Qs}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          ss[fs].fullStateOnly = !0, XQ(ss, ps, fs)
        },
        setStream(ss, Qs) {
          const fs = ss[Qs];
          ss[fs].stream = !0, ss[xs] || Object.defineProperty(ss, xs, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ss[xs].push(fs)
        },
        setStreamPriority(ss, Qs, fs) {
          const Ts = ss[Qs];
          ss[qs] || Object.defineProperty(ss, qs, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ss[qs][Ts] = fs
        },
        getStreamPriority: (ss, Qs) => ss?.[qs]?.[Qs],
        defineField(ss, Qs, fs, Ts, ws) {
          const Ds = YQ(ws, `${ss.name}.${Ts}`),
            {
              complexTypeKlass: Ks,
              childType: ls
            } = zQ(Ds);
          RQ.addField(Qs, fs, Ts, Ds, hT(Ts, fs, ls, Ks)), Qs[Cs][Ts] && Object.defineProperty(ss.prototype, Ts, Qs[Cs][Ts]), ("string" === typeof Ds || qQ(Ds)) && (Qs[hs] || Object.defineProperty(Qs, hs, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), Qs[hs][fs] = "string" === typeof Ds ? TQ[Ds] : VQ(Ds.quantized))
        },
        setFields(ss, Qs) {
          const fs = ss.prototype.constructor;
          EQ.register(fs);
          const Ts = Object.getPrototypeOf(fs),
            ws = Ts && Ts[Symbol.metadata],
            Ds = RQ.initialize(fs);
          fs[Fs] || (fs[Fs] = rT[Fs]), fs[vs] || (fs[vs] = rT[vs]), fs[Us] || (fs[Us] = rT[Us]), fs.prototype.toJSON || (fs.prototype.toJSON = rT.prototype.toJSON);
          let Ks = Ds[Zs] ?? (ws && ws[Zs]) ?? -1;
          Ks++, Ds[hs] || Object.defineProperty(Ds, hs, {
            value: ws?.[hs] ? [...ws[hs]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const ls in Qs) {
            if (void 0 !== Ds[ls]) throw new Error(`@colyseus/schema: Duplicate '${ls}' definition on '${fs.name||"(anonymous)"}'.`);
            RQ.defineField(fs, Ds, Ks, ls, Qs[ls]), Ks++
          }
          return ss
        },
        isDeprecated: (ss, Qs) => !0 === ss[Qs].deprecated,
        initialize(ss) {
          const Qs = Object.getPrototypeOf(ss),
            fs = Qs[Symbol.metadata];
          let Ts = ss[Symbol.metadata] ?? Object.create(null);
          if (Qs !== rT && Ts === fs && (Ts = Object.create(null), fs)) {
            Object.setPrototypeOf(Ts, fs), Object.defineProperty(Ts, Zs, {
              value: fs[Zs],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== fs[ds] && (Object.defineProperty(Ts, ds, {
              value: [...fs[ds]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(Ts, ts, {
              value: {
                ...fs[ts]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const ss of WQ) {
              const Qs = fs[ss];
              void 0 !== Qs && Object.defineProperty(Ts, ss, {
                value: [...Qs],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(Ts, Cs, {
              value: {
                ...fs[Cs]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(ss, Symbol.metadata, {
            value: Ts,
            writable: !1,
            configurable: !0
          }), Ts
        },
        isValidInstance: ss => ss.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(ss.constructor[Symbol.metadata], Zs),
        getFields(ss) {
          const Qs = ss[Symbol.metadata],
            fs = {};
          for (let Ts = 0; Ts <= Qs[Zs]; Ts++) fs[Qs[Ts].name] = Qs[Ts].type;
          return fs
        },
        hasViewTagAtIndex: (ss, Qs) => ss?.[ds]?.includes(Qs),
        hasUnreliableAtIndex: (ss, Qs) => ss?.[rs]?.includes(Qs),
        hasPatchOnlyAtIndex: (ss, Qs) => ss?.[us]?.includes(Qs),
        hasFullStateOnlyAtIndex: (ss, Qs) => ss?.[ps]?.includes(Qs),
        hasStreamAtIndex: (ss, Qs) => ss?.[xs]?.includes(Qs)
      },
      PQ = (ss, Qs, fs) => ss(Qs, fs);
    class oQ {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(ss) {
        this.ops = new Uint8Array(Math.max(ss + 1, 1))
      }
      record(ss, Qs) {
        const fs = this.ops[ss];
        0 === fs ? this.ops[ss] = Qs : (fs === ws.DELETE || fs === ws.ADD && Qs === ws.DELETE_AND_ADD) && (this.ops[ss] = ws.DELETE_AND_ADD), ss < 32 ? this.dirtyLow |= 1 << ss : this.dirtyHigh |= 1 << ss - 32
      }
      recordDelete(ss, Qs) {
        this.ops[ss] = Qs, ss < 32 ? this.dirtyLow |= 1 << ss : this.dirtyHigh |= 1 << ss - 32
      }
      recordRaw(ss, Qs) {
        this.record(ss, Qs)
      }
      operationAt(ss) {
        const Qs = this.ops[ss];
        return 0 === Qs ? void 0 : Qs
      }
      setOperationAt(ss, Qs) {
        this.ops[ss] = Qs
      }
      forEach(ss) {
        this.forEachWithCtx(ss, PQ)
      }
      forEachWithCtx(ss, Qs) {
        let fs = this.dirtyLow,
          Ts = this.dirtyHigh;
        const ws = this.ops;
        for (; 0 !== fs;) {
          const Ts = fs & -fs,
            Ds = 31 - Math.clz32(Ts);
          fs ^= Ts, Qs(ss, Ds, ws[Ds])
        }
        for (; 0 !== Ts;) {
          const fs = Ts & -Ts,
            Ds = 31 - Math.clz32(fs) + 32;
          Ts ^= fs, Qs(ss, Ds, ws[Ds])
        }
      }
      size() {
        return sf(this.dirtyLow) + sf(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class SQ {
      qO = new Map;
      pureOps = [];
      record(ss, Qs) {
        const fs = this.qO.get(ss);
        void 0 === fs ? this.qO.set(ss, Qs) : (fs === ws.DELETE || fs === ws.ADD && Qs === ws.DELETE_AND_ADD) && this.qO.set(ss, ws.DELETE_AND_ADD)
      }
      recordDelete(ss, Qs) {
        this.qO.set(ss, Qs)
      }
      recordRaw(ss, Qs) {
        this.qO.set(ss, Qs)
      }
      recordPure(ss) {
        this.pureOps.push([this.qO.size, ss])
      }
      operationAt(ss) {
        return this.qO.get(ss)
      }
      setOperationAt(ss, Qs) {
        this.qO.has(ss) && this.qO.set(ss, Qs)
      }
      forEach(ss) {
        this.forEachWithCtx(ss, PQ)
      }
      forEachWithCtx(ss, Qs) {
        const fs = this.pureOps;
        if (fs.length > 0) {
          let Ts = 0,
            ws = 0;
          for (const [Ds, Ks] of this.qO) {
            for (; Ts < fs.length && fs[Ts][0] <= ws;) {
              const ws = fs[Ts++][1];
              Qs(ss, -ws, ws)
            }
            Qs(ss, Ds, Ks), ws++
          }
          for (; Ts < fs.length;) {
            const ws = fs[Ts++][1];
            Qs(ss, -ws, ws)
          }
        } else
          for (const [Ts, ws] of this.qO) Qs(ss, Ts, ws)
      }
      size() {
        return this.qO.size + this.pureOps.length
      }
      has() {
        return this.qO.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.qO.clear(), this.pureOps.length = 0
      }
      shift(ss) {
        const Qs = new Map;
        for (const [fs, Ts] of this.qO) Qs.set(fs + ss, Ts);
        this.qO = Qs
      }
    }

    function sf(ss) {
      return 16843009 * ((ss = (858993459 & (ss -= ss >>> 1 & 1431655765)) + (ss >>> 2 & 858993459)) + (ss >>> 4) & 252645135) >>> 24
    }

    function Qf(ss) {
      if (void 0 === ss) return 0;
      let Qs = 0;
      for (let fs = 0, Ts = ss.length; fs < Ts; fs++) {
        const Ts = ss[fs];
        Ts < 32 && (Qs |= 1 << Ts)
      }
      return Qs
    }

    function ff(ss) {
      const Qs = ss.constructor;
      if (Object.prototype.hasOwnProperty.call(Qs, ks)) return Qs[ks];
      const fs = Qs[Symbol.metadata],
        Ts = RQ.isValidInstance(ss),
        ws = (fs?.[ds]?.length ?? 0) > 0,
        Ds = function(ss) {
          const Qs = [],
            fs = [],
            Ts = [],
            ws = [],
            Ds = ss?.[Zs];
          if (void 0 === Ds) return {
            names: Qs,
            types: fs,
            tags: Ts,
            encoders: ws
          };
          const Ks = ss[hs];
          for (let ls = 0; ls <= Ds; ls++) {
            const Ds = ss[ls];
            void 0 !== Ds ? (Qs[ls] = Ds.name, fs[ls] = Ds.type, Ts[ls] = Ds.tag, ws[ls] = Ks?.[ls]) : (Qs[ls] = void 0, fs[ls] = void 0, Ts[ls] = void 0, ws[ls] = void 0)
          }
          return {
            names: Qs,
            types: fs,
            tags: Ts,
            encoders: ws
          }
        }(fs),
        Ks = Ts && !ws ? void 0 : Qs[Hs],
        ls = {
          encoder: Qs[vs],
          filter: Ks,
          metadata: fs,
          isSchema: Ts,
          filterBitmask: Ts ? Qf(fs?.[ds]) : 0,
          hasAnyFullStateOnly: (fs?.[ps]?.length ?? 0) > 0,
          hasAnyUnreliable: (fs?.[rs]?.length ?? 0) > 0,
          hasAnyStream: (fs?.[xs]?.length ?? 0) > 0,
          hasAnyView: ws,
          fullStateOnlyBitmask: Qf(fs?.[ps]),
          unreliableBitmask: Qf(fs?.[rs]),
          streamBitmask: Qf(fs?.[xs]),
          names: Ds.names,
          types: Ds.types,
          tags: Ds.tags,
          encoders: Ds.encoders
        };
      return Object.defineProperty(Qs, ks, {
        value: ls,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), ls
    }

    function Tf(ss, Qs) {
      if (void 0 !== ss.parentRef && Qs(ss.parentRef, ss._parentIndex)) return !0;
      for (let fs = ss.extraParents; void 0 !== fs; fs = fs.next)
        if (Qs(fs.ref, fs.index)) return !0;
      return !1
    }
    const wf = (ss, Qs) => {
        ss.isFieldUnreliable(Qs) ? ss.ensureUnreliableRecorder().record(Qs, ws.ADD) : ss.record(Qs, ws.ADD)
      },
      Df = (ss, Qs) => ss(Qs);

    function Kf(ss, Qs, fs) {
      const Ts = ss.refTarget;
      if (void 0 !== Ts[Ms]) {
        if (ss.isPatchOnly) return;
        if (Array.isArray(Ts.items)) {
          const ss = Ts.items;
          for (let Ts = 0, ws = ss.length; Ts < ws; Ts++) void 0 !== ss[Ts] && fs(Qs, Ts)
        } else if (void 0 !== Ts.journal)
          for (const [ss, ws] of Ts.journal.keyByIndex) Ts.$items.has(ws) && fs(Qs, ss);
        else if (void 0 !== Ts.$items)
          for (const ss of Ts.$items.keys()) fs(Qs, ss)
      } else {
        const ws = ss.metadata;
        if (!ws) return;
        const Ds = ws[Zs] ?? -1,
          Ks = ws[Is],
          ls = ss.encDescriptor.names;
        for (let ss = 0; ss <= Ds; ss++) {
          const ws = ls[ss];
          if (void 0 === ws) continue;
          if (Ks && Ks.includes(ss)) continue;
          const Ds = Ts[ws];
          void 0 !== Ds && null !== Ds && fs(Qs, ss)
        }
      }
    }

    function lf(ss, Qs, fs, Ts) {
      ! function(ss, Qs, fs) {
        if (!Qs) return;
        const Ts = Qs[As],
          ws = !Ts._isSchema;
        let Ds;
        ws ? (Qs = Ts.parent, fs = Ts.parentIndex, Ds = Qs?.[As].metadata) : Ds = Ts.metadata;
        const Ks = (Ds?.[us]?.includes(fs) ? Zf : 0) | (Ds?.[ps]?.includes(fs) ? Lf : 0),
          ls = Ts.flags & Jf | Ks,
          Fs = ss.flags;
        ss.flags = Fs | ls;
        ls & ~Fs & Lf && (ss.reset(), ss.unreliableRecorder?.reset());
        const vs = ss.root?.types;
        if (!vs?.hasFilters) return;
        const Us = Ds?.[ds]?.includes(fs) ?? !1,
          Hs = Ds?.[xs]?.includes(fs) ?? !1,
          as = Ts.isFiltered || Us || Hs;
        if (ss.isFiltered = as, Hs && !ws) {
          ss.isStreamCollection = !0;
          const Qs = LQ(ss.ref);
          if (void 0 === Qs.priority) {
            const ss = RQ.getStreamPriority(Ds, fs);
            void 0 !== ss && (Qs.priority = ss)
          }
          ss.root?.registerStream(ss.ref)
        }
        if (as) {
          const Qs = vf(ss);
          ss.isVisibilitySharedWithParent = Ts.isFiltered && Qs && !Hs && (!Us || ws && Ds[fs].tag !== eT)
        }
      }(ss, Qs, fs), ss.isFullStateOnly || (ss.has() && ss.root?.enqueueChangeTree(ss), ss.unreliableRecorder?.has() && ss.root?.enqueueUnreliable(ss), ss.has() || ss.unreliableRecorder?.has() || ss.root?.enqueueChangeTree(ss))
    }

    function Ff(ss) {
      const Qs = ss.pendingFilterRefresh;
      for (let fs = 0; fs < Qs.length; fs++) {
        const ss = Qs[fs];
        0 !== (ss.flags & tf) && Uf(ss)
      }
      Qs.length = 0
    }

    function vf(ss) {
      return ss._isSchema || "string" !== typeof ss.refTarget[Ms]
    }

    function Uf(ss) {
      ss.flags &= ~tf;
      const Qs = ss.root;
      if (void 0 === Qs || void 0 === ss.parentRef) return;
      const fs = vf(ss);
      let Ts = Af(ss, ss.parentRef, ss._parentIndex, fs);
      for (let Ds = ss.extraParents; void 0 !== Ds && Ts !== Of; Ds = Ds.next) Ts |= Af(ss, Ds.ref, Ds.index, fs);
      if (0 === Ts) return;
      ss.isVisibilitySharedWithParent = 0 !== (Ts & Bf);
      const ws = 0 === (Ts & af);
      ws !== ss.isFiltered && (ss.isFiltered = ws, ws || ss.isFullStateOnly || (ss.forEachLiveWithCtx(ss, wf), ss.has() && Qs.enqueueChangeTree(ss), ss.unreliableRecorder?.has() && Qs.enqueueUnreliable(ss)), ss.forEachChildWithCtx(ss, Mf))
    }
    const Hf = 1,
      af = 2,
      Bf = 4,
      Of = Hf | af | Bf;

    function Af(ss, Qs, fs, Ts) {
      const ws = Qs[As];
      if (ws.root !== ss.root || ! function(ss, Qs, fs) {
          const Ts = Qs.refTarget;
          if (Qs.isArray) {
            const Qs = Ts.items,
              ws = Qs[fs];
            if (void 0 !== ws && ws[As] === ss) return !0;
            for (let fs = 0, Ts = Qs.length; fs < Ts; fs++) {
              const Ts = Qs[fs];
              if (void 0 !== Ts && Ts[As] === ss) return !0
            }
            return !1
          }
          const ws = Qs.getValue(fs);
          return void 0 !== ws && ws[As] === ss
        }(ss, ws, fs)) return 0;
      ws.flags & tf && Uf(ws);
      let Ds = Hf;
      if (ws._isSchema) {
        void 0 !== ws.encDescriptor.tags[fs] || ws.isFieldStream(fs) || (ws.isFiltered ? Ts && (Ds |= Bf) : Ds |= af)
      } else if (ws.isFiltered) {
        if (Ts && !ws.isStreamCollection) {
          const ss = ws.parent?.[As];
          (ss?._isSchema ? ss.encDescriptor.tags[ws.parentIndex] : void 0) !== eT && (Ds |= Bf)
        }
      } else Ds |= af;
      return Ds
    }
    const Mf = (ss, Qs, fs) => {
      Uf(Qs)
    };

    function yf(ss, Qs, fs, Ts) {
      if (ss.addParent(Qs, Ts), !fs) return;
      const ws = fs.add(ss);
      fs !== ss.root && (ss.root = fs, lf(ss, Qs, Ts));
      const Ds = Qs?.[As];
      if (void 0 !== Ds && void 0 !== Ds.subscribedViews && void 0 !== Qs[Ms] && function(ss, Qs, fs, Ts) {
          const ws = ss.subscribedViews;
          if (void 0 === ws) return;
          const Ds = ss.isStreamCollection,
            Ks = Ds ? ss.ref : void 0,
            ls = Ds ? void 0 : fs[As];
          for (let Fs = 0, vs = ws.length; Fs < vs; Fs++) {
            let ss = ws[Fs];
            for (; 0 !== ss;) {
              const fs = ss & -ss;
              ss ^= fs;
              const vs = 32 * Fs + (31 - Math.clz32(fs)),
                Us = Ts.activeViews.get(vs),
                Hs = Us?.deref();
              void 0 !== Hs ? Ds ? uQ(Ks, vs, Qs) : void 0 !== ls && Hs.markVisible(ls) : ws[Fs] &= ~fs
            }
          }
        }(Ds, Ts, ss.ref, fs), ws) {
        let Qs = Gf[jf];
        void 0 === Qs && (Qs = {
          parentRef: void 0,
          root: void 0
        }, Gf[jf] = Qs), Qs.parentRef = ss.ref, Qs.root = fs, jf++, nf(ss, Qs, Cf), jf--
      }
    }

    function ef(ss, Qs, fs) {
      ss(Qs, fs)
    }

    function nf(ss, Qs, fs) {
      const Ts = ss.refTarget;
      if (Ts[Ms]) {
        if ("string" !== typeof Ts[Ms]) {
          const ss = Ts.items;
          if (void 0 !== ss)
            for (let Ts = 0, ws = ss.length; Ts < ws; Ts++) {
              const ws = ss[Ts];
              ws && fs(Qs, ws[As], Ts)
            } else {
              const ss = Ts.$items,
                ws = Ts._collectionIndexes;
              for (const Ts of ss.keys()) {
                const Ds = ss.get(Ts);
                Ds && fs(Qs, Ds[As], ws?.[Ts] ?? Ts)
              }
            }
        }
      } else {
        const ws = ss.metadata,
          Ds = ws?.[Ls];
        if (!Ds) return;
        const Ks = ss.encDescriptor.names;
        for (let ss = 0, ls = Ds.length; ss < ls; ss++) {
          const ws = Ds[ss],
            ls = Ts[Ks[ws]];
          ls && fs(Qs, ls[As], ws)
        }
      }
    }

    function Nf(ss, Qs, fs) {
      Qs.root !== ss ? Qs.setRoot(ss) : ss.add(Qs)
    }
    const Gf = [];
    let jf = 0;

    function Cf(ss, Qs, fs) {
      if (Qs.root === ss.root) return ss.root.add(Qs), void ss.root.moveNextToParent(Qs);
      Qs.setParent(ss.parentRef, ss.root, fs)
    }

    function kf(ss, Qs, fs) {
      const Ts = (3 & fs) << 3;
      return fs < 4 ? ss >>> Ts & 255 : Qs >>> Ts & 255
    }
    const hf = (ss, Qs, fs) => ss(Qs, fs);
    const Zf = 16,
      Lf = 32,
      df = 128,
      tf = 256,
      Jf = Zf | Lf;
    class rf {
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
        return 0 !== (this.flags & Zf)
      }
      set isPatchOnly(ss) {
        this.flags = ss ? this.flags | Zf : this.flags & ~Zf
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & Lf)
      }
      set isFullStateOnly(ss) {
        this.flags = ss ? this.flags | Lf : this.flags & ~Lf
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(ss) {
        this.flags = ss ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & df)
      }
      set needsRestage(ss) {
        this.flags = ss ? this.flags | df : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new oQ(this.metadata?.[Zs] ?? 0) : new SQ), this.unreliableRecorder
      }
      isFieldUnreliable(ss) {
        const Qs = this.encDescriptor;
        return !!Qs.hasAnyUnreliable && (ss < 32 ? 0 !== (Qs.unreliableBitmask & 1 << ss) : RQ.hasUnreliableAtIndex(this.metadata, ss))
      }
      isFieldFullStateOnly(ss) {
        if (this.isFullStateOnly) return !0;
        const Qs = this.encDescriptor;
        return !!Qs.hasAnyFullStateOnly && (ss < 32 ? 0 !== (Qs.fullStateOnlyBitmask & 1 << ss) : RQ.hasFullStateOnlyAtIndex(this.metadata, ss))
      }
      isFieldStream(ss) {
        const Qs = this.encDescriptor;
        return !!Qs.hasAnyStream && (ss < 32 ? 0 !== (Qs.streamBitmask & 1 << ss) : RQ.hasStreamAtIndex(this.metadata, ss))
      }
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
        this.ref = ss, this.refTarget = Qs;
        const fs = ff(ss);
        this.encDescriptor = fs, this.metadata = fs.metadata;
        const Ts = fs.isSchema;
        if (this._isSchema = Ts, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, Ts) {
          const ss = this.metadata?.[Zs] ?? 0;
          ss > 7 && (this.ops = new Uint8Array(ss + 1))
        } else this.collDirty = new Map
      }
      _opAt(ss) {
        const Qs = this.ops;
        if (void 0 !== Qs) return Qs[ss];
        const fs = (3 & ss) << 3;
        return ss < 4 ? this.opsLow >>> fs & 255 : this.opsHigh >>> fs & 255
      }
      _opPut(ss, Qs) {
        const fs = this.ops;
        if (void 0 !== fs) return void(fs[ss] = Qs);
        const Ts = (3 & ss) << 3,
          ws = ~(255 << Ts);
        ss < 4 ? this.opsLow = this.opsLow & ws | Qs << Ts : this.opsHigh = this.opsHigh & ws | Qs << Ts
      }
      _markDirty(ss) {
        ss < 32 ? this.dirtyLow |= 1 << ss : this.dirtyHigh |= 1 << ss - 32
      }
      record(ss, Qs) {
        if (this._isSchema) {
          const fs = this._opAt(ss);
          0 === fs ? this._opPut(ss, Qs) : (fs === ws.DELETE || fs === ws.ADD && Qs === ws.DELETE_AND_ADD) && this._opPut(ss, ws.DELETE_AND_ADD), this._markDirty(ss)
        } else {
          const fs = this.collDirty,
            Ts = fs.get(ss);
          let Ds;
          Ds = void 0 === Ts ? Qs : Ts === ws.DELETE || Ts === ws.ADD && Qs === ws.DELETE_AND_ADD ? ws.DELETE_AND_ADD : Ts, fs.set(ss, Ds)
        }
      }
      recordDelete(ss, Qs) {
        this._isSchema ? (this._opPut(ss, Qs), this._markDirty(ss)) : this.collDirty.set(ss, Qs)
      }
      recordRaw(ss, Qs) {
        this._isSchema ? (this._opPut(ss, Qs), this._markDirty(ss)) : this.collDirty.set(ss, Qs)
      }
      recordPure(ss) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, ss])
      }
      operationAt(ss) {
        if (this._isSchema) {
          const Qs = this._opAt(ss);
          return 0 === Qs ? void 0 : Qs
        }
        return this.collDirty.get(ss)
      }
      setOperationAt(ss, Qs) {
        if (this._isSchema) this._opPut(ss, Qs);
        else {
          const fs = this.collDirty;
          fs.has(ss) && fs.set(ss, Qs)
        }
      }
      forEach(ss) {
        this.forEachWithCtx(ss, hf)
      }
      forEachWithCtx(ss, Qs) {
        if (this._isSchema) {
          let fs = this.dirtyLow,
            Ts = this.dirtyHigh;
          const ws = this.ops;
          if (void 0 !== ws) {
            for (; 0 !== fs;) {
              const Ts = fs & -fs,
                Ds = 31 - Math.clz32(Ts);
              fs ^= Ts, Qs(ss, Ds, ws[Ds])
            }
            for (; 0 !== Ts;) {
              const fs = Ts & -Ts,
                Ds = 31 - Math.clz32(fs) + 32;
              Ts ^= fs, Qs(ss, Ds, ws[Ds])
            }
          } else {
            const Ts = this.opsLow,
              ws = this.opsHigh;
            for (; 0 !== fs;) {
              const Ds = fs & -fs,
                Ks = 31 - Math.clz32(Ds);
              fs ^= Ds, Qs(ss, Ks, kf(Ts, ws, Ks))
            }
          }
          return
        }
        const fs = this.collDirty,
          Ts = this.collPureOps;
        if (void 0 !== Ts && Ts.length > 0) {
          let ws = 0,
            Ds = 0;
          for (const [Ks, ls] of fs) {
            for (; ws < Ts.length && Ts[ws][0] <= Ds;) {
              const fs = Ts[ws++][1];
              Qs(ss, -fs, fs)
            }
            Qs(ss, Ks, ls), Ds++
          }
          for (; ws < Ts.length;) {
            const fs = Ts[ws++][1];
            Qs(ss, -fs, fs)
          }
        } else
          for (const [ws, Ds] of fs) Qs(ss, ws, Ds)
      }
      size() {
        return this._isSchema ? sf(this.dirtyLow) + sf(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(ss, Qs) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const fs = this.collDirty,
          Ts = new Map,
          Ds = !this.paused && !this.isFullStateOnly;
        if (ss > 0)
          for (const [ws, Ks] of fs) ws < ss && Ts.set(ws, Ks);
        if (Ds)
          for (let Ks = 0; Ks < Qs; Ks++) Ts.set(ss + Ks, ws.ADD);
        for (const [ws, Ks] of fs) ws >= ss && Ts.set(ws + Qs, Ks);
        this.collDirty = Ts, Ds && this.root?.enqueueChangeTree(this)
      }
      removeAt(ss, Qs) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const fs = this.collDirty,
          Ts = ss + Qs;
        let ws = !1;
        for (const Ks of fs.keys())
          if (Ks >= Ts) {
            ws = !0;
            break
          } if (!ws) {
          for (let Qs = ss; Qs < Ts; Qs++) fs.delete(Qs);
          return
        }
        const Ds = new Map;
        for (const [Ks, ls] of fs) Ks < ss ? Ds.set(Ks, ls) : Ks >= Ts && Ds.set(Ks - Qs, ls);
        this.collDirty = Ds
      }
      unshift(ss) {
        this.insertAt(0, ss)
      }
      setRoot(ss) {
        ! function(ss, Qs) {
          ss.root = Qs;
          const fs = Qs.add(ss);
          lf(ss, ss.parent, ss.parentIndex), fs && nf(ss, Qs, Nf)
        }(this, ss)
      }
      setParent(ss, Qs, fs) {
        yf(this, ss, Qs, fs)
      }
      forEachChild(ss) {
        nf(this, ss, ef)
      }
      forEachChildWithCtx(ss, Qs) {
        nf(this, ss, Qs)
      }
      forEachLive(ss) {
        Kf(this, ss, Df)
      }
      forEachLiveWithCtx(ss, Qs) {
        Kf(this, ss, Qs)
      }
      operation(ss) {
        this.paused || this.isFullStateOnly || (this.recordPure(ss), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(ss, Qs, fs) {
        if (!this.paused && !this.isFieldFullStateOnly(ss)) {
          if (this.isFieldUnreliable(ss) && !this.isNew) {
            const Ts = this.ensureUnreliableRecorder();
            return fs ? Ts.recordRaw(ss, Qs) : Ts.record(ss, Qs), void this.root?.enqueueUnreliable(this)
          }
          fs ? this.recordRaw(ss, Qs) : this.record(ss, Qs), this.root?.enqueueChangeTree(this)
        }
      }
      change(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ws.ADD;
        this._routeAndRecord(ss, Qs, !1)
      }
      indexedOperation(ss, Qs) {
        this._routeAndRecord(ss, Qs, !0)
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
        const Qs = this.paused;
        this.paused = !0;
        try {
          return ss()
        } finally {
          this.paused = Qs
        }
      }
      markDirty(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ws.ADD;
        const fs = this.paused;
        this.paused = !1;
        try {
          this.change(ss, Qs)
        } finally {
          this.paused = fs
        }
      }
      getValue(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[as](ss, Qs)
      }
      delete(ss, Qs) {
        if (void 0 === ss) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${ss}'`)
          } catch (vw) {
            console.warn(vw)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(ss)) return this.getValue(ss);
        const fs = this.isFieldUnreliable(ss) && !this.isNew;
        fs ? this.ensureUnreliableRecorder().recordDelete(ss, Qs ?? ws.DELETE) : this.recordDelete(ss, Qs ?? ws.DELETE);
        const Ts = this.getValue(ss);
        return Ts && Ts[As] && this.root?.remove(Ts[As]), fs ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), Ts
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[es]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[es]?.()
      }
      discard() {
        this._isSchema || this.refTarget[es]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const ss = ss => {
          if (ss < 0) return;
          const Qs = this.getValue(ss);
          Qs && Qs[As] && Qs[As].discardAll()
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
      addParent(ss, Qs) {
        ! function(ss, Qs, fs) {
          if (ss.parentRef) {
            if (ss.parentRef[As] === Qs[As]) return void(ss._parentIndex = fs);
            if (Tf(ss, ((ss, fs) => ss[As] === Qs[As]))) return void(ss._parentIndex = fs)
          }
          void 0 === ss.parentRef ? (ss.parentRef = Qs, ss._parentIndex = fs) : (ss.extraParents = {
            ref: ss.parentRef,
            index: ss._parentIndex,
            next: ss.extraParents
          }, ss.parentRef = Qs, ss._parentIndex = fs)
        }(this, ss, Qs)
      }
      setParentIndex(ss, Qs) {
        ! function(ss, Qs, fs) {
          if (void 0 !== ss.extraParents)
            if (ss.parentRef[As] !== Qs[As]) {
              for (let Ts = ss.extraParents; void 0 !== Ts; Ts = Ts.next)
                if (Ts.ref[As] === Qs[As]) return void(Ts.index = fs)
            } else ss._parentIndex = fs;
          else ss._parentIndex = fs
        }(this, ss, Qs)
      }
      removeParent() {
        return function(ss, Qs) {
          if (ss.parentRef && ss.parentRef[As] === Qs[As]) return ss.extraParents ? (ss.parentRef = ss.extraParents.ref, ss._parentIndex = ss.extraParents.index, ss.extraParents = ss.extraParents.next) : (ss.parentRef = void 0, ss._parentIndex = void 0), !0;
          let fs = ss.extraParents,
            Ts = null;
          for (; fs;) {
            if (fs.ref[As] === Qs[As]) return Ts ? Ts.next = fs.next : ss.extraParents = fs.next, !0;
            Ts = fs, fs = fs.next
          }
          return void 0 === ss.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(ss) {
        return function(ss, Qs) {
          if (void 0 !== ss.parentRef && Qs(ss.parentRef, ss._parentIndex)) return {
            ref: ss.parentRef,
            index: ss._parentIndex
          };
          for (let fs = ss.extraParents; void 0 !== fs; fs = fs.next)
            if (Qs(fs.ref, fs.index)) return {
              ref: fs.ref,
              index: fs.index
            }
        }(this, ss)
      }
      hasParent(ss) {
        return Tf(this, ss)
      }
      indexInParent(ss) {
        return function(ss, Qs) {
          if (ss.parentRef && ss.parentRef[As] === Qs[As]) return ss._parentIndex;
          for (let fs = ss.extraParents; void 0 !== fs; fs = fs.next)
            if (fs.ref[As] === Qs[As]) return fs.index
        }(this, ss)
      }
      getAllParents() {
        return function(ss) {
          const Qs = [];
          ss.parentRef && Qs.push({
            ref: ss.parentRef,
            index: ss._parentIndex
          });
          let fs = ss.extraParents;
          for (; fs;) Qs.push({
            ref: fs.ref,
            index: fs.index
          }), fs = fs.next;
          return Qs
        }(this)
      }
    }
    class uf {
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
        const Qs = this.ref;
        if (Qs[Ms]) {
          if ("string" !== typeof Qs[Ms])
            for (const [fs, Ts] of Qs.entries()) Ts && ss(Ts[As], Qs._collectionIndexes?.[fs] ?? fs);
          return
        }
        const fs = Qs.constructor,
          Ts = fs?.[Symbol.metadata];
        if (!Ts) return;
        const ws = Ts[Ls] ?? [];
        for (let Ds = 0; Ds < ws.length; Ds++) {
          const fs = ws[Ds],
            Ks = Qs[Ts[fs].name];
          Ks && ss(Ks[As], fs)
        }
      }
      forEachChildWithCtx(ss, Qs) {
        this.forEachChild(((fs, Ts) => Qs(ss, fs, Ts)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function If(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
      var fs;
      Object.defineProperty(ss, As, {
        value: (fs = Qs, new uf(fs)),
        enumerable: !1,
        writable: !0
      })
    }

    function pf(ss, Qs, fs, Ts, Ds, Ks, Fs) {
      void 0 !== Fs ? Fs(Qs, Ts, Ks) : "string" === typeof fs ? TQ[fs]?.(Qs, Ts, Ks) : null != fs[Symbol.metadata] ? (TQ.number(Qs, Ts[ls], Ks), (Ds & ws.ADD) === ws.ADD && ss.tryEncodeTypeId(Qs, fs, Ts.constructor, Ks)) : TQ.number(Qs, Ts[ls], Ks)
    }
    const xf = function(ss, Qs, fs, Ts, Ds, Ks, ls, Fs) {
        if (Qs[Ks.offset++] = 255 & (Ts | Ds), Ds === ws.DELETE) return;
        const vs = fs.encDescriptor,
          Us = fs.ref,
          Hs = Us[cs][Ts] ?? Us[vs.names[Ts]];
        pf(ss, Qs, vs.types[Ts], Hs, Ds, Ks, vs.encoders[Ts])
      },
      qf = function(ss, Qs, fs, Ts, Ds, Ks) {
        if (Qs[Ks.offset++] = 255 & Ds, TQ.number(Qs, Ts, Ks), Ds === ws.DELETE) return;
        const ls = fs.ref;
        if ((Ds & ws.ADD) === ws.ADD) {
          const ss = ls.$indexes.get(Ts);
          TQ.string(Qs, ss, Ks)
        }
        pf(ss, Qs, ls[Ms], ls[as](Ts), Ds, Ks)
      },
      mf = function(ss, Qs, fs, Ts, Ds, Ks) {
        if (Qs[Ks.offset++] = 255 & Ds, TQ.number(Qs, Ts, Ks), Ds === ws.DELETE) return;
        const ls = fs.ref;
        pf(ss, Qs, ls[Ms], ls[as](Ts), Ds, Ks)
      },
      Vf = function(ss, Qs, fs, Ts, Ds, Ks) {
        const ls = fs.ref;
        (Ds & ws.ADD) === ws.ADD && "function" === typeof ls.set ? qf(ss, Qs, fs, Ts, Ds, Ks) : mf(ss, Qs, fs, Ts, Ds, Ks)
      },
      Ef = function(ss, Qs, fs, Ts, Ds, Ks, Fs, vs) {
        const Us = fs.refTarget,
          Hs = Us[Ms],
          Bs = "string" !== typeof Hs;
        let Os;
        if (vs && fs.isFiltered && Bs) {
          const ss = Us.tmpItems[Ts];
          if (!ss) return;
          if (Os = ss[ls], Ds === ws.DELETE) Ds = ws.DELETE_BY_REFID;
          else if ((Ds & ws.ADD) === ws.ADD) Ds = ws.ADD_BY_REFID;
          else if ((Ds & ws.MOVE) === ws.MOVE) return
        } else if (Ds === ws.DELETE && Bs) {
          const ss = Us.tmpItems[Ts];
          if (!ss) return;
          Os = ss[ls], Ds = ws.DELETE_BY_REFID
        } else Os = Ts;
        if (Qs[Ks.offset++] = 255 & Ds, TQ.number(Qs, Os, Ks), Ds === ws.DELETE || Ds === ws.DELETE_BY_REFID) return;
        pf(ss, Qs, Hs, Us[as](Ts, Fs), Ds, Ks)
      };

    function zf(ss, Qs, fs, Ts, Ds, Ks, Fs) {
      const vs = ss.resyncVisited;
      let Us = vs.get(ss.currentRefId);
      if (void 0 === Us && vs.set(ss.currentRefId, Us = new Set), Us.add(Ts), void 0 !== Ds && fs === ws.ADD && Ds !== Ks) {
        const fs = Ds[ls];
        void 0 !== fs && (ss.root.removeRef(fs), Fs?.push({
          ref: Qs,
          refId: ss.currentRefId,
          op: ws.DELETE,
          dynamicIndex: Ts,
          value: void 0,
          previousValue: Ds
        }))
      }
    }

    function Yf(ss, Qs, fs, Ts) {
      const ws = Qs[ls];
      if (void 0 === ws || fs.has(ws)) return;
      fs.add(ws);
      const Ds = Qs.constructor[Symbol.metadata],
        Ks = Ds?.[Ls];
      if (void 0 === Ks) return;
      const Fs = Ds[us];
      for (let ls = 0; ls < Ks.length; ls++) {
        const ws = Ks[ls];
        if (void 0 !== Fs && Fs.includes(ws)) continue;
        const vs = Ds[ws],
          Us = Qs[vs.name];
        Us && (rT.is(vs.type) ? Yf(ss, Us, fs, Ts) : gf(ss, Us, fs, Ts))
      }
    }

    function gf(ss, Qs, fs, Ts) {
      const Ds = Qs[ys] ?? Qs,
        Ks = Ds[ls];
      if (void 0 === Ks || fs.has(Ks)) return;
      fs.add(Ks);
      const Fs = ss.resyncVisited.get(Ks);
      if (void 0 === Fs) return;
      const vs = ss.root;
      Ds[Os](Fs, ((ss, fs) => {
        Ts?.push({
          ref: Qs,
          refId: Ks,
          op: ws.DELETE,
          dynamicIndex: fs,
          value: void 0,
          previousValue: ss
        });
        const Ds = ss?.[ls];
        void 0 !== Ds && vs.removeRef(Ds)
      }), (Qs => {
        rT.isSchema(Qs) && Yf(ss, Qs, fs, Ts)
      }))
    }
    const bf = 1,
      Wf = 2,
      Xf = 3,
      Rf = 4,
      Pf = 5;

    function of(ss, Qs, fs, Ts, Ds, Ks, Fs, vs, Us) {
      const Hs = ss.root;
      let as;
      if ((Qs & ws.DELETE) === ws.DELETE) {
        const ss = Ds?.[ls];
        void 0 !== ss && Hs.removeRef(ss), Qs !== ws.DELETE_AND_ADD && fs[Bs](Ts), as = void 0
      }
      if (Qs === ws.DELETE);
      else if ("string" === typeof Ks) as = cQ[Ks](Fs, vs);
      else if (qQ(Ks)) as = function(ss, Qs, fs) {
        return iQ(ss, (0, cQ[ss.wire])(Qs, fs))
      }(Ks.quantized, Fs, vs);
      else if (rT.is(Ks)) {
        const fs = cQ.number(Fs, vs);
        if (as = Hs.refs.get(fs), (Qs & ws.ADD) === ws.ADD) {
          const Ts = ss.getInstanceType(Fs, vs, Ks);
          as || (as = ss.createInstanceOfType(Ts)), Hs.addRef(fs, as, as !== Ds || Qs === ws.DELETE_AND_ADD && as === Ds)
        }
      } else {
        const fs = (Os = Object.keys(Ks)[0], GQ[Os]),
          Ts = cQ.number(Fs, vs);
        null !== ss.resyncVisited && function(ss, Qs) {
          const fs = ss.resyncVisited;
          fs.has(Qs) || fs.set(Qs, new Set)
        }(ss, Ts);
        const Bs = Hs.refs.has(Ts) ? Ds || Hs.refs.get(Ts) : fs.constructor.initializeForDecoder();
        if (as = Bs.clone(!0), as[Ms] = Object.values(Ks)[0], Ds) {
          let ss = Ds[ls];
          if (void 0 !== ss && Ts !== ss) {
            (Qs & ws.DELETE) !== ws.DELETE && Hs.removeRef(ss);
            const fs = Ds.entries();
            let Ts;
            for (;
              (Ts = fs.next()) && !Ts.done;) {
              const [Qs, fs] = Ts.value;
              "object" === typeof fs && (ss = fs[ls]), Us?.push({
                ref: Ds,
                refId: ss,
                op: ws.DELETE,
                field: Qs,
                value: void 0,
                previousValue: fs
              })
            }
          }
        }
        Hs.addRef(Ts, as, Bs !== Ds || Qs === ws.DELETE_AND_ADD && Bs === Ds)
      }
      var Os;
      return as
    }
    const Sf = function(ss, Qs, fs, Ts, ws) {
        const Ds = Qs[fs.offset++],
          Ks = Ts.constructor[Symbol.metadata],
          ls = Ds >> 6 << 6,
          Fs = Ds % (ls || 255),
          vs = Ks[Fs];
        if (void 0 === vs) return console.warn("@colyseus/schema: field not defined at", {
          index: Fs,
          ref: Ts.constructor.name,
          metadata: Ks
        }), -1;
        const Us = !0 === vs.deprecated,
          Hs = Us ? void 0 : Ts[as](Fs),
          Bs = of(ss, ls, Ts, Fs, Hs, vs.type, Qs, fs, ws);
        Us || (null !== Bs && void 0 !== Bs && (Ts[vs.name] = Bs), Hs !== Bs && ws?.push({
          ref: Ts,
          refId: ss.currentRefId,
          op: ls,
          field: vs.name,
          value: Bs,
          previousValue: Hs
        }))
      },
      sT = function(ss, Qs, fs, Ts, Ds) {
        const Ks = Ts[ys] ?? Ts,
          ls = Qs[fs.offset++];
        if (ls === ws.CLEAR) return ss.removeChildRefs(Ks, Ds), void Ks.clear();
        const Fs = cQ.number(Qs, fs),
          vs = Ks[Ms],
          Us = Ks.constructor.COLLECTION_KIND;
        let Hs;
        (ls & ws.ADD) === ws.ADD ? Us === bf ? (Hs = cQ.string(Qs, fs), Ks.setIndex(Fs, Hs)) : Hs = Fs : Hs = Ks.getIndex(Fs);
        const Bs = Ks[as](Fs),
          Os = of(ss, ls, Ts, Fs, Bs, vs, Qs, fs, Ds);
        if (null !== ss.resyncVisited && zf(ss, Ts, ls, Hs, Bs, Os, Ds), null !== Os && void 0 !== Os) switch (Us) {
          case bf:
            Ks.$items.set(Hs, Os);
            break;
          case Wf:
            Ks.$setAt(Fs, Os, null !== ss.resyncVisited && ls === ws.ADD ? ws.REPLACE : ls);
            break;
          case Xf:
          case Rf:
          case Pf:
            Ks.$items.has(Fs) || (Ks.$items.set(Fs, Os), "number" === typeof Ks.$refId && Fs >= Ks.$refId && (Ks.$refId = Fs + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${Ks.constructor?.name} \u2014 item at index ${Fs} was not stored.`)
        }
        Bs !== Os && Ds?.push({
          ref: Ts,
          refId: ss.currentRefId,
          op: ls,
          dynamicIndex: Hs,
          value: Os,
          previousValue: Bs
        })
      },
      QT = function(ss, Qs, fs, Ts, Ds) {
        const Ks = Ts[ys] ?? Ts;
        let ls, Fs = Qs[fs.offset++];
        if (Fs === ws.CLEAR) return ss.removeChildRefs(Ks, Ds), void Ks.clear();
        if (Fs === ws.REVERSE) return void Ks.items.reverse();
        if (Fs === ws.DELETE_BY_REFID) {
          const Fs = cQ.number(Qs, fs),
            vs = ss.root.refs.get(Fs);
          if (void 0 === vs) return;
          if (ss.root.removeRef(Fs), ls = Ks.findIndex((ss => ss === vs)), -1 === ls) return;
          return Ks[Bs](ls), void Ds?.push({
            ref: Ts,
            refId: ss.currentRefId,
            op: ws.DELETE,
            dynamicIndex: ls,
            value: void 0,
            previousValue: vs
          })
        }
        if (Fs === ws.ADD_BY_REFID) {
          const Ts = cQ.number(Qs, fs),
            ws = ss.root.refs.get(Ts);
          ws && (ls = Ks.findIndex((ss => ss === ws))), -1 !== ls && void 0 !== ls || (ls = Ks.length)
        } else ls = cQ.number(Qs, fs);
        const vs = Ks[Ms];
        let Us = ls;
        const Hs = Ks.items[ls],
          as = of(ss, Fs, Ts, ls, Hs, vs, Qs, fs, Ds);
        null !== ss.resyncVisited && zf(ss, Ts, Fs, ls, Hs, as, Ds), null !== as && void 0 !== as && as !== Hs && Ks.$setAt(ls, as, null !== ss.resyncVisited && Fs === ws.ADD ? ws.REPLACE : Fs), Hs !== as && Ds?.push({
          ref: Ts,
          refId: ss.currentRefId,
          op: Fs,
          dynamicIndex: Us,
          value: as,
          previousValue: Hs
        })
      };
    class fT extends Error {}

    function TT(ss, Qs, fs, Ts) {
      if (!(ss instanceof Qs)) throw new fT(`a '${Qs.name}' was expected, but '${ss&&ss.constructor.name}' was provided in ${fs.constructor.name}#${Ts}`)
    }
    const wT = (ss, Qs) => {
        const fs = ss.toString(),
          Ts = Qs.toString();
        return fs < Ts ? -1 : fs > Ts ? 1 : 0
      },
      DT = {
        get: (ss, Qs) => "symbol" === typeof Qs || isNaN(Qs) ? Reflect.get(ss, Qs) : ss.items[Qs],
        set: (ss, Qs, fs) => {
          if ("symbol" !== typeof Qs && !isNaN(Qs)) {
            if (void 0 === fs || null === fs) ss.$deleteAt(Qs);
            else {
              let Ts;
              if (fs[As]) {
                TT(fs, ss[Ms], ss, Qs);
                const Ds = ss.items[Qs];
                ss.isMovingItems ? (Ts = ss.$wireIndex(Number(Qs)), void 0 !== Ds ? fs[As].isNew ? ss[As].indexedOperation(Ts, ws.MOVE_AND_ADD) : (ss[As].getChange(Ts) & ws.DELETE) === ws.DELETE ? ss[As].indexedOperation(Ts, ws.DELETE_AND_MOVE) : ss[As].indexedOperation(Ts, ws.MOVE) : fs[As].isNew && ss[As].indexedOperation(Ts, ws.ADD), fs[As].setParent(ss, ss[As].root, Ts)) : Ts = ss.$changeAt(Number(Qs), fs), void 0 !== Ds && Ds[As].root?.remove(Ds[As])
              } else Ts = ss.$changeAt(Number(Qs), fs);
              ss.items[Qs] = fs, void 0 !== Ts && (ss.tmpItems[Ts] = fs)
            }
            return !0
          }
          return Reflect.set(ss, Qs, fs)
        },
        deleteProperty: (ss, Qs) => ("number" === typeof Qs ? ss.$deleteAt(Qs) : delete ss[Qs], !0),
        has: (ss, Qs) => "symbol" === typeof Qs || isNaN(Number(Qs)) ? Reflect.has(ss, Qs) : Reflect.has(ss.items, Qs)
      };
    class KT {
      [As];
      [ls];
      [ys];
      [Ms];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[vs] = Ef;
      static[Us] = QT;
      static COLLECTION_KIND = Wf;
      static[Hs](ss, Qs, fs) {
        if (!fs) return !0;
        const Ts = ss[ys] ?? ss;
        return "string" === typeof Ts[Ms] || fs.isChangeTreeVisible(Ts.tmpItems[Qs]?.[As])
      }
      static is(ss) {
        return Array.isArray(ss) || void 0 !== ss.array
      }
      static from(ss) {
        return new KT(...Array.from(ss))
      }
      constructor() {
        this[Ms] = void 0, this[ys] = this;
        const ss = new Proxy(this, DT);
        return Object.defineProperty(this, As, {
          value: new rf(ss, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), ss
      }
      static initializeForDecoder() {
        const ss = Object.create(KT.prototype);
        ss.items = [], ss.isMovingItems = !1, ss._needsCompaction = !1, ss[Ms] = void 0, ss[ys] = ss;
        const Qs = new Proxy(ss, DT);
        return If(ss, Qs), Qs
      }
      set length(ss) {
        0 === ss ? this.clear() : ss < this.items.length ? this.splice(ss, this.length - ss) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[As].pause()
      }
      resumeTracking() {
        this[As].resume()
      }
      untracked(ss) {
        return this[As].untracked(ss)
      }
      get isTrackingPaused() {
        return this[As].paused
      }
      push() {
        const ss = this[ys],
          Qs = ss.items,
          fs = ss.tmpItems,
          Ts = ss[As],
          Ds = ss[Ms];
        let Ks = fs.length;
        for (let ls = 0, Fs = arguments.length; ls < Fs; ls++, Ks++) {
          const Fs = ls < 0 || arguments.length <= ls ? void 0 : arguments[ls];
          if (void 0 === Fs || null === Fs) return;
          "object" === typeof Fs && Ds && TT(Fs, Ds, ss, ls), Ts.indexedOperation(Ks, ws.ADD), Qs.push(Fs), fs.push(Fs), Fs[As]?.setParent(this, Ts.root, Ks)
        }
        return Ks
      }
      pop() {
        const ss = this[ys],
          Qs = ss.tmpItems,
          fs = ss.deletedIndexes;
        let Ts = -1;
        for (let Ds = Qs.length - 1; Ds >= 0; Ds--)
          if (!0 !== fs[Ds]) {
            Ts = Ds;
            break
          } if (Ts < 0) return;
        const ws = ss.$isUnsentAdd(Ts);
        return ss[As].delete(Ts), ws ? ss.$cancelAdd(Ts) : fs[Ts] = !0, ss.items.pop()
      }
      at(ss) {
        return ss < 0 && (ss += this.length), this.items[ss]
      }
      $wireIndex(ss) {
        const Qs = this.deletedIndexes;
        if (0 === Qs.length) return ss;
        const fs = this.tmpItems;
        let Ts = 0;
        for (let ws = 0; ws < fs.length; ws++)
          if (!0 !== Qs[ws]) {
            if (Ts === ss) return ws;
            Ts++
          } return fs.length + (ss - Ts)
      }
      $isUnsentAdd(ss) {
        const Qs = this[As];
        return 0 === (576 & Qs.flags) && !Qs.paused && "string" !== typeof this[Ms] && Qs.operationAt(ss) === ws.ADD
      }
      $cancelAdd(ss) {
        let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const fs = this[As],
          Ts = this.tmpItems[ss];
        this.tmpItems.splice(ss, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(ss, 1), fs.removeAt(ss, 1);
        const ws = Ts?.[As];
        void 0 !== ws && void 0 === ws.root && ws.removeParent(this), Qs && this.$reindexChildren(ss)
      }
      $reindexChildren(ss, Qs) {
        if (!this[As].hasFilteredFields) return;
        if ("string" === typeof this[Ms]) return;
        const fs = this.tmpItems,
          Ts = fs.length;
        if (void 0 !== Qs)
          for (; ss < Ts && fs[ss] === Qs[ss];) ss++;
        for (let ws = ss; ws < Ts; ws++) fs[ws]?.[As]?.setParentIndex(this, ws)
      }
      $changeAt(ss, Qs) {
        if (void 0 === Qs || null === Qs) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[ss] === Qs) return;
        const fs = void 0 !== this.items[ss] ? "object" === typeof Qs ? ws.DELETE_AND_ADD : ws.REPLACE : ws.ADD,
          Ts = this.$wireIndex(ss),
          Ds = this[As];
        return Ds.change(Ts, fs), Qs[As]?.setParent(this, Ds.root, Ts), Ts
      }
      $deleteAt(ss, Qs) {
        this[As].delete(this.$wireIndex(ss), Qs)
      }
      $setAt(ss, Qs, fs) {
        fs === ws.ADD && void 0 !== this.items[ss] ? this.items.splice(ss, 0, Qs) : fs === ws.DELETE_AND_MOVE ? (this.items.splice(ss, 1), this.items[ss] = Qs) : (ss > this.items.length && (this._needsCompaction = !0), this.items[ss] = Qs)
      }
      clear() {
        const ss = this[ys];
        if (0 === ss.items.length) return;
        const Qs = ss[As];
        Qs.forEachChild(((ss, fs) => {
          Qs.root?.remove(ss)
        })), Qs.discard(), Qs.operation(ws.CLEAR), ss.items.length = 0, ss.tmpItems.length = 0
      } [ns]() {
        const ss = this[ys] ?? this,
          Qs = ss[As];
        if (Qs.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const fs = ss.items;
        for (let Ts = 0; Ts < fs.length; Ts++) fs[Ts]?.[ns]?.();
        ss.items.length = 0, ss.tmpItems.length = 0, ss.deletedIndexes.length = 0, Qs.recycle(), ss[ls] = void 0
      }
      concat() {
        return new KT(...this.items.concat(...arguments))
      }
      join(ss) {
        return this.items.join(ss)
      }
      reverse() {
        const ss = this[ys],
          Qs = ss[As];
        if (Qs.has() || ss.deletedIndexes.length > 0) {
          const Qs = ss.items.slice().reverse();
          return this.clear(), this.push(...Qs), this
        }
        return Qs.operation(ws.REVERSE), ss.items.reverse(), ss.tmpItems.reverse(), ss.$reindexChildren(0), this
      }
      shift() {
        const ss = this[ys],
          Qs = ss.items;
        if (0 === Qs.length) return;
        const fs = ss[As],
          Ts = ss.deletedIndexes;
        let Ds = 0;
        for (; !0 === Ts[Ds];) Ds++;
        const Ks = ss.$isUnsentAdd(Ds);
        return fs.delete(Ds, ws.DELETE), Ks ? ss.$cancelAdd(Ds) : Ts[Ds] = !0, Qs.shift()
      }
      slice(ss, Qs) {
        const fs = new KT;
        return fs.push(...this.items.slice(ss, Qs)), fs
      }
      sort() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wT;
        const Qs = this[ys];
        Qs.isMovingItems = !0;
        const fs = Qs[As];
        return Qs.items.sort(ss).forEach(((ss, Qs) => fs.change(Qs, ws.REPLACE))), Qs.tmpItems.sort(ss), Qs.$reindexChildren(0), Qs.isMovingItems = !1, this
      }
      splice(ss, Qs) {
        const fs = this[ys],
          Ts = fs[As],
          Ds = fs.items,
          Ks = fs.tmpItems,
          ls = fs.deletedIndexes,
          Fs = Ds.length,
          vs = Ks.length;
        for (var Us = arguments.length, Hs = new Array(Us > 2 ? Us - 2 : 0), as = 2; as < Us; as++) Hs[as - 2] = arguments[as];
        const Bs = Hs.length,
          Os = [];
        for (let ws = 0; ws < vs; ws++) !0 !== ls[ws] && Os.push(ws);
        let Ms;
        if (Fs > ss) {
          void 0 === Qs && (Qs = Fs - ss);
          for (let Ds = ss; Ds < ss + Qs; Ds++) {
            const ss = Os[Ds],
              Qs = fs.$isUnsentAdd(ss);
            Ts.delete(ss, ws.DELETE), Qs ? (Ms ??= []).push(ss) : ls[ss] = !0
          }
        } else Qs = 0;
        if (Bs > 0) {
          const Ds = Os[ss] ?? Fs,
            vs = Math.min(Bs, Qs);
          for (let ss = 0; ss < vs; ss++) {
            const Qs = Ds + ss;
            let fs;
            const Fs = void 0 !== Ms ? Ms.indexOf(Qs) : -1; - 1 !== Fs ? (Ms.splice(Fs, 1), fs = ws.ADD) : fs = ls[Qs] ? ws.DELETE_AND_ADD : ws.ADD, Ts.indexedOperation(Qs, fs), Ks[Qs] = Hs[ss], ls[Qs] = !1, Hs[ss][As]?.setParent(this, Ts.root, Qs)
          }
          const Us = Bs - vs;
          if (Us > 0) {
            const ss = Ds + vs;
            Ts.insertAt(ss, Us);
            for (let Qs = 0; Qs < Us; Qs++) Hs[vs + Qs][As]?.setParent(this, Ts.root, ss + Qs);
            ls.length > 0 && ls.splice(ss, 0, ...new Array(Us).fill(!1)), Ks.splice(ss, 0, ...Hs.slice(vs)), fs.$reindexChildren(ss + Us)
          }
        }
        if (void 0 !== Ms && Ms.length > 0) {
          for (let ss = Ms.length - 1; ss >= 0; ss--) fs.$cancelAdd(Ms[ss], !1);
          fs.$reindexChildren(Ms[0])
        }
        return Ts.root?.enqueueChangeTree(Ts), Ds.splice(ss, Qs, ...Hs)
      }
      unshift() {
        const ss = this[ys],
          Qs = ss[As];
        Qs.unshift(arguments.length);
        for (let Ts = 0; Ts < arguments.length; Ts++)(Ts < 0 || arguments.length <= Ts ? void 0 : arguments[Ts])?.[As]?.setParent(this, Qs.root, Ts);
        const fs = ss.deletedIndexes;
        return fs.length > 0 && fs.unshift(...new Array(arguments.length).fill(!1)), ss.tmpItems.unshift(...arguments), ss.$reindexChildren(arguments.length), ss.items.unshift(...arguments)
      }
      indexOf(ss, Qs) {
        return this.items.indexOf(ss, Qs)
      }
      lastIndexOf(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(ss, Qs)
      }
      every(ss, Qs) {
        return this.items.every(ss, Qs)
      }
      some(ss, Qs) {
        return this.items.some(ss, Qs)
      }
      forEach(ss, Qs) {
        return this.items.forEach(ss, Qs)
      }
      map(ss, Qs) {
        return this.items.map(ss, Qs)
      }
      filter(ss, Qs) {
        return this.items.filter(ss, Qs)
      }
      reduce(ss, Qs) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(ss, Qs) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(ss, Qs) {
        return this.items.find(ss, Qs)
      }
      findIndex(ss, Qs) {
        return this.items.findIndex(ss, Qs)
      }
      fill(ss, Qs, fs) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(ss, Qs, fs) {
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
        return KT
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
      includes(ss, Qs) {
        return this.items.includes(ss, Qs)
      }
      flatMap(ss, Qs) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(ss) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(ss, Qs) {
        const fs = this.items.slice();
        return ss < 0 && (ss += this.length), fs[ss] = Qs, new KT(...fs)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(ss) {
        return this.items.slice().sort(ss)
      }
      toSpliced(ss, Qs) {
        for (var fs = arguments.length, Ts = new Array(fs > 2 ? fs - 2 : 0), ws = 2; ws < fs; ws++) Ts[ws - 2] = arguments[ws];
        const Ds = this.items.slice();
        return Ds.splice.apply(Ds, arguments), Ds
      }
      shuffle() {
        return this.move((ss => {
          let Qs = this.items.length;
          for (; 0 != Qs;) {
            let ss = Math.floor(Math.random() * Qs);
            Qs--, [this[Qs], this[ss]] = [this[ss], this[Qs]]
          }
        }))
      }
      move(ss) {
        return this.isMovingItems = !0, ss(this), this.isMovingItems = !1, this
      } [as](ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const fs = this[ys] ?? this;
        return Qs || fs.deletedIndexes[ss] ? fs.items[ss] : fs.tmpItems[ss] || fs.items[ss]
      } [Bs](ss) {
        const Qs = this[ys] ?? this;
        Qs.items[ss] = void 0, Qs._needsCompaction = !0
      } [es]() {
        const ss = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, ss), this.deletedIndexes.length = 0)
      } [Ns]() {
        const ss = this[ys] ?? this;
        ss._needsCompaction && (ss._needsCompaction = !1, ss.items = ss.items.filter((ss => void 0 !== ss)))
      } [Os](ss, Qs, fs) {
        const Ts = this[ys] ?? this,
          ws = Ts.items;
        let Ds = !1;
        for (let Ks = 0; Ks < ws.length; Ks++) {
          const ls = ws[Ks];
          ss.has(Ks) ? fs(ls) : (Ds = !0, Qs(ls, Ks), Ts[Bs](Ks))
        }
        Ds && Ts[Ns]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((ss => "function" === typeof ss.toJSON ? ss.toJSON() : ss))
      }
      clone(ss) {
        let Qs;
        return ss ? (Qs = new KT, Qs.push(...this.items)) : Qs = new KT(...this.map((ss => ss[As] ? ss.clone() : ss))), Qs
      }
    }
    CQ("array", {
      constructor: KT
    });
    class lT {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(ss) {
        const Qs = this.indexByKey[ss];
        return void 0 === Qs ? void 0 : Qs
      }
      assign(ss) {
        const Qs = this.nextIndex++;
        return this.indexByKey[ss] = Qs, this.keyByIndex.set(Qs, ss), Qs
      }
      snapshot(ss, Qs) {
        (this.snapshots ??= new Map).set(ss, Qs)
      }
      forgetSnapshot(ss) {
        this.snapshots?.delete(ss)
      }
      snapshotAt(ss) {
        return this.snapshots?.get(ss)
      }
      setIndex(ss, Qs) {
        this.keyByIndex.set(ss, Qs), this.indexByKey[Qs] = ss
      }
      keyOf(ss) {
        return this.keyByIndex.get(ss)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [ss] of this.snapshots) {
            const Qs = this.keyByIndex.get(ss);
            void 0 !== Qs && (delete this.indexByKey[Qs], this.keyByIndex.delete(ss))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class FT {
      [As];
      [ls];
      childType;
      [Ms];
      $items = new Map;
      journal = new lT;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ss) {
        (this._stream ??= ZQ()).maxPerTick = ss
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ss) {
        (this._stream ??= ZQ()).priority = ss
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[vs] = qf;
      static[Us] = sT;
      static COLLECTION_KIND = bf;
      static[Hs](ss, Qs, fs) {
        if (!fs || "string" === typeof ss[Ms]) return !0;
        const Ts = ss[as](Qs) ?? ss.journal.snapshotAt(Qs);
        return fs.isChangeTreeVisible(Ts[As])
      }
      static is(ss) {
        return void 0 !== ss.map
      }
      constructor(ss) {
        if (Object.defineProperty(this, As, {
            value: new rf(this),
            enumerable: !1,
            writable: !0
          }), this[Ms] = void 0, ss)
          if (ss instanceof Map || ss instanceof FT) ss.forEach(((ss, Qs) => this.set(Qs, ss)));
          else
            for (const Qs in ss) this.set(Qs, ss[Qs])
      }
      static initializeForDecoder() {
        const ss = Object.create(FT.prototype);
        return ss.$items = new Map, ss.journal = new lT, ss[Ms] = void 0, If(ss), ss
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return FT
      }
      set(ss, Qs) {
        if (void 0 === Qs || null === Qs) throw new Error(`MapSchema#set('${ss}', ${Qs}): trying to set ${Qs} value on '${ss}'.`);
        "object" === typeof Qs && this[Ms] && TT(Qs, this[Ms], this, ss), ss = ss.toString();
        const fs = this[As],
          Ts = void 0 !== Qs[As],
          Ds = this.journal;
        let Ks, ls = Ds.indexOf(ss);
        if (void 0 !== ls) {
          Ks = ws.REPLACE;
          const fs = this.$items.get(ss);
          if (fs === Qs) return;
          Ts && (Ks = ws.DELETE_AND_ADD, void 0 !== fs && fs[As].root?.remove(fs[As])), void 0 !== Ds.snapshotAt(ls) && Ds.forgetSnapshot(ls)
        } else ls = Ds.assign(ss), Ks = ws.ADD;
        return this.$items.set(ss, Qs), Ks === ws.ADD && fs.isStreamCollection ? void 0 !== fs.root && dQ(this, fs.root, ls) : fs.change(ls, Ks), Ts && Qs[As].setParent(this, fs.root, ls), this
      }
      get(ss) {
        return this.$items.get(ss)
      }
      getOrInsert(ss, Qs) {
        return this.$items.has(ss) ? this.$items.get(ss) : (this.set(ss, Qs), Qs)
      }
      getOrInsertComputed(ss, Qs) {
        if (this.$items.has(ss)) return this.$items.get(ss);
        const fs = Qs(ss);
        return this.set(ss, fs), fs
      }
      delete(ss) {
        if (!this.$items.has(ss)) return !1;
        const Qs = this.journal.indexOf(ss),
          fs = this.$items.get(ss),
          Ts = this[As];
        if (Ts.isStreamCollection) {
          const ws = Ts.root;
          let Ds = !1;
          return void 0 !== ws && (Ds = tQ(this, ws, this[ls], Qs)), void 0 !== fs?.[As] && ws?.remove(fs[As]), this.$items.delete(ss), Ds || this.journal.snapshot(Qs, fs), !0
        }
        return this.journal.snapshot(Qs, fs), Ts.delete(Qs), this.$items.delete(ss)
      }
      clear() {
        const ss = this[As];
        ss.discard(), ss.forEachChild(((Qs, fs) => {
          ss.root?.remove(Qs)
        })), this.journal.reset(), this.$items.clear(), ss.operation(ws.CLEAR)
      } [ns]() {
        const ss = this[As];
        if (ss.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((ss => ss?.[ns]?.())), this.$items.clear(), this.journal.reset(), ss.recycle(), this[ls] = void 0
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
        this[As].pause()
      }
      resumeTracking() {
        this[As].resume()
      }
      untracked(ss) {
        return this[As].untracked(ss)
      }
      get isTrackingPaused() {
        return this[As].paused
      }
      setIndex(ss, Qs) {
        this.journal.setIndex(ss, Qs)
      }
      getIndex(ss) {
        return this.journal.keyOf(ss)
      } [as](ss) {
        const Qs = this.journal.keyOf(ss);
        return void 0 !== Qs ? this.$items.get(Qs) : void 0
      } [Bs](ss) {
        const Qs = this.journal.keyOf(ss);
        void 0 !== Qs && (this.$items.delete(Qs), this.journal.keyByIndex.delete(ss))
      } [Os](ss, Qs, fs) {
        let Ts = null;
        if (this.$items.forEach(((ws, Ds) => {
            ss.has(Ds) ? fs(ws) : ((Ts ??= new Set).add(Ds), Qs(ws, Ds))
          })), null !== Ts) {
          Ts.forEach((ss => {
            this.$items.delete(ss), delete this.journal.indexByKey[ss]
          }));
          const ss = [];
          this.journal.keyByIndex.forEach(((Qs, fs) => {
            Ts.has(Qs) && ss.push(fs)
          }));
          for (let Qs = 0; Qs < ss.length; Qs++) this.journal.keyByIndex.delete(ss[Qs])
        }
      } [es]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(ss) {
        IQ(this, ss)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (ss => {
          let [Qs, fs] = ss;
          return [Qs, "function" === typeof fs.toJSON ? fs.toJSON() : fs]
        })))
      }
      clone(ss) {
        let Qs;
        return ss ? Qs = Object.assign(new FT, this) : (Qs = new FT, this.forEach(((ss, fs) => {
          ss[As] ? Qs.set(fs, ss.clone()) : Qs.set(fs, ss)
        }))), Qs
      }
    }
    CQ("map", {
      constructor: FT
    });
    class vT {
      [As];
      [ls];
      [Ms];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ss) {
        (this._stream ??= ZQ()).maxPerTick = ss
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ss) {
        (this._stream ??= ZQ()).priority = ss
      }
      static[vs] = mf;
      static[Us] = sT;
      static COLLECTION_KIND = Rf;
      static[Hs](ss, Qs, fs) {
        return !fs || "string" === typeof ss[Ms] || fs.isChangeTreeVisible((ss[as](Qs) ?? ss.deletedItems[Qs])[As])
      }
      static is(ss) {
        return void 0 !== ss.collection
      }
      constructor(ss) {
        Object.defineProperty(this, As, {
          value: new rf(this),
          enumerable: !1,
          writable: !0
        }), this[Ms] = void 0, ss && ss.forEach((ss => this.add(ss)))
      }
      static initializeForDecoder() {
        const ss = Object.create(vT.prototype);
        return ss.$items = new Map, ss.deletedItems = {}, ss.$refId = 0, ss[Ms] = void 0, If(ss), ss
      }
      add(ss) {
        const Qs = this.$refId++,
          fs = this[As];
        return this.$items.set(Qs, ss), fs.isStreamCollection ? void 0 !== fs.root && dQ(this, fs.root, Qs) : fs.change(Qs), void 0 !== ss[As] && ss[As].setParent(this, fs.root, Qs), Qs
      }
      at(ss) {
        const Qs = Array.from(this.$items.keys())[ss];
        return this.$items.get(Qs)
      }
      entries() {
        return this.$items.entries()
      }
      delete(ss) {
        const Qs = this.$items.entries();
        let fs, Ts;
        for (;
          (Ts = Qs.next()) && !Ts.done;)
          if (ss === Ts.value[1]) {
            fs = Ts.value[0];
            break
          } if (void 0 === fs) return !1;
        const ws = this[As];
        if (ws.isStreamCollection) {
          const ss = ws.root,
            Qs = this.$items.get(fs);
          return void 0 !== ss && tQ(this, ss, this[ls], fs), void 0 !== Qs?.[As] && ss?.remove(Qs[As]), this.deletedItems[fs] = Qs, this.$items.delete(fs)
        }
        return this.deletedItems[fs] = ws.delete(fs), this.$items.delete(fs)
      }
      clear() {
        const ss = this[As];
        ss.discard(), ss.forEachChild(((Qs, fs) => {
          ss.root?.remove(Qs)
        })), this.$items.clear(), ss.operation(ws.CLEAR)
      } [ns]() {
        const ss = this[As];
        if (ss.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((ss => ss?.[ns]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, ss.recycle(), this[ls] = void 0
      }
      has(ss) {
        return Array.from(this.$items.values()).some((Qs => Qs === ss))
      }
      forEach(ss) {
        this.$items.forEach(((Qs, fs, Ts) => ss(Qs, fs, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[As].pause()
      }
      resumeTracking() {
        this[As].resume()
      }
      untracked(ss) {
        return this[As].untracked(ss)
      }
      get isTrackingPaused() {
        return this[As].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(ss, Qs) {}
      getIndex(ss) {
        return ss
      } [as](ss) {
        return this.$items.get(ss)
      } [Bs](ss) {
        this.$items.delete(ss)
      } [Os](ss, Qs, fs) {
        let Ts = null;
        if (this.$items.forEach(((ws, Ds) => {
            ss.has(Ds) ? fs(ws) : ((Ts ??= []).push(Ds), Qs(ws, Ds))
          })), null !== Ts)
          for (let ws = 0; ws < Ts.length; ws++) this[Bs](Ts[ws])
      } [es]() {
        for (const ss in this.deletedItems) delete this.deletedItems[ss]
      }
      _dropView(ss) {
        IQ(this, ss)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const ss = [];
        return this.forEach(((Qs, fs) => {
          ss.push("function" === typeof Qs.toJSON ? Qs.toJSON() : Qs)
        })), ss
      }
      clone(ss) {
        let Qs;
        return ss ? Qs = Object.assign(new vT, this) : (Qs = new vT, this.forEach((ss => {
          ss[As] ? Qs.add(ss.clone()) : Qs.add(ss)
        }))), Qs
      }
    }
    CQ("collection", {
      constructor: vT
    });
    class UT {
      [As];
      [ls];
      [Ms];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ss) {
        (this._stream ??= ZQ()).maxPerTick = ss
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ss) {
        (this._stream ??= ZQ()).priority = ss
      }
      static[vs] = mf;
      static[Us] = sT;
      static COLLECTION_KIND = Xf;
      static[Hs](ss, Qs, fs) {
        return !fs || "string" === typeof ss[Ms] || fs.isVisible((ss[as](Qs) ?? ss.deletedItems[Qs])[As])
      }
      static is(ss) {
        return void 0 !== ss.set
      }
      constructor(ss) {
        Object.defineProperty(this, As, {
          value: new rf(this),
          enumerable: !1,
          writable: !0
        }), this[Ms] = void 0, ss && ss.forEach((ss => this.add(ss)))
      }
      static initializeForDecoder() {
        const ss = Object.create(UT.prototype);
        return ss.$items = new Map, ss.deletedItems = {}, ss.$refId = 0, ss[Ms] = void 0, If(ss), ss
      }
      add(ss) {
        if (this.has(ss)) return !1;
        const Qs = this.$refId++,
          fs = this[As];
        return this.$items.set(Qs, ss), fs.isStreamCollection ? void 0 !== fs.root && dQ(this, fs.root, Qs) : fs.change(Qs, ws.ADD), void 0 !== ss[As] && ss[As].setParent(this, fs.root, Qs), Qs
      }
      entries() {
        return this.$items.entries()
      }
      delete(ss) {
        const Qs = this.$items.entries();
        let fs, Ts;
        for (;
          (Ts = Qs.next()) && !Ts.done;)
          if (ss === Ts.value[1]) {
            fs = Ts.value[0];
            break
          } if (void 0 === fs) return !1;
        const ws = this[As];
        if (ws.isStreamCollection) {
          const ss = ws.root,
            Qs = this.$items.get(fs);
          return void 0 !== ss && tQ(this, ss, this[ls], fs), void 0 !== Qs?.[As] && ss?.remove(Qs[As]), this.deletedItems[fs] = Qs, this.$items.delete(fs)
        }
        return this.deletedItems[fs] = ws.delete(fs), this.$items.delete(fs)
      }
      clear() {
        const ss = this[As];
        ss.discard(), this.$items.clear(), ss.operation(ws.CLEAR)
      } [ns]() {
        const ss = this[As];
        if (ss.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((ss => ss?.[ns]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, ss.recycle(), this[ls] = void 0
      }
      has(ss) {
        const Qs = this.$items.values();
        let fs, Ts = !1;
        for (;
          (fs = Qs.next()) && !fs.done;)
          if (ss === fs.value) {
            Ts = !0;
            break
          } return Ts
      }
      forEach(ss) {
        this.$items.forEach(((Qs, fs, Ts) => ss(Qs, fs, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[As].pause()
      }
      resumeTracking() {
        this[As].resume()
      }
      untracked(ss) {
        return this[As].untracked(ss)
      }
      get isTrackingPaused() {
        return this[As].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(ss, Qs) {}
      getIndex(ss) {
        return ss
      } [as](ss) {
        return this.$items.get(ss)
      } [Bs](ss) {
        this.$items.delete(ss)
      } [Os](ss, Qs, fs) {
        let Ts = null;
        if (this.$items.forEach(((ws, Ds) => {
            ss.has(Ds) ? fs(ws) : ((Ts ??= []).push(Ds), Qs(ws, Ds))
          })), null !== Ts)
          for (let ws = 0; ws < Ts.length; ws++) this[Bs](Ts[ws])
      } [es]() {
        for (const ss in this.deletedItems) delete this.deletedItems[ss]
      }
      _dropView(ss) {
        IQ(this, ss)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const ss = [];
        return this.forEach(((Qs, fs) => {
          ss.push("function" === typeof Qs.toJSON ? Qs.toJSON() : Qs)
        })), ss
      }
      clone(ss) {
        let Qs;
        return ss ? Qs = Object.assign(new UT, this) : (Qs = new UT, this.forEach((ss => {
          ss[As] ? Qs.add(ss.clone()) : Qs.add(ss)
        }))), Qs
      }
    }
    CQ("set", {
      constructor: UT
    });
    class HT {
      [As];
      [ls];
      [Ms];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ss) {
        (this._stream ??= ZQ()).maxPerTick = ss
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ss) {
        (this._stream ??= ZQ()).priority = ss
      }
      static $isStream = !0;
      static[vs] = mf;
      static[Us] = sT;
      static COLLECTION_KIND = Pf;
      static[Hs](ss, Qs, fs) {
        if (!fs) return !0;
        const Ts = ss[as](Qs);
        return void 0 !== Ts && fs.isVisible(Ts[As])
      }
      static is(ss) {
        return ss && void 0 !== ss.stream
      }
      constructor() {
        Object.defineProperty(this, As, {
          value: new rf(this),
          enumerable: !1,
          writable: !0
        }), this[Ms] = void 0
      }
      static initializeForDecoder() {
        const ss = Object.create(HT.prototype);
        return ss.$items = new Map, ss.$nextPosition = 0, ss._itemIndex = new Map, ss[Ms] = void 0, If(ss), ss
      }
      add(ss) {
        if (this._itemIndex.has(ss)) return -1;
        const Qs = this.$nextPosition++;
        this.$items.set(Qs, ss), this._itemIndex.set(ss, Qs);
        const fs = this[As].root;
        return void 0 !== ss[As] && ss[As].setParent(this, fs, Qs), void 0 !== fs && dQ(this, fs, Qs), Qs
      }
      remove(ss) {
        const Qs = this._itemIndex.get(ss);
        if (void 0 === Qs) return !1;
        this._itemIndex.delete(ss), this.$items.delete(Qs);
        const fs = this[As].root;
        return void 0 !== fs && (tQ(this, fs, this[ls], Qs), void 0 !== ss[As] && fs.remove(ss[As])), !0
      }
      has(ss) {
        return this._itemIndex.has(ss)
      }
      clear() {
        const ss = this[As].root;
        if (void 0 !== ss) {
          ! function(ss, Qs, fs) {
            const Ts = ss._stream;
            if (void 0 !== Ts) {
              Ts.broadcastPending.clear();
              for (const ss of Ts.sentBroadcast) Ts.broadcastDeletes.add(ss);
              Ts.sentBroadcast.clear(), Qs.forEachActiveView((ss => {
                Ts.pendingByView.get(ss.id)?.clear();
                const Qs = Ts.sentByView.get(ss.id);
                if (void 0 !== Qs && Qs.size > 0) {
                  let Ts = ss.changes.get(fs);
                  void 0 === Ts && (Ts = new Map, ss.changes.set(fs, Ts));
                  for (const ss of Qs) Ts.set(ss, ws.DELETE);
                  Qs.clear()
                }
              }))
            }
          }(this, ss, this[ls]);
          for (const Qs of this.$items.values()) void 0 !== Qs[As] && ss.remove(Qs[As])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(ss) {
        for (const [Qs, fs] of this.$items) ss(fs, Qs, this)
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
      setIndex(ss, Qs) {}
      getIndex(ss) {
        return ss
      } [as](ss) {
        return this.$items.get(ss)
      } [Bs](ss) {
        const Qs = this.$items.get(ss);
        void 0 !== Qs && (this._itemIndex.delete(Qs), this.$items.delete(ss))
      } [Os]() {} [es]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const ss = [];
        return this.forEach((Qs => {
          ss.push("function" === typeof Qs?.toJSON ? Qs.toJSON() : Qs)
        })), ss
      }
      clone(ss) {
        if (ss) {
          return Object.assign(new HT, this)
        }
        const Qs = new HT;
        return Qs.maxPerTick = this.maxPerTick, this.forEach((ss => {
          Qs.add("function" === typeof ss?.clone ? ss.clone() : ss)
        })), Qs
      }
      _dropView(ss) {
        IQ(this, ss)
      }
      _unregister() {}
    }
    CQ("stream", {
      constructor: HT
    });
    class aT {
      [Gs] = !0;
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
        if (ss && "object" === typeof ss && void 0 !== ss.array) throw new Error(hQ);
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

    function BT(ss) {
      return null != ss && !0 === ss[Gs]
    }

    function OT(ss) {
      return () => new aT(ss)
    }

    function AT(ss) {
      if (BT(ss)) {
        const Qs = ss._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof Qs?`use the type name instead: t.array("${Qs}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return ss
    }

    function MT(ss) {
      return new aT({
        quantized: xQ(ss)
      })
    }
    const yT = Object.freeze({
        string: OT("string"),
        number: OT("number"),
        boolean: OT("boolean"),
        int8: OT("int8"),
        uint8: OT("uint8"),
        int16: OT("int16"),
        uint16: OT("uint16"),
        int32: OT("int32"),
        uint32: OT("uint32"),
        int64: OT("int64"),
        uint64: OT("uint64"),
        float32: OT("float32"),
        float64: OT("float64"),
        bigint64: OT("bigint64"),
        biguint64: OT("biguint64"),
        ref: ss => new aT(ss),
        array: ss => new aT({
          array: AT(ss)
        }),
        map: ss => new aT({
          map: AT(ss)
        }),
        set: ss => new aT({
          set: AT(ss)
        }),
        collection: ss => new aT({
          collection: AT(ss)
        }),
        stream: ss => {
          const Qs = new aT({
            stream: AT(ss)
          });
          return Qs._stream = !0, Qs
        },
        quantized: MT,
        angle: ss => MT({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: ss?.bits ?? 16
        })
      }),
      eT = -1;

    function nT(ss) {
      return EQ.register(ss), ss
    }

    function NT() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : eT;
      return function(Qs, fs) {
        const Ts = RQ.initialize(Qs.constructor);
        RQ.setTag(Ts, fs, ss)
      }
    }

    function cT(ss, Qs) {
      const fs = RQ.initialize(ss.constructor);
      RQ.setUnreliable(fs, Qs)
    }

    function GT(ss, Qs) {
      const fs = RQ.initialize(ss.constructor);
      RQ.setPatchOnly(fs, Qs)
    }

    function jT(ss, Qs) {
      const fs = RQ.initialize(ss.constructor);
      RQ.setFullStateOnly(fs, Qs)
    }

    function CT(ss, Qs) {
      return function(fs, Ts) {
        const ws = fs.constructor;
        if (!ss) throw new Error(`${ws.name}: @type() reference provided for "${Ts}" is undefined. Make sure you don't have any circular dependencies.`);
        ss = YQ(ss, `${ws.name}.${Ts}`), EQ.register(ws);
        const Ds = Object.getPrototypeOf(ws)[Symbol.metadata],
          Ks = RQ.initialize(ws);
        let ls = Ks[Ts];
        if (void 0 !== Ks[ls]) {
          if (Ks[ls].deprecated) return;
          if (void 0 !== Ks[ls].type) {
            const ss = new Error(`@colyseus/schema: Duplicate '${Ts}' definition on '${ws.name}'.\nCheck @type() annotation`);
            throw new Error(`${ss.message} ${ss.stack.split("\n")[4].trim()}`)
          }
        } else ls = Ks[Zs] ?? (Ds && Ds[Zs]) ?? -1, ls++;
        if (Qs && Qs.manual) RQ.addField(Ks, ls, Ts, ss, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: Qs,
            childType: fs
          } = zQ(ss);
          RQ.addField(Ks, ls, Ts, ss, hT(Ts, ls, fs, Qs))
        }
        Ks[Cs][Ts] && Object.defineProperty(fs, Ts, Ks[Cs][Ts]), ("string" === typeof ss || qQ(ss)) && (Ks[hs] || Object.defineProperty(Ks, hs, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), Ks[hs][ls] = "string" === typeof ss ? TQ[ss] : VQ(ss.quantized))
      }
    }
    const kT = {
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

    function hT(ss, Qs, fs, Ts) {
      let Ds;
      return Ds = Ts ? function(ss, Qs, fs, Ts) {
        const Ds = Ts.constructor === KT,
          Ks = Ts.constructor === FT;
        return function(ss) {
          const Ts = this[cs],
            ls = Ts[Qs];
          if (ss !== ls) {
            if (void 0 !== ss && null !== ss) {
              if (!Ds || ss instanceof KT)
                if (!Ks || ss instanceof FT) ss[Ms] = fs;
                else {
                  const Qs = new FT;
                  if (Qs[Ms] = fs, ss instanceof Map) ss.forEach(((ss, fs) => Qs.set(fs, ss)));
                  else
                    for (const fs in ss) Qs.set(fs, ss[fs]);
                  ss = Qs
                }
              else {
                const Qs = new KT;
                Qs[Ms] = fs, Qs.push(...ss), ss = Qs
              }
              const Ts = this[As],
                vs = this.constructor;
              void 0 !== ls && null !== ls && ls[As] ? (Ts.root?.remove(ls[As]), vs[Fs](Ts, Qs, ws.DELETE_AND_ADD)) : vs[Fs](Ts, Qs, ws.ADD), ss[As]?.setParent(this, Ts.root, Qs)
            } else void 0 !== ls && null !== ls && this[As].delete(Qs);
            Ts[Qs] = ss
          }
        }
      }(0, Qs, fs, Ts) : "string" === typeof fs ? function(ss, Qs, fs) {
        const Ts = kT[fs],
          Ds = "string" === fs,
          Ks = "boolean" === fs;
        return function(fs) {
          const ls = this[cs],
            vs = ls[Qs];
          if (fs !== vs) {
            if (void 0 !== fs && null !== fs) {
              if (!Ks && void 0 !== Ts && typeof fs !== Ts && (!Ds || null !== fs)) {
                const Qs = fs && fs.constructor ? ` (${fs.constructor.name})` : "";
                throw new fT(`a '${Ts}' was expected, but '${JSON.stringify(fs)}'${Qs} was provided in ${this.constructor.name}#${ss}`)
              }
              this.constructor[Fs](this[As], Qs, ws.ADD)
            } else void 0 !== vs && null !== vs && this[As].delete(Qs);
            ls[Qs] = fs
          }
        }
      }(ss, Qs, fs) : qQ(fs) ? function(ss, Qs, fs) {
        return function(Ts) {
          const Ds = this[cs],
            Ks = Ds[Qs];
          if (void 0 !== Ts && null !== Ts) {
            if ("number" !== typeof Ts) throw new fT(`a 'number' was expected, but '${JSON.stringify(Ts)}' was provided in ${this.constructor.name}#${ss}`);
            if ((Ts = iQ(fs, mQ(fs, Ts))) === Ks) return;
            this.constructor[Fs](this[As], Qs, ws.ADD)
          } else {
            if (Ts === Ks) return;
            void 0 !== Ks && null !== Ks && this[As].delete(Qs)
          }
          Ds[Qs] = Ts
        }
      }(ss, Qs, fs.quantized) : function(ss, Qs, fs) {
        return function(Ts) {
          const Ds = this[cs],
            Ks = Ds[Qs];
          if (Ts !== Ks) {
            if (void 0 !== Ts && null !== Ts) {
              TT(Ts, fs, this, ss);
              const Ds = this[As],
                ls = this.constructor;
              void 0 !== Ks && null !== Ks && Ks[As] ? (Ds.root?.remove(Ks[As]), ls[Fs](Ds, Qs, ws.DELETE_AND_ADD)) : ls[Fs](Ds, Qs, ws.ADD), Ts[As]?.setParent(this, Ds.root, Qs)
            } else void 0 !== Ks && null !== Ks && this[As].delete(Qs);
            Ds[Qs] = Ts
          }
        }
      }(ss, Qs, fs), {
        get: function() {
          return this[cs][Qs]
        },
        set: Ds,
        enumerable: !0,
        configurable: !0
      }
    }

    function ZT() {
      let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(Qs, fs) {
        const Ts = RQ.initialize(Qs.constructor);
        RQ.setDeprecated(Ts, fs), ss && (Ts[Cs] ??= {}, Ts[Cs][fs] = {
          get: function() {
            throw new Error(`${fs} is deprecated.`)
          },
          set: function(ss) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(Qs, fs, Ts[Cs][fs]))
      }
    }
    let LT = !1;

    function dT(ss, Qs, fs) {
      LT || (LT = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let Ts in Qs) CT(Qs[Ts], fs)(ss.prototype, Ts);
      return ss
    }

    function tT(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rT;
      if (null == ss || "object" !== typeof ss) throw new Error(`schema(): first argument must be a fields object (got ${typeof ss}).`);
      const Ts = {},
        ws = {},
        Ds = {},
        Ks = {},
        ls = (ss, Qs) => {
          if (Qs.hasDefault)((ss, Qs) => {
            "function" === typeof Qs ? Ks[ss] = Qs : Qs && "function" === typeof Qs.clone ? Ks[ss] = () => Qs.clone() : Ds[ss] = Qs
          })(ss, Qs.default);
          else if (!Qs.optional) {
            const fs = function(ss) {
              if (ss && "object" === typeof ss) {
                if (void 0 !== ss.array) return () => new KT;
                if (void 0 !== ss.map) return () => new FT;
                if (void 0 !== ss.set) return () => new UT;
                if (void 0 !== ss.collection) return () => new vT;
                if (void 0 !== ss.stream) return () => new HT
              } else if ("function" === typeof ss && rT.is(ss) && (!ss.prototype.initialize || 0 === ss.prototype.initialize.length)) return () => new ss
            }(Qs.type);
            fs && (Ks[ss] = fs)
          }
        },
        Fs = {},
        vs = [],
        Us = [],
        Hs = {},
        as = [],
        Bs = [],
        Os = {},
        As = [];
      for (const cs in ss) {
        const fs = ss[cs],
          Ds = `schema(${Qs?`'${Qs}'`:""}): field '${cs}'`;
        if (BT(fs)) {
          const ss = fs.toDefinition();
          if (ss.noSync) {
            if (void 0 !== ss.view || ss.unreliable || ss.patchOnly || ss.fullStateOnly || ss.stream) throw new Error(`${Ds} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            ls(cs, ss);
            continue
          }
          if (ss.patchOnly && ss.fullStateOnly) throw new Error(`${Ds} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const Qs = YQ(ss.type, Ds);
          if ("function" === typeof Qs && !rT.is(Qs)) throw new Error(`${Ds} is a synced ref to non-Schema class '${Qs.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          Ts[cs] = Qs, void 0 !== ss.view && (Fs[cs] = ss.view), ss.unreliable && vs.push(cs), ss.patchOnly && Us.push(cs), ss.deprecated && (Hs[cs] = ss.deprecatedThrows), ss.fullStateOnly && as.push(cs), ss.stream && Bs.push(cs), void 0 !== ss.streamPriority && (Os[cs] = ss.streamPriority), ss.optional && As.push(cs), ls(cs, ss)
        } else {
          if ("function" !== typeof fs) throw new Error(`${Ds} must be a t.* builder, Schema subclass, or method (got ${typeof fs}).`);
          rT.is(fs) ? (Ts[cs] = fs, fs.prototype.initialize && 0 !== fs.prototype.initialize.length || (Ks[cs] = () => new fs)) : ws[cs] = fs
        }
      }
      const Ms = ss => {
          for (const Qs in Ds) ss[Qs] = Ds[Qs];
          for (const Qs in Ks) ss[Qs] = Ks[Qs]()
        },
        ys = () => {
          const ss = {};
          return Ms(ss), ss
        },
        es = "function" === typeof ws.initialize,
        ns = ws.initialize ?? fs._initialize,
        Ns = class extends fs {
          constructor() {
            for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
            const ws = Qs[0];
            void 0 === ws ? (super(), Ms(this)) : super(Object.assign(ys(), es ? (ss => {
              const Qs = Object.keys(Ts),
                fs = {};
              for (const Ts in ss) Qs.includes(Ts) || (fs[Ts] = ss[Ts]);
              return fs
            })(ws) : ws)), ns && new.target === Ns && ns.apply(this, Qs)
          }
        };
      Qs && Object.defineProperty(Ns, "name", {
        value: Qs
      }), RQ.setFields(Ns, Ts), Ns._getDefaultValues = ys, Ns._initialize = ns, Object.assign(Ns.prototype, ws);
      for (const cs in Fs) NT(Fs[cs])(Ns.prototype, cs);
      for (const cs of vs) cT(Ns.prototype, cs);
      for (const cs of Us) GT(Ns.prototype, cs);
      for (const cs in Hs) ZT(Hs[cs])(Ns.prototype, cs);
      if (as.length > 0 || Bs.length > 0) {
        const ss = Ns[Symbol.metadata];
        for (const Qs of as) RQ.setFullStateOnly(ss, Qs);
        for (const Qs of Bs) RQ.setStream(ss, Qs);
        for (const Qs in Os) RQ.setStreamPriority(ss, Qs, Os[Qs])
      }
      if (As.length > 0) {
        const ss = Ns[Symbol.metadata];
        for (const Qs of As) ss[ss[Qs]].optional = !0
      }
      return Ns.extend = (ss, Qs) => tT(ss, Qs, Ns), Ns
    }

    function JT(ss) {
      const Qs = ss[As].root,
        fs = {
          ops: {},
          refs: []
        };
      let Ts = Qs.changes.next;
      for (; Ts;) {
        const ss = Ts.changeTree;
        void 0 !== ss ? (fs.refs.push(`refId#${ss.ref[ls]}`), ss.forEach(((ss, Qs) => {
          if (ss < 0 || !Qs) return;
          const Ts = ws[Qs];
          fs.ops[Ts] || (fs.ops[Ts] = 0), fs.ops[Ts]++
        })), Ts = Ts.next) : Ts = Ts.next
      }
      return fs
    }
    class rT {
      static[vs] = xf;
      static[Us] = Sf;
      [ls];
      [cs];
      static initialize(ss) {
        Object.defineProperty(ss, As, {
          value: new rf(ss),
          enumerable: !1,
          writable: !0
        }), ss[cs] = []
      }
      static initializeForDecoder() {
        const ss = Object.create(this.prototype);
        return If(ss), ss[cs] = [], ss
      }
      static reset(ss) {
        const Qs = ss?.[As];
        if (void 0 === Qs || "function" !== typeof Qs.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== Qs.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${ss.constructor.name}) with multiple parents.`);
        ss[ns]()
      } [ns]() {
        const ss = this.constructor[Symbol.metadata],
          Qs = ss?.[Ls] ?? [],
          fs = this[cs];
        for (let Ts = 0; Ts < Qs.length; Ts++) {
          const ss = fs[Qs[Ts]];
          ss?.[ns]?.()
        }
        this[As].recycle(), this[ls] = void 0
      }
      static is(ss) {
        const Qs = ss[Symbol.metadata];
        return "object" === typeof Qs && null !== Qs
      }
      static isSchema(ss) {
        return "function" === typeof ss?.assign
      }
      static[Fs](ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ws.ADD;
        ss.change(Qs, fs)
      }
      static[Hs](ss, Qs, fs) {
        const Ts = ss.constructor[Symbol.metadata],
          ws = Ts[Qs]?.tag;
        return void 0 === fs ? void 0 === ws : void 0 === ws || (ws === eT ? fs.isChangeTreeVisible(ss[As]) : fs.hasTagOnTree(ss[As], ws))
      }
      constructor(ss) {
        rT.initialize(this), ss && rT.assignProps(this, ss)
      }
      assign(ss) {
        return rT.assignProps(this, ss), this
      }
      static assignProps(ss, Qs) {
        const fs = ss.constructor[Symbol.metadata];
        if (fs && void 0 !== fs[Zs])
          for (let ws = 0; ws <= fs[Zs]; ws++) {
            const Ts = fs[ws];
            if (!Ts) continue;
            const Ds = Qs[Ts.name];
            void 0 !== Ds && (ss[Ts.name] = Ds)
          }
        const Ts = Object.keys(Qs);
        for (let ws = 0; ws < Ts.length; ws++) {
          const Ds = Ts[ws];
          fs && void 0 !== fs[Ds] || (ss[Ds] = Qs[Ds])
        }
      }
      restore(ss) {
        const Qs = this.constructor[Symbol.metadata];
        for (const fs in Qs) {
          const Ts = Qs[fs],
            ws = Ts.name,
            Ds = Ts.type,
            Ks = ss[ws];
          if (void 0 !== Ks && null !== Ks)
            if ("string" === typeof Ds) this[ws] = Ks;
            else if (rT.is(Ds)) {
            const ss = new Ds;
            ss.restore(Ks), this[ws] = ss
          } else if ("object" === typeof Ds) {
            const ss = Object.keys(Ds)[0],
              Qs = Ds[ss];
            if ("map" === ss) {
              const ss = this[ws];
              for (const fs in Ks)
                if (rT.is(Qs)) {
                  const Ts = new Qs;
                  Ts.restore(Ks[fs]), ss.set(fs, Ts)
                } else ss.set(fs, Ks[fs])
            } else if ("array" === ss) {
              const ss = this[ws];
              for (let fs = 0; fs < Ks.length; fs++)
                if (rT.is(Qs)) {
                  const Ts = new Qs;
                  Ts.restore(Ks[fs]), ss.push(Ts)
                } else ss.push(Ks[fs])
            }
          }
        }
        return this
      }
      setDirty(ss, Qs) {
        const fs = this.constructor[Symbol.metadata];
        this[As].change(fs[fs[ss]].index, Qs)
      }
      pauseTracking() {
        this[As].pause()
      }
      resumeTracking() {
        this[As].resume()
      }
      untracked(ss) {
        return this[As].untracked(ss)
      }
      get isTrackingPaused() {
        return this[As].paused
      }
      clone() {
        const ss = Object.create(this.constructor.prototype);
        rT.initialize(ss);
        const Qs = this.constructor[Symbol.metadata];
        for (const fs in Qs) {
          const Ts = Qs[fs].name;
          "object" === typeof this[Ts] && "function" === typeof this[Ts]?.clone ? ss[Ts] = this[Ts].clone() : ss[Ts] = this[Ts]
        }
        return ss
      }
      toJSON() {
        const ss = {},
          Qs = this.constructor[Symbol.metadata];
        for (const fs in Qs) {
          const Ts = Qs[fs],
            ws = Ts.name;
          Ts.deprecated || null === this[ws] || "undefined" === typeof this[ws] || (ss[ws] = "function" === typeof this[ws].toJSON ? this[ws].toJSON() : this[ws])
        }
        return ss
      }
      discardAllChanges() {
        this[As].discardAll()
      } [as](ss) {
        return this[this.constructor[Symbol.metadata][ss].name]
      } [Bs](ss) {
        this[this.constructor[Symbol.metadata][ss].name] = void 0
      }
      static debugRefIds(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Ts = arguments.length > 3 ? arguments[3] : void 0,
          ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const Ds = Qs ? ` - ${JSON.stringify(ss.toJSON())}` : "",
          Ks = ss[As],
          Fs = ss[ls],
          vs = Ts ? Ts.root.refCount[Fs] : Ks.refCount,
          Us = vs > 1 ? ` [\xd7${vs}]` : "";
        let Hs = `${function(ss){return new Array(ss).fill(0).map(((Qs,fs)=>fs===ss-1?"\u2514\u2500 ":"   ")).join("")}(fs)}${ws}${ss.constructor.name} (refId: ${Fs})${Us}${Ds}\n`;
        return Ks.forEachChild(((ws, Ds) => {
          let Ks = Ds;
          "number" === typeof Ds && ss.$indexes && (Ks = ss.$indexes.get(Ds) ?? Ds);
          const ls = void 0 !== ss.forEach && void 0 !== Ks ? `["${Ks}"]: ` : "";
          Hs += this.debugRefIds(ws.ref, Qs, fs + 1, Ts, ls)
        })), Hs
      }
      static debugRefIdEncodingOrder(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const fs = [],
          Ts = ss[As];
        if ("changes" === Qs) {
          let ss = Ts.root.changes?.next;
          for (; ss;) ss.changeTree && fs.push(ss.changeTree.ref[ls]), ss = ss.next;
          return fs
        }
        const ws = "allFilteredChanges" === Qs,
          Ds = new Set,
          Ks = ss => {
            Ds.has(ss) || (Ds.add(ss), ss.isFiltered === ws && fs.push(ss.ref[ls]), ss.forEachChild(((ss, Qs) => Ks(ss))))
          };
        return Ks(Ts), fs
      }
      static debugRefIdsFromDecoder(ss) {
        return this.debugRefIds(ss.state, !1, 0, ss)
      }
      static debugChanges(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const fs = ss[As],
          Ts = Qs ? "allChanges" : "changes";
        let Ds = `${ss.constructor.name} (${ss[ls]}) -> .${Ts}:\n`;
        return Qs ? fs.forEachLive((ss => {
          Ds += `- [${ss}]: ADD (${JSON.stringify(fs.getValue(Number(ss),!0))})\n`
        })) : fs.forEach(((ss, Qs) => {
          ss < 0 || !Qs || (Ds += `- [${ss}]: ${ws[Qs]} (${JSON.stringify(fs.getValue(Number(ss),!1))})\n`)
        })), Ds
      }
    }
    Ds(rT);
    const uT = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class IT {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const ss = {};
        for (const Qs in this.changeTrees) ss[Qs] = this.changeTrees[Qs].refCount;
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
        this.types.hasFilters && (ss.flags & tf || (ss.flags |= tf, this.pendingFilterRefresh.push(ss)))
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
        const Qs = ss.id;
        for (const fs of this.streamTrees) fs._dropView(Qs)
      }
      forEachActiveView(ss) {
        for (const [Qs, fs] of this.activeViews) {
          const Ts = fs.deref();
          if (void 0 !== Ts) ss(Ts);
          else {
            this.activeViews.delete(Qs);
            for (const ss of this.streamTrees) ss._dropView(Qs)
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
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = ss, this.nextUniqueId = Qs
      }
      add(ss) {
        const Qs = ss.ref;
        void 0 === Qs[ls] && (uT.value = this.nextUniqueId++, Object.defineProperty(Qs, ls, uT));
        const fs = Qs[ls],
          Ts = void 0 === this.changeTrees[fs];
        Ts && (this.changeTrees[fs] = ss), ss.needsRestage && (ss.needsRestage = !1, ss.forEachLiveWithCtx(ss, wf));
        const ws = Ts ? 0 : ss.refCount;
        return ss.refCount = ws + 1, ws > 0 && this.enqueueFilterRefresh(ss), Ts
      }
      remove(ss) {
        const Qs = ss.refCount - 1;
        if (Qs <= 0) {
          if (ss.root = void 0, delete this.changeTrees[ss.ref[ls]], ss.isStreamCollection) {
            const Qs = ss.ref;
            Qs._unregister?.(), this.unregisterStream(Qs)
          }
          this.removeFromQueue(ss), this.removeFromUnreliableQueue(ss), ss.refCount = 0, ss.needsRestage = !0, ss.forEachChild(((Qs, fs) => {
            Qs.removeParent(ss.ref) && (void 0 === Qs.parentRef || Qs.refCount > 0 ? this.remove(Qs) : this.moveNextToParent(Qs))
          }))
        } else ss.refCount = Qs, this.enqueueFilterRefresh(ss), this.recursivelyMoveNextToParent(ss);
        return Qs
      }
      recursivelyMoveNextToParent(ss) {
        this.moveNextToParent(ss), ss.forEachChild(((ss, Qs) => this.recursivelyMoveNextToParent(ss)))
      }
      moveNextToParent(ss) {
        ss.changesNode && this._moveNextToParentInList(this.changes, ss, ss.changesNode, "changesNode"), ss.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, ss, ss.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(ss, Qs, fs, Ts) {
        const ws = Qs.parent;
        if (!ws || !ws[As]) return;
        const Ds = ws[As][Ts];
        Ds && Ds !== fs && (fs.position > Ds.position || (fs.prev ? fs.prev.next = fs.next : ss.next = fs.next, fs.next ? fs.next.prev = fs.prev : ss.tail = fs.prev, fs.prev = ss.tail, fs.next = void 0, ss.tail.next = fs, ss.tail = fs, fs.position = ss.nextPosition++))
      }
      enqueueChangeTree(ss) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.changesNode) || (ss.changesNode = this._appendToList(this.changes, ss))
      }
      enqueueUnreliable(ss) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.unreliableChangesNode) || (ss.unreliableChangesNode = this._appendToList(this.unreliableChanges, ss))
      }
      _appendToList(ss, Qs) {
        const fs = this._nodePool;
        let Ts;
        return fs.length > 0 ? (Ts = fs.pop(), Ts.changeTree = Qs, Ts.next = void 0, Ts.prev = void 0) : Ts = {
          changeTree: Qs,
          next: void 0,
          prev: void 0,
          position: 0
        }, ss.next ? (Ts.prev = ss.tail, ss.tail.next = Ts, ss.tail = Ts) : (ss.nextPosition = 0, ss.next = Ts, ss.tail = Ts), Ts.position = ss.nextPosition++, Ts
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
      _removeNode(ss, Qs, fs, Ts) {
        return !(!fs || fs.changeTree !== Qs) && (fs.prev ? fs.prev.next = fs.next : ss.next = fs.next, fs.next ? fs.next.prev = fs.prev : ss.tail = fs.prev, Qs[Ts] = void 0, this.releaseNode(fs), !0)
      }
    }

    function pT(ss, Qs) {
      if (-1 === Qs || Qs >= ss.length) return !1;
      const fs = ss.length - 1;
      for (let Ts = Qs; Ts < fs; Ts++) ss[Ts] = ss[Ts + 1];
      return ss.length = fs, !0
    }

    function xT(ss, Qs, fs) {
      const Ts = ~fs,
        ws = ss.changeTrees;
      for (const Ds in ws) {
        const ss = ws[Ds],
          fs = ss.visibleViews;
        void 0 !== fs && Qs < fs.length && (fs[Qs] &= Ts);
        const Ks = ss.subscribedViews;
        void 0 !== Ks && Qs < Ks.length && (Ks[Qs] &= Ts);
        const ls = ss.tagViews;
        void 0 !== ls && ls.forEach((ss => {
          Qs < ss.length && (ss[Qs] &= Ts)
        }))
      }
    }
    const qT = new FinalizationRegistry((ss => {
      let {
        root: Qs,
        id: fs,
        slot: Ts,
        bit: ws
      } = ss;
      xT(Qs, Ts, ws), Qs.activeViews.delete(fs);
      for (const Ds of Qs.streamTrees) Ds._dropView(fs);
      Qs.releaseViewId(fs)
    }));

    function mT(ss) {
      if (void 0 === ss) return "undefined";
      if (null === ss) return "null";
      const Qs = typeof ss;
      return "string" === Qs ? JSON.stringify(ss.length > 30 ? `${ss.slice(0,30)}\u2026` : ss) : "object" !== Qs && "function" !== Qs ? `${Qs} ${String(ss)}` : Array.isArray(ss) ? `Array(${ss.length})` : ss.constructor?.name ?? "Object"
    }
    class iT {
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
        void 0 === this._root && (this._root = ss, this.id = ss.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), ss.registerView(this), qT.register(this, {
          root: ss,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), xT(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), qT.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(ss) {
        const Qs = ss.visibleViews,
          fs = this._slot;
        return void 0 !== Qs && fs < Qs.length && 0 !== (Qs[fs] & this._bit)
      }
      markVisible(ss) {
        const Qs = this._slot;
        let fs = ss.visibleViews;
        for (void 0 === fs && (fs = ss.visibleViews = []); fs.length <= Qs;) fs.push(0);
        fs[Qs] |= this._bit
      }
      unmarkVisible(ss) {
        const Qs = ss.visibleViews;
        if (void 0 === Qs) return;
        const fs = this._slot;
        fs < Qs.length && (Qs[fs] &= ~this._bit)
      }
      isSubscribed(ss) {
        const Qs = ss.subscribedViews,
          fs = this._slot;
        return void 0 !== Qs && fs < Qs.length && 0 !== (Qs[fs] & this._bit)
      }
      _setSubscribed(ss) {
        const Qs = this._slot;
        let fs = ss.subscribedViews;
        for (void 0 === fs && (fs = ss.subscribedViews = []); fs.length <= Qs;) fs.push(0);
        fs[Qs] |= this._bit
      }
      _clearSubscribed(ss) {
        const Qs = ss.subscribedViews;
        if (void 0 === Qs) return;
        const fs = this._slot;
        fs < Qs.length && (Qs[fs] &= ~this._bit)
      }
      hasTagOnTree(ss, Qs) {
        const fs = ss.tagViews;
        if (void 0 === fs) return !1;
        const Ts = this._slot,
          ws = this._bit;
        for (let Ds = Qs; 0 !== Ds; Ds &= Ds - 1) {
          const ss = fs.get(Ds & -Ds);
          if (void 0 !== ss && Ts < ss.length && 0 !== (ss[Ts] & ws)) return !0
        }
        return !1
      }
      addTag(ss, Qs) {
        if (Qs === eT) return;
        let fs = ss.tagViews;
        void 0 === fs && (fs = ss.tagViews = new Map);
        const Ts = this._slot,
          ws = this._bit;
        for (let Ds = Qs; Ds > 0; Ds &= Ds - 1) {
          const ss = Ds & -Ds;
          let Qs = fs.get(ss);
          for (void 0 === Qs && (Qs = [], fs.set(ss, Qs)); Qs.length <= Ts;) Qs.push(0);
          Qs[Ts] |= ws
        }
      }
      removeTag(ss, Qs) {
        if (Qs === eT) return;
        const fs = ss.tagViews;
        if (void 0 === fs) return;
        const Ts = this._slot,
          ws = ~this._bit;
        for (let Ds = Qs; Ds > 0; Ds &= Ds - 1) {
          const ss = fs.get(Ds & -Ds);
          void 0 !== ss && Ts < ss.length && (ss[Ts] &= ws)
        }
      }
      removeAllTagsOnTree(ss) {
        const Qs = ss.tagViews;
        if (void 0 === Qs) return;
        const fs = this._slot,
          Ts = ~this._bit;
        Qs.forEach((ss => {
          fs < ss.length && (ss[fs] &= Ts)
        }))
      }
      add(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eT,
          fs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(ss, Qs, fs, !1)
      }
      _addImmediate(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eT;
        this._add(ss, Qs, !0, !0)
      }
      _add(ss, Qs, fs, Ts) {
        const Ds = ss?.[As];
        if (!Ds) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${mT(ss)}`), !1;
        const Ks = Ds.parent;
        if (!Ks && 0 !== ss[ls]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${Ds.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== Ds.root && this._bindRoot(Ds.root);
        const Fs = Ks?.[As];
        if (!Ts && Fs?.isStreamCollection) return uQ(Ks, this.id, Ds.parentIndex), !0;
        const vs = ss.constructor[Symbol.metadata],
          Us = this.isVisible(Ds);
        if (!this.iterable || !fs || Us && -1 !== this.items.indexOf(ss) || this.items.push(ss), this.markVisible(Ds), fs && Ks && this.addParentOf(Ds, Qs), !Ts && Ds.isStreamCollection) return !0;
        if (Qs === eT && Ds.isNew) return this._markSubtreeVisible(Ds, Qs), !1;
        let Hs = this.changes.get(ss[ls]);
        void 0 === Hs && (Hs = new Map, this.changes.set(ss[ls], Hs));
        let as = !1;
        const Bs = Ds.encDescriptor.tags;
        if (Ds.forEachChild(((ss, fs) => {
            const Ts = Bs[fs];
            if (void 0 !== Ts) {
              if (!(Ts === eT || Qs !== eT && 0 !== (Ts & Qs))) return
            }
            this.add(ss.ref, Qs, !1) && (as = !0)
          })), Qs !== eT) {
          this.addTag(Ds, Qs);
          const ss = vs?.[ts];
          if (void 0 !== ss)
            for (let fs = Qs; fs > 0; fs &= fs - 1) ss[fs & -fs]?.forEach((ss => {
              Ds.getChange(ss) !== ws.DELETE && Hs.set(ss, ws.ADD)
            }))
        }
        if ((Qs === eT || !Us) && (!Ds.isNew || as))
          if (Ds.isArray && "string" !== typeof Ds.refTarget[Ms]) Ds.refTarget.items.length > 0 && (Hs.set(-1, ws.ADD), as = !0);
          else {
            const ss = Ds.encDescriptor.tags;
            Ds.forEachLive((fs => {
              const Ts = ss[fs];
              (void 0 === Ts || Ts === eT || Qs !== eT && 0 !== (Ts & Qs)) && (Hs.set(fs, ws.ADD), as = !0)
            }))
          } return as
      }
      _markSubtreeVisible(ss, Qs) {
        const fs = ss.encDescriptor.tags;
        ss.forEachChild(((ss, Ts) => {
          const ws = fs[Ts];
          if (void 0 !== ws) {
            if (!(ws === eT || Qs !== eT && 0 !== (ws & Qs))) return
          }
          ss.isNew ? (this.markVisible(ss), this._markSubtreeVisible(ss, Qs)) : this._add(ss.ref, Qs, !1, !1)
        }))
      }
      addParentOf(ss, Qs) {
        const fs = ss.parent[As],
          Ts = ss.parentIndex;
        this.isVisible(fs) || this.markVisible(fs);
        const Ds = fs.parent?.[As];
        if (Ds && this.addParentOf(fs, Qs), fs.hasFilteredFields && fs.getChange(Ts) !== ws.DELETE) {
          let Ds = this.changes.get(fs.ref[ls]);
          void 0 === Ds && (Ds = new Map, this.changes.set(fs.ref[ls], Ds));
          const Ks = fs.encDescriptor.tags[Ts];
          void 0 !== Ks && Ks !== eT && 0 !== (Ks & Qs) && this.addTag(fs, Qs), Ds.set(fs.isArray ? ss : Ts, ws.ADD)
        }
      }
      _touchAncestorsOf(ss) {
        let Qs = ss.parent?.[As];
        if (void 0 === Qs) return;
        const fs = [];
        for (; void 0 !== Qs;) {
          if (Qs.hasFilteredFields) {
            const ss = Qs.ref[ls];
            if (this.changes.has(ss)) break;
            fs.push(Qs)
          }
          Qs = Qs.parent?.[As]
        }
        for (let Ts = fs.length - 1; Ts >= 0; Ts--) this.changes.set(fs[Ts].ref[ls], new Map)
      }
      remove(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eT,
          fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Ts = ss?.[As];
        if (!Ts) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${mT(ss)}`), this;
        const Ds = Ts.parent?.[As];
        if (Ds?.isStreamCollection) return this.unmarkVisible(Ts), this.iterable && !fs && pT(this.items, this.items.indexOf(ss)),
          function(ss, Qs, fs, Ts, Ds) {
            const Ks = ss._stream;
            if (void 0 === Ks) return !1;
            const ls = Ks.pendingByView.get(Qs);
            if (ls?.has(Ts)) return ls.delete(Ts), !1;
            const Fs = Ks.sentByView.get(Qs);
            if (Fs?.has(Ts)) {
              Fs.delete(Ts);
              let ss = Ds.get(fs);
              return void 0 === ss && (ss = new Map, Ds.set(fs, ss)), ss.set(Ts, ws.DELETE), !0
            }
          }(Ts.parent, this.id, Ts.parent[ls], Ts.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(Ts), this;
        if (Ts.isStreamCollection) {
          this.unmarkVisible(Ts), this.iterable && !fs && pT(this.items, this.items.indexOf(ss));
          const Qs = Ts.ref,
            Ds = Qs._stream;
          if (void 0 !== Ds) {
            Ds.pendingByView.get(this.id)?.clear();
            const ss = Ds.sentByView.get(this.id);
            if (void 0 !== ss && ss.size > 0) {
              const fs = Qs[ls];
              let Ts = this.changes.get(fs);
              void 0 === Ts && (Ts = new Map, this.changes.set(fs, Ts));
              for (const Qs of ss) Ts.set(Qs, ws.DELETE);
              ss.clear()
            }
          }
          return this
        }
        this.unmarkVisible(Ts), this.iterable && !fs && pT(this.items, this.items.indexOf(ss));
        const Ks = Ts.ref,
          Fs = Ks.constructor[Symbol.metadata],
          vs = Ks[ls];
        this._touchAncestorsOf(Ts);
        let Us = this.changes.get(vs);
        if (void 0 === Us && (Us = new Map, this.changes.set(vs, Us)), Qs === eT) {
          const ss = Ts.parent;
          if (ss && !RQ.isValidInstance(ss) && Ts.isFiltered) {
            const Qs = Ds.isArray ? Ts : Ts.parentIndex,
              fs = ss[ls];
            let Ks = this.changes.get(fs);
            void 0 === Ks ? (Ks = new Map, this.changes.set(fs, Ks)) : Ks.get(Qs) === ws.ADD && this._dropPendingEntries(Ts), Ks.set(Qs, ws.DELETE), this._recursiveDeleteVisibleChangeTree(Ts)
          } else Fs?.[ds]?.forEach((ss => this._removeViewField(Ts, Us, ss)))
        } else {
          const ss = Fs?.[ts];
          if (void 0 !== ss)
            for (let fs = Qs; fs > 0; fs &= fs - 1) ss[fs & -fs]?.forEach((ss => this._removeViewField(Ts, Us, ss)))
        }
        return void 0 === Qs ? this.removeAllTagsOnTree(Ts) : this.removeTag(Ts, Qs), this
      }
      has(ss) {
        return this.isVisible(ss[As])
      }
      hasTag(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eT;
        return this.hasTagOnTree(ss[As], Qs)
      }
      subscribe(ss, Qs) {
        const fs = ss?.[As];
        if (!fs) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${mT(ss)}`), this;
        if (void 0 === this._root && void 0 !== fs.root && this._bindRoot(fs.root), void 0 !== Qs)
          if (fs.isStreamCollection) {
            const fs = LQ(ss);
            null === Qs ? fs.priorityByView?.delete(this.id) : (fs.priorityByView ??= new Map).set(this.id, Qs)
          } else {
            const Qs = ss?.constructor?.name ?? "collection",
              Ts = fs.parent;
            if (void 0 === Ts) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${Qs} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const ss = Ts?.constructor?.[Symbol.metadata]?.[fs.parentIndex]?.name,
                ws = ss ? `${Ts.constructor.name}#${ss}` : Qs;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${ws} is a ${Qs}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(fs)) return this;
        const Ts = void 0 !== fs.parent && !this.isVisible(fs);
        if (Ts ? (this.addParentOf(fs, eT), this._add(ss, eT, !1, !1)) : this.markVisible(fs), this._setSubscribed(fs), fs.isStreamCollection) {
          const Qs = ss;
          fs.forEachChild(((ss, fs) => {
            uQ(Qs, this.id, fs)
          }))
        } else Ts || fs.forEachChild((ss => {
          this.markVisible(ss)
        }));
        return this
      }
      unsubscribe(ss) {
        const Qs = ss?.[As];
        if (!Qs) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${mT(ss)}`), this;
        if (!this.isSubscribed(Qs)) return this;
        this._clearSubscribed(Qs);
        const fs = Qs.ref[ls];
        if (Qs.isStreamCollection) {
          const Qs = ss._stream;
          if (void 0 !== Qs) {
            Qs.pendingByView.get(this.id)?.clear();
            const ss = Qs.sentByView.get(this.id);
            if (void 0 !== ss && ss.size > 0) {
              let Qs = this.changes.get(fs);
              void 0 === Qs && (Qs = new Map, this.changes.set(fs, Qs));
              for (const fs of ss) Qs.set(fs, ws.DELETE);
              ss.clear()
            }
          }
        } else {
          const ss = Qs.isArray;
          let Ts = this.changes.get(fs);
          Qs.forEachChild(((Qs, Ds) => {
            void 0 === Ts && (Ts = new Map, this.changes.set(fs, Ts)), Ts.set(ss ? Qs : Ds, ws.DELETE), this.unmarkVisible(Qs)
          }))
        }
        return this.unmarkVisible(Qs), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let ss = 0, Qs = this.items.length; ss < Qs; ss++) this.remove(this.items[ss], eT, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(ss) {
        let Qs = this.isVisible(ss);
        if (!Qs && ss.isVisibilitySharedWithParent)
          if (this.isVisible(ss.parent[As])) this.markVisible(ss), Qs = !0;
          else
            for (let fs = ss.extraParents; void 0 !== fs; fs = fs.next) {
              const Ts = fs.ref[As];
              if (Ts.isFiltered && this.isVisible(Ts)) {
                this.markVisible(ss), Qs = !0;
                break
              }
            }
        return Qs
      }
      _recursiveDeleteVisibleChangeTree(ss) {
        ss.forEachChild((ss => {
          this.unmarkVisible(ss), this._recursiveDeleteVisibleChangeTree(ss)
        }))
      }
      _dropPendingEntries(ss) {
        this.changes.delete(ss.ref[ls]), ss.forEachChild((ss => this._dropPendingEntries(ss)))
      }
      _removeViewField(ss, Qs, fs) {
        const Ts = Qs.get(fs) === ws.ADD;
        Qs.set(fs, ws.DELETE);
        const Ds = ss.ref[ss.encDescriptor.names[fs]],
          Ks = Ds?.[As];
        Ks && (this.unmarkVisible(Ks), this._recursiveDeleteVisibleChangeTree(Ks), Ts && this._dropPendingEntries(Ks))
      }
    }

    function VT(ss) {
      ss.structSwitchEmitted || (ss.shouldEmitSwitch && (ss.buffer[ss.it.offset++] = 255, TQ.number(ss.buffer, ss.ref[ls], ss.it)), ss.structSwitchEmitted = !0)
    }

    function ET(ss, Qs) {
      gT(ss, Qs, ws.ADD)
    }

    function zT(ss, Qs) {
      if (Qs._fullSyncGen === ss.gen) return;
      Qs._fullSyncGen = ss.gen;
      if (!ss.hasView || ss.view.isChangeTreeVisible(Qs)) {
        const fs = Qs.encDescriptor;
        ss.changeTree = Qs, ss.ref = Qs.ref, ss.encoder = fs.encoder, ss.filter = fs.filter, ss.metadata = fs.metadata, ss.treeIsFiltered = Qs.isFiltered, ss.isSchema = fs.isSchema, ss.filterBitmask = fs.filterBitmask, ss.tags = fs.tags, ss.structSwitchEmitted = !1, ss.shouldEmitSwitch = ss.hasView || ss.it.offset > ss.initialOffset || Qs !== ss.rootChangeTree, Qs.isArray && Qs.collDirty.size > 0 && (Qs.flags |= 512), Kf(Qs, ss, ET)
      }
      nf(Qs, ss, YT)
    }

    function YT(ss, Qs, fs) {
      zT(ss, Qs)
    }

    function gT(ss, Qs, fs) {
      if (Qs < 0) {
        if (ss.treeIsFiltered !== ss.emitFiltered) return;
        return VT(ss), void(ss.buffer[ss.it.offset++] = 255 & Math.abs(Qs))
      }
      if ((ss.isSchema ? ss.treeIsFiltered || (Qs < 32 ? 0 !== (ss.filterBitmask & 1 << Qs) : void 0 !== ss.tags[Qs]) : ss.treeIsFiltered) !== ss.emitFiltered) return;
      const Ts = ss.isEncodeAll ? ws.ADD : fs;
      void 0 !== Ts && (void 0 === ss.filter || ss.filter(ss.ref, Qs, ss.view)) && (VT(ss), ss.encoder(ss.self, ss.buffer, ss.changeTree, Qs, Ts, ss.it, ss.isEncodeAll, ss.hasView, ss.metadata))
    }

    function bT(ss, Qs) {
      const fs = new Uint8Array(ss.length + Qs.length);
      return fs.set(ss, 0), fs.set(Qs, ss.length), fs
    }
    class WT {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(WT.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(ss, Qs) {
        this.context = EQ.cache(ss.constructor), this.root = Qs ?? new IT(this.context), this.setState(ss)
      }
      setState(ss) {
        this.state = ss, this.state[As].setRoot(this.root)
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
          Qs = arguments.length > 1 ? arguments[1] : void 0,
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.offset;
        return this._encodeChannel(ss, Qs, fs, Ts, !1)
      }
      encodeUnreliable() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          Qs = arguments.length > 1 ? arguments[1] : void 0,
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.offset;
        return this._encodeChannel(ss, Qs, fs, Ts, !0)
      }
      _encodeChannel(ss, Qs, fs, Ts, ws) {
        this.root.pendingFilterRefresh.length > 0 && Ff(this.root);
        const Ds = void 0 !== Qs,
          Ks = this.state[As],
          ls = this._encodeCtx;
        ls.self = this, ls.buffer = fs, ls.it = ss, ls.view = Qs, ls.isEncodeAll = !1, ls.hasView = Ds, ls.emitFiltered = Ds;
        let Fs = ws ? this.root.unreliableChanges : this.root.changes;
        for (; Fs = Fs.next;) {
          const fs = Fs.changeTree;
          if (Ds && !Qs.isChangeTreeVisible(fs)) continue;
          const vs = ws ? fs.unreliableRecorder : fs;
          if (!vs || !vs.has()) continue;
          const Us = fs.encDescriptor;
          ls.changeTree = fs, ls.ref = fs.ref, ls.encoder = Us.encoder, ls.filter = Us.filter, ls.metadata = Us.metadata, ls.treeIsFiltered = fs.isFiltered, ls.isSchema = Us.isSchema, ls.filterBitmask = Us.filterBitmask, ls.tags = Us.tags, ls.structSwitchEmitted = !1, ls.isRootTree = fs === Ks, ls.shouldEmitSwitch = Ds || ss.offset > Ts || !ls.isRootTree, vs.forEachWithCtx(ls, gT)
        }
        return ws || Ds || !this._isStreamBroadcastMode || this._emitStreamBroadcast(fs, ss), ss.offset > fs.byteLength ? (fs = this._resizeBuffer(fs, ss.offset), ss.offset = Ts, this._encodeChannel(ss, Qs, fs, Ts, ws)) : fs.subarray(0, ss.offset)
      }
      encodeFullSync(ss, Qs, fs, Ts) {
        let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ss.offset;
        this.root.pendingFilterRefresh.length > 0 && Ff(this.root);
        const Ds = void 0 !== Ts,
          Ks = this.state[As],
          ls = this._encodeCtx;
        return ls.self = this, ls.buffer = Qs, ls.it = ss, ls.view = Ts, ls.isEncodeAll = !0, ls.hasView = Ds, ls.emitFiltered = fs, ls.gen = ++this._fullSyncGen, ls.initialOffset = ws, ls.rootChangeTree = Ks, zT(ls, Ks), ss.offset > Qs.byteLength ? (Qs = this._resizeBuffer(Qs, ss.offset), ss.offset = ws, this.encodeFullSync(ss, Qs, fs, Ts, ws)) : Qs.subarray(0, ss.offset)
      }
      _resizeBuffer(ss, Qs) {
        const fs = Math.ceil(Qs / WT.BUFFER_SIZE) * WT.BUFFER_SIZE,
          Ts = new Uint8Array(fs);
        return Ts.set(ss), ss === this.sharedBuffer && (this.sharedBuffer = Ts), Ts
      }
      encodeAll() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(ss, Qs, !1)
      }
      encodeAllView(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const ws = fs.offset;
        return Ts = this.encodeFullSync(fs, Ts, !0, ss, ws), bT(Ts.subarray(0, Qs), Ts.subarray(ws, fs.offset))
      }
      ensureCapacity(ss, Qs) {
        if (Qs + WT.BUFFER_SIZE <= ss.byteLength) return ss;
        const fs = Math.ceil((Qs + WT.BUFFER_SIZE) / WT.BUFFER_SIZE) * WT.BUFFER_SIZE,
          Ts = new Uint8Array(fs);
        return Ts.set(ss.subarray(0, Qs)), ss === this.sharedBuffer && (this.sharedBuffer = Ts), Ts
      }
      encodeView(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          Ds = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const Ks = fs.offset;
        this._emitStreamPriority(ss);
        for (const Fs of ss.changes.keys()) {
          const Qs = ss.changes.get(Fs),
            Ds = this.root.changeTrees[Fs];
          if (void 0 === Ds) {
            ss.changes.delete(Fs);
            continue
          }
          if (0 === Qs.size) continue;
          const Ks = Ds.encDescriptor,
            vs = Ks.encoder,
            Us = Ks.metadata,
            Hs = Ds.ref,
            Bs = Ds.refTarget;
          Ts = this.ensureCapacity(Ts, fs.offset), Ts[fs.offset++] = 255, TQ.number(Ts, Hs[ls], fs);
          for (const [Fs, Os] of Qs) {
            let Qs;
            if (-1 === Fs) {
              const ss = Bs.tmpItems,
                Qs = Bs.deletedIndexes;
              for (let Ks = 0; Ks < ss.length; Ks++) void 0 !== ss[Ks] && !0 !== Qs[Ks] && vs(this, Ts, Ds, Ks, ws.ADD, fs, !1, !0, Us);
              continue
            }
            if ("number" === typeof Fs) Qs = Fs;
            else {
              const fs = Fs.indexInParent(Hs);
              if (void 0 === fs) continue;
              if (Qs = fs, Os === ws.ADD && Ds.getChange(Qs) === ws.DELETE) {
                ss.changes.delete(Fs.ref[ls]);
                continue
              }
            }
            vs(this, Ts, Ds, Qs, void 0 !== Bs[as](Qs) && Os || ws.DELETE, fs, !1, !0, Us)
          }
        }
        return ss.changes.clear(), Ts = this.encode(fs, ss, Ts), Ds ? bT(Ts.subarray(0, Qs), Ts.subarray(Ks, fs.offset)) : Ts.subarray(Ks, fs.offset)
      }
      encodeUnreliableView(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const ws = fs.offset;
        return Ts = this.encodeUnreliable(fs, ss, Ts, ws), bT(Ts.subarray(0, Qs), Ts.subarray(ws, fs.offset))
      }
      _emitStreamBroadcast(ss, Qs) {
        const fs = this.root.streamTrees;
        for (const Ts of fs) {
          const fs = Ts,
            Ds = fs[As],
            Ks = fs[ls];
          if (void 0 === Ks) continue;
          const Fs = fs._stream,
            vs = Fs.broadcastDeletes,
            Us = Fs.broadcastPending,
            Hs = Fs.sentBroadcast,
            Bs = vs.size > 0,
            Os = Us.size > 0,
            Ms = Ds.encDescriptor,
            ys = Ms.encoder,
            es = Ms.metadata;
          if (Bs || Os) {
            if (ss[Qs.offset++] = 255, TQ.number(ss, Ks, Qs), Bs) {
              for (const fs of vs) ys(this, ss, Ds, fs, ws.DELETE, Qs, !1, !1, es);
              vs.clear()
            }
            const Ts = Fs.maxPerTick,
              Os = [];
            let Ms = 0;
            const ns = [];
            for (const Ks of Us) {
              if (Ms >= Ts) break;
              const ls = fs[as](Ks);
              void 0 !== ls ? (ys(this, ss, Ds, Ks, ws.ADD, Qs, !1, !1, es), Hs.add(Ks), Os.push(ls), ns.push(Ks), Ms++) : ns.push(Ks)
            }
            for (const ss of ns) Us.delete(ss);
            for (const fs of Os) {
              const Ts = fs[As];
              if (void 0 === Ts) continue;
              const Ds = fs[ls];
              if (void 0 === Ds) continue;
              ss[Qs.offset++] = 255, TQ.number(ss, Ds, Qs);
              const Ks = Ts.encDescriptor,
                Fs = Ks.encoder,
                vs = Ks.metadata;
              Ts.forEachLive((fs => {
                RQ.hasUnreliableAtIndex(vs, fs) || Fs(this, ss, Ts, fs, ws.ADD, Qs, !1, !1, vs)
              }))
            }
          }
          for (const Ts of Hs) {
            const ws = fs[as](Ts);
            if (void 0 === ws) continue;
            const Ds = ws[As];
            if (void 0 === Ds || !Ds.has()) continue;
            const Ks = ws[ls];
            if (void 0 === Ks) continue;
            ss[Qs.offset++] = 255, TQ.number(ss, Ks, Qs);
            const Fs = Ds.encDescriptor,
              vs = Fs.encoder,
              Us = Fs.metadata;
            Ds.forEach(((fs, Ts) => {
              fs < 0 || RQ.hasUnreliableAtIndex(Us, fs) || vs(this, ss, Ds, fs, Ts, Qs, !1, !1, Us)
            }))
          }
        }
      }
      _emitStreamPriority(ss) {
        const Qs = this.root.streamTrees;
        if (0 === Qs.size) return;
        const fs = ss.id;
        for (const Ts of Qs) {
          const Qs = Ts,
            Ds = Qs._stream,
            Ks = Ds.pendingByView.get(fs);
          if (void 0 === Ks || 0 === Ks.size) continue;
          const Fs = Ds.priorityByView?.get(fs),
            vs = void 0 !== Fs,
            Us = Ds.priority,
            Hs = Ds.maxPerTick,
            Bs = [],
            Os = [];
          if (vs || void 0 !== Us) {
            const fs = [],
              Ts = [];
            let ws = 0;
            for (const Ds of Ks) {
              const Ks = Qs[as](Ds);
              if (void 0 === Ks) {
                Os.push(Ds);
                continue
              }
              const ls = vs ? Fs(Ks) : Us(ss, Ks);
              if (ws < Hs) {
                let ss = ws++;
                for (; ss > 0 && Ts[ss - 1] < ls;) Ts[ss] = Ts[ss - 1], fs[ss] = fs[ss - 1], ss--;
                Ts[ss] = ls, fs[ss] = Ds
              } else if (ls > Ts[Hs - 1]) {
                let ss = Hs - 1;
                for (; ss > 0 && Ts[ss - 1] < ls;) Ts[ss] = Ts[ss - 1], fs[ss] = fs[ss - 1], ss--;
                Ts[ss] = ls, fs[ss] = Ds
              }
            }
            for (let ss = 0; ss < ws; ss++) Bs.push(fs[ss])
          } else
            for (const ss of Ks) {
              if (Bs.length >= Hs) break;
              Bs.push(ss)
            }
          for (const ss of Os) Ks.delete(ss);
          const Ms = Bs.length;
          let ys = Ds.sentByView.get(fs);
          void 0 === ys && (ys = new Set, Ds.sentByView.set(fs, ys));
          for (let fs = 0; fs < Ms; fs++) {
            const Ts = Bs[fs],
              Ds = Qs[as](Ts);
            if (void 0 === Ds) {
              Ks.delete(Ts);
              continue
            }
            ss._addImmediate(Ds);
            const Fs = Ds[As];
            if (void 0 !== Fs) {
              const Qs = Ds[ls];
              let fs = ss.changes.get(Qs);
              void 0 === fs && (fs = new Map, ss.changes.set(Qs, fs));
              const Ts = Fs.metadata;
              Fs.forEachLive((ss => {
                RQ.hasUnreliableAtIndex(Ts, ss) || fs.set(ss, ws.ADD)
              }))
            }
            Ks.delete(Ts), ys.add(Ts)
          }
        }
      }
      discardChanges() {
        const ss = this.root.changes;
        let Qs = ss.next;
        const fs = this.root;
        for (; Qs;) {
          const ss = Qs.next;
          Qs.changeTree.endEncode(), fs.releaseNode(Qs), Qs = ss
        }
        ss.next = void 0, ss.tail = void 0
      }
      discardUnreliableChanges() {
        const ss = this.root.unreliableChanges;
        let Qs = ss.next;
        const fs = this.root;
        for (; Qs;) {
          const ss = Qs.next;
          Qs.changeTree.endEncodeUnreliable(), fs.releaseNode(Qs), Qs = ss
        }
        ss.next = void 0, ss.tail = void 0
      }
      tryEncodeTypeId(ss, Qs, fs, Ts) {
        const ws = this.context.getTypeId(Qs),
          Ds = this.context.getTypeId(fs);
        void 0 !== Ds ? ws !== Ds && (ss[Ts.offset++] = 213, TQ.number(ss, Ds, Ts)) : console.warn(`@colyseus/schema WARNING: Class "${fs.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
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
        const Qs = 0 === ss.activeViews.size;
        for (const fs of ss.streamTrees)
          if (Qs ? rQ(fs) : JQ(fs, ss)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class XT extends Error {
      constructor(ss) {
        super(ss), this.name = "DecodingWarning"
      }
    }
    const RT = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class PT {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(ss, Qs) {
        let fs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(ss, Qs), void 0 === Qs[ls] ? (RT.value = ss, Object.defineProperty(Qs, ls, RT)) : Qs[ls] !== ss && (Qs[ls] = ss), fs && (this.refCount[ss] = (this.refCount[ss] || 0) + 1), this.deletedRefs.has(ss) && this.deletedRefs.delete(ss)
      }
      removeRef(ss) {
        const Qs = this.refCount[ss];
        if (void 0 !== Qs)
          if (0 !== Qs)(this.refCount[ss] = Qs - 1) <= 0 && this.deletedRefs.add(ss);
          else try {
            const Qs = this.refs.get(ss);
            throw new XT(`trying to remove refId '${ss}' with 0 refCount (${Qs.constructor.name}: ${JSON.stringify(Qs)})`)
          } catch (vw) {
            console.warn(vw)
          } else try {
            throw new XT("trying to remove refId that doesn't exist: " + ss)
          } catch (vw) {
            console.warn(vw)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((ss => {
          if (this.refCount[ss] > 0) return;
          const Qs = this.refs.get(ss),
            fs = Qs.constructor[Symbol.metadata];
          if (null != fs)
            for (const Ts in fs) {
              const ss = Qs[fs[Ts].name];
              if ("object" === typeof ss && ss) {
                const Qs = ss[ls];
                void 0 === Qs || this.deletedRefs.has(Qs) || this.removeRef(Qs)
              }
            } else "function" === typeof Qs[Ms] && Array.from(Qs.values()).forEach((ss => {
              const Qs = ss[ls];
              void 0 === Qs || this.deletedRefs.has(Qs) || this.removeRef(Qs)
            }));
          this.refs.delete(ss), delete this.refCount[ss], delete this.callbacks[ss]
        })), this.deletedRefs.clear()
      }
      addCallback(ss, Qs, fs) {
        if (void 0 === ss) {
          const ss = "number" === typeof Qs ? ws[Qs] : Qs;
          throw new Error(`Can't addCallback on '${ss}' (refId is undefined)`)
        }
        return this.callbacks[ss] || (this.callbacks[ss] = {}), this.callbacks[ss][Qs] || (this.callbacks[ss][Qs] = []), this.callbacks[ss][Qs].push(fs), () => this.removeCallback(ss, Qs, fs)
      }
      removeCallback(ss, Qs, fs) {
        const Ts = this.callbacks?.[ss]?.[Qs]?.indexOf(fs);
        void 0 !== Ts && -1 !== Ts && pT(this.callbacks[ss][Qs], Ts)
      }
    }
    class oT {
      context;
      state;
      root;
      currentRefId = 0;
      Aq;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(ss, Qs) {
        this.setState(ss), this.context = Qs || new EQ(ss.constructor)
      }
      setState(ss) {
        this.state = ss, this.root = new PT, this.root.addRef(0, ss)
      }
      decode(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const ws = void 0 !== this.Aq ? [] : null,
          Ds = this.root,
          Ks = ss.byteLength;
        let ls = fs.constructor[Us];
        for (this.currentRefId = 0; Qs.offset < Ks;) {
          if (ss[Qs.offset] == Ts) {
            Qs.offset++, fs[Ns]?.();
            const Ts = cQ.number(ss, Qs),
              ws = Ds.refs.get(Ts);
            ws ? (fs = ws, ls = fs.constructor[Us], this.currentRefId = Ts) : (console.error(`"refId" not found: ${Ts}`, {
              previousRef: fs,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(ss, Qs, Ks));
            continue
          } - 1 !== ls(this, ss, Qs, fs, ws) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(ss, Qs, Ks))
        }
        return fs[Ns]?.(), null !== this.resyncVisited && function(ss, Qs) {
          ss.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : Yf(ss, ss.state, new Set, Qs)
        }(this, ws), null !== ws && this.Aq?.(ws), Ds.garbageCollectDeletedRefs(), ws
      }
      decodeResync(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(ss, Qs)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(ss, Qs, fs) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const ws = {
          offset: Qs.offset
        };
        for (; Qs.offset < fs && (ss[Qs.offset] !== Ts || (ws.offset = Qs.offset + 1, !this.root.refs.has(cQ.number(ss, ws))));) Qs.offset++
      }
      getInstanceType(ss, Qs, fs) {
        let Ts;
        if (213 === ss[Qs.offset]) {
          Qs.offset++;
          const fs = cQ.number(ss, Qs);
          Ts = this.context.get(fs)
        }
        return Ts || fs
      }
      createInstanceOfType(ss) {
        return ss.initializeForDecoder()
      }
      removeChildRefs(ss, Qs) {
        const fs = "string" !== typeof ss[Ms],
          Ts = ss[ls];
        ss.forEach(((Ds, Ks) => {
          Qs?.push({
            ref: ss,
            refId: Ts,
            op: ws.DELETE,
            field: Ks,
            value: void 0,
            previousValue: Ds
          }), fs && this.root.removeRef(Ds[ls])
        }))
      }
    }
    const ST = tT({
        min: yT.float64(),
        max: yT.float64(),
        bits: yT.uint8(),
        mode: yT.uint8()
      }, "QuantizedDescriptor"),
      sw = tT({
        name: yT.string(),
        type: yT.string(),
        referencedType: yT.number(),
        childPrimitive: yT.string(),
        quantized: yT.ref(ST).optional()
      }, "ReflectionField"),
      Qw = tT({
        id: yT.number(),
        extendsId: yT.number(),
        fields: yT.array(sw)
      }, "ReflectionType"),
      fw = tT({
        types: yT.array(Qw),
        rootType: yT.number()
      }, "Reflection");

    function Tw(ss) {
      const Qs = ss.root,
        fs = Qs.callbacks,
        Ts = new WeakMap;
      let Ds;

      function Ks(ss, fs) {
        let vs = fs.instance?.constructor[Symbol.metadata] || ss,
          Us = fs.instance && "function" === typeof fs.instance.forEach || ss && !rT.is(ss);
        if (vs && !Us) {
          const ss = function(ss, ws, Ks, Fs) {
            return Fs && void 0 !== fs.instance[ws] && !Ts.has(Ds) && Ks(fs.instance[ws], void 0), Qs.addCallback(ss[ls], ws, Ks)
          };
          return new Proxy({
            listen: function(Qs, ws) {
              let Ks = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (fs.instance) return ss(fs.instance, Qs, ws, Ks);
              {
                let ls = () => {};
                return fs.onInstanceAvailable(((fs, Fs) => {
                  ls = ss(fs, Qs, ws, Ks && Fs && !Ts.has(Ds))
                })), () => ls()
              }
            },
            onChange: function(ss) {
              return Qs.addCallback(fs.instance[ls], ws.REPLACE, ss)
            },
            bindTo: function(ss, Ts) {
              return Ts || (Ts = Object.keys(vs).map((ss => vs[ss].name))), Qs.addCallback(fs.instance[ls], ws.REPLACE, (() => {
                Ts.forEach((Qs => ss[Qs] = fs.instance[Qs]))
              }))
            }
          }, {
            get(ss, Qs) {
              const Ts = vs[vs[Qs]];
              if (Ts) {
                const ss = fs.instance?.[Qs],
                  ws = Ts => {
                    const ws = Fs(fs.instance).listen(Qs, ((ss, Qs) => {
                      Ts(ss, !1), ws?.()
                    }), !1);
                    void 0 !== ss?.[ls] && Ts(ss, !0)
                  };
                return Ks(Ts.type, {
                  instance: void 0 !== ss?.[ls] && ss,
                  parentInstance: fs.instance,
                  onInstanceAvailable: ws
                })
              }
              return ss[Qs]
            },
            has: (ss, Qs) => void 0 !== vs[Qs],
            set(ss, Qs, fs) {
              throw new Error("not allowed")
            },
            deleteProperty(ss, Qs) {
              throw new Error("not allowed")
            }
          })
        } {
          const ss = function(ss, fs, Ks) {
              return Ks && ss.forEach(((ss, Qs) => fs(ss, Qs))), Qs.addCallback(ss[ls], ws.ADD, ((ss, Qs) => {
                Ts.set(fs, !0), Ds = fs, fs(ss, Qs), Ts.delete(fs), Ds = void 0
              }))
            },
            Ks = function(ss, fs) {
              return Qs.addCallback(ss[ls], ws.DELETE, fs)
            },
            Fs = function(ss, fs) {
              return Qs.addCallback(ss[ls], ws.REPLACE, fs)
            };
          return new Proxy({
            zC: function(Qs) {
              let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (fs.instance) return ss(fs.instance, Qs, ws && !Ts.has(Ds));
              if (fs.onInstanceAvailable) {
                let Ks = () => {};
                return fs.onInstanceAvailable(((fs, ls) => {
                  Ks = ss(fs, Qs, ws && ls && !Ts.has(Ds))
                })), () => Ks()
              }
            },
            Bx: function(ss) {
              if (fs.instance) return Ks(fs.instance, ss);
              if (fs.onInstanceAvailable) {
                let Qs = () => {};
                return fs.onInstanceAvailable((fs => {
                  Qs = Ks(fs, ss)
                })), () => Qs()
              }
            },
            onChange: function(ss) {
              if (fs.instance) return Fs(fs.instance, ss);
              if (fs.onInstanceAvailable) {
                let Qs = () => {};
                return fs.onInstanceAvailable((fs => {
                  Qs = Fs(fs, ss)
                })), () => Qs()
              }
            }
          }, {
            get(ss, Qs) {
              if (!ss[Qs]) throw new Error(`Can't access '${Qs}' through callback proxy. access the instance directly.`);
              return ss[Qs]
            },
            has: (ss, Qs) => void 0 !== ss[Qs],
            set(ss, Qs, fs) {
              throw new Error("not allowed")
            },
            deleteProperty(ss, Qs) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function Fs(ss) {
        return Ks(void 0, {
          instance: ss
        })
      }
      return ss.Aq = function(ss) {
        const Qs = new Set;
        for (let Ts = 0, Ds = ss.length; Ts < Ds; Ts++) {
          const Ds = ss[Ts],
            Ks = Ds.refId,
            Fs = Ds.ref,
            vs = fs[Ks];
          if (vs) {
            if ((Ds.op & ws.DELETE) === ws.DELETE && rT.isSchema(Ds.previousValue)) {
              const ss = fs[Ds.previousValue[ls]]?.[ws.DELETE];
              for (let Qs = ss?.length - 1; Qs >= 0; Qs--) ss[Qs]()
            }
            if (rT.isSchema(Fs)) {
              if (!Qs.has(Ks)) {
                const ss = vs?.[ws.REPLACE];
                for (let Qs = ss?.length - 1; Qs >= 0; Qs--) ss[Qs]()
              }
              if (vs.hasOwnProperty(Ds.field)) {
                const ss = vs[Ds.field];
                for (let Qs = ss?.length - 1; Qs >= 0; Qs--) ss[Qs](Ds.value, Ds.previousValue)
              }
            } else {
              if ((Ds.op & ws.DELETE) === ws.DELETE) {
                if (void 0 !== Ds.previousValue) {
                  const ss = vs[ws.DELETE];
                  for (let Qs = ss?.length - 1; Qs >= 0; Qs--) ss[Qs](Ds.previousValue, Ds.dynamicIndex ?? Ds.field)
                }
                if ((Ds.op & ws.ADD) === ws.ADD) {
                  const ss = vs[ws.ADD];
                  for (let Qs = ss?.length - 1; Qs >= 0; Qs--) ss[Qs](Ds.value, Ds.dynamicIndex ?? Ds.field)
                }
              } else if ((Ds.op & ws.ADD) === ws.ADD && Ds.previousValue !== Ds.value) {
                const ss = vs[ws.ADD];
                for (let Qs = ss?.length - 1; Qs >= 0; Qs--) ss[Qs](Ds.value, Ds.dynamicIndex ?? Ds.field)
              }
              if (Ds.value !== Ds.previousValue && (void 0 !== Ds.value || void 0 !== Ds.previousValue)) {
                const ss = vs[ws.REPLACE];
                for (let Qs = ss?.length - 1; Qs >= 0; Qs--) ss[Qs](Ds.value, Ds.dynamicIndex ?? Ds.field)
              }
            }
            Qs.add(Ks)
          }
        }
      }, Fs
    }

    function ww(ss, Qs) {
      ss.Aq = Qs
    }
    fw.encode = function(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const fs = ss.context,
        Ts = new fw,
        ws = new WT(Ts),
        Ds = fs.schemas.get(ss.state.constructor);
      Ds > 0 && (Ts.rootType = Ds);
      const Ks = new Set,
        ls = {},
        Fs = ss => {
          if (void 0 === ss.extendsId || Ks.has(ss.extendsId)) {
            Ks.add(ss.id), Ts.types.push(ss);
            const Qs = ls[ss.id];
            void 0 !== Qs && (delete ls[ss.id], Qs.forEach((ss => Fs(ss))))
          } else void 0 === ls[ss.extendsId] && (ls[ss.extendsId] = []), ls[ss.extendsId].push(ss)
        };
      fs.schemas.forEach(((ss, Qs) => {
        const Ts = new Qw;
        Ts.id = Number(ss);
        const ws = Object.getPrototypeOf(Qs);
        ws !== rT && (Ts.extendsId = fs.schemas.get(ws));
        const Ds = Qs[Symbol.metadata];
        if (Ds !== ws[Symbol.metadata]) {
          const ss = Ds[Zs] ?? -1;
          for (let Qs = 0; Qs <= ss; Qs++) {
            const ss = Ds[Qs];
            if (void 0 === ss) continue;
            const ws = ss.name;
            if (!Object.prototype.hasOwnProperty.call(Ds, ws)) continue;
            const Ks = new sw;
            let ls;
            if (Ks.name = ws, "string" === typeof ss.type) ls = ss.type;
            else if (qQ(ss.type)) {
              const Qs = ss.type.quantized;
              ls = "quantized";
              const fs = new ST;
              fs.min = Qs.min, fs.max = Qs.max, fs.bits = Qs.bits, fs.mode = Qs.wrap ? 1 : 0, Ks.quantized = fs
            } else {
              let Qs;
              rT.is(ss.type) ? (ls = "ref", Qs = ss.type) : (ls = Object.keys(ss.type)[0], "string" === typeof ss.type[ls] ? Ks.childPrimitive = ss.type[ls] : Qs = ss.type[ls]), Ks.referencedType = Qs ? fs.getTypeId(Qs) : -1
            }
            Ks.type = ls, Ts.fields.push(Ks)
          }
        }
        Fs(Ts)
      }));
      for (const vs in ls) ls[vs].forEach((ss => Ts.types.push(ss)));
      return ws.encodeAll(Qs).slice(0, Qs.offset)
    }, fw.decode = function(ss, Qs) {
      const fs = new fw;
      new oT(fs).decode(ss, Qs);
      const Ts = new EQ;
      fs.types.forEach((ss => {
        const Qs = Ts.get(ss.extendsId) ?? rT,
          fs = class extends Qs {};
        EQ.register(fs), Ts.add(fs, ss.id)
      }), {});
      fs.types.forEach((ss => {
        const Qs = Ts.get(ss.id),
          ws = RQ.initialize(Qs),
          Ds = [];
        let Ks = ss;
        do {
          Ds.push(Ks), Ks = fs.types.find((ss => ss.id === Ks.extendsId))
        } while (Ks);
        let ls = 0;
        Ds.reverse().forEach((ss => {
          ((ss, Qs, fs) => {
            Qs.fields.forEach(((Qs, ws) => {
              const Ds = fs + ws;
              if (void 0 !== Qs.quantized) {
                const fs = Qs.quantized;
                RQ.addField(ss, Ds, Qs.name, {
                  quantized: xQ({
                    min: fs.min,
                    max: fs.max,
                    bits: fs.bits,
                    mode: 1 === fs.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== Qs.referencedType) {
                const fs = Qs.type,
                  ws = Ts.get(Qs.referencedType) ?? Qs.childPrimitive;
                "ref" === fs ? RQ.addField(ss, Ds, Qs.name, ws) : RQ.addField(ss, Ds, Qs.name, {
                  [fs]: ws
                })
              } else RQ.addField(ss, Ds, Qs.name, Qs.type)
            }))
          })(ws, ss, ls), ls += ss.fields.length
        }))
      }));
      const ws = new(Ts.get(fs.rootType || 0));
      return new oT(ws, Ts)
    }, fw.makeEncodable = function(ss) {
      const Qs = ss[Symbol.metadata];
      if (!Qs) return ss;
      const fs = Qs[Zs];
      if (void 0 === fs) return ss;
      for (let Ts = 0; Ts <= fs; Ts++) {
        const fs = Qs[Ts];
        fs && RQ.defineField(ss, Qs, Ts, fs.name, fs.type)
      }
      return Object.prototype.hasOwnProperty.call(ss, ks) && delete ss[ks], ss
    };
    class Dw {
      lH;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(ss) {
        this.lH = ss, this.lH.Aq = this.Aq.bind(this)
      }
      get callbacks() {
        return this.lH.root.callbacks
      }
      get state() {
        return this.lH.state
      }
      addCallback(ss, Qs, fs) {
        return this.lH.root.addCallback(ss, Qs, fs)
      }
      addCallbackOrWaitCollectionAvailable(ss, Qs, fs, Ts) {
        let Ds = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Ks = () => {};
        const Fs = () => Ks(),
          vs = ss[Qs];
        if (vs && void 0 !== vs[ls]) return Ds = Ds && !1 === this.isTriggering, fs === ws.ADD && Ds && vs.forEach(((ss, Qs) => {
          Ts(ss, Qs)
        })), this.addCallback(vs[ls], fs, Ts);
        {
          let ws;
          return ws = this.addCallback(ss[ls], Qs, ((ss, Qs) => {
            null !== ss && void 0 !== ss && (ws(), Ks = this.addCallback(ss[ls], fs, Ts))
          })), Ks = ws, Fs
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(ss, Qs, fs) {
        let Ts = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        Ts = Ts && !1 === this.isTriggering;
        const ws = ss[Qs];
        return Ts && null !== ws && void 0 !== ws && fs(ws, void 0), this.addCallback(ss[ls], Qs, fs)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const ss = arguments.length <= 0 ? void 0 : arguments[0],
            Qs = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(ss[ls], ws.REPLACE, Qs)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], ws.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], ws.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      zC() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], ws.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], ws.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      Bx() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], ws.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], ws.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(ss, Qs, fs) {
        let Ts = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Ds = ss.constructor[Symbol.metadata];
        fs || (fs = Object.keys(Ds).filter((ss => !isNaN(Number(ss)))).map((ss => Ds[ss].name)));
        const Ks = () => {
          for (const Ts of fs) {
            const fs = ss[Ts];
            void 0 !== fs && (Qs[Ts] = fs)
          }
        };
        return Ts && Ks(), this.addCallback(ss[ls], ws.REPLACE, Ks)
      }
      Aq(ss) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let Qs = 0, fs = ss.length; Qs < fs; Qs++) {
          const fs = ss[Qs],
            Ts = fs.refId,
            Ds = fs.ref,
            Ks = this.callbacks[Ts];
          if (Ks) {
            if ((fs.op & ws.DELETE) === ws.DELETE && rT.isSchema(fs.previousValue)) {
              const ss = fs.previousValue[ls],
                Qs = this.callbacks[ss]?.[ws.DELETE];
              if (Qs)
                for (let fs = Qs.length - 1; fs >= 0; fs--) try {
                  Qs[fs]()
                } catch (vw) {
                  console.error(vw)
                }
            }
            if (rT.isSchema(Ds)) {
              if (!this.uniqueRefIds.has(Ts)) {
                const ss = Ks[ws.REPLACE];
                if (ss)
                  for (let Qs = ss.length - 1; Qs >= 0; Qs--) try {
                    ss[Qs]()
                  } catch (vw) {
                    console.error(vw)
                  }
              }
              const ss = Ks[fs.field];
              if (ss)
                for (let Qs = ss.length - 1; Qs >= 0; Qs--) try {
                  ss[Qs](fs.value, fs.previousValue)
                } catch (vw) {
                  console.error(vw)
                }
            } else {
              const ss = fs.dynamicIndex ?? fs.field;
              if ((fs.op & ws.DELETE) === ws.DELETE) {
                if (void 0 !== fs.previousValue) {
                  const Qs = Ks[ws.DELETE];
                  if (Qs)
                    for (let Ts = Qs.length - 1; Ts >= 0; Ts--) try {
                      Qs[Ts](fs.previousValue, ss)
                    } catch (vw) {
                      console.error(vw)
                    }
                }
                if ((fs.op & ws.ADD) === ws.ADD) {
                  const Qs = Ks[ws.ADD];
                  if (Qs)
                    for (let Ts = Qs.length - 1; Ts >= 0; Ts--) try {
                      Qs[Ts](fs.value, ss)
                    } catch (vw) {
                      console.error(vw)
                    }
                }
              } else if ((fs.op & ws.ADD) === ws.ADD && fs.previousValue !== fs.value) {
                const Qs = Ks[ws.ADD];
                if (Qs)
                  for (let Ts = Qs.length - 1; Ts >= 0; Ts--) try {
                    Qs[Ts](fs.value, ss)
                  } catch (vw) {
                    console.error(vw)
                  }
              }
              if (fs.value !== fs.previousValue) {
                const Qs = Ks[ws.REPLACE];
                if (Qs)
                  for (let Ts = Qs.length - 1; Ts >= 0; Ts--) try {
                    Qs[Ts](ss, fs.value)
                  } catch (vw) {
                    console.error(vw)
                  }
              }
            }
            this.uniqueRefIds.add(Ts)
          }
        }
        this.isTriggering = !1
      }
    }
    const Kw = {
      get(ss) {
        if (ss instanceof oT) return new Dw(ss);
        if ("lH" in ss.lN) return new Dw(ss.lN.lH);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(ss) {
        if (ss instanceof oT) return Tw(ss);
        if ("lH" in ss.lN) return Tw(ss.lN.lH);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (ss, Qs) => ww(ss, Qs)
    };
    class lw {
      _free = [];
      _factory;
      _maxSize;
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = ss, this._maxSize = Qs.maxSize ?? 1 / 0;
        const fs = Qs.preallocate ?? 0;
        for (let Ts = 0; Ts < fs; Ts++) this._free.push(ss())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(ss) {
        rT.reset(ss), this._free.length < this._maxSize && this._free.push(ss)
      }
      get size() {
        return this._free.length
      }
    }

    function Fw(ss) {
      return new lw((() => new ss), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    CQ("map", {
      constructor: FT
    }), CQ("array", {
      constructor: KT
    }), CQ("set", {
      constructor: UT
    }), CQ("collection", {
      constructor: vT
    })
  },
  10547: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      __addDisposableResource: () => qs,
      __assign: () => Ds,
      __asyncDelegator: () => hs,
      __asyncGenerator: () => ks,
      __asyncValues: () => Zs,
      __await: () => Cs,
      __awaiter: () => Os,
      __classPrivateFieldGet: () => Is,
      __classPrivateFieldIn: () => xs,
      __classPrivateFieldSet: () => ps,
      __createBinding: () => Ms,
      __decorate: () => ls,
      __disposeResources: () => is,
      __esDecorate: () => vs,
      __exportStar: () => ys,
      __extends: () => ws,
      __generator: () => As,
      __importDefault: () => us,
      __importStar: () => rs,
      __makeTemplateObject: () => Ls,
      __metadata: () => Bs,
      __param: () => Fs,
      __propKey: () => Hs,
      __read: () => ns,
      __rest: () => Ks,
      __rewriteRelativeImportExtension: () => Vs,
      __runInitializers: () => Us,
      __setFunctionName: () => as,
      __spread: () => Ns,
      __spreadArray: () => Gs,
      __spreadArrays: () => cs,
      __values: () => es,
      default: () => Es
    });
    var Ts = function(ss, Qs) {
      return Ts = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(ss, Qs) {
        ss.__proto__ = Qs
      } || function(ss, Qs) {
        for (var fs in Qs) Object.prototype.hasOwnProperty.call(Qs, fs) && (ss[fs] = Qs[fs])
      }, Ts(ss, Qs)
    };

    function ws(ss, Qs) {
      if ("function" !== typeof Qs && null !== Qs) throw new TypeError("Class extends value " + String(Qs) + " is not a constructor or null");

      function fs() {
        this.constructor = ss
      }
      Ts(ss, Qs), ss.prototype = null === Qs ? Object.create(Qs) : (fs.prototype = Qs.prototype, new fs)
    }
    var Ds = function() {
      return Ds = Object.assign || function(ss) {
        for (var Qs, fs = 1, Ts = arguments.length; fs < Ts; fs++)
          for (var ws in Qs = arguments[fs]) Object.prototype.hasOwnProperty.call(Qs, ws) && (ss[ws] = Qs[ws]);
        return ss
      }, Ds.apply(this, arguments)
    };

    function Ks(ss, Qs) {
      var fs = {};
      for (var Ts in ss) Object.prototype.hasOwnProperty.call(ss, Ts) && Qs.indexOf(Ts) < 0 && (fs[Ts] = ss[Ts]);
      if (null != ss && "function" === typeof Object.getOwnPropertySymbols) {
        var ws = 0;
        for (Ts = Object.getOwnPropertySymbols(ss); ws < Ts.length; ws++) Qs.indexOf(Ts[ws]) < 0 && Object.prototype.propertyIsEnumerable.call(ss, Ts[ws]) && (fs[Ts[ws]] = ss[Ts[ws]])
      }
      return fs
    }

    function ls(ss, Qs, fs, Ts) {
      var ws, Ds = arguments.length,
        Ks = Ds < 3 ? Qs : null === Ts ? Ts = Object.getOwnPropertyDescriptor(Qs, fs) : Ts;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) Ks = Reflect.decorate(ss, Qs, fs, Ts);
      else
        for (var ls = ss.length - 1; ls >= 0; ls--)(ws = ss[ls]) && (Ks = (Ds < 3 ? ws(Ks) : Ds > 3 ? ws(Qs, fs, Ks) : ws(Qs, fs)) || Ks);
      return Ds > 3 && Ks && Object.defineProperty(Qs, fs, Ks), Ks
    }

    function Fs(ss, Qs) {
      return function(fs, Ts) {
        Qs(fs, Ts, ss)
      }
    }

    function vs(ss, Qs, fs, Ts, ws, Ds) {
      function Ks(ss) {
        if (void 0 !== ss && "function" !== typeof ss) throw new TypeError("Function expected");
        return ss
      }
      for (var ls, Fs = Ts.kind, vs = "getter" === Fs ? "get" : "setter" === Fs ? "set" : "value", Us = !Qs && ss ? Ts.static ? ss : ss.prototype : null, Hs = Qs || (Us ? Object.getOwnPropertyDescriptor(Us, Ts.name) : {}), as = !1, Bs = fs.length - 1; Bs >= 0; Bs--) {
        var Os = {};
        for (var As in Ts) Os[As] = "access" === As ? {} : Ts[As];
        for (var As in Ts.access) Os.access[As] = Ts.access[As];
        Os.addInitializer = function(ss) {
          if (as) throw new TypeError("Cannot add initializers after decoration has completed");
          Ds.push(Ks(ss || null))
        };
        var Ms = (0, fs[Bs])("accessor" === Fs ? {
          get: Hs.get,
          set: Hs.set
        } : Hs[vs], Os);
        if ("accessor" === Fs) {
          if (void 0 === Ms) continue;
          if (null === Ms || "object" !== typeof Ms) throw new TypeError("Object expected");
          (ls = Ks(Ms.get)) && (Hs.get = ls), (ls = Ks(Ms.set)) && (Hs.set = ls), (ls = Ks(Ms.init)) && ws.unshift(ls)
        } else(ls = Ks(Ms)) && ("field" === Fs ? ws.unshift(ls) : Hs[vs] = ls)
      }
      Us && Object.defineProperty(Us, Ts.name, Hs), as = !0
    }

    function Us(ss, Qs, fs) {
      for (var Ts = arguments.length > 2, ws = 0; ws < Qs.length; ws++) fs = Ts ? Qs[ws].call(ss, fs) : Qs[ws].call(ss);
      return Ts ? fs : void 0
    }

    function Hs(ss) {
      return "symbol" === typeof ss ? ss : "".concat(ss)
    }

    function as(ss, Qs, fs) {
      return "symbol" === typeof Qs && (Qs = Qs.description ? "[".concat(Qs.description, "]") : ""), Object.defineProperty(ss, "name", {
        configurable: !0,
        value: fs ? "".concat(fs, " ", Qs) : Qs
      })
    }

    function Bs(ss, Qs) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(ss, Qs)
    }

    function Os(ss, Qs, fs, Ts) {
      return new(fs || (fs = Promise))((function(ws, Ds) {
        function Ks(ss) {
          try {
            Fs(Ts.next(ss))
          } catch (Qs) {
            Ds(Qs)
          }
        }

        function ls(ss) {
          try {
            Fs(Ts.throw(ss))
          } catch (Qs) {
            Ds(Qs)
          }
        }

        function Fs(ss) {
          var Qs;
          ss.done ? ws(ss.value) : (Qs = ss.value, Qs instanceof fs ? Qs : new fs((function(ss) {
            ss(Qs)
          }))).then(Ks, ls)
        }
        Fs((Ts = Ts.apply(ss, Qs || [])).next())
      }))
    }

    function As(ss, Qs) {
      var fs, Ts, ws, Ds = {
          label: 0,
          sent: function() {
            if (1 & ws[0]) throw ws[1];
            return ws[1]
          },
          trys: [],
          ops: []
        },
        Ks = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return Ks.next = ls(0), Ks.throw = ls(1), Ks.return = ls(2), "function" === typeof Symbol && (Ks[Symbol.iterator] = function() {
        return this
      }), Ks;

      function ls(ls) {
        return function(Fs) {
          return function(ls) {
            if (fs) throw new TypeError("Generator is already executing.");
            for (; Ks && (Ks = 0, ls[0] && (Ds = 0)), Ds;) try {
              if (fs = 1, Ts && (ws = 2 & ls[0] ? Ts.return : ls[0] ? Ts.throw || ((ws = Ts.return) && ws.call(Ts), 0) : Ts.next) && !(ws = ws.call(Ts, ls[1])).done) return ws;
              switch (Ts = 0, ws && (ls = [2 & ls[0], ws.value]), ls[0]) {
                case 0:
                case 1:
                  ws = ls;
                  break;
                case 4:
                  return Ds.label++, {
                    value: ls[1],
                    done: !1
                  };
                case 5:
                  Ds.label++, Ts = ls[1], ls = [0];
                  continue;
                case 7:
                  ls = Ds.ops.pop(), Ds.trys.pop();
                  continue;
                default:
                  if (!(ws = (ws = Ds.trys).length > 0 && ws[ws.length - 1]) && (6 === ls[0] || 2 === ls[0])) {
                    Ds = 0;
                    continue
                  }
                  if (3 === ls[0] && (!ws || ls[1] > ws[0] && ls[1] < ws[3])) {
                    Ds.label = ls[1];
                    break
                  }
                  if (6 === ls[0] && Ds.label < ws[1]) {
                    Ds.label = ws[1], ws = ls;
                    break
                  }
                  if (ws && Ds.label < ws[2]) {
                    Ds.label = ws[2], Ds.ops.push(ls);
                    break
                  }
                  ws[2] && Ds.ops.pop(), Ds.trys.pop();
                  continue
              }
              ls = Qs.call(ss, Ds)
            } catch (Fs) {
              ls = [6, Fs], Ts = 0
            } finally {
              fs = ws = 0
            }
            if (5 & ls[0]) throw ls[1];
            return {
              value: ls[0] ? ls[1] : void 0,
              done: !0
            }
          }([ls, Fs])
        }
      }
    }
    var Ms = Object.create ? function(ss, Qs, fs, Ts) {
      void 0 === Ts && (Ts = fs);
      var ws = Object.getOwnPropertyDescriptor(Qs, fs);
      ws && !("get" in ws ? !Qs.__esModule : ws.writable || ws.configurable) || (ws = {
        enumerable: !0,
        get: function() {
          return Qs[fs]
        }
      }), Object.defineProperty(ss, Ts, ws)
    } : function(ss, Qs, fs, Ts) {
      void 0 === Ts && (Ts = fs), ss[Ts] = Qs[fs]
    };

    function ys(ss, Qs) {
      for (var fs in ss) "default" === fs || Object.prototype.hasOwnProperty.call(Qs, fs) || Ms(Qs, ss, fs)
    }

    function es(ss) {
      var Qs = "function" === typeof Symbol && Symbol.iterator,
        fs = Qs && ss[Qs],
        Ts = 0;
      if (fs) return fs.call(ss);
      if (ss && "number" === typeof ss.length) return {
        next: function() {
          return ss && Ts >= ss.length && (ss = void 0), {
            value: ss && ss[Ts++],
            done: !ss
          }
        }
      };
      throw new TypeError(Qs ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function ns(ss, Qs) {
      var fs = "function" === typeof Symbol && ss[Symbol.iterator];
      if (!fs) return ss;
      var Ts, ws, Ds = fs.call(ss),
        Ks = [];
      try {
        for (;
          (void 0 === Qs || Qs-- > 0) && !(Ts = Ds.next()).done;) Ks.push(Ts.value)
      } catch (ls) {
        ws = {
          error: ls
        }
      } finally {
        try {
          Ts && !Ts.done && (fs = Ds.return) && fs.call(Ds)
        } finally {
          if (ws) throw ws.error
        }
      }
      return Ks
    }

    function Ns() {
      for (var ss = [], Qs = 0; Qs < arguments.length; Qs++) ss = ss.concat(ns(arguments[Qs]));
      return ss
    }

    function cs() {
      for (var ss = 0, Qs = 0, fs = arguments.length; Qs < fs; Qs++) ss += arguments[Qs].length;
      var Ts = Array(ss),
        ws = 0;
      for (Qs = 0; Qs < fs; Qs++)
        for (var Ds = arguments[Qs], Ks = 0, ls = Ds.length; Ks < ls; Ks++, ws++) Ts[ws] = Ds[Ks];
      return Ts
    }

    function Gs(ss, Qs, fs) {
      if (fs || 2 === arguments.length)
        for (var Ts, ws = 0, Ds = Qs.length; ws < Ds; ws++) !Ts && ws in Qs || (Ts || (Ts = Array.prototype.slice.call(Qs, 0, ws)), Ts[ws] = Qs[ws]);
      return ss.concat(Ts || Array.prototype.slice.call(Qs))
    }

    function Cs(ss) {
      return this instanceof Cs ? (this.v = ss, this) : new Cs(ss)
    }

    function ks(ss, Qs, fs) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var Ts, ws = fs.apply(ss, Qs || []),
        Ds = [];
      return Ts = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), Ks("next"), Ks("throw"), Ks("return", (function(ss) {
        return function(Qs) {
          return Promise.resolve(Qs).then(ss, vs)
        }
      })), Ts[Symbol.asyncIterator] = function() {
        return this
      }, Ts;

      function Ks(ss, Qs) {
        ws[ss] && (Ts[ss] = function(Qs) {
          return new Promise((function(fs, Ts) {
            Ds.push([ss, Qs, fs, Ts]) > 1 || ls(ss, Qs)
          }))
        }, Qs && (Ts[ss] = Qs(Ts[ss])))
      }

      function ls(ss, Qs) {
        try {
          (fs = ws[ss](Qs)).value instanceof Cs ? Promise.resolve(fs.value.v).then(Fs, vs) : Us(Ds[0][2], fs)
        } catch (Ts) {
          Us(Ds[0][3], Ts)
        }
        var fs
      }

      function Fs(ss) {
        ls("next", ss)
      }

      function vs(ss) {
        ls("throw", ss)
      }

      function Us(ss, Qs) {
        ss(Qs), Ds.shift(), Ds.length && ls(Ds[0][0], Ds[0][1])
      }
    }

    function hs(ss) {
      var Qs, fs;
      return Qs = {}, Ts("next"), Ts("throw", (function(ss) {
        throw ss
      })), Ts("return"), Qs[Symbol.iterator] = function() {
        return this
      }, Qs;

      function Ts(Ts, ws) {
        Qs[Ts] = ss[Ts] ? function(Qs) {
          return (fs = !fs) ? {
            value: Cs(ss[Ts](Qs)),
            done: !1
          } : ws ? ws(Qs) : Qs
        } : ws
      }
    }

    function Zs(ss) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var Qs, fs = ss[Symbol.asyncIterator];
      return fs ? fs.call(ss) : (ss = es(ss), Qs = {}, Ts("next"), Ts("throw"), Ts("return"), Qs[Symbol.asyncIterator] = function() {
        return this
      }, Qs);

      function Ts(fs) {
        Qs[fs] = ss[fs] && function(Qs) {
          return new Promise((function(Ts, ws) {
            (function(ss, Qs, fs, Ts) {
              Promise.resolve(Ts).then((function(Qs) {
                ss({
                  value: Qs,
                  done: fs
                })
              }), Qs)
            })(Ts, ws, (Qs = ss[fs](Qs)).done, Qs.value)
          }))
        }
      }
    }

    function Ls(ss, Qs) {
      return Object.defineProperty ? Object.defineProperty(ss, "raw", {
        value: Qs
      }) : ss.raw = Qs, ss
    }
    var ds = Object.create ? function(ss, Qs) {
        Object.defineProperty(ss, "default", {
          enumerable: !0,
          value: Qs
        })
      } : function(ss, Qs) {
        ss.default = Qs
      },
      ts = function(ss) {
        return ts = Object.getOwnPropertyNames || function(ss) {
          var Qs = [];
          for (var fs in ss) Object.prototype.hasOwnProperty.call(ss, fs) && (Qs[Qs.length] = fs);
          return Qs
        }, ts(ss)
      };

    function rs(ss) {
      if (ss && ss.__esModule) return ss;
      var Qs = {};
      if (null != ss)
        for (var fs = ts(ss), Ts = 0; Ts < fs.length; Ts++) "default" !== fs[Ts] && Ms(Qs, ss, fs[Ts]);
      return ds(Qs, ss), Qs
    }

    function us(ss) {
      return ss && ss.__esModule ? ss : {
        default: ss
      }
    }

    function Is(ss, Qs, fs, Ts) {
      if ("a" === fs && !Ts) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof Qs ? ss !== Qs || !Ts : !Qs.has(ss)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === fs ? Ts : "a" === fs ? Ts.call(ss) : Ts ? Ts.value : Qs.get(ss)
    }

    function ps(ss, Qs, fs, Ts, ws) {
      if ("m" === Ts) throw new TypeError("Private method is not writable");
      if ("a" === Ts && !ws) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof Qs ? ss !== Qs || !ws : !Qs.has(ss)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === Ts ? ws.call(ss, fs) : ws ? ws.value = fs : Qs.set(ss, fs), fs
    }

    function xs(ss, Qs) {
      if (null === Qs || "object" !== typeof Qs && "function" !== typeof Qs) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof ss ? Qs === ss : ss.has(Qs)
    }

    function qs(ss, Qs, fs) {
      if (null !== Qs && void 0 !== Qs) {
        if ("object" !== typeof Qs && "function" !== typeof Qs) throw new TypeError("Object expected.");
        var Ts, ws;
        if (fs) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          Ts = Qs[Symbol.asyncDispose]
        }
        if (void 0 === Ts) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          Ts = Qs[Symbol.dispose], fs && (ws = Ts)
        }
        if ("function" !== typeof Ts) throw new TypeError("Object not disposable.");
        ws && (Ts = function() {
          try {
            ws.call(this)
          } catch (ss) {
            return Promise.reject(ss)
          }
        }), ss.stack.push({
          value: Qs,
          dispose: Ts,
          async: fs
        })
      } else fs && ss.stack.push({
        async: !0
      });
      return Qs
    }
    var ms = "function" === typeof SuppressedError ? SuppressedError : function(ss, Qs, fs) {
      var Ts = new Error(fs);
      return Ts.name = "SuppressedError", Ts.error = ss, Ts.suppressed = Qs, Ts
    };

    function is(ss) {
      function Qs(Qs) {
        ss.error = ss.hasError ? new ms(Qs, ss.error, "An error was suppressed during disposal.") : Qs, ss.hasError = !0
      }
      var fs, Ts = 0;
      return function ws() {
        for (; fs = ss.stack.pop();) try {
          if (!fs.async && 1 === Ts) return Ts = 0, ss.stack.push(fs), Promise.resolve().then(ws);
          if (fs.dispose) {
            var Ds = fs.dispose.call(fs.value);
            if (fs.async) return Ts |= 2, Promise.resolve(Ds).then(ws, (function(ss) {
              return Qs(ss), ws()
            }))
          } else Ts |= 1
        } catch (Ks) {
          Qs(Ks)
        }
        if (1 === Ts) return ss.hasError ? Promise.reject(ss.error) : Promise.resolve();
        if (ss.hasError) throw ss.error
      }()
    }

    function Vs(ss, Qs) {
      return "string" === typeof ss && /^\.\.?\//.test(ss) ? ss.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(ss, fs, Ts, ws, Ds) {
        return fs ? Qs ? ".jsx" : ".js" : !Ts || ws && Ds ? Ts + ws + "." + Ds.toLowerCase() + "js" : ss
      })) : ss
    }
    const Es = {
      __extends: ws,
      __assign: Ds,
      __rest: Ks,
      __decorate: ls,
      __param: Fs,
      __esDecorate: vs,
      __runInitializers: Us,
      __propKey: Hs,
      __setFunctionName: as,
      __metadata: Bs,
      __awaiter: Os,
      __generator: As,
      __createBinding: Ms,
      __exportStar: ys,
      __values: es,
      __read: ns,
      __spread: Ns,
      __spreadArrays: cs,
      __spreadArray: Gs,
      __await: Cs,
      __asyncGenerator: ks,
      __asyncDelegator: hs,
      __asyncValues: Zs,
      __makeTemplateObject: Ls,
      __importStar: rs,
      __importDefault: us,
      __classPrivateFieldGet: Is,
      __classPrivateFieldSet: ps,
      __classPrivateFieldIn: xs,
      __addDisposableResource: qs,
      __disposeResources: is,
      __rewriteRelativeImportExtension: Vs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);